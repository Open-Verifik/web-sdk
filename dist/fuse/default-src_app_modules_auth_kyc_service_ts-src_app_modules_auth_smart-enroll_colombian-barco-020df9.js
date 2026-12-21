"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["default-src_app_modules_auth_kyc_service_ts-src_app_modules_auth_smart-enroll_colombian-barco-020df9"],{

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


/***/ }),

/***/ 74633:
/*!**********************************************************************************!*\
  !*** ./src/app/modules/auth/smart-enroll/colombian-barcode-readiness.service.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ColombianBarcodeReadinessService: () => (/* binding */ ColombianBarcodeReadinessService)
/* harmony export */ });
/* harmony import */ var _workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 10467);
/* harmony import */ var _colombian_pdf417_parser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./colombian-pdf417-parser */ 81347);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var app_modules_auth_passwordless_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! app/modules/auth/passwordless.service */ 1598);




const PHYSICAL_CEDULA = new Set(["CC", "CO:1993_CC"]);
const STABLE_READS = 3;
const CONTINUE_ATTEMPT = 4;
const READER_OPTIONS = {
  formats: ["PDF417", "CompactPDF417"],
  maxNumberOfSymbols: 1,
  tryHarder: true
};
class ColombianBarcodeReadinessService {
  constructor(_passwordlessService) {
    this._passwordlessService = _passwordlessService;
    this.hintKey = null;
    this.hintParams = {};
    this.ready = false;
    this._attempts = 0;
    this._canvas = null;
    this._scaledCanvas = null;
    this._lastGoodFrame = null;
    this._reader = null;
    this._streak = [];
  }
  reset() {
    this._attempts = 0;
    this._lastGoodFrame = null;
    this._streak = [];
    this.hintKey = null;
    this.hintParams = {};
    this.ready = false;
  }
  shouldCheck(input) {
    if (input.side !== "back") return false;
    const documents = this._passwordlessService.currentProjectFlow?.documents;
    const isEnabled = input.enabled ?? documents?.colombianBarcodeValidation === true;
    if (!isEnabled) return false;
    const candidates = [input.promptTemplate?.documentType, input.documentValidation?.documentType, input.documentValidation?.OCRExtraction?.documentType];
    return candidates.some(candidate => PHYSICAL_CEDULA.has(documentTypeCode(candidate)));
  }
  sampleVideo(video) {
    var _this = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!video.videoWidth || !video.videoHeight) return;
      const canvas = _this._drawingCanvas(video.videoWidth, video.videoHeight);
      const context = canvas.getContext("2d", {
        willReadFrequently: true
      });
      if (!context) return;
      context.drawImage(video, 0, 0, canvas.width, canvas.height);
      yield _this._noteCanvas(canvas, context);
    })();
  }
  sampleCanvas(source) {
    var _this2 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const context = source.getContext("2d", {
        willReadFrequently: true
      });
      if (!context || !source.width || !source.height) return;
      yield _this2._noteCanvas(source, context);
    })();
  }
  evaluateStill(image) {
    var _this3 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const documentNumber = yield _this3._decodeBase64(image);
      if (documentNumber) {
        _this3._attempts += 1;
        _this3.ready = true;
        _this3.hintKey = "smart_enroll.barcode.readable";
        _this3.hintParams = {
          attempt: _this3._attempts
        };
        return {
          accept: true,
          attempts: _this3._attempts,
          hintKey: _this3.hintKey,
          image: stripDataUrl(image)
        };
      }
      return _this3._miss(image);
    })();
  }
  evaluateShutter(image) {
    var _this4 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this4.ready && _this4._lastGoodFrame) {
        _this4._attempts += 1;
        _this4.hintKey = "smart_enroll.barcode.readable";
        _this4.hintParams = {
          attempt: _this4._attempts
        };
        return {
          accept: true,
          attempts: _this4._attempts,
          hintKey: _this4.hintKey,
          image: _this4._lastGoodFrame
        };
      }
      const documentNumber = yield _this4._decodeBase64(image);
      _this4._rememberRead(documentNumber, documentNumber ? stripDataUrl(image) : null);
      if (_this4.ready && _this4._lastGoodFrame) {
        _this4._attempts += 1;
        _this4.hintParams = {
          attempt: _this4._attempts
        };
        return {
          accept: true,
          attempts: _this4._attempts,
          hintKey: _this4.hintKey,
          image: _this4._lastGoodFrame
        };
      }
      if (documentNumber) {
        return {
          accept: false,
          attempts: _this4._attempts,
          hintKey: _this4.hintKey,
          image: stripDataUrl(image)
        };
      }
      return _this4._miss(image);
    })();
  }
  _noteCanvas(canvas, context) {
    var _this5 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const direct = yield _this5._readImageData(context.getImageData(0, 0, canvas.width, canvas.height));
      const documentNumber = direct || (yield _this5._readScaled(canvas));
      const frame = documentNumber ? stripDataUrl(canvas.toDataURL("image/jpeg", 0.92)) : null;
      _this5._rememberRead(documentNumber, frame);
    })();
  }
  _rememberRead(documentNumber, frame) {
    if (!documentNumber) {
      this._streak = [];
      this.ready = false;
      if (!this.hintKey || this.hintKey === "smart_enroll.barcode.readable") this.hintKey = "smart_enroll.barcode.hold_steady";
      return;
    }
    const last = this._streak[this._streak.length - 1];
    this._streak = last === documentNumber ? [...this._streak, documentNumber] : [documentNumber];
    if (this._streak.length > STABLE_READS) this._streak = this._streak.slice(-STABLE_READS);
    if (frame) this._lastGoodFrame = frame;
    this.ready = this._streak.length >= STABLE_READS;
    this.hintKey = this.ready ? "smart_enroll.barcode.readable" : "smart_enroll.barcode.hold_steady";
    this.hintParams = {
      attempt: this._attempts
    };
  }
  _miss(image) {
    this._attempts += 1;
    this.ready = false;
    this._streak = [];
    const accept = this._attempts >= CONTINUE_ATTEMPT;
    this.hintKey = accept ? "smart_enroll.barcode.continue_without_validation" : "smart_enroll.barcode.retry";
    this.hintParams = {
      attempt: this._attempts
    };
    return {
      accept,
      attempts: this._attempts,
      hintKey: this.hintKey,
      image: stripDataUrl(image)
    };
  }
  _decodeBase64(image) {
    var _this6 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const canvas = yield loadImage(image);
      if (!canvas) return null;
      const context = canvas.getContext("2d", {
        willReadFrequently: true
      });
      if (!context) return null;
      const direct = yield _this6._readImageData(context.getImageData(0, 0, canvas.width, canvas.height));
      return direct || _this6._readScaled(canvas);
    })();
  }
  _readScaled(canvas) {
    var _this7 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7._scaledCanvas) _this7._scaledCanvas = document.createElement("canvas");
      const scaled = _this7._scaledCanvas;
      scaled.width = canvas.width * 2;
      scaled.height = canvas.height * 2;
      const context = scaled.getContext("2d", {
        willReadFrequently: true
      });
      if (!context) return null;
      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(canvas, 0, 0, scaled.width, scaled.height);
      return _this7._readImageData(context.getImageData(0, 0, scaled.width, scaled.height));
    })();
  }
  _readImageData(imageData) {
    var _this8 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const reader = yield _this8._loadReader();
        const results = yield reader.readBarcodesFromImageData({
          colorSpace: "srgb",
          data: imageData.data,
          height: imageData.height,
          width: imageData.width
        }, READER_OPTIONS);
        const hit = (results || []).find(result => result?.isValid && result.bytes?.length);
        if (!hit?.bytes) return null;
        const text = new TextDecoder("iso-8859-1").decode(hit.bytes);
        return (0,_colombian_pdf417_parser__WEBPACK_IMPORTED_MODULE_1__.parseDataCode)(text)?.documentNumber || null;
      } catch {
        return null;
      }
    })();
  }
  _loadReader() {
    if (!this._reader) {
      this._reader = __webpack_require__.e(/*! import() */ "node_modules_zxing-wasm_dist_es_reader_index_js").then(__webpack_require__.bind(__webpack_require__, /*! zxing-wasm/reader */ 33626)).then( /*#__PURE__*/function () {
        var _ref = (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (mod) {
          const reader = mod;
          yield reader.prepareZXingModule({
            overrides: {
              locateFile: (path, prefix) => path.endsWith(".wasm") ? "assets/zxing_reader.wasm" : `${prefix}${path}`
            }
          });
          return reader;
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
    }
    return this._reader;
  }
  _drawingCanvas(width, height) {
    if (!this._canvas) this._canvas = document.createElement("canvas");
    this._canvas.width = width;
    this._canvas.height = height;
    return this._canvas;
  }
  static #_ = this.ɵfac = function ColombianBarcodeReadinessService_Factory(t) {
    return new (t || ColombianBarcodeReadinessService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](app_modules_auth_passwordless_service__WEBPACK_IMPORTED_MODULE_2__.PasswordlessService));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: ColombianBarcodeReadinessService,
    factory: ColombianBarcodeReadinessService.ɵfac,
    providedIn: "root"
  });
}

