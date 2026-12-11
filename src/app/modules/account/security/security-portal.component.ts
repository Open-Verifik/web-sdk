import { CommonModule } from "@angular/common";
import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import QRCode from "qrcode";

import {
	AuthSessionRecord,
	AuthSessionRevokeAllPayload,
	AuthSessionV3Service,
} from "app/core/services/auth-session-v3.service";
import { BiometricSecurityService } from "app/core/services/biometric-security.service";
import { MfaStatusResponse, MfaV3Service } from "app/core/services/mfa-v3.service";
import { PasskeyCredentialSummary, PasskeyV3Service } from "app/core/services/passkey-v3.service";
import { StepUpSelfActionType, StepUpV3Service } from "app/core/services/step-up-v3.service";
import { isValidUnpaddedBase64Url, PasskeyProviderInfo, resolvePasskeyProvider } from "./aaguid-registry";

const SECURITY_PORTAL_TOKEN_KEY = "verifik_security_portal_token";
const STEP_UP_POPUP_TIMEOUT_MS = 300_000;

const PORTAL_ERROR_MESSAGES: Record<string, string> = {
	last_factor_cannot_be_removed:
		"You cannot remove your last remaining authenticator. Add another passkey or enable an authenticator app first.",
	session_invalid: "Your session has expired or been revoked. Please sign in again.",
	step_up_proof_replayed: "This verification proof was already used. Please complete verification again.",
	step_up_required: "Additional verification is required to complete this action.",
};

export type SecurityPortalTab = "sessions" | "passkeys" | "mfa";

export type ConfirmDialogMode =
	| "revoke-session"
	| "revoke-all-sessions"
	| "delete-passkey"
	| "disable-totp";

interface DecodedJwtClaims {
	sub: string;
	sid: string;
	jti: string;
	email: string;
	phone: string;
}

@Component({
	selector: "app-security-portal",
	standalone: true,
	imports: [CommonModule, FormsModule],
	templateUrl: "./security-portal.component.html",
	styleUrls: ["./security-portal.component.scss"],
})
export class SecurityPortalComponent implements OnInit, OnDestroy {
	@ViewChild("confirmDialog") confirmDialogRef?: ElementRef<HTMLDialogElement>;

	readonly tabs: { id: SecurityPortalTab; label: string }[] = [
		{ id: "sessions", label: "Active Sessions" },
		{ id: "passkeys", label: "Passkeys" },
		{ id: "mfa", label: "Authenticator" },
	];

	activeTab: SecurityPortalTab = "sessions";
	sessionToken = "";
	userClaims: DecodedJwtClaims = { sub: "", sid: "", jti: "", email: "", phone: "" };
	colorScheme: "auto" | "light" | "dark" = "auto";

	bannerMessage = "";
	bannerTone: "success" | "error" | "info" = "info";
	private _bannerTimer: ReturnType<typeof setTimeout> | null = null;
	private _copyTimer: ReturnType<typeof setTimeout> | null = null;

	// Sessions tab state
	sessionsLoading = false;
	sessionsError = "";
	sessions: AuthSessionRecord[] = [];
	sessionsBusyId = "";
	revokingAllSessions = false;

	// Passkeys tab state
	passkeysLoading = false;
	passkeysError = "";
	passkeys: PasskeyCredentialSummary[] = [];
	passkeyRpId = "";
	passkeyUserId = "";
	hasVerifiedBiometric = false;
	canAddPasskey = false;
	passkeySupportNote = "";
	addingPasskey = false;
	newPasskeyName = "";
	renamingPasskeyId = "";
	renameDraft = "";
	savingRenameId = "";
	deletingPasskeyId = "";

	// Authenticator (TOTP MFA) tab state
	mfaLoading = false;
	mfaError = "";
	mfaStatus: MfaStatusResponse["data"] | null = null;
	enrollPending = false;
	enrollSecret = "";
	enrollIssuer = "";
	enrollQrDataUrl = "";
	enrollConfirmCode = "";
	submittingEnroll = false;
	secretCopied = false;

	showRegenerateForm = false;
	regenerateCode = "";
	submittingRegenerate = false;
	revealedRecoveryCodes: string[] = [];
	codesCopied = false;

	// Native <dialog> confirmation state
	dialogMode: ConfirmDialogMode | null = null;
	dialogTitle = "";
	dialogDescription = "";
	dialogConfirmLabel = "Confirm";
	dialogDanger = true;
	dialogBusy = false;
	dialogError = "";
	dialogTotpCode = "";
	private _pendingSessionTarget: AuthSessionRecord | null = null;
	private _pendingPasskeyTarget: PasskeyCredentialSummary | null = null;
	private _activeStepUpCleanup: (() => void) | null = null;

	constructor(
		private _route: ActivatedRoute,
		private _authSessionService: AuthSessionV3Service,
		private _passkeyService: PasskeyV3Service,
		private _mfaService: MfaV3Service,
		private _biometricSecurityService: BiometricSecurityService,
		private _stepUpService: StepUpV3Service
	) {}

