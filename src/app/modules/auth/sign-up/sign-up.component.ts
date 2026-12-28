import { CommonModule, isPlatformBrowser, NgIf } from "@angular/common";
import { ChangeDetectorRef, Component, Inject, OnDestroy, OnInit, PLATFORM_ID, SimpleChanges, ViewEncapsulation } from "@angular/core";
import { FlexLayoutModule } from "@angular/flex-layout";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { ActivatedRoute, Router, RouterModule } from "@angular/router";
import { fuseAnimations } from "@fuse/animations";
import { FuseSplashScreenService } from "@fuse/services/splash-screen/splash-screen.service";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import { combineLatest, map, Subject, takeUntil, timeout } from "rxjs";

import { LanguagesComponent } from "app/layout/common/languages/languages.component";
import { CountryService } from "app/core/services/country.service";
import { DemoService } from "app/modules/demo/demo.service";
import { redirectForCurrentHost } from "app/core/auth/panel-url";
import { environment } from "environments/environment";
import { ProjectFlow } from "../../../core/classes/project-flow.class";
import { Project } from "../../../core/classes/project.class";
import { AppService } from "../../../core/services/app.service";
import {
	clearAccessTokenIfAppRegistrationSession,
	clearSignUpAppRegistrationToken,
	readSignUpAppRegistrationToken,
	saveSignUpAppRegistrationToken,
	isUsableAppRegistrationSessionToken,
} from "../../../core/services/app-registration-session.storage";
import { ProjectStorageService } from "../../../core/services/project-storage.service";
import { KYCService } from "../kyc.service";
import { PasswordlessService } from "../passwordless.service";
import { AppRegistration } from "../project";
import { SmartEnrollComponent } from "../smart-enroll/smart-enroll.component";
import { countryRestrictionEnabled, shouldBlockCountry } from "./kyc-country-restriction";
import { SmartEnrollService } from "../smart-enroll/smart-enroll.service";
import { SignUpCreateFormComponent } from "./sign-up-create-form/sign-up-create-form.component";
import { SignUpVerificationComponent } from "./sign-up-verification/sign-up-verification.component";
import { VerifikMediaDisplayComponent } from "../../../shared/components/verifik-media-display";
import { isAllowedExternalRedirectUrl } from "app/core/auth/external-redirect.util";

@Component({
	animations: fuseAnimations,
	encapsulation: ViewEncapsulation.None,
	selector: "sign-up",
	standalone: true,
	styleUrls: ["../sign-in/sign-in.component.scss", "sign-up.component.scss"],
	templateUrl: "./sign-up.component.html",
	imports: [
		CommonModule,
		FlexLayoutModule,
		LanguagesComponent,
		MatButtonModule,
		MatIconModule,
		NgIf,
		RouterModule,
		SignUpCreateFormComponent,
		SignUpVerificationComponent,
		SmartEnrollComponent,
		TranslocoModule,
		VerifikMediaDisplayComponent,
	],
})
export class AuthSignUpComponent implements OnInit, OnDestroy {
	private unsubscriber$: Subject<void> = new Subject<void>();
	private _projectLoadFinished = false;

