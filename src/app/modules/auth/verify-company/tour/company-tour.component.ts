import { CommonModule } from "@angular/common";
import { Component, ElementRef, HostListener, inject, OnInit, ViewChild } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";
import { ActivatedRoute } from "@angular/router";

import { CompanyAction, CompanyDraft, CompanyScreen, emptyCompany, nextCompanyScreen } from "../company-flow";
import { CompanyPageComponent } from "../company-page.component";
import { TOUR_COLORS, TOUR_PROJECT, TOUR_STEPS, tourDraft, tourRegistry } from "./company-tour.data";

/** To the framed page: what to show. From it: where the person went. */
type TourMessage = { at: number; color: string; type: "company-tour-show" } | { at: number; type: "company-tour-moved" };

/**
 * A walk through the new company pages with an invented company: `/company/tour`. The page is drawn in a frame
 * (`?page=1`), so a computer can also show the phone size. Nothing here reaches the API.
 */
@Component({
	selector: "company-tour",
	standalone: true,
	imports: [CommonModule, CompanyPageComponent],
	styleUrls: ["./company-tour.component.scss"],
	template: `
		<company-page
			*ngIf="isPage; else outside"
			[color]="color"
			[draft]="draft"
			[project]="project"
			[registry]="registry"
			[screen]="step.screen"
			(acted)="act($event)"
		></company-page>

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
					<button type="button" class="is-main" (click)="go(at + 1)">{{ at === steps.length - 1 ? "Start over" : "Next" }}</button>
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
	isPage = false;
	isPhone = true;
	isSmall = false;
	src: SafeResourceUrl | null = null;

	readonly colors = TOUR_COLORS;
	readonly project = TOUR_PROJECT;
	readonly steps = TOUR_STEPS;

	private readonly _route = inject(ActivatedRoute);
	private readonly _sanitizer = inject(DomSanitizer);

	get registry() {
		return tourRegistry(this.at);
	}

	get step(): (typeof TOUR_STEPS)[number] {
		return this.steps[this.at];
	}

	ngOnInit(): void {
		this.isPage = this._route.snapshot.queryParamMap.get("page") === "1";
		this.isSmall = window.innerWidth < 760;
		this.src = this._sanitizer.bypassSecurityTrustResourceUrl("/company/tour?page=1");
	}

	/** The page's own buttons lead where they will in the real flow. */
	act(action: CompanyAction): void {
		const answer = this.step.screen === "lookup" ? "found" : this.registry;
		const screen: CompanyScreen = nextCompanyScreen(this.step.screen, action, answer);
		const ahead = this.steps.findIndex((step, index) => index > this.at && step.screen === screen);
		const isEnd = this.step.screen === "contact" && action === "next";

		// The last screen of this step opens the ones for when something goes wrong.
		const to = isEnd ? this.at + 1 : ahead >= 0 && action !== "back" ? ahead : this.steps.findIndex((step) => step.screen === screen);

		this._post(window.parent, { at: to, type: "company-tour-moved" });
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
		}
		if (!this.isPage && event.data?.type === "company-tour-moved") this.go(event.data.at);
	}

	private _post(target: Window | null | undefined, message: TourMessage): void {
		target?.postMessage(message, window.location.origin);
	}
}
