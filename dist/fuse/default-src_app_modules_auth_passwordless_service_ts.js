"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["default-src_app_modules_auth_passwordless_service_ts"],{

/***/ 57732:
/*!******************************************************!*\
  !*** ./src/app/modules/auth/passwordless.service.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PasswordlessService: () => (/* binding */ PasswordlessService)
/* harmony export */ });
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 15163);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 80963);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 16034);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 76872);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs */ 39487);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs */ 59816);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs */ 40584);
/* harmony import */ var app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! app/core/classes/project.class */ 95198);
/* harmony import */ var app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! app/core/services/anti-bot-challenge.service */ 68090);
/* harmony import */ var app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! app/core/services/app-registration-session.storage */ 58306);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _demo_http_wrapper_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../demo/http-wrapper.service */ 11457);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngneat/transloco */ 76106);









class PasswordlessService {
  constructor(_httpWrapper, _translocoService, _antiBotChallengeService) {
    this._httpWrapper = _httpWrapper;
    this._translocoService = _translocoService;
    this._antiBotChallengeService = _antiBotChallengeService;
    this._isVerifikProject = false;
    this.baseUrl = environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl;
    this.flow = "onboarding";
  }
  get currentProjectFlow() {
    return this.flow === "onboarding" ? this.currentProject?.getOnboardingProjectFlow() : this.currentProject?.getLoginProjectFlow();
  }
  get currentProject() {
    return this._currentProject;
  }
  set currentProject(project) {
    this._currentProject = project;
    this._isVerifikProject = Boolean(this._currentProject._id === environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.verifikProject || this._currentProject._id === environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.sandboxProject);
  }
  get isVerifikProject() {
    return this._isVerifikProject;
  }
  requestProject(projectId, type = "onboarding") {
    return this._httpWrapper.sendRequest("get", `${this.baseUrl}/v2/projects/kyc`, {
      id: projectId,
      type
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {
      this.currentProject = new app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_1__.Project({
        ...response.data,
        type
      });
    }));
  }
  sendEmailValidation(email, location) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/email-validations`, {
      email,
      project: this.currentProject._id,
      projectFlow: this.currentProjectFlow?._id,
      type: "login",
      validationMethod: "verificationCode",
      language: this._translocoService.getActiveLang(),
      location
    });
  }
  sendPhoneValidation(countryCode, phone, phoneGateway, location) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/phone-validations`, {
      countryCode,
      language: this._translocoService.getActiveLang(),
      location,
      phone,
      phoneGateway,
      project: this.currentProject._id,
      projectFlow: this.currentProjectFlow?._id,
      type: "login",
      validationMethod: "verificationCode"
    });
  }
  confirmPhoneValidation(countryCode, phone, otp, authenticatorOTP, location) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/phone-validations/validate`, {
      authenticatorOTP,
      countryCode,
      location,
      otp,
      phone,
      projectFlow: this.currentProjectFlow?._id,
      type: "login"
    });
  }
  confirmEmailValidation(email, otp, authenticatorOTP, location) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/email-validations/validate`, {
      email,
      location,
      otp,
      projectFlow: this.currentProjectFlow?._id,
      type: "login"
    });
  }
  getProject() {
    return this.currentProject;
  }
  _pickAntiBotHeaders(source) {
    if (!source || typeof source !== "object") return {};
    const picked = {};
    for (const headerName of app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_2__.AntiBotChallengeService.HEADER_NAMES) {
      const val = source[headerName];
      if (typeof val === "string" && val.length > 0) {
        picked[headerName] = val;
      }
    }
    return picked;
  }
  _resolveAntiBotHeaders(projectId, explicitHeaders) {
    const pickedExplicit = this._pickAntiBotHeaders(explicitHeaders);
    if (pickedExplicit["X-Bot-Ticket"] && pickedExplicit["X-Bot-Proof"]) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(pickedExplicit);
    }
    const resolvedProjectId = projectId || this.currentProject?._id;
    if (resolvedProjectId && typeof sessionStorage !== "undefined") {
      const storageKey = app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_2__.AntiBotChallengeService.getStorageKey(resolvedProjectId);
      try {
        const raw = sessionStorage.getItem(storageKey);
        if (raw) {
          const storedHeaders = app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_2__.AntiBotChallengeService.extractValidHeaders(JSON.parse(raw));
          if (storedHeaders) {
            sessionStorage.removeItem(storageKey);
            return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)({
              ...storedHeaders,
              ...pickedExplicit
            });
          }
        }
      } catch {
        // Ignore storage access or malformed JSON errors and fall back gracefully
      }
    }
    if (resolvedProjectId && this._antiBotChallengeService?.prepareVerificationHeaders) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.from)(this._antiBotChallengeService.prepareVerificationHeaders(resolvedProjectId)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.map)(generated => ({
        ...this._pickAntiBotHeaders(generated),
        ...pickedExplicit
      })), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(pickedExplicit)));
    }
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(pickedExplicit);
  }
  createLivenessSession(data, antiBotHeaders) {
    const appLoginToken = localStorage.getItem("accessToken");
    const location = localStorage.getItem("loginLocation");
    if (location) data.location = JSON.parse(location);
    let url = `${this.baseUrl}/v2/biometric-validations`;
    if (appLoginToken) url += `/app-login`;
    const projectId = data?.projectId || data?.project || this.currentProject?._id;
    return this._resolveAntiBotHeaders(projectId, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(resolvedAntiBotHeaders => {
      const headers = {
        ...resolvedAntiBotHeaders
      };
      if (appLoginToken) {
        headers["Authorization"] = `Bearer ${appLoginToken}`;
      }
      const options = Object.keys(headers).length ? {
        headers
      } : {};
      return this._httpWrapper.sendRequest("post", url, {
        ...data,
        projectFlow: this.currentProjectFlow?._id,
        project: this.currentProject?._id
      }, options);
    }));
  }
  requestIpLocation() {
    return this._httpWrapper.sendRequest("get", `${this.baseUrl}/v2/projects/kyc/ip-location`);
  }
  validateBiometrics(data, antiBotHeaders) {
    const location = localStorage.getItem("loginLocation");
    if (location) data.location = JSON.parse(location);
    const projectId = data?.projectId || data?.project || this.currentProject?._id;
    return this._resolveAntiBotHeaders(projectId, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(headers => {
      const options = Object.keys(headers).length ? {
        headers
      } : {};
      return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/biometric-validations/validate`, data, options);
    }));
  }
  _isAntiBotTicketRejected(error) {
    const status = error?.status || error?.statusCode;
    const errCode = error?.error?.error || error?.error?.code || error?.code || "";
    if (status === 409 && errCode === "REPLAY_DETECTED") return true;
    if (status === 401 && (errCode === "INVALID_CHALLENGE_TICKET" || errCode === "INVALID_PROOF_OF_WORK" || errCode === "MISSING_ANTI_BOT_CHALLENGE")) {
      return true;
    }
    return false;
  }
  _sendWithAntiBotRetry(url, data, projectId, antiBotHeaders) {
    const postOnce = headers => {
      const options = Object.keys(headers).length ? {
        headers
      } : {};
      return this._httpWrapper.sendRequest("post", url, data, options);
    };
    return this._resolveAntiBotHeaders(projectId, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(headers => postOnce(headers).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(error => {
      const svc = this._antiBotChallengeService;
      // 1. VM / software WebGL 428 FALLBACK_CHALLENGE -> solve Turnstile + fresh PoW ticket and retry once
      if (projectId && svc?.isFallbackRequired?.(error)) {
        const fallbackData = svc.extractFallbackData?.(error);
        if (fallbackData?.turnstileSiteKey && svc.handleTurnstileFallback && svc.prepareVerificationHeaders) {
          return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.from)(Promise.all([svc.handleTurnstileFallback(fallbackData.turnstileSiteKey), svc.prepareVerificationHeaders(projectId)])).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(([turnstileToken, freshHeaders]) => postOnce({
            ...this._pickAntiBotHeaders(freshHeaders),
            "X-Turnstile-Token": turnstileToken
          })));
        }
      }
      // 2. Stale/replayed nonce (409) or pod-hop ticket mismatch (401) -> mint a fresh ticket and retry once
      if (projectId && this._isAntiBotTicketRejected(error) && svc?.prepareVerificationHeaders) {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.from)(svc.prepareVerificationHeaders(projectId)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.map)(fresh => this._pickAntiBotHeaders(fresh)), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)({})), (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(freshHeaders => postOnce(freshHeaders)));
      }
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_11__.throwError)(() => error);
    }))));
  }
  createAppRegistration(data, antiBotHeaders) {
    const projectId = data?.projectId || data?.project || this.currentProject?._id;
    return this._sendWithAntiBotRetry(`${this.baseUrl}/v2/app-registrations`, data, projectId, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {
      const token = response?.data?.token;
      const savedProjectId = data?.project ?? this.currentProject?._id;
      if (token && savedProjectId) {
        (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_3__.saveSignUpAppRegistrationToken)(savedProjectId, token);
      }
    }));
  }
  humanIdLogin(payload, antiBotHeaders) {
    const location = localStorage.getItem("loginLocation");
    if (location && !payload.location) {
      try {
        payload.location = JSON.parse(location);
      } catch {}
    }
    return this._resolveAntiBotHeaders(payload.projectId, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(headers => {
      const options = Object.keys(headers).length ? {
        headers
      } : {};
      return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/app-logins/human-id`, payload, options);
    }));
  }
  static #_ = this.ɵfac = function PasswordlessService_Factory(t) {
    return new (t || PasswordlessService)(_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_demo_http_wrapper_service__WEBPACK_IMPORTED_MODULE_4__.HttpWrapperService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_13__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_2__.AntiBotChallengeService, 8));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineInjectable"]({
    token: PasswordlessService,
    factory: PasswordlessService.ɵfac,
    providedIn: "root"
  });
}


/***/ })

}]);