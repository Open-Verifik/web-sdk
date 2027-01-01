import { CommonModule } from "@angular/common";
import { HttpErrorResponse } from "@angular/common/http";
import { ChangeDetectorRef, Component, inject, DoCheck, OnDestroy, OnInit } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslocoService } from "@ngneat/transloco";
import {
	catchError,
	combineLatest,
	defaultIfEmpty,
	firstValueFrom,
	map,
	Observable,
	of,
	shareReplay,
	Subject,
	take,
	takeUntil,
	Subscription,
	tap,
} from "rxjs";

import { parseOptionalSdkField, parseVerifyEntry, sdkTokenSchema } from "app/core/validation";
import { SmartLinkRuntimeService } from "../smart-link/smart-link-runtime.service";
import { VerifyBusinessSessionService } from "../verify-business/verify-business-session.service";
import {
	BusinessScreen,
	CompanyRepresentative,
	CorporateDocument,
	CorporateDocumentCategory,
	DocumentSlotFromApi,
	MissingDocumentNote,
	RegistryCompany,
} from "../verify-business/verify-business.types";
import {
	CompanyAction,
	CompanyDraft,
	CompanyScreen,
	companySeal,
	emptyCompany,
	FileSheet,
	nextCompanyScreen,
	RegistryAnswer,
	SealKey,
} from "./company-flow";
import { pictureOf } from "./company-scene";
import { CompanyPageComponent } from "./company-page.component";
import {
	acceptedCountries,
	canAskWith,
	countryCode,
	draftFrom,
	draftFromRegistry,
	profileFrom,
	taxNumberParts,
	withoutCheckDigit,
} from "./company-profile";
import { EndingAction, EndingScreen, FilePart, Outcome, outcomeOf, partsOf, pendingPeople } from "./ending-flow";
import { EndingPageComponent } from "./ending-page.component";
import { FinishLater } from "./finish-later";
import { base64Of } from "./paper-file";
import { Contact, isContact, OwnersAction, ownersSeal, signerOf } from "./owners-flow";
import { OwnersPageComponent } from "./owners-page.component";
import { OwnersEngine, OwnersSession } from "./owners-session";
import { CompanyBefore } from "./person-flow";
import { hasQuestion, nextPaper, Paper, PaperAction, PaperDifference, papersFrom, papersSeal, splitName, withQuestions } from "./papers-flow";
import { PapersPageComponent } from "./papers-page.component";
import { PapersSession } from "./papers-session";

/** These steps lead themselves. The session only opens them. */
const LED_HERE = new Set<BusinessScreen>(["documents", "representatives", "review", "submitted"]);

