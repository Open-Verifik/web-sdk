import { CommonModule, NgIf, isPlatformBrowser } from "@angular/common";
import { ChangeDetectorRef, Component, HostBinding, Inject, OnDestroy, OnInit, Optional, PLATFORM_ID, ViewEncapsulation } from "@angular/core";
import { FlexLayoutModule } from "@angular/flex-layout";
import { FormGroup, FormsModule, ReactiveFormsModule, UntypedFormBuilder, Validators } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatCheckboxModule } from "@angular/material/checkbox";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { MatTooltipModule } from "@angular/material/tooltip";
import { MatSelectModule } from "@angular/material/select";
import { MatTabsModule } from "@angular/material/tabs";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { DEFAULT_PHONE_COUNTRY_CODE } from "app/core/constants/phone-defaults";
import { fuseAnimations } from "@fuse/animations";
import { FuseAlertComponent, FuseAlertType } from "@fuse/components/alert";
import { FuseSplashScreenService } from "@fuse/services/splash-screen";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import { Subject, firstValueFrom, takeUntil } from "rxjs";

import { LinkedProjectMeta } from "app/core/models/smart-enroll-project.model";
import {
    DEFAULT_VERIFY_LOGO_METRICS,
    VERIFY_FONT_HREF,
    VERIFY_STYLES,
    VerifyLogoMetrics,
    VerifyStyle,
    VerifyStyleId,
    parseVerifyStyle,
    resolveBrandAccent,
    resolveBrandCtaShadow,
    resolveLogoMetrics,
    resolveSegmentOnText,
} from "../verify/verify-style";
import { VerifyBackground, verifyBackgroundOf, VerifyHero } from "../verify/verify-scene";
import { VerifySceneComponent } from "../verify/verify-scene.component";
import { PasskeyV3Service } from "app/core/services/passkey-v3.service";
import { OidcV3Service } from "app/core/services/oidc-v3.service";
import { MagicLinkV3Service } from "app/core/services/magic-link-v3.service";
import { MfaAction, MfaV3Service } from "app/core/services/mfa-v3.service";
import { BiometricSecurityService } from "app/core/services/biometric-security.service";
import { AntiBotChallengeService } from "app/core/services/anti-bot-challenge.service";
import { AuthService } from "app/core/auth/auth.service";
import { ProjectFlow } from "app/core/classes/project-flow.class";
import { Project } from "app/core/classes/project.class";
import { AppService } from "app/core/services/app.service";
import { CountryCodeSelectComponent } from "app/core/components/country-code-select/country-code-select.component";
import { CountryService } from "app/core/services/country.service";
import { ProjectStorageService } from "app/core/services/project-storage.service";
import { LanguagesComponent } from "app/layout/common/languages/languages.component";
import { DemoService } from "app/modules/demo/demo.service";
import { environment } from "environments/environment";
import { OneTimePasswordInputComponent } from "../../../core/components/one-time-password-input/one-time-password-input.component";

import { PasswordlessService } from "../passwordless.service";
import { PasskeyOfferService } from "../passkey-offer.service";
import { PasskeySuccessComponent } from "../passkey-success/passkey-success.component";
import { AuthMfaStepComponent } from "../mfa-step/mfa-step.component";
import { isCombinedSignIn } from "../door/combined-sign-in.service";
import { DoorBothComponent } from "../door/door-both.component";
import { isDoorOn, keepDesign } from "../door/door-memory";
import { DoorSignInComponent } from "../door/door-sign-in.component";
import { SmartLinkRuntimeService } from "../smart-link/smart-link-runtime.service";
import { VerifikMediaDisplayComponent } from "app/shared/components/verifik-media-display";
import { AuthUtils } from "app/core/auth/auth.utils";

/** What just happened, for a page that draws its own screens. */
export type SignInEvent = { type: "failed"; error: string } | { type: "passkeySaved" | "sent" | "signedIn" };

@Component({
    animations: fuseAnimations,
    encapsulation: ViewEncapsulation.None,
    selector: "auth-sign-in",
    standalone: true,
    styleUrls: ["./sign-in.component.scss"],
    templateUrl: "./sign-in.component.html",
    imports: [
        CountryCodeSelectComponent,
        PasskeySuccessComponent,
        AuthMfaStepComponent,
        DoorBothComponent,
        DoorSignInComponent,
        CommonModule,
        FlexLayoutModule,
        FormsModule,
        FuseAlertComponent,
        LanguagesComponent,
        MatButtonModule,
        MatCheckboxModule,
        MatFormFieldModule,
        MatIconModule,
        MatInputModule,
        MatProgressSpinnerModule,
        MatSelectModule,
        MatTabsModule,
        NgIf,
        OneTimePasswordInputComponent,
        ReactiveFormsModule,
        RouterLink,
        TranslocoModule,
        VerifikMediaDisplayComponent,
        VerifySceneComponent,
        MatTooltipModule,
    ],
})
export class AuthSignInComponent implements OnInit, OnDestroy {
    private unsubscriber$: Subject<void> = new Subject<void>();

    readonly events$ = new Subject<SignInEvent>();
    @HostBinding("class.door-host") isDoor: boolean = false;

    activeSendOtp: boolean;
    appLoginToken: string;
    demoData: any;
    deviceDetails: any;
    emailSent: boolean;
    emailValidation: any;
    groupFields: any;
    isVerifikProject: Boolean;
    kycProjectFlow: ProjectFlow;
    language: string;
    loading: Boolean;
    location: any;
    phoneValidation: any;
    project: Project;
    projectFlow: ProjectFlow;
    projectLoadError: string | null = null;
    secondFactorData: any;
    secondFactorForm: any;
    selectedCountryCode: string;
    sendingOTP: Boolean;
    showAlert: boolean = false;
    signInForm: FormGroup;
    smsSent: boolean;
    typeLogin: string;
    /** Where the last code went, until the person goes back. */
    codeSentTo: "email" | "phone" | null = null;
    private _lastGateway = "";

    // Passkey State
    isPasskeyLoading: boolean = false;
    passkeySupported: boolean = false;
    passkeyAvailable: boolean = false;
    passkeyNeedsFace: boolean = false;
    showPasskeyEnrollStep: boolean = false;
    showPasskeySuccess: boolean = false;
    oidcRequestId: string | null = null;
    private _pendingPasskeyIdentifier: string = "";

    // Magic Link State
    sendingMagicLink: boolean = false;
    magicLinkSent: boolean = false;
    magicLinkEmailMasked: string = "";
    magicLinkCooldown: number = 0;
    private _magicLinkCooldownTimer: ReturnType<typeof setInterval> | null = null;

    // TOTP MFA State
    showMfaStep: boolean = false;
    mfaStepMode: MfaAction = "challenge";
    mfaStepToken: string = "";
    private _pendingMfaIdentifier: string = "";

    logoMetrics: VerifyLogoMetrics = { ...DEFAULT_VERIFY_LOGO_METRICS };
    queryStyleId: VerifyStyleId | null = null;
    otpBoxes = [0, 1, 2, 3, 4, 5];
    v2OtpDigits: string[] = ["", "", "", "", "", ""];
    private _otpAbortController: AbortController | null = null;
    showSignUpPicker: boolean = false;
    /** Signed in, but the project has no app to open. */
    staysHere: boolean = false;
    antiBotHeaders: Record<string, string> | null = null;

