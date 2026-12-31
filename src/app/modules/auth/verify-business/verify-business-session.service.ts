import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable, OnDestroy, Optional } from "@angular/core";
import { Router } from "@angular/router";
import { TranslocoService } from "@ngneat/transloco";
import { Observable, Subject, catchError, map, of, takeUntil, timeout } from "rxjs";

import { redirectForCurrentHost } from "app/core/auth/panel-url";
import { ProjectFlow } from "app/core/classes/project-flow.class";
import { Project } from "app/core/classes/project.class";
import { PasswordlessService } from "app/modules/auth/passwordless.service";
import { environment } from "environments/environment";
import {
	BusinessFlowPolicy,
	BusinessScreen,
	BusinessStep,
	CompanyLookup,
	CompanyProfile,
	CompanyRepresentative,
	CorporateDocument,
	CorporateDocumentCategory,
	DocumentSlotFromApi,
	MissingDocumentNote,
	RequestedDocument,
} from "./verify-business.types";
import {
	calculateCheckDigit,
	canProceedFromCompany,
	canProceedFromDocuments,
	canProceedFromRepresentatives,
	canSubmitReview,
	documentSlotFromApi,
	resolveResumeStep,
} from "./verify-business-flow";
import { VerifyStyleId } from "../verify/verify-style";
import { VerifikEmbedBridgeService } from "app/core/embed/verifik-embed-bridge.service";
import { SmartLinkRuntimeService } from "../smart-link/smart-link-runtime.service";
import { isAllowedExternalRedirectUrl } from "app/core/auth/external-redirect.util";

export const DEFAULT_BUSINESS_FLOW_POLICY: BusinessFlowPolicy = {
	collectOwnershipPercentage: true,
	collectUboDeclaration: true,
	allowSelfAsRepresentative: true,
	requireRepresentativeKyc: true,
	minVerifiedRepresentatives: 1,
	collectUseCase: false,
	allowPartialSubmissionWithNotes: false,
	enableProgressiveTiers: false,
	tier1RequiresRepresentativeKyc: true,
	tier2RequiresAllMandatoryDocs: true,
};

const DEFAULT_COMPANY_PROFILE: CompanyProfile = {
	legalName: "",
	commercialName: "",
	taxId: "",
	checkDigit: "",
	country: "CO",
	entityType: "SAS",
	address: {
		street: "",
		city: "",
		state: "",
		postalCode: "",
		country: "CO",
	},
	email: "",
	phone: "",
	industry: "",
	website: "",
	intendedUseCase: "",
	expectedMonthlyVolume: "",
	privacyPolicyUrl: "",
};

const CONFIG_WAIT_MS = 10_000;
/** The server answers within 45 seconds, with the registry or without it. */
const LOOKUP_WAIT_MS = 60_000;

/** Forgets the file this browser was filling in for a project. */
export const forgetBusinessToken = (projectId: string): void => {
	const key = `verifik_business_token_${projectId}`;

	for (const storage of ["localStorage", "sessionStorage"] as const) {
		try {
			window[storage].removeItem(key);
		} catch {
			// Without storage there is nothing to forget.
		}
	}
};

@Injectable()
export class VerifyBusinessSessionService implements OnDestroy {
	apiUrl: string = environment.apiUrl;
	busy = false;
	compact = false;
	error: string | null = null;
	/** The error screen offers "Try again" when the session could not be opened. */
	canRetry = false;
	history: BusinessScreen[] = [];
	previewStyle: VerifyStyleId | null = null;
	project: Project | null = null;
	projectFlow: ProjectFlow | null = null;
	rawBranding: Record<string, any> = {};
	projectId = "";
	registrationId = "";
	token: string | null = null;
	screen: BusinessScreen = "loading";
	styleId: VerifyStyleId = "a";

	flowPolicy: BusinessFlowPolicy = { ...DEFAULT_BUSINESS_FLOW_POLICY };
	apiDocumentSlots: DocumentSlotFromApi[] = [];
	missingDocumentNotes: MissingDocumentNote[] = [];
	submissionNotes = "";
	requestedDocuments: RequestedDocument[] = [];
	dossierStatus = "ONGOING";
	/** What the official registry said about the company, as the server keeps it. */
	registryStatus = "";
	/** When the company sent its file. Empty: it hasn't. */
	sentAt = "";
	/** When the file got the status it has now. */
	decidedAt = "";
	/** The new company flow: a finished file stays open to show its result, and an old session can ask for a new link. */
	isCompanyFlow = false;
	/** The session that ran out, for asking for a new link. */
	expiredToken = "";
	kybTier = "none";

	company: CompanyProfile = { ...DEFAULT_COMPANY_PROFILE, address: { ...DEFAULT_COMPANY_PROFILE.address } };
	documents: CorporateDocument[] = [];
	representatives: CompanyRepresentative[] = [];
	legalAttestation = false;
	submissionResult: any = null;
	redirectCountdown = 7;

	activeRepForKyc: CompanyRepresentative | null = null;
	kycModalOpen = false;

	readonly changed = new Subject<void>();
	private _destroy$ = new Subject<void>();
	private _pollTimer: ReturnType<typeof setInterval> | null = null;
	private _redirectTimer: ReturnType<typeof setInterval> | null = null;
	private _queryToken?: string;

	/** The first pages set this. The company file at /company uses this same session. */
	isFirstPages = false;

