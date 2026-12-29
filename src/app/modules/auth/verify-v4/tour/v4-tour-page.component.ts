import { AfterViewInit, Component, ElementRef, EventEmitter, inject, Input, OnChanges, OnDestroy, Output, TemplateRef, ViewChild } from "@angular/core";

import { VerifyScreen } from "../../verify/verify-flow";
import { VerifyV4Component } from "../verify-v4.component";
import { TOUR_FACE, TOUR_ID, TOUR_PERSON, TOUR_PROJECT, tourFlow, TourStep } from "./v4-tour.data";

const SCREENS: Partial<Record<TourStep, VerifyScreen>> = { checking: "reviewFront", pick: "ready" };
const AFTER_CONTACT: TourStep[] = ["consent", "handoff", "pick", "front", "flip", "back", "checking", "ocrReview", "selfieIntro", "selfie", "submitted"];

/** Works in the tour as it does for real: languages, the accepted IDs, the ways to receive the code. */
const ON_THE_PAGE = ".v4-lang, .v4-sheet, .v4-asks button, .v4-choices button";
const GOES_ON = ".v4-button, .v4-id, .v4-shutter, .v4-turn";

/** One page of the tour: the real v4 page with the invented data. No click reaches the API. */
@Component({
	selector: "v4-tour-page",
	standalone: true,
	imports: [VerifyV4Component],
	template: `<verify-v4 [canLeavePage]="canLeave" [colors]="colors" [page]="insert" [side]="side" (pageLeft)="left.emit()"></verify-v4>`,
})
export class V4TourPageComponent implements AfterViewInit, OnChanges, OnDestroy {
	/** Where the document on the page comes from. */
	@Input() country = "Mexico";
	@Input() canLeave = false;
	@Input() color = "";
	@Input() colors: VerifyV4Component["colors"] = {};
	/** Another flow's own page in place of this one's. Its buttons are its own. */
	@Input() insert: TemplateRef<unknown> | null = null;
	@Input() side: TemplateRef<unknown> | null = null;
	@Input() step: TourStep = "signup";
	@Output() left = new EventEmitter<void>();
	@Output() moved = new EventEmitter<number>();
	@ViewChild(VerifyV4Component) page!: VerifyV4Component;

	private readonly _host: HTMLElement = inject(ElementRef).nativeElement;

	ngAfterViewInit(): void {
		// Caught on the way down, before the page's own handlers.
		this._host.addEventListener("click", this._onUse, true);
		this._host.addEventListener("submit", this._onUse, true);
		setTimeout(() => {
			const { session } = this.page;

			this.page.isTour = true;
			session.projectId = "tour";
			session.projectFlow = tourFlow();
			session.countries = [{ country: "Colombia" }, { country: "Mexico" }] as typeof session.countries;
			Object.assign(session.draft, TOUR_PERSON);
			this._show();
		});
	}

	ngOnChanges(): void {
		if (this.page?.isTour) this._show();
	}

	ngOnDestroy(): void {
		this._host.removeEventListener("click", this._onUse, true);
		this._host.removeEventListener("submit", this._onUse, true);
	}

	private readonly _onUse = (event: Event): void => {
		const target = event.target as HTMLElement;

		if (this.insert) return;

		if (event.type === "click" && (target.closest(ON_THE_PAGE) || !target.closest("a, button, .v4-drop"))) return;

		event.preventDefault();
		event.stopPropagation();

		if (event.type === "submit") return;
		if (target.closest(".v4-square")) this.moved.emit(-1);
		else if (target.closest(GOES_ON)) this.moved.emit(1);
	};

	private _show(): void {
		const { session } = this.page;
		const { step } = this;
		const done = { status: "validated" };
		const hasId = step === "ocrReview" || step === "selfieIntro" || step === "selfie" || step === "submitted";

		session.project = { ...TOUR_PROJECT, branding: { buttonColor: this.color } } as unknown as typeof session.project;
		session.screen = SCREENS[step] || (step as VerifyScreen);
		session.busy = step === "checking";
		session.sheet = null;
		session.redirectSeconds = 0;
		session.history = step === "signup" || step === "submitted" ? [] : ["signup"];
		session.country = this.country;
		session.category = "license";
		session.draft.otp = step === "emailCode" ? "4821" : "";
		session.captureSide = step === "back" ? "back" : "front";
		session.ocrFields = Object.keys(TOUR_ID).map((key) => ({
			fallbackLabel: key,
			key,
			labelKey: `verify.ocrField${key.charAt(0).toUpperCase()}${key.slice(1)}`,
		}));
		session.ocrDraft = hasId ? { ...TOUR_ID } : {};
		session.ocrOriginal = { ...session.ocrDraft };
		session.registration = {
			_id: "tour",
			biometricValidation: step === "submitted" ? { _id: "tour" } : undefined,
			documentFace: hasId ? { url: TOUR_FACE } : undefined,
			documentValidation: hasId ? { _id: "tour", status: "ACTIVE" } : undefined,
			email: TOUR_PERSON.email,
			emailValidation: step === "phoneCode" || AFTER_CONTACT.includes(step) ? done : undefined,
			phoneValidation: AFTER_CONTACT.includes(step) ? done : undefined,
			status: step === "submitted" ? "COMPLETED" : "ONGOING",
		};
		session.changed.next();
	}
}
