import { CommonModule, NgIf } from "@angular/common";
import { AfterViewInit, Component, ElementRef, OnDestroy, OnInit, ViewChild, ViewEncapsulation } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatDividerModule } from "@angular/material/divider";
import { MatIconModule } from "@angular/material/icon";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { fuseAnimations } from "@fuse/animations";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import QRCode from "qrcode";

import { AuthService } from "app/core/auth/auth.service";
import { canClearPersistedSignUpAfterRedirect } from "app/core/services/app-registration-session.storage";
import { ProjectFlow } from "app/core/classes/project-flow.class";
import { Project } from "app/core/classes/project.class";
import { LanguagesComponent } from "app/layout/common/languages/languages.component";
import { VerifikMediaDisplayComponent } from "app/shared/components/verifik-media-display";
import { KYCService } from "../../kyc.service";
import { PasswordlessService } from "../../passwordless.service";
import { AppRegistration, Face } from "../../project";
import { EnrollSettings, EnrollStore, SmartEnrollService } from "../smart-enroll.service";
import { calibrateArcFaceCompareThreshold, DEFAULT_ARCFACE_COMPARE_MIN_SCORE } from "../../verify/verify-flow";

@Component({
	animations: fuseAnimations,
	encapsulation: ViewEncapsulation.None,
	imports: [
		CommonModule,
		MatButtonModule,
		MatIconModule,
		MatProgressSpinnerModule,
		MatDividerModule,
		NgIf,
		TranslocoModule,
		VerifikMediaDisplayComponent,
		LanguagesComponent,
	],
	selector: "smart-results",
	standalone: true,
	styleUrls: ["../smart-enroll.component.scss"],
	templateUrl: "./smart-results.component.html",
})
export class SmartResultsComponent implements OnInit, AfterViewInit, OnDestroy {
	@ViewChild("qrCodeCanvas", { static: false }) public qrCodeCanvas?: ElementRef<HTMLCanvasElement>;

	appRegistration: AppRegistration;
	biometricIncomplete: boolean = false;
	biometricSkipped: boolean = false;
	comparisonFailed: boolean = false;
	comparisonScore: number = 0;
	documentIncomplete: boolean = false;
	documentSkipped: boolean = false;
	enrollSettings: EnrollSettings;
	enrollStore: EnrollStore;
	errorContent: { message: string } | null = null;
	errorResult: boolean = false;
	face: Face | null = null;
	documentFace: Face | null = null;
	fetchingToken: boolean = false;
	redirectTokenError: string | null = null;
	identityLoading: boolean = false;
	livenessFailed: boolean = false;
	livenessScore: number = 0;
	isVerifikProject: boolean = false;
	loadingQRCode: boolean = false;
	loadingAppRegistrationZKP: boolean = false;
	project: Project;
	projectFlow: ProjectFlow;
	showQrCode: boolean = false;
	showZKPQRCode: boolean = false;
	private zkpRotationInterval: any;
	private isHoveringAvatar: boolean = false;
	private kycApprovalSubmitInFlight: boolean = false;
	private kycApprovalSubmitted: boolean = false;
	private endAndRedirectInFlight: boolean = false;

	/**
	 * Returns true when the appRegistration has already reached a finalized status.
	 * In that case we must not issue further sync() calls that would regress the record
	 * server-side or emit stale sync_* webhooks.
	 */
	private get _isTerminalStatus(): boolean {
		const status = this.appRegistration?.status;
		return status === "COMPLETED" || status === "COMPLETED_WITHOUT_KYC" || status === "FAILED";
	}

	constructor(
		private _smartEnrollService: SmartEnrollService,
		private _KYCService: KYCService,
		private _authService: AuthService,
		private _passwordlessService: PasswordlessService,
		private _translocoService: TranslocoService,
	) {
		this.appRegistration = this._KYCService.appRegistration;
		this.enrollSettings = this._smartEnrollService.enrollSettings;
		this.enrollStore = this._smartEnrollService.store;
		this.project = this._passwordlessService.currentProject;
		this.projectFlow = this._passwordlessService.currentProjectFlow;
		this.isVerifikProject = this._passwordlessService.isVerifikProject;

		this.errorResult = false;
	}

