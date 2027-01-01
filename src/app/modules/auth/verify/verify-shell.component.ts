import { CommonModule } from "@angular/common";
import { AfterViewChecked, ChangeDetectorRef, Component, ElementRef, OnDestroy, OnInit, Optional, ViewChild } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, Router } from "@angular/router";
import { TranslocoModule } from "@ngneat/transloco";
import QRCode from "qrcode";
import { Subject, combineLatest, takeUntil } from "rxjs";

import { CountryService } from "app/core/services/country.service";
import { isUsableAppRegistrationSessionToken } from "app/core/services/app-registration-session.storage";
import { PromptTemplate } from "app/core/models/prompt-template.model";
import { ImageScan } from "app/modules/auth/project";
import { SmartLivenessComponent } from "app/modules/auth/smart-enroll/smart-liveness/smart-liveness.component";
import { VerifyCameraComponent } from "./verify-camera.component";
import { VerifyHumanIdComponent } from "./verify-human-id.component";
import { VerifySelfie3dComponent } from "./liveness-3d/verify-selfie-3d.component";
import { VerifySelfieComponent } from "./verify-selfie.component";
import { PhoneLengthIssue } from "./verify-phone";
import { VerifySessionService } from "./verify-session.service";
import { documentNeedsBack, hasContactBlock, progressIndex, progressSegments, VerifyScreen } from "./verify-flow";
import { flowOrderFromQuery } from "app/core/classes/project-flow.class";
import { parseOptionalSdkField, parseVerifyEntry, sdkTokenSchema } from "app/core/validation";
import { V4ArtComponent } from "../verify-v4/v4-art.component";
import { isSameSide } from "../verify-v4/v4-same-side";
import { localeOf, nameOfCountry } from "../verify-company/company-words";
import { SmartLinkRuntimeService } from "../smart-link/smart-link-runtime.service";
import { heroOf, scenePalette, VerifyBackground, verifyBackgroundOf, VerifyHero } from "./verify-scene";
import { VerifySceneComponent } from "./verify-scene.component";
import {
	DEFAULT_VERIFY_LOGO_METRICS,
	parseVerifyStyle,
	resolveBrandAccent,
	resolveBrandCta,
	resolveBrandCtaShadow,
	resolveLogoMetrics,
	resolveSegmentOnText,
	resolveVerifyStyle,
	VERIFY_FONT_HREF,
	VerifyLogoMetrics,
	VerifyStyleId,
} from "./verify-style";

/** The session's screens, plus the two that only the page has: choosing the ID, and waiting while it is read. */
export type VerifyView = VerifyScreen | "pick" | "checking";

const STEPS = ["contact", "document", "selfie", "done"] as const;

type VerifyStep = (typeof STEPS)[number];

interface Issuer {
	country: string;
	name: string;
}

export type Translate = (key: string, params?: Record<string, unknown>) => string;

export const BEFORE_CONTACT = new Set<VerifyScreen>(["loading", "signup", "upgrade", "countryBlocked", "error"]);

/** Long enough to read "turn it over" and do it. The camera then opens by itself. */
const FLIP_MS = 2600;

@Component({
	selector: "verify-shell",
	standalone: true,
	imports: [
		CommonModule,
		FormsModule,
		TranslocoModule,
		VerifyCameraComponent,
		VerifySelfie3dComponent,
		VerifySelfieComponent,
		VerifyHumanIdComponent,
		VerifySceneComponent,
		V4ArtComponent,
		SmartLivenessComponent,
	],
	templateUrl: "./verify-shell.component.html",
	styleUrls: ["./verify-shell.component.scss"],
	providers: [VerifySessionService],
})
export class VerifyShellComponent implements OnInit, AfterViewChecked, OnDestroy {
	@ViewChild("qr") qr?: ElementRef<HTMLCanvasElement>;
	@ViewChild("file") file?: ElementRef<HTMLInputElement>;
	@ViewChild(VerifyCameraComponent) camera?: VerifyCameraComponent;

	@ViewChild("title") titleRef?: ElementRef<HTMLElement>;

