export type EnrollmentClient = "legacy" | "v2" | "v4";
export type StepFlag = "skip" | "optional" | "mandatory";
export type DocumentCategory = "government_id" | "passport" | "license";

export type VerifyScreen =
	| "loading"
	| "upgrade"
	| "countryBlocked"
	| "signup"
	| "name"
	| "email"
	| "phone"
	| "agreements"
	| "emailCode"
	| "phoneCode"
	| "kycPrompt"
	| "consent"
	| "decline"
	| "handoff"
	| "ready"
	| "front"
	| "reviewFront"
	| "flip"
	| "back"
	| "reviewBack"
	| "ocrReview"
	| "selfieIntro"
	| "selfie"
	| "retry"
	| "submitted"
	| "humanId"
	| "error";

export type ContactScreen = "signup";

export type HumanIdOutputFormat = "string" | "qrCode";
export type HumanIdStorage = "ipfs" | "cloud" | "none";

/** HumanAuthn differentiators: the journey ends on a HumanID instead of a verification summary. */
export interface HumanAuthnSettings {
	outputFormat: HumanIdOutputFormat;
	publicDataKeys: string[];
	storage: HumanIdStorage;
}

export interface VerifySettings {
	additionalFields?: string[];
	humanAuthn?: HumanAuthnSettings;
	colombianBarcodeValidation?: boolean;
	documentLiveness?: boolean;
	countryCode?: string;
	email: boolean;
	emailGateway: string;
	firstName: boolean;
	fullName: boolean;
	lastName: boolean;
	phone: boolean;
	phoneGateway: string;
	showPrivacy: boolean;
	showTerms: boolean;
	document: StepFlag;
	liveness: StepFlag;
	/** How the selfie is taken: a guided head turn (3D, the default) or the oval selfie (2D). */
	selfieCapture?: "3d" | "2d";
	useGovernmentId: boolean;
	useLicense: boolean;
	usePassport: boolean;
	scanAllowed: boolean;
	uploadAllowed: boolean;
	documentMaxAttempts: number;
	livenessMaxAttempts: number;
	compareMinScore: number;
	livenessMinScore: number;
}

export interface ResumeInput {
	currentStep?: string;
	documentFailed: boolean;
	documentMismatch?: boolean;
	documentStep: StepFlag;
	emailNeeded: boolean;
	handoff?: boolean;
	hasBack: boolean;
	hasBiometric: boolean;
	hasDocument: boolean;
	livenessStep: StepFlag;
	needsBack: boolean;
	phoneNeeded: boolean;
	requireKyc?: boolean;
	status?: string;
}

export type VerifyHandoffPhase = "qr" | "document" | "liveness" | "completed";

export interface HandoffPhaseInput {
	currentStep?: string;
	hasBiometric?: boolean;
	hasDocument?: boolean;
	status?: string;
}

export interface CompletionInput {
	compareMinScore: number;
	comparePassed?: boolean | null;
	compareScore?: number;
	documentSkipped: boolean;
	hasCompare: boolean;
	livenessMinScore: number;
	livenessScore?: number;
	livenessSkipped: boolean;
	livenessStatus?: string;
}

const TERMINAL = new Set(["COMPLETED", "FAILED", "COMPLETED_WITHOUT_KYC", "NEEDS_MANUAL_VERIFICATION", "EXPIRED"]);
const IN_PROGRESS_STEPS = new Set(["signUpForm", "instructions", "document", "liveness"]);

export const DEFAULT_ARCFACE_COMPARE_MIN_SCORE = 0.7;

/**
 * Calibrate legacy OpenCV thresholds (> 0.75..0.95) into native ArcFace cosine thresholds (0.65..0.75).
 * Matches `verifik-backend/Repositories/OpenCV/helpers/compare-threshold.helper.js`.
 */