const documentTypeCode = value => {
  if (!value) return "";
  if (typeof value === "string") return value.trim().toUpperCase();
  if (typeof value === "object" && value && "code" in value) return `${value.code || ""}`.trim().toUpperCase();
  return "";
};
const stripDataUrl = image => image.includes(",") ? image.split(",")[1] : image;
const loadImage = image => new Promise(resolve => {
  const element = new Image();
  element.onload = () => {
    const canvas = document.createElement("canvas");
    canvas.width = element.naturalWidth;
    canvas.height = element.naturalHeight;
    canvas.getContext("2d")?.drawImage(element, 0, 0);
    resolve(canvas.width ? canvas : null);
  };
  element.onerror = () => resolve(null);
  element.src = image.startsWith("data:") ? image : `data:image/jpeg;base64,${image}`;
});

/***/ }),

/***/ 81347:
/*!**********************************************************************!*\
  !*** ./src/app/modules/auth/smart-enroll/colombian-pdf417-parser.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   parseDataCode: () => (/* binding */ parseDataCode)
/* harmony export */ });
const MIN_BARCODE_LENGTH = 531;
const stripToAlphaDigits = value => value.replace(/[^\p{L}\p{Nd}+_]+/gu, " ");
const splitJava = value => {
  const parts = value.split(/\s+/);
  let end = parts.length;
  while (end > 0 && parts[end - 1] === "") end -= 1;
  return parts.slice(0, end);
};
const collectGivenNames = (splitStr, nameIndex) => {
  let nombres = splitStr[nameIndex];
  for (let i = nameIndex + 1; i < splitStr.length && !/^\d.*/.test(splitStr[i]); i += 1) {
    nombres += ` ${splitStr[i]}`;
  }
  return nombres.split(" ");
};
const formatFecha = rawFecha => {
  if (!/^\d{8}$/.test(rawFecha)) throw new Error("unparsed date");
  const year = Number(rawFecha.slice(0, 4));
  const month = Number(rawFecha.slice(4, 6));
  const day = Number(rawFecha.slice(6, 8));
  const date = new Date(Date.UTC(year, month - 1, day));
  const valid = date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
  if (!valid) throw new Error("unparsed date");
  return `${rawFecha.slice(0, 4)}-${rawFecha.slice(4, 6)}-${rawFecha.slice(6, 8)}`;
};
/**
 * Read the cédula fields from one PDF417 string. Same token rules as the server parser.
 */
