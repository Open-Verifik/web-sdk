import { CommonModule } from "@angular/common";
import { Component, Input, OnChanges } from "@angular/core";
import { TranslocoModule } from "@ngneat/transloco";

import { SEAL_SHAPE, sealIconOf } from "./company-art";
import { CompanyFileComponent } from "./company-file.component";
import { FileSheet, SEAL_KEYS, SealKey, SealState } from "./company-flow";
import { companyPalette } from "./company-palette";
import { CompanyBackground, companyBackgroundOf, SideBackground, streetColors } from "./company-scene";
import { CompanySceneComponent } from "./company-scene.component";

/** The company's file on the project's color: a strip above the question on a phone, a whole side on a computer. */
@Component({
	selector: "company-side",
	standalone: true,
	imports: [CommonModule, CompanyFileComponent, CompanySceneComponent, TranslocoModule],
	styleUrls: ["./company-side.component.scss"],
	templateUrl: "./company-side.component.html",
})
export class CompanySideComponent implements OnChanges {
	/** What the project has around the file. */
	@Input() backgroundStyle: string | null = null;
	@Input() color: string | null = null;
	@Input() country = "";
	/** The camera needs the whole phone. */
	@Input() isOnlyWide = false;
	/** On a phone, shows the whole file above the question. */
	@Input() isTall = false;
	@Input() name = "";
	@Input() picture = "";
	@Input() project = "";
	@Input() representative = "";
	@Input() seals: Partial<Record<SealKey, SealState>> = {};
	@Input() sheets: FileSheet[] = [];
	/** False where only this person's seal is known, so the others don't look like they are missing. */
	@Input() showsSeals = true;
	@Input() sub = "";
	@Input() taxNumber = "";
	@Input() textColor: string | null = null;
	@Input() title = "";

	background: CompanyBackground = "scene";
	shades: Record<string, string> = {};

	readonly mine: SealKey[] = ["you"];
	readonly sealKeys = SEAL_KEYS;
	readonly sealShape = SEAL_SHAPE;

	/** Nothing to draw here when the whole page has a gradient. */
	get own(): SideBackground | null {
		const { background } = this;

		return background === "scene" || background === "picture" ? background : null;
	}

	get doneCount(): number {
		return SEAL_KEYS.filter((key) => this.seals[key] === "done").length;
	}

	get miniSheets(): { x: number; y: number }[] {
		return this.sheets.map((_sheet, index) => ({ x: 34 + index * 2.5, y: 10 - index * 5 })).reverse();
	}

	ngOnChanges(): void {
		this.background = companyBackgroundOf(this.backgroundStyle, this.picture);

		if (this.background === "picture") this.shades = { "--on-field": "#ffffff" };
		else if (this.background === "scene") {
			const palette = companyPalette(this.color, this.textColor);

			this.shades = streetColors(palette["--field"], palette["--on-field"]);
		} else this.shades = {};
	}

	sealIcon(key: SealKey): string {
		return sealIconOf(key, this.seals[key]);
	}
}
