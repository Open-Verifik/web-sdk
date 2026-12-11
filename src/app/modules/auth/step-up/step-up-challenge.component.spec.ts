import { ChangeDetectorRef } from "@angular/core";
import { AuthSessionV3Service } from "app/core/services/auth-session-v3.service";
import { PasskeyV3Service } from "app/core/services/passkey-v3.service";
import { StepUpInspectResponse, StepUpV3Service } from "app/core/services/step-up-v3.service";
import { StepUpCameraComponent } from "./step-up-camera.component";
import { StepUpChallengeComponent } from "./step-up-challenge.component";
import { extractHumanIdToken, validateHumanIdFormat } from "./step-up-human-id.util";

describe("step-up-human-id.util", () => {
	it("validates base64, JSON proofs, and image data URLs", () => {
		expect(validateHumanIdFormat("A".repeat(32))).toBeTrue();
		expect(validateHumanIdFormat(JSON.stringify({ zelfProof: "zp_123" }))).toBeTrue();
		expect(validateHumanIdFormat(JSON.stringify({ data: { proof: "p_123" } }))).toBeTrue();
		expect(validateHumanIdFormat("data:image/png;base64,iVBORw0KGgo=")).toBeTrue();
		expect(validateHumanIdFormat("too-short")).toBeFalse();
		expect(validateHumanIdFormat(JSON.stringify({ wrong: 1 }))).toBeFalse();
	});

	it("extracts HumanID tokens from nested JSON payloads", () => {
		expect(extractHumanIdToken(JSON.stringify({ data: { zelfProof: "zp_nested" } }))).toBe("zp_nested");
		expect(extractHumanIdToken(JSON.stringify({ humanId: "hid_top" }))).toBe("hid_top");
		expect(extractHumanIdToken("  raw_token_value  ")).toBe("raw_token_value");
	});
});

describe("StepUpV3Service", () => {
	it("posts exact payloads for all 5 step-up methods and passkey options", async () => {
		const calls: Array<{ method: string; url: string; body?: any; options?: any }> = [];
		const mockHttp: any = {
			get: (url: string, options: any) => {
				calls.push({ method: "GET", url, options });
				return {
					subscribe: (obs: any) => {
						obs.next({ data: { challengeId: "stpu_1" } });
						obs.complete();
						return { unsubscribe: () => {} };
					},
				};
			},
			post: (url: string, body: any, options: any) => {
				calls.push({ method: "POST", url, body, options });
				return {
					subscribe: (obs: any) => {
						obs.next({ data: { completed: true } });
						obs.complete();
						return { unsubscribe: () => {} };
					},
				};
			},
		};

		const svc = new StepUpV3Service(mockHttp);
		await svc.inspectChallenge("stpu_1", "tok_1");
		await svc.getPasskeyOptions({ projectId: "proj_1", projectFlowId: "flow_1" }, "tok_1");
		await svc.completeWithTotp("stpu_1", "123456", "tok_1");
		await svc.completeWithPasskey("stpu_1", "pk_1", { id: "cred_1" }, "tok_1");
		await svc.completeWithFaceLiveness("stpu_1", "data:image/jpeg;base64,abc", "tok_1");
		await svc.completeWithHumanId("stpu_1", { humanIdToken: "zp_1", image: "data:image/jpeg;base64,abc", os: "DESKTOP" }, "tok_1");
		await svc.completeWithKyc("stpu_1", { documentNumber: "AB12345" }, "tok_1");
		await svc.createSelfChallenge("account.passkey.register", "tok_1");

		expect(calls[0].url).toContain("/v3/auth/step-up/stpu_1/inspect");
		expect(calls[1].url).toContain("/v3/passkeys/authenticate/options");
		expect(calls[1].options.headers.get("Authorization")).toBe("Bearer tok_1");
		expect(calls[2].body).toEqual({ method: "totp", code: "123456" });
		expect(calls[3].body).toEqual({ method: "passkey", passkeyChallengeId: "pk_1", credential: { id: "cred_1" } });
		expect(calls[4].body).toEqual({ method: "face_liveness", image: "data:image/jpeg;base64,abc" });
		expect(calls[5].body).toEqual({
			method: "human_id",
			image: "data:image/jpeg;base64,abc",
			humanIdToken: "zp_1",
			os: "DESKTOP",
		});
		expect(calls[6].body).toEqual({ method: "kyc", documentNumber: "AB12345" });
		expect(calls[7].url).toContain("/v3/auth/step-up/self");
		expect(calls[7].body).toEqual({ action_type: "account.passkey.register" });
		expect(calls[7].options.headers.get("Authorization")).toBe("Bearer tok_1");
	});
});

