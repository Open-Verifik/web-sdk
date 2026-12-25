import { ComponentFixture, TestBed } from "@angular/core/testing";
import { ActivatedRoute, convertToParamMap } from "@angular/router";

import { AuthSessionV3Service } from "app/core/services/auth-session-v3.service";
import { BiometricSecurityService } from "app/core/services/biometric-security.service";
import { MfaV3Service } from "app/core/services/mfa-v3.service";
import { PasskeyV3Service } from "app/core/services/passkey-v3.service";
import { StepUpV3Service } from "app/core/services/step-up-v3.service";
import { SecurityPortalComponent } from "./security-portal.component";

function makeJwt(payload: Record<string, unknown>): string {
	const encode = (obj: Record<string, unknown>) =>
		btoa(JSON.stringify(obj)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
	return `${encode({ alg: "HS256", typ: "JWT" })}.${encode(payload)}.sig`;
}

describe("SecurityPortalComponent", () => {
	let fixture: ComponentFixture<SecurityPortalComponent>;
	let component: SecurityPortalComponent;

	let authSessionSpy: jasmine.SpyObj<AuthSessionV3Service>;
	let passkeySpy: jasmine.SpyObj<PasskeyV3Service>;
	let mfaSpy: jasmine.SpyObj<MfaV3Service>;
	let biometricSpy: jasmine.SpyObj<BiometricSecurityService>;
	let stepUpSpy: jasmine.SpyObj<StepUpV3Service>;

	const sampleToken = makeJwt({
		sub: "user_123",
		sid: "sess_current",
		jti: "jti_current",
		email: "alice@example.com",
	});

	const setupComponent = async (queryParams: Record<string, string> = { token: sampleToken }) => {
		authSessionSpy = jasmine.createSpyObj<AuthSessionV3Service>("AuthSessionV3Service", [
			"listSessions",
			"revokeSession",
			"revokeAllSessions",
		]);
		passkeySpy = jasmine.createSpyObj<PasskeyV3Service>("PasskeyV3Service", [
			"listCredentials",
			"getRegistrationOptions",
			"verifyRegistration",
			"renamePasskey",
			"revokePasskey",
		]);
		mfaSpy = jasmine.createSpyObj<MfaV3Service>("MfaV3Service", [
			"getStatus",
			"enrollTotp",
			"confirmTotp",
			"regenerateRecoveryCodes",
			"disableTotp",
		]);
		biometricSpy = jasmine.createSpyObj<BiometricSecurityService>("BiometricSecurityService", [
			"startRegistration",
		]);
		stepUpSpy = jasmine.createSpyObj<StepUpV3Service>("StepUpV3Service", ["createSelfChallenge"]);

		authSessionSpy.listSessions.and.resolveTo({
			data: [
				{
					_id: "sess_current",
					jti: "jti_current",
					status: "active",
					acr: "aal2",
					amr: ["hwk", "uv"],
					ipAddress: "192.0.2.1",
					deviceInfo: { browser: "Chrome", os: "macOS", device: "desktop" },
					lastActivityAt: "2026-12-10T10:00:00.000Z",
					expiresAt: "2026-12-11T10:00:00.000Z",
				},
				{
					_id: "sess_other",
					jti: "jti_other",
					status: "active",
					acr: "aal1",
					amr: ["otp"],
					ipAddress: "198.51.100.7",
					deviceInfo: { browser: "Safari", os: "iOS", device: "mobile" },
					lastActivityAt: "2026-12-09T10:00:00.000Z",
					expiresAt: "2026-12-11T10:00:00.000Z",
				},
			],
			total: 2,
			limit: 50,
			page: 1,
			pages: 1,
		});
		authSessionSpy.revokeSession.and.resolveTo({
			data: { _id: "sess_other", status: "revoked" },
		});
		authSessionSpy.revokeAllSessions.and.resolveTo({
			data: { revokedCount: 1 },
		});
		stepUpSpy.createSelfChallenge.and.resolveTo({
			data: {
				challengeId: "stpu_self_1",
				actionType: "account.sessions.revoke_all",
				allowedMethods: ["passkey", "totp"],
			},
		});

		passkeySpy.listCredentials.and.resolveTo({
			rpId: "access.verifik.co",
			userId: "dXNlcl8xMjM",
			credentials: [
				{
					_id: "pk_1",
					credentialId: "Y3JlZF8x",
					deviceName: "MacBook Pro",
					aaguid: "fbfc3007-154e-4ecc-8c0b-6e020557d7bd",
					backedUp: true,
					status: "active",
					createdAt: "2026-12-01T10:00:00.000Z",
					lastUsedAt: "2026-12-10T09:00:00.000Z",
				},
				{
					_id: "pk_2",
					credentialId: "Y3JlZF8y",
					deviceName: "",
					aaguid: "00000000-0000-0000-0000-000000000000",
					backedUp: false,
					status: "active",
					createdAt: "2026-12-02T10:00:00.000Z",
					lastUsedAt: null,
				},
			],
			total: 2,
		});
		passkeySpy.renamePasskey.and.resolveTo({
			data: {
				_id: "pk_1",
				credentialId: "Y3JlZF8x",
				deviceName: "Work MacBook",
				status: "active",
			},
		});
		passkeySpy.revokePasskey.and.resolveTo({
			data: {
				_id: "pk_2",
				credentialId: "Y3JlZF8y",
				status: "revoked",
			},
		});

		mfaSpy.getStatus.and.resolveTo({
			data: {
				mfaPolicy: "optional",
				mfaEnabled: false,
				mfaVerifiedInSession: false,
				requiresEnrollment: false,
				requiresChallenge: false,
				canOptionalEnroll: true,
				recoveryCodesRemaining: 0,
				enrolledAt: null,
				lastUsedAt: null,
			},
		});

		await TestBed.configureTestingModule({
			imports: [SecurityPortalComponent],
			providers: [
				{
					provide: ActivatedRoute,
					useValue: {
						snapshot: {
							queryParamMap: convertToParamMap(queryParams),
						},
					},
				},
				{ provide: AuthSessionV3Service, useValue: authSessionSpy },
				{ provide: PasskeyV3Service, useValue: passkeySpy },
				{ provide: MfaV3Service, useValue: mfaSpy },
				{ provide: BiometricSecurityService, useValue: biometricSpy },
				{ provide: StepUpV3Service, useValue: stepUpSpy },
			],
		}).compileComponents();

		fixture = TestBed.createComponent(SecurityPortalComponent);
		component = fixture.componentInstance;
		await component.ngOnInit();
		fixture.detectChanges();
	};

	afterEach(() => {
		sessionStorage.removeItem("verifik_security_portal_token");
		localStorage.removeItem("accessToken");
		TestBed.resetTestingModule();
	});

	it("persists ?token= in sessionStorage before replaceState and avoids falling back to unrelated localStorage accessToken", async () => {
		const replaceSpy = spyOn(window.history, "replaceState");
		localStorage.setItem("accessToken", "unrelated_local_token");
		await setupComponent({ token: sampleToken });
		expect(component.sessionToken).toBe(sampleToken);
		expect(sessionStorage.getItem("verifik_security_portal_token")).toBe(sampleToken);
		expect(replaceSpy).toHaveBeenCalled();

		// Simulated refresh without ?token= should restore from sessionStorage, not localStorage
		TestBed.resetTestingModule();
		await setupComponent({});
		expect(component.sessionToken).toBe(sampleToken);

		// When neither ?token= nor sessionStorage is set, falls back to localStorage accessToken
		TestBed.resetTestingModule();
		sessionStorage.removeItem("verifik_security_portal_token");
		localStorage.setItem("accessToken", sampleToken);
		await setupComponent({});
		expect(component.sessionToken).toBe(sampleToken);
	});

	it("renders accessible tablist and switches tabs via click and keyboard arrows", async () => {
		await setupComponent();
		const host: HTMLElement = fixture.nativeElement;
		const tablist = host.querySelector('[role="tablist"]') as HTMLElement;
		const tabs = Array.from(host.querySelectorAll('button[role="tab"]')) as HTMLButtonElement[];
		expect(tablist).toBeTruthy();
		expect(tabs.length).toBe(3);
		expect(tabs[0].getAttribute("aria-selected")).toBe("true");

		tabs[0].dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowRight", bubbles: true }));
		fixture.detectChanges();
		expect(component.activeTab).toBe("passkeys");
		expect(tabs[1].getAttribute("aria-selected")).toBe("true");
	});

	it("uses native <dialog> without redundant role/aria-modal and resets returnValue on close", async () => {
		await setupComponent();
		const host: HTMLElement = fixture.nativeElement;
		const dialog = host.querySelector("dialog") as HTMLDialogElement;
		expect(dialog).toBeTruthy();
		expect(dialog.hasAttribute("role")).toBeFalse();
		expect(dialog.hasAttribute("aria-modal")).toBeFalse();

		const cancelBtn = dialog.querySelector("button[autofocus]") as HTMLButtonElement;
		expect(cancelBtn).toBeTruthy();

		const showModalSpy = spyOn(dialog, "showModal").and.callFake(() => {
			dialog.returnValue = "stale";
		});
		const closeSpy = spyOn(dialog, "close").and.callFake(() => {
			dialog.dispatchEvent(new Event("close"));
		});

		component.promptRevokeSession(component.sessions[1]);
		expect(showModalSpy).toHaveBeenCalled();

		await component.confirmDialogAction();
		expect(authSessionSpy.revokeSession).toHaveBeenCalledWith(sampleToken, "sess_other", "user_revoked");
		expect(closeSpy).toHaveBeenCalled();
		expect(dialog.returnValue).toBe("");
	});

	it("detects getClientCapabilities, resolves AAGUIDs, renames passkey, and syncs signalAllAcceptedCredentials with server rpId", async () => {
		const originalPkc = (globalThis as any).PublicKeyCredential;
		const signalSpy = jasmine.createSpy("signalAllAcceptedCredentials").and.resolveTo(undefined);
		const capsSpy = jasmine.createSpy("getClientCapabilities").and.resolveTo({
			passkeyPlatformAuthenticator: true,
		});
		(globalThis as any).PublicKeyCredential = {
			getClientCapabilities: capsSpy,
			signalAllAcceptedCredentials: signalSpy,
		};

		try {
			await setupComponent();
			expect(capsSpy).toHaveBeenCalled();
			expect(component.canAddPasskey).toBeTrue();
			expect(component.getPasskeyProvider(component.passkeys[0]).name).toBe("iCloud Keychain");
			expect(component.getPasskeyProvider(component.passkeys[1]).name).toBe("Platform Authenticator");

			expect(signalSpy).toHaveBeenCalledWith({
				rpId: "access.verifik.co",
				userId: "dXNlcl8xMjM",
				allAcceptedCredentialIds: ["Y3JlZF8x", "Y3JlZF8y"],
			});

			component.startRenamePasskey(component.passkeys[0]);
			component.renameDraft = "Work MacBook";
			await component.saveRenamePasskey(component.passkeys[0]);
			expect(passkeySpy.renamePasskey).toHaveBeenCalledWith(sampleToken, "pk_1", "Work MacBook");

			signalSpy.calls.reset();
			component.promptDeletePasskey(component.passkeys[1]);
			await component.confirmDialogAction();
			expect(passkeySpy.revokePasskey).toHaveBeenCalledWith(sampleToken, "pk_2");
			expect(signalSpy).toHaveBeenCalledWith({
				rpId: "access.verifik.co",
				userId: "dXNlcl8xMjM",
				allAcceptedCredentialIds: ["Y3JlZF8x"],
			});
		} finally {
			(globalThis as any).PublicKeyCredential = originalPkc;
		}
	});

	it("warns via console.warn and never calls signalAllAcceptedCredentials with invalid Base64URL or missing rpId", async () => {
		const originalPkc = (globalThis as any).PublicKeyCredential;
		const signalSpy = jasmine.createSpy("signalAllAcceptedCredentials").and.rejectWith(new Error("boom"));
		(globalThis as any).PublicKeyCredential = {
			signalAllAcceptedCredentials: signalSpy,
		};
		const warnSpy = spyOn(console, "warn");
		const errorSpy = spyOn(console, "error");

		try {
			await setupComponent();
			// Invalid padded Base64URL userId must skip signal call
			signalSpy.calls.reset();
			component.passkeyUserId = "padded==";
			await component.syncAcceptedCredentialsWithPasswordManager();
			expect(signalSpy).not.toHaveBeenCalled();

			// Missing rpId must skip signal call
			component.passkeyRpId = "";
			component.passkeyUserId = "dXNlcl8xMjM";
			await component.syncAcceptedCredentialsWithPasswordManager();
			expect(signalSpy).not.toHaveBeenCalled();

			// Rejection inside signalAllAcceptedCredentials must console.warn, never console.error
			component.passkeyRpId = "access.verifik.co";
			await component.syncAcceptedCredentialsWithPasswordManager();
			expect(signalSpy).toHaveBeenCalled();
			expect(warnSpy).toHaveBeenCalled();
			expect(errorSpy).not.toHaveBeenCalled();
		} finally {
			(globalThis as any).PublicKeyCredential = originalPkc;
		}
	});

	it("supports TOTP enrollment, recovery code regeneration, and disable confirmation", async () => {
		mfaSpy.enrollTotp.and.resolveTo({
			data: {
				factorId: "fac_1",
				secret: "JBSWY3DPEHPK3PXP",
				otpauthUri: "otpauth://totp/Verifik:alice@example.com?secret=JBSWY3DPEHPK3PXP&issuer=Verifik",
				issuer: "Verifik",
				accountName: "alice@example.com",
			},
		});
		mfaSpy.confirmTotp.and.resolveTo({
			data: {
				enrolled: true,
				mfaVerified: true,
				token: sampleToken,
				amr: ["otp"],
				acr: "aal2",
				recoveryCodes: ["AAAA-1111", "BBBB-2222"],
				recoveryCodesRemaining: 2,
			},
		});
		mfaSpy.regenerateRecoveryCodes.and.resolveTo({
			data: {
				recoveryCodes: ["CCCC-3333", "DDDD-4444"],
				recoveryCodesRemaining: 2,
			},
		});
		mfaSpy.disableTotp.and.resolveTo({ data: { disabled: true } });

		await setupComponent();
		await component.startTotpEnrollment();
		expect(component.enrollPending).toBeTrue();
		expect(component.enrollSecret).toBe("JBSWY3DPEHPK3PXP");

		component.enrollConfirmCode = "123456";
		await component.confirmTotpEnrollment();
		expect(mfaSpy.confirmTotp).toHaveBeenCalledWith(sampleToken, "123456");
		expect(component.revealedRecoveryCodes).toEqual(["AAAA-1111", "BBBB-2222"]);

		component.regenerateCode = "654321";
		await component.submitRegenerateRecoveryCodes();
		expect(mfaSpy.regenerateRecoveryCodes).toHaveBeenCalledWith(sampleToken, "654321");
		expect(component.revealedRecoveryCodes).toEqual(["CCCC-3333", "DDDD-4444"]);

		component.promptDisableTotp();
		component.dialogTotpCode = "111222";
		await component.confirmDialogAction();
		expect(mfaSpy.disableTotp).toHaveBeenCalledWith(sampleToken, "111222");
	});

	it("calls revokeAllSessions({ excludeCurrent: true }) and recovers from 403 step_up_required via strict same-origin postMessage", async () => {
		await setupComponent();
		authSessionSpy.revokeAllSessions.and.returnValues(
			Promise.reject({
				status: 403,
				error: { message: "step_up_required", action_type: "account.sessions.revoke_all" },
			}),
			Promise.resolve({ data: { revokedCount: 1 } })
		);
		stepUpSpy.createSelfChallenge.and.resolveTo({
			data: { challengeId: "stpu_revoke_1", actionType: "account.sessions.revoke_all" },
		});

		const fakePopup = { closed: false, close: jasmine.createSpy("close") };
		const openSpy = spyOn(window, "open").and.returnValue(fakePopup as any);

		component.promptRevokeAllOtherSessions();
		const confirmPromise = component.confirmDialogAction();

		await new Promise((r) => setTimeout(r, 10));
		expect(stepUpSpy.createSelfChallenge).toHaveBeenCalledWith("account.sessions.revoke_all", sampleToken);
		expect(openSpy).toHaveBeenCalled();
		expect(authSessionSpy.revokeSession).not.toHaveBeenCalled();

		// Untrusted origin must be ignored
		window.dispatchEvent(
			new MessageEvent("message", {
				origin: "https://evil.example",
				data: { challengeId: "stpu_revoke_1", proofToken: "evil_proof" },
			})
		);
		expect(authSessionSpy.revokeAllSessions.calls.count()).toBe(1);

		// Trusted same-origin message completes recovery
		window.dispatchEvent(
			new MessageEvent("message", {
				origin: window.location.origin,
				data: { challengeId: "stpu_revoke_1", proofToken: "proof_revoke_ok" },
			})
		);

		await confirmPromise;
		expect(authSessionSpy.revokeAllSessions.calls.count()).toBe(2);
		expect(authSessionSpy.revokeAllSessions.calls.mostRecent().args).toEqual([
			sampleToken,
			{
				excludeCurrent: true,
				authUser: "user_123",
				reason: "user_revoked_other_sessions",
			},
			"proof_revoke_ok",
		]);
		expect(fakePopup.close).toHaveBeenCalled();
		expect(component.otherActiveSessionsCount).toBe(0);
	});

	it("recovers addPasskey from 403 step_up_required using ONE proof for both getRegistrationOptions and verifyRegistration", async () => {
		const originalPkc = (globalThis as any).PublicKeyCredential;
		(globalThis as any).PublicKeyCredential = {
			getClientCapabilities: jasmine.createSpy("getClientCapabilities").and.resolveTo({
				passkeyPlatformAuthenticator: true,
			}),
		};

		try {
			await setupComponent();
			component.newPasskeyName = "Office Key";

			passkeySpy.getRegistrationOptions.and.returnValues(
				Promise.reject({
					status: 403,
					error: { message: "step_up_required", action_type: "account.passkey.register" },
				}),
				Promise.resolve({
					data: {
						challengeId: "reg_chal_1",
						options: { challenge: "AQID" } as any,
					},
				})
			);
			biometricSpy.startRegistration.and.resolveTo({ id: "cred_new" } as any);
			passkeySpy.verifyRegistration.and.resolveTo({
				data: {
					registered: true,
					passkey: { _id: "pk_3", credentialId: "Y3JlZF8z", status: "active" },
				},
			});
			stepUpSpy.createSelfChallenge.and.resolveTo({
				data: { challengeId: "stpu_pk_reg", actionType: "account.passkey.register" },
			});

			const fakePopup = { closed: false, close: jasmine.createSpy("close") };
			spyOn(window, "open").and.returnValue(fakePopup as any);

			const addPromise = component.addPasskey();
			await new Promise((r) => setTimeout(r, 10));

			window.dispatchEvent(
				new MessageEvent("message", {
					origin: window.location.origin,
					data: { challengeId: "stpu_pk_reg", proofToken: "single_proof_123" },
				})
			);
			await addPromise;

			expect(stepUpSpy.createSelfChallenge).toHaveBeenCalledWith("account.passkey.register", sampleToken);
			expect(passkeySpy.getRegistrationOptions.calls.mostRecent().args).toEqual([
				sampleToken,
				"Office Key",
				"single_proof_123",
			]);
			expect(passkeySpy.verifyRegistration.calls.mostRecent().args).toEqual([
				sampleToken,
				{
					challengeId: "reg_chal_1",
					credential: { id: "cred_new" } as any,
					deviceName: "Office Key",
				},
				"single_proof_123",
			]);
			expect(component.passkeysError).toBe("");
		} finally {
			(globalThis as any).PublicKeyCredential = originalPkc;
		}
	});

	it("disables Passkey Delete button on last enrolled authenticator and handles 409 last_factor_cannot_be_removed and 401 session_invalid", async () => {
		await setupComponent();

		// Single passkey with no MFA and no verified biometric -> Delete disabled + inline explanation
		component.passkeys = [component.passkeys[0]];
		component.hasVerifiedBiometric = false;
		fixture.detectChanges();

		expect(component.isLastEnrolledAuthenticator).toBeTrue();
		const host: HTMLElement = fixture.nativeElement;
		const deleteBtn = host.querySelector(".sp-passkey-actions .sp-btn-danger") as HTMLButtonElement;
		expect(deleteBtn.disabled).toBeTrue();
		expect(host.querySelector("#sp-last-factor-note")?.textContent).toContain("only remaining authenticator");

		// If user has verified biometric, Delete is enabled; 409 shows friendly error; 401 clears session
		component.hasVerifiedBiometric = true;
		fixture.detectChanges();
		expect(component.isLastEnrolledAuthenticator).toBeFalse();
		expect(deleteBtn.disabled).toBeFalse();

		passkeySpy.revokePasskey.and.rejectWith({
			status: 409,
			error: { message: "last_factor_cannot_be_removed" },
		});
		component.promptDeletePasskey(component.passkeys[0]);
		await component.confirmDialogAction();
		expect(component.dialogError).toContain("last remaining authenticator");

		passkeySpy.revokePasskey.and.rejectWith({
			status: 401,
			error: { message: "session_invalid" },
		});
		await component.confirmDialogAction();
		expect(component.sessionToken).toBe("");
		expect(sessionStorage.getItem("verifik_security_portal_token")).toBeNull();
		expect(component.bannerMessage).toContain("session has expired or been revoked");
	});
});
