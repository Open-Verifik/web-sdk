import {
	BusinessDocuments,
	BusinessDocumentType,
	BusinessIntegrations,
	BusinessLiveness,
	BusinessProjectFlow,
	BusinessRepresentatives,
	BusinessSettings,
	BusinessSignUpForm,
	BusinessSteps,
	LinkedProjectMeta,
	LoginProjectFlow,
	LoginSettings,
	OnboardingSettings,
	PersonalDocuments,
	PersonalDocumentType,
	PersonalIntegrations,
	PersonalLiveness,
	PersonalProjectFlow,
	PersonalSignUpForm,
	PersonalSteps,
	SmartAccessProjectFlow,
	SmartAccessSecurity,
	SmartEnrollProjectFlow,
} from "../models/smart-enroll-project.model";
import { PromptTemplate } from "../models/prompt-template.model";
import { calibrateArcFaceCompareThreshold, DEFAULT_ARCFACE_COMPARE_MIN_SCORE } from "../../modules/auth/verify/verify-flow";

export type HumanAuthnPublicDataKey = "fullName" | "email" | "phone" | "documentNumber";

export interface HumanAuthnSettings {
	enabled?: boolean;
	compareMinScore?: number;
	livenessAtCreation?: boolean;
	mode?: "standard" | "active_user";
	outputFormat?: "string" | "qrCode";
	publicDataKeys?: HumanAuthnPublicDataKey[];
	tolerance?: string;
}

export class ProjectFlow {
	_id?: string;
	business?: BusinessSettings;
	client: string;
	createdAt?: string;
	documents?: PersonalDocuments | BusinessDocuments;
	enrollmentClient?: "legacy" | "v2" | "v4";
	verifyStyle?: "a" | "b" | "c" | "d" | "e" | "f";
	/** The person came back after skipping KYC: their optional ID and selfie steps are required. */
	kycRequired = false;
	flowOrder?: "contact_first" | "consent_first";
	integrations: PersonalIntegrations | BusinessIntegrations;
	liveness: PersonalLiveness | BusinessLiveness;
	loginSettings?: LoginSettings;
	linkedProjectsMeta?: LinkedProjectMeta[];
	security?: SmartAccessSecurity;
	/** HumanAuthn: what the end user receives (HumanID string or QR) and how it is kept. */
	humanAuthn?: HumanAuthnSettings;
	storage?: { provider?: "ipfs" | "cloud" | "none" };
	project: string | any;
	representatives?: BusinessRepresentatives;
	representativesPolicy?: any;
	rawOnboardingSettings?: any;
	signUpForm: PersonalSignUpForm | BusinessSignUpForm;
	status: "draft" | "active" | "paused";
	steps?: PersonalSteps | BusinessSteps;
	target: "personal" | "business";
	type: "login" | "onboarding" | "humanAuthn" | "oneTimeLink" | "idScan" | "scanPro" | "scanGPT" | "datAPI" | "liveness" | "smartlink";
	updatedAt?: string;
	version: number;

	constructor(data: SmartEnrollProjectFlow | SmartAccessProjectFlow) {
		this._id = data._id;
		this.client = data.client;
		this.createdAt = data.createdAt;
		this.project = data.project;
		this.status = data.status;
		this.target = this._determineTarget(data);
		this.type = data.type;
		this.updatedAt = data.updatedAt;
		this.version = data.version || 3;
		this.enrollmentClient = enrollmentClientFrom(data);
		this.verifyStyle = verifyStyleFrom(data);
		this.flowOrder = flowOrderFrom(data);

		this._migrateFromV3(data as SmartEnrollProjectFlow);
	}

	get documentScanAllowed(): boolean {
		return this._isDocumentVerificationMethodAllowed("scan");
	}

	get documentUploadAllowed(): boolean {
		return this._isDocumentVerificationMethodAllowed("upload");
	}

	get isBusiness(): boolean {
		return this.target === "business";
	}

	get isPersonal(): boolean {
		return this.target === "personal";
	}

