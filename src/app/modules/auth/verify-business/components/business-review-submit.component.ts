import { CommonModule } from "@angular/common";
import { Component, ElementRef, ViewChild } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { redirectForCurrentHost } from "app/core/auth/panel-url";
import { VerifyBusinessSessionService } from "../verify-business-session.service";
import { CorporateDocument, CorporateDocumentCategory } from "../verify-business.types";
import { countVerifiedRepresentatives } from "../verify-business-flow";
import { isAllowedExternalRedirectUrl } from "app/core/auth/external-redirect.util";

@Component({
	selector: "business-review-submit",
	standalone: true,
	imports: [CommonModule, FormsModule, TranslocoModule],
	templateUrl: "./business-review-submit.component.html",
	styleUrls: ["./business-review-submit.component.scss"],
})
export class BusinessReviewSubmitComponent {
	@ViewChild("attestationCheckbox") attestationCheckbox?: ElementRef<HTMLInputElement>;
	@ViewChild("errorBanner") errorBanner?: ElementRef<HTMLElement>;
	@ViewChild("tier1KycBtn") tier1KycBtn?: ElementRef<HTMLButtonElement>;

	submittedAttempt = false;
	validationAnnouncement = "";

	constructor(
		public session: VerifyBusinessSessionService,
		private _transloco: TranslocoService,
	) {}

	get activeDocuments(): CorporateDocument[] {
		return (this.session.documents || []).filter((d) => !d.supersededAt);
	}

	get verifiedRepsCount(): number {
		return countVerifiedRepresentatives(this.session.representatives);
	}

	get minVerifiedRequired(): number {
		return this.session.flowPolicy?.minVerifiedRepresentatives ?? 1;
	}

	get isTier1KycIncomplete(): boolean {
		return Boolean(
			this.session.flowPolicy?.enableProgressiveTiers &&
				this.session.flowPolicy?.tier1RequiresRepresentativeKyc &&
				this.verifiedRepsCount < this.minVerifiedRequired,
		);
	}

	get hasCustomerNotes(): boolean {
		return (
			(this.session.missingDocumentNotes?.length || 0) > 0 ||
			Boolean(this.session.submissionNotes?.trim())
		);
	}

	/** Status of the application, also when a finished one is opened again. */
	get submittedStatus(): string {
		return String(this.session.submissionResult?.status || this.session.dossierStatus || "").toUpperCase();
	}

	get isPartialSubmission(): boolean {
		return this.submittedStatus === "SUBMITTED_PARTIAL";
	}

	get isRejected(): boolean {
		return this.submittedStatus === "FAILED" || this.submittedStatus === "REJECTED";
	}

	get isApproved(): boolean {
		return ["COMPLETED", "COMPLETED_WITHOUT_REPRESENTATIVES", "APPROVED"].includes(this.submittedStatus);
	}

	get submittedTitleKey(): string {
		if (this.isRejected) return "verifyBusiness.statusRejected";
		return this.isPartialSubmission ? "verifyBusiness.submittedPartialTitle" : "verifyBusiness.submittedSuccessTitle";
	}

	get submittedDescKey(): string {
		if (this.isRejected) return "verifyBusiness.submittedRejectedDesc";
		if (this.isApproved) return "verifyBusiness.submittedApprovedDesc";
		if (this.isPartialSubmission) return "verifyBusiness.submittedPartialDesc";
		if (this.submittedStatus === "PENDING_REPRESENTATIVES") return "verifyBusiness.submittedPendingRepsDesc";
		return "verifyBusiness.submittedReviewDesc";
	}

	get submittedStatusKey(): string {
		if (this.isRejected) return "verifyBusiness.statusRejected";
		return this.isApproved ? "verifyBusiness.statusApproved" : "verifyBusiness.statusInReview";
	}

	categoryLabelKey(cat: CorporateDocumentCategory): string {
		const map: Record<CorporateDocumentCategory, string> = {
			business_document: "verifyBusiness.slotBusinessTitle",
			tax_document: "verifyBusiness.slotTaxTitle",
			bank_document: "verifyBusiness.slotBankTitle",
			proof_of_address: "verifyBusiness.slotOtherTitle",
			other: "verifyBusiness.slotOtherTitle",
		};
		return map[cat] || "";
	}

	canSubmit(): boolean {
		return this.session.legalAttestation === true;
	}

	editCompany(): void {
		this.session.goTo("company");
	}

	editDocuments(): void {
		this.session.goTo("documents");
	}

	editRepresentatives(): void {
		this.session.goTo("representatives");
	}

	submit(): void {
		if (this.session.busy) return;
		this.session.error = null;

		const incomplete = this.session.firstIncompleteStep();
		if (incomplete) {
			const messageKey = {
				company: "verifyBusiness.errCompanyRequiredFields",
				documents: "verifyBusiness.errMissingRequiredDocs",
				representatives: this.session.representatives.length
					? "verifyBusiness.errRequiredRepFields"
					: "verifyBusiness.errAtLeastOneRep",
			}[incomplete as "company" | "documents" | "representatives"];
			this.session.goTo(incomplete);
			this.session.error = this._transloco.translate(messageKey);
			this.session.changed.next();
			return;
		}

		if (this.isTier1KycIncomplete) {
			const msg =
				this._transloco.translate("verifyBusiness.errRepresentativeKycRequired") ||
				"At least one legal representative must complete identity verification (KYC) before submitting.";
			this.session.error = msg;
			this.validationAnnouncement = "";
			setTimeout(() => {
				this.validationAnnouncement = msg;
				this.tier1KycBtn?.nativeElement?.focus();
			}, 0);
			return;
		}

		if (!this.canSubmit()) {
			this.submittedAttempt = true;
			const msg =
				this._transloco.translate("verifyBusiness.errAttestationRequired") ||
				"Please accept the sworn attestation declaration before submitting.";
			this.session.error = msg;
			this.validationAnnouncement = "";
			setTimeout(() => {
				this.validationAnnouncement = msg;
				this.attestationCheckbox?.nativeElement?.focus();
			}, 0);
			return;
		}

		this.validationAnnouncement = "";
		this.session.submitRegistration().subscribe((ok) => {
			if (ok) return;
			// The message is at the top and the button at the bottom: bring it into view.
			setTimeout(() => this.errorBanner?.nativeElement?.scrollIntoView({ block: "center" }), 0);
		});
	}

	get redirectUrl(): string | undefined {
		const url = this.session.projectFlow?.integrations?.redirectUrl;

		return url ? redirectForCurrentHost(url) : url;
	}

	redirectNow(): void {
		if (isAllowedExternalRedirectUrl(this.redirectUrl)) {
			window.location.href = this.redirectUrl;
		}
	}
}