	constructor(
		private _http: HttpClient,
		private _passwordless: PasswordlessService,
		private _router: Router,
		private _transloco: TranslocoService,
		@Optional() private _smartLink?: SmartLinkRuntimeService,
		@Optional() private _embedBridge?: VerifikEmbedBridgeService,
	) {}

	ngOnDestroy(): void {
		this.stopPolling();
		this._stopRedirectTimer();
		this._destroy$.next();
		this._destroy$.complete();
	}

	get showHeader(): boolean {
		return this.screen !== "loading" && this.screen !== "upgrade" && this.screen !== "submitted" && this.screen !== "error";
	}

	get activeLang(): string {
		return this._transloco.getActiveLang() || "es";
	}

	get languages(): Array<{ id: string; label: string }> {
		const langs = this._transloco.getAvailableLangs();
		if (!Array.isArray(langs)) return [];
		return langs.map((lang) => (typeof lang === "string" ? { id: lang, label: lang } : { id: lang.id, label: lang.label || lang.id }));
	}

	setLanguage(lang: string): void {
		this._transloco.setActiveLang(lang);
		this.changed.next();
	}

	private _getAuthHeaders(): HttpHeaders {
		let headers = new HttpHeaders();
		if (this.token) {
			headers = headers.set("Authorization", `Bearer ${this.token}`).set("x-session-token", this.token);
		}
		return headers;
	}

	open(projectId: string, tokenFromQuery?: string): void {
		this.projectId = projectId;
		this._queryToken = tokenFromQuery;
		this.screen = "loading";
		this.error = null;
		this.canRetry = false;
		this.changed.next();

		const savedToken = this._readSavedToken(projectId);
		const hasExplicitQueryToken = Boolean(tokenFromQuery?.trim());
		const effectiveToken = tokenFromQuery?.trim() || savedToken;

		this._passwordless
			.requestProject(projectId, "onboarding")
			.pipe(takeUntil(this._destroy$))
			.subscribe({
				next: (response) => {
					this.rawBranding = response.data?.branding || {};
					this.project = new Project({ ...response.data, type: "onboarding" });
					this.projectFlow = this.project.getProjectFlowByTarget("business") || this.project.getOnboardingProjectFlow();

					// The project moved to the company file. Whoever began here finishes here.
					if (this.isFirstPages && !this.previewStyle && !effectiveToken && this.projectFlow?.enrollmentClient === "v4") {
						void this._router.navigate(["/company", projectId], { queryParamsHandling: "preserve", replaceUrl: true });
						return;
					}

					const defaultLang = response.data?.defaultLanguage;
					if (typeof defaultLang === "string" && defaultLang.trim()) {
						const normalized = defaultLang.trim().toLowerCase();
						this._transloco.setActiveLang(normalized);
					}

					if (!response.planCode) {
						this.screen = "upgrade";
						this.changed.next();
						return;
					}

					this.loadFlowConfig();

					if (effectiveToken) {
						this._resumeWithToken(effectiveToken, hasExplicitQueryToken);
					} else {
						this._createNewSession(true);
					}
				},
				error: (err) => {
					this._failToStart(err);
				},
			});
	}

	retry(): void {
		this.open(this.projectId, this._queryToken);
	}

	private _failToStart(err?: any): void {
		// The texts may not be loaded yet, so the screen translates the default message itself.
		this.error = this._errorText(err, "") || null;
		this.canRetry = true;
		this.screen = "error";
		this.changed.next();
	}

	/** Shows the server's message only when it is a sentence, never a bare code. */
	private _errorText(err: any, fallbackKey: string): string {
		const message = String(err?.error?.message || "").trim();
		return /\s/.test(message) && !(err?.status >= 500) ? message : fallbackKey && this._transloco.translate(fallbackKey);
	}

	/** Without a session on the server nothing can be saved, so never report success. */
	private _notSaved(messageKey = "verifyBusiness.errNotSaved"): Observable<false> {
		this.busy = false;
		this.error = this._transloco.translate(messageKey);
		this.changed.next();
		return of(false as const);
	}

	loadFlowConfig(country?: string): void {
		this.readFlowConfig(country).subscribe();
	}

	/** Hands over this country's document slots, for whoever can't use the last ones that arrived. */
	readFlowConfig(country?: string): Observable<DocumentSlotFromApi[] | null> {
		if (!this.projectId) return of(null);
		const countryParam = encodeURIComponent(country || this.company.country || "Colombia");
		return this._http
			.get<any>(`${this.apiUrl}/v2/business-registrations/flow-config/${this.projectId}?country=${countryParam}`)
			.pipe(
				takeUntil(this._destroy$),
				catchError(() => of(null)),
				map((res) => {
					if (!res?.success || !res?.data) return null;
					if (res.data.flowPolicy) {
						this.flowPolicy = { ...DEFAULT_BUSINESS_FLOW_POLICY, ...res.data.flowPolicy };
					}
					if (Array.isArray(res.data.documentSlots)) {
						this.apiDocumentSlots = res.data.documentSlots.map(documentSlotFromApi);
					}
					this.changed.next();
					return Array.isArray(res.data.documentSlots) ? this.apiDocumentSlots : null;
				}),
			);
	}

