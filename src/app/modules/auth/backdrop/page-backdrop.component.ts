import { CommonModule } from "@angular/common";
import { AfterViewInit, ChangeDetectionStrategy, Component, ElementRef, inject, Input, NgZone, OnChanges, OnDestroy, ViewChild, ViewEncapsulation } from "@angular/core";

import { Backdrop, backdropTones } from "./backdrop";
import { Paint, paintAurora, paintCrystal, paintSilk } from "./backdrop-paint";

const PAINTS: Partial<Record<Backdrop, Paint>> = { aurora: paintAurora, crystal: paintCrystal, silk: paintSilk };

/** Wider than this it is drawn at this size and stretched, so a big screen doesn't wait for it. */
const MAX_WIDTH = 1440;

/**
 * What is behind a page. It goes first inside the page's root, which also needs `data-backdrop` and the colors of
 * `backdropPalette`. It stays still while the page scrolls.
 */
@Component({
	selector: "page-backdrop",
	standalone: true,
	imports: [CommonModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	// It also changes what the page has on top of it: the door, the tiles, the white sheet.
	encapsulation: ViewEncapsulation.None,
	host: { "aria-hidden": "true" },
	styleUrls: ["./page-backdrop.component.scss"],
	template: `
		<canvas #canvas *ngIf="isPainted; else shapes"></canvas>
		<ng-template #shapes><i></i><i></i><i></i></ng-template>
	`,
})
export class PageBackdropComponent implements AfterViewInit, OnChanges, OnDestroy {
	@Input() backdrop: Backdrop = "solid";
	/** The page's own field color. */
	@Input() color = "";
	@Input() isDark = false;

	@ViewChild("canvas") canvas?: ElementRef<HTMLCanvasElement>;

	private readonly _host: HTMLElement = inject(ElementRef).nativeElement;
	private readonly _zone = inject(NgZone);
	private _drawn = "";
	private _frame = 0;
	private _sizes?: ResizeObserver;
	private _tall = 0;

	get isPainted(): boolean {
		return this.backdrop in PAINTS;
	}

	ngAfterViewInit(): void {
		this._zone.runOutsideAngular(() => {
			this._sizes = new ResizeObserver(() => this._later());
			this._sizes.observe(this._host);
		});
		this._later();
	}

	ngOnChanges(): void {
		this._later();
	}

	ngOnDestroy(): void {
		cancelAnimationFrame(this._frame);
		this._sizes?.disconnect();
	}

	/** Once per frame, after the page itself is drawn. */
	private _later(): void {
		cancelAnimationFrame(this._frame);
		this._zone.runOutsideAngular(() => (this._frame = requestAnimationFrame(() => this._paint())));
	}

	private _paint(): void {
		const paint = PAINTS[this.backdrop];
		const canvas = this.canvas?.nativeElement;
		const { clientHeight, clientWidth } = this._host;

		if (!paint || !canvas || !clientHeight || !clientWidth) return;

		const look = [this.backdrop, this.color, this.isDark, clientWidth].join();

		// On a phone the browser's bars come and go, and that only stretches it a little.
		if (look === this._drawn && clientHeight <= this._tall * 1.25) return;

		const scale = Math.min(1, MAX_WIDTH / clientWidth);

		canvas.width = Math.round(clientWidth * scale);
		canvas.height = Math.round(clientHeight * scale);
		paint(canvas, backdropTones(this.backdrop, this.color), this.isDark);
		this._drawn = look;
		this._tall = clientHeight;
	}
}
