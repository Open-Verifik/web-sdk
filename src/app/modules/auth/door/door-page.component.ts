import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, ElementRef, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewEncapsulation } from "@angular/core";
import { AvailableLangs, TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { PageBackdropComponent } from "../backdrop/page-backdrop.component";
import { DOOR_ICONS } from "./door-icons";
import { DoorBrand, doorBrand } from "./door-palette";
import { DoorComponent, DoorWindow } from "./door.component";

/**
 * Where the door stands on a phone. On a computer it is always on the left.
 * `choose` a small door over a list, `rest` over the text, `camera` as big as it fits,
 * `type` like `rest`, and small once they type, `paper` a sheet in place of the door.
 */
export type DoorLayout = "camera" | "choose" | "paper" | "rest" | "type";

const LANGUAGE_NAMES: Record<string, string> = {
	br: "Português",
	cn: "中文",
	en: "English",
	es: "Español",
	fr: "Français",
	in: "हिन्दी",
	it: "Italiano",
	kr: "한국어",
	ph: "Tagalog",
	ru: "Русский",
};

/** The app names some languages after a country. Screen readers and browsers need the real code. */
const LANGUAGE_CODES: Record<string, string> = { br: "pt", cn: "zh", in: "hi", kr: "ko", ph: "tl" };

/** The page around the door: brand color, language, text and buttons. */
@Component({
	selector: "door-page",
	standalone: true,
	imports: [CommonModule, DoorComponent, PageBackdropComponent, TranslocoModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	// The text and buttons come from the pages that use this one, and they share these styles.
	encapsulation: ViewEncapsulation.None,
	styleUrls: ["./door-page.component.scss"],
	template: `
		<main *transloco="let t" class="door-page" [attr.data-backdrop]="brand.backdrop === 'solid' ? null : brand.backdrop" [attr.data-layout]="layout" [class.is-typing]="isTyping" [ngStyle]="brand.palette">
			<page-backdrop *ngIf="brand.backdrop !== 'solid'" [backdrop]="brand.backdrop" [color]="brand.palette['--field']" [isDark]="brand.palette['--on'] === '#ffffff'"></page-backdrop>
			<header class="dp-bar">
				<label class="dp-language">
					<span class="dp-hidden">{{ t("door.language") }}</span>
					<span aria-hidden="true">{{ activeLang | uppercase }}</span>
					<select [value]="activeLang" (change)="changeLanguage($any($event.target).value)">
						<option *ngFor="let lang of languages" [selected]="lang === activeLang" [value]="lang">{{ languageNames[lang] || lang }}</option>
					</select>
				</label>
			</header>
			<div class="dp-text" (focusin)="onFocus($any($event.target))"><ng-content></ng-content></div>
			<div class="dp-stage">
				<div *ngIf="layout === 'paper'; else door" class="dp-paper">
					<div><ng-content select="[doorPaper]"></ng-content></div>
				</div>
				<ng-template #door>
					<app-door [app]="brand.app" [checksDone]="checksDone" [isOpen]="isOpen" [logo]="brand.logo" [window]="window">
						<ng-content select="[doorWindow]"></ng-content>
					</app-door>
				</ng-template>
			</div>
			<footer class="dp-foot">
				<svg viewBox="0 0 24 24" aria-hidden="true"><path [attr.d]="lockIcon" /></svg>
				{{ t("door.secured") }}
			</footer>
		</main>
	`,
})
export class DoorPageComponent implements OnChanges {
	@Input() brand: DoorBrand = doorBrand();
	/** Checks passed out of two, when the sign-in has two. */
	@Input() checksDone: number | null = null;
	@Input() isOpen = false;
	@Input() layout: DoorLayout = "rest";
	/** Names the screen. When it changes, the keyboard and the screen reader follow. */
	@Input() screen = "";
	@Input() window: DoorWindow = "glass";

	@Output() languageChange = new EventEmitter<string>();

	/** It stays until the next screen: going back when the field loses the focus would move the button under the finger. */
	isTyping = false;

	readonly languageNames = LANGUAGE_NAMES;
	readonly languages = (this._transloco.getAvailableLangs() as AvailableLangs).map((lang) => (typeof lang === "string" ? lang : lang.id));
	readonly lockIcon = DOOR_ICONS.lock;

	constructor(private _host: ElementRef<HTMLElement>, private _transloco: TranslocoService) {
		this._useReaderLanguage();
	}

	get activeLang(): string {
		return this._transloco.getActiveLang();
	}

	ngOnChanges(changes: SimpleChanges): void {
		if (!changes.screen || changes.screen.firstChange) return;

		this.isTyping = false;
		setTimeout(() => {
			const text = this._host.nativeElement;

			(text.querySelector<HTMLElement>("[data-first]") || text.querySelector<HTMLElement>("h1"))?.focus({ preventScroll: true });
		});
	}

	onFocus(element: HTMLElement): void {
		if (this.layout === "type" && element.matches("input, select, textarea")) this.isTyping = true;
	}

	changeLanguage(lang: string): void {
		localStorage.setItem("currentLanguage", lang);
		this._speak(lang);
		this.languageChange.emit(lang);
	}

	/** An emailed link can be the first page this browser opens, so nobody has picked a language yet. */
	private _useReaderLanguage(): void {
		const browserLang = navigator.language.split("-")[0];
		const lang = [localStorage.getItem("currentLanguage"), browserLang].find((option) => option && this.languages.includes(option));

		this._speak(lang || this.activeLang);
	}

	private _speak(lang: string): void {
		if (lang !== this.activeLang) this._transloco.setActiveLang(lang);
		document.documentElement.lang = LANGUAGE_CODES[lang] || lang;
	}
}
