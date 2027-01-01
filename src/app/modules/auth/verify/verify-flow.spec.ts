import { flowOrderFrom, flowOrderFromQuery, ProjectFlow } from "app/core/classes/project-flow.class";
import { isUnfinishedAppRegistrationToken } from "app/core/services/app-registration-session.storage";
import {
	attemptsRemaining,
	calibrateArcFaceCompareThreshold,
	cameraStepsAhead,
	canSkipIdentity,
	completionStatus,
	contactScreens,
	documentNeedsBack,
	documentStepStillPending,
	enrollmentClientFrom,
	finalScreen,
	hasContactBlock,
	isContactOnlyFlow,
	isTerminalStatus,
	needsEmailCode,
	needsPhoneCode,
	progressIndex,
	progressSegments,
	resolveHandoffPhase,
	resumeScreen,
	shouldHoldOnboardingBridgeRedirect,
	VerifySettings,
	shouldRetakeForMissingDocumentFace,
} from "./verify-flow";

const settings = (overrides: Partial<VerifySettings> = {}): VerifySettings => ({
	compareMinScore: 0.85,
	document: "mandatory",
	documentMaxAttempts: 3,
	email: true,
	emailGateway: "mailgun",
	firstName: false,
	fullName: true,
	lastName: false,
	liveness: "mandatory",
	livenessMaxAttempts: 3,
	livenessMinScore: 0.65,
	phone: true,
	phoneGateway: "sms",
	scanAllowed: true,
	showPrivacy: true,
	showTerms: true,
	uploadAllowed: true,
	useGovernmentId: true,
	useLicense: true,
	usePassport: true,
	...overrides,
});

