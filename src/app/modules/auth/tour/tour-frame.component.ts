import { CommonModule } from "@angular/common";
import { Component, ElementRef, HostListener, inject, Input, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { DomSanitizer, SafeResourceUrl } from "@angular/platform-browser";

import { allPages, postTour, stopNear, stopsFor, stopsOf, TOUR_BACKDROPS, TOUR_COLORS, TourChapter, TourMessage, TourStop } from "./tour";

/** How long the page may take to draw a stop, and to start. After that it is stuck, and is loaded again. */
const DRAWS_IN = 2500;
const STARTS_IN = 8000;
const RELOADS = 2;

/**
 * A tour: its pages, and a bar below where one flow can be picked. The page is drawn in a frame (`?page=1`), so a computer can also show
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
				<iframe #frame [title]="title" [src]="src" (load)="onLoad()"></iframe>
			</div>
			<nav class="tour__bar" aria-label="Tour">
				<div #picker class="tour__picker" (keydown)="onKey($event)">
					<button
						#toggle
						type="button"
						class="tour__pick"
						aria-haspopup="menu"
						[attr.aria-expanded]="isOpen"
						[attr.aria-label]="'Flow: ' + chapter.name"
						(click)="isOpen ? close() : open()"
					>
						<strong>{{ chapter.name }}</strong>
						<small class="tour__count">{{ shown.length }}</small>
						<small class="tour__where">{{ index + 1 }} of {{ shown.length }}</small>
						<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
					</button>
					<div *ngIf="isOpen" class="tour__flows" role="menu" aria-label="Flows">
						<button
							*ngFor="let flow of flows"
							type="button"
							role="menuitemradio"
							tabindex="-1"
							[attr.aria-checked]="flow.chapter.id === chapter.id"
							(click)="pick(flow.chapter)"
						>
							<strong>{{ flow.chapter.name }}</strong>
							<small>{{ flow.pages }}</small>
						</button>
					</div>
				</div>
				<button type="button" [disabled]="index === 0" (click)="step(-1)">Back</button>
				<p aria-live="polite">
					<strong>{{ index + 1 }} of {{ shown.length }}</strong>
					<span>{{ shown[index].name }}</span>
				</p>
				<button type="button" class="is-main" (click)="step(1)">{{ index === shown.length - 1 ? "Start over" : "Next" }}</button>
				<label class="tour__backdrop">
					<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
					<select #look aria-label="Background" (change)="backdrop = look.value; send()">
						<option *ngFor="let option of backdrops" [value]="option.id">{{ option.name }}</option>
					</select>
				</label>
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
export class TourFrameComponent implements OnDestroy, OnInit {
	@Input({ required: true }) chapters: TourChapter[] = [];
	/** What its pages can have behind them. The first one is shown first. */
	@Input() backdrops: { id: string; name: string }[] = TOUR_BACKDROPS;
	/** The address of the tour. The page inside is the same address with `?page=1`. */
	@Input({ required: true }) path = "";
	@Input({ required: true }) stops: TourStop[] = [];
	@Input({ required: true }) title = "";

	@ViewChild("frame") frame?: ElementRef<HTMLIFrameElement>;
	@ViewChild("picker") picker?: ElementRef<HTMLElement>;
	@ViewChild("toggle") toggle?: ElementRef<HTMLElement>;

	at = "";
	/** The flow being shown. */
	chapter: TourChapter = allPages([]);
	backdrop: string = TOUR_BACKDROPS[0].id;
	color = TOUR_COLORS[0].color;
	flows: { chapter: TourChapter; pages: number }[] = [];
	isOpen = false;
	isPhone = true;
	isSmall = false;
	shown: TourStop[] = [];
	src: SafeResourceUrl | null = null;

	readonly colors = TOUR_COLORS;

	private readonly _sanitizer = inject(DomSanitizer);
	private _isDrawn = false;
	private _isLoaded = false;
	private _isReady = false;
	private _reloads = 0;
	private _wait?: ReturnType<typeof setTimeout>;

	private get _options(): HTMLElement[] {
		return Array.from(this.picker?.nativeElement.querySelectorAll<HTMLElement>("[role=menuitemradio]") || []);
	}

	get index(): number {
		return Math.max(0, this.shown.findIndex(({ id }) => id === this.at));
	}

	ngOnInit(): void {
		this.backdrop = this.backdrops[0].id;
		this.at = this.stops[0].id;
		this.chapter = allPages(this.stops);
		this.isSmall = window.innerWidth < 760;
		this.src = this._sanitizer.bypassSecurityTrustResourceUrl(`${this.path}?page=1`);
		this.setPhone(true);
	}

	ngOnDestroy(): void {
		clearTimeout(this._wait);
	}

	onLoad(): void {
		this._isLoaded = true;
		// The page can start, and draw, before its last picture has loaded.
		if (!this._isDrawn) this._watch();
	}

	setPhone(isPhone: boolean): void {
		this.isPhone = isPhone;
		this.flows = [allPages(this.stops), ...this.chapters]
			.map((chapter) => ({ chapter, pages: stopsOf(chapter, this.stops, isPhone).length }))
			.filter(({ pages }) => pages);
		this._goTo(this.at);
	}

	open(): void {
		this.isOpen = true;
		setTimeout(() => (this._options.find((option) => option.matches("[aria-checked=true]")) || this._options[0])?.focus());
	}

	close(): void {
		if (this.isOpen) this.toggle?.nativeElement.focus();
		this.isOpen = false;
	}

	pick(chapter: TourChapter): void {
		this.close();
		this.chapter = chapter;
		this._goTo(stopsOf(chapter, this.stops, this.isPhone)[0].id);
	}

	onKey(event: KeyboardEvent): void {
		if (!this.isOpen) return;
		if (event.key === "Escape") return this.close();
		if (event.key === "Tab") {
			this.isOpen = false;
			return;
		}

		const last = this._options.length - 1;
		const now = this._options.indexOf(document.activeElement as HTMLElement);
		const to = { ArrowDown: now === last ? 0 : now + 1, ArrowUp: now > 0 ? now - 1 : last, End: last, Home: 0 }[event.key];

		if (to === undefined) return;

		event.preventDefault();
		this._options[to].focus();
	}

	/** The buttons of the bar stay in the flow. */
	step(by: number): void {
		this._goTo((this.shown[this.index + by] || this.shown[0]).id);
	}

	/** The buttons of the page lead where they do for real, also to another flow. */
	move(to: number | string): void {
		if (typeof to === "string") return this._goTo(to);
		if (to > 0 && this.index === this.shown.length - 1) return this.step(1);

		const all = stopsFor(this.stops, this.isPhone);

		this._goTo(all[Math.max(0, all.findIndex(({ id }) => id === this.at) + to)]?.id || this.at);
	}

	send(): void {
		this._isDrawn = false;
		postTour(this.frame?.nativeElement.contentWindow, { at: this.at, backdrop: this.backdrop, color: this.color, type: "tour-show" });
		this._watch();
	}

	/** A click elsewhere, or on the page inside, which only shows as this window losing the focus. */
	@HostListener("document:click", ["$event"])
	@HostListener("window:blur")
	onOutside(event?: Event): void {
		if (!event || !this.picker?.nativeElement.contains(event.target as Node)) this.isOpen = false;
	}

	@HostListener("window:verifik-tour", ["$event.detail"])
	onMessage(data: TourMessage): void {
		if (data.type === "tour-ready") {
			this._isReady = true;
			this.send();
		}
		if (data.type === "tour-shown" && data.at === this.at) {
			this._isDrawn = true;
			this._reloads = 0;
			clearTimeout(this._wait);
		}
		if (data.type === "tour-moved") this.move(data.to);
	}

	/** The bar never goes on alone: a page that doesn't say it drew the stop is loaded again, at that stop. */
	private _watch(): void {
		clearTimeout(this._wait);
		if (this._isLoaded) this._wait = setTimeout(() => this._reload(), this._isReady ? DRAWS_IN : STARTS_IN);
	}

	private _reload(): void {
		if (this._reloads >= RELOADS) return;

		this._reloads++;
		this._isLoaded = false;
		this._isReady = false;
		// A new address, so an old copy of the page isn't used again.
		this.frame?.nativeElement.contentWindow?.location.replace(`${this.path}?page=1&again=${Date.now()}`);
	}

	private _goTo(id: string): void {
		this.at = stopNear(this.stops, id, this.isPhone);

		const isIn = ({ stops }: TourChapter) => stops.includes(this.at);

		if (!isIn(this.chapter)) this.chapter = this.chapters.find(isIn) || allPages(this.stops);
		this.shown = stopsOf(this.chapter, this.stops, this.isPhone);

		this.send();
	}
}
