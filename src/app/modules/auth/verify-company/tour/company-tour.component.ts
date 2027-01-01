import { CommonModule } from "@angular/common";
import { AfterViewChecked, Component, HostListener, inject, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { CompanyAction, CompanyDraft, CompanyScreen, emptyCompany, nextCompanyScreen } from "../company-flow";
import { CompanyPageComponent } from "../company-page.component";
import { CompanyRepresentative } from "../../verify-business/verify-business.types";
import { DEFAULT_BUSINESS_FLOW_POLICY } from "../../verify-business/verify-business-session.service";
import { emptyPerson, OwnersAction, OwnersScreen, PersonDraft } from "../owners-flow";
import { EndingAction, EndingScreen, FilePart, partsOf, pendingPeople } from "../ending-flow";
import { EndingPageComponent } from "../ending-page.component";
import { FinishLater } from "../finish-later";
import { OwnersPageComponent } from "../owners-page.component";
import { PersonAction, PersonScreen } from "../person-flow";
import { PersonPageComponent } from "../person-page.component";
import { PERSON_BUTTONS, wordsBeside } from "../verify-person.component";
import { CompanyShellComponent } from "../company-shell.component";
import { CompanySideComponent } from "../company-side.component";
import { SealKey, SealState } from "../company-flow";
import { V4TourPageComponent } from "../../verify-v4/tour/v4-tour-page.component";
import { Paper, PaperAction, PaperScreen, papersSeal, splitName } from "../papers-flow";
import { PapersPageComponent } from "../papers-page.component";
import { postTour, TOUR_COLORS, TourMessage } from "../../tour/tour";
import { TourFrameComponent } from "../../tour/tour-frame.component";
import {
	COMPANY_BACKDROPS,
	COMPANY_CHAPTERS,
	COMPANY_STOPS,
	EndingTourStep,
	OwnersTourStep,
	PapersTourStep,
	PersonTourStep,
	TOUR_COMPANY_SENT_TO,
	TOUR_CONCERN,
	TOUR_DECIDED,
	TOUR_DIFFERENCES,
	TOUR_FACTS,
	TOUR_EXPIRED,
	TOUR_ME,
	TOUR_OPEN_UNTIL,
	TOUR_OWNER,
	TOUR_PAGES,
	TOUR_PROJECT,
	TOUR_SENT,
	TOUR_STEPS,
	tourDraft,
	tourPapers,
	tourPeople,
	tourPerson,
	tourRegistry,
	TourStep,
} from "./company-tour.data";

/**
 * A walk through the new company pages with an invented company: `/company/tour`. The page is drawn in a frame
 * (`?page=1`), so a computer can also show the phone size. Nothing here reaches the API.
 */
@Component({
	selector: "company-tour",
	standalone: true,
	imports: [
		CommonModule,
		CompanyPageComponent,
		CompanyShellComponent,
		CompanySideComponent,
		EndingPageComponent,
		OwnersPageComponent,
		PapersPageComponent,
		PersonPageComponent,
		TourFrameComponent,
		TranslocoModule,
		V4TourPageComponent,
	],
	providers: [FinishLater],
	styles: [":host { display: block; }"],
	template: `
		<ng-container *ngIf="isPage; else outside">
			<ng-container *ngIf="personStep as step; else notPerson">
				<company-shell
					*ngIf="step.isOnlyLink; else inFile"
					[backgroundStyle]="backdrop"
					[color]="color"
					[project]="project"
					[sub]="
						(step.isCompanys
							? 'company.end.expired.asideSub'
							: step.person === 'replaced'
								? 'company.person.aside.ownerSub'
								: 'company.person.aside.open'
						) | transloco
					"
					[title]="(step.isCompanys ? 'company.end.expired.aside' : 'company.person.aside.owner') | transloco"
				>
					<ng-container *ngTemplateOutlet="onePerson"></ng-container>
				</company-shell>
				<ng-template #inFile>
					<v4-tour-page
						[canLeave]="canLeavePerson"
						[backgroundStyle]="backdrop"
						[color]="color"
						[colors]="buttons"
						country="Colombia"
						[insert]="step.person ? onePerson : null"
						[side]="side"
						[step]="step.camera || 'consent'"
						(left)="actOnPerson({ do: 'back' })"
						(moved)="turn($event)"
					></v4-tour-page>
				</ng-template>
				<ng-template #side>
					<company-side
						[backgroundStyle]="backdrop"
						[color]="color"
						country="Colombia"
						[isOnlyWide]="step.camera === 'front' || step.camera === 'selfie'"
						[name]="draft.name"
						[project]="project"
						[representative]="step.isMe ? draft.representative : ''"
						[seals]="personSeals"
						[sheets]="step.isMe ? ['record', 'papers', 'owners'] : []"
						[showsSeals]="!!step.isMe"
						[sub]="words[1] | transloco: { name: personName.split(' ')[0], project: project }"
						[taxNumber]="draft.taxNumber"
						[title]="words[0] | transloco: { name: personName.split(' ')[0], project: project }"
					></company-side>
				</ng-template>
				<ng-template #onePerson>
					<person-page
						*ngIf="step.person as screen"
						[by]="step.isMe ? '' : 'Maria'"
						[canReturn]="!!step.isMe"
						[company]="draft.name"
						[confirmedShare]="step.isMe ? null : owner.share"
						[expiredAt]="expiredAt"
						[isMe]="!!step.isMe"
						[name]="personName"
						[project]="project"
						[screen]="screen"
						[sentTo]="step.isCompanys ? companySentTo : owner.sentTo"
						[share]="owner.share"
						(acted)="actOnPerson($event)"
					></person-page>
				</ng-template>
			</ng-container>
		</ng-container>
		<ng-template #notPerson>
			<ending-page
				*ngIf="endingStep as step; else notEnding"
				[asked]="asked"
				[canLeave]="true"
				[backgroundStyle]="backdrop"
				[color]="color"
				[decidedAt]="decidedAt"
				[draft]="draft"
				[openUntil]="openUntil"
				[parts]="parts"
				[pending]="pending"
				[project]="project"
				[representative]="draft.representative"
				[screen]="step.ending"
				[sentAt]="sentAt"
				[sentTo]="companySentTo"
				[sheets]="['record', 'papers', 'owners']"
				(acted)="actOnEnding($event)"
			></ending-page>
		</ng-template>
		<ng-template #notEnding>
			<owners-page
				*ngIf="ownersStep as step; else before"
				[canVerify]="true"
				[backgroundStyle]="backdrop"
				[color]="color"
				[draft]="draft"
				[inviting]="invited"
				[kind]="step.kind || 'owner'"
				[me]="me"
				[papers]="papersSeal(papers)"
				[people]="people"
				[person]="person"
				[project]="project"
				[registry]="registry"
				[screen]="step.owners"
				(acted)="actOnOwners($event)"
			></owners-page>
			<ng-template #before>
				<papers-page
					*ngIf="papersStep as step; else company"
					[canExplain]="true"
					[backgroundStyle]="backdrop"
					[color]="color"
					[concern]="concern"
					[differences]="differences"
					[draft]="draft"
					[facts]="facts"
					[pages]="step.paper === 'pages' ? pages : none"
					[paper]="papers[0]"
					[papers]="papers"
					[problem]="step.problem || null"
					[project]="project"
					[registry]="registry"
					[screen]="step.paper"
					(acted)="actOnPapers($event)"
				></papers-page>
			</ng-template>
			<ng-template #company>
				<company-page
					[backgroundStyle]="backdrop"
					[color]="color"
					[draft]="draft"
					[project]="project"
					[registry]="registry"
					[screen]="companyScreen"
					(acted)="act($event)"
				></company-page>
			</ng-template>
		</ng-template>

		<ng-template #outside>
			<tour-frame path="/company/tour" [backdrops]="backdrops" title="SmartBusiness" [chapters]="chapters" [stops]="stops"></tour-frame>
		</ng-template>
	`,
})
export class CompanyTourComponent implements AfterViewChecked, OnInit {
	at = 0;
	backdrop = "scene";
	color = TOUR_COLORS[0].color;
	draft: CompanyDraft = emptyCompany();
	papers: Paper[] = tourPapers(0);
	isPage = false;
	parts: FilePart[] = [];
	people: CompanyRepresentative[] = [];
	person: PersonDraft = emptyPerson();

	readonly backdrops = COMPANY_BACKDROPS;
	readonly buttons = PERSON_BUTTONS;
	readonly companySentTo = TOUR_COMPANY_SENT_TO;
	readonly decidedAt = TOUR_DECIDED;
	readonly openUntil = TOUR_OPEN_UNTIL;
	readonly sentAt = TOUR_SENT;
	readonly concern = TOUR_CONCERN;
	readonly differences = TOUR_DIFFERENCES;
	readonly expiredAt = TOUR_EXPIRED;
	readonly owner = TOUR_OWNER;
	readonly facts = TOUR_FACTS;
	readonly invited = tourPeople(TOUR_STEPS.findIndex((step) => "owners" in step && step.owners === "links"))
		.map(({ _id }) => _id || "")
		.filter((id) => id !== TOUR_ME);
	readonly me = TOUR_ME;
	readonly none = [];
	readonly pages = TOUR_PAGES;
	readonly papersSeal = papersSeal;
	readonly project = TOUR_PROJECT;
	readonly chapters = COMPANY_CHAPTERS;
	readonly steps = TOUR_STEPS;
	readonly stops = COMPANY_STOPS;

	private _drawing = "";
	private readonly _route = inject(ActivatedRoute);
	private readonly _later = inject(FinishLater);
	private readonly _transloco = inject(TranslocoService);

	get registry() {
		return tourRegistry(this.at);
	}

	get companyScreen(): CompanyScreen {
		return "screen" in this.step ? this.step.screen : "start";
	}

	get asked(): Paper[] {
		return this.papers.filter(({ state }) => state === "asked");
	}

	get pending(): string[] {
		return pendingPeople(this.people, DEFAULT_BUSINESS_FLOW_POLICY);
	}

	get endingStep(): EndingTourStep | null {
		return "ending" in this.step ? this.step : null;
	}

	get ownersStep(): OwnersTourStep | null {
		return "owners" in this.step ? this.step : null;
	}

	get papersStep(): PapersTourStep | null {
		return "paper" in this.step ? this.step : null;
	}

	get personStep(): PersonTourStep | null {
		return "person" in this.step ? this.step : null;
	}

	get personName(): string {
		return this.personStep?.isMe ? this.draft.representative : this.owner.name;
	}

	get canLeavePerson(): boolean {
		const { person } = this.personStep || {};

		return ["declined", "otherShare", "share", "stranger", "you"].includes(person || "");
	}

	get personSeals(): Partial<Record<SealKey, SealState>> {
		const { isMe, person } = this.personStep || {};
		const mine: Partial<Record<SealKey, SealState>> =
			person === "passed" ? { you: "done" } : person === "received" ? { you: "waiting" } : {};

		return isMe ? { company: "done", owners: "waiting", papers: "waiting", ...mine } : mine;
	}

	get words(): [string, string] {
		return wordsBeside(this.personStep?.person || null, !!this.personStep?.isMe);
	}

	get step(): TourStep {
		return this.steps[this.at];
	}

	ngOnInit(): void {
		this.isPage = this._route.snapshot.queryParamMap.get("page") === "1";
		this._later.asked.subscribe(() => this.actOnEnding({ do: "later" }));
		if (this.isPage) postTour(window.parent, { type: "tour-ready" });
	}

	/** The page's own buttons lead where they will in the real flow. */
	act(action: CompanyAction): void {
		const from = this.companyScreen;
		const answer = from === "lookup" ? "found" : this.registry;
		const screen = nextCompanyScreen(from, action, answer);

		// The last screen of this step opens the next one.
		if (from === "contact" && action === "next") this.turn(1);
		else this._goTo((step) => "screen" in step && step.screen === screen, action !== "back");
	}

	actOnPapers(action: PaperAction): void {
		const from = this.papersStep?.paper;
		const goTo = (paper: PaperScreen, isAhead = false) => this._goTo((step) => "paper" in step && step.paper === paper, isAhead);

		if (action.do === "problem") this._goTo((step) => "problem" in step && step.problem === "broken");
		else if (action.do === "send" || action.do === "retry") goTo("sending");
		else if (action.do === "without" || action.do === "pages" || action.do === "add") goTo(action.do);
		else if (action.do === "other") goTo("add");
		else if (action.do === "answer" || action.do === "explain") goTo("papers", true);
		else if (action.do === "next") this.turn(1);
		else if (from === "papers") this._goTo((step) => "screen" in step && step.screen === "contact");
		else goTo(from === "add" || from === "says" ? "papers" : from === "differs" ? "says" : "add");
	}

	actOnOwners(action: OwnersAction): void {
		const from = this.ownersStep?.owners;
		const goTo = (owners: OwnersScreen, isMe = false) =>
			this._goTo((step) => "owners" in step && step.owners === owners && (owners !== "person" || (step.kind === "me") === isMe));

		if (action.do === "verifyMe") this._goTo((step) => "person" in step && !!step.isMe);
		else if (action.do === "iSign" || action.do === "otherSigns") goTo("person", true);
		else if (action.do === "add" || action.do === "edit") goTo("person");
		else if (action.do === "save" || action.do === "remove" || action.do === "change") goTo("owners");
		else if (action.do === "contact") goTo("links");
		else if (action.do === "send" || action.do === "later" || action.do === "remind") goTo("live");
		else if (action.do === "next")
			from === "owners" ? goTo("links") : this._goTo((step) => "ending" in step && step.ending === "review");
		else if (from === "person") goTo(this.people.length ? "owners" : "sign");
		else if (from === "sign" || from === "owners") this._goTo((step) => "sent" in step && step.sent === 2);
		else goTo("owners");
	}

	actOnEnding(action: EndingAction): void {
		const from = this.endingStep?.ending;
		const goTo = (ending: EndingScreen) => this._goTo((step) => "ending" in step && step.ending === ending);
		const isLive = (step: TourStep) => "owners" in step && step.owners === "live" && step.kyc[0] === "COMPLETED";

		if (action.do === "send") goTo("inReview");
		else if (action.do === "link") goTo("saved");
		else if (action.do === "later") goTo("later");
		else if (action.do === "another") this._move(0);
		else if (action.do === "fix") this._goTo((step) => "paper" in step && step.paper === "add");
		else if (action.do === "who" || action.do === "goOn") this._goTo(isLive);
		else if (action.do === "leave") this.turn(1);
		else if (action.do === "stay") from === "review" ? this._goTo(isLive) : goTo("review");
		else if (action.do === "open") {
			if (action.part === "company") this._goTo((step) => "screen" in step && step.screen === "fix");
			else if (action.part === "papers") this._goTo((step) => "sent" in step && step.sent === 2);
			else this._goTo(isLive);
		}
	}

	actOnPerson(action: PersonAction): void {
		const { isMe, person: from } = this.personStep || {};
		const goTo = (person: PersonScreen) => this._goTo((step) => "person" in step && step.person === person && !step.isMe);

		if (action.do === "agree") {
			const camera = window.innerWidth < 760 ? "front" : "handoff";

			isMe ? this._goTo((step) => "person" in step && step.camera === camera) : goTo("passed");
		} else if (action.do === "next") goTo(from === "start" ? "share" : "you");
		else if (action.do === "share") goTo("you");
		else if (action.do === "deny") goTo("told");
		else if (action.do === "decline") goTo("declined");
		else if (action.do === "renew") goTo("renewed");
		else if (action.do === "stranger" || action.do === "otherShare") goTo(action.do);
		else if (action.do === "return") this.turn(1);
		else if (action.do === "back" && isMe) this._goTo((step) => "owners" in step && step.owners === "live");
		else if (action.do === "back")
			goTo(from === "declined" ? "you" : from === "otherShare" ? "share" : from === "you" ? "share" : "start");
	}

	/** Only once the stop is really drawn. */
	ngAfterViewChecked(): void {
		if (!this._drawing) return;

		postTour(window.parent, { at: this._drawing, type: "tour-shown" });
		this._drawing = "";
	}

	/** To the page that many places from here. */
	turn(by: number): void {
		postTour(window.parent, { to: by, type: "tour-moved" });
	}

	@HostListener("window:verifik-tour", ["$event.detail"])
	onMessage(data: TourMessage): void {
		if (!this.isPage || data.type !== "tour-show") return;

		this.at = Math.max(0, this.steps.findIndex(({ name }) => name === data.at));
		this.backdrop = data.backdrop;
		this.color = data.color;
		this._drawing = data.at;
		this.draft = tourDraft(this.at);
		this.papers = tourPapers(this.at);
		this.people = tourPeople(this.at);
		this.person = tourPerson(this.at);
		this._later.isOffered = !!this.papersStep || !!this.ownersStep || this.endingStep?.ending === "review";
		this.parts = partsOf({
			company: { name: this.draft.name, state: "done" },
			me: TOUR_ME,
			nameOfPaper: ({ name, nameKey }) => splitName(nameKey ? this._transloco.translate(nameKey) : name).title,
			needsPeople: false,
			papers: this.papers,
			people: this.people,
			policy: DEFAULT_BUSINESS_FLOW_POLICY,
			project: TOUR_PROJECT,
		});
	}

	private _goTo(is: (step: TourStep) => boolean, isAhead = false): void {
		const ahead = isAhead ? this.steps.findIndex((step, index) => index > this.at && is(step)) : -1;

		this._move(ahead >= 0 ? ahead : this.steps.findIndex(is));
	}

	private _move(at: number): void {
		postTour(window.parent, { to: this.steps[at].name, type: "tour-moved" });
	}
}