/** The new company flow on today's engine, from the first question to the result: `/company/:projectId`. */
@Component({
	selector: "verify-company",
	standalone: true,
	imports: [CommonModule, CompanyPageComponent, EndingPageComponent, OwnersPageComponent, PapersPageComponent],
	providers: [FinishLater, VerifyBusinessSessionService],
	template: `
		<ending-page
			*ngIf="ending as screen; else steps"
			[asked]="asked"
			[busy]="isWorking"
			[canLeave]="session.canLeave"
			[backgroundStyle]="session.rawBranding['backgroundStyle']"
			[color]="session.rawBranding['buttonColor']"
			[decidedAt]="session.decidedAt"
			[draft]="draft"
			[error]="endingError"
			[openUntil]="openUntil"
			[parts]="parts"
			[pending]="pending"
			[picture]="picture"
			[project]="project"
			[representative]="signer"
			[screen]="screen"
			[sentAt]="session.sentAt"
			[sentTo]="sentTo"
			[sheets]="sheets"
			[textColor]="session.rawBranding['buttonTextColor']"
			(acted)="actOnEnding($event)"
		></ending-page>
		<ng-template #steps>
			<owners-page
				*ngIf="isInOwners; else before"
				[busy]="ownersStep.isBusy"
				[backgroundStyle]="session.rawBranding['backgroundStyle']"
				[color]="session.rawBranding['buttonColor']"
				[draft]="draft"
				[error]="session.error || ''"
				[failed]="ownersStep.failed"
				[id]="ownersStep.id"
				[inviting]="ownersStep.inviting"
				[isSent]="isClosed"
				[kind]="ownersStep.kind"
				[me]="me"
				[canVerify]="!!mine?.kycToken"
				[papers]="papersSeal(papers)"
				[people]="session.representatives"
				[person]="ownersStep.draft"
				[policy]="session.flowPolicy"
				[picture]="picture"
				[project]="project"
				[registry]="seenRegistry"
				[reminded]="ownersStep.reminded"
				[screen]="ownersStep.screen"
				[textColor]="session.rawBranding['buttonTextColor']"
				(acted)="actOnOwners($event)"
			></owners-page>
		</ng-template>
		<ng-template #before>
			<papers-page
				*ngIf="isInPapers; else company"
				[busy]="session.busy"
				[canExplain]="session.flowPolicy.allowPartialSubmissionWithNotes"
				[backgroundStyle]="session.rawBranding['backgroundStyle']"
				[color]="session.rawBranding['buttonColor']"
				[concern]="papersStep.concern"
				[differences]="papersStep.differences"
				[draft]="draft"
				[error]="session.error || ''"
				[facts]="papersStep.facts"
				[paper]="papersStep.paper"
				[papers]="papers"
				[problem]="papersStep.problem"
				[isReviewing]="isReviewing"
				[registry]="seenRegistry"
				[picture]="picture"
				[project]="project"
				[screen]="papersStep.screen"
				[textColor]="session.rawBranding['buttonTextColor']"
				(acted)="actOnPapers($event)"
			></papers-page>
		</ng-template>
		<ng-template #company>
			<company-page
				[busy]="session.busy"
				[canLookUp]="canLookUp"
				[backgroundStyle]="session.rawBranding['backgroundStyle']"
				[color]="session.rawBranding['buttonColor']"
				[countries]="countries"
				[draft]="draft"
				[error]="session.error || ''"
				[picture]="picture"
				[project]="project"
				[registry]="seenRegistry"
				[screen]="screen"
				[textColor]="session.rawBranding['buttonTextColor']"
				(acted)="act($event)"
			></company-page>
		</ng-template>
	`,
})
export class VerifyCompanyComponent implements DoCheck, OnInit, OnDestroy {
	/** Whether the chosen country has a registry this project can ask. */
	canLookUp = false;
	countries: string[] = [];
	draft: CompanyDraft = emptyCompany();
	/** What closes the file, over the step it was in. */
	ending: EndingScreen | null = null;
	endingError = "";
	isInOwners = false;
	isInPapers = false;
	isWorking = false;
	/** Whoever is filling this in, among the people. */
	me = "";
	openUntil = "";
	papers: Paper[] = [];
	parts: FilePart[] = [];
	sentTo = "";
	screen: CompanyScreen = "opening";

	readonly later = inject(FinishLater);
	readonly papersSeal = papersSeal;
	readonly session = inject(VerifyBusinessSessionService);

	/** Where to go back to from the page about leaving. */
	private _before: EndingScreen | null = null;
	private readonly _answered = new Set<string>();
	private _asking: Subscription | null = null;
	/** Whether the chosen country's registry can be asked, once the server says so. */
	private _coverage: Observable<boolean> | null = null;
	private readonly _changes = inject(ChangeDetectorRef);
	private readonly _destroyed = new Subject<void>();
	private _found: RegistryCompany | null = null;
	private _hasSlots = false;
	private _isOpeningPapers = false;
	/** One part is open to change it, and it leads back to the last look. */
	isReviewing = false;
	/** The company's page that opened from the last look. */
	private _reviewed: CompanyScreen | null = null;
	/** Coming back from a link or on another day, not from a page of this same flow. */
	private _isReturning = false;
	private _registry: RegistryAnswer = null;
	private readonly _route = inject(ActivatedRoute);
	private readonly _router = inject(Router);
	private readonly _smartLink = inject(SmartLinkRuntimeService, { optional: true });

	private _slots: DocumentSlotFromApi[] = [];
	private readonly _transloco = inject(TranslocoService);

	readonly papersStep = new PapersSession(
		{
			answered: (paper) => this._rememberAnswered(paper),
			correct: (changes) => this._correct(changes),
			explain: (paper, reason) => this._explain(paper, reason),
			papers: () => this.papers,
			send: (paper, file) => this._sendPaper(paper, file),
		},
		(to) => this._leavePapers(to),
	);

	readonly ownersStep = new OwnersSession(this._ownersEngine(), (to) => {
		if (this.isClosed) this._showResult();
		else if (to === "next" || this.isReviewing) this._openReview();
		else {
			this.isInOwners = false;
			this.isInPapers = true;
		}
	});

