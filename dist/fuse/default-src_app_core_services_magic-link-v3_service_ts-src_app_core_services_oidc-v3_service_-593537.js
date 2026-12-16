"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["default-src_app_core_services_magic-link-v3_service_ts-src_app_core_services_oidc-v3_service_-593537"],{

/***/ 59308:
/*!********************************************************!*\
  !*** ./src/app/core/services/magic-link-v3.service.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MagicLinkV3Service: () => (/* binding */ MagicLinkV3Service)
/* harmony export */ });
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! rxjs */ 82201);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 19956);




class MagicLinkV3Service {
  constructor(_http) {
    this._http = _http;
    this._baseUrl = `${environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/v3/auth/magic-link`;
  }
  send(payload) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.firstValueFrom)(this._http.post(`${this._baseUrl}/send`, payload, {
      withCredentials: true
    }));
  }
  inspect(token) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.firstValueFrom)(this._http.post(`${this._baseUrl}/inspect`, {
      token
    }, {
      withCredentials: true
    }));
  }
  verify(token, confirmed = false) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_1__.firstValueFrom)(this._http.post(`${this._baseUrl}/verify`, {
      token,
      confirmed
    }, {
      withCredentials: true
    }));
  }
  static #_ = this.ɵfac = function MagicLinkV3Service_Factory(t) {
    return new (t || MagicLinkV3Service)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: MagicLinkV3Service,
    factory: MagicLinkV3Service.ɵfac,
    providedIn: "root"
  });
}


/***/ }),

/***/ 8120:
/*!*************************************************!*\
  !*** ./src/app/core/services/mfa-v3.service.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MfaV3Service: () => (/* binding */ MfaV3Service)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 19956);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 82201);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34587);





class MfaV3Service {
  constructor(_http) {
    this._http = _http;
    this._baseUrl = `${environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/v3/auth/mfa`;
  }
  extractMfaClaim(token) {
    const fallback = {
      mfaPending: false,
      mfaAction: null,
      mfaPolicy: "off"
    };
    if (!token || typeof token !== "string") return fallback;
    try {
      const parts = token.split(".");
      if (parts.length !== 3) return fallback;
      const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64 + "=".repeat((4 - base64.length % 4) % 4);
      const payload = JSON.parse(atob(padded));
      const action = payload?.mfaAction;
      return {
        mfaPending: Boolean(payload?.mfaPending),
        mfaAction: action === "challenge" || action === "enroll" || action === "optional_enroll" ? action : null,
        mfaPolicy: payload?.mfaPolicy === "required" || payload?.mfaPolicy === "optional" ? payload.mfaPolicy : "off"
      };
    } catch {
      return fallback;
    }
  }
  _headers(token) {
    return new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }
  enrollTotp(token) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._baseUrl}/totp/enroll`, {}, {
      headers: this._headers(token)
    }));
  }
  confirmTotp(token, code) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._baseUrl}/totp/confirm`, {
      code
    }, {
      headers: this._headers(token)
    }));
  }
  verifyTotp(token, code) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._baseUrl}/totp/verify`, {
      code
    }, {
      headers: this._headers(token)
    }));
  }
  getStatus(token) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.get(`${this._baseUrl}/status`, {
      headers: this._headers(token)
    }));
  }
  regenerateRecoveryCodes(token, code) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._baseUrl}/recovery-codes/regenerate`, {
      code
    }, {
      headers: this._headers(token)
    }));
  }
  disableTotp(token, code) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._baseUrl}/totp/disable`, {
      code
    }, {
      headers: this._headers(token)
    }));
  }
  static #_ = this.ɵfac = function MfaV3Service_Factory(t) {
    return new (t || MfaV3Service)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: MfaV3Service,
    factory: MfaV3Service.ɵfac,
    providedIn: "root"
  });
}


/***/ }),

/***/ 19081:
/*!**************************************************!*\
  !*** ./src/app/core/services/oidc-v3.service.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OidcV3Service: () => (/* binding */ OidcV3Service)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 19956);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 82201);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34587);





class OidcV3Service {
  constructor(_http) {
    this._http = _http;
    this._baseUrl = `${environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/v3/oauth2`;
  }
  completeAuthorization(token, oidcRequestId) {
    const headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._baseUrl}/authorize/complete`, {
      oidcRequestId
    }, {
      headers
    }));
  }
  static #_ = this.ɵfac = function OidcV3Service_Factory(t) {
    return new (t || OidcV3Service)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: OidcV3Service,
    factory: OidcV3Service.ɵfac,
    providedIn: "root"
  });
}


