import { CommonModule } from "@angular/common";
import { Component, ElementRef, HostListener, inject, Input, OnInit, ViewChild } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";

import { postTour, stopNear, stopsFor, TOUR_COLORS, TourMessage, TourStop } from "./tour";

/**
 * The bar of a tour, around the page it shows. The page is drawn in a frame (`?page=1`), so a computer can also show
 * the phone size.
 */
@Component({
	selector: "tour-frame",
	standalone: true,
	imports: [CommonModule],
	styleUrls: ["./tour-frame.component.scss"],
	template: `
		<div class="tour" [class.is-phone]="isPhone" [class.is-small]="isSmall">
			<div class="tour__stage">
				<iframe #frame [title]="title" [src]="src"></iframe>
			</div>
			<nav class="tour__bar" aria-label="Tour">
				<button type="button" [disabled]="index === 0" (click)="move(-1)">Back</button>
				<p aria-live="polite">
					<strong>{{ index + 1 }} of {{ shown.length }}</strong>
					<span>{{ shown[index].name }}</span>
				</p>
				<button type="button" class="is-main" (click)="move(1)">{{ index === shown.length - 1 ? "Start over" : "Next" }}</button>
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
	`,
})
export class TourFrameComponent implements OnInit {
	/** The address of the tour. The page inside is the same address with `?page=1`. */
	@Input({ required: true }) path = "";
	@Input({ required: true }) stops: TourStop[] = [];
	@Input({ required: true }) title = "";

	@ViewChild("frame") frame?: ElementRef<HTMLIFrameElement>;

	at = "";
	color = TOUR_COLORS[0].color;
	isPhone = true;
	isSmall = false;
	shown: TourStop[] = [];
	src: SafeResourceUrl | null = null;

	readonly colors = TOUR_COLORS;

	private readonly _sanitizer = inject(DomSanitizer);

	get index(): number {
		return Math.max(0, this.shown.findIndex(({ id }) => id === this.at));
	}

	ngOnInit(): void {
		this.at = this.stops[0].id;
		this.isSmall = window.innerWidth < 760;
		this.src = this._sanitizer.bypassSecurityTrustResourceUrl(`${this.path}?page=1`);
		this.setPhone(true);
	}

	setPhone(isPhone: boolean): void {
		this.isPhone = isPhone;
		this.shown = stopsFor(this.stops, isPhone);
		this.at = stopNear(this.stops, this.at, isPhone);
		this.send();
	}

	move(to: number | string): void {
		this.at =
			typeof to === "number"
				? this.shown[(this.index + to + this.shown.length) % this.shown.length].id
				: stopNear(this.stops, to, this.isPhone);
		this.send();
	}

	send(): void {
		postTour(this.frame?.nativeElement.contentWindow, { at: this.at, color: this.color, type: "tour-show" });
	}

	@HostListener("window:message", ["$event"])
	onMessage({ data, origin, source }: MessageEvent<TourMessage>): void {
		if (origin !== window.location.origin || source !== this.frame?.nativeElement.contentWindow) return;

		if (data?.type === "tour-ready") this.send();
		if (data?.type === "tour-moved") this.move(data.to);
	}
}