	ngOnInit(): void {
		this.biometricSkipped = this._smartEnrollService.wasSkippedBiometric();
		this.documentSkipped = this._smartEnrollService.wasSkippedDocument();

		this._checkScoreStatus();

		this._maybeSubmitKycApprovalRequest();

		this._requestIdentityImages();

		// Start rotation if ZKP already exists (e.g., on page reload)
		if (this.appRegistration?.zelfKey?.zelfQR) {
			// Use setTimeout to ensure component is fully initialized
			setTimeout(() => {
				this._startZKPQRCodeRotation();
			}, 100);
		}
	}

	ngAfterViewInit(): void {
		// QR code is generated on-demand when user clicks to show it
	}

	ngOnDestroy(): void {
		this._stopZKPQRCodeRotation();
	}

	private _checkScoreStatus() {
		const steps = this.projectFlow?.onboardingSettings?.steps;
		const compareFaceVerification = this.appRegistration.compareFaceVerification;
		const biometricValidation = this.appRegistration.biometricValidation;
		const compareScore = this.enrollStore.biometric.compareScore || compareFaceVerification?.result?.score || 0;
		const livenessScore = this.enrollStore.biometric.livenessScore || biometricValidation?.livenessScore || 0;

		this.comparisonScore = Math.round((compareScore || 0) * 100);
		this.livenessScore = Math.round((livenessScore || 0) * 100);
		this.comparisonFailed = false;
		this.errorResult = false;
		this.livenessFailed = false;
		this.documentIncomplete = this._isOptionalStepIncomplete(
			steps?.document,
			!!this.appRegistration.documentValidation,
			this.documentSkipped
		);
		this.biometricIncomplete = this._isOptionalStepIncomplete(
			steps?.liveness,
			!!this.appRegistration.biometricValidation,
			this.biometricSkipped
		);

		if (!this.documentSkipped && compareFaceVerification) {
			const backendPassed = compareFaceVerification?.result?.passed;

			if (backendPassed === false) {
				this.appRegistration.status = "FAILED";
				this.errorResult = true;
				this.comparisonFailed = true;
			} else if (backendPassed === undefined || backendPassed === null) {
				const calibratedCompareMin = calibrateArcFaceCompareThreshold(
					this.enrollStore.biometric.compareMinScore,
					DEFAULT_ARCFACE_COMPARE_MIN_SCORE
				);
				if (compareScore < calibratedCompareMin) {
					this.appRegistration.status = "FAILED";
					this.errorResult = true;
					this.comparisonFailed = true;
				}
			}
		}

		if (!this.biometricSkipped) {
			const backendLivenessStatus = biometricValidation?.status;

			if (backendLivenessStatus === "failed") {
				this.appRegistration.status = "FAILED";
				this.errorResult = true;
				this.livenessFailed = true;
			} else if (backendLivenessStatus !== "validated") {
				if (livenessScore < this.enrollStore.biometric.livenessMinScore) {
					this.appRegistration.status = "FAILED";
					this.errorResult = true;
					this.livenessFailed = true;
				}
			}
		}

		if (this.documentSkipped && this.biometricSkipped) {
			this.appRegistration.status = "COMPLETED_WITHOUT_KYC";
			return;
		}

		if (!this.errorResult) {
			this.appRegistration.status = "COMPLETED";

			if (this.zeroKnowledgeProofEnabled && !this.comparisonFailed && !this.livenessFailed) {
				this._createAppRegistrationZKP();
			}
		}
	}

	private _maybeSubmitKycApprovalRequest(): void {
		if (!this.isVerifikProject || !this.errorResult || this.kycApprovalSubmitted || this.kycApprovalSubmitInFlight) {
			return;
		}

		if (!this.comparisonFailed && !this.livenessFailed) {
			return;
		}

		if (this.documentSkipped && this.biometricSkipped) {
			return;
		}

		this.kycApprovalSubmitInFlight = true;

		this._KYCService.syncAppRegistration("end", "FAILED").subscribe({
			error: () => {},
		});

		this._KYCService.submitKycApprovalRequest().subscribe({
			next: () => {
				this.kycApprovalSubmitted = true;
			},
			error: () => {
				this.kycApprovalSubmitInFlight = false;
			},
			complete: () => {
				this.kycApprovalSubmitInFlight = false;
			},
		});
	}

	private _isOptionalStepIncomplete(step: string | undefined, hasValidation: boolean, skipped: boolean): boolean {
		return !skipped && step === "optional" && !hasValidation;
	}