	/** What the reviewer wants: another paper, or one again. */
	get asked(): Paper[] {
		return this.papers.filter(({ state }) => state === "asked" || state === "rejected");
	}

	/** Sent, and nobody asked for changes. */
	get isClosed(): boolean {
		return !["changes", "open"].includes(this.outcome);
	}

	get outcome(): Outcome {
		return outcomeOf(this.session.dossierStatus || "", !!this.session.sentAt);
	}

	get pending(): string[] {
		return pendingPeople(this.session.representatives, this.session.flowPolicy);
	}

	get signer(): string {
		return signerOf(this.session.representatives) || this.draft.representative;
	}

	get sheets(): FileSheet[] {
		return [
			...(this.seenRegistry === "found" ? (["record"] as const) : []),
			...(papersSeal(this.papers) !== "empty" ? (["papers"] as const) : []),
			...(this.session.representatives.length ? (["owners"] as const) : []),
		];
	}

	get mine(): CompanyRepresentative | null {
		return this.session.representatives.find(({ _id }) => _id === this.me) || null;
	}

	get picture(): string {
		return pictureOf(this.session.rawBranding);
	}

	get project(): string {
		return this.session.project?.name?.trim() || "";
	}

	/** A company with another name, or one that the registry says is closed, waits for the reviewer. */
	get seenRegistry(): RegistryAnswer {
		// On another day only the server remembers what the registry said.
		if (!this._registry && this.session.registryStatus === "VERIFIED") return "found";
		if (this._registry !== "found") return this._registry;

		return this._found?.isActive === false || this._found?.name !== this.draft.name.trim() ? "noAnswer" : "found";
	}

	ngOnInit(): void {
		this.session.isCompanyFlow = true;
		this.session.changed.pipe(takeUntil(this._destroyed)).subscribe(() => this._follow());
		this.later.asked.pipe(takeUntil(this._destroyed)).subscribe(() => this._offerLater());

		combineLatest([this._route.paramMap, this._route.queryParamMap])
			.pipe(takeUntil(this._destroyed))
			.subscribe(([params, query]) => {
				const entry = parseVerifyEntry({
					projectId: params.get("projectId") || "",
					smartLink: query.get("smartLink"),
					smartLinkSession: query.get("smartLinkSession"),
					smartLinkToken: query.get("smartLinkToken"),
					style: query.get("style"),
					t: query.get("t"),
					token: query.get("token"),
				});

				if (!entry.success) {
					this.screen = "linkOver";
					return;
				}

				const { projectId, smartLink, smartLinkToken, token } = entry.data;

				if (smartLink) {
					const link = new URLSearchParams({ smartLink, ...(smartLinkToken ? { smartLinkToken } : {}) });

					this._smartLink?.captureFromUrl(`?${link}`);
				}

				this._isReturning = !history.state?.kybRedeemedToken || !!history.state?.kybExplicitSession;
				this.session.open(projectId, parseOptionalSdkField(sdkTokenSchema, history.state?.kybRedeemedToken) || token || undefined);
			});
	}

	ngDoCheck(): void {
		const isInStep = !this.ending && (this.isInPapers || this.isInOwners);

		this.later.isOffered = !!this.session.company?.email && !this.isClosed && (isInStep || this.ending === "review");
	}

	ngOnDestroy(): void {
		this._asking?.unsubscribe();
		this.ownersStep.stop();
		this._destroyed.next();
		this._destroyed.complete();
	}

	act(action: CompanyAction): void {
		if (this.screen === "cannotOpen") {
			this.session.retry();
			return;
		}
		if (this.screen === "contact" && action === "next") {
			this.session
				.saveCompany(profileFrom(this.draft, this.session.company))
				.pipe(takeUntil(this._destroyed))
				.subscribe((isSaved) => isSaved && void this._openPapers());
			return;
		}

		this.session.error = null;
		this._asking?.unsubscribe();

		if (this.isReviewing && action === "back" && this.screen === this._reviewed) {
			// Going back drops the changes.
			this.draft = { ...draftFrom(this.session.company), representative: this.draft.representative };
			this._openReview();
			return;
		}

		if (this.screen === "country" && action === "next") this._readCoverage();

		// A quick tap can come before the server has said whether the registry can be asked: the search waits for it.
		const canAsk = (this.canLookUp || !!this._coverage) && canAskWith(this.draft.taxNumber, this.draft.country);

		this.screen = nextCompanyScreen(this.screen, action, this._registry, canAsk);

		if (this.screen === "lookup" && this._coverage) this._lookUpWhenCovered(this._coverage);
		else if (this.screen === "lookup") this._lookUp();
		else if (this.screen === "taxNumber" || this.screen === "country") this._forgetRegistry();
		// Going back drops the changes, so the page only shows what the registry said.
		else if (this.screen === "found" && this._found) this.draft = draftFromRegistry(this.draft, this._found);
	}

