import { CommonModule } from "@angular/common";
import { Component, EventEmitter, Input, OnInit, Output, TemplateRef } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule } from "@ngneat/transloco";

import { VerifySelfie3dComponent } from "../verify/liveness-3d/verify-selfie-3d.component";
import { VerifyCameraComponent } from "../verify/verify-camera.component";
import { needsEmailCode, needsPhoneCode, VerifyScreen } from "../verify/verify-flow";
import { VerifyHumanIdComponent } from "../verify/verify-human-id.component";
import { VerifySelfieComponent } from "../verify/verify-selfie.component";
import { VerifySessionService } from "../verify/verify-session.service";
import { BEFORE_CONTACT, Translate, VerifyShellComponent, VerifyView } from "../verify/verify-shell.component";
import { V4ArtComponent } from "./v4-art.component";
import { Backdrop, backdropOf, backdropPalette } from "../backdrop/backdrop";
import { PageBackdropComponent } from "../backdrop/page-backdrop.component";
import { v4Palette } from "./v4-palette";
import { V4_STEP_ICONS, V4PassComponent, V4Seal, V4SealKey } from "./v4-pass.component";

export type V4View = VerifyView;

/** How a page is laid out on a phone. A computer always shows the pass on one side and the step on the other. */
export type V4Layout = "pass" | "plain" | "camera" | "finale";

export interface V4Result {
	icon: V4SealKey;
	labelKey: string;
	status: "later" | "received" | "verified";
	value: string;
	valueKey?: string;
}

const LAYOUTS: Partial<Record<V4View, V4Layout>> = {
	signup: "pass",
	kycPrompt: "pass",
	consent: "pass",
	front: "camera",
	back: "camera",
	flip: "camera",
	submitted: "finale",
};

/**
 * SmartEnroll v4. It draws the same session as /verify, so every rule, check and API call is shared: only the pages are
 * different, and the few choices about when to move on by itself.
 */
@Component({
	selector: "verify-v4",
	standalone: true,
	imports: [
		CommonModule,
		FormsModule,
		PageBackdropComponent,
		TranslocoModule,
		V4ArtComponent,
		V4PassComponent,
		VerifyCameraComponent,
		VerifyHumanIdComponent,
		VerifySelfie3dComponent,
		VerifySelfieComponent,
	],
	templateUrl: "./verify-v4.component.html",
	styleUrls: ["./verify-v4.component.scss"],
	providers: [VerifySessionService],
})
export class VerifyV4Component extends VerifyShellComponent implements OnInit {
	/** Where the code for the phone leads. */
	@Input() entryPath: VerifySessionService["entryPath"] = "v4";
	/** Another flow's own page, in the place of this step. */
	@Input() page: TemplateRef<unknown> | null = null;
	@Input() canLeavePage = false;
	/** What stands beside the step in the place of the pass. */
	@Input() side: TemplateRef<unknown> | null = null;
	/** Another flow's colors for the buttons. */
	@Input() colors: Record<string, string> = {};
	@Output() pageLeft = new EventEmitter<void>();

	readonly icons = V4_STEP_ICONS;
	override ngOnInit(): void {
		this.session.entryPath = this.entryPath;
		super.ngOnInit();
	}

	get backdrop(): Backdrop {
		return backdropOf(this.session.project?.branding?.backgroundStyle);
	}

	get palette(): Record<string, string> {
		const branding = this.session.project?.branding;

		const palette = v4Palette(branding?.buttonColor, branding?.buttonTextColor);

		return { ...palette, ...backdropPalette(this.backdrop, palette), ...this.colors };
	}

	/** Both places are white, so a project with a light logo gives a second one for them. */
	get logo(): string | null {
		const branding = this.session.project?.branding;

		return branding?.logoOnWhite || branding?.logo || null;
	}

	get layout(): V4Layout {
		if (this.page) return "plain";
		if (this.view === "submitted" && this.session.finalDocumentError) return "plain";

		return LAYOUTS[this.view] || "plain";
	}

	/** "Step 2 of 4": the finish is not a step. */
	get stepCount(): number {
		return this.segments.length - 1;
	}

	/** A project can ask for consent before the sign-up form. Those first pages have no number yet. */
	get isStepShown(): boolean {
		const { registration, screen, showHeader } = this.session;
		const isEarly = !registration && (screen === "kycPrompt" || screen === "consent" || screen === "decline");

		return showHeader && this.stepCount > 0 && !isEarly;
	}

	get stepNumber(): number {
		const { retryTarget, screen } = this.session;

		// The engine counts every new try as part of the face step, also when it is about the ID.
		if (screen === "retry" && retryTarget === "front") return this.segments.indexOf("document") + 1;

		return Math.min(this.progressAt + 1, this.stepCount);
	}