	private _endAndRedirect() {
		// Prevent concurrent / duplicate end calls from firing two sync("end", ...) requests
		// which previously raced with tryAgain/goBack regressions.
		if (this.endAndRedirectInFlight || this.fetchingToken) return;

		this.endAndRedirectInFlight = true;
		this.fetchingToken = true;
		this.redirectTokenError = null;

		let _response = { token: null };

		const step = this.appRegistration.status === "COMPLETED_WITHOUT_KYC" ? "skipKYC" : "end";

		this._KYCService.syncAppRegistration(step, this.appRegistration.status).subscribe({
			next: (response) => {
				_response = response.data;
			},
			error: () => {
				this.fetchingToken = false;
				this.endAndRedirectInFlight = false;
				this.redirectTokenError = this._translocoService.translate("smart_enroll.redirect_token_error");
			},
			complete: () => {
				const token = _response.token;
				const projectId = this.project._id;

				if (!token || !projectId) {
					this.fetchingToken = false;
					this.endAndRedirectInFlight = false;
					this.redirectTokenError = this._translocoService.translate("smart_enroll.redirect_token_error");
					return;
				}

				this._authService.handleRedirect(
					this.projectFlow,
					projectId,
					token,
					"onboarding",
					Boolean(this.project.demoMode),
					{
						clearPersistedSession: canClearPersistedSignUpAfterRedirect({
							status: this.appRegistration?.status,
						}),
					}
				);
				this.fetchingToken = false;
			},
		});
	}

	private _extractFaces(arrayOfImages: Face[]): void {
		if (!arrayOfImages?.length) {
			this.identityLoading = false;
			return;
		}

		let fallbackFace: Face | undefined;

		for (let index = 0; index < arrayOfImages.length; index++) {
			const identityImage = arrayOfImages[index];

			if (identityImage.category === "documentFace") {
				this.documentFace = identityImage;
				continue;
			}

			if (identityImage.category === "face") {
				this.face = identityImage;
				continue;
			}

			if (!fallbackFace) fallbackFace = identityImage;
		}

		if (this.face?.base64) {
			this.face.base64 = this._normalizeFaceBase64(this.face.base64);
		}

		if (this.documentFace?.base64) {
			this.documentFace.base64 = this._normalizeFaceBase64(this.documentFace.base64);
		}

		if (!this.documentFace?.base64 && this.appRegistration.documentFace?.base64) {
			this.documentFace = {
				...this.appRegistration.documentFace,
				base64: this._normalizeFaceBase64(this.appRegistration.documentFace.base64),
			};
		}

		if (!this.face && fallbackFace) {
			this._setFace(fallbackFace);
			return;
		}

		this.identityLoading = false;
	}

	private _normalizeFaceBase64(base64?: string): string {
		if (!base64) return "";

		let normalized = base64;

		if (!normalized.includes("data:image")) {
			normalized = `data:image/jpeg;base64,${normalized}`;
		}

		const parts = normalized.split("data:image/jpeg;base64,");

		if (parts.length === 3) {
			normalized = normalized.replace("data:image/jpeg;base64,", "");
		}

		return normalized;
	}

	private async _generateQRCode(canvas: HTMLCanvasElement, text: string) {
		try {
			await QRCode.toCanvas(canvas, text, { errorCorrectionLevel: "L" });

			this.loadingQRCode = false;
		} catch (e) {}
	}

	private _prepareQrCode(): void {
		if (!this.qrCodeCanvas?.nativeElement) return;

		const canvas = this.qrCodeCanvas.nativeElement;

		this._generateQRCode(canvas, window.location.href);
	}

	private _requestIdentityImages(): void {
		if (this.documentNotDone && this.biometricNotDone) {
			this.identityLoading = false;
			this.face = null;

			return;
		}

		this.identityLoading = true;

		this._KYCService.getIdentityImages({}).subscribe({
			next: (response) => {
				this._extractFaces(response.data);
				this._tryCreateZKPAfterFaceLoaded();
			},
			error: () => {
				this.identityLoading = false;
			},
			complete: () => {},
		});
	}

	private _setFace(identityImage: Face) {
		const imageBase64 = identityImage?.base64;

		if (!imageBase64) {
			this.identityLoading = false;
			return;
		}

		const normalizedBase64 = imageBase64.includes("data:image")
			? imageBase64
			: `data:image/jpeg;base64,${imageBase64}`;
		const stringArr = normalizedBase64.split("data:image/jpeg;base64,");

		identityImage.base64 =
			stringArr.length === 3 ? normalizedBase64.replace("data:image/jpeg;base64,", "") : normalizedBase64;
		this.face = identityImage;
		this.face.base64 = this._normalizeFaceBase64(identityImage.base64);
		this.identityLoading = false;
	}