	private _readCoverage(): void {
		const coverage = this.session.canLookUp(this.draft.country).pipe(takeUntil(this._destroyed), shareReplay(1));

		this.canLookUp = false;
		this._coverage = coverage;
		coverage.subscribe((canLookUp) => {
			// Another country was chosen meanwhile.
			if (this._coverage !== coverage) return;

			this._coverage = null;
			this.canLookUp = canLookUp;
			this._changes.detectChanges();
		});
	}

	private _lookUpWhenCovered(coverage: Observable<boolean>): void {
		this._asking = coverage.subscribe((canLookUp) => {
			if (canLookUp) return this._lookUp();

			this.screen = "byHand";
			this._changes.detectChanges();
		});
	}

	private _lookUp(): void {
		const { checkDigit, taxId } = taxNumberParts(this.draft.taxNumber, this.draft.country);

		this._registry = null;
		this._asking = this.session.lookUpCompany(this.draft.country, taxId, checkDigit).subscribe(({ answer, company }) => {
			if (answer === "invalid") {
				this.session.error = this._transloco.translate("verifyBusiness.errTaxId");
				this.screen = "taxNumber";
			} else if (answer === "notCovered") {
				this.canLookUp = false;
				this.screen = "byHand";
			} else {
				this._registry = answer === "found" && !company ? "noAnswer" : answer;
				if (this._registry === "found") {
					this._found = company;
					this.draft = draftFromRegistry(this.draft, company);
				}
				this.screen = nextCompanyScreen("lookup", "next", this._registry);
			}

			this._changes.detectChanges();
		});
	}

	/** Another number is another company, so nothing from the last one stays. */
	private _forgetRegistry(): void {
		if (this._found) {
			const { country, email, phone, taxNumber, website } = this.draft;

			this.draft = { ...emptyCompany(), country, email, phone, taxNumber, website };
		}
		this._found = null;
		this._registry = null;
	}

	async actOnPapers(action: PaperAction): Promise<void> {
		this.session.error = null;
		await this.papersStep.act(action);
		this._changes.detectChanges();
	}

	async actOnOwners(action: OwnersAction): Promise<void> {
		this.session.error = null;

		if (action.do === "verifyMe") return this._verifyMe();

		if (this.isClosed && action.do === "back" && this.ownersStep.screen === "links") action = { do: "later" };
		else if (this.isClosed && action.do === "back") action = { do: "next" };

		const acting = this.ownersStep.act(action);

		this._changes.detectChanges();
		await acting;
		this._changes.detectChanges();
	}

	/** Opens their own ID and face, with the same file beside it. It comes back here when it ends. */
	private async _verifyMe(): Promise<void> {
		const person = this.mine;

		// A check that didn't pass is over. Only a new link starts another one.
		if (
			person?.hasFailedCheck &&
			!(await this._answerOf(this.session.dispatchRepInvite(person, person.email ? "email" : "sms", "company")))
		)
			return;
		if (!person?.kycToken) return;

		const company: CompanyBefore = {
			language: this._transloco.getActiveLang(),
			representative: this.signer,
			seals: {
				company: companySeal(this.seenRegistry),
				owners: ownersSeal(this.session.representatives, this.session.flowPolicy),
				papers: papersSeal(this.papers),
			},
			sheets: ["record", "papers", "owners"].slice(this.seenRegistry === "found" ? 0 : 1) as FileSheet[],
			token: this.session.token || "",
		};

		this.session.stopPolling();
		await this._router.navigate(["/company/person", this.session.projectId], {
			queryParams: { token: null },
			queryParamsHandling: "merge",
			state: { company, kybRedeemedToken: person.kycToken },
		});
	}