	// The pass ------------------------------------------------------------------------------------------------------

	get passPhoto(): string | null {
		return this.session.submittedSelfie;
	}

	get passLines(): string[] {
		const { draft, settings } = this.session;
		const lines: string[] = [];

		if (settings?.email) lines.push(draft.email.trim());
		if (settings?.phone) lines.push(draft.phone.trim() ? `${draft.countryCode} ${draft.phone}`.trim() : "");

		return lines;
	}

	get seals(): V4Seal[] {
		const { registration, screen, settings } = this.session;

		if (!settings) return [];

		const seals: V4Seal[] = [];
		const isPastContact = !BEFORE_CONTACT.has(screen) && Boolean(registration);

		if (needsEmailCode(settings, false)) {
			seals.push({ key: "email", isDone: isPastContact && registration?.emailValidation?.status === "validated" });
		}
		if (needsPhoneCode(settings, false)) {
			seals.push({ key: "phone", isDone: isPastContact && registration?.phoneValidation?.status === "validated" });
		}
		if (!seals.length && !this.session.isRepresentativeKyc) seals.push({ key: "contact", isDone: isPastContact });
		if (settings.document !== "skip") seals.push({ key: "document", isDone: this.isDocumentDone });
		if (settings.liveness !== "skip") seals.push({ key: "selfie", isDone: this.isSelfieDone });

		return seals;
	}

	/** Read, matched and confirmed: not just sent. */
	get isDocumentDone(): boolean {
		if (this.session.screen === "handoff") return ["liveness", "completed"].includes(this.session.handoffPhase);

		const document = this.session.registration?.documentValidation;

		if (!document || document.status === "FAILED" || this.session.documentMismatch) return false;

		return ["selfieIntro", "selfie", "submitted", "humanId"].includes(this.session.screen);
	}

	get isSelfieDone(): boolean {
		return this.isCompleted && Boolean(this.session.registration?.biometricValidation);
	}

	/** The big line beside the pass. */
	get headline(): { params: Record<string, string>; sub: string; title: string } {
		const params = { name: this.firstName, project: this.projectName };

		if (this.session.screen === "submitted" && !this.session.finalDocumentError) {
			if (this.session.isContactOnly || this.session.completedWithoutKyc) {
				return { params, sub: this.submittedSubtitleKey, title: "verify.submittedSkippedTitle" };
			}
			if (!this.isCompleted) return { params, sub: "v4.asideSentSub", title: "v4.asideSent" };

			const isWhole = this.seals.every((seal) => seal.isDone);

			return { params, sub: isWhole ? "v4.asideDoneSub" : "v4.doneBody", title: params.name ? "v4.asideDone" : "v4.asideDoneNoName" };
		}

		return params.name
			? { params, sub: "v4.asideHiSub", title: "v4.asideHi" }
			: { params, sub: "v4.asideStartSub", title: "v4.asideStart" };
	}

	/** One line for each thing the project received. */
	get results(): V4Result[] {
		const { activeEmailTarget, activePhoneTarget, registration, settings, skippedLiveness, template } = this.session;
		const results: V4Result[] = [];

		if (settings?.email && activeEmailTarget) {
			results.push({
				icon: "email",
				labelKey: "verify.emailLabel",
				status: registration?.emailValidation?.status === "validated" ? "verified" : "received",
				value: activeEmailTarget,
			});
		}
		if (settings?.phone && activePhoneTarget) {
			results.push({
				icon: "phone",
				labelKey: "verify.phoneLabel",
				status: registration?.phoneValidation?.status === "validated" ? "verified" : "received",
				value: activePhoneTarget,
			});
		}
		if (registration?.documentValidation) {
			results.push({
				icon: "document",
				labelKey: "verify.submittedCheckDocument",
				status: this.isCompleted ? "verified" : "received",
				value: template?.name || "",
				valueKey: this.categoryLabel(this.session.category),
			});
		}
		if (registration?.biometricValidation && !skippedLiveness) {
			results.push({
				icon: "selfie",
				labelKey: "verify.submittedCheckLiveness",
				status: this.isCompleted ? "verified" : "received",
				value: "",
			});
		}
		if (this.showDeferredKycRow) {
			results.push({
				icon: "document",
				labelKey: "verify.submittedCheckKycDeferred",
				status: "later",
				value: "",
				valueKey: "verify.submittedCheckKycDeferredDesc",
			});
		}

		return results;
	}

	trackField(_index: number, field: { key: string }): string {
		return field.key;
	}

	override goBack(): void {
		if (this.page) {
			this.pageLeft.emit();
			return;
		}

		super.goBack();
	}
}