	boxes = [0, 1, 2, 3, 4, 5];
	phoneTouched = false;
	editPhoneTouched = false;
	isDraggingFile = false;
	styleId: VerifyStyleId = "a";
	logoMetrics: VerifyLogoMetrics = { ...DEFAULT_VERIFY_LOGO_METRICS };
	returnTo: string | null = null;
	/** Chosen by the person when a country has more than one version of the same ID. */
	versions: PromptTemplate[] = [];
	countryMissing = false;
	/** The camera took the front again when the back was due. */
	isSameSideTwice = false;
	/** The design tour draws an ID where the camera would be. */
	isTour = false;

	private _destroy$ = new Subject<void>();
	private _preview: string | null = null;
	private _issuers: { from: unknown; language: string; list: Issuer[] } = { from: null, language: "", list: [] };
	private _flipTimer: ReturnType<typeof setTimeout> | null = null;
	private _lastView: VerifyView = "loading";
	private _sendsItself = false;
	private _tappedShutter = false;
	private _codeSentOnce = false;
	private _stage: { colors: Record<string, string>; key: string } = { colors: {}, key: "" };
	private _qrUrl = "";
	private _qrCanvasEl: HTMLCanvasElement | null = null;
	private _compactMql?: MediaQueryList;
	private _onCompactChange = (event: MediaQueryListEvent): void => {
		this.session.compact = event.matches;
		this._cdr.detectChanges();
	};

	constructor(
		public session: VerifySessionService,
		private _cdr: ChangeDetectorRef,
		private _countries: CountryService,
		private _route: ActivatedRoute,
		private _router: Router,
		@Optional() private _smartLink?: SmartLinkRuntimeService,
	) {}

	ngOnInit(): void {
		this._loadStyleFonts();
		this._compactMql = window.matchMedia("(max-width: 639px)");
		this.session.compact = this._compactMql.matches;
		this._compactMql.addEventListener?.("change", this._onCompactChange);
		this.session.changed.pipe(takeUntil(this._destroy$)).subscribe(() => {
			this._onChange();
			if (this.session.projectFlow?.target === "business" && !this.session.isRepresentativeKyc && !this.session.isCompanyPerson) {
				this._router.navigate(["/verify-business", this.session.projectId], {
					queryParamsHandling: "preserve",
					replaceUrl: true,
				});
				return;
			}
			this._applyStyle();
			this._cdr.detectChanges();
		});
		combineLatest([this._route.paramMap, this._route.queryParamMap])
			.pipe(takeUntil(this._destroy$))
			.subscribe(([params, query]) => {
				const parsedEntry = parseVerifyEntry({
					projectId: params.get("projectId") || "",
					token: query.get("token"),
					style: query.get("style"),
					order: query.get("order"),
					reverify: query.get("reverify"),
					smartLink: query.get("smartLink"),
					smartLinkSession: query.get("smartLinkSession"),
					smartLinkToken: query.get("smartLinkToken"),
					t: query.get("t"),
					rep: query.get("rep"),
					handoff: query.get("handoff"),
					requireKyc: query.get("requireKyc"),
					requireDocument: query.get("requireDocument"),
					email: query.get("email"),
					phone: query.get("phone"),
					countryCode: query.get("countryCode"),
					fullName: query.get("fullName"),
					returnTo: query.get("returnTo"),
				});
				if (!parsedEntry.success) {
					return;
				}
				const projectId = parsedEntry.data.projectId;
				this._preview = parsedEntry.data.style || null;
				this.session.previewStyle = parseVerifyStyle(this._preview);
				this.session.orderOverride = flowOrderFromQuery(parsedEntry.data.order) || null;
				const redeemedToken =
					typeof history !== "undefined" ? (history.state?.kybRedeemedToken as string | undefined) : undefined;
				const queryToken = parsedEntry.data.token;
				const rawToken = parseOptionalSdkField(sdkTokenSchema, redeemedToken) || queryToken || undefined;
				const reverifyMode = parsedEntry.data.reverify;
				const smartLinkCode = parsedEntry.data.smartLink;
				const smartLinkToken = parsedEntry.data.smartLinkToken || null;
				if (smartLinkCode) {
					const slParams = new URLSearchParams();
					slParams.set("smartLink", smartLinkCode);
					if (smartLinkToken) slParams.set("smartLinkToken", smartLinkToken);
					this._smartLink?.captureFromUrl(`?${slParams.toString()}`);
				}
				const requireKyc = parsedEntry.data.requireKyc;
				const requireDocument = parsedEntry.data.requireDocument;
				const prefillEmail = parsedEntry.data.email;
				const prefillPhone = parsedEntry.data.phone;
				const prefillCountryCode = parsedEntry.data.countryCode;
				const prefillFullName = parsedEntry.data.fullName;
				const isRepToken = Boolean(rawToken && !isUsableAppRegistrationSessionToken(rawToken));
				this.session.isRepresentativeKyc = Boolean(
					isRepToken || parsedEntry.data.rep || this.session.projectFlow?.target === "business",
				);
				if (parsedEntry.data.handoff) {
					this.session.markMobileHandoff(projectId);
				}
				this.returnTo = this._sanitizeReturnTo(parsedEntry.data.returnTo || null);
				this.session.hasReturnTo = Boolean(this.returnTo);
				this._applyStyle();
				this.session.open(projectId, rawToken, {
					requireKyc,
					requireDocument,
					reverifyMode,
					prefill: {
						email: prefillEmail,
						phone: prefillPhone,
						countryCode: prefillCountryCode,
						fullName: prefillFullName,
					},
				});
				if (typeof window !== "undefined" && window.history?.replaceState && (smartLinkToken || (reverifyMode && queryToken))) {
					const cleanParams = new URLSearchParams(window.location.search);
					cleanParams.delete("smartLinkToken");
					cleanParams.delete("t");
					if (reverifyMode && queryToken) cleanParams.delete("token");
					const qs = cleanParams.toString();
					window.history.replaceState(
						window.history.state,
						"",
						`${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash || ""}`
					);
				}
			});
	}

