import { CommonModule } from "@angular/common";
import {
	ChangeDetectionStrategy,
	ChangeDetectorRef,
	Component,
	ElementRef,
	OnDestroy,
	OnInit,
	QueryList,
	ViewChildren,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import {
	type AuthenticationResponseJSON,
	base64URLStringToBuffer,
	bufferToBase64URLString,
} from "@simplewebauthn/browser";
import {
	StepUpInspectResponse,
	StepUpMethod,
	StepUpV3Service,
} from "app/core/services/step-up-v3.service";
import { StepUpCameraComponent } from "./step-up-camera.component";
import {
	detectHumanIdOs,
	extractHumanIdToken,
	validateHumanIdFormat,
} from "./step-up-human-id.util";

const SUPPORTED_STEP_UP_METHODS: StepUpMethod[] = [
	"passkey",
	"totp",
	"face_liveness",
	"human_id",
	"kyc",
];

const METHOD_LABELS: Record<StepUpMethod, string> = {
	passkey: "Passkey",
	totp: "Authenticator",
	face_liveness: "Face Liveness",
	human_id: "HumanID",
	kyc: "Gov KYC",
};

const ERROR_MESSAGES: Record<string, string> = {
	mfa_not_enrolled: "Authenticator (TOTP) is not enrolled on your account.",
	invalid_totp_code: "Invalid authenticator code. Check the 6-digit code and try again.",
	totp_code_replayed: "This authenticator code was already used. Wait for the next code and try again.",
	invalid_recovery_code: "Invalid or already used recovery code.",
	passkey_not_found: "This passkey is no longer registered on your account.",
	passkey_not_verified: "Passkey verification could not be confirmed.",
	face_not_enrolled: "No enrolled face reference was found for your account.",
	liveness_failed: "Liveness check did not pass. Ensure good lighting and look directly at the camera.",
	face_mismatch: "Your live selfie did not match your enrolled profile. Please retake and try again.",
	missing_human_id_proof: "No HumanID proof was found. Paste your HumanID or upload your HumanID QR image.",
	humanid_proof_requires_biometric: "HumanID verification requires a live selfie along with your HumanID proof.",
	human_id_not_verified: "HumanID verification failed. Ensure your selfie and HumanID proof match.",
	human_id_not_validated: "HumanID validation is not completed or verified yet.",
	human_id_proof_expired: "This HumanID proof has expired. Capture a fresh verification.",
	step_up_proof_replayed: "This verification proof has already been used. Perform a fresh verification.",
	kyc_not_completed: "Your Government KYC verification is not completed yet.",
	kyc_not_validated: "Your Government KYC document validation is not active or verified.",
	kyc_proof_expired: "Your Government KYC verification is older than 15 minutes. Complete a fresh KYC verification and try again.",
	kyc_document_mismatch: "The document number entered does not match your verified KYC record.",
	kyc_record_not_found: "No matching Government KYC record was found.",
	session_invalid: "Your session has expired or been revoked. Please sign in again.",
	step_up_expired: "This verification challenge has expired.",
	step_up_already_completed: "This verification challenge has already been completed.",
	step_up_subject_mismatch: "This verification record does not match the signed-in account for this challenge.",
	step_up_tenant_mismatch: "This verification record belongs to another project.",
};

type HumanIdMode = "enrolled" | "paste" | "qr_upload" | "token";

@Component({
	selector: "auth-step-up-challenge",
	standalone: true,
	imports: [CommonModule, FormsModule, StepUpCameraComponent],
	templateUrl: "./step-up-challenge.component.html",
	styleUrls: ["./step-up-challenge.component.scss"],
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StepUpChallengeComponent implements OnInit, OnDestroy {
	@ViewChildren("tabButton") tabButtons?: QueryList<ElementRef<HTMLButtonElement>>;

	challengeId = "";
	sessionToken = "";
	returnUrl = "";
	loading = true;
	submitting = false;
	passkeyInFlight = false;
	errorMessage = "";
	statusMessage = "";
	completedProof = "";
	completedMethodLabel = "";
	completedSandbox = false;

	challenge: StepUpInspectResponse["data"] | null = null;
	allowedMethods: StepUpMethod[] = [];
	activeMethod: StepUpMethod | null = null;

	// TOTP state
	totpCode = "";

	// HumanID state
	humanIdMode: HumanIdMode = "enrolled";
	pastedHumanId = "";
	isHumanIdTextValid = false;
	humanIdTextError = "";
	humanIdQrDataUrl: string | null = null;
	humanIdDecodedQrToken: string | null = null;
	decodingQr = false;
	humanIdSelfieImage: string | null = null;
	humanIdBiometricValidationId = "";

	// KYC state
	kycDocumentNumber = "";
	kycAppRegistrationId = "";
	kycDocumentValidationId = "";

	private _passkeyAbortController: AbortController | null = null;
	private _zxingReaderPromise: Promise<any> | null = null;
	private _destroyed = false;

	constructor(
		private _route: ActivatedRoute,
		private _stepUpService: StepUpV3Service,
		private _cdr: ChangeDetectorRef
	) {}

	get primaryButtonColor(): string {
		return this.challenge?.branding?.buttonColor || "#1d4ed8";
	}

	get primaryButtonTextColor(): string {
		return this.challenge?.branding?.buttonTextColor || "#ffffff";
	}

	get expiresAtFormatted(): string {
		if (!this.challenge?.expiresAt) return "";
		const parsed = new Date(this.challenge.expiresAt);
		if (Number.isNaN(parsed.getTime())) return "";
		return parsed.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
	}

	get isSandboxChallenge(): boolean {
		return Boolean(this.completedSandbox || this.challenge?.sandbox);
	}

	get isTotpCodeValid(): boolean {
		const raw = this.totpCode.trim();
		if (!raw) return false;
		const digits = raw.replace(/[\s-]+/g, "");
		if (/^\d{6}$/.test(digits)) return true;
		return raw.replace(/[^A-Za-z0-9]/g, "").length === 8;
	}

	get canSubmitHumanId(): boolean {
		if (this.submitting || this.decodingQr) return false;
		if (this.humanIdMode === "enrolled") {
			return this.isMethodAvailable("human_id") && Boolean(this.humanIdSelfieImage);
		}
		if (this.humanIdMode === "paste") {
			return Boolean(this.humanIdSelfieImage) && this.isHumanIdTextValid;
		}
		if (this.humanIdMode === "qr_upload") {
			return Boolean(this.humanIdSelfieImage) && Boolean(this.humanIdQrDataUrl || this.humanIdDecodedQrToken);
		}
		return Boolean(this.humanIdBiometricValidationId.trim());
	}

	async ngOnInit(): Promise<void> {
		this.challengeId = this._route.snapshot.paramMap.get("challengeId") || "";
		const query = this._route.snapshot.queryParamMap;
		const urlToken = (query.get("token") || "").trim();
		const stepUpTokenKey = this.challengeId ? `verifik_step_up_token:${this.challengeId}` : "verifik_step_up_token";
		if (urlToken && typeof sessionStorage !== "undefined") {
			sessionStorage.setItem(stepUpTokenKey, urlToken);
		}
		const sessionToken =
			typeof sessionStorage !== "undefined" ? sessionStorage.getItem(stepUpTokenKey) || "" : "";
		const storageToken = typeof localStorage !== "undefined" ? localStorage.getItem("accessToken") || "" : "";
		this.sessionToken = urlToken || sessionToken || storageToken || "";

		if (typeof window !== "undefined" && query.has("token") && window.history?.replaceState) {
			const cleanUrl = new URL(window.location.href);
			cleanUrl.searchParams.delete("token");
			window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
		}

		if (!this.challengeId) {
			this.errorMessage = "Missing step-up challenge identifier.";
			this.loading = false;
			this._cdr.markForCheck();
			return;
		}
		if (!this.sessionToken) {
			this.errorMessage = "Sign in to complete this security verification.";
			this.loading = false;
			this._cdr.markForCheck();
			return;
		}

		try {
			const res = await this._stepUpService.inspectChallenge(this.challengeId, this.sessionToken);
			if (this._destroyed) return;
			this.challenge = res.data;
			this.returnUrl = res.data.returnUrl || "";
			this.allowedMethods = this._resolveAllowedMethods(res.data.allowedMethods);
			this.activeMethod = this._pickInitialMethod(this.allowedMethods);
			this.humanIdMode = this.isMethodAvailable("human_id") ? "enrolled" : "paste";
		} catch (err: any) {
			if (this._destroyed) return;
			this.errorMessage = this._resolveErrorMessage(err, "This verification challenge is invalid or expired.");
		} finally {
			if (!this._destroyed) {
				this.loading = false;
				this._cdr.markForCheck();
			}
		}
	}

	ngOnDestroy(): void {
		this._destroyed = true;
		this._abortPasskeyCeremony();
	}

	getMethodLabel(method: StepUpMethod): string {
		return METHOD_LABELS[method] || method;
	}

	isMethodAvailable(method: StepUpMethod): boolean {
		if (!this.challenge?.allowedMethods?.includes(method)) return false;
		const avail = this.challenge.availableForUser;
		if (!avail) return true;
		const flag = avail[method];
		return flag === undefined ? true : Boolean(flag);
	}

	selectMethod(method: StepUpMethod): void {
		if (this.activeMethod === method) return;
		this._abortPasskeyCeremony();
		this.activeMethod = method;
		this.errorMessage = "";
		this.statusMessage = "";
		this.humanIdSelfieImage = null;
		this._cdr.markForCheck();
	}

	onTabListKeyDown(event: KeyboardEvent): void {
		if (this.allowedMethods.length === 0) return;
		const currentIdx = this.activeMethod ? this.allowedMethods.indexOf(this.activeMethod) : 0;
		let nextIdx: number | null = null;

		if (event.key === "ArrowRight") {
			nextIdx = (currentIdx + 1) % this.allowedMethods.length;
		} else if (event.key === "ArrowLeft") {
			nextIdx = (currentIdx - 1 + this.allowedMethods.length) % this.allowedMethods.length;
		} else if (event.key === "Home") {
			nextIdx = 0;
		} else if (event.key === "End") {
			nextIdx = this.allowedMethods.length - 1;
		}

		if (nextIdx === null) return;
		event.preventDefault();
		const targetMethod = this.allowedMethods[nextIdx];
		this.selectMethod(targetMethod);
		const targetBtn = this.tabButtons?.get(nextIdx)?.nativeElement;
		targetBtn?.focus();
	}

	cancelPasskeyVerification(): void {
		this._abortPasskeyCeremony();
		this.submitting = false;
		this.passkeyInFlight = false;
		this.statusMessage = "";
		this._cdr.markForCheck();
	}

	async verifyWithPasskey(): Promise<void> {
		if (!this.challenge || this.submitting) return;
		if (
			typeof navigator === "undefined" ||
			typeof PublicKeyCredential === "undefined" ||
			!navigator.credentials?.get
		) {
			this.errorMessage = "Passkeys are not supported in this browser or context.";
			this._cdr.markForCheck();
			return;
		}

		this._abortPasskeyCeremony();
		const controller = new AbortController();
		this._passkeyAbortController = controller;

		this.submitting = true;
		this.passkeyInFlight = true;
		this.errorMessage = "";
		this.statusMessage = "";
		this._cdr.markForCheck();

		let serverRpId = "";
		let assertionPayload: AuthenticationResponseJSON | null = null;

		try {
			const optRes = await this._stepUpService.getPasskeyOptions(
				{
					projectId: this.challenge.projectId,
					projectFlowId: this.challenge.projectFlowId || undefined,
				},
				this.sessionToken
			);
			if (controller.signal.aborted || this._destroyed) return;

			const serverOptions = optRes.data?.options;
			serverRpId = typeof serverOptions?.rpId === "string" ? serverOptions.rpId.trim() : "";
			if (!serverRpId) {
				throw new Error("Server passkey options did not include a relying party ID.");
			}

			const allowCredentials = Array.isArray(serverOptions.allowCredentials)
				? serverOptions.allowCredentials.map((item) => ({
						id: base64URLStringToBuffer(item.id),
						type: (item.type || "public-key") as PublicKeyCredentialType,
						transports: Array.isArray(item.transports)
							? (item.transports as AuthenticatorTransport[])
							: undefined,
				  }))
				: undefined;

			if (Array.isArray(allowCredentials) && allowCredentials.length === 0) {
				throw new Error("No active passkey is registered on your account for this project.");
			}

			const publicKey: PublicKeyCredentialRequestOptions = {
				challenge: base64URLStringToBuffer(serverOptions.challenge),
				rpId: serverRpId,
				timeout: serverOptions.timeout,
				userVerification: serverOptions.userVerification,
				allowCredentials,
				extensions: serverOptions.extensions as AuthenticationExtensionsClientInputs | undefined,
			};

			const credential = (await navigator.credentials.get({
				publicKey,
				signal: controller.signal,
			})) as PublicKeyCredential | null;

			if (!credential || controller.signal.aborted || this._destroyed) {
				return;
			}

			const assertionResponse = credential.response as AuthenticatorAssertionResponse;
			assertionPayload = {
				id: credential.id,
				rawId: bufferToBase64URLString(credential.rawId),
				response: {
					authenticatorData: bufferToBase64URLString(assertionResponse.authenticatorData),
					clientDataJSON: bufferToBase64URLString(assertionResponse.clientDataJSON),
					signature: bufferToBase64URLString(assertionResponse.signature),
					userHandle: assertionResponse.userHandle
						? bufferToBase64URLString(assertionResponse.userHandle)
						: undefined,
				},
				type: "public-key",
				clientExtensionResults: credential.getClientExtensionResults(),
				authenticatorAttachment:
					credential.authenticatorAttachment === "platform" ||
					credential.authenticatorAttachment === "cross-platform"
						? credential.authenticatorAttachment
						: undefined,
			};

			const res = await this._stepUpService.completeWithPasskey(
				this.challengeId,
				optRes.data.challengeId,
				assertionPayload,
				this.sessionToken
			);
			this._handleCompleted(res.data.proofToken, res.data.verifiedMethod, res.data.returnUrl, res.data.sandbox);
		} catch (err: any) {
			if (controller.signal.aborted || err?.name === "AbortError" || this._destroyed) {
				return;
			}
			if (err?.status === 404 || err?.error?.code === "passkey_not_found") {
				await this._signalUnknownCredentialSafe(serverRpId, assertionPayload?.id || "");
			}
			this.errorMessage = this._resolveErrorMessage(err, "Passkey verification failed.");
		} finally {
			if (this._passkeyAbortController === controller) {
				this._passkeyAbortController = null;
			}
			if (!this._destroyed) {
				this.submitting = false;
				this.passkeyInFlight = false;
				this._cdr.markForCheck();
			}
		}
	}

	async verifyWithTotp(): Promise<void> {
		if (!this.isTotpCodeValid || this.submitting) return;
		this.submitting = true;
		this.errorMessage = "";
		this.statusMessage = "";
		this._cdr.markForCheck();

		try {
			const res = await this._stepUpService.completeWithTotp(
				this.challengeId,
				this.totpCode.trim(),
				this.sessionToken
			);
			this._handleCompleted(res.data.proofToken, res.data.verifiedMethod, res.data.returnUrl, res.data.sandbox);
		} catch (err: any) {
			this.errorMessage = this._resolveErrorMessage(err, "Invalid verification code. Please try again.");
		} finally {
			if (!this._destroyed) {
				this.submitting = false;
				this._cdr.markForCheck();
			}
		}
	}

	async verifyWithFaceLiveness(image: string): Promise<void> {
		if (!image || this.submitting) return;
		this.submitting = true;
		this.errorMessage = "";
		this.statusMessage = "";
		this._cdr.markForCheck();

		try {
			const res = await this._stepUpService.completeWithFaceLiveness(
				this.challengeId,
				image,
				this.sessionToken
			);
			this._handleCompleted(res.data.proofToken, res.data.verifiedMethod, res.data.returnUrl, res.data.sandbox);
		} catch (err: any) {
			this.errorMessage = this._resolveErrorMessage(
				err,
				"Face liveness verification failed. Please retake your selfie and try again."
			);
		} finally {
			if (!this._destroyed) {
				this.submitting = false;
				this._cdr.markForCheck();
			}
		}
	}

	setHumanIdMode(mode: HumanIdMode): void {
		this.humanIdMode = mode;
		this.errorMessage = "";
		this.statusMessage = "";
		this._cdr.markForCheck();
	}

	onHumanIdTextChange(value: string): void {
		this.pastedHumanId = value;
		this.isHumanIdTextValid = validateHumanIdFormat(value);
		this.humanIdTextError =
			value.trim() && !this.isHumanIdTextValid
				? "Paste a valid Base64 HumanID string, data URL, or JSON proof."
				: "";
		this._cdr.markForCheck();
	}

	onHumanIdSelfieChanged(image: string | null): void {
		this.humanIdSelfieImage = image;
		this._cdr.markForCheck();
	}

	async onHumanIdQrSelected(event: Event): Promise<void> {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];
		input.value = "";
		if (!file || !file.type.startsWith("image/")) {
			this.errorMessage = "Please select a valid QR code image file.";
			this._cdr.markForCheck();
			return;
		}

		this.decodingQr = true;
		this.errorMessage = "";
		this.humanIdDecodedQrToken = null;
		this._cdr.markForCheck();

		try {
			const dataUrl = await this._fileToDataUrl(file);
			this.humanIdQrDataUrl = dataUrl;
			try {
				const reader = await this._loadZxing();
				const results = await reader.readBarcodes(file, {
					formats: ["QRCode"],
					maxNumberOfSymbols: 1,
					tryHarder: true,
				});
				const hit = (results || []).find((r: any) => r?.isValid && r?.text);
				if (hit?.text) {
					this.humanIdDecodedQrToken = extractHumanIdToken(hit.text);
				}
			} catch {
				// Fall back to sending qrImageBase64 for server-side QR extraction
			}
		} catch {
			this.errorMessage = "Unable to read the selected QR image.";
		} finally {
			if (!this._destroyed) {
				this.decodingQr = false;
				this._cdr.markForCheck();
			}
		}
	}

	async verifyWithHumanId(): Promise<void> {
		if (!this.canSubmitHumanId) return;
		this.submitting = true;
		this.errorMessage = "";
		this.statusMessage = "";
		this._cdr.markForCheck();

		try {
			const os = detectHumanIdOs();
			let payload: Record<string, any> = { os };

			if (this.humanIdMode === "enrolled") {
				payload = { image: this.humanIdSelfieImage!, os };
			} else if (this.humanIdMode === "paste") {
				const extracted = extractHumanIdToken(this.pastedHumanId);
				payload = extracted.startsWith("data:image/")
					? { qrImageBase64: extracted, image: this.humanIdSelfieImage!, os }
					: { humanIdToken: extracted, image: this.humanIdSelfieImage!, os };
			} else if (this.humanIdMode === "qr_upload") {
				payload = {
					image: this.humanIdSelfieImage!,
					os,
					...(this.humanIdDecodedQrToken
						? { humanIdToken: this.humanIdDecodedQrToken }
						: { qrImageBase64: this.humanIdQrDataUrl || undefined }),
				};
			} else {
				payload = { biometricValidationId: this.humanIdBiometricValidationId.trim() };
			}

			const res = await this._stepUpService.completeWithHumanId(
				this.challengeId,
				payload,
				this.sessionToken
			);
			this._handleCompleted(res.data.proofToken, res.data.verifiedMethod, res.data.returnUrl, res.data.sandbox);
		} catch (err: any) {
			this.errorMessage = this._resolveErrorMessage(
				err,
				"HumanID verification failed. Check your HumanID proof and live selfie."
			);
		} finally {
			if (!this._destroyed) {
				this.submitting = false;
				this._cdr.markForCheck();
			}
		}
	}

	async verifyWithKyc(): Promise<void> {
		if (this.submitting) return;
		this.submitting = true;
		this.errorMessage = "";
		this.statusMessage = "";
		this._cdr.markForCheck();

		try {
			const res = await this._stepUpService.completeWithKyc(
				this.challengeId,
				{
					documentNumber: this.kycDocumentNumber.trim() || undefined,
					appRegistrationId: this.kycAppRegistrationId.trim() || undefined,
					documentValidationId: this.kycDocumentValidationId.trim() || undefined,
				},
				this.sessionToken
			);
			this._handleCompleted(res.data.proofToken, res.data.verifiedMethod, res.data.returnUrl, res.data.sandbox);
		} catch (err: any) {
			this.errorMessage = this._resolveErrorMessage(
				err,
				"Government KYC verification could not be confirmed."
			);
		} finally {
			if (!this._destroyed) {
				this.submitting = false;
				this._cdr.markForCheck();
			}
		}
	}

	private _resolveAllowedMethods(methods?: StepUpMethod[] | string[]): StepUpMethod[] {
		if (!Array.isArray(methods)) return [];
		const seen = new Set<StepUpMethod>();
		const resolved: StepUpMethod[] = [];
		for (const item of methods) {
			if (SUPPORTED_STEP_UP_METHODS.includes(item as StepUpMethod) && !seen.has(item as StepUpMethod)) {
				const method = item as StepUpMethod;
				seen.add(method);
				resolved.push(method);
			}
		}
		return resolved;
	}

	private _pickInitialMethod(methods: StepUpMethod[]): StepUpMethod | null {
		if (methods.length === 0) return null;
		const firstAvailable = methods.find((method) => this.isMethodAvailable(method));
		return firstAvailable || methods[0];
	}

	private _abortPasskeyCeremony(): void {
		if (this._passkeyAbortController) {
			this._passkeyAbortController.abort();
			this._passkeyAbortController = null;
		}
	}

	private async _signalUnknownCredentialSafe(rpId: string, credentialId: string): Promise<void> {
		if (!rpId || !credentialId || !/^[A-Za-z0-9_-]+$/.test(credentialId)) return;
		const pkc = (globalThis as any)?.PublicKeyCredential;
		if (typeof pkc?.signalUnknownCredential !== "function") return;
		try {
			await pkc.signalUnknownCredential({
				rpId,
				credentialId,
			});
		} catch (signalErr) {
			console.warn("PublicKeyCredential.signalUnknownCredential failed:", signalErr);
		}
	}

	private _resolveErrorMessage(err: any, fallback: string): string {
		const rawCode = String(err?.error?.code || err?.code || "").trim();
		const rawMessage = String(err?.error?.message || err?.message || "").trim();
		const extractedCode = rawMessage.includes(":") ? rawMessage.split(":").slice(1).join(":") : rawMessage;

		if (rawCode && ERROR_MESSAGES[rawCode]) return ERROR_MESSAGES[rawCode];
		if (extractedCode && ERROR_MESSAGES[extractedCode]) return ERROR_MESSAGES[extractedCode];
		if (rawMessage && !/^\d{3}:[a-z0-9_]+$/i.test(rawMessage)) return rawMessage;
		return fallback;
	}

	private _fileToDataUrl(file: File): Promise<string> {
		return new Promise((resolve, reject) => {
			const reader = new FileReader();
			reader.onload = () => resolve(String(reader.result || ""));
			reader.onerror = () => reject(new Error("file_read_error"));
			reader.readAsDataURL(file);
		});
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

	private _resolveAllowedPopupOrigin(rawUrl?: string): string {
		if (!rawUrl) return "";
		try {
			const parsed = new URL(rawUrl);
			if (
				parsed.protocol === "https:" ||
				parsed.hostname === "localhost" ||
				parsed.hostname === "127.0.0.1"
			) {
				return parsed.origin;
			}
		} catch {
			// Ignore malformed URLs
		}
		return "";
	}

	private _handleCompleted(
		proofToken: string,
		verifiedMethod?: string,
		serverReturnUrl?: string,
		sandbox?: boolean
	): void {
		this.completedProof = proofToken;
		this.completedSandbox = Boolean(sandbox ?? this.challenge?.sandbox);
		this.completedMethodLabel =
			verifiedMethod && METHOD_LABELS[verifiedMethod as StepUpMethod]
				? METHOD_LABELS[verifiedMethod as StepUpMethod]
				: verifiedMethod || "";
		this._abortPasskeyCeremony();
		this._cdr.markForCheck();

		const redirectTarget = serverReturnUrl || this.returnUrl;
		if (typeof window !== "undefined" && window.opener && window.opener !== window) {
			const referrerOrigin = typeof document !== "undefined" ? this._resolveAllowedPopupOrigin(document.referrer) : "";
			const targetOrigin =
				this._resolveAllowedPopupOrigin(redirectTarget) || referrerOrigin || window.location.origin;
			try {
				window.opener.postMessage(
					{
						type: "verifik_step_up_completed",
						challengeId: this.challengeId,
						proofToken,
						verifiedMethod: verifiedMethod || "",
						...(typeof this.completedSandbox === "boolean" ? { sandbox: this.completedSandbox } : {}),
					},
					targetOrigin
				);
			} catch {
				// Ignore cross-origin postMessage restrictions
			}
		}

		if (redirectTarget && typeof window !== "undefined") {
			try {
				const target = new URL(redirectTarget);
				if (
					target.protocol === "https:" ||
					target.hostname === "localhost" ||
					target.hostname === "127.0.0.1"
				) {
					target.searchParams.set("step_up_proof", proofToken);
					target.searchParams.set("challenge_id", this.challengeId);
					window.location.href = target.toString();
				}
			} catch {
				// Ignore invalid returnUrl
			}
		}
	}
}
