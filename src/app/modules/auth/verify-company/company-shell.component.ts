import { CommonModule } from "@angular/common";
import { Component, EventEmitter, inject, Input, OnChanges, Output } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { ICONS, SEAL_SHAPE, sealIconOf } from "./company-art";
import { CompanyFileComponent } from "./company-file.component";
import { FileSheet, SEAL_KEYS, SealKey, SealState } from "./company-flow";
import { companyPalette } from "./company-palette";

/** The page around every step: the file on the project's color, and the white page with the question. */
@Component({
	selector: "company-shell",
	standalone: true,
	imports: [CommonModule, CompanyFileComponent, FormsModule, TranslocoModule],
	styleUrls: ["./company-shell.component.scss"],
	templateUrl: "./company-shell.component.html",
})
export class CompanyShellComponent implements OnChanges {
	@Input() canGoBack = false;
	@Input() color: string | null = null;
	@Input() country = "";
	/** On a phone, shows the whole file above the question. */
	@Input() isTall = false;
	@Input() name = "";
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

	palette = companyPalette();

	readonly icons = ICONS;
	readonly sealKeys = SEAL_KEYS;
	readonly sealShape = SEAL_SHAPE;

	private readonly _transloco = inject(TranslocoService);

	readonly languages = this._transloco.getAvailableLangs() as { id: string; label: string }[];

	get doneCount(): number {
		return SEAL_KEYS.filter((key) => this.seals[key] === "done").length;
	}

	get language(): string {
		return this._transloco.getActiveLang();
	}

	set language(id: string) {
		this._transloco.setActiveLang(id);
	}

	get miniSheets(): { x: number; y: number }[] {
		return this.sheets.map((_sheet, index) => ({ x: 34 + index * 2.5, y: 10 - index * 5 })).reverse();
	}

	ngOnChanges(): void {
		this.palette = companyPalette(this.color, this.textColor);
	}

	sealIcon(key: SealKey): string {
		return sealIconOf(key, this.seals[key]);
	}
}
