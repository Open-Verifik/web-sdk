import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, Input } from "@angular/core";

import { PaperKind } from "./papers-flow";

/** What to look for in each paper, and where it is in the drawing. */
export const PAPER_MARKS: Record<PaperKind, { height: number; key: string; width: number; x: number; y: number }[]> = {
	address: [
		{ height: 24, key: "name", width: 170, x: 12, y: 58 },
		{ height: 24, key: "address", width: 150, x: 12, y: 88 },
		{ height: 24, key: "date", width: 110, x: 12, y: 132 },
	],
	bank: [
		{ height: 34, key: "bank", width: 130, x: 12, y: 12 },
		{ height: 24, key: "name", width: 170, x: 12, y: 68 },
		{ height: 24, key: "account", width: 150, x: 12, y: 134 },
	],
	deed: [
		{ height: 24, key: "name", width: 170, x: 12, y: 68 },
		{ height: 22, key: "date", width: 150, x: 12, y: 146 },
		{ height: 64, key: "stamp", width: 64, x: 138, y: 204 },
	],
	other: [
		{ height: 24, key: "name", width: 170, x: 12, y: 68 },
		{ height: 22, key: "date", width: 150, x: 12, y: 146 },
	],
	tax: [
		{ height: 24, key: "name", width: 170, x: 12, y: 50 },
		{ height: 34, key: "number", width: 164, x: 12, y: 84 },
		{ height: 22, key: "date", width: 130, x: 12, y: 182 },
	],
};

/** A drawn example of a paper: a sketch of what to look for, never a copy of a real one. */
@Component({
	selector: "paper-art",
	standalone: true,
	imports: [CommonModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	styles: [
		":host { display: block; flex: none; } svg { display: block; width: 100%; overflow: visible; font-family: inherit; font-weight: 700; } .soft { stroke: #d3d8e6; stroke-width: 6; stroke-linecap: round; } .ink { stroke: #26313f; stroke-width: 9; stroke-linecap: round; }",
	],
	template: `
		<svg viewBox="0 0 224 292" fill="none" aria-hidden="true">
			<rect x="7" y="8" width="216" height="284" rx="4" fill="#0c0a08" opacity=".14" />
			<rect width="216" height="284" rx="4" fill="#fff" stroke="#c6ccdc" />
			<ng-container [ngSwitch]="kind">
				<svg:g *ngSwitchCase="'tax'">
					<path class="ink" d="M22 28h96M22 62h130" />
					<text x="20" y="107" font-size="17" fill="#26313f">ABC000000X00</text>
					<path class="soft" d="M21 136h176M21 152h150M21 168h168" />
					<path class="ink" d="M22 193h88" />
					<path d="M160 226h36v36h-36z" fill="#26313f" />
					<path d="M166 232h9v9h-9zM181 232h9v9h-9zM166 247h9v9h-9z" fill="#fff" />
				</svg:g>
				<svg:g *ngSwitchCase="'address'">
					<rect width="216" height="46" rx="4" fill="#e6e0d2" />
					<path class="ink" d="M22 23h96M22 70h130M22 100h108M22 144h72" />
					<path class="soft" d="M21 178h176M21 194h176M21 210h110" />
					<path
						fill="#b8a98a"
						d="M22 242h14v20H22zM44 228h14v34H44zM66 236h14v26H66zM88 222h14v40H88zM110 232h14v30h-14zM132 240h14v22h-14zM154 226h14v36h-14zM176 234h14v28h-14z"
					/>
				</svg:g>
				<svg:g *ngSwitchCase="'bank'">
					<path d="M20 40V26l14-9 14 9v14ZM16 42h36" fill="#dfe5f7" stroke="#26313f" stroke-width="2.4" />
					<path class="ink" d="M64 30h66M22 80h130M22 146h20M54 146h20M86 146h20M118 146h20" />
					<path class="soft" d="M21 104h176M21 120h120M21 184h176M21 200h176M21 216h176M21 232h100" />
				</svg:g>
				<svg:g *ngSwitchDefault>
					<path class="ink" d="M22 32h130M22 80h130M22 157h104" />
					<path class="soft" d="M21 50h70M21 102h176M21 118h168M21 134h116M21 178h176M21 194h150" />
					<path d="M20 244c14-18 20 10 34-3s18-5 30 3 20-10 34-3" stroke="#26313f" stroke-width="2" />
					<ng-container *ngIf="kind === 'deed'">
						<svg:circle cx="170" cy="236" r="26" stroke="#6b4f9a" stroke-width="2.5" />
						<svg:circle cx="170" cy="236" r="18" stroke="#6b4f9a" stroke-width="1.5" />
					</ng-container>
				</svg:g>
			</ng-container>
			<ng-container *ngIf="isMarked">
				<svg:g *ngFor="let mark of marks[kind]; let i = index" [attr.transform]="'translate(' + mark.x + ' ' + mark.y + ')'">
					<rect
						[attr.width]="mark.width"
						[attr.height]="mark.height"
						rx="5"
						stroke="#0c0a08"
						stroke-width="2.2"
						stroke-dasharray="5 4"
					/>
					<circle [attr.cx]="mark.width" r="12" fill="#0c0a08" />
					<text [attr.x]="mark.width" y="5" font-size="14" fill="#fff" text-anchor="middle">
						{{ i + 1 }}
					</text>
				</svg:g>
			</ng-container>
		</svg>
	`,
})
export class PaperArtComponent {
	@Input() isMarked = false;
	@Input() kind: PaperKind = "other";

	readonly marks = PAPER_MARKS;
}
