import { CommonModule } from "@angular/common";
import { Component } from "@angular/core";

import { ImageScan } from "app/modules/auth/project";
import { VerifySelfie3dComponent } from "app/modules/auth/verify/liveness-3d/verify-selfie-3d.component";

/** Dev-only page to try the guided 3D selfie on its own, without a project or the API. */
@Component({
	selector: "selfie-3d-test",
	standalone: true,
	imports: [CommonModule, VerifySelfie3dComponent],
	template: `
		<main style="max-width: 420px; margin: 0 auto; padding: 24px 20px; --style-cta: #1c6cff; --style-cta-text: #fff">
			<h1 style="font-size: 28px; font-weight: 800; margin-bottom: 16px">Verify with a selfie</h1>
			<verify-selfie-3d
				*ngIf="!fallback"
				[phase]="phase"
				[isHumanAuthn]="true"
				(captured)="onCaptured($event)"
				(permissionDenied)="events.push('permissionDenied')"
				(unavailable)="fallback = true; events.push('unavailable')"
			></verify-selfie-3d>
			<p *ngIf="fallback" data-test="fallback">The flow would show the oval selfie here.</p>
			<p data-test="events" style="margin-top: 16px; font-size: 12px; color: #64748b">{{ events.join(", ") }}</p>
			<p *ngIf="photo" data-test="photo" style="font-size: 12px; color: #64748b">{{ photo }}</p>
		</main>
	`,
})
export class Selfie3dTestComponent {
	events: string[] = [];
	fallback = false;
	phase: "idle" | "liveness" = "idle";
	photo = "";

	onCaptured(scan: ImageScan): void {
		this.events.push("captured");
		this.phase = "liveness";

		const image = new Image();

		image.onload = () => (this.photo = `${image.width}x${image.height}`);
		image.src = scan.rawImage || "";
	}
}