	ngAfterViewChecked(): void {
		if (this.session.screen !== "handoff" || !this.qr?.nativeElement) return;
		if (this._qrUrl === this.session.sessionUrl && this._qrCanvasEl === this.qr.nativeElement) return;

		this._qrUrl = this.session.sessionUrl;
		this._qrCanvasEl = this.qr.nativeElement;
		void QRCode.toCanvas(this.qr.nativeElement, this.session.sessionUrl, { margin: 1, width: 220 });
	}

	ngOnDestroy(): void {
		this._stopFlip();
		this._compactMql?.removeEventListener?.("change", this._onCompactChange);
		this._destroy$.next();
		this._destroy$.complete();
	}

	get view(): VerifyView {
		const { busy, screen, sheet } = this.session;

		if ((screen === "reviewFront" || screen === "reviewBack") && (busy || this._sendsItself)) return "checking";
		if (screen === "ready" || sheet === "document") return "pick";

		return screen;
	}

	/** The steps in words. Codes belong to the contact, and what the person agrees to belongs to the ID. */
	get rail(): VerifyStep[] {
		const { segments } = this;

		return STEPS.filter((step) => segments.includes(step));
	}

	get railAt(): number {
		const { rail, segments } = this;
		const { retryTarget, screen } = this.session;
		const at = screen === "retry" && retryTarget === "front" ? "document" : segments[this.progressAt];
		const step = at === "verify" ? "contact" : at === "consent" ? (rail.includes("document") ? "document" : "selfie") : at;

		return Math.max(0, rail.indexOf(step as VerifyStep));
	}

	/** A step that was skipped or left for later gets no check. */
	isStepDone(step: VerifyStep, index: number): boolean {
		const { finalDocumentError, isContactOnly, registration } = this.session;
		const isOver = this.view === "submitted" || this.view === "humanId";

		if (!isOver && index >= this.railAt) return false;
		if (step === "document") return Boolean(registration?.documentValidation) && !finalDocumentError;
		if (step === "selfie") return this.view === "humanId" || Boolean(registration?.biometricValidation);

		return step === "contact" || isContactOnly || !finalDocumentError;
	}

	// The stage -----------------------------------------------------------------------------------------------------

	get background(): VerifyBackground {
		return verifyBackgroundOf(this.session.project?.branding?.backgroundStyle, this.hasBanner);
	}

