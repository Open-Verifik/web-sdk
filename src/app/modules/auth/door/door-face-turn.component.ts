import { CommonModule } from "@angular/common";
import { Component, ElementRef, ViewChild } from "@angular/core";
import { TranslocoModule } from "@ngneat/transloco";

import type { FaceTracker } from "../verify/liveness-3d/core/face-tracker";
import type { LivenessHint, LivenessPose } from "../verify/liveness-3d/core/liveness-3d.engine";
import { VerifySelfie3dComponent } from "../verify/liveness-3d/verify-selfie-3d.component";
import { ringPath, turnRingPath } from "./door-icons";

/** On a slow connection the person gets the plain selfie instead of a long wait. */
const LOAD_LIMIT_MS = 12_000;

const TITLES: Record<LivenessPose, string> = { center: "door.face_title", left: "door.turn_left", right: "door.turn_right" };

const TIPS: Record<LivenessHint, string> = {
	centerFace: "door.face_center",
	faceCamera: "verify.selfieStraight",
	hold: "verify.selfieSteady",
	lookStraight: "door.face_level",
	moveBack: "verify.selfieFarther",
	moveCloser: "verify.selfieCloser",
	multipleFaces: "door.face_one",
	noFace: "door.face_center",
	slower: "door.face_slower",
	tooDark: "door.face_light",
};

/** The guided head turn of /verify, seen through the window of the door: find the face, then turn to each side. */
@Component({
	selector: "door-face-turn",
	standalone: true,
	imports: [CommonModule, TranslocoModule],
	styles: [
		`
			:host {
				color: var(--accent);
			}

			.net {
				position: absolute;
				inset: 12%;
				width: 76%;
				height: 76%;
				border-radius: 50%;
				transform: scaleX(-1);
			}

			.guide {
				position: absolute;
				bottom: 1%;
				left: 50%;
				width: 27%;
				height: 27%;
				border-radius: 50%;
				background: #fff;
				opacity: 0;
				transform: translateX(-50%);
			}

			.guide.is-on {
				opacity: 1;
			}
		`,
	],
	template: `
		<div class="dp-window is-mirrored">
			<video #video autoplay muted playsinline></video>
			<canvas #overlay class="net" aria-hidden="true" [hidden]="isStuck"></canvas>
			<svg viewBox="0 0 300 300" aria-hidden="true">
				<path stroke="#ccd1df" [attr.d]="emptyRing" />
				<path #ticks stroke="var(--accent)" />
			</svg>
			<canvas #guide class="guide" aria-hidden="true" [class.is-on]="isTurning"></canvas>
		</div>
	`,
})
export class DoorFaceTurnComponent extends VerifySelfie3dComponent {
	@ViewChild("ticks") ticksRef?: ElementRef<SVGPathElement>;

	readonly emptyRing = ringPath();

	/** The door opens as soon as the last side is done. */
	protected override _finishMs = 0;

	private _loading?: Promise<FaceTracker>;

	get isTurning(): boolean {
		return this.view === "camera" && this.ready && this._pose !== "center";
	}

	get isStuck(): boolean {
		return this.view === "problem";
	}

	get titleKey(): string {
		if (this.isStuck) return "door.turn_failed_title";

		return this.isTurning ? TITLES[this._pose] : TITLES.center;
	}

	get tipKey(): string {
		if (this.isStuck) return "door.turn_failed_sub";
		if (!this.ready) return "door.face_wait";
		if (this._hintKey) return TIPS[this._hintKey];

		return this.isTurning ? "door.turn_tip" : "door.face_center";
	}

	override start(): Promise<void> {
		// Loads while the person answers the camera question. A failure is handled when the camera is on.
		this._loadTracker().catch(() => undefined);

		return super.start();
	}

	protected override _loadTracker(): Promise<FaceTracker> {
		if (!this._loading) {
			const limit = new Promise<never>((_, reject) => setTimeout(() => reject(new Error("too slow")), LOAD_LIMIT_MS));

			this._loading = Promise.race([super._loadTracker(), limit]);
		}

		return this._loading;
	}

	protected override _render(): void {
		// The title and the tip are on the page around this window.
		this._zone.run(() => this._cdr.markForCheck());
		super._render();
	}

	protected override _drawRing(): void {
		const path = this.ticksRef?.nativeElement;

		if (!path) return;

		const side = (pose: LivenessPose): number => {
			if (this._capturedPoses.includes(pose)) return 1;

			return this._pose === pose ? this._shownProgress : 0;
		};
		const ring = this._pose === "center" ? ringPath(this._shownProgress) : turnRingPath(side("left"), side("right"));

		if (path.getAttribute("d") !== ring) path.setAttribute("d", ring);
	}
}
