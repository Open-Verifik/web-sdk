import { CommonModule } from "@angular/common";
import { Component, ElementRef, HostListener, inject, OnInit, ViewChild } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";

import { V4TourPageComponent } from "./v4-tour-page.component";
import { TOUR_COLORS, tourSteps, TourStep } from "./v4-tour.data";

/** To the framed page: what to show. From it: the person used a button. */
type TourMessage = { color: string; step: TourStep; type: "v4-tour-show" } | { by: number; type: "v4-tour-moved" };

/**
 * A walk through every v4 page with an invented person: `/v4/tour`. The page itself is drawn in a frame (`?page=1`), so a
 * computer can also show the phone size.
 */
@Component({
	selector: "v4-tour",
	standalone: true,
	imports: [CommonModule, V4TourPageComponent],
	styleUrls: ["./v4-tour.component.scss"],
	template: `
		<v4-tour-page *ngIf="isPage; else outside" [color]="color" [step]="step" (moved)="post(parent, { by: $event, type: 'v4-tour-moved' })"></v4-tour-page>

		<ng-template #outside>
			<div class="tour" [class.is-phone]="isPhone" [class.is-small]="isSmall">
				<div class="tour__stage">
					<iframe #frame title="SmartEnroll v4" [src]="src" (load)="send()"></iframe>
				</div>
				<nav class="tour__bar" aria-label="Tour">
					<button type="button" [disabled]="at === 0" (click)="go(-1)">Back</button>
					<p>
						<strong>{{ at + 1 }} of {{ steps.length }}</strong>
						<span>{{ names[step] }}</span>
					</p>
					<button type="button" class="is-main" (click)="go(1)">{{ at === steps.length - 1 ? "Start over" : "Next" }}</button>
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
						<button type="button" [attr.aria-pressed]="isPhone" (click)="setPhone(true)">Phone</button>
						<button type="button" [attr.aria-pressed]="!isPhone" (click)="setPhone(false)">Computer</button>
					</div>
				</nav>
			</div>
		</ng-template>
	`,
})
export class V4TourComponent implements OnInit {
	@ViewChild("frame") frame?: ElementRef<HTMLIFrameElement>;

	color = TOUR_COLORS[0].color;
	isPage = false;
	isPhone = true;
	isSmall = false;
	src: SafeResourceUrl | null = null;
	step: TourStep = "signup";
	steps: TourStep[] = [];

	readonly colors = TOUR_COLORS;
	readonly parent = window.parent;
	readonly names: Record<TourStep, string> = {
		signup: "Sign up",
		emailCode: "Email code",
		phoneCode: "Phone code",
		consent: "What comes next",
		handoff: "Go on with the phone",
		pick: "Which ID",
		front: "Front of the ID",
		flip: "Turn it over",
		back: "Back of the ID",
		checking: "Reading the ID",
		ocrReview: "Is this right?",
		selfieIntro: "Your face",
		selfie: "Turn your head",
		submitted: "Done",
	};

	private readonly _route = inject(ActivatedRoute);
	private readonly _sanitizer = inject(DomSanitizer);

	get at(): number {
		return Math.max(0, this.steps.indexOf(this.step));
	}

	ngOnInit(): void {
		this.isPage = this._route.snapshot.queryParamMap.get("page") === "1";
		this.isSmall = window.innerWidth < 760;
		this.src = this._sanitizer.bypassSecurityTrustResourceUrl("/v4/tour?page=1");
		this.setPhone(true);
	}

	setPhone(isPhone: boolean): void {
		this.isPhone = isPhone;
		this.steps = tourSteps(isPhone);
		if (!this.steps.includes(this.step)) this.step = "pick";
		this.send();
	}

	go(by: number): void {
		this.step = this.steps[(this.at + by + this.steps.length) % this.steps.length];
		this.send();
	}

	/** Tells the framed page what to show. */
	send(): void {
		this.post(this.frame?.nativeElement.contentWindow, { color: this.color, step: this.step, type: "v4-tour-show" });
	}

	post(target: Window | null | undefined, message: TourMessage): void {
		target?.postMessage(message, window.location.origin);
	}

	@HostListener("window:message", ["$event"])
	onMessage(event: MessageEvent<TourMessage>): void {
		if (event.origin !== window.location.origin) return;

		if (this.isPage && event.data?.type === "v4-tour-show") {
			this.color = event.data.color;
			this.step = event.data.step;
		}
		if (!this.isPage && event.data?.type === "v4-tour-moved") this.go(event.data.by);
	}
}
