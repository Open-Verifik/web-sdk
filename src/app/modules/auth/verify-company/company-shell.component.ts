import { CommonModule } from "@angular/common";
import { Component, EventEmitter, inject, Input, OnChanges, Output } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { Backdrop, backdropOf, backdropPalette } from "../backdrop/backdrop";
import { PageBackdropComponent } from "../backdrop/page-backdrop.component";
import { ICONS } from "./company-art";
import { FileSheet, SealKey, SealState } from "./company-flow";
import { companyPalette } from "./company-palette";
import { CompanySideComponent } from "./company-side.component";
import { FinishLater } from "./finish-later";

/** The page around every step: the file on the project's color, and the white page with the question. */
@Component({
	selector: "company-shell",
	standalone: true,
	imports: [CommonModule, CompanySideComponent, FormsModule, PageBackdropComponent, TranslocoModule],
	styleUrls: ["./company-shell.component.scss"],
	templateUrl: "./company-shell.component.html",
})
export class CompanyShellComponent implements OnChanges {
	/** What the project has behind its pages. */
	@Input() backgroundStyle: string | null = null;
	@Input() canGoBack = false;
	@Input() color: string | null = null;
	@Input() country = "";
	/** On a phone, shows the whole file above the question. */
	@Input() isTall = false;
	@Input() name = "";
	/** The project's own, for when its background is that. */
	@Input() picture = "";
	@Input() project = "";
	@Input() representative = "";
	@Input() seals: Partial<Record<SealKey, SealState>> = {};
	@Input() sheets: FileSheet[] = [];
	/** 0: outside the numbered steps. */
	@Input() step = 0;
	@Input() sub = "";
	@Input() taxNumber = "";
	@Input() textColor: string | null = null;
	@Input() title = "";
	@Output() back = new EventEmitter<void>();

	look: Backdrop = "solid";
	palette = companyPalette();

	readonly icons = ICONS;
	readonly later = inject(FinishLater, { optional: true });

	private readonly _transloco = inject(TranslocoService);

	readonly languages = this._transloco.getAvailableLangs() as { id: string; label: string }[];

	get language(): string {
		return this._transloco.getActiveLang();
	}

	set language(id: string) {
		this._transloco.setActiveLang(id);
	}

	ngOnChanges(): void {
		const palette = companyPalette(this.color, this.textColor);

		this.look = backdropOf(this.backgroundStyle);
		this.palette = { ...palette, ...backdropPalette(this.look, palette) };
	}
}