	appRegistration: AppRegistration | null = null;
	appUrl: string = redirectForCurrentHost(environment.appUrl);
	countryCheckPending = false;
	countryNotAllowed = false;
	detectedCountry = "";
	currentStep = "";
	currentStepIndex: number = 0;
	deviceDetails: any = null;
	isVerifikProject: boolean = false;
	language = "en";
	location: any = null;
	locationError: any = null;
	project: Project | null = null;
	projectFlow: ProjectFlow | null = null;
	sendingOTP = false;
	showKYCApp: boolean = false;
	showUpgradeRequired: boolean = false;
	savedSessionToken: string | null = null;
	steps: Array<string> = ["create"];
	token: string | null = null;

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
		private _activatedRoute: ActivatedRoute,
		private _appService: AppService,
		private _changeDetectorRef: ChangeDetectorRef,
		private _countryService: CountryService,
		private _demoService: DemoService,
		private _KYCService: KYCService,
		private _passwordlessService: PasswordlessService,
		private _projectStorageService: ProjectStorageService,
		private _router: Router,
		private _smartEnrollService: SmartEnrollService,
		private _splashScreenService: FuseSplashScreenService,
		private _translocoService: TranslocoService,
		@Inject(PLATFORM_ID) private platformId: Object
	) {
		this._splashScreenService.show();
		this._passwordlessService.flow = "onboarding";

		this._setLanguage();

		this.deviceDetails = this._appService.getDeviceDetails();
	}

	ngOnInit(): void {
		this._splashScreenService.show();

		this._initializeSubscriptions();
		this._ensureLanguageSync();
	}

	ngOnDestroy(): void {
		this.unsubscriber$.next();
		this.unsubscriber$.complete();
	}

	ngOnChanges(changes: SimpleChanges): void {
		if (changes["isVerifikProject"]) {
			this.isVerifikProject = changes["isVerifikProject"].currentValue;
		}
	}

	private _initializeSubscriptions(): void {
		this._smartEnrollService.insufficientCredits$.pipe(takeUntil(this.unsubscriber$)).subscribe({
			next: () => {
				this.showKYCApp = false;
				this.showUpgradeRequired = true;
			},
		});

		combineLatest([this._activatedRoute.params, this._activatedRoute.queryParams])
			.pipe(takeUntil(this.unsubscriber$))
			.pipe(map((results) => ({ id: results[0].id, token: results[1].token })))
			.subscribe((results) => {
				const projectId = results?.id;
				const rawQueryToken = results?.token;
				const queryToken =
					typeof rawQueryToken === "string" ? rawQueryToken : Array.isArray(rawQueryToken) ? rawQueryToken[0] : undefined;

				let effectiveToken: string | null = null;

				if (queryToken?.trim()) {
					if (isUsableAppRegistrationSessionToken(queryToken)) {
						effectiveToken = queryToken.trim();
						saveSignUpAppRegistrationToken(projectId, effectiveToken);
						this.savedSessionToken = null;
					} else {
						clearSignUpAppRegistrationToken(projectId);
						clearAccessTokenIfAppRegistrationSession();
						this.savedSessionToken = null;
					}
				} else {
					this.savedSessionToken = readSignUpAppRegistrationToken(projectId);
				}

				if (!effectiveToken) {
					this.token = null;
					this.appRegistration = null;
					this.showKYCApp = false;
					clearAccessTokenIfAppRegistrationSession();
					this._smartEnrollService.unsetLocalStorage();
				} else {
					this._setToken(effectiveToken);
				}

				if (this.countryNotAllowed || this.countryCheckPending) return;

				if (this.project?._id === projectId && this.projectFlow) {
					this._requestAppRegistration();
					return;
				}

				this._requestProject(projectId);
			});

		this._demoService.geoLocation$.pipe(takeUntil(this.unsubscriber$)).subscribe({
			next: async (response) => {
				if (!response) return;

				if (response.errorMessage) return;

				this.locationError = null;

				if (this.location) return;

				this.location = await this._demoService.extractLocationFromLatLng(response.lat, response.lng);
				this.location.os = this.deviceDetails?.platform;
				this.location.type = "browser";
				this.location.countryCode = this._countryService.findCountryCodeByName(this.location.country);
			},
			error(err) {
				this.locationError = err;
			},
		});
	}

	private _checkVerification(): void {
		const emailStatus = this.appRegistration?.emailValidation?.status;
		const phoneStatus = this.appRegistration?.phoneValidation?.status;

		const onboardingSettings = this.projectFlow?.onboardingSettings;
		const signUpForm = onboardingSettings?.signUpForm;
		const { email, emailGateway, phone, phoneGateway } = signUpForm || {};

		const emailVerificationEnabled = email && emailGateway !== "none";
		const phoneVerificationEnabled = phone && phoneGateway !== "none";

		if (emailVerificationEnabled && emailStatus !== "validated") {
			this._setStep("verify_email");
		} else if (phoneVerificationEnabled && phoneStatus !== "validated") {
			this._setStep("verify_phone");
		} else {
			this._setStep("complete");
		}
	}

	private _requestAppRegistration(): void {
		if (!this.token) return this._smartEnrollService.unsetLocalStorage();

		this._KYCService
			.getAppRegistration({
				populates: [
					"biometricValidation",
					"compareFaceVerification",
					"documentFace",
					"documentValidation",
					"emailValidation",
					"face",
					"informationValidation",
					"person",
					"phoneValidation",
					"project",
					"projectFlow",
				],
			})
			.subscribe({
				next: (response) => {
					this.appRegistration = response.data;

					this._smartEnrollService.setDocumentMethodFromInputMethod(this.appRegistration?.documentValidation?.inputMethod);
					this._smartEnrollService.setLivenessScore(this.appRegistration?.biometricValidation?.livenessScore || 0);
					this._smartEnrollService.setCompareScore(this.appRegistration?.compareFaceVerification?.result?.score || 0);

					this._checkVerification();
				},
				error: () => {
					clearSignUpAppRegistrationToken(this.project._id);
					clearAccessTokenIfAppRegistrationSession();
					this._smartEnrollService.unsetLocalStorage();
					this.token = null;
					this._router.navigate(["/sign-up", this.project._id], { replaceUrl: true });
					this._splashScreenService.hide();
				},
				complete: () => {
					this._splashScreenService.hide();
				},
			});
	}

	private _requestProject(projectId: string): void {
		this._passwordlessService.requestProject(projectId, "onboarding").subscribe({
			next: (response) => this._applyProject(response),
			error: () => {
				window.location.href = "/sign-up";

				this._splashScreenService.hide();
			},
			complete: () => this._finishProjectLoad(),
		});
	}

	private _applyProject(response: { data: any; planCode?: string }): void {
		this.project = new Project({ ...response.data, type: "onboarding" });
		this.isVerifikProject = this._passwordlessService.isVerifikProject;
		this._projectStorageService.setProject(this.project);
		this.projectFlow = this.project.getOnboardingProjectFlow();

		if (this.projectFlow) this._projectStorageService.setProjectFlow(this.projectFlow);

		if (
			this.project?._id &&
			this.projectFlow?.target === "business" &&
			(this.projectFlow?.enrollmentClient === "v2" || Boolean(this.projectFlow?.verifyStyle))
		) {
			this._projectLoadFinished = true;
			this._splashScreenService.hide();
			this._router.navigate(["/verify-business", this.project._id], {
				queryParamsHandling: "preserve",
				replaceUrl: true,
			});

			return;
		}

		const isV4 = this.projectFlow?.enrollmentClient === "v4";

		if (
			this.project?._id &&
			this.projectFlow?.target !== "business" &&
			(isV4 || this.projectFlow?.enrollmentClient === "v2" || Boolean(this.projectFlow?.verifyStyle))
		) {
			this._projectLoadFinished = true;
			this._splashScreenService.hide();
			this._router.navigate([isV4 ? "/v4" : "/verify", this.project._id], {
				queryParamsHandling: "preserve",
				replaceUrl: true,
			});

			return;
		}

		this._appService.applyDynamicTheming(this.project);

		if (!response.planCode) {
			this.showUpgradeRequired = true;

			return;
		}

		this._setSteps();
		this._startCountryCheck();
	}

	private _startCountryCheck(): void {
		if (!countryRestrictionEnabled(this.project?.allowedCountries)) return;

		this.countryCheckPending = true;

		this._passwordlessService
			.requestIpLocation()
			.pipe(timeout(8000), takeUntil(this.unsubscriber$))
			.subscribe({
				next: (response) => {
					const location = response?.data;
					this.countryNotAllowed = shouldBlockCountry(this.project?.allowedCountries, location);
					this.detectedCountry = this.countryNotAllowed ? location?.country?.trim() || "" : "";
					this._changeDetectorRef.markForCheck();
				},
				error: () => this._releaseCountryCheck(),
				complete: () => this._releaseCountryCheck(),
			});
	}

	private _releaseCountryCheck(): void {
		if (!this.countryCheckPending) return;

		this.countryCheckPending = false;
		this._finishProjectLoad();
	}

	private _finishProjectLoad(): void {
		if (this._projectLoadFinished || this.countryCheckPending) return;

		this._projectLoadFinished = true;
		this._changeDetectorRef.markForCheck();

		if (this.countryNotAllowed) {
			this.currentStep = "create";
			this.currentStepIndex = Math.max(this.steps.indexOf("create"), 0);
			this._splashScreenService.hide();

			return;
		}

		if (this.token) {
			this._requestAppRegistration();

			return;
		}

		this._splashScreenService.hide();
		this._setStep("create");
	}

	private _setLanguage() {
		if (!isPlatformBrowser(this.platformId)) {
			this.language = "en";

			return;
		}

		const savedLanguage = localStorage.getItem("currentLanguage");

		if (savedLanguage && this.flagCodes[savedLanguage]) {
			this.language = savedLanguage;

			this._translocoService.setActiveLang(savedLanguage);
		} else {
			let browserLang = navigator.language;

			if (browserLang.includes("-")) browserLang = browserLang.split("-")[0];

			this.language = this.flagCodes[browserLang] ? browserLang : "en";

			localStorage.setItem("currentLanguage", this.language);

			this._translocoService.setActiveLang(this.language);
		}
	}

	onLanguageChange(lang: string): void {
		if (!this.flagCodes[lang]) return;

		localStorage.setItem("currentLanguage", lang);

		this.language = lang;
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

	private _setStep(step: string): void {
		if (this.countryNotAllowed || this.countryCheckPending) return;

		if (step === "complete") {
			this.showKYCApp = true;
			this.currentStep = "";
			this.currentStepIndex = 0;

			return;
		}

		this.currentStep = step;

		const index = this.steps.indexOf(this.currentStep);

		if (index > -1) this.currentStepIndex = index;
	}

	private _setSteps(): void {
		if (!this.projectFlow) return;

		this.steps = ["create"];

		const onboardingSettings = this.projectFlow.onboardingSettings;
		const signUpForm = onboardingSettings?.signUpForm;
		const { email, emailGateway, phone, phoneGateway } = signUpForm || {};

		if (email && emailGateway !== "none") this.steps.push("verify_email");
		if (phone && phoneGateway !== "none") this.steps.push("verify_phone");

		this.currentStepIndex = this.steps.indexOf(this.currentStep);
	}

	private _setToken(token?: string): void {
		if (!token) {
			this.token = null;
			clearAccessTokenIfAppRegistrationSession();

			return;
		}

		this.token = token;

		localStorage.setItem("accessToken", token);
	}

	continueSavedSignUp(): void {
		const projectId = this.project?._id;
		const token = this.savedSessionToken;

		if (!projectId || !token) return;

		void this._router.navigate(["/sign-up", projectId], {
			queryParams: { token },
			queryParamsHandling: "merge",
			replaceUrl: true,
		});
	}

	startOverSignUp(): void {
		const projectId = this.project?._id;

		if (projectId) clearSignUpAppRegistrationToken(projectId);

		clearAccessTokenIfAppRegistrationSession();
		this._smartEnrollService.unsetLocalStorage();
		this.savedSessionToken = null;
		this.token = null;
		this.appRegistration = null;
		this.showKYCApp = false;
		this._setStep("create");

		if (!projectId || !this._activatedRoute.snapshot.queryParamMap.has("token")) return;

		void this._router.navigate(["/sign-up", projectId], {
			queryParams: { token: null },
			queryParamsHandling: "merge",
			replaceUrl: true,
		});
	}

	countryNotAllowedAccept(): void {
		const redirectUrl = redirectForCurrentHost(this.projectFlow?.integrations?.redirectUrl || "");

		if (isAllowedExternalRedirectUrl(redirectUrl)) {
			window.location.href = redirectUrl;
		} else {
			window.history.back();
		}
	}

	enabledLocation(): void {
		window.location.reload();
	}

	onStepChange(step: string): void {
		this._setStep(step);
	}

	/**
	 * Administrator shown on the country block. Prefers the data-protection contact from project setup.
	 */
	administratorContact(): { name: string; email: string } | null {
		const protection = this.project?.dataProtection;
		const email = protection?.email?.trim() || this.project?.contactEmail?.trim() || "";
		const name = protection?.name?.trim() || "";

		if (!email && !name) return null;

		return { name, email };
	}

	showCountryNotAllowed(): boolean {
		return this.countryNotAllowed;
	}

	showLocationError(): boolean {
		return false;
	}

	showMainContainer(): boolean {
		return Boolean(!this.showUpgradeRequired && this.projectFlow?._id && this.project?._id && !this.countryCheckPending);
	}

	showNoProjectError(): boolean {
		return Boolean(!this.projectFlow?._id || !this.project?._id || !this.projectFlow);
	}
}