	private _tryCreateZKPAfterFaceLoaded(): void {
		// Only create ZKP if:
		// 1. Face is available
		// 2. ZKP is enabled
		// 3. Validations passed (no errors)
		// 4. ZKP doesn't already exist
		if (
			this.face?.base64 &&
			this.zeroKnowledgeProofEnabled &&
			!this.comparisonFailed &&
			!this.livenessFailed &&
			!this.errorResult &&
			!this.appRegistration.zelfKey
		) {
			this._createAppRegistrationZKP();
		}
	}

	get zeroKnowledgeProofEnabled(): boolean {
		if (!this.projectFlow) {
			return false;
		}

		// For v3, check the liveness property directly
		if (this.projectFlow.version >= 3) {
			const liveness = this.projectFlow.liveness as any;
			const isEnabled = liveness?.kycType === "zero_knowledge";
			return isEnabled;
		}

		// For v2, check onboardingSettings
		const onboardingSettings = this.projectFlow.onboardingSettings as any;
		const isEnabled = onboardingSettings?.livenessSettings?.kycType === "zero_knowledge";
		return isEnabled;
	}

	get documentNotDone(): boolean {
		return this.documentSkipped || this.documentIncomplete;
	}

	get biometricNotDone(): boolean {
		return this.biometricSkipped || this.biometricIncomplete;
	}

	get showProjectLogoInHeader(): boolean {
		return this.documentNotDone && this.biometricNotDone;
	}

	get showComparePreview(): boolean {
		return Boolean(this.errorResult && this.comparisonFailed && !this.documentSkipped && !this.biometricSkipped);
	}

	get documentFaceSrc(): string | null {
		return this.documentFace?.base64 || null;
	}

	get selfieSrc(): string | null {
		return this.face?.base64 || null;
	}

	get compareMinScorePercent(): number {
		const storedMin = this.appRegistration?.compareFaceVerification?.result?.compare_min_score;
		const minScore =
			storedMin !== undefined && storedMin !== null
				? calibrateArcFaceCompareThreshold(storedMin, DEFAULT_ARCFACE_COMPARE_MIN_SCORE)
				: calibrateArcFaceCompareThreshold(this.enrollStore.biometric.compareMinScore, DEFAULT_ARCFACE_COMPARE_MIN_SCORE);

		return Math.round(minScore * 100);
	}

	private _createAppRegistrationZKP(): void {
		// Only create if not already created and face is available
		if (this.loadingAppRegistrationZKP) {
			return;
		}

		if (this.appRegistration.zelfKey) {
			return;
		}

		if (!this.face?.base64) {
			return;
		}

		this.loadingAppRegistrationZKP = true;

		// Get face base64 (remove data URL prefix if present)
		const faceBase64 = this.face.base64.replace(/^data:image\/\w+;base64,/, "");

		this._KYCService.createAppRegistrationZkProof(faceBase64).subscribe({
			next: (response: any) => {
				if (response?.data?.zelfKey) {
					// Update appRegistration with zelfKey from response
					// The backend saves it to the database, so we update our local copy
					this.appRegistration.zelfKey = response.data.zelfKey;

					// Also update the appRegistration in KYCService so it persists
					this._KYCService.appRegistration.zelfKey = response.data.zelfKey;

					// Restart rotation if QR code is now available
					this._startZKPQRCodeRotation();
				}
			},
			error: (error) => {
				console.error("[ZKP] Error creating appRegistration ZKP:", error);
			},
			complete: () => {
				this.loadingAppRegistrationZKP = false;
			},
		});
	}

	private _startZKPQRCodeRotation(): void {
		// Only start rotation if ZKP is enabled and QR code is available
		if (!this.zeroKnowledgeProofEnabled) {
			return;
		}

		if (!this.appRegistration?.zelfKey?.zelfQR) {
			return;
		}

		// Clear any existing interval
		this._stopZKPQRCodeRotation();

		// Start rotation every 5 seconds
		this.zkpRotationInterval = setInterval(() => {
			if (!this.isHoveringAvatar) {
				this.showZKPQRCode = !this.showZKPQRCode;
			}
		}, 5000);
	}

	private _stopZKPQRCodeRotation(): void {
		if (this.zkpRotationInterval) {
			clearInterval(this.zkpRotationInterval);
			this.zkpRotationInterval = null;
		}
	}