	get stageColors(): Record<string, string> {
		const { buttonColor, buttonTextColor } = this.session.project?.branding || {};
		const key = [this.background, this.styleId, buttonColor, buttonTextColor].join();

		if (this._stage.key !== key) {
			this._stage = { colors: scenePalette(this.background, this.styleId, buttonColor, buttonTextColor), key };
		}

		return this._stage.colors;
	}

	/** What is drawn on the stage. The camera, the selfie and the code for the phone take that place themselves. */
	get hero(): VerifyHero | null {
		const { effectiveDocumentMethod, finalDocumentError, handoffPhase, retryTarget, screen, showQrOverride } = this.session;

		if (screen === "retry") return retryTarget === "front" ? "blurred" : "face";
		if (screen === "submitted" && finalDocumentError) return "blurred";
		if (screen === "handoff" && (handoffPhase === "qr" || showQrOverride)) return null;
		if (!this.isTour && (screen === "selfie" || ((screen === "front" || screen === "back") && effectiveDocumentMethod === "scan"))) return null;

		return heroOf(this.view);
	}

	get stagePhoto(): string | null {
		const { view } = this;

		if (view === "reviewFront" || view === "reviewBack" || view === "checking") return this.session.pending?.rawImage || null;

		return view === "ocrReview" || view === "submitted" ? this.session.submittedDocument : null;
	}

	get hasDocumentStep(): boolean {
		const { registration, settings } = this.session;

		return this.view === "submitted" ? Boolean(registration?.documentValidation) : settings?.document !== "skip";
	}

	get hasFaceStep(): boolean {
		const { registration, settings } = this.session;

		return this.view === "submitted" ? Boolean(registration?.biometricValidation) : settings?.liveness !== "skip";
	}

	get segments(): string[] {
		if (!this.session.settings) return [];
		if (this.session.isRepresentativeKyc) {
			const repSegments: string[] = [];
			if (this.session.settings.document !== "skip") repSegments.push("document");
			if (this.session.settings.liveness !== "skip") repSegments.push("selfie");
			repSegments.push("done");
			return repSegments;
		}
		return progressSegments(
			hasContactBlock(this.session.settings),
			this.session.settings.document !== "skip",
			this.session.settings.liveness !== "skip",
		);
	}

	get progressAt(): number {
		if (!this.session.settings) return 0;
		if (this.session.isRepresentativeKyc) {
			const segs = this.segments;
			if (this.session.screen === "submitted" || this.session.screen === "humanId") return segs.length - 1;
			if (this.session.screen === "selfieIntro" || this.session.screen === "selfie" || this.session.screen === "retry") {
				return Math.max(0, segs.indexOf("selfie"));
			}
			return 0;
		}
		return progressIndex(
			this.session.screen,
			hasContactBlock(this.session.settings),
			this.session.settings.document !== "skip",
			this.session.settings.liveness !== "skip",
		);
	}

	get languageLabel(): string {
		return this.session.languages.find((lang) => lang.id === this.session.activeLang)?.label || this.session.activeLang;
	}

	get activeLangShort(): string {
		return (this.session.activeLang || "en").toUpperCase();
	}

	get showBrandName(): boolean {
		const name = this.session.project?.name;
		if (!name) return false;
		if (!this.session.project?.branding?.logo) return true;
		return this.logoMetrics.shape !== "wide" && this.logoMetrics.shape !== "ultrawide";
	}

	get brandCtaColor(): string | null {
		return resolveBrandCta(
			this.styleId,
			this.session.project?.branding?.buttonColor,
			this.session.project?.branding?.buttonTextColor,
		).background;
	}

	get brandCtaTextColor(): string | null {
		return resolveBrandCta(
			this.styleId,
			this.session.project?.branding?.buttonColor,
			this.session.project?.branding?.buttonTextColor,
		).text;
	}

	get brandAccentColor(): string | null {
		return resolveBrandAccent(this.styleId, this.brandCtaColor);
	}

	get brandSegmentOnText(): string | null {
		return resolveSegmentOnText(this.styleId, this.brandCtaColor);
	}

	get brandCtaShadow(): string | null {
		return resolveBrandCtaShadow(this.styleId, this.brandCtaColor);
	}

