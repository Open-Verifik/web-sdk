import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { TranslocoModule } from "@ngneat/transloco";

import { SEAL_SHAPE, sealIconOf } from "./company-art";
import { CompanyFileComponent } from "./company-file.component";
import { FileSheet, SEAL_KEYS, SealKey, SealState } from "./company-flow";

/** The company's file on the project's color: a strip above the question on a phone, a whole side on a computer. */
@Component({
	selector: "company-side",
	standalone: true,
	imports: [CommonModule, CompanyFileComponent, TranslocoModule],
	styleUrls: ["./company-side.component.scss"],
	templateUrl: "./company-side.component.html",
})
export class CompanySideComponent {
	@Input() country = "";
	/** The camera needs the whole phone. */
	@Input() isOnlyWide = false;
	/** On a phone, shows the whole file above the question. */
	@Input() isTall = false;
	@Input() name = "";
	@Input() project = "";
	@Input() representative = "";
	@Input() seals: Partial<Record<SealKey, SealState>> = {};
	@Input() sheets: FileSheet[] = [];
	/** False where only this person's seal is known, so the others don't look like they are missing. */
	@Input() showsSeals = true;
	@Input() sub = "";
	@Input() taxNumber = "";
	@Input() title = "";

	readonly mine: SealKey[] = ["you"];
	readonly sealKeys = SEAL_KEYS;
	readonly sealShape = SEAL_SHAPE;

	get doneCount(): number {
		return SEAL_KEYS.filter((key) => this.seals[key] === "done").length;
	}

	get miniSheets(): { x: number; y: number }[] {
		return this.sheets.map((_sheet, index) => ({ x: 34 + index * 2.5, y: 10 - index * 5 })).reverse();
	}

	sealIcon(key: SealKey): string {
		return sealIconOf(key, this.seals[key]);
	}
}
