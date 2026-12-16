"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["common"],{

/***/ 84069:
/*!*************************************************************!*\
  !*** ./src/app/core/services/biometric-security.service.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BiometricSecurityService: () => (/* binding */ BiometricSecurityService)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @simplewebauthn/browser */ 80356);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34587);



class BiometricSecurityService {
  /**
   * Checks whether the current browser supports WebAuthn / FIDO2 passkeys.
   */
  isPasskeySupported() {
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.browserSupportsWebAuthn)();
    })();
  }
  /**
   * Checks whether browser Conditional UI (passkey autofill) is supported.
   */
  isConditionalUiSupported() {
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!(0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.browserSupportsWebAuthn)()) return false;
      try {
        return yield (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.browserSupportsWebAuthnAutofill)();
      } catch {
        return false;
      }
    })();
  }
  /**
   * Creates a new FIDO2 credential using server-issued registration options.
   */
  startRegistration(optionsJSON) {
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.startRegistration)({
        optionsJSON
      });
    })();
  }
  /**
   * Authenticates with a FIDO2 credential using server-issued authentication options.
   */
  startAuthentication(optionsJSON, useBrowserAutofill = false) {
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      return (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.startAuthentication)({
        optionsJSON,
        useBrowserAutofill
      });
    })();
  }
  /**
   * Cancels any pending background Conditional UI or WebAuthn ceremony.
   */
  cancelPendingCeremony() {
    _simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.WebAuthnAbortService.cancelCeremony();
  }
  static #_ = this.ɵfac = function BiometricSecurityService_Factory(t) {
    return new (t || BiometricSecurityService)();
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: BiometricSecurityService,
    factory: BiometricSecurityService.ɵfac,
    providedIn: "root"
  });
}


/***/ }),

/***/ 8346:
/*!*****************************************************!*\
  !*** ./src/app/core/services/passkey-v3.service.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PasskeyV3Service: () => (/* binding */ PasskeyV3Service)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 19956);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 82201);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34587);






class PasskeyV3Service {
  constructor(_http) {
    this._http = _http;
    this._baseUrl = `${environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiUrl}/v3/passkeys`;
  }
  _authHeaders(token, stepUpProof) {
    const headers = {
      Authorization: `Bearer ${token}`
    };
    const trimmedProof = (stepUpProof || "").trim();
    if (trimmedProof) {
      headers["x-step-up-proof"] = trimmedProof;
    }
    return new _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpHeaders(headers);
  }
  getAuthenticationOptions(payload) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.firstValueFrom)(this._http.post(`${this._baseUrl}/authenticate/options`, payload));
  }
  verifyAuthentication(payload) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.firstValueFrom)(this._http.post(`${this._baseUrl}/authenticate/verify`, payload));
  }
  getRegistrationOptions(token, deviceName, stepUpProof) {
    const trimmedProof = (stepUpProof || "").trim();
    const body = {};
    if (deviceName) body.deviceName = deviceName;
    if (trimmedProof) body.stepUpProof = trimmedProof;
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.firstValueFrom)(this._http.post(`${this._baseUrl}/register/options`, body, {
      headers: this._authHeaders(token, trimmedProof)
    }));
  }
  verifyRegistration(token, payload, stepUpProof) {
    const trimmedProof = (stepUpProof || payload?.stepUpProof || "").trim();
    const body = {
      ...payload,
      ...(trimmedProof ? {
        stepUpProof: trimmedProof
      } : {})
    };
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.firstValueFrom)(this._http.post(`${this._baseUrl}/register/verify`, body, {
      headers: this._authHeaders(token, trimmedProof)
    }));
  }
  listMyPasskeys(token) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.firstValueFrom)(this._http.get(`${this._baseUrl}`, {
      headers: this._authHeaders(token)
    }));
  }
  listCredentials(token) {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const res = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.firstValueFrom)(_this._http.get(`${_this._baseUrl}`, {
        headers: _this._authHeaders(token)
      }));
      const nested = res?.data && !Array.isArray(res.data) ? res.data : null;
      const credentials = Array.isArray(res?.credentials) ? res.credentials : Array.isArray(nested?.credentials) ? nested.credentials : Array.isArray(res?.data) ? res.data : [];
      const rpId = String(res?.rpId || nested?.rpId || credentials[0]?.rpId || "").trim();
      const userId = String(res?.userId || nested?.userId || "").trim();
      const rawBiometric = res?.hasVerifiedBiometric ?? nested?.hasVerifiedBiometric;
      return {
        rpId,
        userId,
        credentials,
        total: typeof res?.total === "number" ? res.total : credentials.length,
        ...(rawBiometric !== undefined ? {
          hasVerifiedBiometric: Boolean(rawBiometric)
        } : {})
      };
    })();
  }
  renamePasskey(token, id, nickname) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.firstValueFrom)(this._http.patch(`${environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiUrl}/v3/auth/passkeys/${encodeURIComponent(id)}`, {
      deviceName: nickname,
      nickname
    }, {
      headers: this._authHeaders(token)
    }));
  }
  revokePasskey(token, id, stepUpProof) {
    const trimmedProof = (stepUpProof || "").trim();
    const options = {
      headers: this._authHeaders(token, trimmedProof)
    };
    if (trimmedProof) {
      options.body = {
        stepUpProof: trimmedProof
      };
    }
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.firstValueFrom)(this._http.delete(`${this._baseUrl}/${encodeURIComponent(id)}`, options));
  }
  static #_ = this.ɵfac = function PasskeyV3Service_Factory(t) {
    return new (t || PasskeyV3Service)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
    token: PasskeyV3Service,
    factory: PasskeyV3Service.ɵfac,
    providedIn: "root"
  });
}