	get showDeferredKycRow(): boolean {
		return Boolean(this.session.completedWithoutKyc && !this.session.isContactOnly);
	}

	get submittedTitleKey(): string {
		if (this.session.finalDocumentError) return this.session.finalDocumentError.titleKey;
		if (this.session.completedWithoutKyc || this.session.isContactOnly) return "verify.submittedSkippedTitle";

		return "verify.submittedTitle";
	}

	get submittedSubtitleKey(): string {
		if (this.session.finalDocumentError) return "document_errors.no_attempts_left";
		if (this.session.isContactOnly) {
			return "verify.return_to_signin_hint";
		}
		if (this.session.completedWithoutKyc) {
			return "verify.submittedSkippedSubtitle";
		}
		return "verify.submittedSubtitle";
	}

	get showSubmittedEmailRow(): boolean {
		return Boolean(this.session.isContactOnly && this.session.settings?.email && this.session.activeEmailTarget);
	}

	get showSubmittedPhoneRow(): boolean {
		return Boolean(this.session.isContactOnly && this.session.settings?.phone && this.session.activePhoneTarget);
	}

	onSubmittedPrimaryAction(): void {
		if (this.returnTo) {
			this.continueToSignIn();
			return;
		}
		this.session.redirectNow();
	}

	get signInHref(): string | null {
		if (this.returnTo) return this.returnTo;
		if (this.session.hasLoginFlow && this.session.projectId) {
			return `/sign-in/${this.session.projectId}`;
		}
		return null;
	}

	get showTrustFooter(): boolean {
		const screen = this.session.screen;
		return screen !== "loading" && screen !== "front" && screen !== "back" && screen !== "selfie";
	}

	goToSignIn(event?: Event): void {
		event?.preventDefault();
		if (!this.signInHref) return;
		this._router.navigateByUrl(this.signInHref);
	}

	get bannerImage(): string {
		const b = this.session.project?.branding as any;
		const img = b?.image || b?.rightImage;
		return typeof img === "string" ? img.trim() : "";
	}

	get hasBanner(): boolean {
		return this.bannerImage.length > 0;
	}

	get bannerBgColor(): string {
		const b = this.session.project?.branding as any;
		return b?.imageBackgroundColor || b?.rightBackgroundColor || "#f9fafb";
	}

	get passName(): string {
		const { draft, repContext, ocrDraft } = this.session;
		const typed = draft.fullName || [draft.firstName, draft.lastName].filter(Boolean).join(" ");
		const read = ocrDraft["fullName"] || [ocrDraft["firstName"], ocrDraft["lastName"]].filter(Boolean).join(" ");

		return (typed || repContext?.fullName || read || "").trim();
	}

	get firstName(): string {
		return BEFORE_CONTACT.has(this.session.screen) ? "" : this.passName.split(/\s+/)[0] || "";
	}

	/** The project's checks all passed. Anything else is "received", never "verified". */
	get isCompleted(): boolean {
		return this.session.screen === "submitted" && this.session.registration?.status === "COMPLETED";
	}

	endTitle(t: Translate): string {
		if (!this.isCompleted || this.session.finalDocumentError) return t(this.submittedTitleKey);

		return this.firstName ? t("v4.doneTitle", { name: this.firstName }) : t("v4.doneTitleNoName");
	}

	endBody(t: Translate): string {
		if (!this.isCompleted || this.session.finalDocumentError) return t(this.submittedSubtitleKey);

		return t("v4.doneBody", { project: this.projectName });
	}

	get codeTarget(): string {
		return this.session.screen === "emailCode" ? this.session.activeEmailTarget : this.session.activePhoneTarget;
	}

	get projectName(): string {
		const name = this.session.project?.name;
		return typeof name === "string" && name.trim() ? name.trim() : "Verifik";
	}

	onLogoLoad(event: Event): void {
		const img = event.target as HTMLImageElement | null;
		if (!img) return;
		this.logoMetrics = resolveLogoMetrics(img.naturalWidth, img.naturalHeight);
		this._cdr.detectChanges();
	}

	get dialCodes(): Array<{ code: string; name: string }> {
		return this._countries.countryCodes;
	}

	categoryLabel(category: string): string {
		if (category === "passport") return "verify.passport";
		if (category === "license") return "verify.license";

		return "verify.nationalId";
	}

