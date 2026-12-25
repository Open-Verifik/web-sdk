import { CommonModule } from "@angular/common";
import {
	ChangeDetectionStrategy,
	ChangeDetectorRef,
	Component,
	ElementRef,
	EventEmitter,
	Input,
	OnDestroy,
	OnInit,
	Output,
	ViewChild,
} from "@angular/core";

export type StepUpCameraState = "idle" | "starting" | "ready" | "captured" | "denied" | "unavailable";

@Component({
	selector: "step-up-camera",
	standalone: true,
	imports: [CommonModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	styles: [
		`
			:host {
				display: block;
			}

			.camera-shell {
				display: flex;
				flex-direction: column;
				gap: 0.75rem;
			}

			.viewfinder {
				position: relative;
				width: 100%;
				aspect-ratio: 4 / 3;
				border-radius: 1rem;
				overflow: hidden;
				background: #0f172a;
				border: 1.5px solid var(--su-border, #64748b);
			}

			.viewfinder-video,
			.viewfinder-preview {
				width: 100%;
				height: 100%;
				object-fit: cover;
				display: block;
			}

			.viewfinder-video {
				transform: scaleX(-1);
			}

			.is-hidden {
				display: none;
			}

			.oval-overlay {
				position: absolute;
				inset: 0;
				display: flex;
				align-items: center;
				justify-content: center;
				pointer-events: none;
			}

			.oval-frame {
				width: 56%;
				height: 82%;
				max-width: 210px;
				max-height: 256px;
				border-radius: 50%;
				border: 3px dashed #cbd5e1;
				box-shadow: 0 0 0 9999px rgba(15, 23, 42, 0.42);
			}

			.oval-frame-ready {
				border-color: #34d399;
			}

			.camera-hint {
				position: absolute;
				inset-block-end: 0.625rem;
				inset-inline: 0.75rem;
				display: flex;
				justify-content: center;
				pointer-events: none;
			}

			.camera-hint-pill {
				border-radius: 9999px;
				padding: 0.25rem 0.75rem;
				font-size: 0.75rem;
				font-weight: 500;
				color: #f8fafc;
				background: rgba(15, 23, 42, 0.82);
				border: 1px solid rgba(148, 163, 184, 0.55);
			}

			.camera-fallback {
				border-radius: 0.875rem;
				border: 1.5px solid var(--su-warn-border, #b45309);
				background: var(--su-warn-bg, #fffbeb);
				color: var(--su-warn-text, #78350f);
				padding: 1rem;
				font-size: 0.8125rem;
				line-height: 1.45;
			}

			.camera-actions {
				display: flex;
				flex-wrap: wrap;
				gap: 0.625rem;
			}

			.btn-primary {
				flex: 1 1 auto;
				min-height: 2.625rem;
				border-radius: 0.75rem;
				padding: 0.625rem 1rem;
				font-size: 0.875rem;
				font-weight: 600;
				border: 1px solid transparent;
				cursor: pointer;
				transition: opacity 0.15s ease;
			}

			.btn-primary:disabled {
				opacity: 0.55;
				cursor: not-allowed;
			}

			.btn-secondary {
				flex: 0 1 auto;
				min-height: 2.625rem;
				border-radius: 0.75rem;
				padding: 0.625rem 1rem;
				font-size: 0.875rem;
				font-weight: 500;
				background: var(--su-surface-subtle, #f1f5f9);
				color: var(--su-text, #0f172a);
				border: 1.5px solid var(--su-border, #64748b);
				cursor: pointer;
			}

			.btn-secondary:disabled {
				opacity: 0.55;
				cursor: not-allowed;
			}

			.upload-label {
				display: inline-flex;
				align-items: center;
				justify-content: center;
				min-height: 2.5rem;
				border-radius: 0.75rem;
				padding: 0.5rem 0.875rem;
				font-size: 0.8125rem;
				font-weight: 600;
				background: var(--su-surface, #ffffff);
				color: var(--su-text, #0f172a);
				border: 1.5px solid var(--su-border, #64748b);
				cursor: pointer;
			}

			.sr-only-input {
				position: absolute;
				width: 1px;
				height: 1px;
				padding: 0;
				margin: -1px;
				overflow: hidden;
				clip: rect(0, 0, 0, 0);
				white-space: nowrap;
				border: 0;
			}
		`,
	],
	template: `
		<div class="camera-shell">
			<div
				*ngIf="cameraState === 'starting' || cameraState === 'ready' || cameraState === 'captured'"
				class="viewfinder"
			>
				<video
					#videoEl
					autoplay
					playsinline
					muted
					class="viewfinder-video"
					[class.is-hidden]="cameraState === 'captured'"
				></video>

				<img
					*ngIf="cameraState === 'captured' && capturedImage"
					[src]="capturedImage"
					alt="Captured selfie preview"
					class="viewfinder-preview"
				/>

				<div *ngIf="cameraState !== 'captured'" class="oval-overlay" aria-hidden="true">
					<div class="oval-frame" [class.oval-frame-ready]="cameraState === 'ready'"></div>
				</div>

				<div class="camera-hint" role="status" aria-live="polite">
					<span class="camera-hint-pill">
						<ng-container *ngIf="cameraState === 'starting'">Starting camera...</ng-container>
						<ng-container *ngIf="cameraState === 'ready'">{{ hint }}</ng-container>
						<ng-container *ngIf="cameraState === 'captured'">Selfie captured. Review or retake.</ng-container>
					</span>
				</div>
			</div>

			<div *ngIf="cameraState === 'denied' || cameraState === 'unavailable'" class="camera-fallback" role="alert">
				<p class="font-semibold">{{ cameraErrorTitle }}</p>
				<p class="mt-1">{{ cameraErrorDetail }}</p>
				<div class="mt-3 flex flex-wrap gap-2">
					<button
						type="button"
						class="btn-secondary"
						[disabled]="submitting"
						(click)="startCamera()"
					>
						Retry Camera
					</button>
					<label *ngIf="allowFileFallback" class="upload-label">
						<span>Upload Selfie Photo</span>
						<input
							type="file"
							accept="image/*"
							capture="user"
							class="sr-only-input"
							[disabled]="submitting"
							(change)="onFallbackFileSelected($event)"
						/>
					</label>
				</div>
			</div>

			<div class="camera-actions">
				<button
					*ngIf="cameraState === 'idle'"
					type="button"
					class="btn-primary"
					[style.backgroundColor]="buttonColor"
					[style.color]="buttonTextColor"
					[disabled]="submitting"
					(click)="startCamera()"
				>
					Start Camera
				</button>

				<button
					*ngIf="cameraState === 'ready' || cameraState === 'starting'"
					type="button"
					class="btn-primary"
					[style.backgroundColor]="buttonColor"
					[style.color]="buttonTextColor"
					[disabled]="submitting || cameraState !== 'ready'"
					(click)="captureSelfie()"
				>
					Capture Selfie
				</button>

				<ng-container *ngIf="cameraState === 'captured'">
					<button
						type="button"
						class="btn-secondary"
						[disabled]="submitting"
						(click)="retakeSelfie()"
					>
						Retake
					</button>
					<button
						*ngIf="showSubmitButton"
						type="button"
						class="btn-primary"
						[style.backgroundColor]="buttonColor"
						[style.color]="buttonTextColor"
						[disabled]="submitting || !capturedImage"
						(click)="submitCaptured()"
					>
						{{ submitting ? "Verifying..." : submitLabel }}
					</button>
				</ng-container>
			</div>
		</div>
	`,
})
export class StepUpCameraComponent implements OnInit, OnDestroy {
	@Input() hint = "Center your face inside the oval guide";
	@Input() submitLabel = "Verify Selfie";
	@Input() submitting = false;
	@Input() autoStart = true;
	@Input() showSubmitButton = true;
	@Input() allowFileFallback = true;
	@Input() buttonColor = "#1d4ed8";
	@Input() buttonTextColor = "#ffffff";

	@Output() imageChanged = new EventEmitter<string | null>();
	@Output() submitted = new EventEmitter<string>();

	@ViewChild("videoEl") videoRef?: ElementRef<HTMLVideoElement>;

	cameraState: StepUpCameraState = "idle";
	capturedImage: string | null = null;
	cameraErrorTitle = "Camera access unavailable";
	cameraErrorDetail =
		"Allow camera permission in your browser settings and click Retry Camera, or upload a selfie photo instead.";

	private _stream: MediaStream | null = null;
	private _destroyed = false;

	constructor(private _cdr: ChangeDetectorRef) {}

	ngOnInit(): void {
		if (this.autoStart) {
			void this.startCamera();
		}
	}

	ngOnDestroy(): void {
		this._destroyed = true;
		this.stopCamera();
	}

	async startCamera(): Promise<void> {
		if (this._destroyed) return;
		this.stopCamera();
		this.capturedImage = null;
		this.imageChanged.emit(null);

		if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
			this.cameraState = "unavailable";
			this.cameraErrorTitle = "Camera API is unavailable";
			this.cameraErrorDetail =
				"This browser or context does not support WebRTC camera capture. Upload a selfie photo to continue.";
			this._cdr.markForCheck();
			return;
		}

		this.cameraState = "starting";
		this._cdr.markForCheck();

		try {
			const stream = await navigator.mediaDevices.getUserMedia({
				video: { facingMode: "user" },
			});
			if (this._destroyed) {
				stream.getTracks().forEach((t) => t.stop());
				return;
			}
			this._stream = stream;
			// Wait a microtask so *ngIf renders the <video #videoEl> element before binding srcObject.
			await Promise.resolve();
			const video = this.videoRef?.nativeElement;
			if (!video || this._destroyed) {
				this.stopCamera();
				return;
			}
			video.onloadedmetadata = () => {
				if (!this._destroyed && this.cameraState === "starting") {
					this.cameraState = "ready";
					this._cdr.markForCheck();
				}
			};
			video.srcObject = stream;
			await video.play().catch(() => undefined);
			if (!this._destroyed && video.readyState >= 2) {
				this.cameraState = "ready";
				this._cdr.markForCheck();
			}
		} catch (err: any) {
			this.stopCamera();
			const name = err?.name || "";
			if (name === "NotAllowedError" || name === "PermissionDeniedError") {
				this.cameraState = "denied";
				this.cameraErrorTitle = "Camera permission denied";
				this.cameraErrorDetail =
					"Grant camera permission for this site and retry, or upload a selfie image below.";
			} else {
				this.cameraState = "unavailable";
				this.cameraErrorTitle = "Unable to start camera";
				this.cameraErrorDetail =
					err?.message || "No usable front camera was detected. You can upload a selfie photo below.";
			}
			this._cdr.markForCheck();
		}
	}

	captureSelfie(): void {
		const video = this.videoRef?.nativeElement;
		if (!video || video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
			return;
		}
		const canvas = document.createElement("canvas");
		canvas.width = video.videoWidth;
		canvas.height = video.videoHeight;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

		const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
		this.capturedImage = dataUrl;
		this.cameraState = "captured";
		this.stopCamera();
		this.imageChanged.emit(dataUrl);
		this._cdr.markForCheck();
	}

	retakeSelfie(): void {
		this.capturedImage = null;
		this.imageChanged.emit(null);
		void this.startCamera();
	}

	submitCaptured(): void {
		if (!this.capturedImage || this.submitting) return;
		this.submitted.emit(this.capturedImage);
	}

	onFallbackFileSelected(event: Event): void {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];
		if (!file || !file.type.startsWith("image/")) return;

		const reader = new FileReader();
		reader.onload = () => {
			if (this._destroyed || typeof reader.result !== "string") return;
			this.stopCamera();
			this.capturedImage = reader.result;
			this.cameraState = "captured";
			this.imageChanged.emit(this.capturedImage);
			this._cdr.markForCheck();
		};
		reader.readAsDataURL(file);
		input.value = "";
	}

	stopCamera(): void {
		if (this._stream) {
			this._stream.getTracks().forEach((track) => track.stop());
			this._stream = null;
		}
		const video = this.videoRef?.nativeElement;
		if (video && video.srcObject) {
			video.srcObject = null;
		}
	}
}
