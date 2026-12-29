import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, Input } from "@angular/core";
import { TranslocoModule } from "@ngneat/transloco";

import { SEAL_SHAPE, sealIconOf } from "./company-art";
import { FileSheet, nameLines, SEAL_KEYS, SealKey, SealState } from "./company-flow";

const PLACES = [
	{ x: 206, y: 38 },
	{ x: 222, y: 14 },
	{ x: 238, y: -10 },
];

/** The company's file: it fills in, and gets a seal for each check that passes. */
@Component({
	selector: "company-file",
	standalone: true,
	imports: [CommonModule, TranslocoModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	styleUrls: ["./company-file.component.scss"],
	template: `
		<svg
			*transloco="let t"
			class="file"
			viewBox="0 0 440 574"
			role="img"
			[attr.aria-label]="t('company.file.label', { count: doneCount })"
		>
			<path d="M14 86a14 14 0 0 1 14-14H440V560a14 14 0 0 1-14 14H28a14 14 0 0 1-14-14Z" opacity=".18" />
			<path fill="#d3d9ea" d="M0 60a14 14 0 0 1 14-14H176a14 14 0 0 1 11 5.3L202 70H406a14 14 0 0 1 14 14V300H0Z" />
			<text *ngIf="project" x="18" y="78" class="file__tab">{{ t("company.file.for", { project: shortProject }) }}</text>

			<g *ngFor="let sheet of shownSheets; trackBy: trackSheet" class="file__sheet">
				<rect
					[attr.x]="sheet.x"
					[attr.y]="sheet.y"
					width="168"
					height="200"
					rx="5"
					fill="#fff"
					stroke="#aeb7cf"
					stroke-width="1.2"
				/>
				<text [attr.x]="sheet.x + 13" [attr.y]="sheet.y + 17" class="file__tab file__tab--small">
					{{ t("company.file." + sheet.key) }}
				</text>
			</g>

			<rect y="104" width="420" height="456" rx="14" fill="#fff" />
			<path d="M0 118a14 14 0 0 1 14-14H406a14 14 0 0 1 14 14" fill="none" stroke="#c3cadd" stroke-width="1.2" />

			<ng-container *ngIf="lines.length; else noName">
				<text *ngFor="let line of lines; let i = index" x="30" [attr.y]="162 + i * 38" class="file__name">{{ line }}</text>
			</ng-container>
			<ng-template #noName>
				<svg:rect x="30" y="136" width="210" height="26" rx="10" fill="#dce0ec" />
				<svg:rect x="30" y="174" width="170" height="26" rx="10" fill="#dce0ec" />
			</ng-template>

			<ng-container *ngIf="taxNumber; else noNumber">
				<text x="30" y="252" class="file__label">{{ t("company.taxNumber") }}</text>
				<text x="30" y="274" class="file__value">{{ taxNumber }}</text>
			</ng-container>
			<ng-template #noNumber>
				<svg:rect x="30" y="244" width="70" height="9" rx="4" fill="#e6e9f2" />
				<svg:rect x="30" y="262" width="130" height="13" rx="5" fill="#dce0ec" />
			</ng-template>
			<ng-container *ngIf="country; else noCountry">
				<text x="220" y="252" class="file__label">{{ t("company.country") }}</text>
				<text x="220" y="274" class="file__value">{{ country }}</text>
			</ng-container>
			<ng-template #noCountry>
				<svg:rect x="220" y="244" width="56" height="9" rx="4" fill="#e6e9f2" />
				<svg:rect x="220" y="262" width="90" height="13" rx="5" fill="#dce0ec" />
			</ng-template>

			<rect
				x="30.8"
				y="312.8"
				width="64.5"
				height="76.5"
				rx="8"
				fill="#f4f5fb"
				stroke="#a3abc4"
				stroke-width="1.6"
				stroke-dasharray="5 4"
			/>
			<circle cx="63" cy="344" r="11" fill="#c5cce0" />
			<path d="M41 389c1-18 10-25 22-25s21 7 22 25Z" fill="#c5cce0" />
			<ng-container *ngIf="representative; else noPerson">
				<text x="112" y="342" class="file__label">{{ t("company.representedBy") }}</text>
				<text x="112" y="365" class="file__value">{{ representative }}</text>
			</ng-container>
			<ng-template #noPerson>
				<svg:rect x="112" y="332" width="84" height="9" rx="4" fill="#e6e9f2" />
				<svg:rect x="112" y="351" width="150" height="13" rx="5" fill="#dce0ec" />
			</ng-template>

			<path d="M30 420H390" stroke="#d6dae8" stroke-width="1.5" />
			<g *ngFor="let key of keys; let i = index" [attr.transform]="'translate(' + (68 + i * 95) + ' 472)'">
				<g class="file__seal" [class.is-done]="stateOf(key) === 'done'">
					<g transform="translate(-33 -33) scale(1.375)">
						<path class="file__seal-shape" [attr.d]="shape" />
						<path class="file__seal-icon" transform="translate(12 12)" [attr.d]="iconOf(key)" />
					</g>
				</g>
				<text y="54" class="file__seal-name" [class.is-done]="stateOf(key) === 'done'">{{ t("company.seal." + key) }}</text>
			</g>
		</svg>
	`,
})
export class CompanyFileComponent {
	@Input() country = "";
	@Input() name = "";
	@Input() project = "";
	@Input() representative = "";
	@Input() seals: Partial<Record<SealKey, SealState>> = {};
	/** What shows behind the cover, from front to back. */
	@Input() sheets: FileSheet[] = [];
	@Input() taxNumber = "";

	/** Only the seals whose state is known. */
	@Input() keys: readonly SealKey[] = SEAL_KEYS;

	readonly shape = SEAL_SHAPE;

	get doneCount(): number {
		return SEAL_KEYS.filter((key) => this.stateOf(key) === "done").length;
	}

	get lines(): string[] {
		return nameLines(this.name);
	}

	get shortProject(): string {
		return this.project.length > 17 ? `${this.project.slice(0, 16)}…` : this.project;
	}

	/** The last one goes first, so the first one ends up in front. */
	get shownSheets(): { key: FileSheet; x: number; y: number }[] {
		return this.sheets.map((key, index) => ({ key, ...PLACES[index] })).reverse();
	}

	iconOf(key: SealKey): string {
		return sealIconOf(key, this.seals[key]);
	}

	stateOf(key: SealKey): SealState {
		return this.seals[key] || "empty";
	}

	trackSheet(_index: number, sheet: { key: FileSheet }): string {
		return sheet.key;
	}
}
