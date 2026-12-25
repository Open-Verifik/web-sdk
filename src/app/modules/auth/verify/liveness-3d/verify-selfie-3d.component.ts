import { CommonModule } from "@angular/common";
import {
	ChangeDetectorRef,
	Component,
	ElementRef,
	EventEmitter,
	Input,
	NgZone,
	OnDestroy,
	OnInit,
	Output,
	ViewChild,
} from "@angular/core";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import { Subscription } from "rxjs";

import { ImageScan } from "app/modules/auth/project";
import { FACE_TRIANGLES } from "./core/canonical-face.data";
import { GUIDE_FACE, drawFaceMesh, prepareCanvas } from "./core/face-mesh.renderer";
import { FaceTracker, TrackedFace } from "./core/face-tracker";
import { Point2 } from "./core/head-pose.util";
import { Liveness3dEngine, LivenessHint, LivenessPose, LivenessState } from "./core/liveness-3d.engine";
import { Liveness3dKey, liveness3dCopy } from "./liveness-3d.i18n";

type View = "camera" | "captured" | "problem";
type Rgb = [number, number, number];

interface FaceBox {
	x: number;
	y: number;
	width: number;
	height: number;
}

/** As shown on screen, which matches the mirrored preview. */
const STEP_ORDER: readonly LivenessPose[] = ["left", "center", "right"];
const RING_TICKS = 90;
const FACE_POINTS = 468;
/** Lets the last pose finish its animation before the photo is handed over. */
/** Side of the photo sent for the check, in pixels. The oval selfie sends the same size. */
const PHOTO_MAX_SIDE_PX = 720;
/** The square is this many times the face, so the whole head fits with room around it. */
const PHOTO_FACE_ROOM = 2.2;
const FINISH_MS = 900;
const DONE: Rgb = [34, 197, 94];

/**
 * The selfie step with a guided head turn: look ahead, then turn to each side in a random order.
 * It hands over the same front photo as the oval selfie, so the API still decides liveness.
 * The turn is checked in the browser only and must never be trusted as proof on its own.
 */
@Component({
	selector: "verify-selfie-3d",
	standalone: true,
	imports: [CommonModule, TranslocoModule],
	templateUrl: "./verify-selfie-3d.component.html",
	styleUrls: ["./verify-selfie-3d.component.scss"],
})
export class VerifySelfie3dComponent implements OnInit, OnDestroy {
	@Input() canSkip = false;
	@Input() isHumanAuthn = false;
	@Input() phase: "idle" | "liveness" | "compare" | "finishing" = "idle";

	@Output() captured = new EventEmitter<ImageScan>();
	@Output() permissionDenied = new EventEmitter<void>();
	@Output() skipped = new EventEmitter<void>();
	/** The guided capture can't run here, or the person asked for the regular selfie. */
	@Output() unavailable = new EventEmitter<void>();

	@ViewChild("video") videoRef?: ElementRef<HTMLVideoElement>;
	@ViewChild("ring") ringRef?: ElementRef<HTMLCanvasElement>;
	@ViewChild("overlay") overlayRef?: ElementRef<HTMLCanvasElement>;
	@ViewChild("guide") guideRef?: ElementRef<HTMLCanvasElement>;

	view: View = "camera";
	ready = false;
	capturedPreview: string | null = null;
	copy = liveness3dCopy("en");
	instruction = "";
	hint = "";
	problemBody = "";
	steps: { pose: LivenessPose; label: string; done: boolean; active: boolean }[] = [];

	private _tracker: Promise<FaceTracker> | null = null;
	private _stream: MediaStream | null = null;
	private _engine = new Liveness3dEngine();
	private _state: LivenessState | null = null;
	/** Changes on every start, so work left over from an earlier attempt can tell and stop. */
	private _run = 0;
	private _raf = 0;
	private _destroyed = false;
	private _reduceMotion = false;
	private _langSub?: Subscription;