	/** Whether this project can ask the country's official registry. */
	canLookUp(country: string): Observable<boolean> {
		return this._http
			.get<any>(`${this.apiUrl}/v2/business-registrations/flow-config/${this.projectId}?country=${encodeURIComponent(country)}`)
			.pipe(
				timeout(CONFIG_WAIT_MS),
				map((res) => res?.data?.canLookUpCompany === true),
				catchError(() => of(false)),
			);
	}

	/** Asks the official registry. The server keeps each answer, so the same number is charged once. */
	lookUpCompany(country: string, taxId: string, checkDigit: string): Observable<CompanyLookup> {
		return this._http
			.post<any>(
				`${this.apiUrl}/v2/business-registrations/${this.registrationId}/company/lookup`,
				{ checkDigit, country, taxId },
				{ headers: this._getAuthHeaders() },
			)
			.pipe(
				timeout(LOOKUP_WAIT_MS),
				map((res): CompanyLookup => (res?.success && res.data?.answer ? res.data : { answer: "noAnswer", company: null })),
				catchError((err) =>
					of<CompanyLookup>({ answer: /invalid_tax_id/.test(JSON.stringify(err?.error || "")) ? "invalid" : "noAnswer", company: null }),
				),
			);
	}

	private _createNewSession(forceNew = true): void {
		const payload = {
			projectId: this.projectId,
			projectFlowId: this.projectFlow?._id,
			...(this.isCompanyFlow ? { experience: "company", language: this.activeLang } : {}),
			forceNew,
		};

		this._http
			.post<any>(`${this.apiUrl}/v2/business-registrations`, payload)
			.pipe(takeUntil(this._destroy$))
			.subscribe({
				next: (res) => {
					if (res?.success && res?.data) {
						this._applyDossier(res.data);
						const regDoc = res.data.businessRegistration || res.data;
						if (!this.registrationId) {
							this._failToStart();
							return;
						}
						this._applyResumeScreen(regDoc?.currentStep, regDoc?.status);
					} else {
						this._failToStart();
						return;
					}
					this.changed.next();
				},
				error: (err) => this._failToStart(err),
			});
	}

	private _resumeWithToken(token: string, isExplicitQueryToken = false): void {
		this.token = token;
		this._http
			.get<any>(`${this.apiUrl}/v2/business-registrations/session/${token}`)
			.pipe(takeUntil(this._destroy$))
			.subscribe({
				next: (res) => {
					if (res?.success && res?.data) {
						const regDoc = res.data.businessRegistration || res.data;
						const status = String(regDoc?.status || "").toUpperCase();
						if (
							!this.isCompanyFlow &&
							!isExplicitQueryToken &&
							["COMPLETED", "COMPLETED_WITHOUT_REPRESENTATIVES", "FAILED", "EXPIRED"].includes(status)
						) {
							this._clearSavedToken(this.projectId);
							this.token = null;
							this.registrationId = "";
							this._createNewSession(true);
							return;
						}
						this._applyDossier(res.data);
						this._applyResumeScreen(regDoc?.currentStep, regDoc?.status);
					} else {
						this._failToStart();
						return;
					}
					this.changed.next();
				},
				error: (err) => {
					// The server didn't answer: keep the saved session, so the person doesn't lose their work.
					if (err?.status === 0 || err?.status >= 500) {
						this._failToStart(err);
						return;
					}
					// What they did is still there. A new link opens it again.
					if (this.isCompanyFlow && err?.status === 401) {
						this.expiredToken = token;
						this.token = null;
						this.screen = "error";
						this.changed.next();
						return;
					}
					this._clearSavedToken(this.projectId);
					this.token = null;
					this.registrationId = "";
					if (isExplicitQueryToken) {
						this.error =
							err?.error?.message ||
							"Your verification session expired or is invalid. Please launch verification again from your account.";
						this.screen = "error";
						this.changed.next();
						return;
					}
					this._createNewSession(true);
				},
			});
	}

	private _applyResumeScreen(currentStep?: string, status?: string): void {
		const resolved = resolveResumeStep(currentStep, status);
		const stepOrder: BusinessStep[] = ["company", "documents", "representatives", "review"];
		const idx = stepOrder.indexOf(resolved as BusinessStep);
		if (idx > 0) {
			this.history = stepOrder.slice(0, idx);
		} else {
			this.history = [];
		}
		this.screen = resolved;
	}