describe("verify-flow", () => {
	it("treats a missing enrollment client as legacy", () => {
		expect(enrollmentClientFrom(undefined)).toBe("legacy");
		expect(enrollmentClientFrom("v2")).toBe("v2");
		expect(enrollmentClientFrom("v4")).toBe("v4");
	});

	it("builds contact screens from the sign-up flags", () => {
		expect(contactScreens(settings())).toEqual(["signup"]);
		expect(hasContactBlock(settings({ email: false, phone: false, fullName: false, showPrivacy: false, showTerms: false }))).toBeFalse();
	});

	it("asks for an email code only when the gateway is on and the address is not validated", () => {
		expect(needsEmailCode(settings(), false)).toBeTrue();
		expect(needsEmailCode(settings({ emailGateway: "none" }), false)).toBeFalse();
		expect(needsEmailCode(settings(), true)).toBeFalse();
	});

	it("keeps a back side for licenses and national IDs", () => {
		expect(documentNeedsBack("passport", false)).toBeFalse();
		expect(documentNeedsBack("license")).toBeTrue();
		expect(documentNeedsBack("government_id", true)).toBeTrue();
	});

	it("resumes into the code, consent, document, or submitted screen", () => {
		expect(
			resumeScreen({
				currentStep: "signUpForm",
				documentFailed: false,
				documentStep: "mandatory",
				emailNeeded: true,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "mandatory",
				needsBack: false,
				phoneNeeded: false,
			})
		).toBe("emailCode");

		expect(
			resumeScreen({
				currentStep: "signUpForm",
				documentFailed: false,
				documentStep: "skip",
				emailNeeded: false,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "skip",
				needsBack: false,
				phoneNeeded: false,
			})
		).toBe("submitted");

		expect(isContactOnlyFlow(settings({ document: "skip", liveness: "skip" }))).toBeTrue();
		expect(isContactOnlyFlow(settings({ document: "skip", liveness: "mandatory" }))).toBeFalse();
		expect(progressSegments(true, false, false)).toEqual(["contact", "verify", "done"]);
		expect(progressIndex("signup", true, false, false)).toBe(0);
		expect(progressIndex("emailCode", true, false, false)).toBe(1);
		expect(progressIndex("phoneCode", true, false, false)).toBe(1);
		expect(progressIndex("submitted", true, false, false)).toBe(2);

		expect(
			resumeScreen({
				currentStep: "signUpForm",
				documentFailed: false,
				documentStep: "optional",
				emailNeeded: false,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "optional",
				needsBack: false,
				phoneNeeded: false,
			})
		).toBe("kycPrompt");

		expect(canSkipIdentity({ document: "optional", liveness: "optional" })).toBeTrue();
		expect(canSkipIdentity({ document: "optional", liveness: "skip" })).toBeTrue();
		expect(canSkipIdentity({ document: "mandatory", liveness: "optional" })).toBeFalse();
		expect(canSkipIdentity({ document: "skip", liveness: "skip" })).toBeFalse();
		expect(progressIndex("kycPrompt", true)).toBe(1);

		expect(
			resumeScreen({
				currentStep: "document",
				documentFailed: false,
				documentStep: "optional",
				emailNeeded: false,
				handoff: false,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "optional",
				needsBack: false,
				phoneNeeded: false,
			})
		).toBe("kycPrompt");

		expect(
			resumeScreen({
				currentStep: "document",
				documentFailed: false,
				documentStep: "optional",
				emailNeeded: false,
				handoff: true,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "optional",
				needsBack: false,
				phoneNeeded: false,
			})
		).toBe("ready");

		expect(
			resumeScreen({
				currentStep: "document",
				documentFailed: false,
				documentStep: "mandatory",
				emailNeeded: false,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "mandatory",
				needsBack: true,
				phoneNeeded: false,
			})
		).toBe("ready");

		expect(
			resumeScreen({
				currentStep: "document",
				documentFailed: false,
				documentMismatch: true,
				documentStep: "mandatory",
				emailNeeded: false,
				hasBack: false,
				hasBiometric: false,
				hasDocument: true,
				livenessStep: "mandatory",
				needsBack: true,
				phoneNeeded: false,
			})
		).toBe("ocrReview");

		expect(
			resumeScreen({
				currentStep: "document",
				documentFailed: false,
				documentStep: "mandatory",
				emailNeeded: false,
				hasBack: true,
				hasBiometric: false,
				hasDocument: true,
				livenessStep: "mandatory",
				needsBack: true,
				phoneNeeded: false,
			})
		).toBe("ocrReview");

		expect(
			resumeScreen({
				currentStep: "end",
				documentFailed: false,
				documentStep: "mandatory",
				emailNeeded: false,
				hasBack: true,
				hasBiometric: true,
				hasDocument: true,
				livenessStep: "mandatory",
				needsBack: true,
				phoneNeeded: false,
				status: "FAILED",
			})
		).toBe("submitted");
	});

	it("fails closed when the compare result did not pass", () => {
		expect(
			completionStatus({
				compareMinScore: 0.85,
				comparePassed: false,
				compareScore: 0.2,
				documentSkipped: false,
				hasCompare: true,
				livenessMinScore: 0.65,
				livenessScore: 0.9,
				livenessSkipped: false,
				livenessStatus: "validated",
			})
		).toBe("FAILED");

		expect(
			completionStatus({
				compareMinScore: 0.85,
				documentSkipped: true,
				hasCompare: false,
				livenessMinScore: 0.65,
				livenessSkipped: true,
			})
		).toBe("COMPLETED_WITHOUT_KYC");
	});

	it("counts contact in the progress bar only when that block exists", () => {
		expect(progressSegments(true)[0]).toBe("contact");
		expect(progressSegments(false)).not.toContain("contact");
		expect(progressIndex("submitted", true)).toBe(progressSegments(true).length - 1);
		expect(cameraStepsAhead(settings({ document: "skip", liveness: "skip" }))).toBeFalse();
		expect(attemptsRemaining(3, 3)).toBe(0);
	});

	it("reads the flow order from the saved project or the ?order query", () => {
		expect(flowOrderFrom({ onboardingSettings: { flowOrder: "consent_first" } })).toBe("consent_first");
		expect(flowOrderFrom({ onboardingSettings: { flowOrder: "nope" } })).toBeUndefined();
		expect(flowOrderFromQuery("a")).toBe("contact_first");
		expect(flowOrderFromQuery("B")).toBe("consent_first");
		expect(flowOrderFromQuery("x")).toBeUndefined();
	});

	it("maps document verificationMethods for V3 flows", () => {
		const both = new ProjectFlow({
			version: 3,
			documents: { verificationMethods: ["upload", "scan"], documentTypes: [] },
		} as any);
		expect(both.documentScanAllowed).toBeTrue();
		expect(both.documentUploadAllowed).toBeTrue();
		expect(both.onboardingSettings.document.scanDocumentAllowed).toBeTrue();
		expect(both.onboardingSettings.document.uploadDocumentAllowed).toBeTrue();

		const uploadOnly = new ProjectFlow({
			version: 3,
			documents: { verificationMethods: ["upload"], documentTypes: [] },
		} as any);
		expect(uploadOnly.documentScanAllowed).toBeFalse();
		expect(uploadOnly.documentUploadAllowed).toBeTrue();

		const scanOnly = new ProjectFlow({
			version: 3,
			documents: { verificationMethods: ["scan"], documentTypes: [] },
		} as any);
		expect(scanOnly.documentScanAllowed).toBeTrue();
		expect(scanOnly.documentUploadAllowed).toBeFalse();
	});

	it("keeps unvalidated email and phone when the V3 gateway is none", () => {
		const flow = new ProjectFlow({
			version: 3,
			type: "onboarding",
			target: "personal",
			signUpForm: {
				email: true,
				emailGateway: "none",
				phone: true,
				phoneGateway: "none",
				fullNameStyle: "together",
			},
			steps: { document: "mandatory", liveness: "mandatory" },
			documents: { documentTypes: [], verificationMethods: ["scan", "upload"] },
		} as any);

		expect(flow.onboardingSettings.signUpForm.email).toBeTrue();
		expect(flow.onboardingSettings.signUpForm.emailGateway).toBe("none");
		expect(flow.onboardingSettings.signUpForm.phone).toBeTrue();
		expect(flow.onboardingSettings.signUpForm.phoneGateway).toBe("none");
		expect(needsEmailCode({ ...settings(), email: true, emailGateway: "none" }, false)).toBeFalse();
		expect(needsPhoneCode({ ...settings(), phone: true, phoneGateway: "none" }, false)).toBeFalse();
	});

	it("skips redundant consent on mobile handoff or when currentStep is instructions", () => {
		expect(
			resumeScreen({
				currentStep: "instructions",
				documentFailed: false,
				documentStep: "mandatory",
				emailNeeded: false,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "mandatory",
				needsBack: true,
				phoneNeeded: false,
			})
		).toBe("ready");

		expect(
			resumeScreen({
				currentStep: "signUpForm",
				documentFailed: false,
				documentStep: "mandatory",
				emailNeeded: false,
				handoff: true,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "mandatory",
				needsBack: true,
				phoneNeeded: false,
			})
		).toBe("ready");

		expect(
			resumeScreen({
				currentStep: "instructions",
				documentFailed: false,
				documentStep: "skip",
				emailNeeded: false,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "mandatory",
				needsBack: false,
				phoneNeeded: false,
			})
		).toBe("selfieIntro");
	});

	it("resolves desktop handoff live phases and terminal statuses accurately", () => {
		expect(isTerminalStatus("COMPLETED")).toBeTrue();
		expect(isTerminalStatus("NEEDS_MANUAL_VERIFICATION")).toBeTrue();
		expect(isTerminalStatus("EXPIRED")).toBeTrue();
		expect(isTerminalStatus("STARTED")).toBeFalse();

		expect(
			resolveHandoffPhase({
				currentStep: "instructions",
				hasBiometric: false,
				hasDocument: false,
				status: "STARTED",
			})
		).toBe("qr");

		expect(
			resolveHandoffPhase({
				currentStep: "document",
				hasBiometric: false,
				hasDocument: false,
				status: "STARTED",
			})
		).toBe("document");

		expect(
			resolveHandoffPhase({
				currentStep: "liveness",
				hasBiometric: false,
				hasDocument: true,
				status: "ONGOING",
			})
		).toBe("liveness");

		expect(
			resolveHandoffPhase({
				currentStep: "end",
				hasBiometric: true,
				hasDocument: true,
				status: "COMPLETED",
			})
		).toBe("completed");
	});

	it("does not finish an ongoing registration whose currentStep is end until a document or selfie exists", () => {
		const ongoingEnd = (overrides: Partial<Parameters<typeof resumeScreen>[0]> = {}) =>
			resumeScreen({
				currentStep: "end",
				documentFailed: false,
				documentStep: "optional",
				emailNeeded: false,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "optional",
				needsBack: false,
				phoneNeeded: false,
				status: "ONGOING",
				...overrides,
			});

		expect(isTerminalStatus("ONGOING", "end")).toBeFalse();
		expect(isTerminalStatus("ONGOING", "end", { hasBiometric: false, hasDocument: false })).toBeFalse();
		expect(isTerminalStatus("ONGOING", "end", { hasBiometric: false, hasDocument: true })).toBeTrue();
		expect(isTerminalStatus("ONGOING", "end", { hasBiometric: true, hasDocument: false })).toBeTrue();
		expect(isTerminalStatus("COMPLETED", "end")).toBeTrue();
		expect(isTerminalStatus("FAILED", "end")).toBeTrue();
		expect(isTerminalStatus("COMPLETED_WITHOUT_KYC", "end")).toBeTrue();
		expect(isTerminalStatus("ONGOING", "skipKYC")).toBeTrue();
		expect(isTerminalStatus("NEEDS_MANUAL_VERIFICATION", "document")).toBeFalse();

		expect(ongoingEnd()).toBe("kycPrompt");
		expect(ongoingEnd({ documentStep: "mandatory", livenessStep: "mandatory" })).toBe("consent");
		expect(ongoingEnd({ documentStep: "skip", livenessStep: "mandatory" })).toBe("consent");
		expect(ongoingEnd({ emailNeeded: true })).toBe("emailCode");
		expect(ongoingEnd({ hasDocument: true })).toBe("submitted");
		expect(ongoingEnd({ hasBiometric: true, hasDocument: false })).toBe("submitted");
		expect(ongoingEnd({ handoff: true, documentStep: "mandatory", livenessStep: "optional" })).toBe("ready");

		expect(
			resolveHandoffPhase({
				currentStep: "end",
				hasBiometric: false,
				hasDocument: false,
				status: "ONGOING",
			})
		).toBe("qr");

		expect(
			resolveHandoffPhase({
				currentStep: "end",
				hasBiometric: false,
				hasDocument: true,
				status: "ONGOING",
			})
		).toBe("completed");
	});

	it("auto-upgrades enrollmentClient to v2 when verifyStyle is selected and preserves additionalFields", () => {
		const flow = new ProjectFlow({
			version: 3,
			onboardingSettings: {
				verifyStyle: "f",
			},
			signUpForm: {
				allowAdditionalFields: true,
				additionalFields: ["gender", "dateOfBirth"],
				countryCode: "+57",
				email: true,
				fullNameStyle: "separate",
			},
		} as any);

		expect(flow.verifyStyle).toBe("f");
		expect(flow.enrollmentClient).toBe("v2");
		expect(flow.onboardingSettings.enrollmentClient).toBe("v2");
		expect(flow.onboardingSettings.signUpForm?.additionalFields).toEqual(["gender", "dateOfBirth"]);
		expect(flow.onboardingSettings.signUpForm?.countryCode).toBe("+57");
		expect(hasContactBlock(settings({ email: false, phone: false, fullName: false, showPrivacy: false, showTerms: false, additionalFields: ["gender"] }))).toBeTrue();
	});

	describe("HumanAuthn", () => {
		const humanAuthnFlow = (overrides: Record<string, unknown> = {}) =>
			new ProjectFlow({
				version: 3,
				type: "humanAuthn",
				target: "personal",
				onboardingSettings: { verifyStyle: "b", flowOrder: "consent_first" },
				humanAuthn: { mode: "standard", outputFormat: "qrCode", publicDataKeys: ["fullName", "email"], tolerance: "HARDENED" },
				storage: { provider: "none" },
				steps: { document: "skip", humanAuthn: "mandatory" },
				signUpForm: { fullNameStyle: "together", email: true, emailGateway: "mailgun" },
				...overrides,
			} as any);

		it("exposes the HumanID output, public data and storage from the flow", () => {
			const flow = humanAuthnFlow();

			expect(flow.type).toBe("humanAuthn");
			expect(flow.humanAuthn?.outputFormat).toBe("qrCode");
			expect(flow.humanAuthn?.publicDataKeys).toEqual(["fullName", "email"]);
			expect(flow.storage?.provider).toBe("none");
		});

		it("always requires the selfie, keeps the saved verify style, and uses v2 even without onboardingSettings", () => {
			const flow = humanAuthnFlow();
			const legacyHumanAuthnFlow = humanAuthnFlow({ onboardingSettings: undefined });

			expect(flow.onboardingSettings.steps?.liveness).toBe("mandatory");
			expect(flow.onboardingSettings.steps?.document).toBe("skip");
			expect(flow.verifyStyle).toBe("b");
			expect(flow.enrollmentClient).toBe("v2");
			expect(legacyHumanAuthnFlow.enrollmentClient).toBe("v2");
		});

		it("falls back to a string HumanID pinned to IPFS when the flow has no humanAuthn block", () => {
			const flow = humanAuthnFlow({ humanAuthn: undefined, storage: undefined });

			expect(flow.humanAuthn?.outputFormat).toBe("string");
			expect(flow.humanAuthn?.publicDataKeys).toEqual(["fullName"]);
			expect(flow.storage?.provider).toBe("ipfs");
		});

		it("ends on the HumanID screen instead of the verification summary and omits skipped document from progress", () => {
			const humanAuthn = { outputFormat: "string" as const, publicDataKeys: [], storage: "ipfs" as const };

			expect(finalScreen(settings({ humanAuthn }))).toBe("humanId");
			expect(finalScreen(settings())).toBe("submitted");
			expect(progressSegments(true, false)).toEqual(["contact", "consent", "selfie", "done"]);
			expect(progressIndex("selfieIntro", true, false)).toBe(2);
			expect(progressIndex("humanId", true, false)).toBe(3);
			expect(progressIndex("humanId", true)).toBe(progressSegments(true).length - 1);
		});
	});

	it("keeps a resumed KYC on the document step when liveness already passed", () => {
		const resumed = (overrides: Partial<Parameters<typeof resumeScreen>[0]> = {}) =>
			resumeScreen({
				currentStep: "document",
				documentFailed: false,
				documentStep: "mandatory",
				emailNeeded: false,
				hasBack: false,
				hasBiometric: true,
				hasDocument: false,
				livenessStep: "mandatory",
				needsBack: false,
				phoneNeeded: false,
				requireKyc: true,
				status: "ONGOING",
				...overrides,
			});

		expect(resumed()).toBe("ready");
		expect(resumed({ documentStep: "optional", livenessStep: "optional" })).toBe("ready");
		expect(resumed({ hasDocument: true, hasBack: true })).toBe("ocrReview");
		expect(resumed({ documentFailed: true, hasDocument: true })).toBe("retry");
		expect(resumed({ currentStep: "end" })).toBe("consent");
		expect(resumed({ status: "COMPLETED", hasDocument: true })).toBe("submitted");
		expect(resumed({ status: "FAILED" })).toBe("submitted");
		expect(resumed({ documentStep: "skip", livenessStep: "mandatory" })).toBe("submitted");
		expect(resumed({ requireKyc: false })).toBe("submitted");
		expect(resumed({ requireKyc: undefined, currentStep: "end" })).toBe("submitted");
		expect(resumed({ hasBiometric: true, hasDocument: true, currentStep: "liveness", requireKyc: true })).toBe("submitted");
	});

	it("holds the bridge redirect while a resumed document step is still pending", () => {
		const hold = (overrides: Partial<Parameters<typeof shouldHoldOnboardingBridgeRedirect>[0]> = {}) =>
			shouldHoldOnboardingBridgeRedirect({
				currentStep: "document",
				documentFailed: false,
				documentStep: "mandatory",
				hasDocument: false,
				requireKyc: true,
				status: "ONGOING",
				unfinishedRegistrationToken: true,
				...overrides,
			});

		expect(hold()).toBeTrue();
		expect(hold({ hasDocument: true, currentStep: "document" })).toBeTrue();
		expect(hold({ documentFailed: true, hasDocument: true, currentStep: "end" })).toBeTrue();
		expect(hold({ currentStep: "end" })).toBeTrue();
		expect(documentStepStillPending({ currentStep: "document", documentStep: "mandatory", hasDocument: false, requireKyc: true, status: "ONGOING" })).toBeTrue();

		expect(hold({ requireKyc: false })).toBeFalse();
		expect(hold({ unfinishedRegistrationToken: false })).toBeFalse();
		expect(hold({ documentStep: "skip" })).toBeFalse();
		expect(hold({ status: "COMPLETED", hasDocument: true, currentStep: "end" })).toBeFalse();
		expect(hold({ status: "FAILED" })).toBeFalse();
		expect(hold({ status: "COMPLETED_WITHOUT_KYC" })).toBeFalse();
		expect(hold({ status: "EXPIRED" })).toBeFalse();
		expect(hold({ hasDocument: true, currentStep: "liveness", documentFailed: false })).toBeFalse();
		expect(hold({ status: "NEEDS_MANUAL_VERIFICATION", hasDocument: true, currentStep: "end" })).toBeFalse();
		expect(hold({ status: "NEEDS_MANUAL_VERIFICATION", currentStep: "document" })).toBeTrue();
	});

	it("treats only app_registration_initiated JWTs as unfinished registration tokens", () => {
		const jwt = (payload: Record<string, unknown>): string => {
			const body = btoa(JSON.stringify(payload)).replace(/=+$/g, "").replace(/\+/g, "-").replace(/\//g, "_");

			return `eyJhbGciOiJub25lIn0.${body}.sig`;
		};

		expect(isUnfinishedAppRegistrationToken(jwt({ accessType: "app_registration_initiated" }))).toBeTrue();
		expect(isUnfinishedAppRegistrationToken(jwt({ accessType: "app_registration_created" }))).toBeFalse();
		expect(isUnfinishedAppRegistrationToken(jwt({ accessType: "client" }))).toBeFalse();
		expect(isUnfinishedAppRegistrationToken("not-a-jwt")).toBeFalse();
		expect(isUnfinishedAppRegistrationToken("")).toBeFalse();
	});

	it("skips kycPrompt and routes straight to ready/consent when requireKyc is true on optional flows", () => {
		expect(
			resumeScreen({
				currentStep: "document",
				documentFailed: false,
				documentStep: "optional",
				emailNeeded: false,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "optional",
				needsBack: false,
				phoneNeeded: false,
				requireKyc: true,
				status: "ONGOING",
			})
		).toBe("ready");

		expect(
			resumeScreen({
				currentStep: "end",
				documentFailed: false,
				documentStep: "optional",
				emailNeeded: false,
				hasBack: false,
				hasBiometric: false,
				hasDocument: false,
				livenessStep: "optional",
				needsBack: false,
				phoneNeeded: false,
				requireKyc: true,
				status: "ONGOING",
			})
		).toBe("consent");
	});

	describe("calibrateArcFaceCompareThreshold", () => {
		it("calibrates legacy OpenCV thresholds while preserving native ArcFace values", () => {
			expect(calibrateArcFaceCompareThreshold(0.85)).toBe(0.7);
			expect(calibrateArcFaceCompareThreshold(0.9)).toBe(0.725);
			expect(calibrateArcFaceCompareThreshold(0.95)).toBe(0.75);
			expect(calibrateArcFaceCompareThreshold(0.65)).toBe(0.65);
			expect(calibrateArcFaceCompareThreshold(undefined)).toBe(0.7);
		});

		it("applies calibrated compareMinScore when constructing ProjectFlow onboardingSettings", () => {
			const pf = new ProjectFlow({
				_id: "flow-1",
				client: "client-1",
				name: "Legacy 85 Flow",
				type: "onboarding",
				target: "personal",
				version: 3,
				liveness: { compareMinScore: 0.85, minScore: 0.65, attemptLimit: 3 },
			} as any);

			expect(pf.onboardingSettings.document.compareMinScore).toBe(0.7);
		});

		it("calibrates humanAuthn, v2 onboarding, and business default liveness thresholds", () => {
			const haFlow = new ProjectFlow({
				_id: "flow-ha",
				client: "client-1",
				name: "HumanAuthn Legacy 85",
				type: "humanAuthn",
				target: "personal",
				version: 3,
				humanAuthn: { compareMinScore: 0.85, mode: "standard", outputFormat: "string" },
			} as any);
			expect(haFlow.humanAuthn?.compareMinScore).toBe(0.7);

			const bizFlow = new ProjectFlow({
				_id: "flow-biz",
				client: "client-1",
				name: "KYB Default Liveness",
				type: "onboarding",
				target: "business",
				version: 3,
				representativesPolicy: { compareMinScore: 0.85 },
			} as any);
			expect(bizFlow.onboardingSettings.liveness.livenessMinScore).toBe(0.65);
			expect(bizFlow.onboardingSettings.document.compareMinScore).toBe(0.7);
		});
	});

	describe("shouldRetakeForMissingDocumentFace", () => {
		it("asks for one retake when the front of the ID has no cropped face", () => {
			expect(shouldRetakeForMissingDocumentFace({ side: "front", hasFace: false, retakesUsed: 0, attemptsLeft: 3 })).toBeTrue();
		});

		it("sends the scan once the retake was used, so a flaky detector never traps the user", () => {
			expect(shouldRetakeForMissingDocumentFace({ side: "front", hasFace: false, retakesUsed: 1, attemptsLeft: 3 })).toBeFalse();
		});

		it("never retakes when the face is present or for the back of the ID", () => {
			expect(shouldRetakeForMissingDocumentFace({ side: "front", hasFace: true, retakesUsed: 0, attemptsLeft: 3 })).toBeFalse();
			expect(shouldRetakeForMissingDocumentFace({ side: "back", hasFace: false, retakesUsed: 0, attemptsLeft: 3 })).toBeFalse();
		});

		it("asks for one retake when the face is too big to be the printed photo", () => {
			expect(shouldRetakeForMissingDocumentFace({ side: "front", hasFace: true, faceTooBig: true, retakesUsed: 0, attemptsLeft: 3 })).toBeTrue();
			expect(shouldRetakeForMissingDocumentFace({ side: "front", hasFace: true, faceTooBig: true, retakesUsed: 1, attemptsLeft: 3 })).toBeFalse();
		});

		it("does not spend the last allowed attempt on a missing crop", () => {
			expect(shouldRetakeForMissingDocumentFace({ side: "front", hasFace: false, retakesUsed: 0, attemptsLeft: 1 })).toBeFalse();
		});
	});
});