	async ngOnInit(): Promise<void> {
		const query = this._route.snapshot.queryParamMap;
		const urlToken = (query.get("token") || "").trim();
		if (urlToken && typeof sessionStorage !== "undefined") {
			sessionStorage.setItem(SECURITY_PORTAL_TOKEN_KEY, urlToken);
		}
		const sessionStoredToken =
			typeof sessionStorage !== "undefined" ? sessionStorage.getItem(SECURITY_PORTAL_TOKEN_KEY) || "" : "";
		const localStoredToken = typeof localStorage !== "undefined" ? localStorage.getItem("accessToken") || "" : "";
		this.sessionToken = (urlToken || sessionStoredToken || localStoredToken || "").trim();

		const requestedTab = query.get("tab") as SecurityPortalTab | null;
		if (requestedTab && (requestedTab === "sessions" || requestedTab === "passkeys" || requestedTab === "mfa")) {
			this.activeTab = requestedTab;
		}

		if (typeof window !== "undefined" && query.has("token") && window.history?.replaceState) {
			const cleanUrl = new URL(window.location.href);
			cleanUrl.searchParams.delete("token");
			window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
		}

		this.userClaims = this._decodeJwtClaims(this.sessionToken);

		await this.detectPasskeyCapabilities();

		if (!this.sessionToken) {
			return;
		}

		await Promise.allSettled([
			this.loadSessions(),
			this.loadPasskeys(),
			this.loadMfaStatus(),
		]);
	}

	ngOnDestroy(): void {
		if (this._bannerTimer) clearTimeout(this._bannerTimer);
		if (this._copyTimer) clearTimeout(this._copyTimer);
		if (this._activeStepUpCleanup) {
			this._activeStepUpCleanup();
			this._activeStepUpCleanup = null;
		}
	}

	get accountLabel(): string {
		return this.userClaims.email || this.userClaims.phone || this.userClaims.sub || "Signed-in account";
	}

	get activeSessionsCount(): number {
		return this.sessions.filter((s) => s.status === "active").length;
	}

	get otherActiveSessionsCount(): number {
		return this.sessions.filter((s) => s.status === "active" && !this.isCurrentSession(s)).length;
	}

	get isLastEnrolledAuthenticator(): boolean {
		return this.passkeys.length <= 1 && !this.mfaStatus?.mfaEnabled && !this.hasVerifiedBiometric;
	}

	get canSubmitEnrollCode(): boolean {
		return /^\d{6}$/.test(this.enrollConfirmCode.replace(/[\s-]+/g, "")) && !this.submittingEnroll;
	}

	get canSubmitRegenerateCode(): boolean {
		return /^\d{6}$/.test(this.regenerateCode.replace(/[\s-]+/g, "")) && !this.submittingRegenerate;
	}

	get canSubmitDialogConfirm(): boolean {
		if (this.dialogBusy) return false;
		if (this.dialogMode === "disable-totp") {
			return /^\d{6}$/.test(this.dialogTotpCode.replace(/[\s-]+/g, ""));
		}
		return true;
	}

	toggleColorScheme(): void {
		if (this.colorScheme === "auto") {
			const prefersDark =
				typeof window !== "undefined" &&
				typeof window.matchMedia === "function" &&
				window.matchMedia("(prefers-color-scheme: dark)").matches;
			this.colorScheme = prefersDark ? "light" : "dark";
		} else {
			this.colorScheme = this.colorScheme === "dark" ? "light" : "dark";
		}
	}

	selectTab(tabId: SecurityPortalTab): void {
		this.activeTab = tabId;
	}

	onTabKeydown(event: KeyboardEvent): void {
		const idx = this.tabs.findIndex((t) => t.id === this.activeTab);
		if (idx === -1) return;

		let nextIdx = -1;
		if (event.key === "ArrowRight") {
			nextIdx = (idx + 1) % this.tabs.length;
		} else if (event.key === "ArrowLeft") {
			nextIdx = (idx - 1 + this.tabs.length) % this.tabs.length;
		} else if (event.key === "Home") {
			nextIdx = 0;
		} else if (event.key === "End") {
			nextIdx = this.tabs.length - 1;
		}

		if (nextIdx === -1) return;
		event.preventDefault();
		const nextTab = this.tabs[nextIdx];
		this.selectTab(nextTab.id);

		if (typeof document !== "undefined") {
			const el = document.getElementById(`tab-${nextTab.id}`);
			el?.focus();
		}
	}

	// =========================================================================
	// Sessions Tab
	// =========================================================================

	async loadSessions(): Promise<void> {
		if (!this.sessionToken) return;
		this.sessionsLoading = true;
		this.sessionsError = "";
		try {
			const res = await this._authSessionService.listSessions(this.sessionToken, {
				status: "active",
				limit: 50,
				...(this.userClaims.sub ? { authUser: this.userClaims.sub } : {}),
			});
			this.sessions = Array.isArray(res?.data) ? res.data : [];
		} catch (err: any) {
			if (this._isSessionInvalidError(err)) {
				this._handleSessionInvalid();
				return;
			}
			this.sessionsError = this._extractErrorMessage(err, "Unable to load active sessions.");
		} finally {
			this.sessionsLoading = false;
		}
	}