	/** Shows what the session is doing. The company's own screens stay where the person left them. */
	private _follow(): void {
		const { screen } = this.session;

		this._refreshPapers();

		if (this.session.expiredToken) {
			this._askNewLink();
			return;
		}
		if (this.ending) {
			this._refreshParts();
			this._changes.detectChanges();
			return;
		}
		if (this.isInOwners) this.ownersStep.watch();
		if (this.isInOwners || this.isInPapers || (this.screen !== "opening" && LED_HERE.has(screen))) {
			this._changes.detectChanges();
			return;
		}

		if (LED_HERE.has(screen)) void this._openPapers(screen !== "documents");
		else if (screen === "loading") this.screen = "opening";
		else if (screen === "upgrade") this._show("unavailable");
		else if (screen === "error") this._show(this.session.canRetry ? "cannotOpen" : "linkOver");
		else if (this.screen === "opening") this._start();

		this._changes.detectChanges();
	}

	/** The engine calls the papers done after the first one, so what is missing decides. */
	private async _openPapers(isPast = false): Promise<void> {
		if (this._isOpeningPapers) return;

		this._isOpeningPapers = true;
		this.screen = "opening";
		this.draft = { ...draftFrom(this.session.company), representative: this.draft.representative };

		const country = this.draft.country || countryCode(this.session.company.country);
		const slots = await firstValueFrom(this.session.readFlowConfig(country).pipe(defaultIfEmpty(null)));

		await firstValueFrom(
			this._transloco.load(this._transloco.getActiveLang()).pipe(
				catchError(() => of(null)),
				defaultIfEmpty(null),
			),
		);

		this._slots = slots || this.session.apiDocumentSlots;
		this._hasSlots = true;
		this._isOpeningPapers = false;
		this.isInPapers = true;
		this.me = this._rememberedMe();
		this._refreshPapers();
		this.papersStep.screen = "papers";

		if (this.outcome !== "open") this._showResult();
		else if (this.isReviewing) this._openReview();
		else if (this._isReturning) this._end("welcome");
		else this._land(isPast);

		this._isReturning = false;
		this._changes.detectChanges();
	}

	/** Opens the first step that still needs the person. */
	private _land(isPast = true): void {
		if (this.papers.some(hasQuestion) || nextPaper(this.papers) || !isPast) return;

		this._openOwners();
	}

	private _refreshPapers(): void {
		if (!this._hasSlots) return;

		const { documents, missingDocumentNotes, requestedDocuments } = this.session;

		const papers = papersFrom(this._slots, documents, missingDocumentNotes, requestedDocuments);

		// Once it is sent, the reviewer settles what doesn't match.
		this.papers =
			this.outcome === "open" ? withQuestions(papers, documents, this.draft, (id) => this._answeredPapers.has(id)) : papers;
	}

	private _refreshParts(): void {
		this.parts = partsOf({
			company: { name: this.draft.name.trim(), state: companySeal(this.seenRegistry) },
			me: this.me,
			nameOfPaper: (paper) => splitName(paper.nameKey ? this._transloco.translate(paper.nameKey) : paper.name).title,
			needsPeople: !this.session.canProceedFromStep("representatives"),
			papers: this.papers,
			people: this.session.representatives,
			policy: this.session.flowPolicy,
			project: this.project,
		});
	}

	private _leavePapers(to: "back" | "next"): void {
		if (this.isClosed) {
			this._showResult();
			return;
		}
		if (this.isReviewing) {
			this._openReview();
			return;
		}
		if (to === "next") {
			this._openOwners();
			return;
		}

		this.isInPapers = false;
		this.screen = "contact";
	}

	private _openOwners(): void {
		this.isInPapers = false;
		this.isInOwners = true;
		this.ownersStep.open();
	}

	private _ownersEngine(): OwnersEngine {
		const page = this;

		return {
			contact: () => {
				const { email, phone } = this.session.company;

				return { email, phone: isContact({ by: "phone", to: phone }) ? phone : "" };
			},
			country: () => this.draft.country,
			follow: (isOn) => (isOn ? this.session.startPollingRepKyc() : this.session.stopPolling()),
			get me() {
				return page.me;
			},
			set me(id: string) {
				page.me = id;
				page._rememberMe(id);
			},
			people: () => this.session.representatives,
			policy: () => this.session.flowPolicy,
			registryName: () => this.draft.representative,
			remove: (person) => this._answerOf(this.session.removeRepresentative(this.session.representatives.indexOf(person))),
			save: (person) => this._savePerson(person),
			send: (person, by) => this._sendLink(person, by),
		};
	}

