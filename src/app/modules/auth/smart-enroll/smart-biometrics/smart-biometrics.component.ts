import { CommonModule } from "@angular/common";
import { Component, ElementRef, OnDestroy, ViewChild } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { fuseAnimations } from "@fuse/animations";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import QRCode from "qrcode";
import { Subject } from "rxjs";

import { ProjectFlow } from "app/core/classes/project-flow.class";
import { Project } from "app/core/classes/project.class";
import { DemoService } from "app/modules/demo/demo.service";
import { KYCService } from "../../kyc.service";
import { PasswordlessService } from "../../passwordless.service";
import { AppRegistration, BiometricValidation, ImageScan } from "../../project";
import { EnrollSettings, SmartEnrollService } from "../smart-enroll.service";
import { SmartErrorDisplayComponent } from "../smart-error-display/smart-error-display.component";
import { VerifySelfieComponent } from "app/modules/auth/verify/verify-selfie.component";
import { VerifySelfie3dComponent } from "app/modules/auth/verify/liveness-3d/verify-selfie-3d.component";
import { SmartLivenessDemoComponent } from "../smart-liveness/smart-liveness-demo.component";
import { ApiErrorService } from "app/core/services/api-error.service";
import { livenessQualityMessageCode, parseLivenessFailure } from "app/modules/auth/liveness-failure";
import { environment } from "environments/environment";
import { NeuralFaceComponent } from "./neural-face/neural-face.component";

const DEV_FACE_FILE_MAX_BYTES = 6 * 1024 * 1024;

/** Top inset for `smart-liveness` when the fixed dev toolbar is shown (keep in sync with bar height). */
const DEV_BIOMETRICS_HOST_PADDING_TOP_PX = 132;

/** English-only copy for the dev-only upload strip (not in locale files; production hides this UI). */
const DEV_BIOMETRICS_COPY = {
	chooseFile: "Choose face image",
	fileHint: "JPEG or PNG, max 6 MB. Same API payload as camera capture.",
	title: "Developer mode (local only)",
	uploadImage: "Upload image (dev)",
	useCamera: "Use camera",
	warning:
		"For local testing only. Uploading a still image skips live capture and may not reflect real liveness behavior. Do not use for production or security decisions.",
} as const;

@Component({
	animations: fuseAnimations,
	imports: [
		CommonModule,
		MatButtonModule,
		MatIconModule,
		MatProgressSpinnerModule,
		VerifySelfieComponent,
		VerifySelfie3dComponent,
		SmartLivenessDemoComponent,
		SmartErrorDisplayComponent,
		TranslocoModule,
		NeuralFaceComponent,
	],
	selector: "smart-biometrics",
	standalone: true,
	styleUrls: ["../smart-enroll.component.scss", "./smart-biometrics-selfie.scss"],
	templateUrl: "./smart-biometrics.component.html",
})
export class SmartBiometricsComponent implements OnDestroy {
	@ViewChild("faceCardCanvas", { static: true }) faceCardCanvas: ElementRef<HTMLCanvasElement>;
	@ViewChild("qrCodeCanvas") qrCodeCanvas: ElementRef<HTMLCanvasElement>;

	/** Non-production only: from `environment.allowDevFaceFileUpload`. */
	readonly allowDevFaceFileUpload: boolean = environment.allowDevFaceFileUpload === true;

	loadingQRCode: boolean = false;

	appRegistration: AppRegistration;
	cameraQualityLow: boolean = false;
	confirmedInstructions: boolean = false;
	demoData: any;
	demoModeChoice: "own" | "demo" | "" = "";
	enrollSettings: EnrollSettings;
	errorContent: { message: string; livenessScore?: number; livenessMinScore?: number };
	errorResult: boolean;
	faceIdCard: string;
	project: Project;
	projectFlow: ProjectFlow;
	retrySubject: Subject<void> = new Subject<void>();
	showMobileQRModal: boolean = false;
	successfulUploadSubject: Subject<void> = new Subject<void>();
	useDemoData: boolean = false;
	/** The camera was refused: explain it instead of leaving an empty capture. */
	cameraBlocked = false;
	/** 3D by default. Falls back to the oval selfie when 3D cannot run or the project asks for 2D. */
	selfieCapture: "3d" | "2d" = "3d";
	selfiePhase: "idle" | "liveness" | "compare" | "finishing" = "idle";
	/** Dev-only input mode when `allowDevFaceFileUpload` is true. */
	devBiometricInputMode: "camera" | "upload" = "camera";

	readonly devBiometricsCopy = DEV_BIOMETRICS_COPY;

	readonly devBiometricsHostPaddingTopPx = DEV_BIOMETRICS_HOST_PADDING_TOP_PX;