	isCurrentSession(session: AuthSessionRecord): boolean {
		if (session.isCurrent) return true;
		if (this.userClaims.sid && session._id === this.userClaims.sid) return true;
		if (this.userClaims.jti && session.jti && session.jti === this.userClaims.jti) return true;
		return false;
	}

	formatSessionDevice(session: AuthSessionRecord): string {
		const browser = session.deviceInfo?.browser;
		const os = session.deviceInfo?.os;
		if (browser && browser !== "unknown" && os && os !== "unknown") {
			return `${browser} on ${os}`;
		}
		if (os && os !== "unknown") return os;
		if (browser && browser !== "unknown") return browser;
		return session.userAgent ? session.userAgent.slice(0, 48) : "Web session";
	}

	formatAmr(session: AuthSessionRecord): string {
		const amr = Array.isArray(session.amr) && session.amr.length ? session.amr.join(", ") : "standard";
		return session.acr ? `${session.acr.toUpperCase()} (${amr})` : amr;
	}

	promptRevokeSession(session: AuthSessionRecord): void {
		this._pendingSessionTarget = session;
		this._openConfirmDialog({
			mode: "revoke-session",
			title: "Revoke session?",
			description: `This will immediately sign out "${this.formatSessionDevice(session)}" (${session.ipAddress || "unknown IP"}).`,
			confirmLabel: "Revoke Session",
			danger: true,
		});
	}

	promptRevokeAllOtherSessions(): void {
		this._pendingSessionTarget = null;
		this._openConfirmDialog({
			mode: "revoke-all-sessions",
			title: "Revoke all other sessions?",
			description: `This will sign out ${this.otherActiveSessionsCount} other active session(s) while keeping your current session active.`,
			confirmLabel: "Revoke All Other Sessions",
			danger: true,
		});
	}

	private async _executeRevokeSession(session: AuthSessionRecord): Promise<void> {
		this.sessionsBusyId = session._id;
		try {
			await this._authSessionService.revokeSession(this.sessionToken, session._id, "user_revoked");
			this.sessions = this.sessions.filter((item) => item._id !== session._id);
			this._showBanner("Session revoked.", "success");
		} finally {
			this.sessionsBusyId = "";
		}
	}

	private async _executeRevokeAllOtherSessions(): Promise<void> {
		this.revokingAllSessions = true;
		try {
			await this._runWithSelfStepUp("account.sessions.revoke_all", (proofToken) => {
				const payload: AuthSessionRevokeAllPayload = {
					excludeCurrent: true,
					...(this.userClaims.sub ? { authUser: this.userClaims.sub } : {}),
					reason: "user_revoked_other_sessions",
				};
				return proofToken
					? this._authSessionService.revokeAllSessions(this.sessionToken, payload, proofToken)
					: this._authSessionService.revokeAllSessions(this.sessionToken, payload);
			});
			const otherIds = new Set(
				this.sessions.filter((s) => s.status === "active" && !this.isCurrentSession(s)).map((s) => s._id)
			);
			this.sessions = this.sessions.filter((s) => !otherIds.has(s._id));
			this._showBanner("All other active sessions have been revoked.", "success");
		} finally {
			this.revokingAllSessions = false;
		}
	}

	// =========================================================================
	// Passkeys Tab
	// =========================================================================

	async detectPasskeyCapabilities(): Promise<void> {
		if (typeof PublicKeyCredential === "undefined" || typeof navigator === "undefined" || !navigator.credentials) {
			this.canAddPasskey = false;
			this.passkeySupportNote = "Passkeys are not supported in this browser.";
			return;
		}
		try {
			const pkc = PublicKeyCredential as unknown as {
				getClientCapabilities?: () => Promise<Record<string, boolean>>;
				isUserVerifyingPlatformAuthenticatorAvailable?: () => Promise<boolean>;
			};
			if (typeof pkc.getClientCapabilities === "function") {
				const caps = await pkc.getClientCapabilities();
				const hasKnownFlag =
					caps &&
					("passkeyPlatformAuthenticator" in caps ||
						"userVerifyingPlatformAuthenticator" in caps ||
						"hybridTransport" in caps ||
						"conditionalCreate" in caps);
				if (hasKnownFlag) {
					this.canAddPasskey = Boolean(
						caps.passkeyPlatformAuthenticator ||
							caps.userVerifyingPlatformAuthenticator ||
							caps.hybridTransport ||
							caps.conditionalCreate
					);
				} else {
					this.canAddPasskey = true;
				}
				if (!this.canAddPasskey) {
					this.passkeySupportNote = "This device or browser cannot register a new passkey.";
				}
				return;
			}
			if (typeof pkc.isUserVerifyingPlatformAuthenticatorAvailable === "function") {
				await pkc.isUserVerifyingPlatformAuthenticatorAvailable();
			}
			this.canAddPasskey = true;
		} catch (err) {
			console.warn("[SecurityPortal] PublicKeyCredential.getClientCapabilities check failed", err);
			this.canAddPasskey = true;
		}
	}