/***/ }),

/***/ 78594:
/*!*****************************************************!*\
  !*** ./src/app/core/services/step-up-v3.service.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StepUpV3Service: () => (/* binding */ StepUpV3Service)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 19956);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 82201);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34587);





class StepUpV3Service {
  constructor(_http) {
    this._http = _http;
    this._baseUrl = `${environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/v3/auth/step-up`;
    this._passkeysBaseUrl = `${environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl}/v3/passkeys`;
  }
  _headers(token) {
    return new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }
  _completeChallenge(challengeId, body, token) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._baseUrl}/${encodeURIComponent(challengeId)}/complete`, body, {
      headers: this._headers(token)
    }));
  }
  inspectChallenge(challengeId, token) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.get(`${this._baseUrl}/${encodeURIComponent(challengeId)}/inspect`, {
      headers: this._headers(token)
    }));
  }
  createSelfChallenge(actionType, token) {
    const resolvedToken = (token || "").trim();
    const options = resolvedToken ? {
      headers: this._headers(resolvedToken)
    } : {};
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._baseUrl}/self`, {
      action_type: actionType
    }, options));
  }
  getPasskeyOptions(payload, token) {
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_2__.firstValueFrom)(this._http.post(`${this._passkeysBaseUrl}/authenticate/options`, payload, {
      headers: this._headers(token)
    }));
  }
  completeWithTotp(challengeId, code, token) {
    return this._completeChallenge(challengeId, {
      method: "totp",
      code
    }, token);
  }
  completeWithPasskey(challengeId, passkeyChallengeId, credential, token) {
    return this._completeChallenge(challengeId, {
      method: "passkey",
      passkeyChallengeId,
      credential
    }, token);
  }
  completeWithFaceLiveness(challengeId, image, token) {
    return this._completeChallenge(challengeId, {
      method: "face_liveness",
      image
    }, token);
  }
  completeWithHumanId(challengeId, payload, token) {
    const body = {
      method: "human_id"
    };
    if (payload.image) body.image = payload.image;
    if (payload.humanIdToken) body.humanIdToken = payload.humanIdToken;
    if (payload.qrImageBase64) body.qrImageBase64 = payload.qrImageBase64;
    if (payload.biometricValidationId) body.biometricValidationId = payload.biometricValidationId;
    if (payload.os) body.os = payload.os;
    return this._completeChallenge(challengeId, body, token);
  }
  completeWithKyc(challengeId, payload, token) {
    const body = {
      method: "kyc"
    };
    if (payload.appRegistrationId) body.appRegistrationId = payload.appRegistrationId;
    if (payload.documentValidationId) body.documentValidationId = payload.documentValidationId;
    if (payload.documentNumber) body.documentNumber = payload.documentNumber;
    return this._completeChallenge(challengeId, body, token);
  }
  static #_ = this.ɵfac = function StepUpV3Service_Factory(t) {
    return new (t || StepUpV3Service)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
    token: StepUpV3Service,
    factory: StepUpV3Service.ɵfac,
    providedIn: "root"
  });
}


