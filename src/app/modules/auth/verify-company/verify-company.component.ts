import { CommonModule } from "@angular/common";
import { ChangeDetectorRef, Component, inject, OnDestroy, OnInit } from "@angular/core";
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
} from "./company-flow";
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
import { base64Of } from "./paper-file";
import { Contact, isContact, OwnersAction, ownersSeal, signerOf } from "./owners-flow";
import { OwnersPageComponent } from "./owners-page.component";
import { OwnersEngine, OwnersSession } from "./owners-session";
import { CompanyBefore } from "./person-flow";
import { nextPaper, Paper, PaperAction, PaperDifference, papersFrom, papersSeal } from "./papers-flow";
import { PapersPageComponent } from "./papers-page.component";
import { PapersSession } from "./papers-session";

/** The steps that only today's pages have for now. */
const ON_TODAYS_PAGES = new Set<BusinessScreen>(["submitted"]);
/** These steps lead themselves. The session only opens them. */
const LED_HERE = new Set<BusinessScreen>(["documents", "representatives", "review"]);

/** The new company, papers and owners steps on today's engine: `/company/:projectId`. The next steps open on today's pages. */
@Component({
	selector: "verify-company",
	standalone: true,
	imports: [CommonModule, CompanyPageComponent, OwnersPageComponent, PapersPageComponent],
	providers: [VerifyBusinessSessionService],
	template: `
		<owners-page
			*ngIf="isInOwners; else before"
			[busy]="ownersStep.isBusy"
			[color]="session.rawBranding['buttonColor']"
			[draft]="draft"
			[error]="session.error || ''"
			[failed]="ownersStep.failed"
			[id]="ownersStep.id"
			[inviting]="ownersStep.inviting"
			[kind]="ownersStep.kind"
			[me]="me"
			[canVerify]="!!mine?.kycToken"
			[papers]="papersSeal(papers)"
			[people]="session.representatives"
			[person]="ownersStep.draft"
			[policy]="session.flowPolicy"
			[project]="project"
			[registry]="seenRegistry"
			[reminded]="ownersStep.reminded"
			[screen]="ownersStep.screen"
			[textColor]="session.rawBranding['buttonTextColor']"
			(acted)="actOnOwners($event)"
		></owners-page>
		<ng-template #before>
			<papers-page
				*ngIf="isInPapers; else company"
				[busy]="session.busy"
				[canExplain]="session.flowPolicy.allowPartialSubmissionWithNotes"
				[color]="session.rawBranding['buttonColor']"
				[differences]="papersStep.differences"
				[draft]="draft"
				[error]="session.error || ''"
				[facts]="papersStep.facts"
				[paper]="papersStep.paper"
				[papers]="papers"
				[problem]="papersStep.problem"
				[registry]="seenRegistry"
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
				[color]="session.rawBranding['buttonColor']"
				[countries]="countries"
				[draft]="draft"
				[error]="session.error || ''"
				[project]="project"
				[registry]="seenRegistry"
				[screen]="screen"
				[textColor]="session.rawBranding['buttonTextColor']"
				(acted)="act($event)"
			></company-page>
		</ng-template>
	`,
})
export class VerifyCompanyComponent implements OnInit, OnDestroy {
	/** Whether the chosen country has a registry this project can ask. */
	canLookUp = false;
	countries: string[] = [];
	draft: CompanyDraft = emptyCompany();
	isInOwners = false;
	isInPapers = false;
	/** Whoever is filling this in, among the people. */
	me = "";
	papers: Paper[] = [];
	screen: CompanyScreen = "opening";

	readonly papersSeal = papersSeal;
	readonly session = inject(VerifyBusinessSessionService);

	private _asking: Subscription | null = null;
	private readonly _changes = inject(ChangeDetectorRef);
	private readonly _destroyed = new Subject<void>();
	private _found: RegistryCompany | null = null;
	private _isLeaving = false;
	private _isOpeningPapers = false;
	private _registry: RegistryAnswer = null;
	private readonly _route = inject(ActivatedRoute);
	private readonly _router = inject(Router);
	private readonly _smartLink = inject(SmartLinkRuntimeService, { optional: true });

	private _slots: DocumentSlotFromApi[] = [];
	private readonly _transloco = inject(TranslocoService);

