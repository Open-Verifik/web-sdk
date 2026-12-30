import { CommonModule } from "@angular/common";
import { Component, ElementRef, HostListener, inject, Input, OnInit, ViewChild } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";

import { allPages, postTour, stopNear, stopsFor, stopsOf, TOUR_COLORS, TourChapter, TourMessage, TourStop } from "./tour";

/**
 * A tour: a menu of its parts, and then the pages of one part with a bar below. The page is drawn in a frame (`?page=1`), so a computer can also show
 * the phone size.
 */
@Component({
	selector: "tour-frame",
	standalone: true,
	imports: [CommonModule],
	styleUrls: ["./tour-frame.component.scss"],
	template: `
		<div class="tour" [class.is-menu]="!chapter" [class.is-phone]="isPhone" [class.is-small]="isSmall">
			<div class="tour__stage">
				<iframe #frame [title]="title" [src]="src" [attr.inert]="chapter ? null : ''"></iframe>
				<main *ngIf="!chapter" class="tour__menu">
					<h1 #menu tabindex="-1">{{ title }}</h1>
					<p>What do you want to see?</p>
					<div class="tour__parts">
						<button *ngFor="let part of parts" type="button" [class.is-all]="part.chapter.id === 'all'" (click)="open(part.chapter)">
							<strong>{{ part.chapter.name }}</strong>
							<span>{{ part.chapter.sub }}</span>
							<small>{{ part.pages }} {{ part.pages === 1 ? "page" : "pages" }}</small>
						</button>
					</div>
				</main>
			</div>
			<nav class="tour__bar" aria-label="Tour">
				<ng-container *ngIf="chapter">
					<button type="button" class="tour__to-menu" aria-label="Menu" (click)="toMenu()">
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16" /></svg><span>Menu</span>
					</button>
					<button type="button" [disabled]="index === 0" (click)="step(-1)">Back</button>
					<p aria-live="polite">
						<strong><b>{{ chapter.name }}, </b>{{ index + 1 }} of {{ shown.length }}</strong>
						<span>{{ shown[index].name }}</span>
					</p>
					<button #next type="button" class="is-main" (click)="step(1)">{{ index === shown.length - 1 ? "Finish" : "Next" }}</button>
				</ng-container>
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
	@Input({ required: true }) chapters: TourChapter[] = [];
	/** The address of the tour. The page inside is the same address with `?page=1`. */
	@Input({ required: true }) path = "";
	@Input({ required: true }) stops: TourStop[] = [];
	@Input({ required: true }) title = "";

	@ViewChild("frame") frame?: ElementRef<HTMLIFrameElement>;
	@ViewChild("menu") menu?: ElementRef<HTMLElement>;
	@ViewChild("next") next?: ElementRef<HTMLElement>;

	at = "";
	/** The part being shown. Without one, the menu is. */
	chapter: TourChapter | null = null;
	color = TOUR_COLORS[0].color;
	isPhone = true;
	isSmall = false;
	parts: { chapter: TourChapter; pages: number }[] = [];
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
		this.parts = [...this.chapters, allPages(this.stops)]
			.map((chapter) => ({ chapter, pages: stopsOf(chapter, this.stops, isPhone).length }))
			.filter(({ pages }) => pages);
		this._goTo(this.at);
	}

	open(chapter: TourChapter): void {
		this.chapter = chapter;
		this.shown = stopsOf(chapter, this.stops, this.isPhone);
		this.at = this.shown[0].id;
		this.send();
		setTimeout(() => this.next?.nativeElement.focus());
	}

	toMenu(): void {
		this.chapter = null;
		setTimeout(() => this.menu?.nativeElement.focus());
	}

	/** The buttons of the bar stay in the part. */
	step(by: number): void {
		const stop = this.shown[this.index + by];

		if (stop) this._goTo(stop.id);
		else this.toMenu();
	}

	/** The buttons of the page lead where they do for real, also to another part. */
	move(to: number | string): void {
		if (typeof to === "string") return this._goTo(to);
		if (to > 0 && this.index === this.shown.length - 1) return this.toMenu();

		const all = stopsFor(this.stops, this.isPhone);

		this._goTo(all[Math.max(0, all.findIndex(({ id }) => id === this.at) + to)]?.id || this.at);
	}

	send(): void {
		postTour(this.frame?.nativeElement.contentWindow, { at: this.at, color: this.color, type: "tour-show" });
	}

	@HostListener("window:message", ["$event"])
	onMessage({ data, origin, source }: MessageEvent<TourMessage>): void {
		if (origin !== window.location.origin || source !== this.frame?.nativeElement.contentWindow) return;

		if (data?.type === "tour-ready") this.send();
		if (data?.type === "tour-moved" && this.chapter) this.move(data.to);
	}

	private _goTo(id: string): void {
		this.at = stopNear(this.stops, id, this.isPhone);

		const isIn = ({ stops }: TourChapter) => stops.includes(this.at);

		if (this.chapter && !isIn(this.chapter)) this.chapter = this.chapters.find(isIn) || allPages(this.stops);
		if (this.chapter) this.shown = stopsOf(this.chapter, this.stops, this.isPhone);

		this.send();
	}
}