	private _applyDossier(dossier: any): void {
		const regDoc = dossier.businessRegistration || dossier;
		const resolvedToken = dossier.token || dossier.sessionToken || regDoc?.sessionToken;
		if (resolvedToken) {
			this.token = resolvedToken;
			this._saveToken(this.projectId, resolvedToken);
		}
		if (dossier._id || dossier.registrationId || regDoc?._id) {
			this.registrationId = dossier.registrationId || dossier._id || regDoc._id;
		}

		const incomingPolicy = regDoc?.flowPolicy || dossier.flowPolicy;
		if (incomingPolicy && typeof incomingPolicy === "object") {
			this.flowPolicy = { ...DEFAULT_BUSINESS_FLOW_POLICY, ...incomingPolicy };
		}

		const incomingSlots = dossier.documentSlots || regDoc?.documentSlots;
		if (Array.isArray(incomingSlots)) {
			this.apiDocumentSlots = incomingSlots.map(documentSlotFromApi);
		}

		if (regDoc?.status || dossier.status) {
			this.dossierStatus = regDoc?.status || dossier.status;
		}
		this.registryStatus = regDoc?.officialRegistryVerification?.status || "";
		this.sentAt = regDoc?.legalAttestation?.attested ? regDoc.legalAttestation.attestedAt || regDoc.legalAttestation.signatureDate || "" : "";
		if (Array.isArray(regDoc?.manualReviewLog)) {
			const entries = regDoc.manualReviewLog.filter((entry: any) => entry?.newStatus === this.dossierStatus);

			this.decidedAt = entries[entries.length - 1]?.createdAt || "";
		}
		if (regDoc?.kybTier || dossier.kybTier) {
			this.kybTier = regDoc?.kybTier || dossier.kybTier;
		}
		const rawNotes = regDoc?.missingDocumentNotes ?? dossier.missingDocumentNotes;
		if (Array.isArray(rawNotes)) {
			this.missingDocumentNotes = rawNotes;
		}
		const rawSubmissionNotes = regDoc?.submissionNotes ?? dossier.submissionNotes;
		if (typeof rawSubmissionNotes === "string") {
			this.submissionNotes = rawSubmissionNotes;
		}
		const rawRequestedDocs = regDoc?.requestedDocuments ?? dossier.requestedDocuments;
		if (Array.isArray(rawRequestedDocs)) {
			this.requestedDocuments = rawRequestedDocs;
		}

		const info = regDoc?.businessDetails || regDoc?.companyInfo;
		if (info && (info.legalName || info.taxId || info.email)) {
			const addrObj = typeof info.address === "object" && info.address !== null ? info.address : null;
			this.company = {
				...DEFAULT_COMPANY_PROFILE,
				legalName: info.legalName || "",
				commercialName: info.commercialName || info.tradeName || "",
				taxId: info.taxId || "",
				checkDigit: info.checkDigit !== undefined && info.checkDigit !== null ? String(info.checkDigit) : "",
				country: info.country || "CO",
				entityType: info.entityType || "SAS",
				email: info.email || "",
				phone: info.phone || "",
				industry: info.industry || info.economicActivityCode || "",
				website: info.website || "",
				intendedUseCase: info.intendedUseCase || "",
				expectedMonthlyVolume: info.expectedMonthlyVolume || "",
				privacyPolicyUrl: info.privacyPolicyUrl || "",
				incorporationDate: String(info.incorporationDate || "").slice(0, 10),
				address: {
					...DEFAULT_COMPANY_PROFILE.address,
					street: addrObj?.street || info.addressLine1 || (typeof info.address === "string" ? info.address : "") || "",
					city: addrObj?.city || info.city || "",
					state: addrObj?.state || info.state || "",
					postalCode: addrObj?.postalCode || info.postalCode || "",
					country: addrObj?.country || info.country || "CO",
				},
			};
		}

		const rawDocs = Array.isArray(regDoc?.documents)
			? regDoc.documents
			: Array.isArray(regDoc?.corporateDocuments)
				? regDoc.corporateDocuments
				: null;
		if (rawDocs) {
			this.documents = rawDocs.map((d: any) => ({
				_id: d._id,
				category: d.category,
				documentType: d.documentType || d.ocrData?.documentType || "",
				documentTypeName: d.documentTypeName || d.ocrData?.documentTypeName || "",
				promptTemplateId: d.promptTemplate || d.ocrData?.promptTemplateId || "",
				filename: d.filename || d.fileName || "documento",
				fileUrl: d.fileUrl || d.url,
				mimeType: d.mimeType || "application/pdf",
				status: d.status || "uploaded",
				rejectionReason: d.rejectionReason,
				version: d.version,
				supersededAt: d.supersededAt,
				ocrData: d.ocrData,
				uploadedAt: d.uploadedAt,
			}));
		}

		const rawReps = Array.isArray(regDoc?.representatives)
			? regDoc.representatives
			: Array.isArray(regDoc?.companyMembers)
				? regDoc.companyMembers
				: null;
		if (rawReps) {
			this.representatives = rawReps.map((r: any) => {
				const full = String(r.fullName || "").trim();
				const parts = full ? full.split(/\s+/) : [];
				return {
					_id: r._id,
					firstName: r.firstName || parts[0] || "",
					lastName: r.lastName || parts.slice(1).join(" ") || "",
					role: r.role || "legal_representative",
					isPrimaryRepresentative: Boolean(r.isPrimaryRepresentative),
					isUBO: Boolean(r.isUBO),
					ownershipPercentage: Number(r.ownershipPercentage) || 0,
					documentType: r.documentType || "CC",
					documentNumber: r.documentNumber || "",
					email: r.email || "",
					phone: r.phone || "",
					kycStatus: r.kycStatus || "PENDING",
					kycAppRegistration: r.kycAppRegistration,
					kycToken: r.kycToken || r.invitationToken || "",
					inviteSentAt: r.inviteSentAt || r.invitedAt,
					ownAnswer: r.ownAnswer || null,
					hasFailedCheck: r.kycDetails?.status === "FAILED",
					isOutOfTries: Boolean(r.isOutOfTries),
				};
			});
		}
	}