describe("AuthSessionV3Service and PasskeyV3Service stepUpProof forwarding", () => {
	it("forwards x-step-up-proof header and stepUpProof body on guarded endpoints", async () => {
		const calls: Array<{ method: string; url: string; body?: any; options?: any }> = [];
		const okObs = {
			subscribe: (obs: any) => {
				obs.next({ data: {} });
				obs.complete();
				return { unsubscribe: () => {} };
			},
		};
		const mockHttp: any = {
			post: (url: string, body: any, options: any) => {
				calls.push({ method: "POST", url, body, options });
				return okObs;
			},
			delete: (url: string, options: any) => {
				calls.push({ method: "DELETE", url, options });
				return okObs;
			},
		};

		const sessionSvc = new AuthSessionV3Service(mockHttp);
		const passkeySvc = new PasskeyV3Service(mockHttp);

		await sessionSvc.revokeAllSessions("tok_1", { excludeCurrent: true }, "proof_sess");
		await passkeySvc.getRegistrationOptions("tok_1", "MacBook", "proof_pk_reg");
		await passkeySvc.verifyRegistration(
			"tok_1",
			{ challengeId: "c1", credential: { id: "cred" } as any, deviceName: "MacBook" },
			"proof_pk_reg"
		);
		await passkeySvc.revokePasskey("tok_1", "pk_1", "proof_pk_del");

		expect(calls[0].body).toEqual({ excludeCurrent: true, stepUpProof: "proof_sess" });
		expect(calls[0].options.headers.get("x-step-up-proof")).toBe("proof_sess");

		expect(calls[1].body).toEqual({ deviceName: "MacBook", stepUpProof: "proof_pk_reg" });
		expect(calls[1].options.headers.get("x-step-up-proof")).toBe("proof_pk_reg");

		expect(calls[2].body.stepUpProof).toBe("proof_pk_reg");
		expect(calls[2].options.headers.get("x-step-up-proof")).toBe("proof_pk_reg");

		expect(calls[3].method).toBe("DELETE");
		expect(calls[3].options.headers.get("x-step-up-proof")).toBe("proof_pk_del");
		expect(calls[3].options.body).toEqual({ stepUpProof: "proof_pk_del" });
	});
});