	async loadPasskeys(): Promise<void> {
		if (!this.sessionToken) return;
		this.passkeysLoading = true;
		this.passkeysError = "";
		try {
			const res = await this._passkeyService.listCredentials(this.sessionToken);
			this.passkeys = res.credentials.filter((c) => c.status !== "revoked");
			this.passkeyRpId = res.rpId;
			this.passkeyUserId = res.userId;
			this.hasVerifiedBiometric = Boolean(res?.hasVerifiedBiometric);
			await this.syncAcceptedCredentialsWithPasswordManager();
		} catch (err: any) {
			if (this._isSessionInvalidError(err)) {
				this._handleSessionInvalid();
				return;
			}
			this.passkeysError = this._extractErrorMessage(err, "Unable to load passkeys.");
		} finally {
			this.passkeysLoading = false;
		}
	}

	getPasskeyProvider(passkey: PasskeyCredentialSummary): PasskeyProviderInfo {
		return resolvePasskeyProvider(passkey.aaguid);
	}

	getPasskeyDisplayName(passkey: PasskeyCredentialSummary): string {
		const raw = (passkey.nickname || passkey.deviceName || "").trim();
		return raw || this.getPasskeyProvider(passkey).name;
	}

	async addPasskey(): Promise<void> {
		if (!this.sessionToken || !this.canAddPasskey || this.addingPasskey) return;
		this.addingPasskey = true;
		this.passkeysError = "";
		try {
			await this._runAddPasskeyFlow();
		} catch (err: any) {
			if (this._isSessionInvalidError(err)) {
				this._handleSessionInvalid();
				return;
			}
			if (this._isStepUpRequiredError(err)) {
				try {
					const actionType = this._extractStepUpActionType(err, "account.passkey.register");
					const proofToken = await this._performSelfStepUp(actionType);
					await this._runAddPasskeyFlow(proofToken);
					return;
				} catch (retryErr: any) {
					if (this._isSessionInvalidError(retryErr)) {
						this._handleSessionInvalid();
						return;
					}
					this.passkeysError = this._extractErrorMessage(
						retryErr,
						"Passkey registration was cancelled or failed."
					);
					return;
				}
			}
			this.passkeysError = this._extractErrorMessage(err, "Passkey registration was cancelled or failed.");
		} finally {
			this.addingPasskey = false;
		}
	}

	private async _runAddPasskeyFlow(stepUpProof?: string): Promise<void> {
		const trimmedName = this.newPasskeyName.trim();
		const optsRes = stepUpProof
			? await this._passkeyService.getRegistrationOptions(this.sessionToken, trimmedName || undefined, stepUpProof)
			: await this._passkeyService.getRegistrationOptions(this.sessionToken, trimmedName || undefined);
		const { challengeId, options } = optsRes.data;
		const credential = await this._biometricSecurityService.startRegistration(options);
		if (stepUpProof) {
			await this._passkeyService.verifyRegistration(
				this.sessionToken,
				{
					challengeId,
					credential,
					...(trimmedName ? { deviceName: trimmedName } : {}),
				},
				stepUpProof
			);
		} else {
			await this._passkeyService.verifyRegistration(this.sessionToken, {
				challengeId,
				credential,
				...(trimmedName ? { deviceName: trimmedName } : {}),
			});
		}
		this.newPasskeyName = "";
		await this.loadPasskeys();
		this._showBanner("Passkey added to your account.", "success");
	}

	startRenamePasskey(passkey: PasskeyCredentialSummary): void {
		this.renamingPasskeyId = passkey._id;
		this.renameDraft = this.getPasskeyDisplayName(passkey);
		this.passkeysError = "";
	}

	cancelRenamePasskey(): void {
		this.renamingPasskeyId = "";
		this.renameDraft = "";
	}

	async saveRenamePasskey(passkey: PasskeyCredentialSummary): Promise<void> {
		const nextName = this.renameDraft.trim();
		if (!nextName || this.savingRenameId) return;
		this.savingRenameId = passkey._id;
		this.passkeysError = "";
		try {
			const res = await this._passkeyService.renamePasskey(this.sessionToken, passkey._id, nextName);
			const updated = res?.data;
			this.passkeys = this.passkeys.map((item) =>
				item._id === passkey._id
					? {
							...item,
							...(updated || {}),
							deviceName: updated?.deviceName || nextName,
							nickname: updated?.nickname || nextName,
					  }
					: item
			);
			this.cancelRenamePasskey();
			this._showBanner("Passkey renamed.", "success");
		} catch (err: any) {
			if (this._isSessionInvalidError(err)) {
				this._handleSessionInvalid();
				return;
			}
			this.passkeysError = this._extractErrorMessage(err, "Unable to rename passkey.");
		} finally {
			this.savingRenameId = "";
		}
	}