	hasAdditionalField(field: string): boolean {
		return Boolean(this.session.settings?.additionalFields?.includes(field));
	}

	onDateOfBirthChange(value: string): void {
		this.session.draft.dateOfBirth = value;
		if (!value || !this.hasAdditionalField("age")) return;
		const dob = new Date(value);
		if (Number.isNaN(dob.getTime())) return;
		const today = new Date();
		let age = today.getFullYear() - dob.getFullYear();
		const m = today.getMonth() - dob.getMonth();
		const d = today.getDate() - dob.getDate();
		if (m < 0 || (m === 0 && d < 0)) age--;
		if (age >= 0 && age <= 120) {
			this.session.draft.age = String(age);
		}
	}

	/** Show the length message once the person leaves the field, or as soon as the number is too long. */
	get signupPhoneError(): PhoneLengthIssue | null {
		return this._visiblePhoneIssue(this.session.signupPhoneIssue, this.phoneTouched);
	}

	get editPhoneError(): PhoneLengthIssue | null {
		return this._visiblePhoneIssue(this.session.editPhoneIssue, this.editPhoneTouched);
	}

	private _visiblePhoneIssue(issue: PhoneLengthIssue | null, touched: boolean): PhoneLengthIssue | null {
		if (!issue || !issue.params.typed) return null;

		return touched || issue.tooLong ? issue : null;
	}

	canContinue(): boolean {
		const draft = this.session.draft;

		if (this.session.screen === "signup") {
			const settings = this.session.settings;
			const named =
				settings?.firstName || settings?.lastName
					? Boolean(draft.firstName.trim() && draft.lastName.trim())
					: settings?.fullName
						? Boolean(draft.fullName.trim())
						: true;
			const emailOk = !settings?.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim());
			const phoneOk = !settings?.phone || (!this.session.signupPhoneIssue && Boolean(draft.phoneGateway));
			const agreed = !(settings?.showTerms || settings?.showPrivacy) || draft.agreements;
			const genderOk = !this.hasAdditionalField("gender") || Boolean(draft.gender.trim());
			const dobOk = !this.hasAdditionalField("dateOfBirth") || Boolean(draft.dateOfBirth.trim());
			const ageNum = Number(draft.age);
			const ageOk = !this.hasAdditionalField("age") || (Boolean(String(draft.age).trim()) && ageNum >= 18 && ageNum <= 120);
			const addressOk = !this.hasAdditionalField("address") || Boolean(draft.addressLine1.trim() && draft.city.trim() && draft.state.trim());
			const postalOk = !this.hasAdditionalField("postalCode") || /^[A-Za-z0-9\s\-]{3,12}$/.test(draft.postalCode.trim());
			const countryOk = !this.hasAdditionalField("country") || Boolean(draft.country.trim());

			return named && emailOk && phoneOk && agreed && genderOk && dobOk && ageOk && addressOk && postalOk && countryOk;
		}

		if (this.session.screen === "emailCode" || this.session.screen === "phoneCode") return draft.otp.replace(/\D/g, "").length === 6;