	private _pose: LivenessPose = "center";
	private _hintKey: LivenessHint | null = null;
	private _capturedPoses: readonly LivenessPose[] = [];
	private _problemKey: Liveness3dKey = "timeout";
	private _lastVideoTime = -1;
	private _brightness = 255;
	private _brightnessAt = -Infinity;
	private _probe: CanvasRenderingContext2D | null = null;
	private _shownProgress = 0;
	private _flashAt = -Infinity;
	private _poseSince = 0;
	private _finishAt = 0;
	private _front: { dataUrl: string; preview: string } | null = null;
	private _tint: Rgb = [38, 66, 255];

	constructor(
		private _cdr: ChangeDetectorRef,
		private _host: ElementRef<HTMLElement>,
		private _transloco: TranslocoService,
		private _zone: NgZone
	) {
		this._reduceMotion = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
	}

	ngOnInit(): void {
		this._langSub = this._transloco.langChanges$.subscribe((lang) => {
			this.copy = liveness3dCopy(lang);
			this._render();
		});
		this._zone.runOutsideAngular(() => {
			this._raf = requestAnimationFrame(this._tick);
		});
		void this.start();
	}

	ngOnDestroy(): void {
		this._destroyed = true;
		this._run++;
		this._langSub?.unsubscribe();
		cancelAnimationFrame(this._raf);
		this._stopCamera();
		this._tracker?.then((tracker) => tracker.close()).catch(() => undefined);
	}

	get phaseKey(): string {
		if (this.phase === "compare") return this.isHumanAuthn ? "verify.humanIdSelfieStepFinish" : "verify.selfieStepCompare";
		if (this.phase === "finishing") return this.isHumanAuthn ? "verify.humanIdSelfieStepFinish" : "verify.selfieStepFinish";

		return "verify.selfieStepLiveness";
	}

	async start(): Promise<void> {
		const run = ++this._run;

		this._stopCamera();
		this._resetCheck();
		this._lastVideoTime = -1;
		this.capturedPreview = null;
		this.view = "camera";
		this._render();

		let stream: MediaStream;

		try {
			stream = await this._openCamera(run);
		} catch {
			if (run !== this._run) return;

			// The shell explains how to allow the camera, as it does for the regular selfie.
			this._run++;
			this._zone.run(() => this.permissionDenied.emit());
			return;
		}

		try {
			await this._loadTracker();
		} catch {
			if (run !== this._run) return;

			// No 3D on this device or connection: the regular selfie still works.
			this._run++;
			this._stopCamera();
			this._zone.run(() => this.unavailable.emit());
			return;
		}

		if (run !== this._run) return;

		const video = this.videoRef?.nativeElement;

		if (!video) return;

		video.srcObject = stream;
		await video.play().catch(() => undefined);

		if (run !== this._run) return;

		this._poseSince = performance.now();
		this.ready = true;
		this._render();
	}

	useRegularSelfie(): void {
		this._run++;
		this._stopCamera();
		this.unavailable.emit();
	}

	private _resetCheck(): void {
		this._engine = new Liveness3dEngine(Math.random, "3d");
		this._state = null;
		this._front = null;
		this._shownProgress = 0;
		this._finishAt = 0;
		this._poseSince = performance.now();
		this._pose = "center";
		this._hintKey = null;
		this._capturedPoses = [];
	}

	/** Recomputes the texts shown in the template. Called from outside Angular's zone too. */
	private _render(): void {
		const copy = this.copy;
		const labels: Record<LivenessPose, string> = { center: copy.stepCenter, left: copy.stepLeft, right: copy.stepRight };

		this.instruction = this.ready ? copy[this._pose] : copy.loading;

		if (!this.ready || this._capturedPoses.length === STEP_ORDER.length) this.hint = "";
		else if (this._hintKey) this.hint = copy[this._hintKey];
		else this.hint = this._pose === "center" ? "" : copy.keepTurning;

		this.problemBody = copy[this._problemKey];
		this.steps = STEP_ORDER.map((pose) => ({
			pose,
			label: labels[pose],
			done: this._capturedPoses.includes(pose),
			active: this.ready && this._pose === pose,
		}));
		this._zone.run(() => this._cdr.detectChanges());
	}

	private _loadTracker(): Promise<FaceTracker> {
		if (!this._tracker) {
			this._tracker = FaceTracker.create().catch((error) => {
				this._tracker = null;
				throw error;
			});
		}

		return this._tracker;
	}