	promptDeletePasskey(passkey: PasskeyCredentialSummary): void {
		if (this.isLastEnrolledAuthenticator) {
			this.passkeysError = PORTAL_ERROR_MESSAGES.last_factor_cannot_be_removed;
			return;
		}
		this._pendingPasskeyTarget = passkey;
		this._openConfirmDialog({
			mode: "delete-passkey",
			title: "Delete passkey?",
			description: `Removing "${this.getPasskeyDisplayName(passkey)}" means you will no longer be able to sign in with this passkey.`,
			confirmLabel: "Delete Passkey",
			danger: true,
		});
	}

	private async _executeDeletePasskey(passkey: PasskeyCredentialSummary): Promise<void> {
		this.deletingPasskeyId = passkey._id;
		try {
			await this._runWithSelfStepUp("account.passkey.delete", (proofToken) =>
				proofToken
					? this._passkeyService.revokePasskey(this.sessionToken, passkey._id, proofToken)
					: this._passkeyService.revokePasskey(this.sessionToken, passkey._id)
			);
			this.passkeys = this.passkeys.filter((item) => item._id !== passkey._id);
			await this.syncAcceptedCredentialsWithPasswordManager();
			this._showBanner("Passkey deleted.", "success");
		} finally {
			this.deletingPasskeyId = "";
		}
	}

	async syncAcceptedCredentialsWithPasswordManager(): Promise<void> {
		try {
			if (typeof PublicKeyCredential === "undefined") return;
			const pkc = PublicKeyCredential as unknown as {
				signalAllAcceptedCredentials?: (options: {
					rpId: string;
					userId: string;
					allAcceptedCredentialIds: string[];
				}) => Promise<void>;
			};
			if (typeof pkc.signalAllAcceptedCredentials !== "function") return;

			const rpId = (this.passkeyRpId || "").trim();
			const userId = (this.passkeyUserId || "").trim();
			if (!rpId || !isValidUnpaddedBase64Url(userId)) {
				return;
			}

			const allAcceptedCredentialIds = this.passkeys
				.filter((pk) => pk.status !== "revoked")
				.map((pk) => String(pk.credentialId || "").trim())
				.filter((credId) => isValidUnpaddedBase64Url(credId));

			await pkc.signalAllAcceptedCredentials({
				rpId,
				userId,
				allAcceptedCredentialIds,
			});
		} catch (err) {
			console.warn("[SecurityPortal] signalAllAcceptedCredentials failed", err);
		}
	}

	// =========================================================================
	// Authenticator (TOTP MFA) Tab
	// =========================================================================

	async loadMfaStatus(): Promise<void> {
		if (!this.sessionToken) return;
		this.mfaLoading = true;
		this.mfaError = "";
		try {
			const res = await this._mfaService.getStatus(this.sessionToken);
			this.mfaStatus = res.data;
		} catch (err: any) {
			if (this._isSessionInvalidError(err)) {
				this._handleSessionInvalid();
				return;
			}
			this.mfaError = this._extractErrorMessage(err, "Unable to load authenticator status.");
		} finally {
			this.mfaLoading = false;
		}
	}

	async startTotpEnrollment(): Promise<void> {
		if (!this.sessionToken || this.submittingEnroll) return;
		this.mfaError = "";
		this.submittingEnroll = true;
		try {
			const res = await this._mfaService.enrollTotp(this.sessionToken);
			this.enrollSecret = res.data.secret;
			this.enrollIssuer = res.data.issuer;
			this.enrollConfirmCode = "";
			this.enrollQrDataUrl = await this._generateQrDataUrl(res.data.otpauthUri);
			this.enrollPending = true;
		} catch (err: any) {
			if (this._isSessionInvalidError(err)) {
				this._handleSessionInvalid();
				return;
			}
			this.mfaError = this._extractErrorMessage(err, "Unable to start authenticator setup.");
		} finally {
			this.submittingEnroll = false;
		}
	}

	cancelTotpEnrollment(): void {
		this.enrollPending = false;
		this.enrollSecret = "";
		this.enrollQrDataUrl = "";
		this.enrollConfirmCode = "";
		this.mfaError = "";
	}

	async confirmTotpEnrollment(): Promise<void> {
		if (!this.canSubmitEnrollCode) return;
		this.submittingEnroll = true;
		this.mfaError = "";
		try {
			const cleanCode = this.enrollConfirmCode.replace(/[\s-]+/g, "");
			const res = await this._mfaService.confirmTotp(this.sessionToken, cleanCode);
			if (res.data.token) {
				this._updateSessionToken(res.data.token);
			}
			this.enrollPending = false;
			this.enrollSecret = "";
			this.enrollQrDataUrl = "";
			this.enrollConfirmCode = "";
			this.revealedRecoveryCodes = Array.isArray(res.data.recoveryCodes) ? res.data.recoveryCodes : [];
			await this.loadMfaStatus();
			this._showBanner("Authenticator app enabled. Save your recovery codes now.", "success");
		} catch (err: any) {
			if (this._isSessionInvalidError(err)) {
				this._handleSessionInvalid();
				return;
			}
			this.mfaError = this._extractErrorMessage(err, "Invalid verification code. Please check and try again.");
		} finally {
			this.submittingEnroll = false;
		}
	}