/***/ }),

/***/ 76486:
/*!*****************************************************************!*\
  !*** ./src/app/modules/auth/sign-up/kyc-country-restriction.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   countryRestrictionEnabled: () => (/* binding */ countryRestrictionEnabled),
/* harmony export */   shouldBlockCountry: () => (/* binding */ shouldBlockCountry)
/* harmony export */ });
/**
 * ISO 3166-1 alpha-2 codes for the English country names a project can list in allowedCountries
 * (same fixed list the API validates against). The geo-gate compares codes first, so a detected
 * "The Netherlands" / NL matches an allowed "Netherlands".
 */
const COUNTRY_CODES = {
  "Afghanistan": "AF",
  "Albania": "AL",
  "Algeria": "DZ",
  "Andorra": "AD",
  "Angola": "AO",
  "Antigua and Barbuda": "AG",
  "Argentina": "AR",
  "Armenia": "AM",
  "Australia": "AU",
  "Austria": "AT",
  "Azerbaijan": "AZ",
  "Bahamas": "BS",
  "Bahrain": "BH",
  "Bangladesh": "BD",
  "Barbados": "BB",
  "Belarus": "BY",
  "Belgium": "BE",
  "Belize": "BZ",
  "Benin": "BJ",
  "Bhutan": "BT",
  "Bolivia": "BO",
  "Bosnia and Herzegovina": "BA",
  "Botswana": "BW",
  "Brazil": "BR",
  "Brunei": "BN",
  "Bulgaria": "BG",
  "Burkina Faso": "BF",
  "Burundi": "BI",
  "Cambodia": "KH",
  "Cameroon": "CM",
  "Canada": "CA",
  "Cape Verde": "CV",
  "Central African Republic": "CF",
  "Chad": "TD",
  "Chile": "CL",
  "China": "CN",
  "Colombia": "CO",
  "Comoros": "KM",
  "Congo": "CG",
  "Costa Rica": "CR",
  "Croatia": "HR",
  "Cuba": "CU",
  "Cyprus": "CY",
  "Czech Republic": "CZ",
  "Denmark": "DK",
  "Djibouti": "DJ",
  "Dominica": "DM",
  "Dominican Republic": "DO",
  "Ecuador": "EC",
  "Egypt": "EG",
  "El Salvador": "SV",
  "Equatorial Guinea": "GQ",
  "Eritrea": "ER",
  "Estonia": "EE",
  "Eswatini": "SZ",
  "Ethiopia": "ET",
  "Fiji": "FJ",
  "Finland": "FI",
  "France": "FR",
  "Gabon": "GA",
  "Gambia": "GM",
  "Georgia": "GE",
  "Germany": "DE",
  "Ghana": "GH",
  "Greece": "GR",
  "Grenada": "GD",
  "Guatemala": "GT",
  "Guinea": "GN",
  "Guinea-Bissau": "GW",
  "Guyana": "GY",
  "Haiti": "HT",
  "Honduras": "HN",
  "Hong Kong": "HK",
  "Hungary": "HU",
  "Iceland": "IS",
  "India": "IN",
  "Indonesia": "ID",
  "Iran": "IR",
  "Iraq": "IQ",
  "Ireland": "IE",
  "Israel": "IL",
  "Italy": "IT",
  "Jamaica": "JM",
  "Japan": "JP",
  "Jordan": "JO",
  "Kazakhstan": "KZ",
  "Kenya": "KE",
  "Kiribati": "KI",
  "Kuwait": "KW",
  "Kyrgyzstan": "KG",
  "Laos": "LA",
  "Latvia": "LV",
  "Lebanon": "LB",
  "Lesotho": "LS",
  "Liberia": "LR",
  "Libya": "LY",
  "Liechtenstein": "LI",
  "Lithuania": "LT",
  "Luxembourg": "LU",
  "Macau": "MO",
  "Madagascar": "MG",
  "Malawi": "MW",
  "Malaysia": "MY",
  "Maldives": "MV",
  "Mali": "ML",
  "Malta": "MT",
  "Marshall Islands": "MH",
  "Mauritania": "MR",
  "Mauritius": "MU",
  "Mexico": "MX",
  "Micronesia": "FM",
  "Moldova": "MD",
  "Monaco": "MC",
  "Mongolia": "MN",
  "Montenegro": "ME",
  "Morocco": "MA",
  "Mozambique": "MZ",
  "Myanmar": "MM",
  "Namibia": "NA",
  "Nauru": "NR",
  "Nepal": "NP",
  "Netherlands": "NL",
  "New Zealand": "NZ",
  "Nicaragua": "NI",
  "Niger": "NE",
  "Nigeria": "NG",
  "North Korea": "KP",
  "North Macedonia": "MK",
  "Norway": "NO",
  "Oman": "OM",
  "Pakistan": "PK",
  "Palau": "PW",
  "Palestine": "PS",
  "Panama": "PA",
  "Papua New Guinea": "PG",
  "Paraguay": "PY",
  "Peru": "PE",
  "Philippines": "PH",
  "Poland": "PL",
  "Portugal": "PT",
  "Puerto Rico": "PR",
  "Qatar": "QA",
  "Romania": "RO",
  "Russia": "RU",
  "Rwanda": "RW",
  "Saint Kitts and Nevis": "KN",
  "Saint Lucia": "LC",
  "Saint Vincent and the Grenadines": "VC",
  "Samoa": "WS",
  "San Marino": "SM",
  "Sao Tome and Principe": "ST",
  "Saudi Arabia": "SA",
  "Senegal": "SN",
  "Serbia": "RS",
  "Seychelles": "SC",
  "Sierra Leone": "SL",
  "Singapore": "SG",
  "Slovakia": "SK",
  "Slovenia": "SI",
  "Solomon Islands": "SB",
  "Somalia": "SO",
  "South Africa": "ZA",
  "South Korea": "KR",
  "South Sudan": "SS",
  "Spain": "ES",
  "Sri Lanka": "LK",
  "Sudan": "SD",
  "Suriname": "SR",
  "Sweden": "SE",
  "Switzerland": "CH",
  "Syria": "SY",
  "Taiwan": "TW",
  "Tajikistan": "TJ",
  "Tanzania": "TZ",
  "Thailand": "TH",
  "Timor-Leste": "TL",
  "Togo": "TG",
  "Tonga": "TO",
  "Trinidad and Tobago": "TT",
  "Tunisia": "TN",
  "Turkey": "TR",
  "Turkmenistan": "TM",
  "Tuvalu": "TV",
  "Uganda": "UG",
  "Ukraine": "UA",
  "United Arab Emirates": "AE",
  "United Kingdom": "GB",
  "United States": "US",
  "Uruguay": "UY",
  "Uzbekistan": "UZ",
  "Vanuatu": "VU",
  "Venezuela": "VE",
  "Vietnam": "VN",
  "Yemen": "YE",
  "Zambia": "ZM",
  "Zimbabwe": "ZW"
};
const CODE_ALIASES = {
  UK: "GB"
};
const normalizeCountry = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase().replace(/\s+/g, " ").replace(/^the /, "");
const NAME_TO_CODE = Object.keys(COUNTRY_CODES).reduce((acc, name) => {
  acc[normalizeCountry(name)] = COUNTRY_CODES[name];
  return acc;
}, {});
const normalizeCode = value => {
  const code = (value || "").trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code)) return "";
  return CODE_ALIASES[code] || code;
};
const codeForName = value => NAME_TO_CODE[normalizeCountry(value || "")] || "";
const countryRestrictionEnabled = allowedCountries => {
  if (!allowedCountries?.length) return false;
  return !allowedCountries.some(country => normalizeCountry(country) === "all");
};
const shouldBlockCountry = (allowedCountries, location) => {
  if (!countryRestrictionEnabled(allowedCountries)) return false;
  const country = location?.country?.trim();
  const detectedCode = normalizeCode(location?.countryCode) || codeForName(country);
  if (!location || location.available === false || !country && !detectedCode) return false;
  const detectedName = country ? normalizeCountry(country) : "";
  return !allowedCountries.some(allowed => {
    const allowedName = normalizeCountry(allowed);
    if (detectedName && allowedName === detectedName) return true;
    const allowedCode = NAME_TO_CODE[allowedName] || (/^[a-z]{2}$/.test(allowedName) ? normalizeCode(allowedName) : "");
    return !!allowedCode && !!detectedCode && allowedCode === detectedCode;
  });
};