describe("StepUpChallengeComponent", () => {
	let component: StepUpChallengeComponent;
	let mockStepUpService: jasmine.SpyObj<StepUpV3Service>;
	let mockCdr: jasmine.SpyObj<ChangeDetectorRef>;

	const baseChallenge: StepUpInspectResponse["data"] = {
		challengeId: "stpu_test_1",
		status: "pending",
		projectId: "proj_1",
		projectFlowId: "flow_1",
		projectName: "Test App",
		branding: {},
		actionType: "wire_transfer",
		actionHash: "hash_123",
		allowedMethods: ["passkey", "totp", "face_liveness", "human_id", "kyc"],
		returnUrl: "",
		availableForUser: {
			totp: true,
			passkey: true,
			face_liveness: true,
			human_id: true,
			kyc: true,
		},
		expiresAt: new Date(Date.now() + 300000).toISOString(),
	};

	beforeEach(() => {
		mockStepUpService = jasmine.createSpyObj<StepUpV3Service>("StepUpV3Service", [
			"inspectChallenge",
			"getPasskeyOptions",
			"completeWithTotp",
			"completeWithPasskey",
			"completeWithFaceLiveness",
			"completeWithHumanId",
			"completeWithKyc",
		]);
		mockCdr = jasmine.createSpyObj<ChangeDetectorRef>("ChangeDetectorRef", ["markForCheck", "detectChanges"]);

		const mockRoute: any = {
			snapshot: {
				paramMap: new Map([["challengeId", "stpu_test_1"]]),
				queryParamMap: new Map([["token", "jwt_user_token"]]),
			},
		};
		// Polyfill Angular ParamMap.has/get on Map for isolated unit test
		mockRoute.snapshot.queryParamMap.has = (k: string) => k === "token";

		component = new StepUpChallengeComponent(mockRoute, mockStepUpService, mockCdr);
		component.challenge = { ...baseChallenge };
		component.challengeId = "stpu_test_1";
		component.sessionToken = "jwt_user_token";
		component.loading = false;
		component.allowedMethods = ["passkey", "totp", "face_liveness", "human_id", "kyc"];
		component.activeMethod = "passkey";
	});

	it("validates 6-digit OTP and 8-char recovery codes", () => {
		component.totpCode = "123456";
		expect(component.isTotpCodeValid).toBeTrue();

		component.totpCode = "ABCD-1234";
		expect(component.isTotpCodeValid).toBeTrue();

		component.totpCode = "123";
		expect(component.isTotpCodeValid).toBeFalse();
	});

	it("supports keyboard arrow navigation across tabs", () => {
		component.onTabListKeyDown(new KeyboardEvent("keydown", { key: "ArrowRight" }));
		expect(component.activeMethod).toBe("totp");

		component.onTabListKeyDown(new KeyboardEvent("keydown", { key: "End" }));
		expect(component.activeMethod).toBe("kyc");

		component.onTabListKeyDown(new KeyboardEvent("keydown", { key: "Home" }));
		expect(component.activeMethod).toBe("passkey");

		component.onTabListKeyDown(new KeyboardEvent("keydown", { key: "ArrowLeft" }));
		expect(component.activeMethod).toBe("kyc");
	});

	it("uses AbortController, server allowCredentials, server rpId, and signalUnknownCredential on 404", async () => {
		mockStepUpService.getPasskeyOptions.and.resolveTo({
			data: {
				challengeId: "pk_chal_1",
				options: {
					challenge: "AQIDBA",
					rpId: "auth.example.com",
					allowCredentials: [{ id: "Y3JlZF8x", type: "public-key", transports: ["internal"] }],
				},
			},
		});
		mockStepUpService.completeWithPasskey.and.rejectWith({
			status: 404,
			error: { code: "passkey_not_found", message: "passkey_not_found" },
		});

		const credsGetSpy = spyOn(navigator.credentials, "get").and.callFake((opts: any) => {
			expect(opts.signal instanceof AbortSignal).toBeTrue();
			expect(opts.publicKey.rpId).toBe("auth.example.com");
			expect(opts.publicKey.allowCredentials.length).toBe(1);
			return Promise.resolve({
				id: "Y3JlZF8x",
				rawId: new Uint8Array([1, 2, 3]).buffer,
				type: "public-key",
				authenticatorAttachment: "platform",
				getClientExtensionResults: () => ({}),
				response: {
					authenticatorData: new Uint8Array([4, 5]).buffer,
					clientDataJSON: new Uint8Array([6, 7]).buffer,
					signature: new Uint8Array([8, 9]).buffer,
					userHandle: null,
				},
			} as any);
		});

		const originalSignalFn = (PublicKeyCredential as any).signalUnknownCredential;
		const signalSpy = jasmine.createSpy("signalUnknownCredential").and.rejectWith(new Error("signal unsupported"));
		(PublicKeyCredential as any).signalUnknownCredential = signalSpy;
		const warnSpy = spyOn(console, "warn");

		try {
			await component.verifyWithPasskey();

			expect(credsGetSpy).toHaveBeenCalled();
			expect(signalSpy).toHaveBeenCalledWith({
				rpId: "auth.example.com",
				credentialId: "Y3JlZF8x",
			});
			expect(warnSpy).toHaveBeenCalled();
			expect(component.errorMessage).toContain("no longer registered");
		} finally {
			(PublicKeyCredential as any).signalUnknownCredential = originalSignalFn;
		}
	});

	it("submits face_liveness, human_id, and kyc payloads", async () => {
		mockStepUpService.completeWithFaceLiveness.and.resolveTo({
			data: {
				completed: true,
				challengeId: "stpu_test_1",
				verifiedMethod: "face_liveness",
				actionType: "wire_transfer",
				actionHash: "hash_123",
				amr: ["bio", "face"],
				acr: "aal2",
				proofToken: "proof_face",
				expiresAt: new Date().toISOString(),
			},
		});
		await component.verifyWithFaceLiveness("data:image/jpeg;base64,live");
		expect(component.completedProof).toBe("proof_face");

		component.completedProof = "";
		component.humanIdMode = "paste";
		component.onHumanIdTextChange(JSON.stringify({ zelfProof: "zp_secret_proof" }));
		component.onHumanIdSelfieChanged("data:image/jpeg;base64,selfie");
		mockStepUpService.completeWithHumanId.and.resolveTo({
			data: {
				completed: true,
				challengeId: "stpu_test_1",
				verifiedMethod: "human_id",
				actionType: "wire_transfer",
				actionHash: "hash_123",
				amr: ["bio", "zkp"],
				acr: "aal2",
				proofToken: "proof_hid",
				expiresAt: new Date().toISOString(),
			},
		});
		await component.verifyWithHumanId();
		expect(mockStepUpService.completeWithHumanId).toHaveBeenCalledWith(
			"stpu_test_1",
			jasmine.objectContaining({
				humanIdToken: "zp_secret_proof",
				image: "data:image/jpeg;base64,selfie",
			}),
			"jwt_user_token"
		);
		expect(component.completedProof).toBe("proof_hid");

		component.completedProof = "";
		component.kycDocumentNumber = "DOC-99";
		mockStepUpService.completeWithKyc.and.resolveTo({
			data: {
				completed: true,
				challengeId: "stpu_test_1",
				verifiedMethod: "kyc",
				actionType: "wire_transfer",
				actionHash: "hash_123",
				amr: ["kyc", "idv"],
				acr: "aal2",
				proofToken: "proof_kyc",
				expiresAt: new Date().toISOString(),
			},
		});
		await component.verifyWithKyc();
		expect(mockStepUpService.completeWithKyc).toHaveBeenCalledWith(
			"stpu_test_1",
			{
				documentNumber: "DOC-99",
				appRegistrationId: undefined,
				documentValidationId: undefined,
			},
			"jwt_user_token"
		);
		expect(component.completedProof).toBe("proof_kyc");
	});

	it("exposes sandbox status, maps new error codes, and requires biometricValidationId in token mode", async () => {
		expect(component.isSandboxChallenge).toBeFalse();
		component.challenge = { ...baseChallenge, sandbox: true };
		expect(component.isSandboxChallenge).toBeTrue();

		component.humanIdMode = "token";
		component.humanIdBiometricValidationId = "";
		expect(component.canSubmitHumanId).toBeFalse();
		component.humanIdBiometricValidationId = "65a1b2c3d4e5f6a7b8c9d0e1";
		expect(component.canSubmitHumanId).toBeTrue();

		mockStepUpService.completeWithKyc.and.rejectWith({
			status: 410,
			error: { message: "kyc_proof_expired" },
		});
		await component.verifyWithKyc();
		expect(component.errorMessage).toContain("15 minutes");

		mockStepUpService.completeWithHumanId.and.rejectWith({
			status: 400,
			error: { message: "humanid_proof_requires_biometric" },
		});
		await component.verifyWithHumanId();
		expect(component.errorMessage).toContain("live selfie");
	});
});

describe("StepUpCameraComponent", () => {
	it("stops media tracks on ngOnDestroy", () => {
		const mockCdr = jasmine.createSpyObj<ChangeDetectorRef>("ChangeDetectorRef", ["markForCheck"]);
		const cam = new StepUpCameraComponent(mockCdr);
		const stopSpy = jasmine.createSpy("stop");
		(cam as any)._stream = { getTracks: () => [{ stop: stopSpy }] };
		cam.ngOnDestroy();
		expect(stopSpy).toHaveBeenCalled();
	});
});
