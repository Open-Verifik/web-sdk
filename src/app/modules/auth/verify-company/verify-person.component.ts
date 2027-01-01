import { CommonModule } from "@angular/common";
import { HttpClient } from "@angular/common/http";
import { ChangeDetectorRef, Component, inject, OnDestroy, ViewChild } from "@angular/core";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import { Subject, takeUntil } from "rxjs";

import { environment } from "environments/environment";
import { VerifySessionService } from "../verify/verify-session.service";
import { VerifyV4Component } from "../verify-v4/verify-v4.component";
import { SealKey, SealState } from "./company-flow";
import { countryCode } from "./company-profile";
import { pictureOf } from "./company-scene";
import { CompanyShellComponent } from "./company-shell.component";
import { CompanySideComponent } from "./company-side.component";
import { nameOfCountry } from "./company-words";
import { asksShare, CompanyBefore, Denial, PersonAction, PersonAnswer, PersonScreen, personScreen } from "./person-flow";
import { PersonPageComponent } from "./person-page.component";

/** Yellow is where the person acts, as in the rest of the company's flow. */
export const PERSON_BUTTONS = { "--button": "#ffd23f", "--button-deep": "#f7c61f", "--on-button": "#0c0a08" };

/** Long enough to see the seal land. The company's file then opens by itself. */
const SEAL_MS = 2600;

/** The title and the line under it, beside the page. */
export const wordsBeside = (screen: PersonScreen | null, isMe: boolean): [string, string] => {
	if (screen === "told") return ["company.person.told.title", "company.person.aside.told"];
	if (screen === "passed") return ["company.person.aside.passed", "company.person.aside.passedSub"];
	if (screen === "received" || screen === "failed") return ["company.person.aside.received", "company.person.aside.receivedSub"];

	return isMe
		? ["company.person.aside.me", "company.person.aside.meSub"]
		: ["company.person.aside.owner", "company.person.aside.ownerSub"];
};

const HAS_NO_WAY_BACK = new Set<PersonScreen | null>(["start", "told", "passed", "received", "failed", "linkOver", "cannotOpen"]);

/**
 * A person's ID and face inside the company's file: `/company/person/:projectId`. SmartEnroll v4 does the camera, the ID
 * and the phone's code. These pages say why it's needed, ask for consent and tell how it ended.
 */
@Component({
	selector: "verify-person",
	standalone: true,
	host: { style: "display: block; width: 100%" },
	imports: [CommonModule, CompanyShellComponent, CompanySideComponent, PersonPageComponent, TranslocoModule, VerifyV4Component],
	template: `
		<verify-v4
			*ngIf="hasLink; else noLink"
			entryPath="company/person"
			[canLeavePage]="canGoBack"
			[colors]="buttons"
			[page]="screen ? page : null"
			[side]="side"
			(pageLeft)="act({ do: 'back' })"
		></verify-v4>

		<ng-template #side>
			<company-side
				[backgroundStyle]="session?.project?.branding?.backgroundStyle || null"
				[color]="session?.project?.branding?.buttonColor || null"
				[country]="country"
				[isOnlyWide]="v4?.layout === 'camera'"
				[name]="person?.companyName || ''"
				[picture]="picture"
				[project]="project"
				[representative]="company?.representative || ''"
				[seals]="seals"
				[sheets]="company?.sheets || []"
				[showsSeals]="!!company"
				[sub]="words[1] | transloco: { name: firstName, project: project }"
				[taxNumber]="person?.taxNumber || ''"
				[textColor]="session?.project?.branding?.buttonTextColor || null"
				[title]="words[0] | transloco: { name: firstName, project: project }"
			></company-side>
		</ng-template>

		<ng-template #page>
			<person-page
				*ngIf="screen"
				[busy]="isBusy"
				[by]="isMe ? '' : person?.invitedBy || ''"
				[canReturn]="!!company"
				[company]="person?.companyName || ''"
				[confirmedShare]="confirmedShare"
				[error]="error"
				[hasFace]="session?.settings?.liveness !== 'skip'"
				[hasId]="session?.settings?.document !== 'skip'"
				[isMe]="isMe"
				[isPhoneOfComputer]="!!session?.isMobileHandoff"
				[name]="person?.fullName || ''"
				[privacyUrl]="session?.project?.privacyUrl || ''"
				[project]="project"
				[screen]="screen"
				[share]="person?.share || 0"
				(acted)="act($event)"
			></person-page>
		</ng-template>

		<ng-template #noLink>
			<company-shell [title]="'company.linkOver.title' | transloco"><person-page screen="linkOver"></person-page></company-shell>
		</ng-template>
	`,
})
export class VerifyPersonComponent implements OnDestroy {
	/** What the company's own page left for this one. A link from a message has nothing. */
	readonly company: CompanyBefore | null = history.state?.company || null;
	readonly hasLink: boolean;

	readonly buttons = PERSON_BUTTONS;
	error = "";
	isBusy = false;
	screen: PersonScreen | null = null;
	v4?: VerifyV4Component;

	private readonly _changes = inject(ChangeDetectorRef);
	private readonly _gone = new Subject<void>();
	private readonly _http = inject(HttpClient);
	private readonly _route = inject(ActivatedRoute);
	private readonly _router = inject(Router);
	private readonly _transloco = inject(TranslocoService);
	private _hasBegun = false;
	private _intro: PersonScreen | null = null;
	private _leaving: ReturnType<typeof setTimeout> | null = null;

