import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, Input } from "@angular/core";

import { Pane, panesOf, SideBackground } from "./company-scene";

interface Front {
	d: string;
	isNear?: boolean;
	panes: Pane[];
}

/** Two halves of a street. Each one holds on to its edge, so the file never hides it, however wide the side is. */
const LEFT: Front[] = [
	{ d: "M0 118H84V86H104V118H122V620H0Z", panes: panesOf(20, 146, 4, 13) },
	{ d: "M104 214 186 172V620H104Z", panes: panesOf(136, 226, 2, 11) },
	{ d: "M0 330H70V304H92V330H98V620H0Z", isNear: true, panes: panesOf(16, 354, 3, 7) },
	{ d: "M170 356H288V620H170Z", isNear: true, panes: panesOf(190, 380, 4, 6) },
];

const RIGHT: Front[] = [
	{ d: "M196 40H204V72H214V96H300V620H176V96H196Z", panes: panesOf(196, 122, 4, 14) },
	{ d: "M98 196H190V620H98Z", panes: panesOf(116, 222, 3, 11) },
	{ d: "M212 300 300 262V620H212Z", isNear: true, panes: panesOf(234, 322, 3, 8) },
	{ d: "M10 372H124V620H10Z", isNear: true, panes: panesOf(30, 396, 4, 6) },
];

/** What is around the company's file. In our own drawing, a quarter of the windows light up with each seal. */
@Component({
	selector: "company-scene",
	standalone: true,
	imports: [CommonModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: { "aria-hidden": "true" },
	styles: [
		`
			:host {
				position: absolute;
				inset: 0;
				z-index: -1;
				overflow: hidden;
				pointer-events: none;
			}

			.picture {
				position: absolute;
				inset: 0;
				background: #14161a center / cover;
			}

			/* The words stand on the picture's top and bottom, whatever it shows there. */
			.picture::after {
				content: "";
				position: absolute;
				inset: 0;
				background: linear-gradient(rgb(8 10 14 / 0.68), rgb(8 10 14 / 0.56) 76px, rgb(8 10 14 / 0.16) 180px, rgb(8 10 14 / 0.16) calc(100% - 270px), rgb(8 10 14 / 0.72) calc(100% - 170px));
			}

			svg {
				position: absolute;
				top: 8px;
				left: 0;
				height: 330px;
			}

			svg + svg {
				right: 0;
				left: auto;
			}

			path {
				fill: var(--street-far);
			}

			.is-near path {
				fill: var(--street-near);
			}

			rect {
				fill: var(--street-ground);
				transition: fill 0.6s;
			}

			/* On a computer the street stands on the ground that the words are on. */
			@media (min-width: 960px) {
				svg {
					top: auto;
					bottom: 90px;
					height: min(82%, 780px);
				}

				/* A phone has its text on the street, so there the lights stay off. */
				.is-lit {
					fill: rgb(255 255 255 / 0.82);
				}
			}

			@media (max-width: 959.98px) {
				.picture::after {
					background: rgb(8 10 14 / 0.58);
				}
			}

			@media (prefers-reduced-motion: reduce) {
				rect {
					transition: none;
				}
			}
		`,
	],
	template: `
		<div *ngIf="background === 'picture'" class="picture" [style.background-image]="image"></div>
		<ng-container *ngIf="background === 'scene'">
			<svg *ngFor="let half of halves" viewBox="0 0 300 620">
				<g *ngFor="let front of half" [class.is-near]="front.isNear">
					<path [attr.d]="front.d" />
					<rect
						*ngFor="let pane of front.panes"
						[attr.x]="pane.x"
						[attr.y]="pane.y"
						[class.is-lit]="pane.part < lit"
						width="11"
						height="16"
						rx="1.5"
					/>
				</g>
			</svg>
		</ng-container>
	`,
})
export class CompanySceneComponent {
	@Input() background: SideBackground = "scene";
	/** How many of the four seals have landed. */
	@Input() lit = 0;
	@Input() picture = "";

	readonly halves = [LEFT, RIGHT];

	get image(): string {
		return `url(${JSON.stringify(this.picture)})`;
	}
}
