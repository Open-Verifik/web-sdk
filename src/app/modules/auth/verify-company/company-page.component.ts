import { CommonModule } from "@angular/common";
import { Component, ElementRef, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { ICONS, SEAL_ICONS, SEAL_SHAPE, sealIconOf } from "./company-art";
import { CompanyFileComponent } from "./company-file.component";
import {
	ANY_COUNTRY,
	CompanyAction,
	CompanyDraft,
	CompanyField,
	companySeal,
	CompanyScreen,
	emptyCompany,
	MAIN_COUNTRIES,
	missingFields,
	OTHER_COUNTRIES,
	RegistryAnswer,
	SEAL_KEYS,
	SealKey,
	SealState,
	TAX_NUMBER_NAMES,
} from "./company-flow";
import { companyPalette } from "./company-palette";
import { COUNTRY_JURISDICTIONS } from "../verify-business/verify-business-flow";
import { EntityTypeOption } from "../verify-business/verify-business.types";

/** The app's own language ids, as the browser knows them. */
const LOCALES: Record<string, string> = { br: "pt-BR", cn: "zh-CN", in: "hi", kr: "ko", ph: "fil" };

const FILE_ON_TOP = new Set<CompanyScreen>(["start", "found", "cannotOpen", "linkOver", "unavailable"]);
const OUTSIDE_STEPS = new Set<CompanyScreen>(["start", "opening", "cannotOpen", "linkOver", "unavailable"]);

/** The company's own step: one question per screen, beside the file that fills in. It draws and asks; the parent decides. */
@Component({
	selector: "company-page",
	standalone: true,
	imports: [CommonModule, CompanyFileComponent, FormsModule, TranslocoModule],
	styleUrls: ["./company-page.component.scss"],
	templateUrl: "./company-page.component.html",
})
export class CompanyPageComponent implements OnChanges {
	@Input() busy = false;
	/** Without a registry to ask, the person fills the company in and no text promises otherwise. */
	@Input() canLookUp = true;
	@Input() color: string | null = null;
	/** The countries this project accepts. Empty: all of them. */
	@Input() countries: string[] = [];
	@Input() draft: CompanyDraft = emptyCompany();
	@Input() error = "";
	@Input() project = "";
	@Input() registry: RegistryAnswer = null;
	@Input() screen: CompanyScreen = "start";
	@Input() textColor: string | null = null;
	@Output() acted = new EventEmitter<CompanyAction>();

	errors: CompanyField[] = [];
	isListOpen = false;
	palette = companyPalette();

	readonly anyCountry = ANY_COUNTRY;
	readonly icons = { ...ICONS, ...SEAL_ICONS };
	readonly sealKeys = SEAL_KEYS;
	readonly sealShape = SEAL_SHAPE;
	readonly startRows: { icon: string; key: string }[] = [
		{ icon: SEAL_ICONS.company, key: "number" },
		{ icon: SEAL_ICONS.papers, key: "papers" },
		{ icon: SEAL_ICONS.owners, key: "owners" },
		{ icon: ICONS.id, key: "you" },
	];

	private readonly _host: HTMLElement = inject(ElementRef).nativeElement;
	private readonly _transloco = inject(TranslocoService);

	readonly languages = this._transloco.getAvailableLangs() as { id: string; label: string }[];

	get aside(): string {
		if (this.screen === "start") return "start";
		if (this.registry === "found") return "open";
		if (this.registry === "noAnswer") return "wait";

		return this.registry === "notFound" ? "missing" : "which";
	}

	get asideSub(): string {
		return !this.canLookUp && this.aside === "which" ? "missingSub" : `${this.aside}Sub`;
	}

	get countryName(): string {
		return this.nameOf(this.draft.country);
	}

	get entityTypes(): EntityTypeOption[] {
		return COUNTRY_JURISDICTIONS.find((place) => place.code === this.draft.country)?.entityTypes || [];
	}

	get founded(): string {
		const [year, month, day] = this.draft.foundedOn.split("-").map(Number);

		if (!year || !month || !day) return "";

		return new Intl.DateTimeFormat(this._locale, { dateStyle: "long", timeZone: "UTC" }).format(Date.UTC(year, month - 1, day));
	}

	get isFileOnTop(): boolean {
		return FILE_ON_TOP.has(this.screen);
	}

	get isInStep(): boolean {
		return !OUTSIDE_STEPS.has(this.screen);
	}

	get mainCountries(): string[] {
		return this._accepted(MAIN_COUNTRIES);
	}

	get otherCountries(): string[] {
		return this._accepted(OTHER_COUNTRIES);
	}

	get acceptsAnyCountry(): boolean {
		return this._accepted([ANY_COUNTRY]).length > 0;
	}

	get language(): string {
		return this._transloco.getActiveLang();
	}

	set language(id: string) {
		this._transloco.setActiveLang(id);
	}

	get seals(): Partial<Record<SealKey, SealState>> {
		return { company: companySeal(this.registry) };
	}

	get taxNumberName(): string {
		return TAX_NUMBER_NAMES[this.draft.country] || "";
	}

	private get _locale(): string {
		return LOCALES[this.language] || this.language;
	}

	ngOnChanges(changes: SimpleChanges): void {
		if (changes.color || changes.textColor) this.palette = companyPalette(this.color, this.textColor);
		if (!changes.screen) return;

		this.errors = [];
		this.isListOpen = !!this.draft.country && !MAIN_COUNTRIES.includes(this.draft.country);

		// A screen reader and the keyboard start each screen at its question.
		if (!changes.screen.firstChange) setTimeout(() => this._host.querySelector<HTMLElement>("h1")?.focus());
	}

	/** Goes on, or takes the person to the first field that needs them. */
	submit(): void {
		if (this.busy) return;

		this.errors = missingFields(this.screen, this.draft);

		if (!this.errors.length) this.acted.emit("next");
		else setTimeout(() => this._host.querySelector<HTMLElement>(`#company-${this.errors[0]}`)?.focus());
	}

	nameOf(code: string): string {
		if (!code || code === ANY_COUNTRY) return "";

		return new Intl.DisplayNames([this._locale], { type: "region" }).of(code) || code;
	}

	sealIcon(key: SealKey): string {
		return sealIconOf(key, this.seals[key]);
	}

	private _accepted(codes: string[]): string[] {
		return this.countries.length ? codes.filter((code) => this.countries.includes(code)) : codes;
	}

	pick(code: string): void {
		if (!code) return;

		// Each country has its own kinds of company.
		if (code !== this.draft.country) this.draft.entityType = "";
		this.draft.country = code;
		this.acted.emit("next");
	}
}