	get onboardingSettings(): OnboardingSettings {
		const documents = this.documents as PersonalDocuments;
		const liveness = this.liveness as PersonalLiveness;
		const signUpForm = this.signUpForm as PersonalSignUpForm;
		const steps = this.steps as PersonalSteps;

		if (this.isBusiness) {
			const repPolicy = this.representativesPolicy || (this.rawOnboardingSettings as any)?.legalRepresentatives || {};
			const requireDocumentScan = repPolicy.requireDocumentScan ?? repPolicy.requireDocument ?? true;
			const requireLiveness = repPolicy.requireLiveness ?? true;
			const rawCompareMin =
				repPolicy.compareMinScore ??
				this.representatives?.liveness?.compareMinScore ??
				liveness?.compareMinScore;
			const compareMinScore = calibrateArcFaceCompareThreshold(rawCompareMin, DEFAULT_ARCFACE_COMPARE_MIN_SCORE);
			const rawLivenessMin =
				repPolicy.livenessMinScore ??
				this.representatives?.liveness?.minScore ??
				liveness?.minScore ??
				0.65;
			const livenessMinScore = Number(rawLivenessMin) > 1 ? Number(rawLivenessMin) / 100 : Number(rawLivenessMin) || 0.65;

			return {
				basicInformation: {
					address: false,
					age: false,
					dateOfBirth: false,
					gender: false,
					postalCode: false,
				},
				document: {
					colombianBarcodeValidation: false,
					compareMinScore,
					documentLiveness: false,
					maxAttempts: this.representatives?.documents?.attemptLimit || documents?.attemptLimit || 3,
					scanDocumentAllowed: true,
					uploadDocumentAllowed: true,
					useGovernmentID: true,
					useLicense: true,
					usePassport: true,
					verifyCriminalHistory: Boolean(this.representatives?.documents?.criminalHistoryVerification),
					verifyNames: Boolean(this.representatives?.documents?.informationVerification),
				},
				liveness: {
					livenessMinScore,
					maxAttempts: this.representatives?.liveness?.attemptLimit || liveness?.attemptLimit || 3,
					searchMinScore: this.representatives?.liveness?.searchMinScore || liveness?.searchMinScore || 0.85,
					searchMode: this.representatives?.liveness?.searchMode || liveness?.searchMode || "FAST",
				},
				enrollmentClient: this.enrollmentClient,
				verifyStyle: this.verifyStyle,
				flowOrder: "consent_first",
				signUpForm: {
					additionalFields: [],
					allowAdditionalFields: false,
					countryCode: signUpForm?.countryCode,
					email: false,
					emailGateway: "none",
					fullName: false,
					firstName: false,
					lastName: false,
					phone: false,
					phoneGateway: "none",
					showPrivacyNotice: false,
					showTermsAndConditions: false,
				},
				steps: {
					basicInformation: "skip",
					document: requireDocumentScan ? "mandatory" : "skip",
					form: "skip",
					liveness: requireLiveness ? "mandatory" : "skip",
					signUpForm: "skip",
				},
			};
		}

		return {
			basicInformation: {
				address: false,
				age: false,
				dateOfBirth: false,
				gender: false,
				postalCode: false,
			},
			document: {
				colombianBarcodeValidation: documents?.colombianBarcodeValidation || false,
				documentLiveness: Boolean(documents?.documentLiveness),
				// Mirror backend resolveCompareMinScoreFromProjectFlow:
				// v3 reads liveness.compareMinScore first, then onboardingSettings.document.compareMinScore,
				// calibrating legacy OpenCV thresholds (>0.75..0.95) to native ArcFace (0.65..0.75, default 0.70).
				compareMinScore: calibrateArcFaceCompareThreshold(
					liveness?.compareMinScore ?? (documents as any)?.compareMinScore,
					DEFAULT_ARCFACE_COMPARE_MIN_SCORE,
				),
				maxAttempts: documents?.attemptLimit || 3,
				scanDocumentAllowed: this.documentScanAllowed,
				uploadDocumentAllowed: this.documentUploadAllowed,
				useGovernmentID: this._hasDocumentType("government_id"),
				useLicense: this._hasDocumentType("license"),
				usePassport: this._hasDocumentType("passport"),
				verifyCriminalHistory: documents?.criminalHistoryVerification || false,
				verifyNames: documents?.informationVerification || false,
			},
			liveness: {
				livenessMinScore: liveness?.minScore || 0.65,
				maxAttempts: liveness?.attemptLimit || 3,
				searchMinScore: liveness?.searchMinScore || 0.81,
				searchMode: liveness?.searchMode || "FAST",
			},
			enrollmentClient: this.enrollmentClient,
			verifyStyle: this.verifyStyle,
			flowOrder: this.flowOrder,
			signUpForm: {
				additionalFields:
					signUpForm?.allowAdditionalFields && Array.isArray(signUpForm?.additionalFields)
						? signUpForm.additionalFields
						: [],
				allowAdditionalFields: Boolean(signUpForm?.allowAdditionalFields),
				countryCode: signUpForm?.countryCode,
				email: signUpForm?.email || false,
				emailGateway: signUpForm?.emailGateway || "none",
				fullName: signUpForm?.fullNameStyle === "together",
				firstName: signUpForm?.fullNameStyle === "separate",
				lastName: signUpForm?.fullNameStyle === "separate",
				phone: signUpForm?.phone || false,
				phoneGateway: signUpForm?.phoneGateway || "sms",
				showPrivacyNotice: signUpForm?.showPrivacyNotice || false,
				showTermsAndConditions: signUpForm?.showTermsAndConditions || false,
			},
			steps: {
				basicInformation: "skip",
				document: this._kycStep(steps?.document),
				form: "skip",
				liveness: this._kycStep(steps?.liveness),
				signUpForm: "mandatory",
			},
		};
	}