	constructor(
		private _apiErrorService: ApiErrorService,
		private _demoService: DemoService,
		private _KYCService: KYCService,
		private _passwordlessService: PasswordlessService,
		private _smartEnrollService: SmartEnrollService,
		private _translocoService: TranslocoService
	) {
		this.enrollSettings = this._smartEnrollService.enrollSettings;

		this.appRegistration = this._KYCService.appRegistration;
		this.project = this._passwordlessService.currentProject;
		this.projectFlow = this._passwordlessService.currentProjectFlow;

		this.errorResult = this._smartEnrollService.store.biometric.remaining === 0;
		this.errorContent = { message: "" };
		this.selfieCapture = (this.projectFlow?.onboardingSettings?.liveness as { captureMode?: string })?.captureMode === "2d" ? "2d" : "3d";

		this.demoModeChoice = this._demoService.demoModeChoice;
		this.useDemoData = this.demoModeChoice === "demo";
		this.demoData = this._demoService.getDemoData();
	}

	ngOnDestroy() {
		this.successfulUploadSubject.complete();
		this.retrySubject.complete();
	}

	private _createBiometricValidation(body: any) {
		this._smartEnrollService.setSkippedBiometric(false);

		this._KYCService.createBiometricValidation(body).subscribe({
			next: (response) => {
				this.appRegistration.biometricValidation = response.data.biometricValidation as BiometricValidation;
				this.appRegistration.person = response.data.person;
				this.appRegistration.face = null;

				this._smartEnrollService.setLivenessScore(response.data.biometricValidation.livenessScore);

				if (this.appRegistration.documentValidation && this.appRegistration.biometricValidation) {
					this.selfiePhase = "compare";
					this._KYCService.compareFaces().subscribe({
						next: (response) => {
							this.appRegistration.compareFaceVerification = response.data.compareFaceVerification;

							this._smartEnrollService.setCompareScore(response.data.compareFaceVerification.result.score);
						},
						error: (error) => this._handleError(error),
						complete: () => {
							this._syncAppRegistration("end", "ONGOING");
							this.successfulUploadSubject.next();
							this._smartEnrollService.goToNextStep();
						},
					});

					return;
				}

				this._syncAppRegistration("end", "ONGOING");
				this._smartEnrollService.goToNextStep();
				this.successfulUploadSubject.next();
			},
			error: (error) => this._handleError(error),
		});
	}

	private _handleError(exception: any): void {
		if (exception?.error?.code === "PaymentRequired") {
			this._smartEnrollService.insufficientCreditsTrigger();
			return;
		}

		const parsed = parseLivenessFailure(exception);
		const rawMessage = exception?.error?.message || "";
		const err = exception?.error as Record<string, unknown> | null | undefined;

		if (!parsed.quality) this._smartEnrollService.subtractAttempt("biometric");

		const remainingFromApi = parsed.remainingAttempts ?? err?.remainingAttempts;
		if (remainingFromApi != null && typeof this._smartEnrollService.store.biometric.limit === "number") {
			this._smartEnrollService.setAttempts("biometric", Number(remainingFromApi), this._smartEnrollService.store.biometric.limit);
		}

		// Handle liveness_failed with score: show error screen (do not go to result step)
		const str = rawMessage.split("@");
		const isLivenessFailedWithScore = str.length > 1 && String(str[0]).includes("liveness_failed");

		if (isLivenessFailedWithScore) {
			const parsedScore = parseFloat(str[1]) || 0;
			this._smartEnrollService.setLivenessScore(parsedScore);

			this.errorResult = true;
			const livenessMinScore = this._smartEnrollService.store.biometric.livenessMinScore ?? (err?.minimumScore != null ? Number(err.minimumScore) : null);
			const livenessScoreFromApi = err?.livenessScore;
			const livenessScore = livenessScoreFromApi != null ? Number(livenessScoreFromApi) : parsedScore;
			this.errorContent = {
				message: "liveness_failed",
				livenessScore: Number.isFinite(livenessScore) ? livenessScore : parsedScore,
				livenessMinScore: livenessMinScore != null ? Number(livenessMinScore) : null,
			};
			return;
		}

		// Extract error code from "400:message" or "409:message" format
		const colonMatch = rawMessage.match(/^\d{3}:(.+)$/);
		const errorCode = colonMatch ? colonMatch[1].trim() : rawMessage;

		// Handle person_already_set - allow proceed if biometricValidation exists
		if (errorCode === "person_already_set" && this.appRegistration.biometricValidation) {
			this._smartEnrollService.goToNextStep();
			return;
		}

		this._apiErrorService.normalize(exception);

		// Map common error messages to translation keys
		const messageCode = this._mapErrorToTranslationKey(parsed.reason || errorCode);
		this.errorResult = true;
		this.errorContent = { message: messageCode };
	}