/***/ }),

/***/ 44659:
/*!****************************************************************************************************************************!*\
  !*** ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/rxjs/dist/esm/internal/observable/interval.js ***!
  \****************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   interval: () => (/* binding */ interval)
/* harmony export */ });
/* harmony import */ var _scheduler_async__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../scheduler/async */ 55750);
/* harmony import */ var _timer__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./timer */ 88465);


function interval(period = 0, scheduler = _scheduler_async__WEBPACK_IMPORTED_MODULE_0__.asyncScheduler) {
  if (period < 0) {
    period = 0;
  }
  return (0,_timer__WEBPACK_IMPORTED_MODULE_1__.timer)(period, period, scheduler);
}
//# sourceMappingURL=interval.js.map

/***/ }),

/***/ 74689:
/*!**************************************************************************************************************************!*\
  !*** ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/rxjs/dist/esm/internal/operators/timeout.js ***!
  \**************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TimeoutError: () => (/* binding */ TimeoutError),
/* harmony export */   timeout: () => (/* binding */ timeout)
/* harmony export */ });
/* harmony import */ var _scheduler_async__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../scheduler/async */ 55750);
/* harmony import */ var _util_isDate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../util/isDate */ 35249);
/* harmony import */ var _util_lift__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../util/lift */ 37900);
/* harmony import */ var _observable_innerFrom__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../observable/innerFrom */ 93308);
/* harmony import */ var _util_createErrorClass__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../util/createErrorClass */ 70819);
/* harmony import */ var _OperatorSubscriber__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./OperatorSubscriber */ 23694);
/* harmony import */ var _util_executeSchedule__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../util/executeSchedule */ 85563);