	private async _openCamera(run: number): Promise<MediaStream> {
		if (!navigator.mediaDevices?.getUserMedia) throw new DOMException("No camera support", "NotFoundError");

		const stream = await navigator.mediaDevices.getUserMedia({
			audio: false,
			video: { facingMode: "user", width: { ideal: 1280 }, height: { ideal: 720 } },
		});

		if (run !== this._run) {
			stream.getTracks().forEach((track) => track.stop());
			return stream;
		}

		this._stream = stream;

		return stream;
	}

	private _stopCamera(): void {
		this._stream?.getTracks().forEach((track) => track.stop());
		this._stream = null;
		this.ready = false;
	}

	private _showProblem(body: Liveness3dKey): void {
		this._run++;
		this._stopCamera();
		this._problemKey = body;
		this.view = "problem";
		this._render();
	}

	private readonly _tick = (now: number): void => {
		if (this._destroyed) return;

		this._raf = requestAnimationFrame(this._tick);

		if (this.view !== "camera") return;

		this._readColors();

		const video = this.videoRef?.nativeElement;

		if (this.ready && video && !this._finishAt) this._analyse(video, now);
		if (this.view !== "camera") return;

		const target = this._state?.progress ?? 0;

		this._shownProgress += (target - this._shownProgress) * 0.25;
		this._drawRing(now);
		this._drawGuide(now);

		if (this._finishAt && now >= this._finishAt) this._finish();
	};

	private _analyse(video: HTMLVideoElement, now: number): void {
		if (!video.videoWidth || video.currentTime === this._lastVideoTime) return;

		this._lastVideoTime = video.currentTime;

		const run = this._run;

		void this._tracker?.then((tracker) => {
			// The tracker is already loaded, so this runs right after the current task.
			if (run !== this._run || this._finishAt || !this._stream) return;

			this._readFrame(tracker, video, now);
		});
	}

	private _readFrame(tracker: FaceTracker, video: HTMLVideoElement, now: number): void {
		let face: TrackedFace;

		try {
			face = tracker.track(video, now);
		} catch {
			this._tracker = null;
			tracker.close();
			this._run++;
			this._stopCamera();
			this._zone.run(() => this.unavailable.emit());
			return;
		}

		const { videoWidth: w, videoHeight: h } = video;
		const side = Math.min(w, h);
		const points: Point2[] = face.landmarks.slice(0, FACE_POINTS).map((p) => ({
			x: (p.x * w - (w - side) / 2) / side,
			y: (p.y * h - (h - side) / 2) / side,
		}));
		const box = faceBox(face.landmarks, w, h);
		const state = this._engine.update({
			timeMs: now,
			faceCount: face.faceCount,
			faceSidePx: box ? Math.min(box.width, box.height) : undefined,
			points,
			yaw: face.yaw,
			pitch: face.pitch,
			brightness: this._readBrightness(video, now),
		});

		this._state = state;
		this._drawOverlay(points, now);

		if (state.restarted) {
			this._front = null;
			this._shownProgress = 0;
		}

		const changed =
			state.pose !== this._pose || state.hint !== this._hintKey || state.captured.length !== this._capturedPoses.length;

		if (state.pose !== this._pose) this._poseSince = now;

		this._pose = state.pose;
		this._hintKey = state.hint;
		this._capturedPoses = state.captured;

		if (state.justCaptured) {
			this._flashAt = now;
			this._shownProgress = 0;
			navigator.vibrate?.(25);

			if (state.justCaptured === "center" && box) this._front = this._capturePhoto(video, box);
		}

		if (state.status === "passed") this._finishAt = now + FINISH_MS;

		if (state.status === "failed" && state.failure) {
			this._showProblem(state.failure);
			return;
		}

		if (changed) this._render();
	}

	private _finish(): void {
		const front = this._front;

		this._run++;
		this._stopCamera();

		if (!front) {
			this._showProblem("timeout");
			return;
		}

		const base64 = front.dataUrl.slice(front.dataUrl.indexOf(",") + 1);

		this.capturedPreview = front.preview;
		this.view = "captured";
		this._render();
		this._zone.run(() =>
			this.captured.emit({
				base64Image: base64,
				face: base64,
				front: true,
				inputMethod: "CAMERA",
				rawImage: front.dataUrl,
				source: "face",
			})
		);
	}

