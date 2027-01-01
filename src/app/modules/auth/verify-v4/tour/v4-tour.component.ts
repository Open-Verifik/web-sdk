import { CommonModule } from "@angular/common";
import { AfterViewChecked, Component, HostListener, inject, OnInit } from "@angular/core";
import { ActivatedRoute } from "@angular/router";

import { postTour, TOUR_COLORS, TourMessage } from "../../tour/tour";
import { TourFrameComponent } from "../../tour/tour-frame.component";
import { V4TourPageComponent } from "./v4-tour-page.component";
import { TourStep, V4_CHAPTERS, V4_STOPS } from "./v4-tour.data";

/** A walk through every v4 page with an invented person: `/v4/tour`. */
@Component({
	selector: "v4-tour",
	standalone: true,
	imports: [CommonModule, TourFrameComponent, V4TourPageComponent],
	styles: [":host { display: block; }"],
	template: `
		<v4-tour-page *ngIf="isPage; else outside" [backgroundStyle]="backdrop" [color]="color" [step]="step" (moved)="move($event)" (went)="move($event)"></v4-tour-page>
		<ng-template #outside><tour-frame path="/v4/tour" title="SmartEnroll" [chapters]="chapters" [stops]="stops"></tour-frame></ng-template>
	`,
})
export class V4TourComponent implements AfterViewChecked, OnInit {
	backdrop = "solid";
	color = TOUR_COLORS[0].color;
	isPage = false;
	step: TourStep = "signup";

	readonly chapters = V4_CHAPTERS;
	readonly stops = V4_STOPS;

	private _drawing = "";
	private readonly _route = inject(ActivatedRoute);

	ngOnInit(): void {
		this.isPage = this._route.snapshot.queryParamMap.get("page") === "1";
		if (this.isPage) postTour(window.parent, { type: "tour-ready" });
	}

	/** Only once the stop is really drawn. */
	ngAfterViewChecked(): void {
		if (!this._drawing) return;

		postTour(window.parent, { at: this._drawing, type: "tour-shown" });
		this._drawing = "";
	}

	move(to: number | string): void {
		postTour(window.parent, { to, type: "tour-moved" });
	}

	@HostListener("window:verifik-tour", ["$event.detail"])
	onMessage(data: TourMessage): void {
		if (!this.isPage || data.type !== "tour-show") return;

		this.backdrop = data.backdrop;
		this.color = data.color;
		this.step = data.at as TourStep;
		this._drawing = data.at;
	}
}