export const calibrateArcFaceCompareThreshold = (
	value: unknown,
	fallback = DEFAULT_ARCFACE_COMPARE_MIN_SCORE,
): number => {
	if (value === undefined || value === null || value === "") return fallback;
	const num = Number(value);
	if (!Number.isFinite(num) || num <= 0) return fallback;
	const numeric = num > 1 && num <= 100 ? num / 100 : num;
	if (numeric <= 0.75) {
		return Math.max(0.6, Math.min(0.75, numeric));
	}
	if (numeric <= 0.85) {
		const mapped = 0.65 + ((Math.max(0.8, numeric) - 0.8) / 0.05) * 0.05;
		return Math.max(0.65, Math.min(0.7, Number(mapped.toFixed(4))));
	}
	if (numeric <= 0.95) {
		const mapped = 0.7 + ((numeric - 0.85) / 0.1) * 0.05;
		return Math.max(0.7, Math.min(0.75, Number(mapped.toFixed(4))));
	}
	return Math.min(0.95, numeric);
};

/** Document or liveness capture stored on the registration (documentValidation / biometricValidation). */
const hasKycEvidence = (evidence?: Pick<ResumeInput, "hasBiometric" | "hasDocument">): boolean =>
	Boolean(evidence?.hasDocument || evidence?.hasBiometric);

export const enrollmentClientFrom = (value: unknown): EnrollmentClient => (value === "v2" || value === "v4" ? value : "legacy");

/** V1 and the setup preview collect name, email, phone and terms on a single sign-up screen, so v2 does the same. */
export const contactScreens = (settings: VerifySettings): ContactScreen[] =>
	settings.fullName ||
	settings.firstName ||
	settings.lastName ||
	settings.email ||
	settings.phone ||
	settings.showTerms ||
	settings.showPrivacy ||
	Boolean(settings.additionalFields?.length)
		? ["signup"]
		: [];

export const hasContactBlock = (settings: VerifySettings): boolean => contactScreens(settings).length > 0;

export const needsEmailCode = (settings: VerifySettings, validated: boolean): boolean =>
	Boolean(settings.email && settings.emailGateway && settings.emailGateway !== "none" && !validated);

export const needsPhoneCode = (settings: VerifySettings, validated: boolean): boolean =>
	Boolean(settings.phone && settings.phoneGateway && settings.phoneGateway !== "none" && !validated);

export const cameraStepsAhead = (settings: VerifySettings): boolean => settings.document !== "skip" || settings.liveness !== "skip";

export const isContactOnlyFlow = (settings?: Pick<VerifySettings, "document" | "liveness"> | null): boolean =>
	Boolean(settings && settings.document === "skip" && settings.liveness === "skip");

export const canSkipIdentity = (settings?: Pick<VerifySettings, "document" | "liveness"> | null): boolean =>
	Boolean(
		settings &&
			settings.document !== "mandatory" &&
			settings.liveness !== "mandatory" &&
			(settings.document === "optional" || settings.liveness === "optional")
	);

export const documentNeedsBack = (category: string, requiresBackSide?: boolean): boolean => {
	if (typeof requiresBackSide === "boolean") return requiresBackSide;

	return category === "government_id" || category === "license" || category === "id" || category === "driving_license";
};

export const attemptsRemaining = (maxAttempts: number, failedCount: number): number => Math.max(0, (maxAttempts || 3) - (failedCount || 0));

/**
 * The face compare needs the portrait printed on the front of the ID. The API refuses the compare (404
 * face_or_faceDocument_not_found) when the front scan arrives without it, and the registration ends in manual review
 * or FAILED. When the crop could not be produced, ask for one retake before sending the scan without it.
 */
export const MAX_DOCUMENT_FACE_RETAKES = 1;

export const shouldRetakeForMissingDocumentFace = (input: {
	side: "front" | "back";
	hasFace: boolean;
	/** The face found is too big to be the printed photo, so it is probably not the one on the ID. */
	faceTooBig?: boolean;
	retakesUsed: number;
	attemptsLeft: number;
}): boolean => {
	if (input.side !== "front" || (input.hasFace && !input.faceTooBig)) return false;

	// Never turn a missing crop into a failed verification: the last allowed attempt is always sent.
	if (input.attemptsLeft <= 1) return false;

	return input.retakesUsed < MAX_DOCUMENT_FACE_RETAKES;
};

export const isTerminalStatus = (
	status?: string,
	currentStep?: string,
	evidence?: Pick<ResumeInput, "hasBiometric" | "hasDocument">,
): boolean => {
	if (currentStep === "skipKYC") return true;

	// resumeKYC can report "end" for optional document and liveness steps that were never
	// captured. That step is finished only when the registration holds KYC evidence.
	if (currentStep === "end" && hasKycEvidence(evidence)) return true;

	if (status === "NEEDS_MANUAL_VERIFICATION" && currentStep && IN_PROGRESS_STEPS.has(currentStep)) {
		return false;
	}

	return TERMINAL.has(status || "");
};