const TimeoutError = (0,_util_createErrorClass__WEBPACK_IMPORTED_MODULE_0__.createErrorClass)(_super => function TimeoutErrorImpl(info = null) {
  _super(this);
  this.message = 'Timeout has occurred';
  this.name = 'TimeoutError';
  this.info = info;
});
function timeout(config, schedulerArg) {
  const {
    first,
    each,
    with: _with = timeoutErrorFactory,
    scheduler = schedulerArg !== null && schedulerArg !== void 0 ? schedulerArg : _scheduler_async__WEBPACK_IMPORTED_MODULE_1__.asyncScheduler,
    meta = null
  } = (0,_util_isDate__WEBPACK_IMPORTED_MODULE_2__.isValidDate)(config) ? {
    first: config
  } : typeof config === 'number' ? {
    each: config
  } : config;
  if (first == null && each == null) {
    throw new TypeError('No timeout provided.');
  }
  return (0,_util_lift__WEBPACK_IMPORTED_MODULE_3__.operate)((source, subscriber) => {
    let originalSourceSubscription;
    let timerSubscription;
    let lastValue = null;
    let seen = 0;
    const startTimer = delay => {
      timerSubscription = (0,_util_executeSchedule__WEBPACK_IMPORTED_MODULE_4__.executeSchedule)(subscriber, scheduler, () => {
        try {
          originalSourceSubscription.unsubscribe();
          (0,_observable_innerFrom__WEBPACK_IMPORTED_MODULE_5__.innerFrom)(_with({
            meta,
            lastValue,
            seen
          })).subscribe(subscriber);
        } catch (err) {
          subscriber.error(err);
        }
      }, delay);
    };
    originalSourceSubscription = source.subscribe((0,_OperatorSubscriber__WEBPACK_IMPORTED_MODULE_6__.createOperatorSubscriber)(subscriber, value => {
      timerSubscription === null || timerSubscription === void 0 ? void 0 : timerSubscription.unsubscribe();
      seen++;
      subscriber.next(lastValue = value);
      each > 0 && startTimer(each);
    }, undefined, undefined, () => {
      if (!(timerSubscription === null || timerSubscription === void 0 ? void 0 : timerSubscription.closed)) {
        timerSubscription === null || timerSubscription === void 0 ? void 0 : timerSubscription.unsubscribe();
      }
      lastValue = null;
    }));
    !seen && startTimer(first != null ? typeof first === 'number' ? first : +first - scheduler.now() : each);
  });
}
function timeoutErrorFactory(info) {
  throw new TimeoutError(info);
}
//# sourceMappingURL=timeout.js.map

/***/ })

}]);