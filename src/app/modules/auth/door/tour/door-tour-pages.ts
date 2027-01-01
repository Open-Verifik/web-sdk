import { CommonModule } from "@angular/common";
import { AfterViewInit, Component, forwardRef, Input, OnInit } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { RouterModule } from "@angular/router";
import { FuseAlertComponent } from "@fuse/components/alert";
import { TranslocoModule } from "@ngneat/transloco";

import { LanguagesComponent } from "app/layout/common/languages/languages.component";
import { HumanIdLoginComponent } from "../../human-id-login/human-id-login.component";
import { MagicLinkVerifyComponent } from "../../magic-link/magic-link-verify.component";
import { AuthMfaStepComponent } from "../../mfa-step/mfa-step.component";
import { V4ArtComponent } from "../../verify-v4/v4-art.component";
import { VerifySelfieComponent } from "../../verify/verify-selfie.component";
import { DoorBothComponent } from "../door-both.component";
import { DoorCodeComponent } from "../door-code.component";
import { DoorMfaComponent } from "../door-mfa.component";
import { DoorPageComponent } from "../door-page.component";
import { DoorSignInComponent } from "../door-sign-in.component";
import { DoorTourFaceComponent, FacePose, TourPose } from "./door-tour-face.component";

/*
 * The real pages of the door, with the same template. Each one starts from what the tour gives it instead of asking
 * the server, the camera or the device, so a change to a page shows up in the tour by itself.
 */

@Component({
	selector: "tour-sign-in",
	standalone: true,
	imports: [CommonModule, DoorCodeComponent, DoorMfaComponent, DoorPageComponent, FormsModule, ReactiveFormsModule, TranslocoModule, V4ArtComponent],
	templateUrl: "../door-sign-in.component.html",
})
export class TourSignInComponent extends DoorSignInComponent implements OnInit {
	@Input() set: object = {};

	override ngOnInit(): void {
		Object.assign(this, this.set);
	}
}

@Component({
	selector: "tour-both",
	standalone: true,
	imports: [CommonModule, DoorPageComponent, ReactiveFormsModule, TranslocoModule],
	templateUrl: "../door-both.component.html",
})
export class TourBothComponent extends DoorBothComponent implements OnInit {
	@Input() set: object = {};

	/** Never what this browser remembers of a real sign-in. */
	override get isReturning(): boolean {
		return false;
	}

	override ngOnInit(): void {
		Object.assign(this, this.set);
	}
}

@Component({
	selector: "tour-mfa",
	standalone: true,
	imports: [CommonModule, DoorCodeComponent, DoorPageComponent, FormsModule, TranslocoModule],
	templateUrl: "../door-mfa.component.html",
})
export class TourMfaComponent extends DoorMfaComponent implements OnInit {
	@Input() set: object = {};

	override async ngOnInit(): Promise<void> {
		Object.assign(this, this.set);
	}

	override async submit(): Promise<void> {
		// The tour has no code to check.
	}
}

@Component({
	selector: "tour-link",
	standalone: true,
	imports: [CommonModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, RouterModule, TranslocoModule, AuthMfaStepComponent, DoorMfaComponent, DoorPageComponent],
	templateUrl: "../../magic-link/magic-link-verify.component.html",
})
export class TourLinkComponent extends MagicLinkVerifyComponent implements OnInit {
	@Input() set: object = {};

	override async ngOnInit(): Promise<void> {
		Object.assign(this, this.set, { isDoor: true });
	}
}

const TITLES: Record<FacePose, string> = {
	center: "door.face_title",
	left: "door.turn_left",
	right: "door.turn_right",
	stuck: "door.turn_failed_title",
};

const TIPS: Record<FacePose, string> = {
	center: "door.face_center",
	left: "door.turn_tip",
	right: "door.turn_tip",
	stuck: "door.turn_failed_sub",
};

@Component({
	selector: "tour-face",
	standalone: true,
	imports: [
		CommonModule,
		FormsModule,
		RouterModule,
		TranslocoModule,
		MatButtonModule,
		MatIconModule,
		MatProgressSpinnerModule,
		FuseAlertComponent,
		LanguagesComponent,
		VerifySelfieComponent,
		DoorTourFaceComponent,
		DoorPageComponent,
	],
	providers: [{ provide: TourPose, useExisting: forwardRef(() => TourFaceComponent) }],
	templateUrl: "../../human-id-login/human-id-login.component.html",
})
export class TourFaceComponent extends HumanIdLoginComponent implements AfterViewInit, OnInit, TourPose {
	@Input() pose: FacePose = "center";
	/** The HumanID the person holds in front of the camera. */
	@Input() qr = "";
	@Input() set: object = {};

	/** Checks passed out of two, when the sign-in has two. */
	checks: number | null = null;

	override get checksDone(): number | null {
		return this.checks;
	}

	override ngOnInit(): void {
		const isStuck = this.pose === "stuck";
		const face = { canSkipTurn: this.pose !== "center", isStuck, tipKey: TIPS[this.pose], titleKey: TITLES[this.pose] };

		Object.assign(this, this.set, { isDoor: true });
		// The page asks its face step what to say. Here the tour answers, and the page's own search for that step is ignored.
		Object.defineProperty(this, "face", { get: () => face, set: () => undefined });
	}

	ngAfterViewInit(): void {
		if (this.qrVideoRef) this.qrVideoRef.nativeElement.poster = this.qr;
	}
}