	constructor() {
		this.hasLink = Boolean(history.state?.kybRedeemedToken || this._route.snapshot.queryParamMap.get("token"));
	}

	@ViewChild(VerifyV4Component) set engine(v4: VerifyV4Component | undefined) {
		if (!v4 || this.v4) return;

		this.v4 = v4;
		// The project's own page is for its customers' sign-up, not for a person of a company.
		// The engine starts counting down to it before it says that anything changed.
		v4.session.hasReturnTo = true;
		if (this.company?.language) v4.session.selectLanguage(this.company.language);
		v4.session.changed.pipe(takeUntil(this._gone)).subscribe(() => this._follow());
	}

	get session(): VerifySessionService | undefined {
		return this.v4?.session;
	}

	get person(): VerifySessionService["repContext"] {
		return this.session?.repContext || null;
	}

	get country(): string {
		return nameOfCountry(countryCode(this.person?.country), this._transloco.getActiveLang());
	}

	get picture(): string {
		return pictureOf(this.session?.project?.branding);
	}

	get project(): string {
		return this.session?.project?.name?.trim() || "";
	}

	get firstName(): string {
		return (this.person?.firstName || this.person?.fullName || "").trim().split(/\s+/)[0] || "";
	}

	/** Whoever is filling the company in, here or on the phone that took over. */
	get isMe(): boolean {
		return !!this.company || !!this.person?.isPrimary;
	}

	get canGoBack(): boolean {
		if (!this.screen || HAS_NO_WAY_BACK.has(this.screen)) return false;

		return this.screen !== "you" || !this.isMe || !!this.company;
	}

	/** The share they confirmed, or the one they gave. */
	get confirmedShare(): number | null {
		const { answer, companyShare, statedShare } = this.person?.ownAnswer || {};

		if (answer === "confirmed") return companyShare ?? null;

		return answer === "different_share" ? (statedShare ?? null) : null;
	}

	get seals(): Partial<Record<SealKey, SealState>> {
		const mine: SealState | null = this.screen === "passed" ? "done" : this.screen === "received" ? "waiting" : null;

		return { ...this.company?.seals, ...(mine ? { you: mine } : {}) };
	}

	get words(): [string, string] {
		return wordsBeside(this.screen, this.isMe);
	}

	ngOnDestroy(): void {
		if (this._leaving) clearTimeout(this._leaving);
		this._gone.next();
		this._gone.complete();
	}

	act(action: PersonAction): void {
		this.error = "";

		switch (action.do) {
			case "agree":
				return this._agree();
			case "back":
				return this._back();
			case "decline":
				return this._show("declined");
			case "deny":
				return this._answer({ answer: action.answer }, "told");
			case "ids":
				return this.session?.openSheet("acceptedIds");
			case "next":
				if (this.screen === "share") return this._answer({ answer: "confirmed" }, "you");

				return this._show(asksShare(this.person?.share || 0, this.person?.ownAnswer) ? "share" : "you");
			case "otherShare":
			case "stranger":
				return this._show(action.do);
			case "retry":
				return window.location.reload();
			case "return":
				return this._return();
			case "share":
				return this._answer({ answer: "different_share", share: action.share }, "you");
		}
	}

	private _back(): void {
		if (this.screen === "you" && this.isMe) this._return();
		else if (this.screen === "declined") this._show("you");
		else if (this.screen === "otherShare") this._show("share");
		else this._show("start");
	}

	/** The engine opens these people at the camera, so it's taken back to the question they just answered. */
	private _agree(): void {
		const { session } = this;

		if (!session) return;

		this._hasBegun = true;
		this._intro = null;
		if (session.screen !== "consent") {
			session.history = [];
			session.screen = "consent";
		}
		session.agree();
	}

	private _answer(answer: { answer: Denial | "confirmed" | "different_share"; share?: number }, next: PersonScreen): void {
		this.isBusy = true;
		this._http
			.post<{ data?: { ownAnswer?: PersonAnswer } }>(
				`${environment.apiUrl}/v2/business-registrations/rep-kyc/${encodeURIComponent(this.session?.token || "")}/answer`,
				answer,
			)
			.pipe(takeUntil(this._gone))
			.subscribe({
				error: () => {
					this.isBusy = false;
					this.error = "verifyBusiness.errNotSaved";
					this._changes.detectChanges();
				},
				next: ({ data }) => {
					this.isBusy = false;
					if (this.person && data?.ownAnswer) this.person.ownAnswer = data.ownAnswer;
					this._show(next);
				},
			});
	}

	private _show(screen: PersonScreen): void {
		this._intro = screen;
		this._follow();
	}

	private _follow(): void {
		const { session } = this;

		if (!session) return;

		if (session.registration?.documentValidation) this._hasBegun = true;

		const before = this.screen;

		this.screen = personScreen({
			hasBegun: this._hasBegun,
			intro: this._intro,
			isMe: this.isMe,
			isPhoneOfComputer: session.isMobileHandoff,
			problem: session.personProblem,
			screen: session.screen,
			status: session.registration?.status,
			wasRefused: !!session.finalDocumentError,
		});
		if (this.screen === "passed" && before !== "passed" && this.company && !this._leaving) {
			this._leaving = setTimeout(() => this._return(), SEAL_MS);
		}
		this._changes.detectChanges();
	}

	private _return(): void {
		if (!this.company) return;

		void this._router.navigate(["/company", this._route.snapshot.paramMap.get("projectId")], {
			replaceUrl: true,
			state: { kybRedeemedToken: this.company.token },
		});
	}
}