/***/ }),

/***/ 28343:
/*!*************************************************************!*\
  !*** ./src/app/modules/auth/mfa-step/mfa-step.component.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthMfaStepComponent: () => (/* binding */ AuthMfaStepComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 10843);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/button */ 21516);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/icon */ 27975);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/progress-spinner */ 20213);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngneat/transloco */ 76106);
/* harmony import */ var qrcode__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! qrcode */ 94104);
/* harmony import */ var app_core_services_mfa_v3_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! app/core/services/mfa-v3.service */ 8120);

















function AuthMfaStepComponent_ng_container_0_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "mat-spinner", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("diameter", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r2.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](t_r1("login.mfa_preparing"));
  }
}
function AuthMfaStepComponent_ng_container_0_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1(ctx_r3.errorKey), " ");
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_4_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "img", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("src", ctx_r9.qrDataUrl, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"]);
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_4_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 23)(1, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 25)(4, "code", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "button", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AuthMfaStepComponent_ng_container_0_ng_container_4_div_9_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r15);
      const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r14.copySecret());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).$implicit;
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("login.mfa_manual_key"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r10.secret);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r10.secretCopied ? t_r1("login.mfa_copied") : t_r1("login.mfa_copy"), " ");
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_4_span_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](t_r1("login.mfa_enroll_confirm"));
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_4_mat_spinner_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "mat-spinner", 6);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("diameter", 22);
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_4_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AuthMfaStepComponent_ng_container_0_ng_container_4_button_17_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r19);
      const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r18.skipOptionalEnrollment());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).$implicit;
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r13.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r13.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("login.mfa_skip_optional"), " ");
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 9)(2, "mat-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "shield");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "h2", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](8, AuthMfaStepComponent_ng_container_0_ng_container_4_div_8_Template, 2, 1, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](9, AuthMfaStepComponent_ng_container_0_ng_container_4_div_9_Template, 8, 3, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "div", 15)(11, "label", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "input", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function AuthMfaStepComponent_ng_container_0_ng_container_4_Template_input_ngModelChange_13_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r22);
      const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r21.codeInput = $event);
    })("keydown.enter", function AuthMfaStepComponent_ng_container_0_ng_container_4_Template_input_keydown_enter_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r22);
      const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r23.submit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AuthMfaStepComponent_ng_container_0_ng_container_4_Template_button_click_14_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r22);
      const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r24.submit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](15, AuthMfaStepComponent_ng_container_0_ng_container_4_span_15_Template, 2, 1, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](16, AuthMfaStepComponent_ng_container_0_ng_container_4_mat_spinner_16_Template, 1, 1, "mat-spinner", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](17, AuthMfaStepComponent_ng_container_0_ng_container_4_button_17_Template, 2, 4, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r4.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("login.mfa_enroll_title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r4.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("login.mfa_enroll_subtitle"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r4.qrDataUrl);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r4.secret);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r4.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("login.mfa_code_label"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx_r4.codeInput);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("background-color", ctx_r4.buttonColor)("color", ctx_r4.buttonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", !ctx_r4.canSubmitCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx_r4.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r4.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r4.mode === "optional_enroll");
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_5_code_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "code", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const rc_r27 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", rc_r27, " ");
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 29)(2, "mat-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "verified_user");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "h2", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "p", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](9, AuthMfaStepComponent_ng_container_0_ng_container_5_code_9_Template, 2, 1, "code", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "div", 33)(11, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AuthMfaStepComponent_ng_container_0_ng_container_5_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r29);
      const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r28.copyRecoveryCodes());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AuthMfaStepComponent_ng_container_0_ng_container_5_Template_button_click_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r29);
      const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r30.downloadRecoveryCodes());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AuthMfaStepComponent_ng_container_0_ng_container_5_Template_button_click_15_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r29);
      const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r31.finishAfterRecoveryCodes());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r5.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("login.mfa_recovery_title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r5.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("login.mfa_recovery_subtitle"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r5.recoveryCodes);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r5.codesCopied ? t_r1("login.mfa_copied") : t_r1("login.mfa_copy_all"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("login.mfa_download_codes"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("background-color", ctx_r5.buttonColor)("color", ctx_r5.buttonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("login.mfa_recovery_continue"), " ");
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_6_span_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](t_r1("login.mfa_verify_cta"));
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_6_mat_spinner_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "mat-spinner", 6);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("diameter", 22);
  }
}
function AuthMfaStepComponent_ng_container_0_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 9)(2, "mat-icon", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "pin");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "h2", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "div", 15)(9, "label", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "input", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function AuthMfaStepComponent_ng_container_0_ng_container_6_Template_input_ngModelChange_11_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r37);
      const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r36.codeInput = $event);
    })("keydown.enter", function AuthMfaStepComponent_ng_container_0_ng_container_6_Template_input_keydown_enter_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r37);
      const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r38.submit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AuthMfaStepComponent_ng_container_0_ng_container_6_Template_button_click_12_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r37);
      const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r39.submit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](13, AuthMfaStepComponent_ng_container_0_ng_container_6_span_13_Template, 2, 1, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](14, AuthMfaStepComponent_ng_container_0_ng_container_6_mat_spinner_14_Template, 1, 1, "mat-spinner", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "button", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AuthMfaStepComponent_ng_container_0_ng_container_6_Template_button_click_15_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r37);
      const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r40.toggleRecoveryInput());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r6.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("login.mfa_challenge_title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r6.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r6.useRecoveryCode ? t_r1("login.mfa_recovery_challenge_subtitle") : t_r1("login.mfa_challenge_subtitle"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r6.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r6.useRecoveryCode ? t_r1("login.mfa_recovery_code_label") : t_r1("login.mfa_code_label"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx_r6.codeInput)("placeholder", ctx_r6.useRecoveryCode ? "XXXX-XXXX" : "000000");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("inputmode", ctx_r6.useRecoveryCode ? "text" : "numeric")("autocomplete", ctx_r6.useRecoveryCode ? "off" : "one-time-code")("maxlength", ctx_r6.useRecoveryCode ? 12 : 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("background-color", ctx_r6.buttonColor)("color", ctx_r6.buttonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", !ctx_r6.canSubmitCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx_r6.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r6.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("color", ctx_r6.buttonColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx_r6.useRecoveryCode ? t_r1("login.mfa_use_authenticator") : t_r1("login.mfa_use_recovery_code"), " ");
  }
}
function AuthMfaStepComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](2, AuthMfaStepComponent_ng_container_0_div_2_Template, 4, 4, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](3, AuthMfaStepComponent_ng_container_0_div_3_Template, 2, 1, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](4, AuthMfaStepComponent_ng_container_0_ng_container_4_Template, 18, 20, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](5, AuthMfaStepComponent_ng_container_0_ng_container_5_Template, 17, 14, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](6, AuthMfaStepComponent_ng_container_0_ng_container_6_Template, 17, 24, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.errorKey && !ctx_r0.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx_r0.loading && ctx_r0.isEnrollMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx_r0.loading && ctx_r0.isRecoveryDisplayMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx_r0.loading && ctx_r0.isChallengeMode);
  }
}
class AuthMfaStepComponent {
  constructor(_mfaService, _transloco, _cdr) {
    this._mfaService = _mfaService;
    this._transloco = _transloco;
    this._cdr = _cdr;
    this.token = "";
    this.mode = "challenge";
    this.buttonColor = "#2563eb";
    this.buttonTextColor = "#ffffff";
    this.titleColor = "#0f172a";
    this.textColor = "#64748b";
    this.completed = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
    this.loading = false;
    this.submitting = false;
    this.errorKey = null;
    // Enroll state
    this.qrDataUrl = "";
    this.secret = "";
    this.issuer = "";
    this.secretCopied = false;
    // Recovery codes shown once after enrollment confirmation
    this.recoveryCodes = [];
    this.upgradedToken = "";
    this.codesCopied = false;
    // Challenge / Confirm input
    this.codeInput = "";
    this.useRecoveryCode = false;
  }
  ngOnInit() {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.mode === "enroll" || _this.mode === "optional_enroll") {
        yield _this._startEnrollment();
      }
    })();
  }
  get isEnrollMode() {
    return (this.mode === "enroll" || this.mode === "optional_enroll") && this.recoveryCodes.length === 0;
  }
  get isRecoveryDisplayMode() {
    return this.recoveryCodes.length > 0;
  }
  get isChallengeMode() {
    return this.mode === "challenge";
  }
  get canSubmitCode() {
    if (this.submitting || this.loading) return false;
    const clean = this.codeInput.trim();
    if (this.isChallengeMode && this.useRecoveryCode) {
      return clean.replace(/[^A-Za-z0-9]/g, "").length === 8;
    }
    return /^\d{6}$/.test(clean.replace(/[\s-]+/g, ""));
  }
  _startEnrollment() {
    var _this2 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this2.loading = true;
      _this2.errorKey = null;
      _this2._cdr.markForCheck();
      try {
        const res = yield _this2._mfaService.enrollTotp(_this2.token);
        _this2.secret = res.data.secret;
        _this2.issuer = res.data.issuer;
        if (typeof qrcode__WEBPACK_IMPORTED_MODULE_1__.toDataURL === "function") {
          _this2.qrDataUrl = yield qrcode__WEBPACK_IMPORTED_MODULE_1__.toDataURL(res.data.otpauthUri, {
            width: 200,
            margin: 1,
            color: {
              dark: "#0f172a",
              light: "#ffffff"
            }
          });
        } else if (typeof document !== "undefined" && typeof qrcode__WEBPACK_IMPORTED_MODULE_1__.toCanvas === "function") {
          const canvas = document.createElement("canvas");
          yield qrcode__WEBPACK_IMPORTED_MODULE_1__.toCanvas(canvas, res.data.otpauthUri, {
            width: 200,
            margin: 1
          });
          _this2.qrDataUrl = canvas.toDataURL("image/png");
        }
      } catch (err) {
        _this2.errorKey = _this2._resolveErrorKey(err);
      } finally {
        _this2.loading = false;
        _this2._cdr.markForCheck();
      }
    })();
  }
  submit() {
    var _this3 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.canSubmitCode) return;
      _this3.submitting = true;
      _this3.errorKey = null;
      _this3._cdr.markForCheck();
      try {
        if (_this3.isEnrollMode) {
          const res = yield _this3._mfaService.confirmTotp(_this3.token, _this3.codeInput.trim());
          _this3.upgradedToken = res.data.token;
          _this3.recoveryCodes = res.data.recoveryCodes || [];
          _this3.codeInput = "";
          if (!_this3.recoveryCodes.length) {
            _this3.completed.emit(_this3.upgradedToken);
          }
        } else {
          const res = yield _this3._mfaService.verifyTotp(_this3.token, _this3.codeInput.trim());
          _this3.completed.emit(res.data.token);
        }
      } catch (err) {
        _this3.errorKey = _this3._resolveErrorKey(err);
      } finally {
        _this3.submitting = false;
        _this3._cdr.markForCheck();
      }
    })();
  }
  toggleRecoveryInput() {
    this.useRecoveryCode = !this.useRecoveryCode;
    this.codeInput = "";
    this.errorKey = null;
    this._cdr.markForCheck();
  }
  skipOptionalEnrollment() {
    if (this.mode !== "optional_enroll") return;
    this.completed.emit(this.token);
  }
  finishAfterRecoveryCodes() {
    this.completed.emit(this.upgradedToken || this.token);
  }
  copySecret() {
    var _this4 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.secret || typeof navigator === "undefined" || !navigator.clipboard) return;
      yield navigator.clipboard.writeText(_this4.secret);
      _this4.secretCopied = true;
      _this4._cdr.markForCheck();
      setTimeout(() => {
        _this4.secretCopied = false;
        _this4._cdr.markForCheck();
      }, 2000);
    })();
  }
  copyRecoveryCodes() {
    var _this5 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.recoveryCodes.length || typeof navigator === "undefined" || !navigator.clipboard) return;
      yield navigator.clipboard.writeText(_this5.recoveryCodes.join("\n"));
      _this5.codesCopied = true;
      _this5._cdr.markForCheck();
      setTimeout(() => {
        _this5.codesCopied = false;
        _this5._cdr.markForCheck();
      }, 2000);
    })();
  }
  downloadRecoveryCodes() {
    if (!this.recoveryCodes.length || typeof document === "undefined") return;
    const content = [`${this.issuer || "Verifik"} — MFA Recovery Codes`, "Each code can only be used once. Store them in a safe place.", "", ...this.recoveryCodes, ""].join("\n");
    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "verifik-mfa-recovery-codes.txt";
    a.click();
    URL.revokeObjectURL(url);
  }
  _resolveErrorKey(err) {
    const raw = err?.error?.message || err?.error?.code || err?.message || "";
    const clean = typeof raw === "string" ? raw.replace(/^\d{3}:/, "").trim() : "";
    if (clean) {
      const candidate = `login.${clean}`;
      if (this._transloco.translate(candidate) !== candidate) {
        return candidate;
      }
    }
    return "login.invalid_totp_code";
  }
  static #_ = this.ɵfac = function AuthMfaStepComponent_Factory(t) {
    return new (t || AuthMfaStepComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](app_core_services_mfa_v3_service__WEBPACK_IMPORTED_MODULE_2__.MfaV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_4__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: AuthMfaStepComponent,
    selectors: [["auth-mfa-step"]],
    inputs: {
      token: "token",
      mode: "mode",
      buttonColor: "buttonColor",
      buttonTextColor: "buttonTextColor",
      titleColor: "titleColor",
      textColor: "textColor"
    },
    outputs: {
      completed: "completed"
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "auth-mfa-step", "flex", "flex-col", "items-center", "w-full", "text-center"], ["class", "flex flex-col items-center gap-3 py-8", 4, "ngIf"], ["class", "w-full mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-left text-sm text-rose-700", 4, "ngIf"], [4, "ngIf"], [1, "flex", "flex-col", "items-center", "gap-3", "py-8"], [3, "diameter"], [1, "text-sm"], [1, "w-full", "mb-4", "rounded-xl", "border", "border-rose-200", "bg-rose-50", "px-4", "py-3", "text-left", "text-sm", "text-rose-700"], [1, "mb-4", "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-2xl", "bg-indigo-50", "text-indigo-600"], [1, "!h-7", "!w-7", "!text-[28px]"], [1, "text-2xl", "font-semibold", "tracking-tight", "mb-1.5"], [1, "text-sm", "leading-relaxed", "mb-5"], ["class", "mb-4 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm", 4, "ngIf"], ["class", "w-full mb-5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-left", 4, "ngIf"], [1, "w-full", "mb-4", "text-left"], ["for", "mfaEnrollCode", 1, "block", "text-xs", "font-semibold", "uppercase", "tracking-wide", "mb-1.5"], ["id", "mfaEnrollCode", "type", "text", "inputmode", "numeric", "autocomplete", "one-time-code", "maxlength", "6", "placeholder", "000000", 1, "auth-mfa-input", "w-full", "h-12", "rounded-xl", "border", "border-slate-300", "bg-white", "px-4", "text-center", "font-mono", "text-xl", "tracking-[0.35em]", "text-slate-900", "focus:outline-none", 3, "ngModel", "ngModelChange", "keydown.enter"], ["type", "button", "mat-flat-button", "", 1, "w-full", "h-12", "min-h-12", "rounded-xl", "font-semibold", "text-base", 3, "disabled", "click"], [3, "diameter", 4, "ngIf"], ["type", "button", "class", "w-full mt-3 py-2.5 text-sm font-semibold hover:underline", 3, "disabled", "color", "click", 4, "ngIf"], [1, "mb-4", "rounded-2xl", "border", "border-slate-200", "bg-white", "p-3", "shadow-sm"], ["alt", "Authenticator QR Code", 1, "h-44", "w-44", "object-contain", 3, "src"], [1, "w-full", "mb-5", "rounded-xl", "border", "border-slate-200", "bg-slate-50", "px-3", "py-2.5", "text-left"], [1, "text-[11px]", "font-semibold", "uppercase", "tracking-wide", "text-slate-500", "mb-1"], [1, "flex", "items-center", "justify-between", "gap-2"], [1, "text-xs", "font-mono", "font-semibold", "text-slate-800", "break-all"], ["type", "button", 1, "shrink-0", "rounded-lg", "border", "border-slate-200", "bg-white", "px-2.5", "py-1", "text-xs", "font-semibold", "text-slate-700", "hover:bg-slate-100", 3, "click"], ["type", "button", 1, "w-full", "mt-3", "py-2.5", "text-sm", "font-semibold", "hover:underline", 3, "disabled", "click"], [1, "mb-4", "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-2xl", "bg-emerald-50", "text-emerald-600"], [1, "text-sm", "leading-relaxed", "mb-4"], [1, "w-full", "grid", "grid-cols-2", "gap-2", "rounded-2xl", "border", "border-slate-200", "bg-slate-50", "p-4", "mb-4"], ["class", "rounded-lg bg-white border border-slate-200/80 py-1.5 px-2 font-mono text-xs font-semibold text-slate-800 tracking-wider", 4, "ngFor", "ngForOf"], [1, "w-full", "grid", "grid-cols-2", "gap-2.5", "mb-5"], ["type", "button", 1, "h-10", "rounded-xl", "border", "border-slate-300", "bg-white", "text-xs", "font-semibold", "text-slate-700", "hover:bg-slate-50", 3, "click"], ["type", "button", "mat-flat-button", "", 1, "w-full", "h-12", "min-h-12", "rounded-xl", "font-semibold", "text-base", 3, "click"], [1, "rounded-lg", "bg-white", "border", "border-slate-200/80", "py-1.5", "px-2", "font-mono", "text-xs", "font-semibold", "text-slate-800", "tracking-wider"], ["for", "mfaChallengeCode", 1, "block", "text-xs", "font-semibold", "uppercase", "tracking-wide", "mb-1.5"], ["id", "mfaChallengeCode", "type", "text", 1, "auth-mfa-input", "w-full", "h-12", "rounded-xl", "border", "border-slate-300", "bg-white", "px-4", "text-center", "font-mono", "text-xl", "tracking-[0.25em]", "text-slate-900", "uppercase", "focus:outline-none", 3, "ngModel", "placeholder", "ngModelChange", "keydown.enter"], ["type", "button", 1, "w-full", "mt-3", "py-2", "text-xs", "font-semibold", "hover:underline", 3, "click"]],
    template: function AuthMfaStepComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, AuthMfaStepComponent_ng_container_0_Template, 7, 5, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_6__.NgModel, _angular_material_button__WEBPACK_IMPORTED_MODULE_7__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_7__.MatButton, _angular_material_icon__WEBPACK_IMPORTED_MODULE_8__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_8__.MatIcon, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_9__.MatProgressSpinnerModule, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_9__.MatProgressSpinner, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_4__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_4__.TranslocoDirective],
    styles: [".auth-mfa-step .auth-mfa-input:focus {\n  border-color: var(--style-cta, #2563eb);\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.14);\n}"],
    encapsulation: 2
  });
}


/***/ })

}]);