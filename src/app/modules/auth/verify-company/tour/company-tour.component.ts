import { CommonModule } from "@angular/common";
import { Component, ElementRef, HostListener, inject, OnInit, ViewChild } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";

import { CompanyAction, CompanyDraft, CompanyScreen, emptyCompany, nextCompanyScreen } from "../company-flow";
import { CompanyPageComponent } from "../company-page.component";
import { CompanyRepresentative } from "../../verify-business/verify-business.types";
import { emptyPerson, OwnersAction, OwnersScreen, PersonDraft } from "../owners-flow";
import { OwnersPageComponent } from "../owners-page.component";
import { Paper, PaperAction, PaperScreen, papersSeal } from "../papers-flow";
import { PapersPageComponent } from "../papers-page.component";
import {
	OwnersTourStep,
	PapersTourStep,
	TOUR_COLORS,
	TOUR_DIFFERENCES,
	TOUR_FACTS,
	TOUR_ME,
	TOUR_PAGES,
	TOUR_PROJECT,
	TOUR_STEPS,
	tourDraft,
	tourPapers,
	tourPeople,
	tourPerson,
	tourRegistry,
	TourStep,
} from "./company-tour.data";

/** To the framed page: what to show. From it: where the person went. */
type TourMessage = { at: number; color: string; type: "company-tour-show" } | { at: number; type: "company-tour-moved" };

/**
 * A walk through the new company pages with an invented company: `/company/tour`. The page is drawn in a frame
 * (`?page=1`), so a computer can also show the phone size. Nothing here reaches the API.
 */
@Component({
	selector: "company-tour",
	standalone: true,
	imports: [CommonModule, CompanyPageComponent, OwnersPageComponent, PapersPageComponent],
	styleUrls: ["./company-tour.component.scss"],
	template: `
		<ng-container *ngIf="isPage; else outside">
			<owners-page
				*ngIf="ownersStep as step; else before"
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
					[color]="color"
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
					[color]="color"
					[draft]="draft"
					[project]="project"
					[registry]="registry"
					[screen]="companyScreen"
					(acted)="act($event)"
				></company-page>
			</ng-template>
		</ng-container>

		<ng-template #outside>
			<div class="tour" [class.is-phone]="isPhone" [class.is-small]="isSmall">
				<div class="tour__stage">
					<iframe #frame title="SmartBusiness" [src]="src" (load)="send()"></iframe>
				</div>
				<nav class="tour__bar" aria-label="Tour">
					<button type="button" [disabled]="at === 0" (click)="go(at - 1)">Back</button>
					<p aria-live="polite">
						<strong>{{ at + 1 }} of {{ steps.length }}</strong>
						<span>{{ step.name }}</span>
					</p>
					<button type="button" class="is-main" (click)="go(at + 1)">
						{{ at === steps.length - 1 ? "Start over" : "Next" }}
					</button>
					<div class="tour__colors" role="group" aria-label="Brand color">
						<button
							*ngFor="let option of colors"
							type="button"
							[attr.aria-label]="option.name"
							[attr.aria-pressed]="option.color === color"
							[style.background]="option.color"
							(click)="color = option.color; send()"
						></button>
					</div>
					<div class="tour__sizes" role="group" aria-label="Screen size" *ngIf="!isSmall">
						<button type="button" [attr.aria-pressed]="isPhone" (click)="isPhone = true">Phone</button>
						<button type="button" [attr.aria-pressed]="!isPhone" (click)="isPhone = false">Computer</button>
					</div>
				</nav>
			</div>
		</ng-template>
	`,
})
export class CompanyTourComponent implements OnInit {
	@ViewChild("frame") frame?: ElementRef<HTMLIFrameElement>;

	at = 0;
	color = TOUR_COLORS[0].color;
	draft: CompanyDraft = emptyCompany();
	papers: Paper[] = tourPapers(0);
	isPage = false;
	people: CompanyRepresentative[] = [];
	person: PersonDraft = emptyPerson();
	isPhone = true;
	isSmall = false;
	src: SafeResourceUrl | null = null;