	readonly papersStep = new PapersSession(
		{
			correct: (changes) => this._correct(changes),
			explain: (paper, reason) => this._explain(paper, reason),
			papers: () => this.papers,
			send: (paper, file) => this._sendPaper(paper, file),
		},
		(to) => this._leavePapers(to),
	);

	readonly ownersStep = new OwnersSession(this._ownersEngine(), (to) => {
		this.isInOwners = false;

		if (to === "next") this._goOn();
		else this.isInPapers = true;
	});

	get mine(): CompanyRepresentative | null {
		return this.session.representatives.find(({ _id }) => _id === this.me) || null;
	}

	get project(): string {
		return this.session.project?.name?.trim() || "";
	}

	/** A company with another name, or one that the registry says is closed, waits for the reviewer. */
	get seenRegistry(): RegistryAnswer {
		if (this._registry !== "found") return this._registry;

		return this._found?.isActive === false || this._found?.name !== this.draft.name.trim() ? "noAnswer" : "found";
	}

	ngOnInit(): void {
		this.session.changed.pipe(takeUntil(this._destroyed)).subscribe(() => this._follow());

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

				this.session.open(projectId, parseOptionalSdkField(sdkTokenSchema, history.state?.kybRedeemedToken) || token || undefined);
			});
	}

	ngOnDestroy(): void {
		this._asking?.unsubscribe();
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

		if (this.screen === "country" && action === "next") this._readCoverage();

		const canAsk = this.canLookUp && canAskWith(this.draft.taxNumber, this.draft.country);

		this.screen = nextCompanyScreen(this.screen, action, this._registry, canAsk);

		if (this.screen === "lookup") this._lookUp();
		else if (this.screen === "taxNumber" || this.screen === "country") this._forgetRegistry();
		// Going back drops the changes, so the page only shows what the registry said.
		else if (this.screen === "found" && this._found) this.draft = draftFromRegistry(this.draft, this._found);
	}

	private _readCoverage(): void {
		this.canLookUp = false;
		this._asking = this.session.canLookUp(this.draft.country).subscribe((canLookUp) => {
			this.canLookUp = canLookUp;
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
			representative: signerOf(this.session.representatives) || this.draft.representative,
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

		if (this.isInOwners || this.isInPapers || (this.screen !== "opening" && LED_HERE.has(screen))) {
			this._changes.detectChanges();
			return;
		}

		// A request for changes stays on today's pages until the results have their own.
		if (this.session.dossierStatus?.toUpperCase() === "CHANGES_REQUESTED" && LED_HERE.has(screen)) this._goOn();
		else if (LED_HERE.has(screen)) void this._openPapers(screen !== "documents");
		else if (ON_TODAYS_PAGES.has(screen)) this._goOn();
		else if (screen === "loading") this.screen = "opening";
		else if (screen === "upgrade") this._show("unavailable");
		else if (screen === "error") this._show(this.session.canRetry ? "cannotOpen" : "linkOver");
		else if (this.screen === "opening") this._start();

		this._changes.detectChanges();
	}

	/** The engine calls the papers done after the first one, so what is missing decides. */
	private async _openPapers(isPast = false): Promise<void> {
		if (this._isOpeningPapers || this._isLeaving) return;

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
		this._isOpeningPapers = false;
		this.isInPapers = true;
		this._refreshPapers();

		if (isPast && !nextPaper(this.papers)) this._openOwners();
		else this.papersStep.screen = "papers";

		this._changes.detectChanges();
	}

	private _refreshPapers(): void {
		if (this.isInPapers) this.papers = papersFrom(this._slots, this.session.documents, this.session.missingDocumentNotes);
	}

	private _leavePapers(to: "back" | "next"): void {
		if (to === "next") {
			this._openOwners();
			return;
		}

		this.isInPapers = false;
		this.screen = "contact";
	}

	private _openOwners(): void {
		this.me = this._rememberedMe();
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

	private _goOn(): void {
		if (this._isLeaving) return;

		this._isLeaving = true;
		this.isInPapers = false;
		this.screen = "opening";
		void this._router.navigate(["/verify-business", this.session.projectId], {
			queryParams: { token: null },
			queryParamsHandling: "merge",
			replaceUrl: true,
			state: { kybRedeemedToken: this.session.token },
		});
	}
}