	private async _savePerson(person: CompanyRepresentative): Promise<CompanyRepresentative | null> {
		const known = new Set(this.session.representatives.map(({ _id }) => _id));

		if (!(await this._answerOf(this.session.saveRepresentative(person)))) return null;

		const people = this.session.representatives;

		return (
			people.find(({ _id }) => (person._id ? _id === person._id : !known.has(_id))) ||
			people.find(({ documentNumber }) => documentNumber === person.documentNumber) ||
			null
		);
	}

	/** The page shows which link didn't leave, next to its person. */
	private async _sendLink(person: CompanyRepresentative, by: Contact["by"]): Promise<boolean> {
		const isSent = await this._answerOf(this.session.dispatchRepInvite(person, by === "email" ? "email" : "sms", "company"));

		this.session.error = null;
		if (isSent) person.kycStatus = "INVITED";

		return isSent;
	}

	/** The papers whose questions are settled in this browser. Another browser asks once more. */
	private get _answeredPapers(): Set<string> {
		try {
			return new Set((localStorage.getItem(`kyb_answered:${this.session.registrationId}`) || "").split(","));
		} catch {
			return this._answered;
		}
	}

	private _rememberAnswered({ documentId }: Paper): void {
		if (!documentId) return;

		this._answered.add(documentId);
		try {
			localStorage.setItem(`kyb_answered:${this.session.registrationId}`, [...this._answeredPapers, documentId].filter(Boolean).join(","));
		} catch {
			// Without storage the page only asks again on the next visit.
		}
		this._refreshPapers();
	}

	private _rememberedMe(): string {
		try {
			return localStorage.getItem(`kyb_me:${this.session.registrationId}`) || "";
		} catch {
			return "";
		}
	}

	private _rememberMe(id: string): void {
		try {
			localStorage.setItem(`kyb_me:${this.session.registrationId}`, id);
		} catch {
			// Without storage the page only forgets who this is on the next visit.
		}
	}

	private _correct(changes: Pick<PaperDifference, "field" | "paper">[]): Promise<boolean> {
		const draft = { ...this.draft };

		for (const { field, paper } of changes) draft[field] = field === "taxNumber" ? withoutCheckDigit(paper, draft.country) : paper;

		return this._answerOf(
			this.session.saveCompany(profileFrom(draft, this.session.company)).pipe(
				tap((isSaved) => {
					if (isSaved) this.draft = draft;
				}),
			),
		);
	}

	private _explain(paper: Paper, reason: string): Promise<boolean> {
		const isAnother = (note: MissingDocumentNote) => (note.documentType || note.category) !== paper.code;
		const note: MissingDocumentNote = {
			addedAt: new Date().toISOString(),
			category: paper.category,
			documentType: paper.code,
			note: "",
			reason,
		};

		return this._answerOf(
			this.session.saveDocumentNotes([...this.session.missingDocumentNotes.filter(isAnother), note], this.session.submissionNotes),
		);
	}

	private async _sendPaper(paper: Paper, file: File): Promise<CorporateDocument | null> {
		const category = paper.category as CorporateDocumentCategory;

		return firstValueFrom(
			this.session
				.uploadDocument(category, file, await base64Of(file), {
					documentType: paper.code,
					documentTypeName: paper.name,
				})
				.pipe(
					map((sent) => sent || null),
					takeUntil(this._destroyed),
					defaultIfEmpty(null),
				),
		);
	}

	private _answerOf(answer: Observable<boolean>): Promise<boolean> {
		return firstValueFrom(answer.pipe(takeUntil(this._destroyed), defaultIfEmpty(false)));
	}

	private _start(): void {
		// Nothing is saved yet, so nobody is coming back.
		this._isReturning = false;
		const { project, projectFlow } = this.session;

		this.countries = acceptedCountries(
			projectFlow?.business?.documentTypes?.map((type) => type?.country),
			project?.allowedCountries,
		);
		this.draft = draftFrom(this.session.company);
		this._show("start");
	}