	/**
	 * The photo the API receives: a square of the camera frame around the face, with the head,
	 * hair and neck in it, as the oval selfie sends. A cut close to the face compares worse
	 * with the portrait on a document. The preview is the same cut, mirrored like the camera view.
	 */
	private _capturePhoto(video: HTMLVideoElement, box: FaceBox): { dataUrl: string; preview: string } {
		const crop = faceCenteredCrop(box, video.videoWidth, video.videoHeight);
		const side = Math.min(PHOTO_MAX_SIDE_PX, crop.width);
		const canvas = document.createElement("canvas");

		canvas.width = side;
		canvas.height = side;
		canvas.getContext("2d")?.drawImage(video, crop.x, crop.y, crop.width, crop.height, 0, 0, side, side);

		const mirror = document.createElement("canvas");
		const mirrorCtx = mirror.getContext("2d");

		mirror.width = side;
		mirror.height = side;

		if (mirrorCtx) {
			mirrorCtx.translate(side, 0);
			mirrorCtx.scale(-1, 1);
			mirrorCtx.drawImage(canvas, 0, 0);
		}

		return { dataUrl: canvas.toDataURL("image/jpeg", 0.92), preview: mirror.toDataURL("image/jpeg", 0.9) };
	}

	private _readBrightness(video: HTMLVideoElement, now: number): number {
		if (now - this._brightnessAt < 400) return this._brightness;

		this._brightnessAt = now;

		if (!this._probe) {
			const canvas = document.createElement("canvas");

			canvas.width = canvas.height = 16;
			this._probe = canvas.getContext("2d", { willReadFrequently: true });
		}

		const ctx = this._probe;

		if (!ctx) return this._brightness;

		// The middle of the picture, where the face is.
		const side = Math.min(video.videoWidth, video.videoHeight) * 0.6;

		ctx.drawImage(video, (video.videoWidth - side) / 2, (video.videoHeight - side) / 2, side, side, 0, 0, 16, 16);

		const { data } = ctx.getImageData(0, 0, 16, 16);
		let sum = 0;

		for (let i = 0; i < data.length; i += 4) sum += data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11;

		this._brightness = sum / 256;

		return this._brightness;
	}

	/** A fine 3D net over the face, brighter for a moment when a pose is captured. */
	private _drawOverlay(points: readonly Point2[], now: number): void {
		const canvas = this.overlayRef?.nativeElement;

		if (!canvas) return;

		const { ctx, width, height } = prepareCanvas(canvas);

		if (points.length < FACE_POINTS) return;

		const flash = Math.max(0, 1 - (now - this._flashAt) / 700);

		ctx.strokeStyle = `rgba(255, 255, 255, ${0.16 + flash * 0.6})`;
		ctx.lineWidth = 0.7;
		ctx.beginPath();

		for (let t = 0; t < FACE_TRIANGLES.length; t += 3) {
			const a = points[FACE_TRIANGLES[t]];
			const b = points[FACE_TRIANGLES[t + 1]];
			const c = points[FACE_TRIANGLES[t + 2]];

			ctx.moveTo(a.x * width, a.y * height);
			ctx.lineTo(b.x * width, b.y * height);
			ctx.lineTo(c.x * width, c.y * height);
		}

		ctx.stroke();
	}