	saveCompany(profile: CompanyProfile): Observable<boolean> {
		this.busy = true;
		this.error = null;
		this.company = { ...profile };

		if (this.company.country === "CO" && this.company.taxId && !this.company.checkDigit) {
			this.company.checkDigit = calculateCheckDigit(this.company.taxId);
		}

		if (!this.registrationId) return this._notSaved();

		const addr = this.company.address || ({} as any);
		const apiPayload = {
			legalName: this.company.legalName || "",
			commercialName: this.company.commercialName || "",
			taxId: this.company.taxId || "",
			checkDigit: this.company.checkDigit || "",
			country: this.company.country || "CO",
			entityType: this.company.entityType || "SAS",
			address: [addr.street, addr.city, addr.state, addr.postalCode].filter(Boolean).join(", "),
			addressLine1: addr.street || "",
			city: addr.city || "",
			state: addr.state || "",
			postalCode: addr.postalCode || "",
			email: this.company.email || "",
			phone: this.company.phone || "",
			website: this.company.website || "",
			economicActivityCode: this.company.industry || "",
			intendedUseCase: this.company.intendedUseCase || "",
			expectedMonthlyVolume: this.company.expectedMonthlyVolume || "",
			privacyPolicyUrl: this.company.privacyPolicyUrl || "",
			...(this.company.incorporationDate ? { incorporationDate: this.company.incorporationDate } : {}),
		};

		return this._http
			.patch<any>(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/company`, apiPayload, { headers: this._getAuthHeaders() })
			.pipe(
				map((res) => {
					this.busy = false;
					if (!res?.success) {
						this._notSaved();
						return false;
					}
					if (res.data) this._applyDossier(res.data);
					this.loadFlowConfig(this.company.country);
					this.goTo("documents");
					return true;
				}),
				catchError((err) => {
					this.busy = false;
					this.error = this._errorText(err, "verifyBusiness.errNotSaved");
					this.changed.next();
					return of(false);
				}),
			);
	}

	saveDocumentNotes(missingDocumentNotes: MissingDocumentNote[], submissionNotes: string): Observable<boolean> {
		this.missingDocumentNotes = [...missingDocumentNotes];
		this.submissionNotes = submissionNotes || "";

		if (!this.registrationId) return this._notSaved();

		this.busy = true;
		this.error = null;

		return this._http
			.patch<any>(
				`${this.apiUrl}/v2/business-registrations/${this.registrationId}/document-notes`,
				{
					missingDocumentNotes: this.missingDocumentNotes,
					submissionNotes: this.submissionNotes,
				},
				{ headers: this._getAuthHeaders() },
			)
			.pipe(
				map((res) => {
					this.busy = false;
					if (!res?.success) {
						this._notSaved();
						return false;
					}
					if (res.data) this._applyDossier(res.data);
					this.changed.next();
					return true;
				}),
				catchError((err) => {
					this.busy = false;
					this.error = this._errorText(err, "verifyBusiness.errNotSaved");
					this.changed.next();
					return of(false);
				}),
			);
	}

	uploadDocument(
		category: CorporateDocumentCategory,
		file: File,
		fileBase64: string,
		meta?: { documentType?: string; documentTypeName?: string; promptTemplateId?: string },
	): Observable<CorporateDocument | null> {
		this.busy = true;
		this.error = null;

		const payload = {
			category,
			documentType: meta?.documentType || undefined,
			promptTemplateId: meta?.promptTemplateId || undefined,
			fileBase64,
			filename: file.name,
			mimeType: file.type || "application/pdf",
		};

		if (!this.registrationId) return this._notSaved().pipe(map(() => null));

		return this._http
			.post<any>(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/documents`, payload, { headers: this._getAuthHeaders() })
			.pipe(
				map((res) => {
					this.busy = false;
					if (res?.success && res?.data) {
						if (res.data.businessRegistration) {
							this._applyDossier(res.data.businessRegistration);
							const docPayload = res.data.document;
							const matched = docPayload?._id
								? this.documents.find((d) => d._id === docPayload._id)
								: this.documents[this.documents.length - 1];
							this.changed.next();
							return (
								matched || {
									_id: docPayload?._id || "doc_" + Date.now(),
									category: docPayload?.category || category,
									documentType: docPayload?.documentType || meta?.documentType,
									documentTypeName: docPayload?.documentTypeName || meta?.documentTypeName,
									promptTemplateId: docPayload?.promptTemplate || meta?.promptTemplateId,
									filename: docPayload?.filename || docPayload?.fileName || file.name,
									fileUrl: docPayload?.fileUrl || docPayload?.url,
									mimeType: docPayload?.mimeType || file.type,
									size: file.size,
									status: docPayload?.status || "uploaded",
									ocrData: docPayload?.ocrData,
									uploadedAt: new Date().toISOString(),
								}
							);
						}

						const docPayload = res.data.document || res.data;
						const newDoc: CorporateDocument = {
							_id: docPayload._id || "doc_" + Date.now(),
							category: docPayload.category || category,
							documentType: docPayload.documentType || meta?.documentType,
							documentTypeName: docPayload.documentTypeName || docPayload.ocrData?.documentTypeName || meta?.documentTypeName,
							promptTemplateId: docPayload.promptTemplate || docPayload.ocrData?.promptTemplateId || meta?.promptTemplateId,
							filename: docPayload.filename || docPayload.fileName || file.name,
							fileUrl: docPayload.fileUrl || docPayload.url,
							mimeType: docPayload.mimeType || file.type,
							size: file.size,
							status: docPayload.status || "uploaded",
							rejectionReason: docPayload.rejectionReason,
							version: docPayload.version,
							supersededAt: docPayload.supersededAt,
							ocrData: docPayload.ocrData,
							uploadedAt: new Date().toISOString(),
						};
						this.documents = [...this.documents, newDoc];
						this.changed.next();
						return newDoc;
					}
					this._notSaved();
					return null;
				}),
				catchError((err) => {
					this.busy = false;
					this.error = this._errorText(err, "verifyBusiness.errNotSaved");
					this.changed.next();
					return of(null);
				}),
			);
	}