	toggleRegenerateForm(): void {
		this.showRegenerateForm = !this.showRegenerateForm;
		this.regenerateCode = "";
		this.mfaError = "";
	}

	async submitRegenerateRecoveryCodes(): Promise<void> {
		if (!this.canSubmitRegenerateCode) return;
		this.submittingRegenerate = true;
		this.mfaError = "";
		try {
			const cleanCode = this.regenerateCode.replace(/[\s-]+/g, "");
			const res = await this._mfaService.regenerateRecoveryCodes(this.sessionToken, cleanCode);
			this.revealedRecoveryCodes = Array.isArray(res.data.recoveryCodes) ? res.data.recoveryCodes : [];
			if (this.mfaStatus) {
				this.mfaStatus = {
					...this.mfaStatus,
					recoveryCodesRemaining: res.data.recoveryCodesRemaining,
				};
			}
			this.showRegenerateForm = false;
			this.regenerateCode = "";
			this._showBanner("New recovery codes generated. Previous unused codes are now invalid.", "success");
		} catch (err: any) {
			if (this._isSessionInvalidError(err)) {
				this._handleSessionInvalid();
				return;
			}
			this.mfaError = this._extractErrorMessage(err, "Unable to regenerate recovery codes.");
		} finally {
			this.submittingRegenerate = false;
		}
	}

	dismissRevealedRecoveryCodes(): void {
		this.revealedRecoveryCodes = [];
		this.codesCopied = false;
	}

	promptDisableTotp(): void {
		this._openConfirmDialog({
			mode: "disable-totp",
			title: "Disable authenticator app?",
			description: "Enter a current 6-digit code from your authenticator app to confirm disabling TOTP protection.",
			confirmLabel: "Disable Authenticator",
			danger: true,
		});
	}

	private async _executeDisableTotp(): Promise<void> {
		const cleanCode = this.dialogTotpCode.replace(/[\s-]+/g, "");
		await this._mfaService.disableTotp(this.sessionToken, cleanCode);
		this.revealedRecoveryCodes = [];
		this.showRegenerateForm = false;
		await this.loadMfaStatus();
		this._showBanner("Authenticator app disabled.", "info");
	}

	async copyManualSecret(): Promise<void> {
		if (!this.enrollSecret || typeof navigator === "undefined" || !navigator.clipboard) return;
		await navigator.clipboard.writeText(this.enrollSecret);
		this.secretCopied = true;
		if (this._copyTimer) clearTimeout(this._copyTimer);
		this._copyTimer = setTimeout(() => {
			this.secretCopied = false;
		}, 2000);
	}

	async copyRecoveryCodes(): Promise<void> {
		if (!this.revealedRecoveryCodes.length || typeof navigator === "undefined" || !navigator.clipboard) return;
		await navigator.clipboard.writeText(this.revealedRecoveryCodes.join("\n"));
		this.codesCopied = true;
		if (this._copyTimer) clearTimeout(this._copyTimer);
		this._copyTimer = setTimeout(() => {
			this.codesCopied = false;
		}, 2000);
	}

	downloadRecoveryCodes(): void {
		if (!this.revealedRecoveryCodes.length || typeof document === "undefined") return;
		const content = [
			`${this.enrollIssuer || "Verifik"} — MFA Recovery Codes`,
			"Each code can only be used once. Store them in a safe place.",
			"",
			...this.revealedRecoveryCodes,
			"",
		].join("\n");
		const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const anchor = document.createElement("a");
		anchor.href = url;
		anchor.download = "verifik-mfa-recovery-codes.txt";
		anchor.click();
		URL.revokeObjectURL(url);
	}

	// =========================================================================
	// Native <dialog> Confirmation Lifecycle
	// =========================================================================

	private _openConfirmDialog(opts: {
		mode: ConfirmDialogMode;
		title: string;
		description: string;
		confirmLabel: string;
		danger: boolean;
	}): void {
		this.dialogMode = opts.mode;
		this.dialogTitle = opts.title;
		this.dialogDescription = opts.description;
		this.dialogConfirmLabel = opts.confirmLabel;
		this.dialogDanger = opts.danger;
		this.dialogBusy = false;
		this.dialogError = "";
		this.dialogTotpCode = "";

		const dialog = this.confirmDialogRef?.nativeElement;
		if (dialog) {
			dialog.returnValue = "";
			if (!dialog.open) {
				dialog.showModal();
			}
		}
	}

	closeConfirmDialog(): void {
		const dialog = this.confirmDialogRef?.nativeElement;
		if (dialog?.open) {
			dialog.close("cancel");
		}
		this._resetDialogState();
	}

	onDialogCancel(event: Event): void {
		if (this.dialogBusy) {
			event.preventDefault();
			return;
		}
		this._resetDialogState();
	}

	onDialogClose(): void {
		const dialog = this.confirmDialogRef?.nativeElement;
		if (dialog) {
			dialog.returnValue = "";
		}
		this._resetDialogState();
	}