	private _kycStep(step?: PersonalSteps["document"]): PersonalSteps["document"] {
		if (this.kycRequired && step === "optional") return "mandatory";

		return step || "skip";
	}

	private _determineTarget(data: SmartEnrollProjectFlow | SmartAccessProjectFlow): "personal" | "business" {
		if ("target" in data && data.target) return data.target as "personal" | "business";

		return "personal";
	}

	private _filterPromptTemplates(category: string, country: string = ""): PromptTemplate[] {
		const documents = this.documents as PersonalDocuments;

		return documents.documentTypes.reduce((acc, docType) => {
			if (country && docType.country !== country) return acc;

			return acc.concat(
				docType.configurations
					.filter((config) => config.documentCategory === category && config.active)
					.reduce(
						(acc, config) => acc.concat(config.documentTemplates.map((template) => template.promptTemplate as PromptTemplate)),
						[] as PromptTemplate[],
					),
			);
		}, [] as PromptTemplate[]);
	}

	private _hasDocumentType(category: string, country: string = ""): boolean {
		const documents = this.documents as PersonalDocuments;

		if (!documents?.documentTypes) return false;

		return documents.documentTypes.some(
			(docType) =>
				(!country || docType.country === country) &&
				docType.configurations.some((config) => config.documentCategory === category && config.active),
		);
	}

	private _isDocumentVerificationMethodAllowed(method: "scan" | "upload"): boolean {
		const documents = this.documents as PersonalDocuments;
		const methods = documents?.verificationMethods;

		if (!methods?.length) return true;

		return methods.includes(method);
	}