	removeDocument(docIndex: number): void {
		this.documents.splice(docIndex, 1);
		this.changed.next();
	}

	saveRepresentative(rep: CompanyRepresentative): Observable<boolean> {
		this.busy = true;
		this.error = null;

		if (!this.registrationId) return this._notSaved();

		const repPayload = {
			...rep,
			fullName: `${rep.firstName || ""} ${rep.lastName || ""}`.trim() || "Representative",
		};

		return this._http
			.post<any>(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/representatives`, repPayload, {
				headers: this._getAuthHeaders(),
			})
			.pipe(
				map((res) => {
					this.busy = false;
					const updatedRaw = res?.data?.member || res?.data;
					if (!res?.success || !updatedRaw) {
						this._notSaved();
						return false;
					}
					const full = String(updatedRaw.fullName || "").trim();
					const parts = full ? full.split(/\s+/) : [];
					const updated: CompanyRepresentative = {
						_id: updatedRaw._id,
						firstName: updatedRaw.firstName || rep.firstName || parts[0] || "",
						lastName: updatedRaw.lastName || rep.lastName || parts.slice(1).join(" ") || "",
						role: updatedRaw.role || rep.role,
						isPrimaryRepresentative: Boolean(updatedRaw.isPrimaryRepresentative),
						isUBO: Boolean(updatedRaw.isUBO),
						ownershipPercentage: Number(updatedRaw.ownershipPercentage) || 0,
						documentType: updatedRaw.documentType || rep.documentType,
						documentNumber: String(updatedRaw.documentNumber || rep.documentNumber),
						email: updatedRaw.email || rep.email,
						phone: updatedRaw.phone || rep.phone,
						kycStatus: updatedRaw.kycStatus || "PENDING",
						kycAppRegistration: updatedRaw.kycAppRegistration,
						kycToken: updatedRaw.kycToken || updatedRaw.invitationToken || "",
						inviteSentAt: updatedRaw.inviteSentAt || updatedRaw.invitedAt,
						ownAnswer: updatedRaw.ownAnswer || null,
						hasFailedCheck: updatedRaw.kycDetails?.status === "FAILED",
						isOutOfTries: Boolean(updatedRaw.isOutOfTries),
					};
					const idx = this.representatives.findIndex(
						(r) => (r._id && r._id === updated._id) || r.documentNumber === updated.documentNumber,
					);
					if (idx >= 0) {
						this.representatives[idx] = updated;
					} else {
						this.representatives.push(updated);
					}
					this.changed.next();
					return true;
				}),
				catchError((err) => {
					this.busy = false;
					this.error = this._errorText(err, "verifyBusiness.errNotSaved");
					this.changed.next();
					return of(false);
				}),
			);
	}

	/** Takes a person out on the server too, or they would be back on the next visit. */
	removeRepresentative(repIndex: number): Observable<boolean> {
		const rep = this.representatives[repIndex];

		if (!this.registrationId || !rep?._id) return this._notSaved();

		this.busy = true;
		this.error = null;

		return this._http
			.delete<any>(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/representatives/${rep._id}`, {
				headers: this._getAuthHeaders(),
			})
			.pipe(
				map((res) => {
					this.busy = false;
					if (!res?.success) {
						this._notSaved();
						return false;
					}
					this.representatives = this.representatives.filter(({ _id }) => _id !== rep._id);
					this.changed.next();
					return true;
				}),
				catchError((err) => {
					this.busy = false;
					this.error = this._errorText(err, "verifyBusiness.errNotSaved");
					this.changed.next();
					return of(false);
				}),
			);
	}