	onAvatarHover(isHovering: boolean): void {
		this.isHoveringAvatar = isHovering;
		// Pause rotation while hovering
		if (isHovering) {
			this._stopZKPQRCodeRotation();
		} else {
			this._startZKPQRCodeRotation();
		}
	}

	onAvatarClick(): void {
		if (this.zeroKnowledgeProofEnabled && this.appRegistration?.zelfKey?.zelfQR) {
			this.showZKPQRCode = !this.showZKPQRCode;
			// Reset rotation timer
			this._stopZKPQRCodeRotation();
			this._startZKPQRCodeRotation();
		}
	}

	get zkpQRCodeUrl(): string | null {
		const hasZelfKey = !!this.appRegistration?.zelfKey;
		const hasZelfQR = !!this.appRegistration?.zelfKey?.zelfQR;

		if (!this.appRegistration?.zelfKey?.zelfQR) {
			return null;
		}

		// zelfQR might be a base64 string or a URL
		const qr = this.appRegistration.zelfKey.zelfQR;
		let result: string;

		if (qr.startsWith("data:") || qr.startsWith("http")) {
			result = qr;
		} else {
			// If it's just base64, add the data URL prefix
			result = `data:image/png;base64,${qr}`;
		}

		return result;
	}

	private _syncAppRegistration(step: string, status: string, action?: string) {
		let _response: any = null;

		this._KYCService.syncAppRegistration(step, status).subscribe({
			next: (response) => {
				_response = response.data;
			},
			error: () => {},
			complete: () => {
				const token = _response?.token;
				const projectId = this.project._id;

				if (!token || !projectId) return;
				if (status !== "COMPLETED_WITHOUT_KYC" && action !== "redirect") return;

				this._authService.handleRedirect(this.projectFlow, projectId, token, "onboarding");
			},
		});
	}

	exitApplication(): void {
		window.location.href = `${window.location.origin}/sign-up/${this.project._id}`;
	}

	isLoginToPlatformDisabled() {
		return this.fetchingToken || this.appRegistration.status === "FAILED" || this.comparisonFailed || this.livenessFailed;
	}

	loginToPlatform(): void {
		if (this.fetchingToken) return;

		this._endAndRedirect();
	}

	logout(): void {
		localStorage.clear();

		window.location.href = `${window.location.origin}/sign-up/${this.project._id}`;
	}

	onLanguageChange(lang: string): void {
		localStorage.setItem("currentLanguage", lang);
		this._translocoService.setActiveLang(lang);
	}

	toggleQrCode(): void {
		this.showQrCode = !this.showQrCode;

		if (this.showQrCode) {
			this.loadingQRCode = true;
			// Wait for view to update before generating QR code
			setTimeout(() => {
				if (this.qrCodeCanvas?.nativeElement) {
					this._prepareQrCode();
				} else {
					this.loadingQRCode = false;
				}
			}, 100);
		}
	}

	tryAgain(step: "document" | "biometric"): void {
		// tryAgain is intended for the error state only. If the registration is already
		// terminal (COMPLETED / COMPLETED_WITHOUT_KYC cleanly finalized), do NOT issue a
		// sync("...", "ONGOING") that would regress the record server-side and trigger a
		// stale sync_* webhook.
		if (!this.errorResult) return;
		if (this._isTerminalStatus && this.appRegistration?.status !== "FAILED") return;

		if (step === "document") {
			this._syncAppRegistration("document", "ONGOING");

			this._smartEnrollService.skipToStep(step);
			this._smartEnrollService.setDocumentMethod("");

			return;
		}

		this._syncAppRegistration("liveness", "ONGOING");

		this._smartEnrollService.skipToStep(step);
	}

	/**
	 * Navigate back to document or biometric step so the user can complete a skipped verification.
	 */
	goBackToStep(step: "document" | "biometric"): void {
		// Never regress a finalized registration back to ONGOING from the results screen.
		if (this._isTerminalStatus) return;

		if (step === "document") {
			this._smartEnrollService.setSkippedDocument(false);
			this._syncAppRegistration("document", "ONGOING");
			this._smartEnrollService.skipToStep("document");
			this._smartEnrollService.setDocumentMethod("");
			return;
		}

		this._smartEnrollService.setSkippedBiometric(false);
		this._syncAppRegistration("liveness", "ONGOING");
		this._smartEnrollService.skipToStep("biometric");
	}
}
