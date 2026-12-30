import { CommonModule } from "@angular/common";
import {
	ChangeDetectorRef,
	Component,
	ElementRef,
	EventEmitter,
	inject,
	Input,
	OnDestroy,
	OnInit,
	Output,
	TemplateRef,
	ViewChild,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule } from "@ngneat/transloco";
import { Subject, takeUntil } from "rxjs";

import { CountryService } from "app/core/services/country.service";
import { PromptTemplate } from "app/core/models/prompt-template.model";
import { ImageScan } from "app/modules/auth/project";
import { localeOf, nameOfCountry } from "../verify-company/company-words";
import { VerifySelfie3dComponent } from "../verify/liveness-3d/verify-selfie-3d.component";
import { VerifyCameraComponent } from "../verify/verify-camera.component";
import { documentNeedsBack, needsEmailCode, needsPhoneCode, VerifyScreen } from "../verify/verify-flow";
import { VerifyHumanIdComponent } from "../verify/verify-human-id.component";
import { VerifySelfieComponent } from "../verify/verify-selfie.component";
import { VerifySessionService } from "../verify/verify-session.service";
import { VerifyShellComponent } from "../verify/verify-shell.component";
import { isSameSide } from "./v4-same-side";
import { V4ArtComponent } from "./v4-art.component";
import { Backdrop, backdropOf, backdropPalette } from "../backdrop/backdrop";
import { PageBackdropComponent } from "../backdrop/page-backdrop.component";
import { v4Palette } from "./v4-palette";
import { V4_STEP_ICONS, V4PassComponent, V4Seal, V4SealKey } from "./v4-pass.component";

/** The session's screens, plus the two that only v4 has. */
export type V4View = VerifyScreen | "pick" | "checking";

/** How a page is laid out on a phone. A computer always shows the pass on one side and the step on the other. */
export type V4Layout = "pass" | "plain" | "camera" | "finale";

export interface V4Result {
	icon: V4SealKey;
	labelKey: string;
	status: "later" | "received" | "verified";
	value: string;
	valueKey?: string;
}

interface Issuer {
	country: string;
	name: string;
}

type Translate = (key: string, params?: Record<string, unknown>) => string;

const LAYOUTS: Partial<Record<V4View, V4Layout>> = {
	signup: "pass",
	kycPrompt: "pass",
	consent: "pass",
	front: "camera",
	back: "camera",
	flip: "camera",
	submitted: "finale",
};

const BEFORE_CONTACT = new Set<VerifyScreen>(["loading", "signup", "upgrade", "countryBlocked", "error"]);

/** Long enough to read "turn it over" and do it. The camera then opens by itself. */
const FLIP_MS = 2600;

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
export class VerifyV4Component extends VerifyShellComponent implements OnInit, OnDestroy {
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

	@ViewChild("title") titleRef?: ElementRef<HTMLElement>;

	readonly icons = V4_STEP_ICONS;
	/** Chosen by the person when a country has more than one version of the same ID. */
	versions: PromptTemplate[] = [];
	private _issuers: { from: unknown; language: string; list: Issuer[] } = { from: null, language: "", list: [] };
	countryMissing = false;
	/** The camera took the front again when the back was due. */
	isSameSideTwice = false;
	/** The design tour draws an ID where the camera would be. */
	isTour = false;

	private readonly _changes = inject(ChangeDetectorRef);
	private readonly _countryList = inject(CountryService);
	private readonly _gone$ = new Subject<void>();
	private _flipTimer: ReturnType<typeof setTimeout> | null = null;
	private _lastView: V4View = "loading";
	private _sendsItself = false;
	private _tappedShutter = false;
	private _codeSentOnce = false;

	override ngOnInit(): void {
		this.session.entryPath = this.entryPath;
		this.session.changed.pipe(takeUntil(this._gone$)).subscribe(() => this._onChange());
		super.ngOnInit();
	}