	dispatchRepInvite(
		rep: CompanyRepresentative,
		channel: "email" | "sms" | "whatsapp" | "both" = "email",
		experience?: "company",
	): Observable<boolean> {
		// The server says which messages really left. An older one doesn't say.
		const isSent = (data: any) =>
			![data?.emailSent, data?.smsSent].includes(false) || (channel !== "sms" && data.emailSent) || (channel !== "email" && data.smsSent);

		if (!this.registrationId || !rep._id) return this._notSaved("verifyBusiness.inviteFailed");

		const body = {
			channel,
			origin: typeof window !== "undefined" ? window.location.origin : "https://access.verifik.co",
			language: this.activeLang,
			...(experience ? { experience } : {}),
		};

		return this._http
			.post<any>(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/representatives/${rep._id}/dispatch-invite`, body, {
				headers: this._getAuthHeaders(),
			})
			.pipe(
				map((res) => {
					if (res?.success && isSent(res.data)) {
						rep.inviteSentAt = new Date().toISOString();
						if (res?.data?.kycToken) {
							rep.kycToken = res.data.kycToken;
						}
						this.changed.next();
						return true;
					}
					this._notSaved("verifyBusiness.inviteFailed");
					return false;
				}),
				catchError(() => this._notSaved("verifyBusiness.inviteFailed")),
			);
	}

	startPollingRepKyc(): void {
		this.stopPolling();
		this._pollTimer = setInterval(() => {
			if (!this.token) return;
			this._http
				.get<any>(`${this.apiUrl}/v2/business-registrations/session/${this.token}`)
				.pipe(
					timeout(4000),
					catchError(() => of(null)),
				)
				.subscribe((res) => {
					if (res?.success && res?.data) {
						this._applyDossier(res.data);
						if (this.activeRepForKyc) {
							const matched = this.representatives.find(
								(r) => r._id === this.activeRepForKyc?._id || r.documentNumber === this.activeRepForKyc?.documentNumber,
							);
							if (matched) {
								this.activeRepForKyc = matched;
								if (matched.kycStatus === "COMPLETED") {
									this.closeKycModal();
								}
							}
						}
						this.changed.next();
					}
				});
		}, 3000);
	}

	stopPolling(): void {
		if (this._pollTimer) {
			clearInterval(this._pollTimer);
			this._pollTimer = null;
		}
	}

	openKycModal(rep: CompanyRepresentative): void {
		this.activeRepForKyc = rep;
		this.kycModalOpen = true;
		this.startPollingRepKyc();
		this.changed.next();
	}

	closeKycModal(): void {
		this.kycModalOpen = false;
		this.activeRepForKyc = null;
		this.stopPolling();
		this.changed.next();
	}

	submitRegistration(): Observable<boolean> {
		this.busy = true;
		this.error = null;

		const payload = {
			legalAttestation: true,
			signatureDate: new Date().toISOString(),
			missingDocumentNotes: this.missingDocumentNotes,
			submissionNotes: this.submissionNotes,
			...(this.isCompanyFlow ? { language: this.activeLang } : {}),
		};

		if (!this.registrationId) return this._notSaved("verifyBusiness.errSubmitFailed");

		return this._http
			.post<any>(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/submit`, payload, { headers: this._getAuthHeaders() })
			.pipe(
				map((res) => {
					this.busy = false;
					if (!res?.success || !res?.data) {
						this._notSaved("verifyBusiness.errSubmitFailed");
						return false;
					}
					this.submissionResult = res.data.businessRegistration || res.data;
					this.dossierStatus = this.submissionResult.status || this.dossierStatus;
					if (this.isCompanyFlow) this._applyDossier({ businessRegistration: this.submissionResult });
					this.screen = "submitted";
					if (this._embedBridge?.isEmbedded) {
						this._embedBridge.emit("verifik:completed", {
							flowType: "kyb",
							status: "In Review",
							projectFlowId: (this.projectFlow as any)?._id || null,
							linkedRecordId: this.registrationId || null,
						});
					} else if (!this.isCompanyFlow || this._smartLink?.hasActiveSession()) {
						this._startRedirectCountdown();
					}
					this.changed.next();
					return true;
				}),
				catchError((err) => {
					this.busy = false;
					const errCode = String(err?.error?.code || err?.error?.error || "");
					const errMsg = String(err?.error?.message || "");
					if (err?.status === 400 && (errCode === "representative_kyc_required" || errMsg.includes("representative_kyc_required"))) {
						this.error =
							this._transloco.translate("verifyBusiness.errRepresentativeKycRequired") ||
							"At least one legal representative must complete identity verification (KYC) before submitting.";
					} else if (err?.status === 409) {
						this.error = this._transloco.translate("verifyBusiness.errAlreadyReviewed");
					} else {
						this.error = this._errorText(err, "verifyBusiness.errSubmitFailed");
					}
					this.changed.next();
					return of(false);
				}),
			);
	}

	private _isFinalizedSubmission(): boolean {
		const status = String(this.submissionResult?.status || "").trim();
		return status === "COMPLETED" || status === "COMPLETED_WITHOUT_REPRESENTATIVES";
	}

	/** Whether there is somewhere to go once this is over. */
	get canLeave(): boolean {
		if (this._smartLink?.hasActiveSession()) return this._isFinalizedSubmission() && !!this.token;

		return isAllowedExternalRedirectUrl(redirectForCurrentHost(this.projectFlow?.integrations?.redirectUrl || ""));
	}

	/** Emails the company a link to this file. It goes to the address on file. */
	sendLink(): Observable<{ openUntil: string; sentTo: string }> {
		return this._http
			.post<any>(`${this.apiUrl}/v2/business-registrations/session/link`, {
				language: this.activeLang,
				origin: window.location.origin,
				token: this.token,
			})
			.pipe(map((res) => res.data));
	}

	/** Another company, in a file of its own. */
	startOver(): void {
		this.stopPolling();
		this._clearSavedToken(this.projectId);
		this.company = { ...DEFAULT_COMPANY_PROFILE, address: { ...DEFAULT_COMPANY_PROFILE.address } };
		this.decidedAt = this.registrationId = this.sentAt = this.submissionNotes = "";
		this.documents = [];
		this.dossierStatus = "ONGOING";
		this.missingDocumentNotes = [];
		this.representatives = [];
		this.requestedDocuments = [];
		this.screen = "loading";
		this.submissionResult = this.token = null;
		this._createNewSession(true);
	}