	readonly colors = TOUR_COLORS;
	readonly differences = TOUR_DIFFERENCES;
	readonly facts = TOUR_FACTS;
	readonly invited = tourPeople(TOUR_STEPS.findIndex((step) => "owners" in step && step.owners === "links"))
		.map(({ _id }) => _id || "")
		.filter((id) => id !== TOUR_ME);
	readonly me = TOUR_ME;
	readonly none = [];
	readonly pages = TOUR_PAGES;
	readonly papersSeal = papersSeal;
	readonly project = TOUR_PROJECT;
	readonly steps = TOUR_STEPS;

	private readonly _route = inject(ActivatedRoute);
	private readonly _sanitizer = inject(DomSanitizer);

	get registry() {
		return tourRegistry(this.at);
	}

	get companyScreen(): CompanyScreen {
		return "screen" in this.step ? this.step.screen : "start";
	}

	get ownersStep(): OwnersTourStep | null {
		return "owners" in this.step ? this.step : null;
	}

	get papersStep(): PapersTourStep | null {
		return "paper" in this.step ? this.step : null;
	}

	get step(): TourStep {
		return this.steps[this.at];
	}

	ngOnInit(): void {
		this.isPage = this._route.snapshot.queryParamMap.get("page") === "1";
		this.isSmall = window.innerWidth < 760;
		this.src = this._sanitizer.bypassSecurityTrustResourceUrl("/company/tour?page=1");
	}

	/** The page's own buttons lead where they will in the real flow. */
	act(action: CompanyAction): void {
		const from = this.companyScreen;
		const answer = from === "lookup" ? "found" : this.registry;
		const screen = nextCompanyScreen(from, action, answer);

		// The last screen of this step opens the next one.
		if (from === "contact" && action === "next") this._move((this.at + 1) % this.steps.length);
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
		else if (action.do === "next") this._move((this.at + 1) % this.steps.length);
		else if (from === "papers") this._goTo((step) => "screen" in step && step.screen === "contact");
		else goTo(from === "add" || from === "says" ? "papers" : from === "differs" ? "says" : "add");
	}

	actOnOwners(action: OwnersAction): void {
		const from = this.ownersStep?.owners;
		const goTo = (owners: OwnersScreen, isMe = false) =>
			this._goTo((step) => "owners" in step && step.owners === owners && (owners !== "person" || (step.kind === "me") === isMe));

		if (action.do === "iSign" || action.do === "otherSigns") goTo("person", true);
		else if (action.do === "add" || action.do === "edit") goTo("person");
		else if (action.do === "save" || action.do === "remove" || action.do === "change") goTo("owners");
		else if (action.do === "contact") goTo("links");
		else if (action.do === "send" || action.do === "later" || action.do === "remind") goTo("live");
		else if (action.do === "next") from === "owners" ? goTo("links") : this._move((this.at + 1) % this.steps.length);
		else if (from === "person") goTo(this.people.length ? "owners" : "sign");
		else if (from === "sign" || from === "owners") this._goTo((step) => "sent" in step && step.sent === 2);
		else goTo("owners");
	}

	go(to: number): void {
		this.at = (to + this.steps.length) % this.steps.length;
		this.send();
	}

	send(): void {
		this._post(this.frame?.nativeElement.contentWindow, { at: this.at, color: this.color, type: "company-tour-show" });
	}

	@HostListener("window:message", ["$event"])
	onMessage(event: MessageEvent<TourMessage>): void {
		if (event.origin !== window.location.origin) return;

		if (this.isPage && event.data?.type === "company-tour-show") {
			this.at = event.data.at;
			this.color = event.data.color;
			this.draft = tourDraft(this.at);
			this.papers = tourPapers(this.at);
			this.people = tourPeople(this.at);
			this.person = tourPerson(this.at);
		}
		if (!this.isPage && event.data?.type === "company-tour-moved") this.go(event.data.at);
	}

	private _goTo(is: (step: TourStep) => boolean, isAhead = false): void {
		const ahead = isAhead ? this.steps.findIndex((step, index) => index > this.at && is(step)) : -1;

		this._move(ahead >= 0 ? ahead : this.steps.findIndex(is));
	}

	private _move(at: number): void {
		this._post(window.parent, { at, type: "company-tour-moved" });
	}

	private _post(target: Window | null | undefined, message: TourMessage): void {
		target?.postMessage(message, window.location.origin);
	}
}