	override ngOnDestroy(): void {
		this._stopFlip();
		this._gone$.next();
		this._gone$.complete();
		super.ngOnDestroy();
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

	get view(): V4View {
		const { busy, screen, sheet } = this.session;

		if ((screen === "reviewFront" || screen === "reviewBack") && (busy || this._sendsItself)) return "checking";
		if (screen === "ready" || sheet === "document") return "pick";

		return screen;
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

	get passName(): string {
		const { draft, repContext, ocrDraft } = this.session;
		const typed = draft.fullName || [draft.firstName, draft.lastName].filter(Boolean).join(" ");
		const read = ocrDraft["fullName"] || [ocrDraft["firstName"], ocrDraft["lastName"]].filter(Boolean).join(" ");

		return (typed || repContext?.fullName || read || "").trim();
	}

	get firstName(): string {
		return BEFORE_CONTACT.has(this.session.screen) ? "" : this.passName.split(/\s+/)[0] || "";
	}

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

	/** The project's checks all passed. Anything else is "received", never "verified". */
	get isCompleted(): boolean {
		return this.session.screen === "submitted" && this.session.registration?.status === "COMPLETED";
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

	endTitle(t: Translate): string {
		if (!this.isCompleted || this.session.finalDocumentError) return t(this.submittedTitleKey);

		return this.firstName ? t("v4.doneTitle", { name: this.firstName }) : t("v4.doneTitleNoName");
	}

	endBody(t: Translate): string {
		if (!this.isCompleted || this.session.finalDocumentError) return t(this.submittedSubtitleKey);

		return t("v4.doneBody", { project: this.projectName });
	}

	trackField(_index: number, field: { key: string }): string {
		return field.key;
	}

	// The code ------------------------------------------------------------------------------------------------------

	get codeTarget(): string {
		return this.session.screen === "emailCode" ? this.session.activeEmailTarget : this.session.activePhoneTarget;
	}

	override onOtp(event: Event, index: number): void {
		super.onOtp(event, index);
		this._sendFullCode();
	}

	override onOtpPaste(event: ClipboardEvent): void {
		super.onOtpPaste(event);
		this._sendFullCode();
	}

	/** The first full code goes by itself. After a mistake the person presses the button, so no attempt is lost. */
	private _sendFullCode(): void {
		if (this._codeSentOnce || this.isTour || this.session.busy || this.session.resendingCode || !this.canContinue()) return;

		this._codeSentOnce = true;
		this.session.submitCode();
	}

	// The ID --------------------------------------------------------------------------------------------------------

	needsBack(category: string): boolean {
		return documentNeedsBack(category);
	}

	/** Not said for a company's owner whose ID has no template: only the server knows if it needs the back. */
	saysSides(category: string): boolean {
		return !this.session.isCompanyPerson || category === "passport" || this.session.hasTemplates(category);
	}

	/** An owner picks from every country, so the names are in their language and in its order. */
	get issuers(): Issuer[] {
		const { activeLang, countries, isCompanyPerson } = this.session;

		if (!isCompanyPerson) return countries.map(({ country }) => ({ country, name: country }));
		if (this._issuers.language === activeLang && this._issuers.from === countries) return this._issuers.list;

		const list = countries
			.map(({ code, country }) => ({ country, name: nameOfCountry(code.toUpperCase(), activeLang) }))
			.sort((a, b) => a.name.localeCompare(b.name, localeOf(activeLang)));

		this._issuers = { from: countries, language: activeLang, list };

		return list;
	}

	readonly byCountry = (_index: number, issuer: Issuer): string => issuer.country;

	pickCountry(country: string): void {
		this.countryMissing = false;
		this.versions = [];
		this.session.selectCountry(country);
	}

	pick(category: string): void {
		if (!this.session.country) {
			this.countryMissing = true;
			return;
		}

		this.session.selectCategory(category);

		if (this.session.templates.length > 1) {
			this.versions = this.session.templates;
			return;
		}

		this.session.confirmDocument();
	}

	pickVersion(template: PromptTemplate): void {
		this.session.selectTemplate(template);
		this.versions = [];
		this.session.confirmDocument();
	}

	override shutter(): void {
		this._tappedShutter = true;
		super.shutter();
	}

	/** A photo the camera took by itself already passed its checks, so it goes on without a question. */
	async onPhoto(scan: ImageScan): Promise<void> {
		const isTapped = this._tappedShutter;
		const isBack = this.session.captureSide === "back";

		this._tappedShutter = false;
		this._sendsItself = !isTapped;
		this.session.onCaptured(scan);

		if (isTapped) return;

		// A second photo of the front is left on the review page, where the person can take it again.
		if (isBack && (await isSameSide(this.session.frontDocumentImage, scan.rawImage || null))) {
			this._sendsItself = false;
			this.isSameSideTwice = true;
			this.session.changed.next();
			return;
		}

		if (this.session.pending === scan) this.session.submitPhoto();
	}

	goBack(): void {
		if (this.page) {
			this.pageLeft.emit();
			return;
		}
		if (this.versions.length) {
			this.versions = [];
			return;
		}

		this.session.back();
	}

	private _onChange(): void {
		const { screen } = this.session;

		if (screen !== "reviewFront" && screen !== "reviewBack") this._sendsItself = false;

		const view = this.view;

		if (view === this._lastView) return;

		const isFirst = this._lastView === "loading";
		this._lastView = view;
		this._stopFlip();
		this.versions = [];
		this._codeSentOnce = false;

		if (view === "pick") this._suggestCountry();
		if (view === "front" || view === "back") {
			this._tappedShutter = false;
			this.isSameSideTwice = false;
		}
		if (view === "flip" && !this.isTour && this.session.effectiveDocumentMethod === "scan") {
			this._flipTimer = setTimeout(() => this.session.readyForBack(), FLIP_MS);
		}
		if (!isFirst) {
			setTimeout(() => {
				window.scrollTo({ top: 0 });
				this.titleRef?.nativeElement.focus({ preventScroll: true });
			});
		}
	}

	/** Most people hold an ID from the country of their phone number. They can still change it. */
	private _suggestCountry(): void {
		const { countries, country, draft } = this.session;

		if (country) return;

		const matches =
			countries.length === 1
				? countries
				: countries.filter((option) => this._countryList.findCountryCodeByName(option.country) === draft.countryCode);

		if (matches.length === 1) {
			this.session.country = matches[0].country;
			this._changes.markForCheck();
		}
	}

	private _stopFlip(): void {
		if (this._flipTimer) clearTimeout(this._flipTimer);
		this._flipTimer = null;
	}
}