	private _migrateFromV3(data: SmartEnrollProjectFlow | SmartAccessProjectFlow): void {
		this.business = (data as BusinessProjectFlow).business;
		this.documents = (data as PersonalProjectFlow).documents || (data as BusinessProjectFlow).representatives?.documents;
		this.integrations = data.integrations;
		this.liveness = data.liveness || (data as BusinessProjectFlow).representatives?.liveness;
		this.representatives = (data as BusinessProjectFlow).representatives;
		this.representativesPolicy = (data as any).representativesPolicy;
		this.rawOnboardingSettings = (data as any).onboardingSettings;
		this.signUpForm = data.signUpForm;
		this.steps = (data as PersonalProjectFlow | BusinessProjectFlow).steps;
		this.loginSettings = (data as LoginProjectFlow).loginSettings;
		this.linkedProjectsMeta = (data as LoginProjectFlow).linkedProjectsMeta || [];
		this.security = (data as LoginProjectFlow).security;

		const isLegacyHumanAuthn = data.type === ("humanAuthn" as typeof data.type);
		const isUnifiedHumanAuthn = data.type === "onboarding" && Boolean((data as any).humanAuthn?.enabled);
		if (isLegacyHumanAuthn || isUnifiedHumanAuthn) {
			this._applyHumanAuthn(data as any, isLegacyHumanAuthn);
		}
	}

	/**
	 * Applies HumanID settings for both legacy `type: "humanAuthn"` and unified SmartEnroll
	 * `type: "onboarding"` flows with `humanAuthn.enabled = true`. Legacy flows keep fixed
	 * mandatory liveness defaults; unified flows preserve their configured liveness thresholds.
	 */
	private _applyHumanAuthn(
		data: { humanAuthn?: HumanAuthnSettings; storage?: { provider?: "ipfs" | "cloud" | "none" } },
		isLegacy = true,
	): void {
		const humanAuthn = data.humanAuthn || {};
		const defaultPublicKeys: HumanAuthnPublicDataKey[] = ["fullName", "email", "phone", "documentNumber"];

		this.humanAuthn = {
			enabled: true,
			compareMinScore:
				humanAuthn.compareMinScore != null
					? calibrateArcFaceCompareThreshold(humanAuthn.compareMinScore, DEFAULT_ARCFACE_COMPARE_MIN_SCORE)
					: DEFAULT_ARCFACE_COMPARE_MIN_SCORE,
			livenessAtCreation: humanAuthn.livenessAtCreation !== false,
			mode: humanAuthn.mode === "active_user" ? "active_user" : "standard",
			outputFormat: humanAuthn.outputFormat === "qrCode" ? "qrCode" : "string",
			publicDataKeys: Array.isArray(humanAuthn.publicDataKeys) ? humanAuthn.publicDataKeys : defaultPublicKeys,
			tolerance: humanAuthn.tolerance,
		};
		this.storage = { provider: data.storage?.provider || "ipfs" };
		if (isLegacy) {
			this.steps = { ...(this.steps as PersonalSteps), liveness: "mandatory" } as PersonalSteps;
			this.liveness = { ...(this.liveness || {}), attemptLimit: 3, minScore: 0.65 } as PersonalLiveness;
		} else {
			const currentSteps = (this.steps as PersonalSteps) || ({} as PersonalSteps);
			this.steps = {
				...currentSteps,
				liveness: currentSteps.liveness && currentSteps.liveness !== "skip" ? currentSteps.liveness : "mandatory",
			} as PersonalSteps;
			this.liveness = {
				attemptLimit: 3,
				minScore: 0.65,
				...(this.liveness || {}),
			} as PersonalLiveness;
		}
	}

	allowedCountries(): string[] {
		return this.documents?.documentTypes.map((docType: PersonalDocumentType | BusinessDocumentType) => docType.country) || [];
	}

	documentCategories(country: string = ""): string[] {
		const documents = this.documents as PersonalDocuments;

		return documents.documentTypes.reduce((acc, docType) => {
			const categoriesWithTemplates = docType.configurations
				.filter((config) => config.active && config.documentTemplates.length > 0)
				.map((config) => config.documentCategory);

			if (docType.country === country) return acc.concat(categoriesWithTemplates);

			return acc;
		}, [] as string[]);
	}

	documentGovernmentIDAllowed(country: string = ""): boolean {
		return this._hasDocumentType("government_id", country);
	}

	documentPassportAllowed(country: string = ""): boolean {
		return this._hasDocumentType("passport", country);
	}

	documentLicenseAllowed(country: string = ""): boolean {
		return this._hasDocumentType("license", country);
	}

