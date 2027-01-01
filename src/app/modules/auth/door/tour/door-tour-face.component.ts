import { CommonModule } from "@angular/common";
import { Component, EventEmitter, inject, Input, Output } from "@angular/core";

import type { ImageScan } from "app/modules/auth/project";
import { ringPath, turnRingPath } from "../door-icons";
import { FACE_ART } from "./door-tour.data";

export type FacePose = "center" | "left" | "right" | "stuck";

/** The page around the window, which knows what the person is being asked to do. */
export abstract class TourPose {
	abstract pose: FacePose;
}

const RINGS: Record<FacePose, string> = {
	center: ringPath(0.6),
	left: turnRingPath(0.7, 0),
	right: turnRingPath(1, 0.5),
	stuck: "",
};

/** A drawn face where the camera would be. It takes the place of the real face step, so nothing asks for the camera. */
@Component({
	selector: "door-face",
	standalone: true,
	imports: [CommonModule],
	styles: [
		`
			.head {
				position: absolute;
				inset: 12%;
				overflow: hidden;
				border-radius: 50%;
				background: #cfd9e6;
				perspective: 520px;
			}

			.head i {
				position: absolute;
				inset: 0;
				background: center / cover no-repeat;
				transform: scaleX(-1);
			}

			.is-left i {
				transform: translateX(-7%) rotateY(-38deg) scaleX(-1);
			}

			.is-right i {
				transform: translateX(7%) rotateY(38deg) scaleX(-1);
			}
		`,
	],
	template: `
		<div class="dp-window">
			<div class="head" [ngClass]="'is-' + pose"><i [style.background-image]="face"></i></div>
			<svg viewBox="0 0 300 300" aria-hidden="true">
				<path stroke="#ccd1df" [attr.d]="emptyRing" />
				<path stroke="var(--accent)" [attr.d]="ring" />
			</svg>
		</div>
	`,
})
export class DoorTourFaceComponent {
	@Input() isHumanAuthn = false;

	@Output() captured = new EventEmitter<ImageScan>();
	@Output() permissionDenied = new EventEmitter<void>();

	readonly emptyRing = ringPath();
	readonly face = `url("${FACE_ART}")`;
	readonly pose = inject(TourPose).pose;
	readonly ring = RINGS[this.pose];
}