    get verifyStyleId(): VerifyStyleId | null {
        if (this.queryStyleId) return this.queryStyleId;
        return parseVerifyStyle(this.projectFlow?.verifyStyle);
    }

    get isV2Style(): boolean {
        return Boolean(this.verifyStyleId);
    }

    get activeStyleDef(): VerifyStyle | null {
        const id = this.verifyStyleId;
        return id ? VERIFY_STYLES[id] : null;
    }

    get brandAccentColor(): string | null {
        if (!this.verifyStyleId) return null;
        return resolveBrandAccent(this.verifyStyleId, this.project?.branding?.buttonColor);
    }

    get brandingBannerImage(): string {
        const b = this.project?.branding as any;
        const img = b?.image || b?.rightImage;
        return typeof img === "string" ? img.trim() : "";
    }

    /** What stands beside the form in the looks A to F: the project's picture or gradient, or the look's own drawing. */
    get stageBackground(): VerifyBackground {
        return verifyBackgroundOf((this.project?.branding as any)?.backgroundStyle, Boolean(this.brandingBannerImage));
    }

    /** Behind a picture that is transparent or still loading, as in SmartEnroll. */
    get stagePictureColor(): string {
        const b = this.project?.branding as any;
        return b?.imageBackgroundColor || b?.rightBackgroundColor || "#f9fafb";
    }

    get stageHero(): VerifyHero {
        if (this.staysHere) return "done";
        if (this.showMfaStep) return "message";
        if (this.showPasskeyEnrollStep) return "key";
        if (this.magicLinkSent) return "link";
        if (this.codeSentTo) return this.codeSentTo === "email" ? "mail" : "message";
        return "access";
    }

    /** A code or a link is on its way. The page is only about that, with one way back to the other options. */
    get isWaiting(): boolean {
        return this.isV2Style && (this.magicLinkSent || Boolean(this.codeSentTo));
    }

    /** The title of the looks A to F. */
    get headline(): string {
        if (this.isV2Style && this.magicLinkSent) return "login.magic_link_sent_title";

        return this.isWaiting ? "login.otp_step_title" : "login.title_2";
    }

    /** The looks A to F keep the code screen when the wait for a new code is over. The older page closes it then. */
    isCodeOpen(channel: "email" | "phone"): boolean {
        if (this.isV2Style) return this.codeSentTo === channel;

        return Boolean((channel === "email" ? this.emailValidation : this.phoneValidation)?.diff);
    }

    get hasOtherWays(): boolean {
        const ways = [this.hasEmailChannel, this.projectFlow?.loginSettings?.phone, this.showBiometricButton, this.showPasskeyButton];

        return ways.filter(Boolean).length > 1;
    }

    get showMediaHighlight(): boolean {
        return !this.isVerifikProject && Boolean(this.brandingBannerImage) && this.showBiometricButton;
    }

    get dialCodes(): Array<{ code: string; name: string }> {
        return this._countryService.countryCodes;
    }

    get styleVars(): Record<string, string> {
        const def = this.activeStyleDef;
        if (!def) return {};
        const b = this.project?.branding;
        const accent = this.brandAccentColor;
        const segmentOnText = resolveSegmentOnText(def.id, b?.buttonColor);
        const ctaShadow = resolveBrandCtaShadow(def.id, b?.buttonColor);
        return {
            ...def.variables,
            ...(b?.backgroundColor ? { "--style-page": b.backgroundColor, "--style-page-mobile": b.backgroundColor } : {}),
            ...(b?.buttonColor ? { "--style-cta": b.buttonColor } : {}),
            ...(accent
                ? {
                      "--accent": accent,
                      "--style-mark": accent,
                      "--style-focus": accent,
                      "--style-progress-fill": accent,
                  }
                : {}),
            ...(segmentOnText ? { "--style-segment-on-text": segmentOnText } : {}),
            ...(ctaShadow ? { "--style-cta-shadow": ctaShadow } : {}),
            ...(b?.buttonTextColor ? { "--style-cta-text": b.buttonTextColor, "--accent-text": b.buttonTextColor } : {}),
            ...(b?.titleColor ? { "--style-ink": b.titleColor, "--title": b.titleColor } : {}),
            ...(b?.textColor ? { "--style-body": b.textColor, "--body": b.textColor } : {}),
        };
    }

    private _resetV2OtpDigits(): void {
        this.v2OtpDigits = ["", "", "", "", "", ""];
    }

    otpDigitAt(index: number): string {
        if (this.v2OtpDigits.some(Boolean)) {
            return this.v2OtpDigits[index] || "";
        }
        const controlName = this.typeLogin === "email" ? "emailOTP" : "phoneOTP";
        const val = String(this.signInForm?.get(controlName)?.value || "");
        return val[index] || "";
    }

    onV2OtpInput(event: Event, index: number): void {
        const input = event.target as HTMLInputElement;
        const controlName = this.typeLogin === "email" ? "emailOTP" : "phoneOTP";
        const control = this.signInForm?.get(controlName);
        if (!control) return;

        if (this.v2OtpDigits.every((d) => !d)) {
            const existing = String(control.value || "").replace(/\D/g, "");
            if (existing) {
                for (let i = 0; i < 6; i++) {
                    this.v2OtpDigits[i] = existing[i] || "";
                }
            }
        }

        const cleaned = input.value.replace(/\D/g, "");
        if (cleaned.length > 1) {
            const nextVal = cleaned.slice(0, 6);
            for (let i = 0; i < 6; i++) {
                this.v2OtpDigits[i] = nextVal[i] || "";
            }
            control.setValue(this.v2OtpDigits.join(""));
            control.markAsDirty();
            control.markAsTouched();
            input.value = this.v2OtpDigits[index] || "";
            return;
        }

        const digit = cleaned.slice(-1);
        this.v2OtpDigits[index] = digit;
        control.setValue(this.v2OtpDigits.join(""));
        control.markAsDirty();
        control.markAsTouched();
        input.value = digit;

        const next = input.nextElementSibling as HTMLInputElement | null;
        if (digit && next) next.focus();
    }

    onV2OtpKeydown(event: KeyboardEvent, index: number): void {
        if (event.key === "Enter") {
            this.onOtpEnter(event);
            return;
        }
        if (event.key !== "Backspace") return;
        const input = event.target as HTMLInputElement;
        if (!input.value && index > 0) {
            const prev = input.previousElementSibling as HTMLInputElement | null;
            if (prev) {
                event.preventDefault();
                const controlName = this.typeLogin === "email" ? "emailOTP" : "phoneOTP";
                const control = this.signInForm?.get(controlName);
                this.v2OtpDigits[index - 1] = "";
                if (control) {
                    control.setValue(this.v2OtpDigits.join(""));
                    control.markAsDirty();
                }
                prev.value = "";
                prev.focus();
            }
        }
    }

    onV2OtpPaste(event: ClipboardEvent): void {
        const text = event.clipboardData?.getData("text")?.replace(/\D/g, "").slice(0, 6) || "";
        if (!text) return;
        event.preventDefault();
        for (let i = 0; i < 6; i++) {
            this.v2OtpDigits[i] = text[i] || "";
        }
        const controlName = this.typeLogin === "email" ? "emailOTP" : "phoneOTP";
        const control = this.signInForm?.get(controlName);
        if (control) {
            control.setValue(this.v2OtpDigits.join(""));
            control.markAsDirty();
            control.markAsTouched();
        }
    }