	private _mapErrorToTranslationKey(errorMessage: string): string {
		const qualityCode = livenessQualityMessageCode(errorMessage);
		if (qualityCode) return qualityCode;

		// Map readable error messages to snake_case translation keys
		const errorMappings: Record<string, string> = {
			"The face is not in the center": "face_not_centered",
			"face_not_in_center": "face_not_centered",
			"The face rotation angle is too large": "face_rotation_too_large",
			"face_rotation_angle_too_large": "face_rotation_too_large",
			"The face is occluded": "face_occluded",
			"face_is_occluded": "face_occluded",
			"No face detected": "no_face_detected",
			"Multiple faces detected": "multiple_faces_detected",
			"The image has more than one face": "multiple_faces_detected",
			"Face too far": "face_too_far",
			"Face too close": "face_too_close",
			"Poor lighting": "poor_lighting",
			"Face not visible": "face_not_visible",
			"Image is too large. Please capture the photo again.": "image_too_large",
			"Image is too large": "image_too_large",
			"ERR_PAYLOAD_IS_TOO_LARGE": "image_too_large",
			"ERR_LIVENESS_FACE_CLOSE_TO_BORDER": "face_close_to_border",
			face_close_to_border: "face_close_to_border",
		};

		// Check if we have a direct mapping
		if (errorMappings[errorMessage]) {
			return errorMappings[errorMessage];
		}

		// If already a valid snake_case key, use it
		if (/^[a-z]+(?:_[a-z]+)*$/.test(errorMessage)) {
			return errorMessage;
		}

		// Default fallback
		return "liveness_failed";
	}

	private _syncAppRegistration(step: string, status?: string, action?: string) {
		this._KYCService.syncAppRegistration(step, status).subscribe({
			next: () => {},
			error: () => {},
			complete: () => {},
		});
	}

	get canSkipLiveness(): boolean {
		return this.projectFlow?.onboardingSettings?.steps?.liveness === "optional";
	}

	onSelfieCaptured(imageScan: ImageScan): void {
		this.selfiePhase = "liveness";
		this.onImageScan(imageScan);
	}

	onImageScan(imageScan: ImageScan) {
		const body: any = {
			image: imageScan.face,
			os: this.demoData.OS,
			force: !!this.appRegistration.biometricValidation,
		};

		this._createBiometricValidation(body);
	}

	/**
	 * Dev-only: reads a selected image file and submits the same payload shape as live capture.
	 */
	onDevFaceFileSelected(event: Event): void {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];
		if (!file) {
			return;
		}

		if (!file.type.startsWith("image/")) {
			console.warn("[dev face upload] File must be an image.");
			input.value = "";
			return;
		}

		if (file.size > DEV_FACE_FILE_MAX_BYTES) {
			console.warn("[dev face upload] File too large (max 6 MB).");
			input.value = "";
			return;
		}

		const reader = new FileReader();
		reader.onload = () => {
			const dataUrl = String(reader.result ?? "");
			const commaIdx = dataUrl.indexOf(",");
			const base64 = commaIdx >= 0 ? dataUrl.slice(commaIdx + 1) : dataUrl;

			this.onImageScan({
				base64Image: base64,
				face: base64,
				force: !!this.appRegistration.biometricValidation,
				front: true,
				inputMethod: "FILE_UPLOAD",
				rawImage: dataUrl,
				source: "face",
			});
			input.value = "";
		};
		reader.onerror = () => {
			console.warn("[dev face upload] Failed to read file.");
			input.value = "";
		};
		reader.readAsDataURL(file);
	}

	retry() {
		this.selfiePhase = "idle";
		this.cameraBlocked = false;
		this.errorResult = false;
		this.errorContent = { message: "" };

		this.retrySubject.next();
	}

	skipStep() {
		if (this.projectFlow.onboardingSettings.steps.liveness === "mandatory") return;

		this._smartEnrollService.setSkippedBiometric(true);
		this._smartEnrollService.skipToStep("result");
	}

	confirmInstructions() {
		this.confirmedInstructions = true;
	}

	goBack() {
		this._smartEnrollService.goToPreviousStep();
	}

	/**
	 * Called when camera quality is detected as low.
	 */
	onCameraQualityLow(): void {
		this.cameraQualityLow = true;
	}

	/**
	 * Opens the mobile QR modal for switching to mobile.
	 */
	openMobileQRModal(): void {
		this.showMobileQRModal = true;
		this.loadingQRCode = true;

		setTimeout(() => {
			if (this.qrCodeCanvas) {
				this._generateQRCode(this.qrCodeCanvas.nativeElement, window.location.href);
			}
		}, 100);
	}

	/**
	 * Closes the mobile QR modal.
	 */
	closeMobileQRModal(): void {
		this.showMobileQRModal = false;
	}

	/**
	 * Generates a QR code on the given canvas.
	 */
	private async _generateQRCode(canvas: HTMLCanvasElement, text: string): Promise<void> {
		try {
			await QRCode.toCanvas(canvas, text, {
				errorCorrectionLevel: "L",
				width: 200,
				margin: 2,
			});
			this.loadingQRCode = false;
		} catch (e) {
			console.error("Failed to generate QR code:", e);
			this.loadingQRCode = false;
		}
	}
}
