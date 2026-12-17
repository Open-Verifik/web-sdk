"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["default-src_app_modules_auth_kyc_service_ts"],{

/***/ 40031:
/*!*********************************************!*\
  !*** ./src/app/modules/auth/kyc.service.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KYCService: () => (/* binding */ KYCService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 84412);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 88141);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 25558);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! app/core/classes/project.class */ 32768);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _demo_http_wrapper_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../demo/http-wrapper.service */ 13543);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common/http */ 21626);
/* harmony import */ var _smart_enroll_smart_enroll_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./smart-enroll/smart-enroll.service */ 95279);








const OTP_CLIENT_TIMEOUT_MS = 30000;
class KYCService {
  get backgroundCheckProgress() {
    return this._backgroundCheckProgress$.value;
  }
  constructor(_httpWrapper, _translocoService, _http, _smartEnrollService) {
    this._httpWrapper = _httpWrapper;
    this._translocoService = _translocoService;
    this._http = _http;
    this._smartEnrollService = _smartEnrollService;
    this.baseUrl = environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiUrl;
    this._backgroundCheckProgress$ = new rxjs__WEBPACK_IMPORTED_MODULE_4__.BehaviorSubject({
      status: "idle",
      hasError: false,
      informationValidationFulfilled: false,
      documentCriminalFulfilled: false
    });
    this.backgroundCheckProgress$ = this._backgroundCheckProgress$.asObservable();
  }
  setProjectData(project, projectFlow) {
    this.currentProject = project;
    this.currentProjectFlow = projectFlow;
  }
  get roles() {
    return [{
      label: "signup.roles.founder",
      code: "founder"
    }, {
      label: "signup.roles.high_management",
      code: "high_management"
    }, {
      label: "signup.roles.manager",
      code: "manager"
    }, {
      label: "signup.roles.developer",
      code: "developer"
    }, {
      label: "signup.roles.compliance",
      code: "compliance"
    }, {
      label: "signup.roles.marketing",
      code: "marketing"
    }, {
      label: "signup.roles.ciso",
      code: "ciso"
    }];
  }
  _validateProjectData() {
    if (!this.currentProject || !this.currentProjectFlow) {
      throw new Error("Project or ProjectFlow is not set. Please ensure project data is properly initialized.");
    }
    if (this.currentProject._id === "new") {
      throw new Error("Project is not set");
    }
  }
  getAppRegistration(data) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/app-registrations/me`, data).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {
      this.appRegistration = response.data;
      this.currentProject = new app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_0__.Project({
        ...this.appRegistration.project,
        type: "onboarding"
      });
      this.currentProjectFlow = this.appRegistration.projectFlow;
    }));
  }
  sendEmailValidation(email) {
    this._validateProjectData();
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/email-validations`, {
      email,
      project: this.currentProject._id,
      projectFlow: this.currentProjectFlow._id,
      type: "onboarding",
      validationMethod: "verificationCode",
      language: this._translocoService.getActiveLang()
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {}));
  }
  sendAppRegistationEmailValidation(email) {
    this._validateProjectData();
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/email-validations/app-registration`, {
      email,
      project: this.currentProject._id,
      projectFlow: this.currentProjectFlow._id,
      type: "onboarding",
      validationMethod: "verificationCode",
      language: this._translocoService.getActiveLang()
    }, {
      clientTimeoutMs: OTP_CLIENT_TIMEOUT_MS
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {}));
  }
  sendPhoneValidation(countryCode, phone, phoneGateway) {
    this._validateProjectData();
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/phone-validations`, {
      countryCode,
      phone,
      project: this.currentProject._id,
      projectFlow: this.currentProjectFlow._id,
      type: "onboarding",
      validationMethod: "verificationCode",
      language: this._translocoService.getActiveLang(),
      phoneGateway: phoneGateway || "sms"
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {}));
  }
  sendAppRegistrationPhoneValidation(countryCode, phone, phoneGateway) {
    this._validateProjectData();
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/phone-validations/app-registration`, {
      countryCode,
      phone,
      project: this.currentProject._id,
      projectFlow: this.currentProjectFlow._id,
      type: "onboarding",
      validationMethod: "verificationCode",
      language: this._translocoService.getActiveLang(),
      phoneGateway: phoneGateway || "sms"
    }, {
      clientTimeoutMs: OTP_CLIENT_TIMEOUT_MS
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {}));
  }
  confirmEmailValidation(email, otp) {
    this._validateProjectData();
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/email-validations/validate`, {
      email,
      otp,
      type: "onboarding",
      project: this.currentProject._id,
      projectFlow: this.currentProjectFlow._id
    }, {
      clientTimeoutMs: OTP_CLIENT_TIMEOUT_MS
    });
  }
  confirmPhoneValidation(countryCode, phone, otp) {
    this._validateProjectData();
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/phone-validations/validate`, {
      countryCode,
      phone,
      otp,
      project: this.currentProject._id,
      projectFlow: this.currentProjectFlow._id
    }, {
      clientTimeoutMs: OTP_CLIENT_TIMEOUT_MS
    });
  }
  updateAppRegistration(data) {
    return this._httpWrapper.sendRequest("put", `${this.baseUrl}/v2/app-registrations/${this.appRegistration._id}`, {
      ...data
    });
  }
  syncAppRegistration(step, status) {
    this.appRegistration.currentStep = step;
    this.appRegistration.status = status;
    return this._httpWrapper.sendRequest("put", `${this.baseUrl}/v2/app-registrations/${this.appRegistration._id}/sync`, {
      step,
      status
    });
  }
  createDocumentValidation(data) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/document-validations/app-registration`, data);
  }
  updateDocumentValidation(id, data) {
    return this._httpWrapper.sendRequest("put", `${this.baseUrl}/v2/document-validations/${id}`, data);
  }
  /** HumanAuthn: encrypts the selfie into a HumanID for this enrollment session. */
  createHumanId(data) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/app-registrations/human-id`, data);
  }
  createBiometricValidation(data) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/biometric-validations/app-registration`, data);
  }
  updateInformationValidationWithCriminalRecords(data) {
    return this._httpWrapper.sendRequest("put", `${this.baseUrl}/v2/information-validations/${data._id}/background-check`, data);
  }
  updateDocumentValidationWithCriminalRecords(data) {
    return this._httpWrapper.sendRequest("put", `${this.baseUrl}/v2/document-validations/${data._id}/background-check`, data);
  }
  dispatchBackgroundChecks() {
    if (this._backgroundCheckProgress$.value.status === "running") {
      return this.backgroundCheckProgress$;
    }
    const currentProgress = {
      status: "running",
      hasError: false,
      informationValidationFulfilled: Boolean(this.appRegistration?.informationValidation?.criminalData),
      documentCriminalFulfilled: Boolean(this.appRegistration?.documentValidation?.criminalData)
    };
    this._backgroundCheckProgress$.next(currentProgress);
    const informationValidationId = !this.appRegistration?.informationValidation ? null : typeof this.appRegistration.informationValidation === "string" ? this.appRegistration.informationValidation : this.appRegistration.informationValidation?._id;
    const documentValidationId = this.appRegistration?.documentValidation?._id;
    if (!informationValidationId && !documentValidationId) {
      this._backgroundCheckProgress$.next({
        status: "completed",
        hasError: false,
        informationValidationFulfilled: currentProgress.informationValidationFulfilled,
        documentCriminalFulfilled: currentProgress.documentCriminalFulfilled
      });
      return this.backgroundCheckProgress$;
    }
    const infoCheck$ = informationValidationId && !currentProgress.informationValidationFulfilled ? this.updateInformationValidationWithCriminalRecords({
      _id: informationValidationId
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {
      if (response?.data && this.appRegistration) {
        this.appRegistration.informationValidation = response.data;
      }
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.catchError)(err => {
      if (err?.error?.code === "PaymentRequired" || err?.code === "PaymentRequired" || err?.status === 402) {
        this._smartEnrollService?.insufficientCreditsTrigger();
      }
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)({
        error: err
      });
    })) : (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)(null);
    infoCheck$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.switchMap)(infoResult => {
      const infoError = infoResult?.error;
      if (infoError && (infoError?.error?.code === "PaymentRequired" || infoError?.code === "PaymentRequired" || infoError?.status === 402)) {
        const errorState = {
          status: "error",
          hasError: true,
          error: infoError,
          informationValidationFulfilled: false,
          documentCriminalFulfilled: false
        };
        this._backgroundCheckProgress$.next(errorState);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)(null);
      }
      const docCheck$ = documentValidationId && !this.appRegistration?.documentValidation?.criminalData ? this.updateDocumentValidationWithCriminalRecords({
        _id: documentValidationId
      }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {
        if (response?.data?.criminalData && this.appRegistration?.documentValidation) {
          this.appRegistration.documentValidation.criminalData = response.data.criminalData;
        }
      }), (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.catchError)(err => {
        if (err?.error?.code === "PaymentRequired" || err?.code === "PaymentRequired" || err?.status === 402) {
          this._smartEnrollService?.insufficientCreditsTrigger();
        }
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)({
          error: err
        });
      })) : (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.of)(null);
      return docCheck$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_9__.map)(docResult => {
        const docError = docResult?.error;
        const anyError = infoError || docError;
        const infoFulfilled = Boolean(this.appRegistration?.informationValidation?.criminalData);
        const docFulfilled = Boolean(this.appRegistration?.documentValidation?.criminalData);
        const finalState = {
          status: anyError && !infoFulfilled && !docFulfilled ? "error" : "completed",
          hasError: Boolean(anyError),
          error: anyError || undefined,
          informationValidationFulfilled: infoFulfilled,
          documentCriminalFulfilled: docFulfilled
        };
        this._backgroundCheckProgress$.next(finalState);
        return finalState;
      }));
    })).subscribe();
    return this.backgroundCheckProgress$;
  }
  updateDocumentValidationNameValidation(data) {
    const id = typeof data === "string" ? data : data?._id;
    const payload = typeof data === "string" ? {
      _id: data
    } : data;
    return this._httpWrapper.sendRequest("put", `${this.baseUrl}/v2/document-validations/${id}/validate`, payload);
  }
  setDocumentValidationManualVerification(data) {
    const id = typeof data === "string" ? data : data?._id;
    const payload = typeof data === "string" ? {
      _id: data,
      reason: "name_mismatch_user_proceeded"
    } : data;
    return this._httpWrapper.sendRequest("put", `${this.baseUrl}/v2/document-validations/${id}/manual-verification`, payload);
  }
  getIdentityImages(data) {
    return this._httpWrapper.sendRequest("get", `${this.baseUrl}/v2/identity-images`, data);
  }
  compareFaces() {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/face-recognition/compare/app-registration`, {});
  }
  submitKycApprovalRequest() {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/app-registrations/${this.appRegistration._id}/submit-kyc-approval`, {});
  }
  createZkProof(faceBase64) {
    const body = {};
    if (faceBase64) {
      body.faceBase64 = faceBase64;
    }
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/document-validations/zk-proof`, body);
  }
  createAppRegistrationZkProof(faceBase64) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/app-registrations/zk-proof`, {
      faceBase64
    });
  }
  static #_ = this.ɵfac = function KYCService_Factory(t) {
    return new (t || KYCService)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinject"](_demo_http_wrapper_service__WEBPACK_IMPORTED_MODULE_2__.HttpWrapperService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_11__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_12__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵinject"](_smart_enroll_smart_enroll_service__WEBPACK_IMPORTED_MODULE_3__.SmartEnrollService, 8));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineInjectable"]({
    token: KYCService,
    factory: KYCService.ɵfac,
    providedIn: "root"
  });
}


/***/ })

}]);