    /** Seconds until another code can be sent. */
    get activeOtpCountdown(): number {
        const diff = this.typeLogin === "email" ? this.emailValidation?.diff : this.phoneValidation?.diff;

        return Math.max(0, Number(diff) || 0);
    }

    get activeOtpCountdownFormatted(): string {
        const secs = this.activeOtpCountdown;
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m}:${String(s).padStart(2, "0")}`;
    }

    private _loadStyleFonts(): void {
        if (!isPlatformBrowser(this.platformId) || typeof document === "undefined") return;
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

    // --- Passkey Logic ---

    onPasskeySuccessContinue(): void {
        this.showPasskeySuccess = false;
        this.successLogin(this.appLoginToken);
    }

    /**
     * After a code, offer to save a passkey when this person can have one and has none.
     * Returns true when the offer took over (caller should not redirect yet).
     */
    private async _offerPasskeyRegistration(token: string, contact: string): Promise<boolean> {
        const offer = await this._passkeyOffer.find(this.projectFlow, token);

        if (!offer || (offer === "face" && !this._canGoToFacePage)) return false;

        this.appLoginToken = token;
        this.passkeyNeedsFace = offer === "face";
        this._pendingPasskeyIdentifier = contact;
        this.showPasskeyEnrollStep = true;
        this.loading = false;
        this._changeDetectorRef.markForCheck();

        return true;
    }

    /** The face page can't yet go back to an app that uses OpenID, or to the page that embeds this one. */
    private get _canGoToFacePage(): boolean {
        return this.showBiometricButton && !this.oidcRequestId && window.parent === window && !this._smartLinkRuntime?.hasActiveSession();
    }

    async setupPasskey(): Promise<void> {
        if (this.loading || !this.appLoginToken || !this._pendingPasskeyIdentifier) return;

        if (this.passkeyNeedsFace) {
            this._passkeyOffer.keepSignedIn(this.project._id, this.appLoginToken);
            this.onBiometricActionClick();
            return;
        }

        await this._registerPasskey(this.appLoginToken);
    }

    skipPasskey(): void {
        this.showPasskeyEnrollStep = false;
        this._pendingPasskeyIdentifier = "";
        this.successLogin(this.appLoginToken);
    }

    private async _registerPasskey(token: string) {
        this.loading = true;
        this._changeDetectorRef.markForCheck();

        try {
            await this._passkeyOffer.save(token);

            this._handlePasskeySuccess();
        } catch (error) {
            console.error("Passkey Registration Failed", error);
            this.events$.next({ type: "failed", error: "passkey_setup_failed" });
            this.loading = false;
            this._changeDetectorRef.markForCheck();
        }
    }

    private _handlePasskeySuccess() {
        this.showPasskeyEnrollStep = false;
        this._pendingPasskeyIdentifier = "";
        this.showPasskeySuccess = true;
        this.loading = false;
        this.events$.next({ type: "passkeySaved" });
        this._changeDetectorRef.markForCheck();
    }

    private async _checkAndLoginWithPasskey(contact?: string): Promise<boolean> {
        if (!this.projectFlow?.loginSettings?.allowPasskeys || !this.project?._id) return false;

        try {
            this.passkeyAvailable = true;
            this.loading = true;
            this._changeDetectorRef.markForCheck();

            this._biometricSecurityService.cancelPendingCeremony();

            const trimmed = `${contact || ""}`.trim();
            const isEmail = trimmed.includes("@");
            const optsRes = await this._passkeyV3Service.getAuthenticationOptions({
                projectId: this.project._id,
                projectFlowId: this.projectFlow?._id,
                ...(trimmed && isEmail ? { email: trimmed } : {}),
                ...(trimmed && !isEmail ? { phone: trimmed } : {}),
            });

            const { challengeId, options } = optsRes.data;
            const credential = await this._biometricSecurityService.startAuthentication(options, false);
            const verifyRes = await this._passkeyV3Service.verifyAuthentication({
                challengeId,
                projectId: this.project._id,
                credential,
            });

            if (verifyRes?.data?.token) {
                this.appLoginToken = verifyRes.data.token;
                const passkeyContact =
                    trimmed || verifyRes.data.authUser?.email || verifyRes.data.authUser?.phone || "";
                if (this._maybeTriggerMfaStep(verifyRes.data.token, passkeyContact)) {
                    return true;
                }
                this.successLogin(verifyRes.data.token);
                return true;
            }

            return false;
        } catch (e: any) {
            if (e?.name !== "AbortError") {
                console.error("[Passkey Login] Authentication failed", e);
            }
            this.loading = false;
            this._changeDetectorRef.markForCheck();
            return false;
        }
    }

    alert: { type: FuseAlertType; message: string } = {
        type: "success",
        message: "",
    };

    flagCodes = {
        en: "us",
        es: "es",
        br: "br",
        fr: "fr",
        it: "it",
        ru: "ru",
        kr: "kr",
        in: "in",
        cn: "cn",
        ph: "ph",
    };

    constructor(
        @Inject(PLATFORM_ID) private platformId: Object,
        private _activatedRoute: ActivatedRoute,
        private _router: Router,
        private _appService: AppService,
        private _authService: AuthService,
        private _changeDetectorRef: ChangeDetectorRef,
        private _countryService: CountryService,
        private _demoService: DemoService,
        private _formBuilder: UntypedFormBuilder,
        private _passwordlessService: PasswordlessService,
        private _projectStorageService: ProjectStorageService,
        private _splashScreenService: FuseSplashScreenService,
        private _translocoService: TranslocoService,
        private _passkeyV3Service: PasskeyV3Service,
        private _passkeyOffer: PasskeyOfferService,
        private _oidcV3Service: OidcV3Service,
        private _biometricSecurityService: BiometricSecurityService,
        private _magicLinkV3Service: MagicLinkV3Service,
        private _mfaV3Service: MfaV3Service,
        private _antiBotChallengeService: AntiBotChallengeService,
        @Optional() private _smartLinkRuntime?: SmartLinkRuntimeService,
    ) {
        this.setLanguage();

        this._passwordlessService.flow = "login";

        this.emailValidation = null;
        this.phoneValidation = null;

        this._splashScreenService.show();

        this.demoData = this._demoService.getDemoData();

        this._demoService.cleanVariables();

        localStorage.removeItem("accessToken");

        this.deviceDetails = this._appService.getDeviceDetails({ requestGeolocation: false });

        this.sendingOTP = false;
        this.smsSent = false;
    }

    ngOnInit(): void {
        // Back at the start: the next person on this page must not get in with an earlier sign-in.
        this._passkeyOffer.forgetSignedIn();
        this._loadStyleFonts();
        this._smartLinkRuntime?.captureFromUrl();
        this.queryStyleId = parseVerifyStyle(this._activatedRoute.snapshot.queryParamMap.get("style"));
        this._activatedRoute.queryParamMap.pipe(takeUntil(this.unsubscriber$)).subscribe((params) => {
            this.queryStyleId = parseVerifyStyle(params.get("style"));
            this.isDoor = isDoorOn(params.get("style"), this.projectFlow?.loginSettings?.signInDesign) || this.isCombined;
            this._changeDetectorRef.markForCheck();
        });

        this._activatedRoute.params.subscribe((params) => {
            this.requestProject(params.id);
        });

        this._ensureLanguageSync();

        this._demoService.geoLocation$.subscribe({
            next: async (response) => {
                if (!response) return;

                this.location = await this._demoService.extractLocationFromLatLng(response.lat, response.lng);

                this.location.countryCode = this._countryService.findCountryCodeByName(this.location.country);
                this.location.os = this.deviceDetails?.platform;
                this.location.type = "browser";

                localStorage.setItem("loginLocation", JSON.stringify(this.location));
            },
            error: () => {},
            complete: () => {},
        });
    }

    onCountryCodeChange(value: string) {
        if (!value || !this.typeLogin) return;

        this.phoneValidation = null;
        this.smsSent = false;

        this.stopTimer();

        this.sendingOTP = false;

        this._updatePhoneValidators(value);
    }

    ngOnDestroy(): void {
        this._biometricSecurityService.cancelPendingCeremony();
        this._stopWebOtpListener();
        this._stopMagicLinkCooldown();
        this.unsubscriber$.next();

        this.unsubscriber$.complete();
    }

    setLanguage() {
        if (!isPlatformBrowser(this.platformId)) this.language = "en";

        const savedLanguage = localStorage.getItem("currentLanguage");

        if (savedLanguage && this.flagCodes[savedLanguage]) {
            this.language = savedLanguage;

            this._translocoService.setActiveLang(savedLanguage);

            return;
        }

        let browserLang = navigator.language;

        if (browserLang.includes("-")) browserLang = browserLang.split("-")[0];

        this.language = this.flagCodes[browserLang] ? browserLang : "en";

        localStorage.setItem("currentLanguage", this.language);

        this._translocoService.setActiveLang(this.language);
    }

    /**
     * Handle language change from LanguagesComponent
     */
    onLanguageChange(lang: string): void {
        if (!this.flagCodes[lang]) return;

        this.language = lang;

        localStorage.setItem("currentLanguage", lang);

        this._translocoService.setActiveLang(lang);

        this._changeDetectorRef.markForCheck();
    }

    private _ensureLanguageSync(): void {
        const savedLanguage = localStorage.getItem("currentLanguage");

        if (!savedLanguage || !this.flagCodes[savedLanguage] || savedLanguage === this.language) return;

        this.language = savedLanguage;

        this._translocoService.setActiveLang(savedLanguage);

        this._changeDetectorRef.markForCheck();
    }

    requestProject(projectId?: string): void {
        if (!projectId) projectId = environment.verifikProject;
        this.projectLoadError = null;

        this._passwordlessService.requestProject(projectId, "login").subscribe({
            next: (v) => {
                this.project = new Project({ ...v.data, type: "login" });

                this.isVerifikProject = this._passwordlessService.isVerifikProject;

                this._projectStorageService.setProject(this.project);

                this.projectFlow = this.project.getLoginProjectFlow();

                if (this.projectFlow) {
                    const design = this.projectFlow.loginSettings?.signInDesign;

                    this._projectStorageService.setProjectFlow(this.projectFlow);
                    keepDesign(this.project._id, design);
                    this.isDoor = isDoorOn(this._activatedRoute.snapshot.queryParamMap.get("style"), design) || this.isCombined;
                }

                this._appService.applyDynamicTheming(this.project);

                for (let index = 0; index < v.data.projectFlows.length; index++) {
                    const projectFlow = v.data.projectFlows[index];

                    if (projectFlow.type === "onboarding") {
                        this.kycProjectFlow = new ProjectFlow(projectFlow);
                    }
                }
            },
            error: (e) => {
                console.info({ errorHERE: e });

                this.projectLoadError = e?.error?.message || "Project not found";

                this._splashScreenService.hide();
                this._changeDetectorRef.markForCheck();
            },
            complete: () => {
                if (!this.projectFlow) return;

                this.initForm();

                this._changeDetectorRef.markForCheck();
                this._splashScreenService.hide();
            },
        });
    }

    initForm(): void {
        this.typeLogin = this.hasEmailChannel ? "email" : "phone";

        this.buttonSendOtp();
        this.setFieldRequiredInForm();
        this._init2FAForm();
        void this._initPasskeyUi();

        this._activatedRoute.queryParams.pipe(takeUntil(this.unsubscriber$)).subscribe((queryParams) => {
            this.oidcRequestId = queryParams.oidc_request ? `${queryParams.oidc_request}`.trim() : null;
            const type = queryParams.type;

            const handoffToken = queryParams.token;

            if ((type === "login" || type === "onboarding") && handoffToken) {
                const redirectType = type === "onboarding" ? "onboarding" : "login";
                this._authService.handleRedirect(this.projectFlow, this.project._id, handoffToken, redirectType);
                return;
            }

            const email = queryParams.email;
            const emailOTP = queryParams.otp;

            if (!email || !emailOTP) return;

            this._signInWithEmail({
                email,
                emailOTP,
            });
        });
    }

    private _init2FAForm(): void {
        this.secondFactorForm = this._formBuilder.group({
            authenticatorOTP: ["", [Validators.required, Validators.minLength(6)]],
        });
    }

    private _initFormListeners(): void {
        this.signInForm
            .get("emailOTP")
            .valueChanges.pipe(takeUntil(this.unsubscriber$))
            .subscribe((value) => {
                if (!value || value.length !== 6 || this.typeLogin !== "email") return;

                setTimeout(() => this.signIn());
            });

        this.signInForm
            .get("phoneOTP")
            .valueChanges.pipe(takeUntil(this.unsubscriber$))
            .subscribe((value) => {
                if (!value || value.length !== 6 || this.typeLogin !== "phone") return;

                setTimeout(() => this.signIn());
            });
    }

    private async _initPasskeyUi(): Promise<void> {
        if (!isPlatformBrowser(this.platformId) || !this.canOfferPasskey || this.isCombined) return;
        this.passkeySupported = await this._biometricSecurityService.isPasskeySupported();
        this._changeDetectorRef.markForCheck();
        if (this.passkeySupported && (await this._biometricSecurityService.isConditionalUiSupported())) {
            void this._startConditionalPasskeyUi();
        }
    }

    private async _startConditionalPasskeyUi(): Promise<void> {
        if (!this.project?._id || !this.canOfferPasskey || this.showPasskeyEnrollStep || this.showPasskeySuccess) return;
        try {
            const optsRes = await this._passkeyV3Service.getAuthenticationOptions({
                projectId: this.project._id,
                projectFlowId: this.projectFlow?._id,
            });
            const { challengeId, options } = optsRes.data;
            const credential = await this._biometricSecurityService.startAuthentication(options, true);
            this.loading = true;
            this._changeDetectorRef.markForCheck();

            const verifyRes = await this._passkeyV3Service.verifyAuthentication({
                challengeId,
                projectId: this.project._id,
                credential,
            });
            if (verifyRes?.data?.token) {
                this.appLoginToken = verifyRes.data.token;
                this.successLogin(verifyRes.data.token);
            }
        } catch (e: any) {
            if (e?.name !== "AbortError") {
                console.warn("[Passkeys] Conditional UI ended:", e?.message || e);
            }
        } finally {
            this.loading = false;
            this._changeDetectorRef.markForCheck();
        }
    }

    /**
     * Whether the entered phone matches the expected length for the selected country code.
     */
    private _isPhoneComplete(countryCode: string, phone: string): boolean {
        if (!countryCode || !phone) return false;

        const [min, max] = this._countryService.getPhoneLengthForCountryCode(countryCode);

        return phone.length >= min && phone.length <= max;
    }

    buttonSendOtp() {
        this.activeSendOtp =
            this.typeLogin === "email"
                ? this.projectFlow.loginSettings.email && !this.emailSent
                : this.projectFlow.loginSettings.phone && !this.smsSent;
    }

    setFieldRequiredInForm() {
        this.selectedCountryCode =
            localStorage.getItem("defaultCountryCode") || this.location?.countryCode || DEFAULT_PHONE_COUNTRY_CODE;

        this.groupFields = {
            email: [localStorage.getItem("defaultEmail") || ""],
            emailOTP: [null],
            countryCode: [this.selectedCountryCode],
            phone: [localStorage.getItem("defaultPhone") || ""],
            phoneOTP: [null],
        };

        switch (this.typeLogin) {
            case "email":
                this.groupFields["email"][1] = [Validators.required, Validators.email, Validators.minLength(6), Validators.maxLength(60)];
                this.groupFields["emailOTP"][1] = [Validators.minLength(6), Validators.maxLength(6)];

                break;
            case "phone":
                this.groupFields["countryCode"][1] = [Validators.required];
                this._setPhoneValidators(this.selectedCountryCode);
                this.groupFields["phoneOTP"][1] = [Validators.minLength(6), Validators.maxLength(6)];

                break;
        }

        this.signInForm = this._formBuilder.group(this.groupFields);

        this._initFormListeners();
    }

    private _setPhoneValidators(countryCode: string): void {
        const phoneLength = this._countryService.getPhoneLengthForCountryCode(countryCode);

        this.groupFields["phone"][1] = [
            Validators.required,
            Validators.minLength(phoneLength[0]),
            Validators.maxLength(phoneLength[1]),
            Validators.pattern(/^\d+$/),
        ];
    }

    private _updatePhoneValidators(countryCode: string): void {
        if (!this.signInForm || this.typeLogin !== "phone") return;

        const phoneLength = this._countryService.getPhoneLengthForCountryCode(countryCode);
        const phoneControl = this.signInForm.get("phone");

        if (!phoneControl) return;

        phoneControl.setValidators([
            Validators.required,
            Validators.minLength(phoneLength[0]),
            Validators.maxLength(phoneLength[1]),
            Validators.pattern(/^\d+$/),
        ]);

        phoneControl.updateValueAndValidity();
    }

    selectLogin(event) {
        this._stopWebOtpListener();
        this._resetV2OtpDigits();
        this.resetMagicLinkState();
        this.codeSentTo = null;
        this.groupFields = {};
        this.typeLogin = event.index ? "phone" : "email";


        this.setFieldRequiredInForm();
        this.buttonSendOtp();

        this._changeDetectorRef.markForCheck();
    }

    canSendOTP(): Boolean {
        if (this.sendingOTP || !this.activeSendOtp) {
            return false;
        }

        if (this.typeLogin === "email") {
            const email = this.signInForm.get("email")?.value;

            return Boolean(email && email.length >= 6 && email.length <= 60 && this.isValidEmail(email));
        }

        if (this.typeLogin === "phone") {
            const countryCode = this.signInForm.get("countryCode")?.value;
            const phone = this.signInForm.get("phone")?.value;

            if (!countryCode || !phone) return false;

            const phoneLength = this._countryService.getPhoneLengthForCountryCode(countryCode);
            const phoneNumberLength = phone.length;

            return Boolean(phoneNumberLength >= phoneLength[0] && phoneNumberLength <= phoneLength[1]);
        }

        return false;
    }

    private isValidEmail(email: string): boolean {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    isFormValid(): boolean {
        const otpField = this.signInForm.value.phoneOTP || this.signInForm.value.emailOTP;

        return Boolean(this.signInForm.valid && otpField && otpField.length === 6);
    }

    onInput(event: Event) {
        const input = event.target as HTMLInputElement;

        input.value = input.value.replace(/[^0-9]/g, "");
    }

    private _signInWithEmail(dataForm): void {
        this._passwordlessService
            .confirmEmailValidation(dataForm.email, dataForm.emailOTP, this.secondFactorForm?.value?.authenticatorOTP, this.location)
            .subscribe({
                next: (response) => {
                    if (response.data.message) {
                        this.secondFactorData = response.data;
                        this.secondFactorData.emailOTP = dataForm.emailOTP;
                        this.loading = false;

                        return;
                    }

                    this.appLoginToken = response.data.token;

                    localStorage.setItem("defaultEmail", dataForm.email);

                    if (this._maybeTriggerMfaStep(response.data.token, dataForm.email)) {
                        return;
                    }

                    this._offerPasskeyRegistration(response.data.token, dataForm.email).then((enrollOffered) => {
                        if (enrollOffered) return;

                        this.loading = false;
                        return this.successLogin(response.data.token);
                    });
                },
                error: (err) => {
                    const errKey = err?.error?.message || err?.error?.code || err?.message;
                    console.error({
                        err: errKey,
                    });

                    this.errorLogin(errKey);

                    this.loading = false;
                },
            });
    }

    private _signInWithPhone(dataForm): void {
        this._passwordlessService
            .confirmPhoneValidation(
                dataForm.countryCode,
                dataForm.phone,
                dataForm.phoneOTP,
                this.secondFactorForm.value.authenticatorOTP,
                this.location,
            )
            .subscribe({
                next: (response) => {
                    if (!response.data) {
                        this.loading = false;
                        return;
                    }

                    if (response.data.message) {
                        this.secondFactorData = response.data;
                        this.secondFactorData.phoneOTP = dataForm.phoneOTP;
                        this.loading = false;

                        return;
                    }

                    this.appLoginToken = response.data.token;

                    localStorage.setItem("defaultCountryCode", dataForm.countryCode);
                    localStorage.setItem("defaultPhone", dataForm.phone);

                    const phoneId = `${dataForm.countryCode}${dataForm.phone}`;
                    if (this._maybeTriggerMfaStep(response.data.token, phoneId)) {
                        return;
                    }

                    this._offerPasskeyRegistration(response.data.token, phoneId).then((enrollOffered) => {
                        if (enrollOffered) return;

                        this.loading = false;
                        return this.successLogin(response.data.token);
                    });
                },
                error: (err) => {
                    this.errorLogin(err?.error?.message || err?.error?.code || err?.message);

                    this.loading = false;
                },
            });
    }

    signIn(): void {
        this._stopWebOtpListener();
        if (this.loading) return;

        this.loading = true;

        const dataForm = this.signInForm.value;

        switch (this.typeLogin) {
            case "email":
                this._signInWithEmail(dataForm);

                break;
            case "phone":
                this._signInWithPhone(dataForm);

                break;
        }
    }

    private _maybeTriggerMfaStep(token: string, identifier: string): boolean {
        const claim = this._mfaV3Service.extractMfaClaim(token);
        if (claim.mfaPending && claim.mfaAction) {
            this.mfaStepToken = token;
            this.mfaStepMode = claim.mfaAction;
            this._pendingMfaIdentifier = identifier;
            this.showMfaStep = true;
            this.loading = false;
            this._changeDetectorRef.markForCheck();
            return true;
        }
        if (claim.mfaAction === "optional_enroll") {
            this.mfaStepToken = token;
            this.mfaStepMode = "optional_enroll";
            this._pendingMfaIdentifier = identifier;
            this.showMfaStep = true;
            this.loading = false;
            this._changeDetectorRef.markForCheck();
            return true;
        }
        return false;
    }

    onMfaCompleted(finalToken: string): void {
        this.showMfaStep = false;
        this.appLoginToken = finalToken;
        const identifier = this._pendingMfaIdentifier;
        this._pendingMfaIdentifier = "";
        this._offerPasskeyRegistration(finalToken, identifier).then((enrollOffered) => {
            if (enrollOffered) return;
            this.loading = false;
            this.successLogin(finalToken);
        });
    }

    successLogin(token: any) {
        this.events$.next({ type: "signedIn" });
        if (this.oidcRequestId) {
            void this._completeOidcAndRedirect(token);
            return;
        }
        this._leave(token);
    }

    /** Opens the project's app. With no app to open, the person stays here and the page says they are in. */
    private _leave(token: string): void {
        this.staysHere = !this._authService.handleRedirect(this.projectFlow, this.project._id, token, "login", false, {
            opensVerifik: this.project.opensVerifik,
        });
        if (this.staysHere) this.loading = false;
        this._changeDetectorRef.markForCheck();
    }

    private async _completeOidcAndRedirect(token: string): Promise<void> {
        const requestId = this.oidcRequestId;
        if (!requestId) {
            this._leave(token);
            return;
        }

        try {
            const res = await this._oidcV3Service.completeAuthorization(token, requestId);
            if (res?.data?.redirectTo) {
                window.location.href = res.data.redirectTo;
                return;
            }
            throw new Error("missing_oidc_redirect");
        } catch (err: any) {
            const errKey = err?.error?.message || err?.error?.code || err?.message;
            this.errorLogin(errKey);
            this.loading = false;
            this._changeDetectorRef.markForCheck();
        }
    }

    errorLogin(error?: unknown) {
        const rawKey = typeof error === "string" ? error.trim() : "";
        this.events$.next({ type: "failed", error: rawKey });
        let messageKey = "login.unexpected_error";

        if (rawKey) {
            const loginKey = `login.${rawKey}`;
            const errorsKey = `errors.${rawKey}`;
            if (this._translocoService.translate(loginKey) !== loginKey) {
                messageKey = loginKey;
            } else if (this._translocoService.translate(errorsKey) !== errorsKey) {
                messageKey = errorsKey;
            }
        }

        this.alert = {
            type: "error",
            message: messageKey,
        };

        this.showAlert = true;

        this._changeDetectorRef.detectChanges();

        setTimeout(() => {
            this.showAlert = false;

            this._changeDetectorRef.detectChanges();
        }, 10000);
    }

    async sendOTP(event, gateway): Promise<void> {
        event.preventDefault();

        this._stopWebOtpListener();
        this._resetV2OtpDigits();
        this.sendingOTP = true;
        this._lastGateway = gateway || "";

        switch (this.typeLogin) {
            case "email":
                this._passwordlessService.sendEmailValidation(this.signInForm.value.email, this.location).subscribe({
                    next: (response) => {
                        this.emailValidation = response.data;
                        this.emailSent = true;
                        this.codeSentTo = "email";

                        this._startTimer(this.typeLogin);
                        this.events$.next({ type: "sent" });

                        this.sendingOTP = false;
                    },
                    error: (err) => {
                        console.error({ err });

                        this.errorLogin(err?.error?.message || err?.error?.code || err?.message);

                        this.sendingOTP = false;
                    },
                });

                break;
            case "phone":
                this._passwordlessService
                    .sendPhoneValidation(this.signInForm.value.countryCode, this.signInForm.value.phone, gateway, this.location)
                    .subscribe({
                        next: (response) => {
                            this.phoneValidation = response.data;
                            this.smsSent = true;
                            this.codeSentTo = "phone";

                            this._startTimer(this.typeLogin);
                            this._startWebOtpListener();
                            this.events$.next({ type: "sent" });

                            this.sendingOTP = false;
                        },
                        error: (err) => {
                            this.errorLogin(err?.error?.message || err?.error?.code || err?.message);

                            this.sendingOTP = false;
                        },
                    });

                break;
        }
    }

    /** Another code to the same place, the same way as the last one. */
    resendCode(event: Event): void {
        this.signInForm.get(this.typeLogin === "email" ? "emailOTP" : "phoneOTP")?.reset();
        void this.sendOTP(event, this._lastGateway);
    }

    private _startTimer(field: any): number {
        let interval: ReturnType<typeof setInterval>;

        const baseDate = this.emailValidation ? this.emailValidation.updatedAt : this.phoneValidation ? this.phoneValidation.updatedAt : new Date();
        const dateToCompare = new Date(baseDate).getTime() + 2 * 60 * 1000; // Add 2 minutes

        switch (field) {
            case "email":
                if (!this.emailValidation) return 0;

                this.emailValidation.diff = Math.floor((dateToCompare - Date.now()) / 1000);

                interval = setInterval(() => {
                    if (this.emailValidation?.diff > 0) {
                        this.emailValidation.diff--;
                    } else {
                        clearInterval(interval);

                        this.emailValidation = null;
                        this.emailSent = false;
                        this.signInForm.get("email")?.enable();
                    }

                    this.buttonSendOtp();
                    this._changeDetectorRef.detectChanges();
                }, 1000);

                break;
            case "phone":
                if (!this.phoneValidation) return 0;

                this.phoneValidation.diff = Math.floor((dateToCompare - Date.now()) / 1000);

                interval = setInterval(() => {
                    if (this.phoneValidation?.diff > 0) {
                        this.phoneValidation.diff--;
                    } else {
                        clearInterval(interval);

                        this.phoneValidation = null;
                        this.smsSent = false;
                        this.signInForm.get("phone")?.enable();
                        this.signInForm.get("countryCode")?.enable();
                    }

                    this.buttonSendOtp();
                    this._changeDetectorRef.detectChanges();
                }, 1000);

                break;
        }
    }

    stopTimer(): void {
        if (this.emailValidation) this.emailValidation.diff = 0;
        if (this.phoneValidation) this.phoneValidation.diff = 0;
    }

    createAccount(): void {
        window.location.href = `${environment.kycUrl}/kyc/project/${this.project._id}`;
    }

    get hasEmailChannel(): boolean {
        return Boolean(this.projectFlow?.loginSettings?.email || this.projectFlow?.loginSettings?.magicLink);
    }

    get canOfferMagicLink(): boolean {
        return Boolean(this.projectFlow?.loginSettings?.magicLink);
    }

    canSendMagicLink(): boolean {
        if (!this.canOfferMagicLink || this.sendingMagicLink || this.magicLinkCooldown > 0 || this.loading) {
            return false;
        }
        const email = `${this.signInForm?.get("email")?.value || ""}`.trim();
        return Boolean(email && email.length >= 6 && email.length <= 254 && this.isValidEmail(email));
    }

    async sendMagicLink(event?: Event): Promise<void> {
        event?.preventDefault();
        if (!this.canSendMagicLink() || !this.project?._id) return;

        const email = `${this.signInForm.get("email")?.value || ""}`.trim().toLowerCase();
        this.sendingMagicLink = true;
        this.showAlert = false;
        this._changeDetectorRef.markForCheck();

        try {
            const res = await this._magicLinkV3Service.send({
                project: this.project._id,
                projectFlow: this.projectFlow?._id,
                email,
                language: this.language || "en",
                oidcRequestId: this.oidcRequestId,
            });
            localStorage.setItem("defaultEmail", email);
            this.magicLinkSent = true;
            this.magicLinkEmailMasked = res.data.emailMasked || this._maskEmail(email);
            this._startMagicLinkCooldown(res.data.cooldownSeconds || 60);
            this.events$.next({ type: "sent" });
        } catch (err: any) {
            const raw = err?.error?.message || err?.error?.code || err?.message || "";
            const errKey = typeof raw === "string" ? raw.replace(/^\d{3}:/, "").trim() : "";
            this.errorLogin(errKey || "unexpected_error");
        } finally {
            this.sendingMagicLink = false;
            this._changeDetectorRef.markForCheck();
        }
    }

    resetMagicLinkState(): void {
        this._stopMagicLinkCooldown();
        this.magicLinkSent = false;
        this.magicLinkEmailMasked = "";
        this.magicLinkCooldown = 0;
        this._changeDetectorRef.markForCheck();
    }

    private _startMagicLinkCooldown(seconds: number): void {
        this._stopMagicLinkCooldown();
        this.magicLinkCooldown = Math.max(0, Math.round(seconds));
        if (this.magicLinkCooldown <= 0) return;

        this._magicLinkCooldownTimer = setInterval(() => {
            if (this.magicLinkCooldown > 0) {
                this.magicLinkCooldown--;
            } else {
                this._stopMagicLinkCooldown();
            }
            this._changeDetectorRef.markForCheck();
        }, 1000);
    }

    private _stopMagicLinkCooldown(): void {
        if (this._magicLinkCooldownTimer) {
            clearInterval(this._magicLinkCooldownTimer);
            this._magicLinkCooldownTimer = null;
        }
    }

    /** Passkey and live HumanID together. It only exists in the door design, whatever style the address asks for. */
    get isCombined(): boolean {
        return isCombinedSignIn(this.projectFlow);
    }

    /**
     * Whether the project flow exposes passkey login, used to render the dedicated passkey CTA.
     */
    get canOfferPasskey(): boolean {
        return Boolean(this.projectFlow?.loginSettings?.allowPasskeys);
    }

    /**
     * Surface the passkey CTA whenever passkeys are enabled on the flow and supported by the browser.
     */
    get showPasskeyButton(): boolean {
        return this.canOfferPasskey && this.passkeySupported;
    }

    /**
     * Explicit passkey sign-in entry point (supports both contact-scoped and usernameless passkeys).
     */
    async signInWithPasskey(): Promise<void> {
        if (this.loading || !this.canOfferPasskey) return;

        const identifier =
            this.typeLogin === "email"
                ? `${this.signInForm.value.email || ""}`.trim()
                : `${this.signInForm.value.phone ? `${this.signInForm.value.countryCode || ""}${this.signInForm.value.phone}` : ""}`.trim();

        this.loading = true;
        this._changeDetectorRef.markForCheck();

        const loggedIn = await this._checkAndLoginWithPasskey(identifier);

        if (!loggedIn) {
            this.loading = false;
            // The device doesn't say why, so the person hears about the usual reason: no passkey here yet.
            this.errorLogin("passkey_not_found");
            this._changeDetectorRef.markForCheck();
        }
    }

    /** Closes the device's passkey prompt when the person picks another way in. */
    cancelPasskey(): void {
        this._biometricSecurityService.cancelPendingCeremony();
    }

    /**
     * Masked representation of the destination the OTP was sent to (privacy-friendly).
     */
    get maskedDestination(): string {
        if (this.typeLogin === "email") {
            return this._maskEmail(this.signInForm?.value?.email || "");
        }

        const countryCode = this.signInForm?.value?.countryCode || "";
        const phone = `${this.signInForm?.value?.phone || ""}`;

        if (!phone) return "";

        const tail = phone.slice(-4);
        const masked = phone.length > 4 ? `${"•".repeat(Math.max(phone.length - 4, 0))}${tail}` : tail;

        return `${countryCode} ${masked}`.trim();
    }

    private _maskEmail(email: string): string {
        if (!email || !email.includes("@")) return email;

        const [localPart, domain] = email.split("@");
        const visible = localPart.slice(0, 1);
        const maskedLocal = localPart.length > 1 ? `${visible}${"•".repeat(Math.min(localPart.length - 1, 4))}` : visible;

        return `${maskedLocal}@${domain}`;
    }

    /**
     * Resets the OTP step so the user can edit their email/phone again.
     */
    changeContact(): void {
        this._stopWebOtpListener();
        this._resetV2OtpDigits();
        this.stopTimer();
        this.codeSentTo = null;

        if (this.typeLogin === "email") {
            this.emailValidation = null;
            this.emailSent = false;
            this.signInForm.get("email")?.enable();
            this.signInForm.get("emailOTP")?.reset();
        } else {
            this.phoneValidation = null;
            this.smsSent = false;
            this.signInForm.get("phone")?.enable();
            this.signInForm.get("countryCode")?.enable();
            this.signInForm.get("phoneOTP")?.reset();
        }

        this.buttonSendOtp();
        this._changeDetectorRef.markForCheck();
    }

    /**
     * Resolves whether the redesigned surface should render in dark mode. Prefers the branding
     * background luminance when provided, otherwise falls back to the OS color scheme.
     */
    get isDark(): boolean {
        const background = this.project?.branding?.backgroundColor;

        if (background) {
            return this._isColorDark(background);
        }

        if (!isPlatformBrowser(this.platformId) || typeof window === "undefined" || !window.matchMedia) {
            return false;
        }

        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }

    private _isColorDark(color: string): boolean {
        const hex = color.replace("#", "").trim();

        if (hex.length !== 3 && hex.length !== 6) return false;

        const normalized = hex.length === 3 ? hex.split("").map((c) => c + c).join("") : hex;

        const r = parseInt(normalized.substring(0, 2), 16);
        const g = parseInt(normalized.substring(2, 4), 16);
        const b = parseInt(normalized.substring(4, 6), 16);

        if ([r, g, b].some((v) => Number.isNaN(v))) return false;

        // Perceived luminance (ITU-R BT.601)
        const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;

        return luminance < 0.5;
    }

    onLogoLoad(event: Event): void {
        const img = event.target as HTMLImageElement | null;
        if (!img) return;
        this.logoMetrics = resolveLogoMetrics(img.naturalWidth, img.naturalHeight);
        this._changeDetectorRef.markForCheck();
    }

    private async _startWebOtpListener(): Promise<void> {
        if (!isPlatformBrowser(this.platformId) || typeof window === "undefined") return;
        if (!("OTPCredential" in window) || !navigator.credentials) return;

        this._stopWebOtpListener();

        const ac = new AbortController();
        this._otpAbortController = ac;

        try {
            const content = (await (navigator.credentials as any).get({
                otp: { transport: ["sms"] },
                signal: ac.signal,
            })) as { code?: string } | null;

            if (!content?.code) return;

            const rawCode = content.code.replace(/\D/g, "").slice(0, 6);
            if (rawCode.length === 6) {
                const controlName = this.typeLogin === "phone" ? "phoneOTP" : "emailOTP";
                const control = this.signInForm.get(controlName);
                if (control) {
                    control.setValue(rawCode);
                    control.markAsDirty();
                    control.markAsTouched();
                    this._changeDetectorRef.markForCheck();
                    setTimeout(() => this.signIn());
                }
            }
        } catch (err: any) {
            if (err?.name === "AbortError") {
                return;
            }
            console.warn("WebOTP error:", err);
        }
    }

    private _stopWebOtpListener(): void {
        if (this._otpAbortController) {
            this._otpAbortController.abort();
            this._otpAbortController = null;
        }
    }

    onOtpEnter(event: Event): void {
        event.preventDefault();
        const controlName = this.typeLogin === "email" ? "emailOTP" : "phoneOTP";
        if (this.signInForm.get(controlName)?.value?.length === 6) {
            this.signIn();
        }
    }

    /** True only when the owner switched HumanID sign-in on for this project. */
    get humanIdSignInOn(): boolean {
        return this.projectFlow?.loginSettings?.humanId === true;
    }

    /**
     * HumanID sign-in switched on shows the button, switched off hides it (the API refuses it then).
     * Projects that never set the switch keep following face liveness.
     */
    get showBiometricButton(): boolean {
        const humanId = this.projectFlow?.loginSettings?.humanId;

        if (humanId === true) return true;
        if (humanId === false) return false;

        return Boolean(this.projectFlow?.loginSettings?.faceLiveness);
    }

    get linkedSmartEnrollProject(): LinkedProjectMeta | undefined {
        return this.projectFlow?.linkedProjectsMeta?.find(
            (p) => p.status === "active" && p.flowType === "onboarding"
        );
    }

    get linkedHumanAuthnProject(): LinkedProjectMeta | undefined {
        return this.projectFlow?.linkedProjectsMeta?.find(
            (p) => p.status === "active" && p.flowType === "humanAuthn"
        );
    }

    /**
     * The linked project the HumanIDs come from: a HumanAuthn project, or, once HumanID sign-in is
     * on, a SmartEnroll project that issues HumanIDs.
     */
    get humanIdSourceProject(): LinkedProjectMeta | undefined {
        if (this.linkedHumanAuthnProject) return this.linkedHumanAuthnProject;
        if (!this.humanIdSignInOn) return undefined;

        return this.projectFlow?.linkedProjectsMeta?.find(
            (p) => p.status === "active" && p.flowType === "onboarding" && p.humanAuthn?.enabled === true
        );
    }

    get showsHumanIdButton(): boolean {
        return this.humanIdSignInOn || Boolean(this.linkedHumanAuthnProject);
    }

    get biometricButtonMode(): "humanAuthn" {
        return "humanAuthn";
    }

    get biometricButtonLabel(): string {
        return this.showsHumanIdButton ? "login.continue_with_human_id" : "login.continue_with_face";
    }

    get biometricButtonIcon(): string {
        return this.showsHumanIdButton ? "qr_code_scanner" : "face";
    }

    private async _prepareAntiBotChallenge(): Promise<Record<string, string> | null> {
        if (!isPlatformBrowser(this.platformId) || !this.project?._id) return null;

        try {
            const headers = await this._antiBotChallengeService.prepareVerificationHeaders(this.project._id);
            this.antiBotHeaders = headers;
            sessionStorage.setItem(`verifik_antibot_headers_${this.project._id}`, JSON.stringify(headers));
            return headers;
        } catch (err) {
            console.warn("[AntiBot] Background challenge preparation failed", err);
            return null;
        }
    }

    onBiometricActionClick(): void {
        void this._prepareAntiBotChallenge();

        const storage = this.humanIdSourceProject?.humanAuthn?.storageProvider || "ipfs";
        if (storage === "none") {
            this._router.navigate(["/sign-in", this.project._id, "human-id"]);
            return;
        }

        const typedEmail = this.signInForm.get("email")?.value;
        const typedPhone = this.signInForm.get("phone")?.value;
        const phoneIdentifier = typedPhone ? `${this.selectedCountryCode || ""}${typedPhone}` : "";
        const identifier = this.typeLogin === "email" ? typedEmail : phoneIdentifier;

        if (identifier) {
            this._router.navigate(["/sign-in", this.project._id, "human-id"], {
                state: { identifier, direct: "selfie" },
            });
        } else {
            this._router.navigate(["/sign-in", this.project._id, "human-id"]);
        }
    }

    get signUpProjects(): LinkedProjectMeta[] {
        return (this.projectFlow?.linkedProjectsMeta || []).filter(
            (p) => p.status === "active" && p.allowSignUpRedirect === true
        );
    }

    get showSignUpLink(): boolean {
        return this.signUpProjects.length > 0 || Boolean(this.kycProjectFlow);
    }

    onSignUpClick(event: Event): void {
        event.preventDefault();
        const eligible = this.signUpProjects;

        if (eligible.length === 0 && this.kycProjectFlow) {
            const isV2Onboarding =
                ["v2", "v4"].includes(this.kycProjectFlow.enrollmentClient || "") || Boolean(this.kycProjectFlow.verifyStyle);
            if (isV2Onboarding) {
                const basePath = this.kycProjectFlow.target === "business" ? "/verify-business" : "/verify";
                const returnTo = encodeURIComponent(`/sign-in/${this.project._id}`);
                this._router.navigateByUrl(`${basePath}/${this.project._id}?returnTo=${returnTo}`);
                return;
            }
            this._router.navigate(["/sign-up", this.project._id]);
            return;
        }

        if (eligible.length === 1) {
            this.selectSignUpProject(eligible[0]);
            return;
        }

        const primaryId = this.projectFlow?.security?.primarySignUpProject;
        if (primaryId) {
            const primary = eligible.find((p) => p._id === primaryId);
            if (primary) {
                this.selectSignUpProject(primary);
                return;
            }
        }

        const isPrimary = eligible.find((p) => p.isPrimarySignUp);
        if (isPrimary) {
            this.selectSignUpProject(isPrimary);
            return;
        }

        this.showSignUpPicker = true;
        this._changeDetectorRef.markForCheck();
    }

    selectSignUpProject(target: LinkedProjectMeta): void {
        this.showSignUpPicker = false;
        const returnTo = encodeURIComponent(`/sign-in/${this.project._id}`);
        const basePath = target.target === "business" ? "/verify-business" : "/verify";
        this._router.navigateByUrl(`${basePath}/${target._id}?returnTo=${returnTo}`);
    }

    closeSignUpPicker(): void {
        this.showSignUpPicker = false;
        this._changeDetectorRef.markForCheck();
    }
}