	/** The preview is mirrored, so the person's left is also left on the screen. */
	private _drawRing(now: number): void {
		const canvas = this.ringRef?.nativeElement;

		if (!canvas) return;

		const { ctx, width } = prepareCanvas(canvas);
		const centre = width / 2;
		const inner = width * 0.432;
		const pose = this._pose;
		const passed = this._state?.status === "passed";
		const running = this.ready;

		ctx.lineCap = "round";
		ctx.lineWidth = 3;

		for (let i = 0; i < RING_TICKS; i++) {
			const angle = (i / RING_TICKS) * Math.PI * 2;
			const x = Math.cos(angle);
			const y = Math.sin(angle);
			const side = x < 0 ? "left" : "right";
			// 0 at the middle of the side, 1 at the top and bottom of the ring.
			const spread = Math.abs(Math.atan2(y, Math.abs(x))) / (Math.PI / 2);

			let lit = 0;
			let color = this._tint;

			if (passed || this._capturedPoses.includes(side)) {
				lit = 1;
				color = DONE;
			} else if (running && pose === "center") {
				lit = this._shownProgress > (i / RING_TICKS + 0.25) % 1 ? 1 : 0;
			} else if (running && pose === side) {
				lit = Math.max(0, Math.min(1, (this._shownProgress * 1.12 - spread) * 7));
			}

			let alpha = 0.2 + lit * 0.8;

			if (!running && !this._reduceMotion) {
				alpha = 0.12 + 0.5 * Math.max(0, Math.cos(angle - now / 320)) ** 4;
			} else if (lit === 0 && pose === side && !this._reduceMotion) {
				alpha += 0.14 * (1 - spread) * (1 + Math.sin(now / 260));
			}

			const length = width * (0.026 + lit * 0.022);

			ctx.strokeStyle = `rgba(${color.join(", ")}, ${alpha})`;
			ctx.beginPath();
			ctx.moveTo(centre + x * inner, centre + y * inner);
			ctx.lineTo(centre + x * (inner + length), centre + y * (inner + length));
			ctx.stroke();
		}
	}

	/** Shows the move to copy: a small head that turns the way the person should. */
	private _drawGuide(now: number): void {
		const canvas = this.guideRef?.nativeElement;

		if (!canvas || !this.ready) return;

		const pose = this._pose;
		const passed = this._state?.status === "passed";
		let yaw = 0;

		if (pose !== "center" && !passed) {
			const phase = this._reduceMotion ? 0.5 : ((now - this._poseSince) % 1900) / 1900;
			const eased = Math.min(1, Math.sin(phase * Math.PI) * 1.35);

			yaw = eased * 0.75 * (pose === "left" ? -1 : 1);
		}

		drawFaceMesh(canvas, GUIDE_FACE, yaw, 0.02, passed ? DONE : this._tint);
	}

	/** The ring takes the project's button colour, which the shell sets as this element's text colour. */
	private _readColors(): void {
		const match = /rgba?\((\d+)[,\s]+(\d+)[,\s]+(\d+)/.exec(getComputedStyle(this._host.nativeElement).color);

		if (match) this._tint = [Number(match[1]), Number(match[2]), Number(match[3])];
	}
}

/** The face's bounding box in camera pixels. */
function faceBox(landmarks: TrackedFace["landmarks"], width: number, height: number): FaceBox | null {
	if (landmarks.length < FACE_POINTS) return null;

	let minX = Infinity;
	let maxX = -Infinity;
	let minY = Infinity;
	let maxY = -Infinity;

	for (let i = 0; i < FACE_POINTS; i++) {
		minX = Math.min(minX, landmarks[i].x);
		maxX = Math.max(maxX, landmarks[i].x);
		minY = Math.min(minY, landmarks[i].y);
		maxY = Math.max(maxY, landmarks[i].y);
	}

	return { x: minX * width, y: minY * height, width: (maxX - minX) * width, height: (maxY - minY) * height };
}

/** A square around the face, a little over twice its size, kept inside the frame. */
export function faceCenteredCrop(face: FaceBox, imageWidth: number, imageHeight: number): FaceBox {
	const frameSide = Math.min(imageWidth, imageHeight);
	const side = Math.round(Math.max(1, Math.min(frameSide, Math.max(face.width, face.height) * PHOTO_FACE_ROOM)));
	const centerX = face.x + face.width / 2;
	const centerY = face.y + face.height / 2;
	// Slide the square back inside the frame instead of shrinking it, so the room around the face stays.
	const x = Math.round(Math.max(0, Math.min(imageWidth - side, centerX - side / 2)));
	const y = Math.round(Math.max(0, Math.min(imageHeight - side, centerY - side / 2)));

	return { x, y, width: side, height: side };
}