		return true;
	}

	otpAt(index: number): string {
		return this.session.draft.otp[index] || "";
	}

	onOtp(event: Event, index: number): void {
		this.session.clearOtpMessages();
		const input = event.target as HTMLInputElement;
		const cleaned = input.value.replace(/\D/g, "");
		if (cleaned.length > 1) {
			this.session.draft.otp = cleaned.slice(0, 6);
			input.value = this.session.draft.otp[index] || "";
			this._sendFullCode();
			return;
		}
		const digit = cleaned.slice(-1);
		const chars = this.session.draft.otp.padEnd(6, " ").split("");

		chars[index] = digit || " ";
		this.session.draft.otp = chars.join("").replace(/\s/g, "").slice(0, 6);
		input.value = digit;

		const next = input.nextElementSibling as HTMLInputElement | null;

		if (digit && next) next.focus();
		this._sendFullCode();
	}

	onOtpKeydown(event: KeyboardEvent, index: number): void {
		if (event.key !== "Backspace") return;
		const input = event.target as HTMLInputElement;
		if (!input.value && index > 0) {
			const prev = input.previousElementSibling as HTMLInputElement | null;
			if (prev) {
				event.preventDefault();
				const chars = this.session.draft.otp.padEnd(6, " ").split("");
				chars[index - 1] = " ";
				this.session.draft.otp = chars.join("").replace(/\s/g, "").slice(0, 6);
				prev.value = "";
				prev.focus();
			}
		}
	}

	onOtpPaste(event: ClipboardEvent): void {
		const text = event.clipboardData?.getData("text")?.replace(/\D/g, "").slice(0, 6) || "";

		if (!text) return;

		event.preventDefault();
		this.session.clearOtpMessages();
		this.session.draft.otp = text;
		this._sendFullCode();
	}

	/** The first full code goes by itself. After a mistake the person presses the button, so no attempt is lost. */
	private _sendFullCode(): void {
		if (this._codeSentOnce || this.isTour || this.session.busy || this.session.resendingCode || !this.canContinue()) return;

		this._codeSentOnce = true;
		this.session.submitCode();
	}

	shutter(): void {
		this._tappedShutter = true;
		this.camera?.shutter();
	}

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
				: countries.filter((option) => this._countries.findCountryCodeByName(option.country) === draft.countryCode);

		if (matches.length === 1) {
			this.session.country = matches[0].country;
			this._cdr.markForCheck();
		}
	}

	private _stopFlip(): void {
		if (this._flipTimer) clearTimeout(this._flipTimer);
		this._flipTimer = null;
	}

	private _applyStyle(): void {
		const flow = this.session.projectFlow;

		this.styleId = resolveVerifyStyle(this._preview, flow?.verifyStyle, flow?.enrollmentClient);
	}

	private _loadStyleFonts(): void {
		if (document.getElementById("verify-style-fonts")) return;

		const preconnect = document.createElement("link");

		preconnect.rel = "preconnect";
		preconnect.href = "https://fonts.googleapis.com";
		document.head.appendChild(preconnect);

		const files = document.createElement("link");

		files.rel = "preconnect";
		files.href = "https://fonts.gstatic.com";
		files.crossOrigin = "anonymous";
		document.head.appendChild(files);

		const sheet = document.createElement("link");

		sheet.id = "verify-style-fonts";
		sheet.rel = "stylesheet";
		sheet.href = VERIFY_FONT_HREF;
		document.head.appendChild(sheet);
	}

	pickFile(): void {
		this.file?.nativeElement.click();
	}

	onDragOver(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		if (!this.isDraggingFile) this.isDraggingFile = true;
	}

	onDragLeave(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		this.isDraggingFile = false;
	}

	onFileDrop(event: DragEvent): void {
		event.preventDefault();
		event.stopPropagation();
		this.isDraggingFile = false;
		const file = event.dataTransfer?.files?.[0];
		if (file) this._readSelectedFile(file);
	}

	onFile(event: Event): void {
		const input = event.target as HTMLInputElement;
		const file = input.files?.[0];

		if (!file) return;

		this._readSelectedFile(file, () => {
			input.value = "";
		});
	}

	private _readSelectedFile(file: File, afterRead?: () => void): void {
		const reader = new FileReader();

		reader.onload = () => {
			const raw = String(reader.result || "");

			this.session.useFile({
				base64Image: raw.replace(/^data:.*;base64,/, ""),
				front: this.session.captureSide === "front",
				inputMethod: "FILE_UPLOAD",
				rawImage: raw,
				source: "document",
			} as ImageScan);
			afterRead?.();
		};
		reader.readAsDataURL(file);
	}

	private _sanitizeReturnTo(url: string | null): string | null {
		if (!url) return null;
		try {
			const decoded = decodeURIComponent(url).trim();
			if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(decoded)) return null;
			if (decoded.startsWith("//") || decoded.includes("\\")) return null;
			const safeRegex = /^\/sign-in\/[a-zA-Z0-9_\-]+(\?[a-zA-Z0-9_=&%-]*)?$/;
			return safeRegex.test(decoded) ? decoded : null;
		} catch {
			return null;
		}
	}

	continueToSignIn(): void {
		if (this.returnTo) {
			this._router.navigateByUrl(this.returnTo);
		}
	}
}