	redirectNow(): void {
		this._stopRedirectTimer();
		if (this._smartLink?.hasActiveSession()) {
			if (this._isFinalizedSubmission() && this.token) {
				void this._smartLink.finalizeAndHandoff({
					outcomeType: "kyb",
					token: this.token,
				});
			} else {
				const shortCode = this._smartLink.getActiveSession()?.shortCode;
				if (shortCode) {
					this._smartLink
						.reportEvent(shortCode, {
							type: "IN_PROGRESS",
							step: String(this.submissionResult?.status || "pending_review").toLowerCase(),
							summary: "Business verification pending review",
							registrationToken: this.token || undefined,
							outcomeType: "kyb",
						})
						.pipe(catchError(() => of(null)))
						.subscribe();
				}
			}
			return;
		}
		const redirectUrl = redirectForCurrentHost(this.projectFlow?.integrations?.redirectUrl || "");
		if (isAllowedExternalRedirectUrl(redirectUrl)) {
			window.location.href = redirectUrl;
		}
	}

	private _startRedirectCountdown(): void {
		const hasSmartLink = Boolean(this._smartLink?.hasActiveSession());
		if (hasSmartLink && (!this._isFinalizedSubmission() || !this.token)) {
			const shortCode = this._smartLink?.getActiveSession()?.shortCode;
			if (shortCode) {
				this._smartLink
					?.reportEvent(shortCode, {
						type: "IN_PROGRESS",
						step: String(this.submissionResult?.status || "pending_review").toLowerCase(),
						summary: "Business verification pending review",
						registrationToken: this.token || undefined,
						outcomeType: "kyb",
					})
					.pipe(catchError(() => of(null)))
					.subscribe();
			}
			return;
		}
		const redirectUrl = this.projectFlow?.integrations?.redirectUrl;
		if (!hasSmartLink && !redirectUrl) return;

		this.redirectCountdown = 7;
		this._stopRedirectTimer();
		this._redirectTimer = setInterval(() => {
			this.redirectCountdown--;
			if (this.redirectCountdown <= 0) {
				this._stopRedirectTimer();
				this.redirectNow();
			}
			this.changed.next();
		}, 1000);
	}

	private _stopRedirectTimer(): void {
		if (this._redirectTimer) {
			clearInterval(this._redirectTimer);
			this._redirectTimer = null;
		}
	}

	goTo(nextScreen: BusinessScreen): void {
		if (this.screen !== nextScreen && this.screen !== "loading") {
			this.history.push(this.screen);
		}
		this.screen = nextScreen;
		this.error = null;
		this.changed.next();
	}

	jumpToStep(step: BusinessStep): void {
		if (
			this.screen === "loading" ||
			this.screen === "upgrade" ||
			this.screen === "submitted" ||
			this.screen === "error" ||
			this.screen === step
		) {
			return;
		}
		const stepOrder: BusinessStep[] = ["company", "documents", "representatives", "review"];
		const idx = stepOrder.indexOf(step);
		if (idx > 0) {
			this.history = stepOrder.slice(0, idx);
		} else {
			this.history = [];
		}
		this.screen = step;
		this.error = null;
		this.changed.next();
	}

	back(): void {
		if (this.history.length > 0) {
			this.screen = this.history.pop() || "company";
			this.error = null;
			this.changed.next();
		}
	}

	canProceedFromStep(step: BusinessStep): boolean {
		switch (step) {
			case "company":
				return canProceedFromCompany(this.company);
			case "documents":
				return canProceedFromDocuments(this.documents, this._mandatorySlots(), {
					allowPartialSubmissionWithNotes: this.flowPolicy.allowPartialSubmissionWithNotes,
				});
			case "representatives":
				return canProceedFromRepresentatives(this.representatives, {
					collectOwnershipPercentage: this.flowPolicy.collectOwnershipPercentage,
				});
			case "review":
				return canSubmitReview(this.legalAttestation);
			default:
				return false;
		}
	}

	/** The first step that still misses something the project requires, so nobody signs an incomplete application. */
	firstIncompleteStep(): BusinessStep | null {
		return (["company", "documents", "representatives"] as BusinessStep[]).find((step) => !this.canProceedFromStep(step)) || null;
	}

	/** Same slots the documents step shows: no conditional power of attorney, no bank document in tiered projects. */
	private _mandatorySlots(): DocumentSlotFromApi[] | undefined {
		const slots = this.apiDocumentSlots.filter(
			(slot) => !slot.conditional && !(this.flowPolicy.enableProgressiveTiers && slot.category === "bank_document"),
		);
		return slots.length ? slots : undefined;
	}

	private _saveToken(projectId: string, token: string): void {
		const key = `verifik_business_token_${projectId}`;
		try {
			localStorage.setItem(key, token);
		} catch {}
		try {
			sessionStorage.setItem(key, token);
		} catch {}
	}

	private _readSavedToken(projectId: string): string | null {
		const key = `verifik_business_token_${projectId}`;
		try {
			const fromLocal = localStorage.getItem(key);
			if (fromLocal) return fromLocal;
		} catch {}
		try {
			const fromSession = sessionStorage.getItem(key);
			if (fromSession) {
				try {
					localStorage.setItem(key, fromSession);
				} catch {}
				return fromSession;
			}
		} catch {}
		return null;
	}

	private _clearSavedToken(projectId: string): void {
		forgetBusinessToken(projectId);
	}
}