	async confirmDialogAction(): Promise<void> {
		if (!this.canSubmitDialogConfirm || !this.dialogMode) return;
		this.dialogBusy = true;
		this.dialogError = "";
		try {
			if (this.dialogMode === "revoke-session" && this._pendingSessionTarget) {
				await this._executeRevokeSession(this._pendingSessionTarget);
			} else if (this.dialogMode === "revoke-all-sessions") {
				await this._executeRevokeAllOtherSessions();
			} else if (this.dialogMode === "delete-passkey" && this._pendingPasskeyTarget) {
				await this._executeDeletePasskey(this._pendingPasskeyTarget);
			} else if (this.dialogMode === "disable-totp") {
				await this._executeDisableTotp();
			}
			const dialog = this.confirmDialogRef?.nativeElement;
			if (dialog?.open) {
				dialog.close("confirmed");
			} else {
				this._resetDialogState();
			}
		} catch (err: any) {
			if (this._isSessionInvalidError(err)) {
				const dialog = this.confirmDialogRef?.nativeElement;
				if (dialog?.open) {
					dialog.close("session_invalid");
				} else {
					this._resetDialogState();
				}
				this._handleSessionInvalid();
				return;
			}
			this.dialogError = this._extractErrorMessage(err, "Action failed. Please try again.");
		} finally {
			this.dialogBusy = false;
		}
	}

	private _resetDialogState(): void {
		const dialog = this.confirmDialogRef?.nativeElement;
		if (dialog) {
			dialog.returnValue = "";
		}
		this.dialogMode = null;
		this.dialogError = "";
		this.dialogTotpCode = "";
		this._pendingSessionTarget = null;
		this._pendingPasskeyTarget = null;
	}

	// =========================================================================
	// Utilities
	// =========================================================================

	formatDate(value?: string | null): string {
		if (!value) return "Never";
		const date = new Date(value);
		if (Number.isNaN(date.getTime())) return "—";
		return date.toLocaleString(undefined, {
			dateStyle: "medium",
			timeStyle: "short",
		});
	}

	private async _generateQrDataUrl(otpauthUri: string): Promise<string> {
		if (!otpauthUri) return "";
		if (typeof (QRCode as any).toDataURL === "function") {
			return (QRCode as any).toDataURL(otpauthUri, {
				width: 200,
				margin: 1,
				color: { dark: "#0f172a", light: "#ffffff" },
			});
		}
		if (typeof document !== "undefined" && typeof QRCode.toCanvas === "function") {
			const canvas = document.createElement("canvas");
			await QRCode.toCanvas(canvas, otpauthUri, { width: 200, margin: 1 });
			return canvas.toDataURL("image/png");
		}
		return "";
	}

