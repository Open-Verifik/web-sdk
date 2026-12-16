"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_account_security_security_routes_ts"],{

/***/ 68759:
/*!**********************************************************!*\
  !*** ./src/app/core/services/auth-session-v3.service.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthSessionV3Service: () => (/* binding */ AuthSessionV3Service)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 19956);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 82201);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34587);





class AuthSessionV3Service {
  constructor(_http) {
    this._http = _http;
    this._baseUrl = `${environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/v3/auth/sessions`;
  }
  _headers(token, stepUpProof) {
    const headers = {
      Authorization: `Bearer ${token}`
    };
    const trimmedProof = (stepUpProof || "").trim();
    if (trimmedProof) {
      headers["x-step-up-proof"] = trimmedProof;
    }
    return new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders(headers);
  }
  listSessions(token, params = {}) {
    let httpParams = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpParams();
    if (params.status) httpParams = httpParams.set("status", params.status);
    if (params.page) httpParams = httpParams.set("page", String(params.page));
    if (params.limit) httpParams = httpParams.set("limit", String(params.limit));
    if (params.authUser) httpParams = httpParams.set("authUser", params.authUser);
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.get(this._baseUrl, {
      headers: this._headers(token),
      params: httpParams
    }));
  }
  revokeSession(token, sessionId, reason = "user_revoked") {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._baseUrl}/${encodeURIComponent(sessionId)}/revoke`, {
      reason
    }, {
      headers: this._headers(token)
    }));
  }
  revokeAllSessions(token, payload, stepUpProof) {
    const resolvedProof = (stepUpProof || payload?.stepUpProof || "").trim();
    const body = {
      ...payload,
      ...(resolvedProof ? {
        stepUpProof: resolvedProof
      } : {})
    };
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._baseUrl}/revoke-all`, body, {
      headers: this._headers(token, resolvedProof)
    }));
  }
  static #_ = this.ɵfac = function AuthSessionV3Service_Factory(t) {
    return new (t || AuthSessionV3Service)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: AuthSessionV3Service,
    factory: AuthSessionV3Service.ɵfac,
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

/***/ 55636:
/*!*************************************************************!*\
  !*** ./src/app/modules/account/security/aaguid-registry.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   isValidUnpaddedBase64Url: () => (/* binding */ isValidUnpaddedBase64Url),
/* harmony export */   normalizeAaguid: () => (/* binding */ normalizeAaguid),
/* harmony export */   resolvePasskeyProvider: () => (/* binding */ resolvePasskeyProvider)
/* harmony export */ });
const ZERO_AAGUID = "00000000-0000-0000-0000-000000000000";
/**
 * Curated FIDO Alliance MDS / community AAGUID registry for common consumer passkey providers.
 * References: https://github.com/passkeydeveloper/passkey-authenticator-aaguids
 */
const AAGUID_MAP = {
  "fbfc3007-154e-4ecc-8c0b-6e020557d7bd": {
    name: "iCloud Keychain",
    icon: "apple"
  },
  "dd4ec289-e01d-41c9-bb89-70fa845d4bf2": {
    name: "iCloud Keychain (Managed)",
    icon: "apple"
  },
  "adce0002-35bc-c60a-648b-0b25f1f05503": {
    name: "Chrome on macOS",
    icon: "google"
  },
  "ea9b8d66-4d01-1d21-3ce4-b6b48cb575d4": {
    name: "Google Password Manager",
    icon: "google"
  },
  "b5397666-4885-aa6b-cebf-e52262a439a2": {
    name: "Google Password Manager",
    icon: "google"
  },
  "08987058-cadc-4b81-b6e1-30de50dcbe96": {
    name: "Windows Hello",
    icon: "microsoft"
  },
  "9ddd1817-af5a-4672-a2b9-3e3dd95000a9": {
    name: "Windows Hello",
    icon: "microsoft"
  },
  "6028b017-b1d4-4c02-b4b3-afcdafc96bb2": {
    name: "Windows Hello (Hardware)",
    icon: "microsoft"
  },
  "bada5566-a7aa-401f-bd96-45619a55120d": {
    name: "1Password",
    icon: "1password"
  },
  "d548826e-79b4-db40-a3d8-11116f7e8349": {
    name: "Bitwarden",
    icon: "bitwarden"
  },
  "531126d6-e717-415c-9320-3d9aa6981239": {
    name: "Dashlane",
    icon: "dashlane"
  },
  "0ea242b4-43c4-4a1b-8b17-dd6d0b6baec6": {
    name: "Keeper",
    icon: "keeper"
  },
  "d5d6b7c8-03f3-4a93-b7c1-76468d68b7a8": {
    name: "Proton Pass",
    icon: "proton"
  },
  "53414d53-554e-4700-0000-000000000000": {
    name: "Samsung Pass",
    icon: "samsung"
  },
  "2fc0579f-8113-47ea-b116-bb5a8db9202a": {
    name: "YubiKey 5 Series",
    icon: "yubikey"
  },
  "cb69481e-8ff7-4039-93ec-0a2729a154a8": {
    name: "YubiKey 5 Series (FIPS)",
    icon: "yubikey"
  },
  "73bb0cd4-e502-49b8-9c6f-b59445bf720b": {
    name: "YubiKey 5 NFC",
    icon: "yubikey"
  },
  "ee882879-721c-4913-9775-3dfcce97072a": {
    name: "YubiKey Bio",
    icon: "yubikey"
  },
  "fa2b99dc-9e39-4257-8f92-4a30d23c4118": {
    name: "YubiKey 5Ci",
    icon: "yubikey"
  }
};
const COMPACT_UUID_RE = /^[0-9a-f]{32}$/;
const HYPHENATED_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const UNPADDED_BASE64URL_RE = /^[A-Za-z0-9_-]+$/;
function normalizeAaguid(raw) {
  if (!raw || typeof raw !== "string") return ZERO_AAGUID;
  const cleaned = raw.trim().toLowerCase();
  if (HYPHENATED_UUID_RE.test(cleaned)) return cleaned;
  if (COMPACT_UUID_RE.test(cleaned)) {
    return `${cleaned.slice(0, 8)}-${cleaned.slice(8, 12)}-${cleaned.slice(12, 16)}-${cleaned.slice(16, 20)}-${cleaned.slice(20)}`;
  }
  return ZERO_AAGUID;
}
function resolvePasskeyProvider(aaguid) {
  const normalized = normalizeAaguid(aaguid);
  if (normalized === ZERO_AAGUID) {
    return {
      name: "Platform Authenticator",
      icon: "generic",
      aaguid: ZERO_AAGUID
    };
  }
  const entry = AAGUID_MAP[normalized];
  if (entry) {
    return {
      ...entry,
      aaguid: normalized
    };
  }
  return {
    name: "Passkey Provider",
    icon: "generic",
    aaguid: normalized
  };
}
function isValidUnpaddedBase64Url(value) {
  return typeof value === "string" && value.length > 0 && UNPADDED_BASE64URL_RE.test(value);
}

/***/ }),

/***/ 92287:
/*!***********************************************************************!*\
  !*** ./src/app/modules/account/security/security-portal.component.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SecurityPortalComponent: () => (/* binding */ SecurityPortalComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/forms */ 10843);
/* harmony import */ var qrcode__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! qrcode */ 94104);
/* harmony import */ var _aaguid_registry__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./aaguid-registry */ 55636);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 54711);
/* harmony import */ var app_core_services_auth_session_v3_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! app/core/services/auth-session-v3.service */ 68759);
/* harmony import */ var app_core_services_passkey_v3_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! app/core/services/passkey-v3.service */ 8346);
/* harmony import */ var app_core_services_mfa_v3_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! app/core/services/mfa-v3.service */ 8120);
/* harmony import */ var app_core_services_biometric_security_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! app/core/services/biometric-security.service */ 84069);
/* harmony import */ var app_core_services_step_up_v3_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! app/core/services/step-up-v3.service */ 78594);














