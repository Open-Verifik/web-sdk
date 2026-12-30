import { AfterViewInit, Component, ElementRef, EventEmitter, inject, Injectable, Input, OnChanges, OnDestroy, Output, SkipSelf, TemplateRef, ViewChild } from "@angular/core";

import { TranslocoService } from "@ngneat/transloco";
import { EMPTY } from "rxjs";

import { AppService } from "app/core/services/app.service";
import { DemoService } from "app/modules/demo/demo.service";
import { placeOf, sampleQr } from "../../tour/tour";
import { VerifyScreen } from "../../verify/verify-flow";
import { VerifyV4Component } from "../verify-v4.component";
import { TOUR_FACE, TOUR_ID, TOUR_PERSON, TOUR_PROJECT, TOUR_SCENES, tourFlow, TourStep, V4_STOPS } from "./v4-tour.data";

const SCREENS: Partial<Record<TourStep, VerifyScreen>> = { checking: "reviewFront", pick: "ready" };
const AFTER_CONTACT: TourStep[] = ["consent", "handoff", "pick", "front", "flip", "back", "checking", "ocrReview", "selfieIntro", "selfie", "submitted"];

/** Works in the tour as it does for real: languages, the accepted IDs, the ways to receive the code. */
const ON_THE_PAGE = ".v4-lang, .v4-sheet .v4-options button, .v4-sheet .v4-link, .v4-choices button, .v4-facts button, .human-id-copy-button";
/** Sheets whose buttons ask for the camera or a file. */
const ASKING: TourStep[] = ["cameraBlocked", "trouble"];
const GOES_ON = ".v4-button, .v4-drop, .v4-id, .v4-shutter, .v4-turn";
/** What the page would do with a file, a key or a tap. The tour takes nothing from the person's device. */
const USES = ["change", "click", "drop", "keydown", "submit"];

/** The same service, except that it never asks where the person is. */
const withoutLocation = (service: AppService): AppService =>
	Object.create(service, { geoLocation$: { value: EMPTY }, getLocation: { value: () => undefined } });

/** Nobody is in front of the camera in a tour, so it neither asks for the place nor loads the heavy face models. */
@Injectable()
class TourDemoService extends DemoService {
	override getLocation(): void {}

	override async loadModels(): Promise<void> {}
}

/** One page of the tour: the real v4 page with the invented data. No click reaches the API. */
@Component({
	selector: "v4-tour-page",
	standalone: true,
	imports: [VerifyV4Component],
	providers: [
		{ deps: [[new SkipSelf(), AppService]], provide: AppService, useFactory: withoutLocation },
		{ provide: DemoService, useClass: TourDemoService },
	],
	template: `<verify-v4 [canLeavePage]="canLeave" [colors]="colors" [page]="insert" [side]="side" (pageLeft)="left.emit()"></verify-v4>`,
})
export class V4TourPageComponent implements AfterViewInit, OnChanges, OnDestroy {
	@Input() backgroundStyle = "solid";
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
	/** A button that leads somewhere other than the next page. */
	@Output() went = new EventEmitter<TourStep>();
	@ViewChild(VerifyV4Component) page!: VerifyV4Component;

	private readonly _host: HTMLElement = inject(ElementRef).nativeElement;
	private readonly _transloco = inject(TranslocoService);
	private readonly _flow = tourFlow();
	private _qr = "";

	ngAfterViewInit(): void {
		// Caught on the way down, before the page's own handlers.
		USES.forEach((use) => this._host.addEventListener(use, this._onUse, true));
		setTimeout(() => {
			const { session } = this.page;

			this.page.isTour = true;
			session.projectId = "tour";
			session.countries = [{ country: "Colombia" }, { country: "Mexico" }] as typeof session.countries;
			Object.assign(session.draft, TOUR_PERSON);
			this._show();
		});
		void sampleQr().then((qr) => {
			this._qr = qr;
			if (this.step === "humanId" && this.page.isTour) this._show();
		});
	}

	ngOnChanges(): void {
		if (this.page?.isTour) this._show();
	}

	ngOnDestroy(): void {
		USES.forEach((use) => this._host.removeEventListener(use, this._onUse, true));
	}

	private readonly _onUse = (event: Event): void => {
		const target = event.target as HTMLElement;

		if (this.insert) return;

		const isAsking = ASKING.includes(this.step);
		const button = target.closest("a, button, .v4-drop");
		const isTyping = event.type === "change" && !target.matches("[type=file]");
		const isOtherKey = event.type === "keydown" && !(target.matches(".v4-drop") && ["Enter", " "].includes((event as KeyboardEvent).key));

		if (isTyping || isOtherKey || (event.type === "click" && !button)) return;

		const place = button && event.type !== "submit" ? placeOf(button, this._stop, (key) => this._transloco.translate(key)) : null;

		if (place === "") return;
		if (!place && event.type === "click" && !isAsking && target.closest(ON_THE_PAGE)) return;

		event.preventDefault();
		event.stopPropagation();

		if (!["click", "keydown"].includes(event.type)) return;
		if (place) this.went.emit(place as TourStep);
		else if (target.closest(".v4-square")) this._stop.like ? this.went.emit(this._stop.like) : this.moved.emit(-1);
		else if (target.closest(GOES_ON)) this._stop.next ? this.went.emit(this._stop.next as TourStep) : this.moved.emit(1);
	};

	private get _stop() {
		return V4_STOPS.find(({ id }) => id === this.step) || V4_STOPS[0];
	}

	private _show(): void {
		const { session } = this.page;
		const step = this._stop.like || this.step;
		const done = { status: "validated" };
		const hasId = step === "ocrReview" || step === "selfieIntro" || step === "selfie" || step === "submitted";

		session.project = { ...TOUR_PROJECT, branding: { backgroundStyle: this.backgroundStyle, buttonColor: this.color } } as unknown as typeof session.project;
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
		// Whatever the page before left behind.
		this.page.isSameSideTwice = false;
		session.documentMethod = "scan";
		session.editingContact = false;
		session.errorKey = "";
		session.finalDocumentError = null;
		session.handoffPhase = "qr";
		session.humanId = null;
		session.nameValidationState = "idle";
		session.ocrEditing = false;
		session.otpErrorKey = "";
		session.pending = null;
		session.resendSecondsLeft = 42;
		session.projectFlow = this._flow;
		TOUR_SCENES[this.step]?.(this.page, this._qr);
		session.changed.next();
	}
}
