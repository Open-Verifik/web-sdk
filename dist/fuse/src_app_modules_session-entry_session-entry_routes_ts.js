"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_session-entry_session-entry_routes_ts"],{

/***/ 27574:
/*!******************************************************************!*\
  !*** ./src/app/modules/session-entry/session-entry.component.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SessionEntryComponent: () => (/* binding */ SessionEntryComponent)
/* harmony export */ });
/* harmony import */ var _workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 10467);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/progress-spinner */ 9183);
/* harmony import */ var app_core_validation__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! app/core/validation */ 61102);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! environments/environment */ 45312);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 54843);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 7901);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 21626);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var app_core_embed_verifik_embed_bridge_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! app/core/embed/verifik-embed-bridge.service */ 61741);













function SessionEntryComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "mat-spinner", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "p", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3, "Initializing verification session...");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("diameter", 40);
  }
}
function SessionEntryComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 6)(1, "h2", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "Session unavailable");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r1.errorMessage);
  }
}
class SessionEntryComponent {
  constructor(_route, _router, _http, _transloco, _embedBridge) {
    this._route = _route;
    this._router = _router;
    this._http = _http;
    this._transloco = _transloco;
    this._embedBridge = _embedBridge;
    this.errorMessage = null;
  }
  ngOnInit() {
    var _this = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const query = _this._route.snapshot.queryParamMap;
      const parsedEntry = (0,app_core_validation__WEBPACK_IMPORTED_MODULE_1__.parseSessionEntry)({
        sessionToken: _this._route.snapshot.paramMap.get("sessionToken") || "",
        embed: query.get("embed"),
        mode: query.get("mode"),
        parentOrigin: query.get("parentOrigin"),
        locale: query.get("locale"),
        style: query.get("style")
      });
      if (parsedEntry.success !== true) {
        const missingToken = !(_this._route.snapshot.paramMap.get("sessionToken") || "").trim();
        _this.errorMessage = missingToken ? "Missing session token." : "This verification link is invalid or has expired.";
        return;
      }
      const sessionToken = parsedEntry.data.sessionToken;
      const modeParam = (parsedEntry.data.embed || parsedEntry.data.mode || "").trim().toLowerCase();
      const parentOrigin = parsedEntry.data.parentOrigin;
      try {
        const apiBase = (environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.apiUrl || "").replace(/\/+$/, "");
        const res = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.firstValueFrom)(_this._http.get(`${apiBase}/v3/sessions/public/${encodeURIComponent(sessionToken)}`));
        const session = res?.data;
        if (!session?.target_route) {
          throw new Error("Invalid session configuration.");
        }
        const isEmbedded = modeParam === "modal" || modeParam === "inline" || modeParam === "webview" || modeParam === "1" || modeParam === "true" || _this._embedBridge.isEmbedded;
        const mode = modeParam === "inline" ? "inline" : modeParam === "webview" ? "webview" : isEmbedded ? "modal" : "redirect";
        _this._embedBridge.setContext({
          embedded: isEmbedded,
          mode,
          sessionToken,
          sessionId: session.session_id,
          parentOrigin: parentOrigin || session.allowed_origins?.[0] || null,
          vendorData: session.vendor_data || null,
          locale: session.locale || parsedEntry.data.locale || null
        });
        const locale = session.locale || parsedEntry.data.locale;
        if (locale) {
          _this._transloco.setActiveLang(locale);
        }
        _this._embedBridge.emit("verifik:ready", {
          sessionId: session.session_id,
          flowType: session.flow_type,
          projectId: session.project_id,
          projectFlowId: session.project_flow_id
        });
        const forwardParams = {};
        if (isEmbedded) forwardParams["embed"] = mode;
        if (parentOrigin) forwardParams["parentOrigin"] = parentOrigin;
        if (locale) forwardParams["locale"] = locale;
        const style = parsedEntry.data.style;
        if (style) forwardParams["style"] = style;
        yield _this._router.navigate([session.target_route], {
          queryParams: forwardParams,
          replaceUrl: true
        });
      } catch (err) {
        const msg = err?.error?.message || err?.message || "This verification link is invalid or has expired.";
        _this.errorMessage = msg;
        _this._embedBridge.emit("verifik:error", {
          code: err?.error?.code || "SESSION_BOOTSTRAP_FAILED",
          message: msg
        });
      }
    })();
  }
  static #_ = this.ɵfac = function SessionEntryComponent_Factory(t) {
    return new (t || SessionEntryComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_8__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](app_core_embed_verifik_embed_bridge_service__WEBPACK_IMPORTED_MODULE_3__.VerifikEmbedBridgeService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: SessionEntryComponent,
    selectors: [["app-session-entry"]],
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵStandaloneFeature"]],
    decls: 3,
    vars: 2,
    consts: [[1, "flex", "min-h-screen", "w-full", "items-center", "justify-center", "bg-white", "p-6", "text-center"], ["class", "flex flex-col items-center gap-4", 4, "ngIf"], ["class", "max-w-md rounded-xl border border-red-200 bg-red-50 p-6", 4, "ngIf"], [1, "flex", "flex-col", "items-center", "gap-4"], [3, "diameter"], [1, "text-sm", "text-slate-600"], [1, "max-w-md", "rounded-xl", "border", "border-red-200", "bg-red-50", "p-6"], [1, "mb-2", "text-base", "font-semibold", "text-red-800"], [1, "text-sm", "text-red-700"]],
    template: function SessionEntryComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, SessionEntryComponent_div_1_Template, 4, 1, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](2, SessionEntryComponent_div_2_Template, 5, 1, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.errorMessage);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.errorMessage);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_9__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_9__.NgIf, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_10__.MatProgressSpinnerModule, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_10__.MatProgressSpinner],
    encapsulation: 2
  });
}


/***/ }),

/***/ 68883:
/*!***************************************************************!*\
  !*** ./src/app/modules/session-entry/session-entry.routes.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _session_entry_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./session-entry.component */ 27574);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  path: ":sessionToken",
  component: _session_entry_component__WEBPACK_IMPORTED_MODULE_0__.SessionEntryComponent
}]);

/***/ })

}]);