const _c0 = ["confirmDialog"];
function SecurityPortalComponent_p_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "p", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r0.accountLabel);
  }
}
function SecurityPortalComponent_div_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 23)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_div_12_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r8);
      const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r7.bannerMessage = "");
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, " Dismiss ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("data-tone", ctx_r1.bannerTone);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r1.bannerMessage);
  }
}
function SecurityPortalComponent_section_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "section", 25)(1, "h2", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, "Sign in required");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, " Open this security portal from an active authenticated session or include a valid session token to manage your sessions, passkeys, and authenticator app. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
}
function SecurityPortalComponent_ng_container_14_span_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r9.mfaStatus.mfaEnabled ? "On" : "Off");
  }
}
function SecurityPortalComponent_ng_container_14_div_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r10.sessionsError, " ");
  }
}
function SecurityPortalComponent_ng_container_14_div_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "Loading active sessions...");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_div_30_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " No active sessions found. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_div_31_tr_17_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Current session ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_div_31_tr_17_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "button", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_div_31_tr_17_button_17_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r32);
      const session_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
      const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r30.promptRevokeSession(session_r26));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Revoke ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const session_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx_r28.sessionsBusyId === session_r26._id);
  }
}
function SecurityPortalComponent_ng_container_14_div_31_tr_17_span_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This device ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_div_31_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "tr")(1, "td", 58)(2, "div", 59)(3, "span", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](5, SecurityPortalComponent_ng_container_14_div_31_tr_17_span_5_Template, 2, 0, "span", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "td", 62)(7, "span", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "td", 64)(10, "span", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "td", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "td", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "td", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](17, SecurityPortalComponent_ng_container_14_div_31_tr_17_button_17_Template, 2, 1, "button", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](18, SecurityPortalComponent_ng_container_14_div_31_tr_17_span_18_Template, 2, 0, "span", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const session_r26 = ctx.$implicit;
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r25.formatSessionDevice(session_r26));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r25.isCurrentSession(session_r26));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](session_r26.ipAddress || "Unknown");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r25.formatAmr(session_r26));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r25.formatDate(session_r26.lastActivityAt || session_r26.createdAt), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r25.formatDate(session_r26.expiresAt), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r25.isCurrentSession(session_r26));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r25.isCurrentSession(session_r26));
  }
}
function SecurityPortalComponent_ng_container_14_div_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 54)(1, "table", 55)(2, "thead")(3, "tr")(4, "th", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5, "Device & Browser");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "th", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, "IP Address");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "th", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9, "Verification");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "th", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11, "Last Active");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "th", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13, "Expires");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "th", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](15, "Action");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](17, SecurityPortalComponent_ng_container_14_div_31_tr_17_Template, 19, 8, "tr", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r13.sessions);
  }
}
function SecurityPortalComponent_ng_container_14_div_40_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r14.passkeysError, " ");
  }
}
function SecurityPortalComponent_ng_container_14_div_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 74)(1, "label", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, "New passkey nickname (optional)");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "input", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngModelChange", function SecurityPortalComponent_ng_container_14_div_41_Template_input_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r35);
      const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r34.newPasskeyName = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "button", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_div_41_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r35);
      const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r36.addPasskey());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngModel", ctx_r15.newPasskeyName);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx_r15.addingPasskey);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r15.addingPasskey ? "Adding Passkey..." : "Add Passkey", " ");
  }
}
function SecurityPortalComponent_ng_container_14_div_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r16.passkeySupportNote, " ");
  }
}
function SecurityPortalComponent_ng_container_14_div_43_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "Loading registered passkeys...");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_div_44_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " No passkeys registered on this account yet. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_div_45_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " This is your only remaining authenticator. Add another passkey or enable an authenticator app before deleting it. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_ul_46_li_1__svg_svg_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "svg", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "circle", 93)(2, "path", 94)(3, "path", 95)(4, "path", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_ul_46_li_1__svg_svg_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "svg", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "rect", 97)(2, "circle", 98)(3, "path", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_ul_46_li_1_div_6_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "Synced");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_ul_46_li_1_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 100)(1, "span", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](5, SecurityPortalComponent_ng_container_14_ul_46_li_1_div_6_span_5_Template, 2, 0, "span", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const passkey_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r41.getPasskeyDisplayName(passkey_r38));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r41.getPasskeyProvider(passkey_r38).name);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", passkey_r38.backedUp);
  }
}
function SecurityPortalComponent_ng_container_14_ul_46_li_1_form_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "form", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngSubmit", function SecurityPortalComponent_ng_container_14_ul_46_li_1_form_7_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r48);
      const passkey_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
      const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r46.saveRenamePasskey(passkey_r38));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "label", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, " Passkey nickname ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "input", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngModelChange", function SecurityPortalComponent_ng_container_14_ul_46_li_1_form_7_Template_input_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r48);
      const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r49.renameDraft = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "button", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ul_46_li_1_form_7_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r48);
      const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r50.cancelRenamePasskey());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Cancel ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const passkey_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("for", "rename-" + passkey_r38._id);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("id", "rename-" + passkey_r38._id)("ngModel", ctx_r42.renameDraft);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx_r42.renameDraft.trim() || ctx_r42.savingRenameId === passkey_r38._id);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r42.savingRenameId === passkey_r38._id ? "Saving..." : "Save", " ");
  }
}
function SecurityPortalComponent_ng_container_14_ul_46_li_1_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r54 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 106)(1, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ul_46_li_1_div_15_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r54);
      const passkey_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
      const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r52.startRenamePasskey(passkey_r38));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, " Rename ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "button", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ul_46_li_1_div_15_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r54);
      const passkey_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
      const ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r55.promptDeletePasskey(passkey_r38));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, " Delete ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const passkey_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx_r43.deletingPasskeyId === passkey_r38._id || ctx_r43.isLastEnrolledAuthenticator);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-describedby", ctx_r43.isLastEnrolledAuthenticator ? "sp-last-factor-note" : null)("title", ctx_r43.isLastEnrolledAuthenticator ? "Add another passkey or enable an authenticator app before deleting your last passkey." : null);
  }
}
function SecurityPortalComponent_ng_container_14_ul_46_li_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "li", 82)(1, "div", 83)(2, "div", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](3, SecurityPortalComponent_ng_container_14_ul_46_li_1__svg_svg_3_Template, 5, 0, "svg", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, SecurityPortalComponent_ng_container_14_ul_46_li_1__svg_svg_4_Template, 4, 0, "svg", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "div", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](6, SecurityPortalComponent_ng_container_14_ul_46_li_1_div_6_Template, 6, 3, "div", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](7, SecurityPortalComponent_ng_container_14_ul_46_li_1_form_7_Template, 8, 5, "form", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 89)(9, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "span", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](12, "\u00B7");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](15, SecurityPortalComponent_ng_container_14_ul_46_li_1_div_15_Template, 5, 3, "div", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const passkey_r38 = ctx.$implicit;
    const ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-label", ctx_r37.getPasskeyProvider(passkey_r38).name);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r37.getPasskeyProvider(passkey_r38).icon !== "yubikey");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r37.getPasskeyProvider(passkey_r38).icon === "yubikey");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r37.renamingPasskeyId !== passkey_r38._id);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r37.renamingPasskeyId === passkey_r38._id);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("Registered: ", ctx_r37.formatDate(passkey_r38.registeredAt || passkey_r38.createdAt), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"]("Last used: ", ctx_r37.formatDate(passkey_r38.lastUsedAt), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r37.renamingPasskeyId !== passkey_r38._id);
  }
}
function SecurityPortalComponent_ng_container_14_ul_46_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ul", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, SecurityPortalComponent_ng_container_14_ul_46_li_1_Template, 16, 8, "li", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r20.passkeys);
  }
}
function SecurityPortalComponent_ng_container_14_div_55_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "span", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("sp-badge-warn", ctx_r58.mfaStatus.recoveryCodesRemaining <= 2)("sp-badge-neutral", ctx_r58.mfaStatus.recoveryCodesRemaining > 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r58.mfaStatus.recoveryCodesRemaining, " recovery code(s) remaining ");
  }
}
function SecurityPortalComponent_ng_container_14_div_55_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 108)(1, "span", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](3, SecurityPortalComponent_ng_container_14_div_55_span_3_Template, 2, 5, "span", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("sp-badge-success", ctx_r21.mfaStatus.mfaEnabled)("sp-badge-neutral", !ctx_r21.mfaStatus.mfaEnabled);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r21.mfaStatus.mfaEnabled ? "Enabled" : "Not enabled", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r21.mfaStatus.mfaEnabled);
  }
}
function SecurityPortalComponent_ng_container_14_div_56_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r22.mfaError, " ");
  }
}
function SecurityPortalComponent_ng_container_14_div_57_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "Loading authenticator configuration...");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_ng_container_58_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Two-factor authenticator setup is not enabled for this application's sign-in policy. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_ng_container_58_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r65 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 115)(1, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, " Protect your account by pairing an authenticator app. You will also receive single-use recovery codes. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "button", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ng_container_58_div_2_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r65);
      const ctx_r64 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r64.startTotpEnrollment());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx_r60.submittingEnroll);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r60.submittingEnroll ? "Preparing Setup..." : "Set Up Authenticator App", " ");
  }
}
function SecurityPortalComponent_ng_container_14_ng_container_58_div_3_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 129);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "img", 130);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r66 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("src", ctx_r66.enrollQrDataUrl, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeUrl"]);
  }
}
function SecurityPortalComponent_ng_container_14_ng_container_58_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r68 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 116)(1, "div", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](2, SecurityPortalComponent_ng_container_14_ng_container_58_div_3_div_2_Template, 2, 1, "div", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 119)(4, "h3", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5, "1. Scan QR code or enter setup key");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Scan the QR code with your authenticator app, or copy the setup key below manually. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 121)(9, "code", 122);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ng_container_58_div_3_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r68);
      const ctx_r67 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r67.copyManualSecret());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "form", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngSubmit", function SecurityPortalComponent_ng_container_14_ng_container_58_div_3_Template_form_ngSubmit_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r68);
      const ctx_r69 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r69.confirmTotpEnrollment());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "label", 124);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](15, " 2. Enter the 6-digit code from your app ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "div", 125)(17, "input", 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngModelChange", function SecurityPortalComponent_ng_container_14_ng_container_58_div_3_Template_input_ngModelChange_17_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r68);
      const ctx_r70 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r70.enrollConfirmCode = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](18, "button", 127);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](20, "button", 128);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ng_container_58_div_3_Template_button_click_20_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r68);
      const ctx_r71 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r71.cancelTotpEnrollment());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](21, " Cancel ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()()()();
  }
  if (rf & 2) {
    const ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r61.enrollQrDataUrl);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r61.enrollSecret);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r61.secretCopied ? "Copied" : "Copy key", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngModel", ctx_r61.enrollConfirmCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx_r61.canSubmitEnrollCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r61.submittingEnroll ? "Verifying..." : "Verify & Enable", " ");
  }
}
function SecurityPortalComponent_ng_container_14_ng_container_58_div_4_li_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "li", 137);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const code_r73 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", code_r73, " ");
  }
}
function SecurityPortalComponent_ng_container_14_ng_container_58_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r75 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 131)(1, "div", 132)(2, "div")(3, "h3", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Save your recovery codes");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, " These single-use codes are shown only once. Store them in a password manager or safe location. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "div", 133)(8, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ng_container_58_div_4_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r75);
      const ctx_r74 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r74.copyRecoveryCodes());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "button", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ng_container_58_div_4_Template_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r75);
      const ctx_r76 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r76.downloadRecoveryCodes());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11, " Download .txt ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "button", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ng_container_58_div_4_Template_button_click_12_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r75);
      const ctx_r77 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r77.dismissRevealedRecoveryCodes());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13, " Done ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "ul", 135);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](15, SecurityPortalComponent_ng_container_14_ng_container_58_div_4_li_15_Template, 2, 1, "li", 136);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r62 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r62.codesCopied ? "Copied" : "Copy all", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r62.revealedRecoveryCodes);
  }
}
function SecurityPortalComponent_ng_container_14_ng_container_58_div_5_p_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "p", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Authenticator MFA is required by your organization's sign-in policy and cannot be disabled. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SecurityPortalComponent_ng_container_14_ng_container_58_div_5_form_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r81 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "form", 143);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngSubmit", function SecurityPortalComponent_ng_container_14_ng_container_58_div_5_form_18_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r81);
      const ctx_r80 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r80.submitRegenerateRecoveryCodes());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "label", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, " Enter a current 6-digit authenticator code to generate 10 new recovery codes (invalidates old unused codes) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 125)(4, "input", 145);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngModelChange", function SecurityPortalComponent_ng_container_14_ng_container_58_div_5_form_18_Template_input_ngModelChange_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r81);
      const ctx_r82 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r82.regenerateCode = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "button", 127);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r79 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngModel", ctx_r79.regenerateCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx_r79.canSubmitRegenerateCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r79.submittingRegenerate ? "Generating..." : "Confirm & Regenerate", " ");
  }
}
function SecurityPortalComponent_ng_container_14_ng_container_58_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r84 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 138)(1, "dl", 139)(2, "div", 140)(3, "dt");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Enrolled");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "dd");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "div", 140)(8, "dt");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9, "Last verified");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "dd");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "div", 141)(13, "button", 128);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ng_container_58_div_5_Template_button_click_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r84);
      const ctx_r83 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r83.toggleRegenerateForm());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](15, "button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_ng_container_58_div_5_Template_button_click_15_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r84);
      const ctx_r85 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r85.promptDisableTotp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](16, " Disable Authenticator ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](17, SecurityPortalComponent_ng_container_14_ng_container_58_div_5_p_17_Template, 2, 0, "p", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](18, SecurityPortalComponent_ng_container_14_ng_container_58_div_5_form_18_Template, 7, 3, "form", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r63 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r63.formatDate(ctx_r63.mfaStatus.enrolledAt));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r63.formatDate(ctx_r63.mfaStatus.lastUsedAt));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r63.showRegenerateForm ? "Cancel Regeneration" : "Regenerate Recovery Codes", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx_r63.mfaStatus.mfaPolicy === "required");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r63.mfaStatus.mfaPolicy === "required");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r63.showRegenerateForm);
  }
}
function SecurityPortalComponent_ng_container_14_ng_container_58_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, SecurityPortalComponent_ng_container_14_ng_container_58_div_1_Template, 2, 0, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](2, SecurityPortalComponent_ng_container_14_ng_container_58_div_2_Template, 5, 2, "div", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](3, SecurityPortalComponent_ng_container_14_ng_container_58_div_3_Template, 22, 6, "div", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, SecurityPortalComponent_ng_container_14_ng_container_58_div_4_Template, 16, 2, "div", 113);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](5, SecurityPortalComponent_ng_container_14_ng_container_58_div_5_Template, 19, 6, "div", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r24.mfaStatus.mfaPolicy === "off" && !ctx_r24.mfaStatus.mfaEnabled);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r24.mfaStatus.mfaEnabled && ctx_r24.mfaStatus.mfaPolicy !== "off" && !ctx_r24.enrollPending);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r24.enrollPending);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r24.revealedRecoveryCodes.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r24.mfaStatus.mfaEnabled);
  }
}
function SecurityPortalComponent_ng_container_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r87 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "nav", 28)(2, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("keydown", function SecurityPortalComponent_ng_container_14_Template_div_keydown_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r87);
      const ctx_r86 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r86.onTabKeydown($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "button", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r87);
      const ctx_r88 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r88.selectTab("sessions"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5, "Active Sessions");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "span", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r87);
      const ctx_r89 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r89.selectTab("passkeys"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10, "Passkeys");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "span", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_Template_button_click_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r87);
      const ctx_r90 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r90.selectTab("mfa"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](15, "Authenticator");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](16, SecurityPortalComponent_ng_container_14_span_16_Template, 2, 1, "span", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](17, "section", 35)(18, "div", 36)(19, "div", 37)(20, "div")(21, "h2", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](22, "Active Sessions");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](23, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](24, " Devices and browsers currently signed in to your account. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](25, "div", 39)(26, "button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_ng_container_14_Template_button_click_26_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r87);
      const ctx_r91 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r91.promptRevokeAllOtherSessions());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](27, " Revoke All Other Sessions ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](28, SecurityPortalComponent_ng_container_14_div_28_Template, 2, 1, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](29, SecurityPortalComponent_ng_container_14_div_29_Template, 2, 0, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](30, SecurityPortalComponent_ng_container_14_div_30_Template, 2, 0, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](31, SecurityPortalComponent_ng_container_14_div_31_Template, 18, 1, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](32, "section", 44)(33, "div", 36)(34, "div", 37)(35, "div")(36, "h2", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](37, "Passkeys");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](38, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](39, " Sign in faster and more securely with biometric or hardware passkeys. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](40, SecurityPortalComponent_ng_container_14_div_40_Template, 2, 1, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](41, SecurityPortalComponent_ng_container_14_div_41_Template, 6, 3, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](42, SecurityPortalComponent_ng_container_14_div_42_Template, 2, 1, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](43, SecurityPortalComponent_ng_container_14_div_43_Template, 2, 0, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](44, SecurityPortalComponent_ng_container_14_div_44_Template, 2, 0, "div", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](45, SecurityPortalComponent_ng_container_14_div_45_Template, 2, 0, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](46, SecurityPortalComponent_ng_container_14_ul_46_Template, 2, 1, "ul", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](47, "section", 49)(48, "div", 36)(49, "div", 37)(50, "div")(51, "h2", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](52, "Authenticator App (TOTP)");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](53, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](54, " Use an authenticator app such as Google Authenticator, 1Password, or Authy for 6-digit codes. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](55, SecurityPortalComponent_ng_container_14_div_55_Template, 4, 6, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](56, SecurityPortalComponent_ng_container_14_div_56_Template, 2, 1, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](57, SecurityPortalComponent_ng_container_14_div_57_Template, 2, 0, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](58, SecurityPortalComponent_ng_container_14_ng_container_58_Template, 6, 5, "ng-container", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("tabindex", ctx_r3.activeTab === "sessions" ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-selected", ctx_r3.activeTab === "sessions");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r3.activeSessionsCount);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("tabindex", ctx_r3.activeTab === "passkeys" ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-selected", ctx_r3.activeTab === "passkeys");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r3.passkeys.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("tabindex", ctx_r3.activeTab === "mfa" ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-selected", ctx_r3.activeTab === "mfa");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.mfaStatus);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("hidden", ctx_r3.activeTab !== "sessions");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx_r3.sessionsLoading || ctx_r3.revokingAllSessions || ctx_r3.otherActiveSessionsCount === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.sessionsError);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.sessionsLoading);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r3.sessionsLoading && ctx_r3.sessions.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r3.sessionsLoading && ctx_r3.sessions.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("hidden", ctx_r3.activeTab !== "passkeys");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.passkeysError);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.canAddPasskey);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r3.canAddPasskey && ctx_r3.passkeySupportNote);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.passkeysLoading);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r3.passkeysLoading && ctx_r3.passkeys.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r3.passkeysLoading && ctx_r3.passkeys.length > 0 && ctx_r3.isLastEnrolledAuthenticator);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r3.passkeysLoading && ctx_r3.passkeys.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("hidden", ctx_r3.activeTab !== "mfa");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.mfaStatus);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.mfaError);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r3.mfaLoading);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r3.mfaLoading && ctx_r3.mfaStatus);
  }
}
function SecurityPortalComponent_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r93 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 146)(1, "label", 147);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, "6-digit authenticator code");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "input", 148);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngModelChange", function SecurityPortalComponent_div_22_Template_input_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r93);
      const ctx_r92 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r92.dialogTotpCode = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngModel", ctx_r5.dialogTotpCode);
  }
}
function SecurityPortalComponent_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r6.dialogError, " ");
  }
}
const SECURITY_PORTAL_TOKEN_KEY = "verifik_security_portal_token";
const STEP_UP_POPUP_TIMEOUT_MS = 300000;
const PORTAL_ERROR_MESSAGES = {
  last_factor_cannot_be_removed: "You cannot remove your last remaining authenticator. Add another passkey or enable an authenticator app first.",
  session_invalid: "Your session has expired or been revoked. Please sign in again.",
  step_up_proof_replayed: "This verification proof was already used. Please complete verification again.",
  step_up_required: "Additional verification is required to complete this action."
};
class SecurityPortalComponent {
  constructor(_route, _authSessionService, _passkeyService, _mfaService, _biometricSecurityService, _stepUpService) {
    this._route = _route;
    this._authSessionService = _authSessionService;
    this._passkeyService = _passkeyService;
    this._mfaService = _mfaService;
    this._biometricSecurityService = _biometricSecurityService;
    this._stepUpService = _stepUpService;
    this.tabs = [{
      id: "sessions",
      label: "Active Sessions"
    }, {
      id: "passkeys",
      label: "Passkeys"
    }, {
      id: "mfa",
      label: "Authenticator"
    }];
    this.activeTab = "sessions";
    this.sessionToken = "";
    this.userClaims = {
      sub: "",
      sid: "",
      jti: "",
      email: "",
      phone: ""
    };
    this.colorScheme = "auto";
    this.bannerMessage = "";
    this.bannerTone = "info";
    this._bannerTimer = null;
    this._copyTimer = null;
    // Sessions tab state
    this.sessionsLoading = false;
    this.sessionsError = "";
    this.sessions = [];
    this.sessionsBusyId = "";
    this.revokingAllSessions = false;
    // Passkeys tab state
    this.passkeysLoading = false;
    this.passkeysError = "";
    this.passkeys = [];
    this.passkeyRpId = "";
    this.passkeyUserId = "";
    this.hasVerifiedBiometric = false;
    this.canAddPasskey = false;
    this.passkeySupportNote = "";
    this.addingPasskey = false;
    this.newPasskeyName = "";
    this.renamingPasskeyId = "";
    this.renameDraft = "";
    this.savingRenameId = "";
    this.deletingPasskeyId = "";
    // Authenticator (TOTP MFA) tab state
    this.mfaLoading = false;
    this.mfaError = "";
    this.mfaStatus = null;
    this.enrollPending = false;
    this.enrollSecret = "";
    this.enrollIssuer = "";
    this.enrollQrDataUrl = "";
    this.enrollConfirmCode = "";
    this.submittingEnroll = false;
    this.secretCopied = false;
    this.showRegenerateForm = false;
    this.regenerateCode = "";
    this.submittingRegenerate = false;
    this.revealedRecoveryCodes = [];
    this.codesCopied = false;
    // Native <dialog> confirmation state
    this.dialogMode = null;
    this.dialogTitle = "";
    this.dialogDescription = "";
    this.dialogConfirmLabel = "Confirm";
    this.dialogDanger = true;
    this.dialogBusy = false;
    this.dialogError = "";
    this.dialogTotpCode = "";
    this._pendingSessionTarget = null;
    this._pendingPasskeyTarget = null;
    this._activeStepUpCleanup = null;
  }
  ngOnInit() {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const query = _this._route.snapshot.queryParamMap;
      const urlToken = (query.get("token") || "").trim();
      if (urlToken && typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(SECURITY_PORTAL_TOKEN_KEY, urlToken);
      }
      const sessionStoredToken = typeof sessionStorage !== "undefined" ? sessionStorage.getItem(SECURITY_PORTAL_TOKEN_KEY) || "" : "";
      const localStoredToken = typeof localStorage !== "undefined" ? localStorage.getItem("accessToken") || "" : "";
      _this.sessionToken = (urlToken || sessionStoredToken || localStoredToken || "").trim();
      const requestedTab = query.get("tab");
      if (requestedTab && (requestedTab === "sessions" || requestedTab === "passkeys" || requestedTab === "mfa")) {
        _this.activeTab = requestedTab;
      }
      if (typeof window !== "undefined" && query.has("token") && window.history?.replaceState) {
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete("token");
        window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
      }
      _this.userClaims = _this._decodeJwtClaims(_this.sessionToken);
      yield _this.detectPasskeyCapabilities();
      if (!_this.sessionToken) {
        return;
      }
      yield Promise.allSettled([_this.loadSessions(), _this.loadPasskeys(), _this.loadMfaStatus()]);
    })();
  }
  ngOnDestroy() {
    if (this._bannerTimer) clearTimeout(this._bannerTimer);
    if (this._copyTimer) clearTimeout(this._copyTimer);
    if (this._activeStepUpCleanup) {
      this._activeStepUpCleanup();
      this._activeStepUpCleanup = null;
    }
  }
  get accountLabel() {
    return this.userClaims.email || this.userClaims.phone || this.userClaims.sub || "Signed-in account";
  }
  get activeSessionsCount() {
    return this.sessions.filter(s => s.status === "active").length;
  }
  get otherActiveSessionsCount() {
    return this.sessions.filter(s => s.status === "active" && !this.isCurrentSession(s)).length;
  }
  get isLastEnrolledAuthenticator() {
    return this.passkeys.length <= 1 && !this.mfaStatus?.mfaEnabled && !this.hasVerifiedBiometric;
  }
  get canSubmitEnrollCode() {
    return /^\d{6}$/.test(this.enrollConfirmCode.replace(/[\s-]+/g, "")) && !this.submittingEnroll;
  }
  get canSubmitRegenerateCode() {
    return /^\d{6}$/.test(this.regenerateCode.replace(/[\s-]+/g, "")) && !this.submittingRegenerate;
  }
  get canSubmitDialogConfirm() {
    if (this.dialogBusy) return false;
    if (this.dialogMode === "disable-totp") {
      return /^\d{6}$/.test(this.dialogTotpCode.replace(/[\s-]+/g, ""));
    }
    return true;
  }
  toggleColorScheme() {
    if (this.colorScheme === "auto") {
      const prefersDark = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-color-scheme: dark)").matches;
      this.colorScheme = prefersDark ? "light" : "dark";
    } else {
      this.colorScheme = this.colorScheme === "dark" ? "light" : "dark";
    }
  }
  selectTab(tabId) {
    this.activeTab = tabId;
  }
  onTabKeydown(event) {
    const idx = this.tabs.findIndex(t => t.id === this.activeTab);
    if (idx === -1) return;
    let nextIdx = -1;
    if (event.key === "ArrowRight") {
      nextIdx = (idx + 1) % this.tabs.length;
    } else if (event.key === "ArrowLeft") {
      nextIdx = (idx - 1 + this.tabs.length) % this.tabs.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = this.tabs.length - 1;
    }
    if (nextIdx === -1) return;
    event.preventDefault();
    const nextTab = this.tabs[nextIdx];
    this.selectTab(nextTab.id);
    if (typeof document !== "undefined") {
      const el = document.getElementById(`tab-${nextTab.id}`);
      el?.focus();
    }
  }
  // =========================================================================
  // Sessions Tab
  // =========================================================================
  loadSessions() {
    var _this2 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.sessionToken) return;
      _this2.sessionsLoading = true;
      _this2.sessionsError = "";
      try {
        const res = yield _this2._authSessionService.listSessions(_this2.sessionToken, {
          status: "active",
          limit: 50,
          ...(_this2.userClaims.sub ? {
            authUser: _this2.userClaims.sub
          } : {})
        });
        _this2.sessions = Array.isArray(res?.data) ? res.data : [];
      } catch (err) {
        if (_this2._isSessionInvalidError(err)) {
          _this2._handleSessionInvalid();
          return;
        }
        _this2.sessionsError = _this2._extractErrorMessage(err, "Unable to load active sessions.");
      } finally {
        _this2.sessionsLoading = false;
      }
    })();
  }
  isCurrentSession(session) {
    if (session.isCurrent) return true;
    if (this.userClaims.sid && session._id === this.userClaims.sid) return true;
    if (this.userClaims.jti && session.jti && session.jti === this.userClaims.jti) return true;
    return false;
  }
  formatSessionDevice(session) {
    const browser = session.deviceInfo?.browser;
    const os = session.deviceInfo?.os;
    if (browser && browser !== "unknown" && os && os !== "unknown") {
      return `${browser} on ${os}`;
    }
    if (os && os !== "unknown") return os;
    if (browser && browser !== "unknown") return browser;
    return session.userAgent ? session.userAgent.slice(0, 48) : "Web session";
  }
  formatAmr(session) {
    const amr = Array.isArray(session.amr) && session.amr.length ? session.amr.join(", ") : "standard";
    return session.acr ? `${session.acr.toUpperCase()} (${amr})` : amr;
  }
  promptRevokeSession(session) {
    this._pendingSessionTarget = session;
    this._openConfirmDialog({
      mode: "revoke-session",
      title: "Revoke session?",
      description: `This will immediately sign out "${this.formatSessionDevice(session)}" (${session.ipAddress || "unknown IP"}).`,
      confirmLabel: "Revoke Session",
      danger: true
    });
  }
  promptRevokeAllOtherSessions() {
    this._pendingSessionTarget = null;
    this._openConfirmDialog({
      mode: "revoke-all-sessions",
      title: "Revoke all other sessions?",
      description: `This will sign out ${this.otherActiveSessionsCount} other active session(s) while keeping your current session active.`,
      confirmLabel: "Revoke All Other Sessions",
      danger: true
    });
  }
  _executeRevokeSession(session) {
    var _this3 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.sessionsBusyId = session._id;
      try {
        yield _this3._authSessionService.revokeSession(_this3.sessionToken, session._id, "user_revoked");
        _this3.sessions = _this3.sessions.filter(item => item._id !== session._id);
        _this3._showBanner("Session revoked.", "success");
      } finally {
        _this3.sessionsBusyId = "";
      }
    })();
  }
  _executeRevokeAllOtherSessions() {
    var _this4 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this4.revokingAllSessions = true;
      try {
        yield _this4._runWithSelfStepUp("account.sessions.revoke_all", proofToken => {
          const payload = {
            excludeCurrent: true,
            ...(_this4.userClaims.sub ? {
              authUser: _this4.userClaims.sub
            } : {}),
            reason: "user_revoked_other_sessions"
          };
          return proofToken ? _this4._authSessionService.revokeAllSessions(_this4.sessionToken, payload, proofToken) : _this4._authSessionService.revokeAllSessions(_this4.sessionToken, payload);
        });
        const otherIds = new Set(_this4.sessions.filter(s => s.status === "active" && !_this4.isCurrentSession(s)).map(s => s._id));
        _this4.sessions = _this4.sessions.filter(s => !otherIds.has(s._id));
        _this4._showBanner("All other active sessions have been revoked.", "success");
      } finally {
        _this4.revokingAllSessions = false;
      }
    })();
  }
  // =========================================================================
  // Passkeys Tab
  // =========================================================================
  detectPasskeyCapabilities() {
    var _this5 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (typeof PublicKeyCredential === "undefined" || typeof navigator === "undefined" || !navigator.credentials) {
        _this5.canAddPasskey = false;
        _this5.passkeySupportNote = "Passkeys are not supported in this browser.";
        return;
      }
      try {
        const pkc = PublicKeyCredential;
        if (typeof pkc.getClientCapabilities === "function") {
          const caps = yield pkc.getClientCapabilities();
          const hasKnownFlag = caps && ("passkeyPlatformAuthenticator" in caps || "userVerifyingPlatformAuthenticator" in caps || "hybridTransport" in caps || "conditionalCreate" in caps);
          if (hasKnownFlag) {
            _this5.canAddPasskey = Boolean(caps.passkeyPlatformAuthenticator || caps.userVerifyingPlatformAuthenticator || caps.hybridTransport || caps.conditionalCreate);
          } else {
            _this5.canAddPasskey = true;
          }
          if (!_this5.canAddPasskey) {
            _this5.passkeySupportNote = "This device or browser cannot register a new passkey.";
          }
          return;
        }
        if (typeof pkc.isUserVerifyingPlatformAuthenticatorAvailable === "function") {
          yield pkc.isUserVerifyingPlatformAuthenticatorAvailable();
        }
        _this5.canAddPasskey = true;
      } catch (err) {
        console.warn("[SecurityPortal] PublicKeyCredential.getClientCapabilities check failed", err);
        _this5.canAddPasskey = true;
      }
    })();
  }
  loadPasskeys() {
    var _this6 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.sessionToken) return;
      _this6.passkeysLoading = true;
      _this6.passkeysError = "";
      try {
        const res = yield _this6._passkeyService.listCredentials(_this6.sessionToken);
        _this6.passkeys = res.credentials.filter(c => c.status !== "revoked");
        _this6.passkeyRpId = res.rpId;
        _this6.passkeyUserId = res.userId;
        _this6.hasVerifiedBiometric = Boolean(res?.hasVerifiedBiometric);
        yield _this6.syncAcceptedCredentialsWithPasswordManager();
      } catch (err) {
        if (_this6._isSessionInvalidError(err)) {
          _this6._handleSessionInvalid();
          return;
        }
        _this6.passkeysError = _this6._extractErrorMessage(err, "Unable to load passkeys.");
      } finally {
        _this6.passkeysLoading = false;
      }
    })();
  }
  getPasskeyProvider(passkey) {
    return (0,_aaguid_registry__WEBPACK_IMPORTED_MODULE_2__.resolvePasskeyProvider)(passkey.aaguid);
  }
  getPasskeyDisplayName(passkey) {
    const raw = (passkey.nickname || passkey.deviceName || "").trim();
    return raw || this.getPasskeyProvider(passkey).name;
  }
  addPasskey() {
    var _this7 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.sessionToken || !_this7.canAddPasskey || _this7.addingPasskey) return;
      _this7.addingPasskey = true;
      _this7.passkeysError = "";
      try {
        yield _this7._runAddPasskeyFlow();
      } catch (err) {
        if (_this7._isSessionInvalidError(err)) {
          _this7._handleSessionInvalid();
          return;
        }
        if (_this7._isStepUpRequiredError(err)) {
          try {
            const actionType = _this7._extractStepUpActionType(err, "account.passkey.register");
            const proofToken = yield _this7._performSelfStepUp(actionType);
            yield _this7._runAddPasskeyFlow(proofToken);
            return;
          } catch (retryErr) {
            if (_this7._isSessionInvalidError(retryErr)) {
              _this7._handleSessionInvalid();
              return;
            }
            _this7.passkeysError = _this7._extractErrorMessage(retryErr, "Passkey registration was cancelled or failed.");
            return;
          }
        }
        _this7.passkeysError = _this7._extractErrorMessage(err, "Passkey registration was cancelled or failed.");
      } finally {
        _this7.addingPasskey = false;
      }
    })();
  }
  _runAddPasskeyFlow(stepUpProof) {
    var _this8 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const trimmedName = _this8.newPasskeyName.trim();
      const optsRes = stepUpProof ? yield _this8._passkeyService.getRegistrationOptions(_this8.sessionToken, trimmedName || undefined, stepUpProof) : yield _this8._passkeyService.getRegistrationOptions(_this8.sessionToken, trimmedName || undefined);
      const {
        challengeId,
        options
      } = optsRes.data;
      const credential = yield _this8._biometricSecurityService.startRegistration(options);
      if (stepUpProof) {
        yield _this8._passkeyService.verifyRegistration(_this8.sessionToken, {
          challengeId,
          credential,
          ...(trimmedName ? {
            deviceName: trimmedName
          } : {})
        }, stepUpProof);
      } else {
        yield _this8._passkeyService.verifyRegistration(_this8.sessionToken, {
          challengeId,
          credential,
          ...(trimmedName ? {
            deviceName: trimmedName
          } : {})
        });
      }
      _this8.newPasskeyName = "";
      yield _this8.loadPasskeys();
      _this8._showBanner("Passkey added to your account.", "success");
    })();
  }
  startRenamePasskey(passkey) {
    this.renamingPasskeyId = passkey._id;
    this.renameDraft = this.getPasskeyDisplayName(passkey);
    this.passkeysError = "";
  }
  cancelRenamePasskey() {
    this.renamingPasskeyId = "";
    this.renameDraft = "";
  }
  saveRenamePasskey(passkey) {
    var _this9 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const nextName = _this9.renameDraft.trim();
      if (!nextName || _this9.savingRenameId) return;
      _this9.savingRenameId = passkey._id;
      _this9.passkeysError = "";
      try {
        const res = yield _this9._passkeyService.renamePasskey(_this9.sessionToken, passkey._id, nextName);
        const updated = res?.data;
        _this9.passkeys = _this9.passkeys.map(item => item._id === passkey._id ? {
          ...item,
          ...(updated || {}),
          deviceName: updated?.deviceName || nextName,
          nickname: updated?.nickname || nextName
        } : item);
        _this9.cancelRenamePasskey();
        _this9._showBanner("Passkey renamed.", "success");
      } catch (err) {
        if (_this9._isSessionInvalidError(err)) {
          _this9._handleSessionInvalid();
          return;
        }
        _this9.passkeysError = _this9._extractErrorMessage(err, "Unable to rename passkey.");
      } finally {
        _this9.savingRenameId = "";
      }
    })();
  }
  promptDeletePasskey(passkey) {
    if (this.isLastEnrolledAuthenticator) {
      this.passkeysError = PORTAL_ERROR_MESSAGES.last_factor_cannot_be_removed;
      return;
    }
    this._pendingPasskeyTarget = passkey;
    this._openConfirmDialog({
      mode: "delete-passkey",
      title: "Delete passkey?",
      description: `Removing "${this.getPasskeyDisplayName(passkey)}" means you will no longer be able to sign in with this passkey.`,
      confirmLabel: "Delete Passkey",
      danger: true
    });
  }
  _executeDeletePasskey(passkey) {
    var _this10 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this10.deletingPasskeyId = passkey._id;
      try {
        yield _this10._runWithSelfStepUp("account.passkey.delete", proofToken => proofToken ? _this10._passkeyService.revokePasskey(_this10.sessionToken, passkey._id, proofToken) : _this10._passkeyService.revokePasskey(_this10.sessionToken, passkey._id));
        _this10.passkeys = _this10.passkeys.filter(item => item._id !== passkey._id);
        yield _this10.syncAcceptedCredentialsWithPasswordManager();
        _this10._showBanner("Passkey deleted.", "success");
      } finally {
        _this10.deletingPasskeyId = "";
      }
    })();
  }
  syncAcceptedCredentialsWithPasswordManager() {
    var _this11 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        if (typeof PublicKeyCredential === "undefined") return;
        const pkc = PublicKeyCredential;
        if (typeof pkc.signalAllAcceptedCredentials !== "function") return;
        const rpId = (_this11.passkeyRpId || "").trim();
        const userId = (_this11.passkeyUserId || "").trim();
        if (!rpId || !(0,_aaguid_registry__WEBPACK_IMPORTED_MODULE_2__.isValidUnpaddedBase64Url)(userId)) {
          return;
        }
        const allAcceptedCredentialIds = _this11.passkeys.filter(pk => pk.status !== "revoked").map(pk => String(pk.credentialId || "").trim()).filter(credId => (0,_aaguid_registry__WEBPACK_IMPORTED_MODULE_2__.isValidUnpaddedBase64Url)(credId));
        yield pkc.signalAllAcceptedCredentials({
          rpId,
          userId,
          allAcceptedCredentialIds
        });
      } catch (err) {
        console.warn("[SecurityPortal] signalAllAcceptedCredentials failed", err);
      }
    })();
  }
  // =========================================================================
  // Authenticator (TOTP MFA) Tab
  // =========================================================================
  loadMfaStatus() {
    var _this12 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this12.sessionToken) return;
      _this12.mfaLoading = true;
      _this12.mfaError = "";
      try {
        const res = yield _this12._mfaService.getStatus(_this12.sessionToken);
        _this12.mfaStatus = res.data;
      } catch (err) {
        if (_this12._isSessionInvalidError(err)) {
          _this12._handleSessionInvalid();
          return;
        }
        _this12.mfaError = _this12._extractErrorMessage(err, "Unable to load authenticator status.");
      } finally {
        _this12.mfaLoading = false;
      }
    })();
  }
  startTotpEnrollment() {
    var _this13 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this13.sessionToken || _this13.submittingEnroll) return;
      _this13.mfaError = "";
      _this13.submittingEnroll = true;
      try {
        const res = yield _this13._mfaService.enrollTotp(_this13.sessionToken);
        _this13.enrollSecret = res.data.secret;
        _this13.enrollIssuer = res.data.issuer;
        _this13.enrollConfirmCode = "";
        _this13.enrollQrDataUrl = yield _this13._generateQrDataUrl(res.data.otpauthUri);
        _this13.enrollPending = true;
      } catch (err) {
        if (_this13._isSessionInvalidError(err)) {
          _this13._handleSessionInvalid();
          return;
        }
        _this13.mfaError = _this13._extractErrorMessage(err, "Unable to start authenticator setup.");
      } finally {
        _this13.submittingEnroll = false;
      }
    })();
  }
  cancelTotpEnrollment() {
    this.enrollPending = false;
    this.enrollSecret = "";
    this.enrollQrDataUrl = "";
    this.enrollConfirmCode = "";
    this.mfaError = "";
  }
  confirmTotpEnrollment() {
    var _this14 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this14.canSubmitEnrollCode) return;
      _this14.submittingEnroll = true;
      _this14.mfaError = "";
      try {
        const cleanCode = _this14.enrollConfirmCode.replace(/[\s-]+/g, "");
        const res = yield _this14._mfaService.confirmTotp(_this14.sessionToken, cleanCode);
        if (res.data.token) {
          _this14._updateSessionToken(res.data.token);
        }
        _this14.enrollPending = false;
        _this14.enrollSecret = "";
        _this14.enrollQrDataUrl = "";
        _this14.enrollConfirmCode = "";
        _this14.revealedRecoveryCodes = Array.isArray(res.data.recoveryCodes) ? res.data.recoveryCodes : [];
        yield _this14.loadMfaStatus();
        _this14._showBanner("Authenticator app enabled. Save your recovery codes now.", "success");
      } catch (err) {
        if (_this14._isSessionInvalidError(err)) {
          _this14._handleSessionInvalid();
          return;
        }
        _this14.mfaError = _this14._extractErrorMessage(err, "Invalid verification code. Please check and try again.");
      } finally {
        _this14.submittingEnroll = false;
      }
    })();
  }
  toggleRegenerateForm() {
    this.showRegenerateForm = !this.showRegenerateForm;
    this.regenerateCode = "";
    this.mfaError = "";
  }
  submitRegenerateRecoveryCodes() {
    var _this15 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this15.canSubmitRegenerateCode) return;
      _this15.submittingRegenerate = true;
      _this15.mfaError = "";
      try {
        const cleanCode = _this15.regenerateCode.replace(/[\s-]+/g, "");
        const res = yield _this15._mfaService.regenerateRecoveryCodes(_this15.sessionToken, cleanCode);
        _this15.revealedRecoveryCodes = Array.isArray(res.data.recoveryCodes) ? res.data.recoveryCodes : [];
        if (_this15.mfaStatus) {
          _this15.mfaStatus = {
            ..._this15.mfaStatus,
            recoveryCodesRemaining: res.data.recoveryCodesRemaining
          };
        }
        _this15.showRegenerateForm = false;
        _this15.regenerateCode = "";
        _this15._showBanner("New recovery codes generated. Previous unused codes are now invalid.", "success");
      } catch (err) {
        if (_this15._isSessionInvalidError(err)) {
          _this15._handleSessionInvalid();
          return;
        }
        _this15.mfaError = _this15._extractErrorMessage(err, "Unable to regenerate recovery codes.");
      } finally {
        _this15.submittingRegenerate = false;
      }
    })();
  }
  dismissRevealedRecoveryCodes() {
    this.revealedRecoveryCodes = [];
    this.codesCopied = false;
  }
  promptDisableTotp() {
    this._openConfirmDialog({
      mode: "disable-totp",
      title: "Disable authenticator app?",
      description: "Enter a current 6-digit code from your authenticator app to confirm disabling TOTP protection.",
      confirmLabel: "Disable Authenticator",
      danger: true
    });
  }
  _executeDisableTotp() {
    var _this16 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const cleanCode = _this16.dialogTotpCode.replace(/[\s-]+/g, "");
      yield _this16._mfaService.disableTotp(_this16.sessionToken, cleanCode);
      _this16.revealedRecoveryCodes = [];
      _this16.showRegenerateForm = false;
      yield _this16.loadMfaStatus();
      _this16._showBanner("Authenticator app disabled.", "info");
    })();
  }
  copyManualSecret() {
    var _this17 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this17.enrollSecret || typeof navigator === "undefined" || !navigator.clipboard) return;
      yield navigator.clipboard.writeText(_this17.enrollSecret);
      _this17.secretCopied = true;
      if (_this17._copyTimer) clearTimeout(_this17._copyTimer);
      _this17._copyTimer = setTimeout(() => {
        _this17.secretCopied = false;
      }, 2000);
    })();
  }
  copyRecoveryCodes() {
    var _this18 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this18.revealedRecoveryCodes.length || typeof navigator === "undefined" || !navigator.clipboard) return;
      yield navigator.clipboard.writeText(_this18.revealedRecoveryCodes.join("\n"));
      _this18.codesCopied = true;
      if (_this18._copyTimer) clearTimeout(_this18._copyTimer);
      _this18._copyTimer = setTimeout(() => {
        _this18.codesCopied = false;
      }, 2000);
    })();
  }
  downloadRecoveryCodes() {
    if (!this.revealedRecoveryCodes.length || typeof document === "undefined") return;
    const content = [`${this.enrollIssuer || "Verifik"} — MFA Recovery Codes`, "Each code can only be used once. Store them in a safe place.", "", ...this.revealedRecoveryCodes, ""].join("\n");
    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8"
    });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "verifik-mfa-recovery-codes.txt";
    anchor.click();
    URL.revokeObjectURL(url);
  }
  // =========================================================================
  // Native <dialog> Confirmation Lifecycle
  // =========================================================================
  _openConfirmDialog(opts) {
    this.dialogMode = opts.mode;
    this.dialogTitle = opts.title;
    this.dialogDescription = opts.description;
    this.dialogConfirmLabel = opts.confirmLabel;
    this.dialogDanger = opts.danger;
    this.dialogBusy = false;
    this.dialogError = "";
    this.dialogTotpCode = "";
    const dialog = this.confirmDialogRef?.nativeElement;
    if (dialog) {
      dialog.returnValue = "";
      if (!dialog.open) {
        dialog.showModal();
      }
    }
  }
  closeConfirmDialog() {
    const dialog = this.confirmDialogRef?.nativeElement;
    if (dialog?.open) {
      dialog.close("cancel");
    }
    this._resetDialogState();
  }
  onDialogCancel(event) {
    if (this.dialogBusy) {
      event.preventDefault();
      return;
    }
    this._resetDialogState();
  }
  onDialogClose() {
    const dialog = this.confirmDialogRef?.nativeElement;
    if (dialog) {
      dialog.returnValue = "";
    }
    this._resetDialogState();
  }
  confirmDialogAction() {
    var _this19 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this19.canSubmitDialogConfirm || !_this19.dialogMode) return;
      _this19.dialogBusy = true;
      _this19.dialogError = "";
      try {
        if (_this19.dialogMode === "revoke-session" && _this19._pendingSessionTarget) {
          yield _this19._executeRevokeSession(_this19._pendingSessionTarget);
        } else if (_this19.dialogMode === "revoke-all-sessions") {
          yield _this19._executeRevokeAllOtherSessions();
        } else if (_this19.dialogMode === "delete-passkey" && _this19._pendingPasskeyTarget) {
          yield _this19._executeDeletePasskey(_this19._pendingPasskeyTarget);
        } else if (_this19.dialogMode === "disable-totp") {
          yield _this19._executeDisableTotp();
        }
        const dialog = _this19.confirmDialogRef?.nativeElement;
        if (dialog?.open) {
          dialog.close("confirmed");
        } else {
          _this19._resetDialogState();
        }
      } catch (err) {
        if (_this19._isSessionInvalidError(err)) {
          const dialog = _this19.confirmDialogRef?.nativeElement;
          if (dialog?.open) {
            dialog.close("session_invalid");
          } else {
            _this19._resetDialogState();
          }
          _this19._handleSessionInvalid();
          return;
        }
        _this19.dialogError = _this19._extractErrorMessage(err, "Action failed. Please try again.");
      } finally {
        _this19.dialogBusy = false;
      }
    })();
  }
  _resetDialogState() {
    const dialog = this.confirmDialogRef?.nativeElement;
    if (dialog) {
      dialog.returnValue = "";
    }
    this.dialogMode = null;
    this.dialogError = "";
    this.dialogTotpCode = "";
    this._pendingSessionTarget = null;
    this._pendingPasskeyTarget = null;
  }
  // =========================================================================
  // Utilities
  // =========================================================================
  formatDate(value) {
    if (!value) return "Never";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return "—";
    return date.toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short"
    });
  }
  _generateQrDataUrl(otpauthUri) {
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!otpauthUri) return "";
      if (typeof qrcode__WEBPACK_IMPORTED_MODULE_1__.toDataURL === "function") {
        return qrcode__WEBPACK_IMPORTED_MODULE_1__.toDataURL(otpauthUri, {
          width: 200,
          margin: 1,
          color: {
            dark: "#0f172a",
            light: "#ffffff"
          }
        });
      }
      if (typeof document !== "undefined" && typeof qrcode__WEBPACK_IMPORTED_MODULE_1__.toCanvas === "function") {
        const canvas = document.createElement("canvas");
        yield qrcode__WEBPACK_IMPORTED_MODULE_1__.toCanvas(canvas, otpauthUri, {
          width: 200,
          margin: 1
        });
        return canvas.toDataURL("image/png");
      }
      return "";
    })();
  }
  _updateSessionToken(nextToken) {
    const previousToken = this.sessionToken;
    this.sessionToken = nextToken;
    this.userClaims = this._decodeJwtClaims(nextToken);
    if (typeof sessionStorage !== "undefined" && sessionStorage.getItem(SECURITY_PORTAL_TOKEN_KEY)) {
      sessionStorage.setItem(SECURITY_PORTAL_TOKEN_KEY, nextToken);
    }
    if (typeof localStorage !== "undefined" && localStorage.getItem("accessToken") && (!previousToken || localStorage.getItem("accessToken") === previousToken)) {
      localStorage.setItem("accessToken", nextToken);
    }
  }
  _runWithSelfStepUp(fallbackActionType, fn) {
    var _this20 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        return yield fn();
      } catch (err) {
        if (!_this20._isStepUpRequiredError(err)) {
          throw err;
        }
        const actionType = _this20._extractStepUpActionType(err, fallbackActionType);
        const proofToken = yield _this20._performSelfStepUp(actionType);
        return yield fn(proofToken);
      }
    })();
  }
  _performSelfStepUp(actionType) {
    var _this21 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const challengeRes = yield _this21._stepUpService.createSelfChallenge(actionType, _this21.sessionToken);
      const challengeId = challengeRes?.data?.challengeId;
      if (!challengeId) {
        throw new Error("Unable to initiate step-up verification challenge.");
      }
      if (typeof window === "undefined" || typeof window.open !== "function") {
        throw new Error("Step-up verification popup requires a browser window.");
      }
      const stepUpUrl = `${window.location.origin}/step-up/${encodeURIComponent(challengeId)}?token=${encodeURIComponent(_this21.sessionToken)}`;
      const popup = window.open(stepUpUrl, "verifik_step_up", "popup=yes,width=480,height=680");
      if (!popup) {
        throw new Error("Step-up verification popup was blocked. Allow popups for this site and try again.");
      }
      const expectedOrigin = window.location.origin;
      return new Promise((resolve, reject) => {
        let settled = false;
        let pollTimer = null;
        let timeoutTimer = null;
        const cleanup = () => {
          window.removeEventListener("message", onMessage);
          if (pollTimer) {
            clearInterval(pollTimer);
            pollTimer = null;
          }
          if (timeoutTimer) {
            clearTimeout(timeoutTimer);
            timeoutTimer = null;
          }
          if (_this21._activeStepUpCleanup === cleanup) {
            _this21._activeStepUpCleanup = null;
          }
        };
        const finish = cb => {
          if (settled) return;
          settled = true;
          cleanup();
          try {
            if (!popup.closed) popup.close();
          } catch {
            // Ignore popup close errors
          }
          cb();
        };
        const onMessage = event => {
          if (event.origin !== expectedOrigin) return;
          const data = event.data;
          if (!data || typeof data !== "object") return;
          const proofToken = typeof data.proofToken === "string" ? data.proofToken.trim() : "";
          if (!proofToken) return;
          const msgChallengeId = typeof data.challengeId === "string" ? data.challengeId.trim() : "";
          if (msgChallengeId && msgChallengeId !== challengeId) return;
          finish(() => resolve(proofToken));
        };
        _this21._activeStepUpCleanup = () => {
          finish(() => reject(new Error("Step-up verification was cancelled.")));
        };
        window.addEventListener("message", onMessage);
        pollTimer = setInterval(() => {
          if (popup.closed) {
            finish(() => reject(new Error("Step-up verification was cancelled.")));
          }
        }, 400);
        timeoutTimer = setTimeout(() => {
          finish(() => reject(new Error("Step-up verification timed out. Please try again.")));
        }, STEP_UP_POPUP_TIMEOUT_MS);
      });
    })();
  }
  _extractErrorCode(err) {
    const candidates = [err?.error?.code, err?.error?.message, err?.code, err?.message];
    for (const candidate of candidates) {
      if (typeof candidate !== "string") continue;
      const trimmed = candidate.trim();
      if (!trimmed) continue;
      const normalized = trimmed.replace(/^\d{3}:/, "").trim();
      if (normalized) return normalized;
    }
    return "";
  }
  _isStepUpRequiredError(err) {
    const code = this._extractErrorCode(err);
    return code === "step_up_required" || err?.status === 403 && Boolean(err?.error?.action_type || err?.error?.actionType);
  }
  _extractStepUpActionType(err, fallback) {
    const raw = err?.error?.action_type || err?.error?.actionType;
    if (raw === "account.sessions.revoke_all" || raw === "account.passkey.register" || raw === "account.passkey.delete") {
      return raw;
    }
    return fallback;
  }
  _isSessionInvalidError(err) {
    return err?.status === 401 || this._extractErrorCode(err) === "session_invalid";
  }
  _handleSessionInvalid() {
    const invalidToken = this.sessionToken;
    this.sessionToken = "";
    this.userClaims = this._decodeJwtClaims("");
    this.sessions = [];
    this.passkeys = [];
    this.mfaStatus = null;
    this.sessionsError = "";
    this.passkeysError = "";
    this.mfaError = "";
    if (typeof sessionStorage !== "undefined") {
      sessionStorage.removeItem(SECURITY_PORTAL_TOKEN_KEY);
    }
    if (typeof localStorage !== "undefined" && invalidToken && localStorage.getItem("accessToken") === invalidToken) {
      localStorage.removeItem("accessToken");
    }
    this._showBanner(PORTAL_ERROR_MESSAGES.session_invalid, "error");
  }
  _decodeJwtClaims(token) {
    const empty = {
      sub: "",
      sid: "",
      jti: "",
      email: "",
      phone: ""
    };
    if (!token || typeof token !== "string") return empty;
    try {
      const parts = token.split(".");
      if (parts.length !== 3) return empty;
      const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
      const padded = base64 + "=".repeat((4 - base64.length % 4) % 4);
      const payload = JSON.parse(atob(padded));
      return {
        sub: typeof payload?.sub === "string" ? payload.sub : "",
        sid: typeof payload?.sid === "string" ? payload.sid : "",
        jti: typeof payload?.jti === "string" ? payload.jti : "",
        email: typeof payload?.email === "string" ? payload.email : "",
        phone: typeof payload?.phone === "string" ? payload.phone : ""
      };
    } catch {
      return empty;
    }
  }
  _extractErrorMessage(err, fallback) {
    const code = this._extractErrorCode(err);
    if (code && PORTAL_ERROR_MESSAGES[code]) {
      return PORTAL_ERROR_MESSAGES[code];
    }
    const raw = err?.error?.message || err?.error?.code || err?.message || "";
    if (typeof raw === "string" && raw.trim()) {
      return raw.replace(/^\d{3}:/, "").replace(/_/g, " ").trim();
    }
    return fallback;
  }
  _showBanner(message, tone) {
    this.bannerMessage = message;
    this.bannerTone = tone;
    if (this._bannerTimer) clearTimeout(this._bannerTimer);
    this._bannerTimer = setTimeout(() => {
      this.bannerMessage = "";
    }, 5000);
  }
  static #_ = this.ɵfac = function SecurityPortalComponent_Factory(t) {
    return new (t || SecurityPortalComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](app_core_services_auth_session_v3_service__WEBPACK_IMPORTED_MODULE_3__.AuthSessionV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](app_core_services_passkey_v3_service__WEBPACK_IMPORTED_MODULE_4__.PasskeyV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](app_core_services_mfa_v3_service__WEBPACK_IMPORTED_MODULE_5__.MfaV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](app_core_services_biometric_security_service__WEBPACK_IMPORTED_MODULE_6__.BiometricSecurityService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](app_core_services_step_up_v3_service__WEBPACK_IMPORTED_MODULE_7__.StepUpV3Service));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
    type: SecurityPortalComponent,
    selectors: [["app-security-portal"]],
    viewQuery: function SecurityPortalComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c0, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.confirmDialogRef = _t.first);
      }
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵStandaloneFeature"]],
    decls: 29,
    vars: 21,
    consts: [[1, "sp-shell"], [1, "sp-container"], [1, "sp-header"], [1, "sp-header-title-group"], [1, "sp-eyebrow"], [1, "sp-title"], ["class", "sp-subtitle", 4, "ngIf"], [1, "sp-header-actions"], ["type", "button", 1, "sp-btn", "sp-btn-secondary", "sp-btn-sm", 3, "click"], ["class", "sp-alert", "role", "status", "aria-live", "polite", 4, "ngIf"], ["class", "sp-card sp-empty-card", "aria-label", "Authentication required", 4, "ngIf"], [4, "ngIf"], ["aria-labelledby", "sp-dialog-title", "aria-describedby", "sp-dialog-desc", 1, "sp-dialog", 3, "close", "cancel"], ["confirmDialog", ""], [1, "sp-dialog-body"], ["id", "sp-dialog-title", 1, "sp-dialog-title"], ["id", "sp-dialog-desc", 1, "sp-dialog-desc"], ["class", "sp-dialog-field", 4, "ngIf"], ["class", "sp-alert sp-alert-inline", "data-tone", "error", "role", "alert", 4, "ngIf"], [1, "sp-dialog-actions"], ["type", "button", "autofocus", "", 1, "sp-btn", "sp-btn-secondary", 3, "disabled", "click"], ["type", "button", 1, "sp-btn", 3, "disabled", "click"], [1, "sp-subtitle"], ["role", "status", "aria-live", "polite", 1, "sp-alert"], ["type", "button", "aria-label", "Dismiss notification", 1, "sp-alert-dismiss", 3, "click"], ["aria-label", "Authentication required", 1, "sp-card", "sp-empty-card"], [1, "sp-section-heading"], [1, "sp-muted"], ["aria-label", "Security management sections", 1, "sp-tablist-wrap"], ["role", "tablist", "aria-label", "Account security tabs", 1, "sp-tablist", 3, "keydown"], ["type", "button", "role", "tab", "id", "tab-sessions", "aria-controls", "panel-sessions", 1, "sp-tab", 3, "tabindex", "click"], [1, "sp-tab-count"], ["type", "button", "role", "tab", "id", "tab-passkeys", "aria-controls", "panel-passkeys", 1, "sp-tab", 3, "tabindex", "click"], ["type", "button", "role", "tab", "id", "tab-mfa", "aria-controls", "panel-mfa", 1, "sp-tab", 3, "tabindex", "click"], ["class", "sp-tab-count", 4, "ngIf"], ["role", "tabpanel", "id", "panel-sessions", "aria-labelledby", "tab-sessions", "tabindex", "0", 1, "sp-panel", 3, "hidden"], [1, "sp-card"], [1, "sp-card-header"], ["id", "sessions-heading", 1, "sp-section-heading"], [1, "sp-card-actions"], ["type", "button", 1, "sp-btn", "sp-btn-danger", 3, "disabled", "click"], ["class", "sp-loading", 4, "ngIf"], ["class", "sp-empty-state", 4, "ngIf"], ["tabindex", "0", "role", "region", "aria-labelledby", "sessions-heading", "class", "sp-table-region", 4, "ngIf"], ["role", "tabpanel", "id", "panel-passkeys", "aria-labelledby", "tab-passkeys", "tabindex", "0", 1, "sp-panel", 3, "hidden"], ["class", "sp-add-passkey-bar", 4, "ngIf"], ["class", "sp-alert sp-alert-inline", "data-tone", "info", 4, "ngIf"], ["id", "sp-last-factor-note", "class", "sp-alert sp-alert-inline", "data-tone", "info", "role", "status", 4, "ngIf"], ["class", "sp-passkey-list", 4, "ngIf"], ["role", "tabpanel", "id", "panel-mfa", "aria-labelledby", "tab-mfa", "tabindex", "0", 1, "sp-panel", 3, "hidden"], ["class", "sp-mfa-badges", 4, "ngIf"], ["data-tone", "error", "role", "alert", 1, "sp-alert", "sp-alert-inline"], [1, "sp-loading"], [1, "sp-empty-state"], ["tabindex", "0", "role", "region", "aria-labelledby", "sessions-heading", 1, "sp-table-region"], [1, "sp-sessions-table"], ["scope", "col"], [4, "ngFor", "ngForOf"], ["data-label", "Device & Browser"], [1, "sp-device-cell"], [1, "sp-device-title"], ["class", "sp-badge sp-badge-success", 4, "ngIf"], ["data-label", "IP Address"], [1, "sp-mono"], ["data-label", "Verification"], [1, "sp-badge", "sp-badge-neutral"], ["data-label", "Last Active"], ["data-label", "Expires"], ["data-label", "Action", 1, "sp-action-cell"], ["type", "button", "class", "sp-btn sp-btn-secondary sp-btn-sm", 3, "disabled", "click", 4, "ngIf"], ["class", "sp-muted sp-text-sm", 4, "ngIf"], [1, "sp-badge", "sp-badge-success"], ["type", "button", 1, "sp-btn", "sp-btn-secondary", "sp-btn-sm", 3, "disabled", "click"], [1, "sp-muted", "sp-text-sm"], [1, "sp-add-passkey-bar"], ["for", "new-passkey-name", 1, "sp-sr-only"], ["id", "new-passkey-name", "type", "text", "name", "newPasskeyName", "maxlength", "120", "placeholder", "Optional name (e.g., MacBook Touch ID)", 1, "sp-input", 3, "ngModel", "ngModelChange"], ["type", "button", 1, "sp-btn", "sp-btn-primary", 3, "disabled", "click"], ["data-tone", "info", 1, "sp-alert", "sp-alert-inline"], ["id", "sp-last-factor-note", "data-tone", "info", "role", "status", 1, "sp-alert", "sp-alert-inline"], [1, "sp-passkey-list"], ["class", "sp-passkey-item", 4, "ngFor", "ngForOf"], [1, "sp-passkey-item"], [1, "sp-passkey-main"], [1, "sp-provider-icon"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", 4, "ngIf"], [1, "sp-passkey-details"], ["class", "sp-passkey-title-row", 4, "ngIf"], ["class", "sp-rename-form", 3, "ngSubmit", 4, "ngIf"], [1, "sp-passkey-meta"], ["aria-hidden", "true"], ["class", "sp-passkey-actions", 4, "ngIf"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true"], ["cx", "8", "cy", "15", "r", "4"], ["d", "M10.85 12.15 19 4"], ["d", "m18 5 2 2"], ["d", "m15 8 2 2"], ["x", "6", "y", "3", "width", "12", "height", "18", "rx", "2"], ["cx", "12", "cy", "14", "r", "2"], ["d", "M9 7h6"], [1, "sp-passkey-title-row"], [1, "sp-passkey-name"], [1, "sp-rename-form", 3, "ngSubmit"], [1, "sp-sr-only"], ["type", "text", "name", "renameDraft", "maxlength", "120", "required", "", 1, "sp-input", "sp-input-sm", 3, "id", "ngModel", "ngModelChange"], ["type", "submit", 1, "sp-btn", "sp-btn-primary", "sp-btn-sm", 3, "disabled"], [1, "sp-passkey-actions"], ["type", "button", 1, "sp-btn", "sp-btn-danger", "sp-btn-sm", 3, "disabled", "click"], [1, "sp-mfa-badges"], [1, "sp-badge"], ["class", "sp-badge", 3, "sp-badge-warn", "sp-badge-neutral", 4, "ngIf"], ["class", "sp-mfa-cta", 4, "ngIf"], ["class", "sp-enroll-box", 4, "ngIf"], ["class", "sp-recovery-reveal", "role", "region", "aria-label", "One-time recovery codes", 4, "ngIf"], ["class", "sp-mfa-enrolled", 4, "ngIf"], [1, "sp-mfa-cta"], [1, "sp-enroll-box"], [1, "sp-enroll-grid"], ["class", "sp-qr-wrap", 4, "ngIf"], [1, "sp-enroll-instructions"], [1, "sp-subsection-heading"], [1, "sp-secret-box"], [1, "sp-mono", "sp-secret-code"], [1, "sp-verify-form", 3, "ngSubmit"], ["for", "totp-enroll-code", 1, "sp-label"], [1, "sp-verify-row"], ["id", "totp-enroll-code", "type", "text", "name", "enrollConfirmCode", "inputmode", "numeric", "autocomplete", "one-time-code", "maxlength", "6", "placeholder", "123456", 1, "sp-input", "sp-input-otp", 3, "ngModel", "ngModelChange"], ["type", "submit", 1, "sp-btn", "sp-btn-primary", 3, "disabled"], ["type", "button", 1, "sp-btn", "sp-btn-secondary", 3, "click"], [1, "sp-qr-wrap"], ["alt", "Authenticator QR code", 1, "sp-qr-img", 3, "src"], ["role", "region", "aria-label", "One-time recovery codes", 1, "sp-recovery-reveal"], [1, "sp-recovery-header"], [1, "sp-recovery-actions"], ["type", "button", 1, "sp-btn", "sp-btn-primary", "sp-btn-sm", 3, "click"], [1, "sp-recovery-grid"], ["class", "sp-recovery-code sp-mono", 4, "ngFor", "ngForOf"], [1, "sp-recovery-code", "sp-mono"], [1, "sp-mfa-enrolled"], [1, "sp-meta-list"], [1, "sp-meta-item"], [1, "sp-mfa-actions"], ["class", "sp-regenerate-form", 3, "ngSubmit", 4, "ngIf"], [1, "sp-regenerate-form", 3, "ngSubmit"], ["for", "totp-regen-code", 1, "sp-label"], ["id", "totp-regen-code", "type", "text", "name", "regenerateCode", "inputmode", "numeric", "autocomplete", "one-time-code", "maxlength", "6", "placeholder", "123456", 1, "sp-input", "sp-input-otp", 3, "ngModel", "ngModelChange"], [1, "sp-dialog-field"], ["for", "dialog-totp-code", 1, "sp-label"], ["id", "dialog-totp-code", "type", "text", "name", "dialogTotpCode", "inputmode", "numeric", "autocomplete", "one-time-code", "maxlength", "6", "placeholder", "123456", 1, "sp-input", "sp-input-otp", 3, "ngModel", "ngModelChange"]],
    template: function SecurityPortalComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "header", 2)(3, "div", 3)(4, "span", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5, "Account Security");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "h1", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, "Security Portal");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](8, SecurityPortalComponent_p_8_Template, 2, 1, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "div", 7)(10, "button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_Template_button_click_10_listener() {
          return ctx.toggleColorScheme();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](12, SecurityPortalComponent_div_12_Template, 5, 2, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](13, SecurityPortalComponent_section_13_Template, 5, 0, "section", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](14, SecurityPortalComponent_ng_container_14_Template, 59, 28, "ng-container", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](15, "dialog", 12, 13);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("close", function SecurityPortalComponent_Template_dialog_close_15_listener() {
          return ctx.onDialogClose();
        })("cancel", function SecurityPortalComponent_Template_dialog_cancel_15_listener($event) {
          return ctx.onDialogCancel($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](17, "div", 14)(18, "h2", 15);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](19);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](20, "p", 16);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](21);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](22, SecurityPortalComponent_div_22_Template, 4, 1, "div", 17);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](23, SecurityPortalComponent_div_23_Template, 2, 1, "div", 18);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](24, "div", 19)(25, "button", 20);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_Template_button_click_25_listener() {
          return ctx.closeConfirmDialog();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](26, " Cancel ");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](27, "button", 21);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SecurityPortalComponent_Template_button_click_27_listener() {
          return ctx.confirmDialogAction();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](28);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("sp-theme-dark", ctx.colorScheme === "dark")("sp-theme-light", ctx.colorScheme === "light");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.sessionToken);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("aria-label", ctx.colorScheme === "dark" ? "Switch to light theme" : "Switch to dark theme");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx.colorScheme === "dark" ? "Light mode" : "Dark mode", " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.bannerMessage);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx.sessionToken);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.sessionToken);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.dialogTitle);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.dialogDescription);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.dialogMode === "disable-totp");
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.dialogError);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx.dialogBusy);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵclassProp"]("sp-btn-danger", ctx.dialogDanger)("sp-btn-primary", !ctx.dialogDanger);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", !ctx.canSubmitDialogConfirm);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx.dialogBusy ? "Processing..." : ctx.dialogConfirmLabel, " ");
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_10__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_11__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_11__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgForm],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n  min-height: 100vh;\n  \n  --sp-bg: #f8fafc;\n  --sp-surface: #ffffff;\n  --sp-surface-subtle: #f1f5f9;\n  --sp-text: #0f172a;\n  --sp-text-muted: #475569;\n  --sp-border: #64748b;\n  --sp-border-subtle: #cbd5e1;\n  --sp-accent: #1d4ed8;\n  --sp-accent-hover: #1e40af;\n  --sp-accent-contrast: #ffffff;\n  --sp-danger: #b91c1c;\n  --sp-danger-hover: #991b1b;\n  --sp-danger-contrast: #ffffff;\n  --sp-danger-bg: #fef2f2;\n  --sp-danger-text: #991b1b;\n  --sp-danger-border: #b91c1c;\n  --sp-success-bg: #ecfdf5;\n  --sp-success-text: #065f46;\n  --sp-success-border: #047857;\n  --sp-warn-bg: #fffbeb;\n  --sp-warn-text: #92400e;\n  --sp-warn-border: #b45309;\n  --sp-info-bg: #eff6ff;\n  --sp-info-text: #1e3a8a;\n  --sp-info-border: #1d4ed8;\n  --sp-focus: #1d4ed8;\n  --sp-backdrop: rgba(15, 23, 42, 0.58);\n}\n\n@media (prefers-color-scheme: dark) {\n  [_nghost-%COMP%] {\n    --sp-bg: #0b1120;\n    --sp-surface: #111827;\n    --sp-surface-subtle: #1e293b;\n    --sp-text: #f8fafc;\n    --sp-text-muted: #cbd5e1;\n    --sp-border: #94a3b8;\n    --sp-border-subtle: #334155;\n    --sp-accent: #2563eb;\n    --sp-accent-hover: #3b82f6;\n    --sp-accent-contrast: #ffffff;\n    --sp-danger: #dc2626;\n    --sp-danger-hover: #ef4444;\n    --sp-danger-contrast: #ffffff;\n    --sp-danger-bg: #450a0a;\n    --sp-danger-text: #fecaca;\n    --sp-danger-border: #f87171;\n    --sp-success-bg: #052e16;\n    --sp-success-text: #a7f3d0;\n    --sp-success-border: #34d399;\n    --sp-warn-bg: #451a03;\n    --sp-warn-text: #fde68a;\n    --sp-warn-border: #fbbf24;\n    --sp-info-bg: #172554;\n    --sp-info-text: #bfdbfe;\n    --sp-info-border: #60a5fa;\n    --sp-focus: #60a5fa;\n    --sp-backdrop: rgba(2, 6, 23, 0.72);\n  }\n}\nbody.light[_nghost-%COMP%], body.light   [_nghost-%COMP%], html.light[_nghost-%COMP%], html.light   [_nghost-%COMP%] {\n  --sp-bg: #f8fafc;\n  --sp-surface: #ffffff;\n  --sp-surface-subtle: #f1f5f9;\n  --sp-text: #0f172a;\n  --sp-text-muted: #475569;\n  --sp-border: #64748b;\n  --sp-border-subtle: #cbd5e1;\n  --sp-accent: #1d4ed8;\n  --sp-accent-hover: #1e40af;\n  --sp-accent-contrast: #ffffff;\n  --sp-danger: #b91c1c;\n  --sp-danger-hover: #991b1b;\n  --sp-danger-contrast: #ffffff;\n  --sp-danger-bg: #fef2f2;\n  --sp-danger-text: #991b1b;\n  --sp-danger-border: #b91c1c;\n  --sp-success-bg: #ecfdf5;\n  --sp-success-text: #065f46;\n  --sp-success-border: #047857;\n  --sp-warn-bg: #fffbeb;\n  --sp-warn-text: #92400e;\n  --sp-warn-border: #b45309;\n  --sp-info-bg: #eff6ff;\n  --sp-info-text: #1e3a8a;\n  --sp-info-border: #1d4ed8;\n  --sp-focus: #1d4ed8;\n  --sp-backdrop: rgba(15, 23, 42, 0.58);\n}\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%], .sp-theme-dark[_ngcontent-%COMP%] {\n  --sp-bg: #0b1120;\n  --sp-surface: #111827;\n  --sp-surface-subtle: #1e293b;\n  --sp-text: #f8fafc;\n  --sp-text-muted: #cbd5e1;\n  --sp-border: #94a3b8;\n  --sp-border-subtle: #334155;\n  --sp-accent: #2563eb;\n  --sp-accent-hover: #3b82f6;\n  --sp-accent-contrast: #ffffff;\n  --sp-danger: #dc2626;\n  --sp-danger-hover: #ef4444;\n  --sp-danger-contrast: #ffffff;\n  --sp-danger-bg: #450a0a;\n  --sp-danger-text: #fecaca;\n  --sp-danger-border: #f87171;\n  --sp-success-bg: #052e16;\n  --sp-success-text: #a7f3d0;\n  --sp-success-border: #34d399;\n  --sp-warn-bg: #451a03;\n  --sp-warn-text: #fde68a;\n  --sp-warn-border: #fbbf24;\n  --sp-info-bg: #172554;\n  --sp-info-text: #bfdbfe;\n  --sp-info-border: #60a5fa;\n  --sp-focus: #60a5fa;\n  --sp-backdrop: rgba(2, 6, 23, 0.72);\n}\n\n.sp-theme-light[_ngcontent-%COMP%] {\n  --sp-bg: #f8fafc;\n  --sp-surface: #ffffff;\n  --sp-surface-subtle: #f1f5f9;\n  --sp-text: #0f172a;\n  --sp-text-muted: #475569;\n  --sp-border: #64748b;\n  --sp-border-subtle: #cbd5e1;\n  --sp-accent: #1d4ed8;\n  --sp-accent-hover: #1e40af;\n  --sp-accent-contrast: #ffffff;\n  --sp-danger: #b91c1c;\n  --sp-danger-hover: #991b1b;\n  --sp-danger-contrast: #ffffff;\n  --sp-danger-bg: #fef2f2;\n  --sp-danger-text: #991b1b;\n  --sp-danger-border: #b91c1c;\n  --sp-success-bg: #ecfdf5;\n  --sp-success-text: #065f46;\n  --sp-success-border: #047857;\n  --sp-warn-bg: #fffbeb;\n  --sp-warn-text: #92400e;\n  --sp-warn-border: #b45309;\n  --sp-info-bg: #eff6ff;\n  --sp-info-text: #1e3a8a;\n  --sp-info-border: #1d4ed8;\n  --sp-focus: #1d4ed8;\n  --sp-backdrop: rgba(15, 23, 42, 0.58);\n}\n\n.sp-shell[_ngcontent-%COMP%] {\n  min-height: 100vh;\n  background: var(--sp-bg);\n  color: var(--sp-text);\n  padding: 2rem 1rem 3rem;\n}\n\n.sp-container[_ngcontent-%COMP%] {\n  max-width: 60rem;\n  margin: 0 auto;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n\n.sp-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n\n.sp-eyebrow[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.75rem;\n  font-weight: 600;\n  letter-spacing: 0.06em;\n  text-transform: uppercase;\n  color: var(--sp-text-muted);\n}\n\n.sp-title[_ngcontent-%COMP%] {\n  margin: 0.125rem 0 0;\n  font-size: 1.625rem;\n  font-weight: 700;\n  line-height: 1.2;\n  color: var(--sp-text);\n}\n\n.sp-subtitle[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  font-size: 0.875rem;\n  color: var(--sp-text-muted);\n}\n\n.sp-section-heading[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.125rem;\n  font-weight: 600;\n  color: var(--sp-text);\n}\n\n.sp-subsection-heading[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.9375rem;\n  font-weight: 600;\n  color: var(--sp-text);\n}\n\n.sp-muted[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  font-size: 0.875rem;\n  color: var(--sp-text-muted);\n}\n\n.sp-text-sm[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n}\n\n.sp-mono[_ngcontent-%COMP%] {\n  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n}\n\n.sp-sr-only[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip-path: inset(50%);\n  white-space: nowrap;\n  border: 0;\n}\n\n\n\n\n.sp-tablist-wrap[_ngcontent-%COMP%] {\n  border-block-end: 1px solid var(--sp-border-subtle);\n}\n\n.sp-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: nowrap;\n  overflow-x: auto;\n  gap: 0.25rem;\n  scrollbar-width: thin;\n}\n\n.sp-tab[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1rem;\n  background: transparent;\n  border: 0;\n  border-block-end: 3px solid transparent;\n  color: var(--sp-text-muted);\n  font-size: 0.9375rem;\n  font-weight: 500;\n  white-space: nowrap;\n  cursor: pointer;\n}\n\n.sp-tab[_ngcontent-%COMP%]:hover {\n  color: var(--sp-text);\n}\n\n.sp-tab[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--sp-focus);\n  outline-offset: -2px;\n  border-radius: 0.25rem 0.25rem 0 0;\n}\n\n.sp-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--sp-text);\n  font-weight: 600;\n  border-block-end-color: var(--sp-accent);\n}\n\n@media (forced-colors: active) {\n  .sp-tab[aria-selected=true][_ngcontent-%COMP%] {\n    border-block-end-color: Highlight;\n    color: Highlight;\n  }\n}\n.sp-tab-count[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-width: 1.375rem;\n  padding: 0.0625rem 0.4375rem;\n  border-radius: 9999px;\n  background: var(--sp-surface-subtle);\n  border: 1px solid var(--sp-border);\n  color: var(--sp-text);\n  font-size: 0.75rem;\n  font-weight: 600;\n}\n\n.sp-panel[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--sp-focus);\n  outline-offset: 4px;\n  border-radius: 0.75rem;\n}\n\n\n\n\n.sp-card[_ngcontent-%COMP%] {\n  background: var(--sp-surface);\n  border: 1px solid var(--sp-border-subtle);\n  border-radius: 1rem;\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1.25rem;\n}\n\n.sp-card-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n\n.sp-alert[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  padding: 0.75rem 1rem;\n  border-radius: 0.75rem;\n  font-size: 0.875rem;\n  border: 1px solid var(--sp-info-border);\n  background: var(--sp-info-bg);\n  color: var(--sp-info-text);\n}\n\n.sp-alert[data-tone=success][_ngcontent-%COMP%] {\n  border-color: var(--sp-success-border);\n  background: var(--sp-success-bg);\n  color: var(--sp-success-text);\n}\n\n.sp-alert[data-tone=error][_ngcontent-%COMP%] {\n  border-color: var(--sp-danger-border);\n  background: var(--sp-danger-bg);\n  color: var(--sp-danger-text);\n}\n\n.sp-alert-dismiss[_ngcontent-%COMP%] {\n  background: transparent;\n  border: 1px solid currentColor;\n  border-radius: 0.375rem;\n  color: inherit;\n  font-size: 0.75rem;\n  font-weight: 600;\n  padding: 0.25rem 0.5rem;\n  cursor: pointer;\n}\n\n.sp-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.375rem;\n  padding: 0.5625rem 1rem;\n  border-radius: 0.625rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  line-height: 1.25;\n  border: 1px solid transparent;\n  cursor: pointer;\n}\n\n.sp-btn[_ngcontent-%COMP%]:focus-visible, .sp-input[_ngcontent-%COMP%]:focus-visible, .sp-alert-dismiss[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--sp-focus);\n  outline-offset: 2px;\n}\n\n.sp-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n\n.sp-btn-sm[_ngcontent-%COMP%] {\n  padding: 0.375rem 0.75rem;\n  font-size: 0.8125rem;\n}\n\n.sp-btn-primary[_ngcontent-%COMP%] {\n  background: var(--sp-accent);\n  color: var(--sp-accent-contrast);\n}\n\n.sp-btn-primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--sp-accent-hover);\n}\n\n.sp-btn-secondary[_ngcontent-%COMP%] {\n  background: var(--sp-surface);\n  color: var(--sp-text);\n  border-color: var(--sp-border);\n}\n\n.sp-btn-secondary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--sp-surface-subtle);\n}\n\n.sp-btn-danger[_ngcontent-%COMP%] {\n  background: var(--sp-danger);\n  color: var(--sp-danger-contrast);\n}\n\n.sp-btn-danger[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: var(--sp-danger-hover);\n}\n\n.sp-input[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 0.5625rem 0.75rem;\n  border-radius: 0.625rem;\n  border: 1px solid var(--sp-border);\n  background: var(--sp-surface);\n  color: var(--sp-text);\n  font-size: 0.875rem;\n}\n\n.sp-input-sm[_ngcontent-%COMP%] {\n  padding: 0.375rem 0.625rem;\n  font-size: 0.8125rem;\n}\n\n.sp-input-otp[_ngcontent-%COMP%] {\n  max-width: 10rem;\n  text-align: center;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n  font-size: 1rem;\n  letter-spacing: 0.16em;\n}\n\n.sp-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--sp-text);\n  margin-block-end: 0.5rem;\n}\n\n.sp-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.1875rem 0.5625rem;\n  border-radius: 9999px;\n  font-size: 0.75rem;\n  font-weight: 600;\n  border: 1px solid transparent;\n}\n\n.sp-badge-neutral[_ngcontent-%COMP%] {\n  background: var(--sp-surface-subtle);\n  color: var(--sp-text);\n  border-color: var(--sp-border);\n}\n\n.sp-badge-success[_ngcontent-%COMP%] {\n  background: var(--sp-success-bg);\n  color: var(--sp-success-text);\n  border-color: var(--sp-success-border);\n}\n\n.sp-badge-warn[_ngcontent-%COMP%] {\n  background: var(--sp-warn-bg);\n  color: var(--sp-warn-text);\n  border-color: var(--sp-warn-border);\n}\n\n.sp-loading[_ngcontent-%COMP%], .sp-empty-state[_ngcontent-%COMP%] {\n  padding: 1.5rem 1rem;\n  text-align: center;\n  font-size: 0.875rem;\n  color: var(--sp-text-muted);\n  border: 1px dashed var(--sp-border);\n  border-radius: 0.75rem;\n}\n\n\n\n\n.sp-table-region[_ngcontent-%COMP%] {\n  container-type: inline-size;\n  container-name: sessions-region;\n  width: 100%;\n  overflow-x: auto;\n  border-radius: 0.75rem;\n}\n\n.sp-table-region[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--sp-focus);\n  outline-offset: 2px;\n}\n\n.sp-sessions-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  text-align: start;\n  font-size: 0.875rem;\n}\n\n.sp-sessions-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 0.75rem 0.875rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--sp-text-muted);\n  background: var(--sp-surface-subtle);\n  border-block-end: 1px solid var(--sp-border);\n}\n\n.sp-sessions-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.875rem;\n  border-block-end: 1px solid var(--sp-border-subtle);\n  vertical-align: middle;\n}\n\n.sp-device-cell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 0.5rem;\n}\n\n.sp-device-title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--sp-text);\n}\n\n@container sessions-region (width < 600px) {\n  .sp-sessions-table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%] {\n    position: absolute;\n    width: 1px;\n    height: 1px;\n    overflow: hidden;\n    clip-path: inset(50%);\n    white-space: nowrap;\n  }\n  .sp-sessions-table[_ngcontent-%COMP%], .sp-sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%] {\n    display: block;\n    width: 100%;\n  }\n  .sp-sessions-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    gap: 0.75rem;\n  }\n  .sp-sessions-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n    display: block;\n    border: 1px solid var(--sp-border);\n    border-radius: 0.75rem;\n    padding: 0.75rem 1rem;\n    background: var(--sp-surface);\n  }\n  .sp-sessions-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n    display: flex;\n    align-items: center;\n    justify-content: space-between;\n    gap: 0.75rem;\n    padding: 0.4375rem 0;\n    border-block-end: 1px solid var(--sp-border-subtle);\n    text-align: end;\n  }\n  .sp-sessions-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:last-child {\n    border-block-end: 0;\n    padding-block-end: 0;\n  }\n  .sp-sessions-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]::before {\n    content: attr(data-label);\n    font-size: 0.75rem;\n    font-weight: 600;\n    color: var(--sp-text-muted);\n    text-align: start;\n    flex: 0 0 auto;\n  }\n}\n\n\n\n.sp-add-passkey-bar[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n}\n\n.sp-add-passkey-bar[_ngcontent-%COMP%]   .sp-input[_ngcontent-%COMP%] {\n  flex: 1 1 16rem;\n}\n\n.sp-passkey-list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n\n.sp-passkey-item[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n  padding: 1rem;\n  border: 1px solid var(--sp-border-subtle);\n  border-radius: 0.875rem;\n  background: var(--sp-surface-subtle);\n}\n\n.sp-passkey-main[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 0.875rem;\n  flex: 1 1 18rem;\n}\n\n.sp-provider-icon[_ngcontent-%COMP%] {\n  width: 2.25rem;\n  height: 2.25rem;\n  border-radius: 0.625rem;\n  background: var(--sp-surface);\n  border: 1px solid var(--sp-border);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  color: var(--sp-text);\n  flex: 0 0 auto;\n}\n\n.sp-provider-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 1.25rem;\n  height: 1.25rem;\n}\n\n.sp-passkey-details[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.375rem;\n  min-width: 0;\n  flex: 1 1 auto;\n}\n\n.sp-passkey-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n\n.sp-passkey-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--sp-text);\n}\n\n.sp-passkey-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.375rem;\n  font-size: 0.8125rem;\n  color: var(--sp-text-muted);\n}\n\n.sp-passkey-actions[_ngcontent-%COMP%], .sp-rename-form[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n}\n\n\n\n\n.sp-mfa-badges[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.5rem;\n}\n\n.sp-mfa-cta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n\n.sp-enroll-box[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n  border-radius: 0.875rem;\n  border: 1px solid var(--sp-border-subtle);\n  background: var(--sp-surface-subtle);\n}\n\n.sp-enroll-grid[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 1.5rem;\n  flex-wrap: wrap;\n}\n\n.sp-qr-wrap[_ngcontent-%COMP%] {\n  padding: 0.75rem;\n  background: #ffffff;\n  border-radius: 0.75rem;\n  border: 1px solid var(--sp-border);\n  flex: 0 0 auto;\n}\n\n.sp-qr-img[_ngcontent-%COMP%] {\n  display: block;\n  width: 11rem;\n  height: 11rem;\n}\n\n.sp-enroll-instructions[_ngcontent-%COMP%] {\n  flex: 1 1 18rem;\n  display: flex;\n  flex-direction: column;\n  gap: 0.875rem;\n}\n\n.sp-secret-box[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 0.75rem;\n  flex-wrap: wrap;\n  padding: 0.625rem 0.875rem;\n  border-radius: 0.625rem;\n  border: 1px solid var(--sp-border);\n  background: var(--sp-surface);\n}\n\n.sp-secret-code[_ngcontent-%COMP%] {\n  font-size: 0.875rem;\n  word-break: break-all;\n}\n\n.sp-verify-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.625rem;\n}\n\n.sp-recovery-reveal[_ngcontent-%COMP%] {\n  padding: 1.25rem;\n  border-radius: 0.875rem;\n  border: 1px solid var(--sp-warn-border);\n  background: var(--sp-warn-bg);\n  color: var(--sp-warn-text);\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n.sp-recovery-reveal[_ngcontent-%COMP%]   .sp-subsection-heading[_ngcontent-%COMP%], .sp-recovery-reveal[_ngcontent-%COMP%]   .sp-muted[_ngcontent-%COMP%] {\n  color: var(--sp-warn-text);\n}\n\n.sp-recovery-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 1rem;\n  flex-wrap: wrap;\n}\n\n.sp-recovery-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  flex-wrap: wrap;\n}\n\n.sp-recovery-grid[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(8.5rem, 1fr));\n  gap: 0.5rem;\n}\n\n.sp-recovery-code[_ngcontent-%COMP%] {\n  padding: 0.5rem 0.625rem;\n  border-radius: 0.5rem;\n  background: var(--sp-surface);\n  color: var(--sp-text);\n  border: 1px solid var(--sp-border);\n  text-align: center;\n  font-size: 0.875rem;\n  font-weight: 600;\n}\n\n.sp-mfa-enrolled[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n.sp-meta-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 1.5rem;\n  margin: 0;\n}\n\n.sp-meta-item[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  font-weight: 600;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--sp-text-muted);\n}\n\n.sp-meta-item[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  font-size: 0.875rem;\n  font-weight: 500;\n  color: var(--sp-text);\n}\n\n.sp-mfa-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 0.75rem;\n}\n\n.sp-regenerate-form[_ngcontent-%COMP%] {\n  padding: 1rem;\n  border-radius: 0.75rem;\n  border: 1px solid var(--sp-border);\n  background: var(--sp-surface-subtle);\n}\n\n\n\n\ndialog.sp-dialog[_ngcontent-%COMP%] {\n  margin: auto;\n  padding: 0;\n  border: 1px solid var(--sp-border);\n  border-radius: 1rem;\n  background: var(--sp-surface);\n  color: var(--sp-text);\n  max-width: 28rem;\n  width: calc(100% - 2rem);\n  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.28);\n}\n\ndialog.sp-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\n\ndialog.sp-dialog[_ngcontent-%COMP%]::backdrop {\n  background: var(--sp-backdrop);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n\n.sp-dialog-body[_ngcontent-%COMP%] {\n  padding: 1.5rem;\n  display: flex;\n  flex-direction: column;\n  gap: 1rem;\n}\n\n.sp-dialog-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 1.125rem;\n  font-weight: 600;\n  color: var(--sp-text);\n}\n\n.sp-dialog-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 0.875rem;\n  color: var(--sp-text-muted);\n  line-height: 1.5;\n}\n\n.sp-dialog-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 0.625rem;\n  margin-top: 0.25rem;\n}"]
  });
}


/***/ }),

/***/ 3827:
/*!*************************************************************!*\
  !*** ./src/app/modules/account/security/security.routes.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _security_portal_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./security-portal.component */ 92287);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  path: "",
  component: _security_portal_component__WEBPACK_IMPORTED_MODULE_0__.SecurityPortalComponent
}]);

/***/ })

}]);