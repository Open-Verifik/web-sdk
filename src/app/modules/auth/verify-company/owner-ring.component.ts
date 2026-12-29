import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, Input } from "@angular/core";

import { ICONS, SEAL_SHAPE } from "./company-art";
import { PersonState } from "./owners-flow";

const AROUND = 2 * Math.PI * 28;

/** A person as a ring that fills with their share. Their seal lands when they have verified. */
@Component({
	selector: "owner-ring",
	standalone: true,
	imports: [CommonModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	styles: [
		`
			:host {
				display: block;
				flex: none;
				width: 64px;
			}
			svg {
				display: block;
				overflow: visible;
				width: 100%;
			}
			text {
				font-size: 16px;
				font-weight: 700;
			}
		`,
	],
	template: `
		<svg viewBox="0 0 64 64" aria-hidden="true">
			<circle cx="32" cy="32" r="28" fill="#fff" stroke="#d9dce8" stroke-width="5" />
			<circle
				*ngIf="share > 0"
				cx="32"
				cy="32"
				r="28"
				fill="none"
				stroke="#0c0a08"
				stroke-width="5"
				[attr.stroke-dasharray]="filled"
				transform="rotate(-90 32 32)"
			/>
			<circle cx="32" cy="32" r="21" fill="#eceef8" />
			<text x="32" y="38" text-anchor="middle" fill="#0c0a08">{{ initials }}</text>
			<g *ngIf="state === 'done'" transform="translate(40 38) scale(.56)">
				<path [attr.d]="seal" fill="#297a3a" stroke="#fff" stroke-width="5" paint-order="stroke" />
				<path
					transform="translate(12 12)"
					[attr.d]="icons.check"
					fill="none"
					stroke="#fff"
					stroke-width="3.4"
					stroke-linecap="round"
				/>
			</g>
			<g *ngIf="state === 'failed' || state === 'declined'" transform="translate(40 38) scale(.56)">
				<circle cx="24" cy="24" r="22" fill="#b3261e" stroke="#fff" stroke-width="4" />
				<path
					transform="translate(12 12)"
					[attr.d]="icons.remove"
					fill="none"
					stroke="#fff"
					stroke-width="3.4"
					stroke-linecap="round"
				/>
			</g>
			<g *ngIf="state === 'invited' || state === 'started' || state === 'review'" transform="translate(40 38) scale(.56)">
				<circle cx="24" cy="24" r="21" fill="#fff" stroke="#4f5874" stroke-width="3" />
				<path
					transform="translate(9 9) scale(1.25)"
					[attr.d]="state === 'invited' ? icons.mail : icons.clock"
					fill="none"
					stroke="#4f5874"
					stroke-width="2.2"
					stroke-linecap="round"
				/>
			</g>
		</svg>
	`,
})
export class OwnerRingComponent {
	@Input() initials = "";
	@Input() share = 0;
	@Input() state: PersonState | null = null;

	readonly icons = ICONS;
	readonly seal = SEAL_SHAPE;

	get filled(): string {
		return `${(AROUND * Math.min(this.share, 100)) / 100} ${AROUND}`;
	}
}