	private _updateSessionToken(nextToken: string): void {
		const previousToken = this.sessionToken;
		this.sessionToken = nextToken;
		this.userClaims = this._decodeJwtClaims(nextToken);
		if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(SECURITY_PORTAL_TOKEN_KEY)) {
			sessionStorage.setItem(SECURITY_PORTAL_TOKEN_KEY, nextToken);
		}
		if (
			typeof localStorage !== "undefined" &&
			localStorage.getItem("accessToken") &&
			(!previousToken || localStorage.getItem("accessToken") === previousToken)
		) {
			localStorage.setItem("accessToken", nextToken);
		}
	}

	private async _runWithSelfStepUp<T>(
		fallbackActionType: StepUpSelfActionType,
		fn: (stepUpProof?: string) => Promise<T>
	): Promise<T> {
		try {
			return await fn();
		} catch (err: any) {
			if (!this._isStepUpRequiredError(err)) {
				throw err;
			}
			const actionType = this._extractStepUpActionType(err, fallbackActionType);
			const proofToken = await this._performSelfStepUp(actionType);
			return await fn(proofToken);
		}
	}

	private async _performSelfStepUp(actionType: StepUpSelfActionType): Promise<string> {
		const challengeRes = await this._stepUpService.createSelfChallenge(actionType, this.sessionToken);
		const challengeId = challengeRes?.data?.challengeId;
		if (!challengeId) {
			throw new Error("Unable to initiate step-up verification challenge.");
		}
		if (typeof window === "undefined" || typeof window.open !== "function") {
			throw new Error("Step-up verification popup requires a browser window.");
		}

		const stepUpUrl = `${window.location.origin}/step-up/${encodeURIComponent(challengeId)}?token=${encodeURIComponent(
			this.sessionToken
		)}`;
		const popup = window.open(stepUpUrl, "verifik_step_up", "popup=yes,width=480,height=680");
		if (!popup) {
			throw new Error("Step-up verification popup was blocked. Allow popups for this site and try again.");
		}

		const expectedOrigin = window.location.origin;

		return new Promise<string>((resolve, reject) => {
			let settled = false;
			let pollTimer: ReturnType<typeof setInterval> | null = null;
			let timeoutTimer: ReturnType<typeof setTimeout> | null = null;

			const cleanup = () => {
				window.removeEventListener("message", onMessage);
				if (pollTimer) {
					clearInterval(pollTimer);
					pollTimer = null;
				}
				if (timeoutTimer) {
					clearTimeout(timeoutTimer);
					timeoutTimer = null;
				}
				if (this._activeStepUpCleanup === cleanup) {
					this._activeStepUpCleanup = null;
				}
			};

			const finish = (cb: () => void) => {
				if (settled) return;
				settled = true;
				cleanup();
				try {
					if (!popup.closed) popup.close();
				} catch {
					// Ignore popup close errors
				}
				cb();
			};

			const onMessage = (event: MessageEvent) => {
				if (event.origin !== expectedOrigin) return;
				const data = event.data as Record<string, unknown> | null;
				if (!data || typeof data !== "object") return;
				const proofToken = typeof data.proofToken === "string" ? data.proofToken.trim() : "";
				if (!proofToken) return;
				const msgChallengeId = typeof data.challengeId === "string" ? data.challengeId.trim() : "";
				if (msgChallengeId && msgChallengeId !== challengeId) return;
				finish(() => resolve(proofToken));
			};

			this._activeStepUpCleanup = () => {
				finish(() => reject(new Error("Step-up verification was cancelled.")));
			};

			window.addEventListener("message", onMessage);

			pollTimer = setInterval(() => {
				if (popup.closed) {
					finish(() => reject(new Error("Step-up verification was cancelled.")));
				}
			}, 400);

			timeoutTimer = setTimeout(() => {
				finish(() => reject(new Error("Step-up verification timed out. Please try again.")));
			}, STEP_UP_POPUP_TIMEOUT_MS);
		});
	}

	private _extractErrorCode(err: any): string {
		const candidates = [err?.error?.code, err?.error?.message, err?.code, err?.message];
		for (const candidate of candidates) {
			if (typeof candidate !== "string") continue;
			const trimmed = candidate.trim();
			if (!trimmed) continue;
			const normalized = trimmed.replace(/^\d{3}:/, "").trim();
			if (normalized) return normalized;
		}
		return "";
	}

	private _isStepUpRequiredError(err: any): boolean {
		const code = this._extractErrorCode(err);
		return code === "step_up_required" || (err?.status === 403 && Boolean(err?.error?.action_type || err?.error?.actionType));
	}

	private _extractStepUpActionType(err: any, fallback: StepUpSelfActionType): StepUpSelfActionType {
		const raw = err?.error?.action_type || err?.error?.actionType;
		if (
			raw === "account.sessions.revoke_all" ||
			raw === "account.passkey.register" ||
			raw === "account.passkey.delete"
		) {
			return raw;
		}
		return fallback;
	}

	private _isSessionInvalidError(err: any): boolean {
		return err?.status === 401 || this._extractErrorCode(err) === "session_invalid";
	}

	private _handleSessionInvalid(): void {
		const invalidToken = this.sessionToken;
		this.sessionToken = "";
		this.userClaims = this._decodeJwtClaims("");
		this.sessions = [];
		this.passkeys = [];
		this.mfaStatus = null;
		this.sessionsError = "";
		this.passkeysError = "";
		this.mfaError = "";

		if (typeof sessionStorage !== "undefined") {
			sessionStorage.removeItem(SECURITY_PORTAL_TOKEN_KEY);
		}
		if (typeof localStorage !== "undefined" && invalidToken && localStorage.getItem("accessToken") === invalidToken) {
			localStorage.removeItem("accessToken");
		}
		this._showBanner(PORTAL_ERROR_MESSAGES.session_invalid, "error");
	}

	private _decodeJwtClaims(token: string): DecodedJwtClaims {
		const empty: DecodedJwtClaims = { sub: "", sid: "", jti: "", email: "", phone: "" };
		if (!token || typeof token !== "string") return empty;
		try {
			const parts = token.split(".");
			if (parts.length !== 3) return empty;
			const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
			const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
			const payload = JSON.parse(atob(padded));
			return {
				sub: typeof payload?.sub === "string" ? payload.sub : "",
				sid: typeof payload?.sid === "string" ? payload.sid : "",
				jti: typeof payload?.jti === "string" ? payload.jti : "",
				email: typeof payload?.email === "string" ? payload.email : "",
				phone: typeof payload?.phone === "string" ? payload.phone : "",
			};
		} catch {
			return empty;
		}
	}

	private _extractErrorMessage(err: any, fallback: string): string {
		const code = this._extractErrorCode(err);
		if (code && PORTAL_ERROR_MESSAGES[code]) {
			return PORTAL_ERROR_MESSAGES[code];
		}
		const raw = err?.error?.message || err?.error?.code || err?.message || "";
		if (typeof raw === "string" && raw.trim()) {
			return raw.replace(/^\d{3}:/, "").replace(/_/g, " ").trim();
		}
		return fallback;
	}

	private _showBanner(message: string, tone: "success" | "error" | "info"): void {
		this.bannerMessage = message;
		this.bannerTone = tone;
		if (this._bannerTimer) clearTimeout(this._bannerTimer);
		this._bannerTimer = setTimeout(() => {
			this.bannerMessage = "";
		}, 5000);
	}
}