/**
 * Resumed KYC (`requireKyc`) reopens an in-progress signup on the document step.
 * An earlier liveness pass is not enough to finish that step.
 */
const resumeNeedsDocument = (input: ResumeInput): boolean =>
	Boolean(input.requireKyc) &&
	input.documentStep !== "skip" &&
	(input.currentStep === "document" || !input.hasDocument || Boolean(input.documentFailed));

export const resumeScreen = (input: ResumeInput): VerifyScreen => {
	const evidence = { hasBiometric: input.hasBiometric, hasDocument: input.hasDocument };
	const documentStillRequired = resumeNeedsDocument(input);
	// currentStep "end" plus a stored biometric is terminal. Drop that evidence while the
	// resumed registration still owes a document, so liveness alone cannot skip it.
	const evidenceForTerminal = documentStillRequired ? { hasBiometric: false, hasDocument: false } : evidence;

	if (isTerminalStatus(input.status, input.currentStep, evidenceForTerminal) || (input.hasBiometric && !documentStillRequired)) {
		return "submitted";
	}
	if (input.emailNeeded) return "emailCode";
	if (input.phoneNeeded) return "phoneCode";
	if (input.documentStep === "skip" && input.livenessStep === "skip") return "submitted";
	if (input.documentFailed) return "retry";
	if (input.hasDocument && input.documentMismatch) return "ocrReview";
	if (input.hasDocument && input.needsBack && !input.hasBack) return "flip";

	if (
		!input.requireKyc &&
		!input.handoff &&
		!input.hasDocument &&
		!input.hasBiometric &&
		canSkipIdentity({ document: input.documentStep, liveness: input.livenessStep })
	) {
		return "kycPrompt";
	}

	const startedCapture =
		input.currentStep === "instructions" ||
		input.currentStep === "document" ||
		input.currentStep === "liveness" ||
		Boolean(input.handoff) ||
		input.hasDocument;

	if (startedCapture && input.documentStep !== "skip" && !input.hasDocument) return "ready";
	if (input.hasDocument && input.currentStep === "document") return "ocrReview";
	if (input.hasDocument && input.livenessStep !== "skip") return "selfieIntro";
	if (startedCapture && input.documentStep === "skip" && input.livenessStep !== "skip") return "selfieIntro";
	if (input.hasDocument && input.livenessStep === "skip") return "submitted";

	return "consent";
};

const FINISHED_REGISTRATION_STATUSES = new Set(["COMPLETED", "FAILED", "COMPLETED_WITHOUT_KYC", "EXPIRED"]);

export interface BridgeRedirectHoldInput {
	currentStep?: string;
	documentFailed?: boolean;
	documentStep?: StepFlag;
	hasDocument: boolean;
	requireKyc?: boolean;
	status?: string;
	/** JWT accessType `app_registration_initiated` — not yet exchangeable at project-login. */
	unfinishedRegistrationToken: boolean;
}

/**
 * True while a resumed KYC still owes a document. The in-progress registration JWT must
 * not be sent to the smart-agent bridge: project-login answers 404 AppRegistration_not_found.
 */
export const documentStepStillPending = (input: Omit<BridgeRedirectHoldInput, "unfinishedRegistrationToken">): boolean => {
	if (!input.requireKyc) return false;
	if (!input.documentStep || input.documentStep === "skip") return false;
	if (FINISHED_REGISTRATION_STATUSES.has(input.status || "")) return false;
	if (input.status === "NEEDS_MANUAL_VERIFICATION" && input.currentStep !== "document") return false;
	if (input.documentFailed) return true;
	if (input.currentStep === "document") return true;

	return !input.hasDocument;
};

export const shouldHoldOnboardingBridgeRedirect = (input: BridgeRedirectHoldInput): boolean =>
	input.unfinishedRegistrationToken && documentStepStillPending(input);

