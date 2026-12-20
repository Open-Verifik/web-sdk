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
	LivenessSettings,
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
	ProjectDocumentTemplate,
	SignUpFormSettings,
	SmartAccessProjectFlow,
	SmartAccessSecurity,
	SmartEnrollProjectFlow,
} from "../models/smart-enroll-project.model";
import { LegacyProjectFlow } from "../models/legacy-project.model";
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
	enrollmentClient?: "legacy" | "v2";
	verifyStyle?: "a" | "b" | "c" | "d" | "e" | "f";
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

	constructor(data: SmartEnrollProjectFlow | LegacyProjectFlow) {
		this._id = data._id;
		this.client = data.client;
		this.createdAt = data.createdAt;
		this.project = data.project;
		this.status = data.status;
		this.target = this._determineTarget(data);
		this.type = data.type;
		this.updatedAt = data.updatedAt;
		this.version = data.version || 2; // Default to V2 - V3 will have the version set
		this.enrollmentClient = enrollmentClientFrom(data);
		this.verifyStyle = verifyStyleFrom(data);
		this.flowOrder = flowOrderFrom(data);

		if (!this.version || this.version < 3) {
			this._migrateFromV2(data as LegacyProjectFlow);
		} else {
			this._migrateFromV3(data as SmartEnrollProjectFlow);
		}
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
				document: steps?.document || "skip",
				form: "skip",
				liveness: steps?.liveness || "skip",
				signUpForm: "mandatory",
			},
		};
	}

	private _determineTarget(data: SmartEnrollProjectFlow | LegacyProjectFlow): "personal" | "business" {
		if ("target" in data && data.target) return data.target as "personal" | "business";

		return "personal";
	}

	private _filterPromptTemplates(category: string, country: string = ""): PromptTemplate[] {
		const documents = this.documents as PersonalDocuments;

		return documents.documentTypes.reduce((acc, docType) => {
			if (this.version !== 3 && country) return acc;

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

	private _getVerificationMethods(v2Document: any): string[] {
		const methods: string[] = [];

		if (v2Document.scanDocumentAllowed !== false && (v2Document.scanDocumentAllowed || v2Document.uploadDocumentAllowed === undefined)) {
			methods.push("scan");
		}

		if (v2Document.uploadDocumentAllowed !== false && (v2Document.uploadDocumentAllowed || v2Document.scanDocumentAllowed === undefined)) {
			methods.push("upload");
		}

		return methods.length > 0 ? methods : ["scan", "upload"];
	}

	private _hasDocumentType(category: string, country: string = ""): boolean {
		const documents = this.documents as PersonalDocuments;

		if (!documents?.documentTypes) return false;

		return documents.documentTypes.some(
			(docType) =>
				(this.version === 3 && country ? docType.country === country : true) &&
				docType.configurations.some((config) => config.documentCategory === category && config.active),
		);
	}

	private _isDocumentVerificationMethodAllowed(method: "scan" | "upload"): boolean {
		const documents = this.documents as PersonalDocuments;
		const methods = documents?.verificationMethods;

		if (!methods?.length) return true;

		return methods.includes(method);
	}

	private _migrateFromV2(data: LegacyProjectFlow): void {
		const onboardingSettings = data.onboardingSettings || ({} as OnboardingSettings);

		this.signUpForm = this._migrateSignUpForm(onboardingSettings.signUpForm || ({} as SignUpFormSettings));
		this.liveness = this._migrateLivenessSettings(onboardingSettings.liveness || ({} as LivenessSettings));
		this.integrations = this._migrateIntegrations(data);
		this.documents = this._migrateDocuments(onboardingSettings.document || {});
		this.steps = this._migrateSteps(onboardingSettings.steps || {});
		this.loginSettings = this._migrateLoginSettings(data.loginSettings || {});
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

	private _migrateIntegrations(data: LegacyProjectFlow): PersonalIntegrations | BusinessIntegrations {
		const security = data.security || {};

		return {
			apiTestType: security.apiTestType || "email",
			apiTestValue: security.apiTestValue || "",
			apiUrl: security.apiUrl || "",
			redirectUrl: data.redirectUrl || "",
			source: security.source || "NONE",
			strategy: security.strategy === "whitelist" ? "blacklist" : security.strategy || "none",
			webhook: data.webhookUrl || undefined,
		};
	}

	private _migrateSignUpForm(v2SignUpForm: any): PersonalSignUpForm | BusinessSignUpForm {
		return {
			additionalFields: v2SignUpForm.extraFields || [],
			allowAdditionalFields: false,
			countryCode: undefined,
			email: v2SignUpForm.email || false,
			emailGateway: v2SignUpForm.emailGateway || "none",
			fullName: v2SignUpForm.fullName || false,
			fullNameStyle: v2SignUpForm.firstName && v2SignUpForm.lastName ? "separate" : "together",
			phone: v2SignUpForm.phone || false,
			phoneGateway: v2SignUpForm.phoneGateway || "sms",
			showPrivacyNotice: v2SignUpForm.showPrivacyNotice || false,
			showTermsAndConditions: v2SignUpForm.showTermsAndConditions || false,
		};
	}

	private _migrateLivenessSettings(v2Liveness: any): PersonalLiveness | BusinessLiveness {
		return {
			attemptLimit: v2Liveness.maxAttempts || 3,
			compareMinScore:
				v2Liveness.compareMinScore != null
					? calibrateArcFaceCompareThreshold(v2Liveness.compareMinScore, DEFAULT_ARCFACE_COMPARE_MIN_SCORE)
					: v2Liveness.compareMinScore,
			minScore: v2Liveness.livenessMinScore || 0.65,
			searchMinScore: v2Liveness.searchMinScore || 0.8,
			searchMode: v2Liveness.searchMode || "FAST",
		};
	}

	private _migrateLoginSettings(v2Login: any): LoginSettings {
		return {
			email: v2Login.email || false,
			emailGateway: v2Login.emailGateway || "none",
			faceLiveness: v2Login.faceLiveness || false,
			livenessMinScore: v2Login.livenessMinScore || 0.65,
			phone: v2Login.phone || false,
			phoneGateway: v2Login.phoneGateway || "sms",
			searchMinScore: v2Login.searchMinScore || 0.8,
			searchMode: v2Login.searchMode || "FAST",
			showFaceLivenessRecommendation: v2Login.showFaceLivenessRecommendation || false,
			steps: v2Login.steps || [],
			allowPasskeys: v2Login.allowPasskeys || false,
			magicLink: v2Login.magicLink || false,
			magicLinkTtlSeconds: v2Login.magicLinkTtlSeconds,
			magicLinkSameBrowser: v2Login.magicLinkSameBrowser,
			mfaPolicy: v2Login.mfaPolicy || "off",
			mfaIssuer: v2Login.mfaIssuer || "",
		};
	}

	private _migrateDocuments(v2Document: any): PersonalDocuments | BusinessDocuments {
		return {
			attemptLimit: v2Document.maxAttempts || 3,
			compareMinScore:
				v2Document.compareMinScore != null
					? calibrateArcFaceCompareThreshold(v2Document.compareMinScore, DEFAULT_ARCFACE_COMPARE_MIN_SCORE)
					: v2Document.compareMinScore,
			criminalHistoryVerification: v2Document.verifyCriminalHistory || false,
			documentTypes: this._migrateDocumentTypes(v2Document),
			informationVerification: v2Document.verifyNames || false,
			screening: false,
			verificationMethods: this._getVerificationMethods(v2Document),
		} as PersonalDocuments | BusinessDocuments;
	}

	private _migrateDocumentTypes(v2Document: any): PersonalDocumentType[] | BusinessDocumentType[] {
		const documentTypes: PersonalDocumentType[] = [];

		if (v2Document.usePassport) {
			documentTypes.push({
				configurations: [
					{
						active: true,
						documentCategory: "passport",
						documentTemplates: [{ promptTemplate: "" } as ProjectDocumentTemplate],
					},
				],
				country: "",
			});
		}

		if (v2Document.useLicense) {
			documentTypes.push({
				configurations: [
					{
						active: true,
						documentCategory: "license",
						documentTemplates: [{ promptTemplate: "" } as ProjectDocumentTemplate],
					},
				],
				country: "",
			});
		}

		if (v2Document.useGovernmentID) {
			documentTypes.push({
				configurations: [
					{
						active: true,
						documentCategory: "government_id",
						documentTemplates: [{ promptTemplate: "" } as ProjectDocumentTemplate],
					},
				],
				country: "",
			});
		}

		return documentTypes;
	}

	private _migrateSteps(v2Steps: any): PersonalSteps | BusinessSteps {
		if (this.target === "business") {
			return {
				businessVerification: false,
				legalRepresentative: "skip",
				liveness: v2Steps.liveness || "skip",
			};
		}

		return {
			document: v2Steps.document || "skip",
			liveness: v2Steps.liveness || "skip",
		};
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

export const enrollmentClientFrom = (data: unknown): "legacy" | "v2" | undefined => {
	const nested = (data as { onboardingSettings?: { enrollmentClient?: string } })?.onboardingSettings?.enrollmentClient;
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