const parseDataCode = displayValue => {
  if (!displayValue || displayValue.length < MIN_BARCODE_LENGTH) return null;
  try {
    return parseTokens(displayValue);
  } catch (error) {
    if (error instanceof RangeError || error.message === "unparsed date") return null;
    throw error;
  }
};
const parseTokens = displayValue => {
  const alphaAndDigits = stripToAlphaDigits(displayValue);
  const splitStr = splitJava(alphaAndDigits);
  const containsPubDSK = alphaAndDigits.includes("PubDSK");
  const baseIndex = containsPubDSK ? 3 : 2;
  let corrimiento = 0;
  if (containsPubDSK && splitStr[2].length > 7) corrimiento -= 1;
  const nameToken = splitStr[baseIndex + corrimiento];
  const capitalMatch = /[A-Z]/.exec(nameToken || "");
  if (!capitalMatch || capitalMatch.index < 10) throw new RangeError("document number");
  const documentNumber = nameToken.substring(capitalMatch.index - 10, capitalMatch.index);
  const nameIndex = baseIndex + 2 + corrimiento;
  const nombreParts = collectGivenNames(splitStr, nameIndex);
  const genderToken = splitStr[nameIndex + nombreParts.length];
  if (!genderToken) throw new RangeError("gender token");
  formatFecha(genderToken.substring(2, 10));
  return {
    documentNumber
  };
};

/***/ })

}]);