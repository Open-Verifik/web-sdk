import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";
import { TranslocoModule } from "@ngneat/transloco";

import { VerifySelfieComponent } from "../verify/verify-selfie.component";
import { ringPath } from "./door-icons";

/** The selfie step of /verify, seen through the window of the door. */
@Component({
	selector: "door-face-still",
	standalone: true,
	imports: [CommonModule, TranslocoModule],
	template: `
		<div class="dp-window is-mirrored">
			<video #video autoplay muted playsinline></video>
			<canvas #still hidden></canvas>
			<svg viewBox="0 0 300 300" aria-hidden="true">
				<path stroke="#ccd1df" [attr.d]="emptyRing" />
				<path stroke="var(--accent)" [attr.d]="ring" />
			</svg>
		</div>
	`,
})
export class DoorFaceStillComponent extends VerifySelfieComponent {
	readonly emptyRing = ringPath();

	get ring(): string {
		return ringPath(this.progress);
	}

	/** The /verify hint speaks of an oval. Here there is a window. */
	get tipKey(): string {
		if (!this.cameraReady) return "door.face_wait";

		return this.hintKey === "verify.selfieCenter" ? "door.face_center" : this.hintKey;
	}
}