	/** Waits for the texts in the project's language, so the page never starts in another one. */
	private _show(screen: CompanyScreen): void {
		const opened = this.session.screen;

		this._transloco
			.load(this._transloco.getActiveLang())
			.pipe(
				take(1),
				catchError(() => of(null)),
				takeUntil(this._destroyed),
			)
			.subscribe(() => {
				if (this.session.screen !== opened) return;

				this.screen = screen;
				this._changes.detectChanges();
			});
	}

	async actOnEnding(action: EndingAction): Promise<void> {
		if (this.isWorking) return;

		this.endingError = "";
		this.session.error = null;

		if (action.do === "another") this._startOver();
		else if (action.do === "fix") await this._fix();
		else if (action.do === "goOn") this._goOn();
		else if (action.do === "later") this._offerLater();
		else if (action.do === "leave") this.session.redirectNow();
		else if (action.do === "link") await this._work(() => this._sendMyLink());
		else if (action.do === "open") this._open(action.part);
		else if (action.do === "send") await this._work(() => this._send());
		else if (action.do === "stay") this._stay();
		else if (action.do === "who") this._showWho();

		this._changes.detectChanges();
	}

	private _end(screen: EndingScreen): void {
		this.ending = screen;
		this._refreshParts();
	}

	private _showResult(): void {
		const isAnswered = !this.asked.length && this.session.requestedDocuments.length > 0;

		this.isReviewing = this.isInOwners = this.isInPapers = false;

		if (this.outcome === "approved" || this.outcome === "declined") this._end(this.outcome);
		else if (this.outcome === "changes") isAnswered ? this._openReview() : this._end("changes");
		else this._end(this.asked.length ? "changes" : "inReview");
	}

	/** The last look before sending it. */
	private _openReview(): void {
		this.isReviewing = false;
		this._end("review");
	}

	private _open(part: SealKey): void {
		this.isReviewing = true;
		this.ending = null;
		this.isInOwners = this.isInPapers = false;

		if (part === "owners") this._openOwners();
		else if (part === "papers") {
			this.isInPapers = true;
			this.papersStep.screen = "papers";
		} else this.screen = this._reviewed = this._found ? "fix" : "byHand";
	}

	/** Goes on with whatever is missing, or to the last look when nothing is. */
	private _goOn(): void {
		if (!this.parts.some(({ isMissing }) => isMissing)) {
			this._openReview();
			return;
		}

		this.ending = null;
		this._land();
	}

	private async _fix(): Promise<void> {
		const { asked } = this;

		if (!asked.length) {
			this._openReview();
			return;
		}

		this._open("papers");
		if (asked.length === 1) await this.papersStep.act({ code: asked[0].code, do: "add" });
	}

	private _showWho(): void {
		this.ending = null;
		this._openOwners();
		this.ownersStep.screen = "live";
		this.session.startPollingRepKyc();
	}

	private _offerLater(): void {
		this._before = this.ending;
		this.endingError = "";
		this._end("later");
		this._changes.detectChanges();
	}

	private _stay(): void {
		if (this.ending === "review") {
			this.ending = null;
			this._openOwners();
		} else this.ending = this._before;
	}

	private async _sendMyLink(): Promise<void> {
		try {
			const { openUntil, sentTo } = await firstValueFrom(this.session.sendLink().pipe(takeUntil(this._destroyed)));

			this.openUntil = openUntil;
			this.sentTo = sentTo;
			this._end("saved");
		} catch (error) {
			const { status } = error as HttpErrorResponse;

			this.endingError = this._transloco.translate(status === 429 ? "company.end.later.tooSoon" : "company.person.expired.failed");
		}
	}

	private async _send(): Promise<void> {
		if (await this._answerOf(this.session.submitRegistration())) this._showResult();
		else this.endingError = this.session.error || "";
	}

	private async _work(work: () => Promise<void>): Promise<void> {
		this.isWorking = true;
		this._changes.detectChanges();

		try {
			await work();
		} finally {
			this.isWorking = false;
		}
	}

	private _startOver(): void {
		this.ending = this._found = this._registry = null;
		this._hasSlots = this.isReviewing = this.isInOwners = this.isInPapers = false;
		this.me = "";
		this.papers = this.parts = [];
		this.screen = "opening";
		this.session.startOver();
	}

	/** The session ran out. The page of the links that no longer work sends another one. */
	private _askNewLink(): void {
		const { expiredToken, projectId } = this.session;

		this.session.expiredToken = "";
		void this._router.navigate(["/company/link", projectId], { replaceUrl: true, state: { token: expiredToken } });
	}
}
