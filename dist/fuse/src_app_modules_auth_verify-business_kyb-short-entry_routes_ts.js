"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_auth_verify-business_kyb-short-entry_routes_ts"],{

/***/ 99633:
/*!***************************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/kyb-short-entry.component.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   KybShortEntryComponent: () => (/* binding */ KybShortEntryComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/progress-spinner */ 20213);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 82201);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 54711);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ 19956);










function KybShortEntryComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "mat-spinner", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3, "Opening your verification session...");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("diameter", 40);
  }
}
function KybShortEntryComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 6)(1, "h2", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Verification link unavailable");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.errorMessage);
  }
}
const SHORT_CODE_PATTERN = /^[0-9A-Za-z]{16}$/;
const DEFAULT_ERROR_MESSAGE = "This verification link is invalid or has expired.";
class KybShortEntryComponent {
  constructor(_route, _router, _http) {
    this._route = _route;
    this._router = _router;
    this._http = _http;
    this.errorMessage = null;
  }
  _getApiBase() {
    const raw = (environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiUrl || "").replace(/\/+$/, "");
    if (typeof window !== "undefined" && window.location.protocol === "https:" && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(raw)) {
      return "";
    }
    return raw;
  }
  ngOnInit() {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const code = (_this._route.snapshot.paramMap.get("code") || "").trim();
      if (!SHORT_CODE_PATTERN.test(code)) {
        _this.errorMessage = DEFAULT_ERROR_MESSAGE;
        return;
      }
      try {
        const apiBase = _this._getApiBase();
        const res = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.firstValueFrom)(_this._http.post(`${apiBase}/v2/business-registrations/short-link/redeem`, {
          code
        }));
        if (!res?.success || !res?.data?.targetRoute || !res?.data?.token) {
          _this.errorMessage = res?.message || DEFAULT_ERROR_MESSAGE;
          return;
        }
        const query = _this._route.snapshot.queryParamMap;
        const optionalQueryParams = {};
        const locale = query.get("locale")?.trim();
        if (locale) optionalQueryParams["locale"] = locale;
        const style = query.get("style")?.trim();
        if (style) optionalQueryParams["style"] = style;
        const mergedQueryParams = {
          ...(res.data.queryParams || {}),
          ...optionalQueryParams
        };
        delete mergedQueryParams["token"];
        yield _this._router.navigate([res.data.targetRoute], {
          queryParams: mergedQueryParams,
          state: {
            kybRedeemedToken: res.data.token,
            kybExplicitSession: true
          },
          replaceUrl: true
        });
      } catch (err) {
        _this.errorMessage = err?.error?.message || DEFAULT_ERROR_MESSAGE;
      }
    })();
  }
  static #_ = this.ɵfac = function KybShortEntryComponent_Factory(t) {
    return new (t || KybShortEntryComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HttpClient));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: KybShortEntryComponent,
    selectors: [["app-kyb-short-entry"]],
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
    decls: 3,
    vars: 2,
    consts: [[1, "flex", "min-h-screen", "w-full", "items-center", "justify-center", "bg-white", "p-6", "text-center"], ["class", "flex flex-col items-center gap-4", 4, "ngIf"], ["class", "max-w-md rounded-xl border border-red-200 bg-red-50 p-6", 4, "ngIf"], [1, "flex", "flex-col", "items-center", "gap-4"], [3, "diameter"], [1, "text-sm", "text-slate-600"], [1, "max-w-md", "rounded-xl", "border", "border-red-200", "bg-red-50", "p-6"], [1, "mb-2", "text-base", "font-semibold", "text-red-800"], [1, "text-sm", "text-red-700"]],
    template: function KybShortEntryComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, KybShortEntryComponent_div_1_Template, 4, 1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, KybShortEntryComponent_div_2_Template, 5, 1, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.errorMessage);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.errorMessage);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_7__.MatProgressSpinnerModule, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_7__.MatProgressSpinner],
    encapsulation: 2
  });
}


/***/ }),

/***/ 71422:
/*!************************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/kyb-short-entry.routes.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _kyb_short_entry_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./kyb-short-entry.component */ 99633);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  path: ":code",
  component: _kyb_short_entry_component__WEBPACK_IMPORTED_MODULE_0__.KybShortEntryComponent
}, {
  path: "",
  component: _kyb_short_entry_component__WEBPACK_IMPORTED_MODULE_0__.KybShortEntryComponent
}]);

/***/ })

}]);