	promptTemplates(country: string = "", category: string = ""): PromptTemplate[] {
		return this._filterPromptTemplates(category, country);
	}

	toJSON(): SmartEnrollProjectFlow {
		const base = {
			_id: this._id,
			client: this.client,
			createdAt: this.createdAt,
			integrations: this.integrations,
			liveness: this.liveness,
			project: this.project,
			signUpForm: this.signUpForm,
			status: this.status,
			target: this.target,
			type: this.type,
			updatedAt: this.updatedAt,
			version: this.version,
		};

		if (this.type === "login") {
			return {
				...base,
				loginSettings: this.loginSettings,
				security: this.security,
				linkedProjectsMeta: this.linkedProjectsMeta,
			} as any;
		}

		if (this.isPersonal) {
			return {
				...base,
				documents: this.documents as PersonalDocuments,
				steps: this.steps as PersonalSteps,
			} as PersonalProjectFlow;
		} else {
			return {
				...base,
				business: this.business,
				representatives: this.representatives,
				documents: this.documents as BusinessDocuments,
				steps: this.steps as BusinessSteps,
			} as BusinessProjectFlow;
		}
	}
}

export const enrollmentClientFrom = (data: unknown): "legacy" | "v2" | "v4" | undefined => {
	const nested = (data as { onboardingSettings?: { enrollmentClient?: string } })?.onboardingSettings?.enrollmentClient;
	// A v4 project keeps the /verify style it had before, so v4 is read first.
	if (nested === "v4") return "v4";
	if (nested === "v2") return "v2";

	const root = (data as { enrollmentClient?: string })?.enrollmentClient;
	if (root === "v2") return "v2";

	if ((data as { type?: string })?.type === "humanAuthn") return "v2";

	if (verifyStyleFrom(data)) return "v2";

	if (nested === "legacy" || root === "legacy") return "legacy";

	return undefined;
};

export const VERIFY_STYLE_IDS = ["a", "b", "c", "d", "e", "f"] as const;

export const verifyStyleFrom = (data: unknown): (typeof VERIFY_STYLE_IDS)[number] | undefined => {
	const nested = String(
		(data as { onboardingSettings?: { verifyStyle?: unknown } })?.onboardingSettings?.verifyStyle ?? ""
	)
		.trim()
		.toLowerCase();
	if ((VERIFY_STYLE_IDS as readonly string[]).includes(nested)) {
		return nested as (typeof VERIFY_STYLE_IDS)[number];
	}

	const legacyStyle = String(
		(data as { onboardingSettings?: { style?: unknown } })?.onboardingSettings?.style ?? ""
	)
		.trim()
		.toLowerCase()
		.replace(/^style_/, "");
	if ((VERIFY_STYLE_IDS as readonly string[]).includes(legacyStyle)) {
		return legacyStyle as (typeof VERIFY_STYLE_IDS)[number];
	}

	const root = String((data as { verifyStyle?: unknown })?.verifyStyle ?? "")
		.trim()
		.toLowerCase();
	if ((VERIFY_STYLE_IDS as readonly string[]).includes(root)) {
		return root as (typeof VERIFY_STYLE_IDS)[number];
	}

	return undefined;
};


export type FlowOrder = "contact_first" | "consent_first";

/** A = contact first (V1 order), B = consent first (Stripe Identity order). */
export const flowOrderFrom = (data: unknown): FlowOrder | undefined => {
	const value = (data as { onboardingSettings?: { flowOrder?: string } })?.onboardingSettings?.flowOrder ?? (data as { flowOrder?: string })?.flowOrder;

	return value === "contact_first" || value === "consent_first" ? value : undefined;
};

/** `?order=a` or `?order=b` lets testers compare both orders without touching the saved project. */
export const flowOrderFromQuery = (value: string | null | undefined): FlowOrder | undefined => {
	const key = String(value || "").trim().toLowerCase();

	if (key === "a" || key === "contact_first") return "contact_first";
	if (key === "b" || key === "consent_first") return "consent_first";

	return undefined;
};
