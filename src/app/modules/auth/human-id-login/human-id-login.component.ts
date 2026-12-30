import { CommonModule, isPlatformBrowser } from "@angular/common";
import {
	ChangeDetectionStrategy,
	ChangeDetectorRef,
	Component,
	ElementRef,
	HostBinding,
	HostListener,
	Inject,
	OnDestroy,
	OnInit,
	PLATFORM_ID,
	ViewChild,
	inject,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { FuseAlertComponent } from "@fuse/components/alert";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import { Subject, takeUntil } from "rxjs";
import { environment } from "environments/environment";

import { AuthService } from "app/core/auth/auth.service";
import { ProjectFlow } from "app/core/classes/project-flow.class";
import { Project } from "app/core/classes/project.class";
import { VerifikEmbedBridgeService } from "app/core/embed/verifik-embed-bridge.service";
import { AntiBotChallengeService } from "app/core/services/anti-bot-challenge.service";
import { OidcV3Service } from "app/core/services/oidc-v3.service";
import { LanguagesComponent } from "app/layout/common/languages/languages.component";
import { ImageScan } from "app/modules/auth/project";
import { VerifySelfieComponent } from "app/modules/auth/verify/verify-selfie.component";
import { CombinedSignInService, isCombinedSignIn } from "../door/combined-sign-in.service";
import { bothProblem } from "../door/door-both.component";
import { DoorFaceComponent } from "../door/door-face.component";
import { doorProblem } from "../door/door-error";
import { DOOR_ICONS, ringPath } from "../door/door-icons";
import { DoorWay, dropHeldContact, isDoorOn, isGreetingOn, keepHeldContact, knownDesign, rememberWay } from "../door/door-memory";
import { DoorLayout, DoorPageComponent } from "../door/door-page.component";
import { DoorBrand, doorBrand } from "../door/door-palette";
import { DoorWindow } from "../door/door.component";
import { PasskeyOfferService } from "../passkey-offer.service";
import { HumanIdLoginPayload, PasswordlessService } from "../passwordless.service";
import { SmartLinkRuntimeService } from "../smart-link/smart-link-runtime.service";
import { SmartLinkHumanIdRecoveryContext } from "../smart-link/smart-link.types";

export type HumanIdStep = "loading" | "input" | "selfie" | "submitting" | "offer" | "success" | "error";
type SignedIn = { appLogin?: unknown; token?: any };
export type HumanIdInputMode = "qr_camera" | "qr_upload" | "text_paste";

@Component({
	selector: "app-human-id-login",
	standalone: true,
	imports: [
		CommonModule,
		FormsModule,
		RouterModule,
		TranslocoModule,
		MatButtonModule,
		MatIconModule,
		MatProgressSpinnerModule,
		FuseAlertComponent,
		LanguagesComponent,
		VerifySelfieComponent,
		DoorFaceComponent,
		DoorPageComponent,
	],
	templateUrl: "./human-id-login.component.html",
	styleUrls: ["./human-id-login.component.scss"],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HumanIdLoginComponent implements OnInit, OnDestroy {
	private _cdr = inject(ChangeDetectorRef);
	private _route = inject(ActivatedRoute);
	private _router = inject(Router);
	private _passwordlessService = inject(PasswordlessService);
	private _authService = inject(AuthService);
	private _transloco = inject(TranslocoService);
	private _antiBotChallengeService = inject(AntiBotChallengeService);
	private _combined = inject(CombinedSignInService);
	private _oidc = inject(OidcV3Service);
	private _passkeyOffer = inject(PasskeyOfferService);
	private _embedBridge = inject(VerifikEmbedBridgeService, { optional: true });
	private _smartLinkRuntime = inject(SmartLinkRuntimeService, { optional: true });
	private _destroy$ = new Subject<void>();

	@ViewChild(DoorFaceComponent) face?: DoorFaceComponent;
	@ViewChild("qrVideo") qrVideoRef?: ElementRef<HTMLVideoElement>;
	@ViewChild("fileInput") fileInputRef?: ElementRef<HTMLInputElement>;

	// State Machine
	step: HumanIdStep = "loading";
	/** Signed in, but the project has no app to open. */
	staysHere = false;
	inputMode: HumanIdInputMode = "qr_camera";

	projectId = "";
	project: Project | null = null;
	projectFlow: ProjectFlow | null = null;

	// Credentials & Context
	identifier: string | null = null;
	humanId: string | null = null;
	qrImageBase64: string | null = null;
	sessionCode: string | null = null;
	faceBase64: string | null = null;

	// Input Mode: Camera
	qrCameraReady = false;
	qrCameraPermissionDenied = false;
	availableCameras: MediaDeviceInfo[] = [];
	selectedCameraIndex = 0;
	facingMode: "environment" | "user" = "environment";
	private _qrStream: MediaStream | null = null;
	private _qrScanInterval: any = null;
	private _zxingReaderPromise: Promise<any> | null = null;
	private _offscreenCanvas: HTMLCanvasElement | null = null;

	// Input Mode: Upload
	isDragOver = false;
	isDecodingUpload = false;
	uploadErrorKey: string | null = null;

	// Input Mode: Text Paste
	pastedHumanId = "";
	isTextValid = false;
	textValidationErrorKey: string | null = null;

	// Step 2: Selfie
	selfiePhase: "idle" | "liveness" | "compare" | "finishing" = "idle";

	// Error & Feedback
	errorMessageKey: string | null = null;
	rawErrorMessage: string | null = null;
	smartLinkRecovery: SmartLinkHumanIdRecoveryContext | null = null;

	// Door design
	brand: DoorBrand = doorBrand();
	@HostBinding("class.door-host") isDoor = false;
	readonly fullRing = ringPath();
	readonly keyIcon = DOOR_ICONS.key;

	// Saving a passkey once the person is in
	hasPasskeyFailed = false;
	isSavingPasskey = false;
	private _signedIn?: SignedIn;

	// Combined sign-in
	combinedProblem: ReturnType<typeof bothProblem> = "failed";

	constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

	ngOnInit(): void {
		this._readContactFromHistory();

		const projectId = this._route.snapshot.paramMap.get("id") || "";

		this.isDoor = isDoorOn(this._route.snapshot.queryParamMap.get("style"), knownDesign(projectId)) || this._combined.isAt("face", projectId);
		this._smartLinkRuntime?.captureFromUrl();
		this.smartLinkRecovery = this._smartLinkRuntime?.getHumanIdRecoveryContext() || null;
		this._route.paramMap.pipe(takeUntil(this._destroy$)).subscribe((params) => {
			this.projectId = params.get("id") || "";
			if (!this.projectId) {
				this._router.navigate(["/sign-in"]);
				return;
			}
			this.smartLinkRecovery = this._smartLinkRuntime?.getHumanIdRecoveryContext() || this.smartLinkRecovery;
			this._loadProject();
		});

		this._route.queryParamMap.pipe(takeUntil(this._destroy$)).subscribe((query) => {
			const sessionCode = query.get("sessionCode");
			const humanId = query.get("humanId");
			const identifier = query.get("identifier");
			const direct = query.get("direct");

			if (sessionCode) {
				this.sessionCode = sessionCode;
			}
			if (humanId) {
				this.humanId = humanId;
			}
			if (identifier) {
				this.identifier = identifier;
			}

			if (sessionCode || humanId || (identifier && direct === "selfie")) {
				this._skipToSelfie();
			}
			if (identifier) {
				this._takeContactOutOfAddress(identifier, direct);
			}
		});
	}

	ngOnDestroy(): void {
		this._stopQrCamera();
		this._destroy$.next();
		this._destroy$.complete();
	}

	@HostListener("window:message", ["$event"])
	onWindowMessage(event: MessageEvent): void {
		if (!event.origin || !this._isTrustedMessageOrigin(event.origin)) {
			return;
		}
		if (event.data?.type === "VERIFIK_HUMAN_ID_CONTEXT") {
			const humanId = event.data.humanId;
			if (humanId) {
				this.humanId = humanId;
				this._skipToSelfie();
			}
		}
	}

	private _parseTrustedOrigin(rawUrl?: string | null): string | null {
		if (!rawUrl || typeof rawUrl !== "string") return null;
		try {
			const parsed = new URL(rawUrl);
			const isLocalhost = parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
			if (parsed.protocol === "https:" || (parsed.protocol === "http:" && isLocalhost)) {
				return parsed.origin;
			}
		} catch {
			return null;
		}
		return null;
	}

	private _resolveTrustedTargetOrigin(): string | null {
		const redirectOrigin = this._parseTrustedOrigin(this.projectFlow?.integrations?.redirectUrl);
		if (redirectOrigin) return redirectOrigin;

		if (typeof document !== "undefined" && document.referrer) {
			return this._parseTrustedOrigin(document.referrer);
		}
		return null;
	}

	/** True only in the dev build (src/environments/environment.ts). */
	private _allowLocalDevAppOrigins(): boolean {
		return environment.production !== true;
	}

	private _isTrustedMessageOrigin(origin: string): boolean {
		if (typeof window !== "undefined" && origin === window.location.origin) {
			return true;
		}
		const targetOrigin = this._resolveTrustedTargetOrigin();
		if (targetOrigin && origin === targetOrigin) {
			return true;
		}
		try {
			const parsed = new URL(origin);
			const host = parsed.hostname.toLowerCase();
			if (parsed.protocol !== "https:") return false;
			if (host === "verifik.co" || host.endsWith(".verifik.co")) return true;
			// Local Docker .app hosts are trusted only in the dev build (environment.production === false).
			// Production and testing/staging builds accept only real *.verifik.co origins.
			return (
				this._allowLocalDevAppOrigins() &&
				(host === "verifik.app" ||
					host.endsWith(".verifik.app") ||
					host === "access.app" ||
					host.endsWith(".access.app"))
			);
		} catch {
			return false;
		}
	}

	private _loadProject(): void {
		this.step = "loading";
		this._passwordlessService.requestProject(this.projectId, "login").subscribe({
			next: (res) => {
				const candidate = new Project({ ...res.data, type: "login" });
				const flow = candidate.getLoginProjectFlow();
				if (flow) {
					this._applyLoadedProject(candidate, flow);
					return;
				}
				this._loadStandaloneHumanAuthnProject();
			},
			error: () => {
				this._loadStandaloneHumanAuthnProject();
			},
		});
	}

	private _loadStandaloneHumanAuthnProject(): void {
		this._passwordlessService.requestProject(this.projectId, "onboarding").subscribe({
			next: (res) => {
				const candidate = new Project({ ...res.data, type: "onboarding" });
				const flow =
					candidate.projectFlows?.find((f) => f.type === "humanAuthn") || candidate.getLoginProjectFlow();
				if (!flow) {
					this.rawErrorMessage = "Failed to load HumanID project flow";
					this.step = "error";
					this._cdr.markForCheck();
					return;
				}
				this._applyLoadedProject(candidate, flow);
			},
			error: (err) => {
				this.rawErrorMessage = err?.error?.message || "Failed to load authentication project";
				this.step = "error";
				this._cdr.markForCheck();
			},
		});
	}

	private _applyLoadedProject(project: Project, flow: ProjectFlow): void {
		this.project = project;
		this.projectFlow = flow;
		this.brand = doorBrand(project);
		if (this.isCombined) {
			this._startCombinedFaceStep();
			return;
		}
		this.isDoor = isDoorOn(this._route.snapshot.queryParamMap.get("style"), flow.loginSettings?.signInDesign);
		if (this.sessionCode || this.humanId || this.identifier) {
			this._skipToSelfie();
		} else {
			this.step = "input";
			setTimeout(() => {
				void this._startQrCameraMode();
			}, 100);
		}
		this._cdr.markForCheck();
	}

	/** The face is one of two checks here, so this page needs the sign-in that brought the person to it. */
	private _startCombinedFaceStep(): void {
		this.isDoor = true;

		if (!this._combined.isAt("face", this.projectId)) {
			this._combined.openSignIn(this.projectId);
			return;
		}

		if (this._isHumanIdKeptByPerson && !this.humanId) {
			this.step = "input";
			setTimeout(() => void this._startQrCameraMode(), 100);
		} else {
			this._skipToSelfie();
		}
		this._cdr.markForCheck();
	}

	startDocumentRecovery(): void {
		const rec = this.smartLinkRecovery;
		if (!rec?.allowHumanIdRecovery || !rec.recoveryEnrollProjectId || !rec.recoveryReverifyToken) return;
		this._stopQrCamera();
		const active = this._smartLinkRuntime?.getActiveSession();
		const queryParams: Record<string, string> = {
			smartLink: rec.shortCode || active?.shortCode || "",
			token: rec.recoveryReverifyToken,
			reverify: "1",
			humanIdRecovery: "1",
			requireDocument: "1",
		};
		if (active?.accessToken) {
			queryParams["smartLinkToken"] = active.accessToken;
		}
		void this._router.navigate(["/verify", rec.recoveryEnrollProjectId], {
			queryParams,
			replaceUrl: true,
		});
	}

	/** The sign-in page hands over the email or phone in the history entry, which also survives a reload. */
	private _readContactFromHistory(): void {
		if (!isPlatformBrowser(this.platformId)) return;

		const { identifier, direct } = window.history.state ?? {};
		if (typeof identifier !== "string" || !identifier) return;

		this.identifier = identifier;
		if (direct === "selfie") this._skipToSelfie();
	}

	/** Links may still bring the email or phone in the address. It moves to the history entry, so the address stays clean. */
	private _takeContactOutOfAddress(identifier: string, direct: string | null): void {
		void this._router.navigate([], {
			relativeTo: this._route,
			queryParams: { identifier: null, direct: null },
			queryParamsHandling: "merge",
			replaceUrl: true,
			state: { identifier, direct },
		});
	}

	private _skipToSelfie(): void {
		this._stopQrCamera();
		this.step = "selfie";
		this._cdr.markForCheck();
	}

	// ------------------------------------------------------------------------
	// Mode Switcher
	// ------------------------------------------------------------------------
	switchInputMode(mode: HumanIdInputMode): void {
		if (this.inputMode === mode) return;

		this.inputMode = mode;
		this.uploadErrorKey = null;

		if (mode === "qr_camera") {
			void this._startQrCameraMode();
		} else {
			this._stopQrCamera();
		}
		this._cdr.markForCheck();
	}

	// ------------------------------------------------------------------------
	// QR Camera Scanner
	// ------------------------------------------------------------------------
	private async _startQrCameraMode(): Promise<void> {
		if (!isPlatformBrowser(this.platformId) || typeof navigator === "undefined" || !navigator.mediaDevices) return;

		this._stopQrCamera();
		this.qrCameraReady = false;
		this.qrCameraPermissionDenied = false;

		try {
			await this._loadZxing();
			await this._initMediaDevices();
			await this._startCameraStream();
		} catch (err: any) {
			console.warn("Camera init error:", err);
			if (err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError") {
				this.qrCameraPermissionDenied = true;
			}
			this._cdr.markForCheck();
		}
	}

	private async _initMediaDevices(): Promise<void> {
		try {
			const devices = await navigator.mediaDevices.enumerateDevices();
			this.availableCameras = devices.filter((d) => d.kind === "videoinput");
		} catch {
			this.availableCameras = [];
		}
	}

	toggleCamera(): void {
		if (this.availableCameras.length > 1) {
			this.selectedCameraIndex = (this.selectedCameraIndex + 1) % this.availableCameras.length;
		} else {
			this.facingMode = this.facingMode === "environment" ? "user" : "environment";
		}
		void this._startCameraStream();
	}

	private async _startCameraStream(): Promise<void> {
		this._stopCameraTracks();

		const videoConstraints: MediaTrackConstraints = {};
		if (this.availableCameras.length > 1 && this.availableCameras[this.selectedCameraIndex]?.deviceId) {
			videoConstraints.deviceId = { exact: this.availableCameras[this.selectedCameraIndex].deviceId };
		} else {
			videoConstraints.facingMode = this.facingMode;
		}
		videoConstraints.width = { ideal: 1280 };
		videoConstraints.height = { ideal: 720 };

		this._qrStream = await navigator.mediaDevices.getUserMedia({
			audio: false,
			video: videoConstraints,
		});

		const videoEl = this.qrVideoRef?.nativeElement;
		if (videoEl) {
			videoEl.srcObject = this._qrStream;
			videoEl.onloadedmetadata = () => {
				this.qrCameraReady = true;
				this._startScanLoop();
				this._cdr.markForCheck();
			};
			await videoEl.play().catch(() => undefined);
		}
	}

	private _startScanLoop(): void {
		if (this._qrScanInterval) clearInterval(this._qrScanInterval);

		this._qrScanInterval = setInterval(() => {
			if (!this.qrCameraReady || this.step !== "input" || this.inputMode !== "qr_camera") return;
			void this._scanCurrentFrame();
		}, 200);
	}

	private async _scanCurrentFrame(): Promise<void> {
		const video = this.qrVideoRef?.nativeElement;
		if (!video || video.readyState < 2 || !video.videoWidth) return;

		const canvas = this._offscreenCanvas || (this._offscreenCanvas = document.createElement("canvas"));
		canvas.width = video.videoWidth;
		canvas.height = video.videoHeight;
		const ctx = canvas.getContext("2d", { willReadFrequently: true });
		if (!ctx) return;

		ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
		const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

		try {
			const reader = await this._loadZxing();
			const results = await reader.readBarcodes(imageData, {
				formats: ["QRCode"],
				maxNumberOfSymbols: 1,
				tryHarder: false,
			});

			const hit = (results || []).find((r: any) => r?.isValid && r?.text);
			if (hit) {
				const snapshotDataUrl = canvas.toDataURL("image/png");
				this._onQrCodeExtracted(hit.text, snapshotDataUrl);
			}
		} catch {
			// Frame decode misses are normal
		}
	}

	private _stopCameraTracks(): void {
		if (this._qrStream) {
			this._qrStream.getTracks().forEach((track) => track.stop());
			this._qrStream = null;
		}
	}

	private _stopQrCamera(): void {
		if (this._qrScanInterval) {
			clearInterval(this._qrScanInterval);
			this._qrScanInterval = null;
		}
		this._stopCameraTracks();
		this.qrCameraReady = false;
	}

	private _loadZxing(): Promise<any> {
		if (!this._zxingReaderPromise) {
			this._zxingReaderPromise = import("zxing-wasm/reader").then(async (mod) => {
				await mod.prepareZXingModule({
					overrides: {
						locateFile: (path: string, prefix: string) =>
							path.endsWith(".wasm") ? "assets/zxing_reader.wasm" : `${prefix}${path}`,
					},
				});
				return mod;
			});
		}
		return this._zxingReaderPromise;
	}

	// ------------------------------------------------------------------------
	// QR Image Upload Dropzone
	// ------------------------------------------------------------------------
	onDragOver(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		this.isDragOver = true;
	}

	onDragLeave(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		this.isDragOver = false;
	}

	onFileDrop(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		this.isDragOver = false;

		const files = event.dataTransfer?.files;
		if (files && files.length > 0) {
			void this._processUploadedFile(files[0]);
		}
	}

	onFileSelected(event: Event): void {
		const input = event.target as HTMLInputElement;
		if (input.files && input.files.length > 0) {
			void this._processUploadedFile(input.files[0]);
		}
	}

	private async _processUploadedFile(file: File): Promise<void> {
		if (!file.type.startsWith("image/")) {
			this.uploadErrorKey = "human_id_login.invalid_qr";
			this._cdr.markForCheck();
			return;
		}

		this.isDecodingUpload = true;
		this.uploadErrorKey = null;
		this._cdr.markForCheck();

		try {
			const reader = await this._loadZxing();
			const results = await reader.readBarcodes(file, {
				formats: ["QRCode"],
				maxNumberOfSymbols: 1,
				tryHarder: true,
			});

			const hit = (results || []).find((r: any) => r?.isValid && r?.text);
			if (hit) {
				const dataUrl = await this._fileToDataUrl(file);
				this._onQrCodeExtracted(hit.text, dataUrl);
			} else {
				this.uploadErrorKey = "human_id_login.invalid_qr";
			}
		} catch (err) {
			console.warn("Upload decode error:", err);
			this.uploadErrorKey = "human_id_login.invalid_qr";
		} finally {
			this.isDecodingUpload = false;
			this._cdr.markForCheck();
		}
	}

	private _fileToDataUrl(file: File): Promise<string> {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = () => resolve(reader.result as string);
			reader.onerror = reject;
			reader.readAsDataURL(file);
		});
	}

	// ------------------------------------------------------------------------
	// Text Paste Validation
	// ------------------------------------------------------------------------
	onTextChange(value: string): void {
		this.pastedHumanId = value;
		this.isTextValid = this._validateHumanIdFormat(value);
		this.textValidationErrorKey = value.trim() && !this.isTextValid ? "human_id_login.invalid_code" : null;
		this._cdr.markForCheck();
	}

	private _validateHumanIdFormat(str: string): boolean {
		const trimmed = (str || "").trim();
		if (!trimmed) return false;

		// JSON format
		if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
			try {
				const parsed = JSON.parse(trimmed);
				const hasData =
					parsed.data &&
					(typeof parsed.data === "string"
						? parsed.data.trim().length > 0
						: typeof parsed.data === "object"
						? Object.keys(parsed.data).length > 0
						: false);
				return Boolean(parsed.humanId || parsed.zelfProof || parsed.proof || hasData);
			} catch {
				return false;
			}
		}

		// Base64 format
		const base64Regex = /^[A-Za-z0-9+/=_-]+$/;
		if (trimmed.length >= 32 && base64Regex.test(trimmed)) {
			return true;
		}

		// Data URL format
		if (trimmed.startsWith("data:image/")) {
			return true;
		}

		return false;
	}

	private _extractHumanId(raw: string): string {
		const trimmed = (raw || "").trim();
		if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
			try {
				const parsed = JSON.parse(trimmed);
				if (parsed.data !== undefined && parsed.data !== null) {
					if (typeof parsed.data === "string") {
						const innerTrimmed = parsed.data.trim();
						if (innerTrimmed.startsWith("{") && innerTrimmed.endsWith("}")) {
							try {
								const innerParsed = JSON.parse(innerTrimmed);
								const inner =
									innerParsed.zelfProof ||
									innerParsed.proof ||
									innerParsed.humanId ||
									innerParsed.data;
								if (inner && typeof inner === "string") {
									return inner.trim();
								}
							} catch {}
						}
						return innerTrimmed;
					}
					if (typeof parsed.data === "object") {
						const inner =
							parsed.data.zelfProof ||
							parsed.data.proof ||
							parsed.data.humanId;
						if (inner && typeof inner === "string") {
							return inner.trim();
						}
						return JSON.stringify(parsed.data);
					}
				}
				if (parsed.zelfProof && typeof parsed.zelfProof === "string") {
					return parsed.zelfProof.trim();
				}
				if (parsed.proof && typeof parsed.proof === "string") {
					return parsed.proof.trim();
				}
				if (parsed.humanId && typeof parsed.humanId === "string") {
					return parsed.humanId.trim();
				}
			} catch {
				return trimmed;
			}
		}
		return trimmed;
	}

	submitPastedText(): void {
		if (!this.isTextValid) return;
		this.humanId = this._extractHumanId(this.pastedHumanId);
		this._skipToSelfie();
	}

	// ------------------------------------------------------------------------
	// QR Extracted Transition
	// ------------------------------------------------------------------------
	private _onQrCodeExtracted(text: string, dataUrl: string): void {
		this.humanId = this._extractHumanId(text);
		this.qrImageBase64 = dataUrl;
		this._skipToSelfie();
	}

	// ------------------------------------------------------------------------
	// Step 2: Live Selfie Capture
	// ------------------------------------------------------------------------
	onSelfieCaptured(scan: ImageScan): void {
		this.faceBase64 = scan.face || scan.base64Image;
		this.selfiePhase = "finishing";
		this.step = "submitting";
		this._cdr.markForCheck();

		void this._submitLogin();
	}

	onSelfiePermissionDenied(): void {
		this.combinedProblem = "failed";
		this.errorMessageKey = "human_id_login.camera_permission_denied";
		this.step = "error";
		this._cdr.markForCheck();
	}

	// ------------------------------------------------------------------------
	// Step 3: API Submission
	// ------------------------------------------------------------------------
	private async _resolveAntiBotHeaders(): Promise<Record<string, string> | undefined> {
		if (!this.projectId) return undefined;

		if (isPlatformBrowser(this.platformId) && typeof sessionStorage !== "undefined") {
			const storageKey = `verifik_antibot_headers_${this.projectId}`;
			try {
				const raw = sessionStorage.getItem(storageKey);
				if (raw) {
					const storedHeaders = AntiBotChallengeService.extractValidHeaders(JSON.parse(raw));
					if (storedHeaders) {
						sessionStorage.removeItem(storageKey);
						return storedHeaders;
					}
				}
			} catch {
				// Ignore malformed sessionStorage payloads and regenerate challenge below
			}
		}

		if (isPlatformBrowser(this.platformId) && this._antiBotChallengeService?.prepareVerificationHeaders) {
			try {
				const prepared = await this._antiBotChallengeService.prepareVerificationHeaders(this.projectId);
				return AntiBotChallengeService.extractValidHeaders(prepared) || undefined;
			} catch (err) {
				console.warn("[AntiBot] Challenge preparation failed during HumanID login", err);
			}
		}

		return undefined;
	}

	private async _submitLogin(): Promise<void> {
		if (!this.faceBase64) return;

		const payload: HumanIdLoginPayload = {
			projectId: this.projectId,
			faceBase64: this.faceBase64,
			identifier: this.identifier || undefined,
			humanId: this.humanId || undefined,
			qrImageBase64: this.qrImageBase64 || undefined,
			sessionCode: this.sessionCode || undefined,
			...(this.isCombined ? await this._combined.faceFields() : {}),
		};

		const antiBotHeaders = await this._resolveAntiBotHeaders();
		this._sendHumanIdLogin(payload, antiBotHeaders);
	}

	private _sendHumanIdLogin(
		payload: HumanIdLoginPayload,
		antiBotHeaders?: Record<string, string>,
		isTurnstileRetry: boolean = false
	): void {
		this._passwordlessService
			.humanIdLogin(payload, antiBotHeaders)
			.pipe(takeUntil(this._destroy$))
			.subscribe({
				next: (res) => {
					if (res.data?.passkeyRequired) {
						this._combined.waitForFirstPasskey(res.data.token);
						this._combined.openSignIn(this.projectId);
						return;
					}

					if (this._canOfferPasskey) {
						void this._offerPasskey(res.data);
						return;
					}

					this._finish(res.data);
				},
				error: (err) => {
					if (!isTurnstileRetry && this._antiBotChallengeService?.isFallbackRequired(err)) {
						void this._handleTurnstileFallbackAndRetry(payload, err);
						return;
					}

					this.rawErrorMessage = err?.error?.message || err?.message;
					this.combinedProblem = bothProblem(err);
					this.errorMessageKey = "human_id_login.verification_failed";
					this.step = "error";
					this.selfiePhase = "idle";
					this._cdr.markForCheck();
				},
			});
	}

	/** Signed in: tells the page that opened this one, and goes to the app. */
	private _finish(data: SignedIn | undefined): void {
		this.step = "success";
		if (this.isDoor) this._rememberFace();
		this._cdr.markForCheck();

		// PostMessage to trusted host app / opener only
		const targetOrigin = this._resolveTrustedTargetOrigin();
		if (targetOrigin) {
			const successEvent = {
				type: "VERIFIK_HUMAN_ID_SUCCESS",
				token: data?.token,
				appLogin: data?.appLogin,
			};
			if (window.opener) {
				window.opener.postMessage(successEvent, targetOrigin);
			} else if (window.parent && window.parent !== window) {
				window.parent.postMessage(successEvent, targetOrigin);
			}
		}
		this._embedBridge?.emit("verifik:completed", {
			flowType: "human_authn",
			status: "Approved",
			projectId: this.projectId,
			projectFlowId: (this.projectFlow as any)?._id || null,
			token: data?.token,
			appLogin: data?.appLogin,
		});

		if (this._smartLinkRuntime?.hasActiveSession()) {
			void this._smartLinkRuntime.finalizeAndHandoff({
				outcomeType: "access",
				token: data?.token,
			});
			return;
		}

		if (this.isCombined && this._route.snapshot.queryParamMap.get("oidc_request")) {
			void this._returnToOpenIdApp(data?.token);
			return;
		}

		this._goToApp(data?.token);
	}

	/** Not when another page is waiting for the answer: it gets it right away. */
	private get _canOfferPasskey(): boolean {
		return (
			this.projectFlow?.loginSettings?.allowPasskeys === true &&
			!this.isCombined &&
			!window.opener &&
			window.parent === window &&
			!this._smartLinkRuntime?.hasActiveSession()
		);
	}

	private async _offerPasskey(data: SignedIn | undefined): Promise<void> {
		// From here on this sign-in counts, not the one before it.
		this._passkeyOffer.takeSignedIn(this.projectId);

		if ((await this._passkeyOffer.find(this.projectFlow, data?.token || "")) !== "save") {
			this._finish(data);
			return;
		}

		this._signedIn = data;
		this.step = "offer";
		this._cdr.markForCheck();
	}

	async savePasskey(): Promise<void> {
		if (this.isSavingPasskey) return;

		this.isSavingPasskey = true;
		this.hasPasskeyFailed = false;

		try {
			await this._passkeyOffer.save(this._signedIn?.token || "");

			this._finish(this._signedIn);
			if (this.isDoor && isGreetingOn(this.projectFlow?.loginSettings)) rememberWay(this.projectId, "passkey");
		} catch {
			this.hasPasskeyFailed = true;
		} finally {
			this.isSavingPasskey = false;
			this._cdr.markForCheck();
		}
	}

	skipPasskey(): void {
		this._finish(this._signedIn);
	}

	/** The person got in with a code and came here to save a passkey. */
	get isAlreadyIn(): boolean {
		return this._passkeyOffer.isKept(this.projectId);
	}

	/** Leaves the passkey for another day and goes in with that code. */
	enterWithoutPasskey(): void {
		const token = this._passkeyOffer.takeSignedIn(this.projectId);

		if (!token) return;

		this._stopQrCamera();
		this.step = "success";
		if (this.isDoor && isGreetingOn(this.projectFlow?.loginSettings)) rememberWay(this.projectId, "code");
		this._goToApp(token);
	}

	private _goToApp(token: string): void {
		this.staysHere = !this._authService.handleRedirect(this.projectFlow!, this.projectId, token, "login", false, {
			opensVerifik: this.project?.opensVerifik,
		});
		this._cdr.markForCheck();
	}

	private async _returnToOpenIdApp(token: string): Promise<void> {
		try {
			const { data } = await this._oidc.completeAuthorization(token, this._route.snapshot.queryParamMap.get("oidc_request")!);

			window.location.href = data.redirectTo;
		} catch {
			this.combinedProblem = "failed";
			this.step = "error";
			this._cdr.markForCheck();
		}
	}

	private async _handleTurnstileFallbackAndRetry(payload: HumanIdLoginPayload, err: any): Promise<void> {
		try {
			const fallbackData = this._antiBotChallengeService.extractFallbackData(err);
			if (!fallbackData?.turnstileSiteKey) {
				throw new Error(err?.error?.message || "Turnstile fallback site key missing");
			}

			const turnstileToken = await this._antiBotChallengeService.handleTurnstileFallback(
				fallbackData.turnstileSiteKey
			);
			const freshHeaders = await this._antiBotChallengeService.prepareVerificationHeaders(this.projectId);
			const retryHeaders: Record<string, string> = {
				...(AntiBotChallengeService.extractValidHeaders(freshHeaders) || {}),
				"X-Turnstile-Token": turnstileToken,
			};

			this._sendHumanIdLogin(payload, retryHeaders, true);
		} catch (fallbackErr: any) {
			this.rawErrorMessage = fallbackErr?.error?.message || fallbackErr?.message || err?.error?.message;
			this.combinedProblem = "failed";
			this.errorMessageKey = "human_id_login.verification_failed";
			this.step = "error";
			this.selfiePhase = "idle";
			this._cdr.markForCheck();
		}
	}

	retry(): void {
		this.errorMessageKey = null;
		this.rawErrorMessage = null;
		this.faceBase64 = null;
		this.selfiePhase = "idle";
		if (this.sessionCode || this.identifier) {
			this.step = "selfie";
		} else {
			this.step = "input";
			if (this.inputMode === "qr_camera") {
				setTimeout(() => {
					void this._startQrCameraMode();
				}, 100);
			}
		}
		this._cdr.markForCheck();
	}

	backToSignIn(): void {
		this._router.navigate(["/sign-in", this.projectId]);
	}

	// ------------------------------------------------------------------------
	// Door design
	// ------------------------------------------------------------------------
	get doorScreen(): string {
		if (this.step === "error" && this.isCombined) return this.combinedProblem;
		if (this.step === "error") {
			if (this.errorMessageKey === "human_id_login.camera_permission_denied") return "camera";

			return this.project ? doorProblem(this.rawErrorMessage) : "down";
		}
		if (this.step === "input" && this.inputMode === "text_paste") return "paste";

		// Sending the photo is the same screen as taking it, so nothing moves under the person's eyes.
		return this.step === "submitting" ? "selfie" : this.step;
	}

	get doorLayout(): DoorLayout {
		if (this.doorScreen === "paste") return "type";

		return this.doorScreen === "selfie" || this.doorScreen === "input" ? "camera" : "rest";
	}

	get doorWindow(): DoorWindow {
		if (this.doorScreen === "camera") return "camera-off";
		if (this.doorScreen === "closed") return "no";
		if (this.doorScreen === "offer") return "key";
		if (this.doorScreen === "break" || this.doorScreen === "down") return this.doorScreen;

		return this.doorScreen === "selfie" || this.doorScreen === "input" ? "custom" : "glass";
	}

	/** The other ways in that this project turned on. */
	get otherWays(): DoorWay[] {
		const login = this.projectFlow?.loginSettings;
		const ways: DoorWay[] = [];

		if (this.isCombined || this.isAlreadyIn) return ways;

		if (login?.allowPasskeys && typeof window.PublicKeyCredential === "function") ways.push("passkey");
		if (login?.email || login?.phone) ways.push("code");
		if (login?.magicLink) ways.push("link");

		return ways;
	}

	get isCombined(): boolean {
		return isCombinedSignIn(this.projectFlow);
	}

	/** The face step says what to do next. Only its first title changes after a passkey. */
	get faceTitleKey(): string {
		const title = this.face?.titleKey || "door.face_title";

		return title === "door.face_title" && this.isCombined && this.checksDone ? "door.both_face_title" : title;
	}

	/** Checks passed out of two. Empty when the face is the only one. */
	get checksDone(): number | null {
		if (!this.isCombined) return null;
		if (this.step === "success") return 2;

		return this._combined.hasUsedPasskey && this.step !== "error" ? 1 : 0;
	}

	/** The person has their HumanID as a file or a code, and shows it on this page. */
	private get _isHumanIdKeptByPerson(): boolean {
		const sources = (this.projectFlow?.linkedProjectsMeta || []).filter((project) => project.status === "active");
		const source =
			sources.find((project) => project.flowType === "humanAuthn") ||
			sources.find((project) => project.flowType === "onboarding" && project.humanAuthn?.enabled === true);

		return source?.humanAuthn?.storageProvider === "none";
	}

	/** Both checks start again. When the problem was ours, the passkey still counts and only the photo is taken again. */
	startCombinedAgain(): void {
		if (this.combinedProblem === "down" || this.combinedProblem === "break") {
			this.faceBase64 = null;
			this._startCombinedFaceStep();
			return;
		}

		this._combined.clear();
		this._combined.openSignIn(this.projectId);
	}

	tryAgain(): void {
		if (this.project) this.retry();
		else window.location.reload();
	}

	useAnotherWay(way: DoorWay | "choose" = "choose"): void {
		this._router.navigate(["/sign-in", this.projectId], { state: { doorWay: way } });
	}

	private _rememberFace(): void {
		if (!isGreetingOn(this.projectFlow?.loginSettings)) {
			dropHeldContact(this.projectId);
			return;
		}

		keepHeldContact(this.projectId);
		rememberWay(this.projectId, this.isCombined ? "passkey" : "face");
	}
}