export const resolveHandoffPhase = (input: HandoffPhaseInput): VerifyHandoffPhase => {
	if (
		isTerminalStatus(input.status, input.currentStep, {
			hasBiometric: Boolean(input.hasBiometric),
			hasDocument: Boolean(input.hasDocument),
		}) ||
		input.hasBiometric
	) {
		return "completed";
	}
	if (input.currentStep === "liveness" || input.hasDocument) {
		return "liveness";
	}
	if (input.currentStep === "document") {
		return "document";
	}

	return "qr";
};

export const completionStatus = (input: CompletionInput): "COMPLETED" | "FAILED" | "COMPLETED_WITHOUT_KYC" => {
	if (input.documentSkipped && input.livenessSkipped) return "COMPLETED_WITHOUT_KYC";

	if (input.hasCompare) {
		if (input.comparePassed === false) return "FAILED";
		if (input.comparePassed == null && (input.compareScore || 0) < input.compareMinScore) return "FAILED";
	}

	if (!input.livenessSkipped) {
		if (input.livenessStatus === "failed") return "FAILED";
		if (input.livenessStatus !== "validated" && (input.livenessScore || 0) < input.livenessMinScore) return "FAILED";
	}

	return "COMPLETED";
};

export const progressSegments = (
	hasContact: boolean,
	hasDocument = true,
	hasLiveness = true,
): Array<"contact" | "verify" | "consent" | "document" | "selfie" | "done"> => {
	if (!hasDocument && !hasLiveness) {
		return hasContact ? ["contact", "verify", "done"] : ["done"];
	}

	const segments: Array<"contact" | "verify" | "consent" | "document" | "selfie" | "done"> = [];

	if (hasContact) segments.push("contact");

	segments.push("consent");
	if (hasDocument) segments.push("document");
	if (hasLiveness) segments.push("selfie");
	segments.push("done");

	return segments;
};

const CONTACT_SCREENS = new Set<VerifyScreen>(["signup", "name", "email", "phone", "agreements", "emailCode", "phoneCode"]);
const OTP_SCREENS = new Set<VerifyScreen>(["emailCode", "phoneCode"]);
const CONSENT_SCREENS = new Set<VerifyScreen>(["kycPrompt", "consent", "decline"]);
const DOCUMENT_SCREENS = new Set<VerifyScreen>(["handoff", "ready", "front", "reviewFront", "flip", "back", "reviewBack", "ocrReview"]);
const SELFIE_SCREENS = new Set<VerifyScreen>(["selfieIntro", "selfie", "retry"]);

export const progressIndex = (screen: VerifyScreen, hasContact: boolean, hasDocument = true, hasLiveness = true): number => {
	const segments = progressSegments(hasContact, hasDocument, hasLiveness);

	if (screen === "submitted" || screen === "humanId") return segments.length - 1;
	if (OTP_SCREENS.has(screen) && segments.includes("verify")) return segments.indexOf("verify");
	if (CONTACT_SCREENS.has(screen)) return Math.max(0, segments.indexOf("contact"));
	if (CONSENT_SCREENS.has(screen)) return segments.indexOf("consent");
	if (DOCUMENT_SCREENS.has(screen)) {
		const docIdx = segments.indexOf("document");
		return docIdx >= 0 ? docIdx : Math.max(0, segments.indexOf("selfie"));
	}
	if (SELFIE_SCREENS.has(screen)) return segments.indexOf("selfie");

	return 0;
};

/** What the enrollee receives at the end of a HumanAuthn journey (shown once, never stored by Verifik). */
export interface HumanIdResult {
	/** Encrypted HumanID string, or the QR image (data URL) when the project outputs a QR. */
	value: string;
	outputFormat: HumanIdOutputFormat;
	storage: HumanIdStorage;
	/** IPFS CID or URL when the project pins the HumanID. */
	ipfsReference: string;
}

/** Screen that closes the journey: the HumanID for HumanAuthn projects, the summary otherwise. */
export const finalScreen = (settings?: Pick<VerifySettings, "humanAuthn"> | null): "submitted" | "humanId" =>
	settings?.humanAuthn ? "humanId" : "submitted";

export const nextAfterCapture = (settings: VerifySettings, skippedDocument: boolean): VerifyScreen => {
	if (settings.liveness !== "skip" && !skippedDocument) return "selfieIntro";
	if (settings.liveness !== "skip") return "selfieIntro";

	return finalScreen(settings);
};
