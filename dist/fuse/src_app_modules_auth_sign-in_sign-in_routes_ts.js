"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_auth_sign-in_sign-in_routes_ts"],{

/***/ 26783:
/*!***************************************************************************!*\
  !*** ./src/app/modules/auth/passkey-success/passkey-success.component.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PasskeySuccessComponent: () => (/* binding */ PasskeySuccessComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/material/button */ 21516);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/icon */ 27975);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngneat/transloco */ 76106);









class PasskeySuccessComponent {
  constructor() {
    this.continue = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
  }
  onContinue() {
    this.continue.emit();
  }
  static #_ = this.ɵfac = function PasskeySuccessComponent_Factory(t) {
    return new (t || PasskeySuccessComponent)();
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: PasskeySuccessComponent,
    selectors: [["auth-passkey-success"]],
    inputs: {
      title: "title",
      description: "description",
      buttonText: "buttonText"
    },
    outputs: {
      continue: "continue"
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵStandaloneFeature"]],
    decls: 16,
    vars: 9,
    consts: [[1, "passkey-overlay", "fixed", "inset-0", "z-[10000]", "flex", "items-center", "justify-center", "px-4", "bg-slate-900/60", "backdrop-blur-sm", "animate-fadeIn"], [1, "relative", "z-10", "w-full", "max-w-sm", "overflow-hidden", "rounded-3xl", "bg-white", "dark:bg-gray-900", "shadow-2xl", "ring-1", "ring-slate-200/70", "dark:ring-gray-800", "animate-slideUp"], [1, "flex", "justify-center", "pt-8", "pb-4"], [1, "flex", "h-20", "w-20", "items-center", "justify-center", "rounded-full", "bg-gradient-to-br", "from-emerald-50", "to-green-100", "dark:from-emerald-900/40", "dark:to-green-900/30", "ring-1", "ring-emerald-100", "dark:ring-emerald-900/50", "animate-scaleIn"], [1, "text-emerald-600", "dark:text-emerald-400", "!text-5xl", "!w-12", "!h-12"], [1, "px-8", "pb-8", "text-center"], [1, "text-2xl", "font-bold", "text-slate-900", "dark:text-gray-50", "mb-2"], [1, "text-sm", "text-slate-500", "dark:text-gray-400", "mb-6", "leading-relaxed"], ["mat-flat-button", "", 1, "passkey-success__continue", "w-full", "!rounded-xl", "!h-12", "!text-base", "!font-semibold", 3, "click"]],
    template: function PasskeySuccessComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "mat-icon", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "check_circle");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 5)(7, "h2", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](9, "transloco");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "p", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](12, "transloco");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](13, "button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function PasskeySuccessComponent_Template_button_click_13_listener() {
          return ctx.onContinue();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](14);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipe"](15, "transloco");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](8);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.title || _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](9, 3, "add_biometrics.passkey_success.title"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.description || _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](12, 5, "add_biometrics.passkey_success.description"), " ");
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.buttonText || _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpipeBind1"](15, 7, "add_biometrics.passkey_success.continue"), " ");
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.CommonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_2__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_2__.MatButton, _angular_material_icon__WEBPACK_IMPORTED_MODULE_3__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_3__.MatIcon, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_4__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_4__.TranslocoPipe],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  position: fixed;\n  inset: 0;\n  z-index: 10000;\n}\n\n.passkey-overlay[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n}\n\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_slideUp {\n  from {\n    transform: translateY(20px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_scaleIn {\n  from {\n    transform: scale(0);\n  }\n  to {\n    transform: scale(1);\n  }\n}\n.animate-fadeIn[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease-out;\n}\n\n.animate-slideUp[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_slideUp 0.4s ease-out;\n}\n\n.animate-scaleIn[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_scaleIn 0.5s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n\n.passkey-success__continue.mat-mdc-unelevated-button[_ngcontent-%COMP%] {\n  background-color: var(--custom-verifik-button-color, #0f172a);\n  color: var(--custom-verifik-button-text-color, #ffffff);\n  box-shadow: 0 8px 18px -10px rgba(15, 23, 42, 0.6);\n  transition: transform 0.2s cubic-bezier(0.4, 0, 0.2, 1), box-shadow 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.passkey-success__continue.mat-mdc-unelevated-button[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 12px 22px -10px rgba(15, 23, 42, 0.7);\n}\n.passkey-success__continue.mat-mdc-unelevated-button[_ngcontent-%COMP%]:active {\n  transform: translateY(0);\n}"]
  });
}


/***/ }),

/***/ 73015:
/*!***********************************************************!*\
  !*** ./src/app/modules/auth/sign-in/sign-in.component.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthSignInComponent: () => (/* binding */ AuthSignInComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_flex_layout__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! @angular/flex-layout */ 73050);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! @angular/forms */ 10843);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! @angular/material/button */ 21516);
/* harmony import */ var _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! @angular/material/checkbox */ 65223);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! @angular/material/form-field */ 57277);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! @angular/material/icon */ 27975);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! @angular/material/input */ 54040);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! @angular/material/progress-spinner */ 20213);
/* harmony import */ var _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! @angular/material/tooltip */ 96841);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! @angular/material/select */ 32580);
/* harmony import */ var _angular_material_tabs__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! @angular/material/tabs */ 25360);
/* harmony import */ var app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! app/core/constants/phone-defaults */ 14551);
/* harmony import */ var _fuse_animations__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @fuse/animations */ 39004);
/* harmony import */ var _fuse_components_alert__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @fuse/components/alert */ 58250);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! @ngneat/transloco */ 76106);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! rxjs */ 8824);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! rxjs */ 93519);
/* harmony import */ var _verify_verify_style__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../verify/verify-style */ 14810);
/* harmony import */ var app_core_classes_project_flow_class__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! app/core/classes/project-flow.class */ 8735);
/* harmony import */ var app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! app/core/classes/project.class */ 95198);
/* harmony import */ var app_core_components_country_code_select_country_code_select_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! app/core/components/country-code-select/country-code-select.component */ 78933);
/* harmony import */ var app_layout_common_languages_languages_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! app/layout/common/languages/languages.component */ 51447);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var _passkey_success_passkey_success_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../passkey-success/passkey-success.component */ 26783);
/* harmony import */ var _mfa_step_mfa_step_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../mfa-step/mfa-step.component */ 28343);
/* harmony import */ var app_shared_components_verifik_media_display__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! app/shared/components/verifik-media-display */ 6946);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! @angular/router */ 54711);
/* harmony import */ var app_core_services_app_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! app/core/services/app.service */ 81997);
/* harmony import */ var app_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! app/core/auth/auth.service */ 60374);
/* harmony import */ var app_core_services_country_service__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! app/core/services/country.service */ 60816);
/* harmony import */ var app_modules_demo_demo_service__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! app/modules/demo/demo.service */ 66344);
/* harmony import */ var _passwordless_service__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../passwordless.service */ 57732);
/* harmony import */ var app_core_services_project_storage_service__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! app/core/services/project-storage.service */ 34799);
/* harmony import */ var _fuse_services_splash_screen__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @fuse/services/splash-screen */ 91502);
/* harmony import */ var app_core_services_passkey_v3_service__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! app/core/services/passkey-v3.service */ 8346);
/* harmony import */ var app_core_services_oidc_v3_service__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! app/core/services/oidc-v3.service */ 19081);
/* harmony import */ var app_core_services_biometric_security_service__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! app/core/services/biometric-security.service */ 84069);
/* harmony import */ var app_core_services_magic_link_v3_service__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! app/core/services/magic-link-v3.service */ 59308);
/* harmony import */ var app_core_services_mfa_v3_service__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! app/core/services/mfa-v3.service */ 8120);
/* harmony import */ var app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! app/core/services/anti-bot-challenge.service */ 68090);
/* harmony import */ var _smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! ../smart-link/smart-link-runtime.service */ 40100);
/* harmony import */ var _angular_flex_layout_extended__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! @angular/flex-layout/extended */ 51264);






















































function AuthSignInComponent_ng_container_0_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 3)(1, "div", 4)(2, "languages", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("languageChange", function AuthSignInComponent_ng_container_0_div_1_Template_languages_languageChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r5);
      const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r4.onLanguageChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](3, "fuse-alert", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("appearance", "soft")("type", "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", ctx_r2.projectLoadError, " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 20)(1, "img", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("load", function AuthSignInComponent_ng_container_0_div_2_div_7_Template_img_load_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r13);
      const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r12.onLogoLoad($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("height", ctx_r6.logoMetrics.heightPx, "px")("max-width", ctx_r6.logoMetrics.maxWidthPx, "px");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("src", ctx_r6.project.branding.logo, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵsanitizeUrl"]);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](1, "auth-mfa-step", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("completed", function AuthSignInComponent_ng_container_0_div_2_ng_container_8_Template_auth_mfa_step_completed_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r15);
      const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r14.onMfaCompleted($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](2, "div", 23)(3, "mat-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](4, "lock");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](5, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2).$implicit;
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("token", ctx_r7.mfaStepToken)("mode", ctx_r7.mfaStepMode)("buttonColor", ctx_r7.project.branding.buttonColor || "#6366f1")("buttonTextColor", ctx_r7.project.branding.buttonTextColor || "#ffffff")("titleColor", ctx_r7.project.branding.titleColor || "#0f172a")("textColor", ctx_r7.project.branding.textColor || "#64748b");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.secured_by"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_container_0_span_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](1, "mat-icon", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.passkey_enroll_confirm"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_container_0_mat_spinner_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](0, "mat-spinner", 38);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("diameter", 24);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](1, "div", 27)(2, "div", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](3, "mat-icon", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](4, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](6, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](8, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_container_0_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r24);
      const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r23.setupPasskey());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](9, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_container_0_span_9_Template, 4, 1, "span", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](10, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_container_0_mat_spinner_10_Template, 1, 1, "mat-spinner", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](11, "button", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_container_0_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r24);
      const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r25.skipPasskey());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](13, "div", 23)(14, "mat-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](15, "lock");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](16, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3).$implicit;
    const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r17.project.branding.titleColor || "#0f172a");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.passkey_enroll_title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r17.project.branding.textColor || "#64748b");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.passkey_enroll_description"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", ctx_r17.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", !ctx_r17.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r17.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r17.project.branding.textColor || "#64748b");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", ctx_r17.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.passkey_enroll_skip"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.secured_by"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 58)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](3, "a", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_4_Template_a_click_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r48);
      const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r47.onSignUpClick($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r27.project.branding.textColor || "#64748b");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.no_account"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r27.project.branding.buttonColor || "#6366f1");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.create_account") || t_r1("login.register_here_link"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_fuse_alert_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "fuse-alert", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("@shake", ctx_r28.alert.type === "error")("appearance", "outline")("showIcon", false)("type", ctx_r28.alert.type);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1(ctx_r28.alert.message), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r52 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 61)(1, "div", 62)(2, "button", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_7_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r52);
      const ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r51.selectLogin({
        index: 0
      }));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](3, "mat-icon", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](4, "mail_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](6, "button", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_7_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r52);
      const ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r53.selectLogin({
        index: 1
      }));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](7, "mat-icon", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](8, "smartphone");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r29.typeLogin == "email" ? ctx_r29.project.branding.buttonColor || "#6366f1" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵclassProp"]("active", ctx_r29.typeLogin == "email");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.email"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r29.typeLogin == "phone" ? ctx_r29.project.branding.buttonColor || "#6366f1" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵclassProp"]("active", ctx_r29.typeLogin == "phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.phone"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_8_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainer"](0);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_8_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_8_ng_container_1_ng_container_1_Template, 1, 0, "ng-container", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    const _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngTemplateOutlet", _r32);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_8_ng_container_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainer"](0);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_8_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_8_ng_container_2_ng_container_1_Template, 1, 0, "ng-container", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    const _r34 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngTemplateOutlet", _r34);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_8_ng_container_1_Template, 2, 1, "ng-container", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](2, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_8_ng_container_2_Template, 2, 1, "ng-container", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r30.typeLogin == "email");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r30.typeLogin == "phone");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_9_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainer"](0);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_9_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_9_ng_container_1_ng_container_1_Template, 1, 0, "ng-container", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    const _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngTemplateOutlet", _r32);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_9_ng_container_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainer"](0);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_9_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_9_ng_container_2_ng_container_1_Template, 1, 0, "ng-container", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
    const _r34 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngTemplateOutlet", _r34);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_9_ng_container_1_Template, 2, 1, "ng-container", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](2, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_9_ng_container_2_Template, 2, 1, "ng-container", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r31.hasEmailChannel);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r31.projectFlow.loginSettings.phone);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_1_span_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.magic_link_sending"));
  }
}
const _c0 = function (a0) {
  return {
    seconds: a0
  };
};
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_1_span_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6).$implicit;
    const ctx_r67 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_resend_in", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](1, _c0, ctx_r67.magicLinkCooldown)), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_1_span_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_resend"), " ");
  }
}
const _c1 = function (a0) {
  return {
    target: a0
  };
};
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r73 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 70)(1, "div", 71)(2, "mat-icon", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3, "mark_email_unread");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](4, "div", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](6, "div", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](8, "div", 75)(9, "button", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_1_Template_button_click_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r73);
      const ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r72.sendMagicLink($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](10, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_1_span_10_Template, 2, 1, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](11, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_1_span_11_Template, 2, 3, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](12, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_1_span_12_Template, 2, 1, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](13, "button", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_1_Template_button_click_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r73);
      const ctx_r74 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r74.resetMagicLinkState());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5).$implicit;
    const ctx_r63 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r63.project.branding.titleColor || "#0f172a");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_sent_title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r63.project.branding.textColor || "#64748b");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_sent_subtitle", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](13, _c1, ctx_r63.magicLinkEmailMasked)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", !ctx_r63.canSendMagicLink());
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r63.sendingMagicLink);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", !ctx_r63.sendingMagicLink && ctx_r63.magicLinkCooldown > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", !ctx_r63.sendingMagicLink && ctx_r63.magicLinkCooldown === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r63.project.branding.buttonColor || "#6366f1");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", ctx_r63.projectFlow.loginSettings.email ? t_r1("login.magic_link_use_code_or_change") : t_r1("login.change_contact"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_label_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.required_email"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_label_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.invalid_email"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_label_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "label", 80)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](3, "input", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](4, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_label_1_span_4_Template, 2, 1, "span", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](5, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_label_1_span_5_Template, 2, 1, "span", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6).$implicit;
    const ctx_r76 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    let tmp_2_0;
    let tmp_3_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.email"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("readOnly", ctx_r76.emailSent && !ctx_r76.activeSendOtp);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ((tmp_2_0 = ctx_r76.signInForm.get("email")) == null ? null : tmp_2_0.touched) && ((tmp_2_0 = ctx_r76.signInForm.get("email")) == null ? null : tmp_2_0.hasError("required")));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ((tmp_3_0 = ctx_r76.signInForm.get("email")) == null ? null : tmp_3_0.touched) && ((tmp_3_0 = ctx_r76.signInForm.get("email")) == null ? null : tmp_3_0.hasError("email")));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_ng_template_2_mat_error_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "mat-error", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.required_email"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_ng_template_2_mat_error_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "mat-error", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.invalid_email"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "mat-form-field", 84)(1, "mat-label", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](3, "input", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](4, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_ng_template_2_mat_error_4_Template, 2, 1, "mat-error", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](5, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_ng_template_2_mat_error_5_Template, 2, 1, "mat-error", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6).$implicit;
    const ctx_r78 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.email"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("readOnly", ctx_r78.emailSent && !ctx_r78.activeSendOtp);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r78.signInForm.get("email").hasError("required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r78.signInForm.get("email").hasError("email"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_label_1_Template, 6, 4, "label", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](2, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_ng_template_2_Template, 6, 4, "ng-template", null, 79, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const _r77 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](3);
    const ctx_r64 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r64.isV2Style)("ngIfElse", _r77);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainer"](0);
  }
}
const _c2 = function () {
  return {
    channel: "email"
  };
};
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_ng_container_1_ng_container_1_Template, 1, 0, "ng-container", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
    const _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngTemplateOutlet", _r36)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction0"](2, _c2));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_ng_template_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainer"](0);
  }
}
const _c3 = function (a0) {
  return {
    gateway: a0
  };
};
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r96 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](0, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_ng_template_2_ng_container_0_Template, 1, 0, "ng-container", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](1, "lowercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](2, "div", 93)(3, "input", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("keydown.enter", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_ng_template_2_Template_input_keydown_enter_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r96);
      const ctx_r95 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r95.onOtpEnter($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
    const _r38 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](17);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3).$implicit;
    const ctx_r91 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngTemplateOutlet", _r38)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](6, _c3, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](1, 4, t_r1("login.email"))));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵclassProp"]("has-error", ctx_r91.signInForm.get("emailOTP").invalid && ctx_r91.signInForm.get("emailOTP").touched);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 95);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](1, "mat-spinner", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("diameter", 48);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_ng_container_1_Template, 2, 3, "ng-container", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](2, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_ng_template_2_Template, 4, 8, "ng-template", null, 90, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](4, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_div_4_Template, 2, 1, "div", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r90 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](3);
    const ctx_r65 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r65.isV2Style)("ngIfElse", _r90);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r65.loading);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_1_Template, 15, 15, "div", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](2, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_ng_container_2_Template, 4, 2, "ng-container", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](3, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_div_3_Template, 5, 3, "div", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r33.magicLinkSent);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", !ctx_r33.magicLinkSent && !(ctx_r33.emailValidation && ctx_r33.emailValidation.diff));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r33.emailValidation && ctx_r33.emailValidation.diff);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_label_1_option_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "option", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const dial_r106 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("value", dial_r106.code);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](dial_r106.code);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_label_1_span_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.required_phone"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_label_1_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.invalid_phone"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_label_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r110 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "label", 98)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](3, "div", 99)(4, "select", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("change", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_label_1_Template_select_change_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r110);
      const ctx_r109 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r109.onCountryCodeChange($event.target.value));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](5, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_label_1_option_5_Template, 2, 2, "option", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](6, "input", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](7, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_label_1_span_7_Template, 2, 1, "span", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](8, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_label_1_span_8_Template, 2, 1, "span", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6).$implicit;
    const ctx_r100 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    let tmp_4_0;
    let tmp_5_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.phone"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵattribute"]("disabled", ctx_r100.smsSent && !ctx_r100.activeSendOtp ? true : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngForOf", ctx_r100.dialCodes);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("readOnly", ctx_r100.smsSent && !ctx_r100.activeSendOtp);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ((tmp_4_0 = ctx_r100.signInForm.get("phone")) == null ? null : tmp_4_0.touched) && ((tmp_4_0 = ctx_r100.signInForm.get("phone")) == null ? null : tmp_4_0.hasError("required")));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ((tmp_5_0 = ctx_r100.signInForm.get("phone")) == null ? null : tmp_5_0.touched) && (((tmp_5_0 = ctx_r100.signInForm.get("phone")) == null ? null : tmp_5_0.hasError("minlength")) || ((tmp_5_0 = ctx_r100.signInForm.get("phone")) == null ? null : tmp_5_0.hasError("maxlength")) || ((tmp_5_0 = ctx_r100.signInForm.get("phone")) == null ? null : tmp_5_0.hasError("phone")) || ((tmp_5_0 = ctx_r100.signInForm.get("phone")) == null ? null : tmp_5_0.hasError("pattern"))));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_ng_template_2_mat_error_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "mat-error", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.required_phone"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_ng_template_2_mat_error_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "mat-error", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.invalid_phone"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_ng_template_2_mat_error_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "mat-error", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.invalid_phone"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r119 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 104)(1, "app-country-code-select", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("selectionChange", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_ng_template_2_Template_app_country_code_select_selectionChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r119);
      const ctx_r118 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r118.onCountryCodeChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](2, "mat-form-field", 106)(3, "mat-label", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](5, "input", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](6, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_ng_template_2_mat_error_6_Template, 2, 1, "mat-error", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](7, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_ng_template_2_mat_error_7_Template, 2, 1, "mat-error", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](8, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_ng_template_2_mat_error_8_Template, 2, 1, "mat-error", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6).$implicit;
    const ctx_r102 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("control", ctx_r102.signInForm.get("countryCode"))("readOnly", ctx_r102.smsSent && !ctx_r102.activeSendOtp)("required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.phone"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("readOnly", ctx_r102.smsSent && !ctx_r102.activeSendOtp);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r102.signInForm.get("phone").hasError("required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r102.signInForm.get("phone").hasError("minlength") || ctx_r102.signInForm.get("phone").hasError("maxlength"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r102.signInForm.get("phone").hasError("phone"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_label_1_Template, 9, 6, "label", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](2, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_ng_template_2_Template, 9, 8, "ng-template", null, 97, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const _r101 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](3);
    const ctx_r98 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r98.isV2Style)("ngIfElse", _r101);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_ng_container_1_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainer"](0);
  }
}
const _c4 = function () {
  return {
    channel: "phone"
  };
};
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_ng_container_1_ng_container_1_Template, 1, 0, "ng-container", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
    const _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngTemplateOutlet", _r36)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction0"](2, _c4));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_ng_template_2_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainer"](0);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r128 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](0, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_ng_template_2_ng_container_0_Template, 1, 0, "ng-container", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipe"](1, "lowercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](2, "div", 93)(3, "input", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("keydown.enter", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_ng_template_2_Template_input_keydown_enter_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r128);
      const ctx_r127 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r127.onOtpEnter($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
    const _r38 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](17);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3).$implicit;
    const ctx_r123 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngTemplateOutlet", _r38)("ngTemplateOutletContext", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](6, _c3, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpipeBind1"](1, 4, t_r1("login.phone"))));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵclassProp"]("has-error", ctx_r123.signInForm.get("phoneOTP").invalid && ctx_r123.signInForm.get("phoneOTP").touched);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 95);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](1, "mat-spinner", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("diameter", 48);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_ng_container_1_Template, 2, 3, "ng-container", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](2, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_ng_template_2_Template, 4, 8, "ng-template", null, 109, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](4, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_div_4_Template, 2, 1, "div", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r122 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](3);
    const ctx_r99 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r99.isV2Style)("ngIfElse", _r122);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r99.loading);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_ng_container_1_Template, 4, 2, "ng-container", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](2, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_div_2_Template, 5, 3, "div", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r35.groupFields.phone && ctx_r35.signInForm && !(ctx_r35.phoneValidation && ctx_r35.phoneValidation.diff));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r35.phoneValidation && ctx_r35.phoneValidation.diff);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14__svg_svg_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "svg", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](1, "rect", 124)(2, "path", 125);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14__svg_svg_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "svg", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](1, "rect", 126)(2, "path", 127);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14_input_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r138 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "input", 128);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("input", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14_input_15_Template_input_input_0_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r138);
      const i_r136 = restoredCtx.index;
      const ctx_r137 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r137.onV2OtpInput($event, i_r136));
    })("keydown", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14_input_15_Template_input_keydown_0_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r138);
      const i_r136 = restoredCtx.index;
      const ctx_r139 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r139.onV2OtpKeydown($event, i_r136));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const i_r136 = ctx.index;
    const channel_r130 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]().channel;
    const ctx_r133 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("name", channel_r130 + "_otp_" + i_r136)("value", ctx_r133.otpDigitAt(i_r136));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵattribute"]("id", i_r136 === 0 ? channel_r130 === "email" ? "emailOTP" : "phoneOTP" : null)("autocomplete", i_r136 === 0 ? "one-time-code" : "off")("aria-label", "Digit " + (i_r136 + 1));
  }
}
const _c5 = function (a0) {
  return {
    time: a0
  };
};
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14_div_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 129);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](1, "svg", 130);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](2, "circle", 131)(3, "path", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5).$implicit;
    const ctx_r134 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("verify.resendIn", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](1, _c5, ctx_r134.activeOtpCountdownFormatted)));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r143 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 111)(1, "div", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](3, "div", 113)(4, "div", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](5, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14__svg_svg_5_Template, 3, 0, "svg", 115);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](6, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14__svg_svg_6_Template, 3, 0, "svg", 115);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](7, "span", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](9, "button", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r143);
      const ctx_r142 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r142.changeContact());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](10, "svg", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](11, "path", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](12, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](14, "div", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("paste", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14_Template_div_paste_14_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r143);
      const ctx_r144 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r144.onV2OtpPaste($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](15, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14_input_15_Template, 1, 5, "input", 121);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](16, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14_div_16_Template, 6, 3, "div", 122);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const channel_r130 = ctx.channel;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    const ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.otp_step_title"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", channel_r130 === "email");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", channel_r130 === "phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](ctx_r37.maskedDestination);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", ctx_r37.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.change_contact"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngForOf", ctx_r37.otpBoxes);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", !ctx_r37.activeSendOtp);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r148 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 133)(1, "div", 134)(2, "div", 135);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](4, "div", 136);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](6, "button", 137);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_16_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r148);
      const ctx_r147 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r147.changeContact());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r39.project.branding.titleColor || "#0f172a");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.otp_step_title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r39.project.branding.textColor || "#64748b");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.otp_sent_to", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction1"](9, _c1, ctx_r39.maskedDestination)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r39.project.branding.buttonColor || "#6366f1");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.change_contact"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_1_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1, "SMS");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r153 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"]("SMS \u00B7 ", ctx_r153.phoneValidation.diff, "s");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r155 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "button", 140);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_1_Template_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r155);
      const ctx_r154 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r154.sendOTP($event, "sms"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](1, "span", 141)(2, "mat-icon", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3, "sms");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](4, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_1_span_4_Template, 2, 0, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](5, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_1_span_5_Template, 2, 1, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r150 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("background-color", ctx_r150.project.branding.buttonColor || "#6366f1")("color", ctx_r150.project.branding.buttonTextColor || "#ffffff");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵclassProp"]("col-span-2", ctx_r150.projectFlow.loginSettings.phoneGateway !== "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", !ctx_r150.canSendOTP());
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r150.activeSendOtp);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r150.smsSent && !ctx_r150.activeSendOtp);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_2_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1, "WhatsApp");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_2_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r157 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"]("WhatsApp \u00B7 ", ctx_r157.phoneValidation.diff, "s");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r159 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "button", 140);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_2_Template_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r159);
      const ctx_r158 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r158.sendOTP($event, "whatsapp"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](1, "span", 141)(2, "mat-icon", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3, "chat");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](4, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_2_span_4_Template, 2, 0, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](5, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_2_span_5_Template, 2, 1, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r151 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("background-color", ctx_r151.project.branding.buttonColor || "#6366f1")("color", ctx_r151.project.branding.buttonTextColor || "#ffffff");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵclassProp"]("col-span-2", ctx_r151.projectFlow.loginSettings.phoneGateway !== "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", !ctx_r151.canSendOTP());
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r151.activeSendOtp);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r151.smsSent && !ctx_r151.activeSendOtp);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 138);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_1_Template, 6, 9, "button", 139);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](2, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_button_2_Template, 6, 9, "button", 139);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r40.projectFlow.loginSettings.phoneGateway === "sms" || ctx_r40.projectFlow.loginSettings.phoneGateway === "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r40.projectFlow.loginSettings.phoneGateway === "whatsapp" || ctx_r40.projectFlow.loginSettings.phoneGateway === "both");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_20_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.send_email"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_20_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5).$implicit;
    const ctx_r161 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate2"]("", t_r1("login.send_email"), " \u00B7 ", ctx_r161.emailValidation.diff, "s");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r165 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "button", 143);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_20_Template_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r165);
      const ctx_r164 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r164.sendOTP($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](1, "span", 141)(2, "mat-icon", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3, "mail_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](4, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_20_span_4_Template, 2, 1, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](5, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_20_span_5_Template, 2, 2, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("background-color", ctx_r41.project.branding.buttonColor || "#6366f1")("color", ctx_r41.project.branding.buttonTextColor || "#ffffff");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", !ctx_r41.canSendOTP());
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r41.activeSendOtp);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r41.emailSent && !ctx_r41.activeSendOtp);
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r167 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "button", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_21_Template_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r167);
      const ctx_r166 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r166.sendMagicLink($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](1, "span", 141)(2, "mat-icon", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3, "auto_awesome");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    const ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("background-color", ctx_r42.project.branding.buttonColor || "#6366f1")("color", ctx_r42.project.branding.buttonTextColor || "#ffffff");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", !ctx_r42.canSendMagicLink());
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](ctx_r42.sendingMagicLink ? t_r1("login.magic_link_sending") : t_r1("login.send_magic_link"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r170 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "button", 145);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_22_Template_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r170);
      const ctx_r169 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r169.sendMagicLink($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](1, "span", 141)(2, "mat-icon", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3, "auto_awesome");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", !ctx_r43.canSendMagicLink());
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](ctx_r43.sendingMagicLink ? t_r1("login.magic_link_sending") : t_r1("login.send_magic_link"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 146);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](1, "div", 147);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](2, "div", 148);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](4, "div", 147);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r44.project.branding.textColor || "#94a3b8");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.or_continue"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r174 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 149)(1, "button", 150);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_24_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r174);
      const ctx_r173 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r173.onBiometricActionClick());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](2, "span", 151)(3, "mat-icon", 152);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](5, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    const ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", ctx_r45.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](ctx_r45.biometricButtonIcon);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1(ctx_r45.biometricButtonLabel) || (ctx_r45.linkedHumanAuthnProject ? "HumanAuthn" : "Continuar con Face Verification"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r177 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 153)(1, "button", 154);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_25_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r177);
      const ctx_r176 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r176.signInWithPasskey());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](2, "span", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](3, "mat-icon", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](6, "div", 155)(7, "mat-icon", 156);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](8, "verified_user");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](9, "span", 157);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](11, "mat-icon", 158);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](12, "help_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4).$implicit;
    const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("disabled", ctx_r46.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.passkey_cta"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.passkey_helper"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("matTooltip", t_r1("login.passkey_what"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](2, "br");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](4, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_4_Template, 5, 6, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](5, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_fuse_alert_5_Template, 2, 5, "fuse-alert", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](6, "form", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](7, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_7_Template, 10, 10, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](8, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_8_Template, 3, 2, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](9, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_9_Template, 3, 2, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](10, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_10_Template, 4, 3, "ng-template", null, 46, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](12, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_12_Template, 3, 2, "ng-template", null, 47, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](14, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_14_Template, 17, 8, "ng-template", null, 48, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](16, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_ng_template_16_Template, 8, 11, "ng-template", null, 49, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](18, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](19, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_19_Template, 3, 2, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](20, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_20_Template, 6, 7, "button", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](21, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_21_Template, 6, 6, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](22, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_button_22_Template, 6, 2, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](23, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_23_Template, 5, 3, "div", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](24, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_24_Template, 7, 3, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](25, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_div_25_Template, 13, 4, "div", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](26, "div", 23)(27, "mat-icon", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](28, "lock");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](29, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](30);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3).$implicit;
    const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("color", ctx_r19.project.branding.titleColor || "#0f172a");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.title_1"), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("login.title_2"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r19.showSignUpLink);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r19.showAlert);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("formGroup", ctx_r19.signInForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r19.hasEmailChannel && ctx_r19.projectFlow.loginSettings.phone);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r19.hasEmailChannel && ctx_r19.projectFlow.loginSettings.phone);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", !(ctx_r19.hasEmailChannel && ctx_r19.projectFlow.loginSettings.phone));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r19.typeLogin === "phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r19.typeLogin === "email" && ctx_r19.projectFlow.loginSettings.email && !ctx_r19.magicLinkSent);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r19.typeLogin === "email" && ctx_r19.canOfferMagicLink && !ctx_r19.projectFlow.loginSettings.email && !ctx_r19.magicLinkSent);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r19.typeLogin === "email" && ctx_r19.canOfferMagicLink && ctx_r19.projectFlow.loginSettings.email && !ctx_r19.magicLinkSent && !(ctx_r19.emailValidation && ctx_r19.emailValidation.diff));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", (ctx_r19.showPasskeyButton || ctx_r19.showBiometricButton) && (ctx_r19.projectFlow.loginSettings.phone || ctx_r19.hasEmailChannel));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r19.showBiometricButton);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r19.showPasskeyButton);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.secured_by"));
  }
}
function AuthSignInComponent_ng_container_0_div_2_ng_template_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](0, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_container_0_Template, 18, 14, "ng-container", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_2_ng_template_9_ng_template_1_Template, 31, 18, "ng-template", null, 26, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplateRefExtractor"]);
  }
  if (rf & 2) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](2);
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r9.showPasskeyEnrollStep)("ngIfElse", _r18);
  }
}
function AuthSignInComponent_ng_container_0_div_2_auth_passkey_success_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r181 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "auth-passkey-success", 159);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("continue", function AuthSignInComponent_ng_container_0_div_2_auth_passkey_success_12_Template_auth_passkey_success_continue_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r181);
      const ctx_r180 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r180.onPasskeySuccessContinue());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
}
function AuthSignInComponent_ng_container_0_div_2_div_13_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r185 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "button", 167);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_div_13_button_7_Template_button_click_0_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r185);
      const p_r183 = restoredCtx.$implicit;
      const ctx_r184 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r184.selectSignUpProject(p_r183));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](1, "div")(2, "div", 168);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](4, "div", 169);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](6, "mat-icon", 170);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](7, "chevron_right");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const p_r183 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](p_r183.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", p_r183.flowType === "humanAuthn" ? t_r1("login.registration_human_authn") : p_r183.target === "business" ? t_r1("login.registration_business") : t_r1("login.registration_smart_enroll"), " ");
  }
}
function AuthSignInComponent_ng_container_0_div_2_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r188 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 160)(1, "div", 161)(2, "h3", 162);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](4, "p", 163);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](6, "div", 164);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](7, AuthSignInComponent_ng_container_0_div_2_div_13_button_7_Template, 8, 2, "button", 165);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](8, "button", 166);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("click", function AuthSignInComponent_ng_container_0_div_2_div_13_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r188);
      const ctx_r187 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r187.closeSignUpPicker());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2).$implicit;
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.choose_registration_title"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate"](t_r1("login.choose_registration_subtitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngForOf", ctx_r11.signUpProjects);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtextInterpolate1"](" ", t_r1("cancel"), " ");
  }
}
const _c6 = function (a0, a1, a2) {
  return {
    "md:max-w-1/2": a0,
    "lg:max-w-1/2": a1,
    "signin-panel--centered": a2
  };
};
function AuthSignInComponent_ng_container_0_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r191 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](0, "div", 7)(1, "languages", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("languageChange", function AuthSignInComponent_ng_container_0_div_2_Template_languages_languageChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r191);
      const ctx_r190 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r190.onLanguageChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementStart"](2, "div", 9)(3, "div", 10)(4, "div", 11)(5, "div", 12)(6, "languages", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵlistener"]("languageChange", function AuthSignInComponent_ng_container_0_div_2_Template_languages_languageChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵrestoreView"](_r191);
      const ctx_r192 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵresetView"](ctx_r192.onLanguageChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](7, AuthSignInComponent_ng_container_0_div_2_div_7_Template, 2, 5, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](8, AuthSignInComponent_ng_container_0_div_2_ng_container_8_Template, 7, 7, "ng-container", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](9, AuthSignInComponent_ng_container_0_div_2_ng_template_9_Template, 3, 2, "ng-template", null, 16, _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelement"](11, "verifik-media-display", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](12, AuthSignInComponent_ng_container_0_div_2_auth_passkey_success_12_Template, 1, 0, "auth-passkey-success", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](13, AuthSignInComponent_ng_container_0_div_2_div_13_Template, 10, 4, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵreference"](10);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵstyleProp"]("--custom-theme-background-color", ctx_r3.project.branding.backgroundColor || (ctx_r3.activeStyleDef ? ctx_r3.styleVars["--style-page"] : ctx_r3.isDark ? "#0b0f1a" : "#ffffff"))("--style-cta", ctx_r3.project.branding.buttonColor || (ctx_r3.activeStyleDef ? ctx_r3.styleVars["--style-cta"] : "#6366f1"))("--style-cta-text", ctx_r3.project.branding.buttonTextColor || (ctx_r3.activeStyleDef ? ctx_r3.styleVars["--style-cta-text"] : "#ffffff"))("--title", ctx_r3.project.branding.titleColor || (ctx_r3.activeStyleDef ? ctx_r3.styleVars["--style-ink"] : ctx_r3.isDark ? "#f8fafc" : "#0f172a"))("--body", ctx_r3.project.branding.textColor || (ctx_r3.activeStyleDef ? ctx_r3.styleVars["--style-body"] : ctx_r3.isDark ? "#94a3b8" : "#64748b"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵclassProp"]("dark", ctx_r3.isDark || ctx_r3.verifyStyleId === "d");
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngStyle", ctx_r3.styleVars);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵattribute"]("data-verify-style", ctx_r3.verifyStyleId || null);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵpureFunction3"](25, _c6, !ctx_r3.isV2Style && ctx_r3.brandingBannerImage, ctx_r3.isV2Style && ctx_r3.brandingBannerImage, !ctx_r3.brandingBannerImage));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r3.project.branding.logo);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r3.showMfaStep)("ngIfElse", _r8);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("isVerifikProject", ctx_r3.isVerifikProject)("brandingImage", ctx_r3.brandingBannerImage)("showHighlight", ctx_r3.showMediaHighlight)("highlightTitle", t_r1("login.media_highlight_title"))("highlightSubtitle", t_r1("login.media_highlight_subtitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r3.showPasskeySuccess);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r3.showSignUpPicker);
  }
}
function AuthSignInComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](1, AuthSignInComponent_ng_container_0_div_1_Template, 5, 3, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](2, AuthSignInComponent_ng_container_0_div_2_Template, 14, 29, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r0.projectLoadError && !ctx_r0.project);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵproperty"]("ngIf", ctx_r0.project && ctx_r0.signInForm);
  }
}
class AuthSignInComponent {
  get verifyStyleId() {
    if (this.queryStyleId) return this.queryStyleId;
    return (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_4__.parseVerifyStyle)(this.projectFlow?.verifyStyle);
  }
  get isV2Style() {
    return Boolean(this.verifyStyleId);
  }
  get activeStyleDef() {
    const id = this.verifyStyleId;
    return id ? _verify_verify_style__WEBPACK_IMPORTED_MODULE_4__.VERIFY_STYLES[id] : null;
  }
  get brandAccentColor() {
    if (!this.verifyStyleId) return null;
    return (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_4__.resolveBrandAccent)(this.verifyStyleId, this.project?.branding?.buttonColor);
  }
  get brandingBannerImage() {
    const b = this.project?.branding;
    const img = b?.image || b?.rightImage;
    return typeof img === "string" ? img.trim() : "";
  }
  get showMediaHighlight() {
    return !this.isVerifikProject && Boolean(this.brandingBannerImage) && Boolean(this.projectFlow?.loginSettings?.faceLiveness);
  }
  get dialCodes() {
    return this._countryService.countryCodes;
  }
  get styleVars() {
    const def = this.activeStyleDef;
    if (!def) return {};
    const b = this.project?.branding;
    const accent = this.brandAccentColor;
    const segmentOnText = (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_4__.resolveSegmentOnText)(def.id, b?.buttonColor);
    const ctaShadow = (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_4__.resolveBrandCtaShadow)(def.id, b?.buttonColor);
    return {
      ...def.variables,
      ...(b?.backgroundColor ? {
        "--style-page": b.backgroundColor,
        "--style-page-mobile": b.backgroundColor
      } : {}),
      ...(b?.buttonColor ? {
        "--style-cta": b.buttonColor
      } : {}),
      ...(accent ? {
        "--accent": accent,
        "--style-mark": accent,
        "--style-focus": accent,
        "--style-progress-fill": accent
      } : {}),
      ...(segmentOnText ? {
        "--style-segment-on-text": segmentOnText
      } : {}),
      ...(ctaShadow ? {
        "--style-cta-shadow": ctaShadow
      } : {}),
      ...(b?.buttonTextColor ? {
        "--style-cta-text": b.buttonTextColor,
        "--accent-text": b.buttonTextColor
      } : {}),
      ...(b?.titleColor ? {
        "--style-ink": b.titleColor,
        "--title": b.titleColor
      } : {}),
      ...(b?.textColor ? {
        "--style-body": b.textColor,
        "--body": b.textColor
      } : {})
    };
  }
  _resetV2OtpDigits() {
    this.v2OtpDigits = ["", "", "", "", "", ""];
  }
  otpDigitAt(index) {
    if (this.v2OtpDigits.some(Boolean)) {
      return this.v2OtpDigits[index] || "";
    }
    const controlName = this.typeLogin === "email" ? "emailOTP" : "phoneOTP";
    const val = String(this.signInForm?.get(controlName)?.value || "");
    return val[index] || "";
  }
  onV2OtpInput(event, index) {
    const input = event.target;
    const controlName = this.typeLogin === "email" ? "emailOTP" : "phoneOTP";
    const control = this.signInForm?.get(controlName);
    if (!control) return;
    if (this.v2OtpDigits.every(d => !d)) {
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
    const next = input.nextElementSibling;
    if (digit && next) next.focus();
  }
  onV2OtpKeydown(event, index) {
    if (event.key === "Enter") {
      this.onOtpEnter(event);
      return;
    }
    if (event.key !== "Backspace") return;
    const input = event.target;
    if (!input.value && index > 0) {
      const prev = input.previousElementSibling;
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
  onV2OtpPaste(event) {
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
  get activeOtpCountdownFormatted() {
    const diff = this.typeLogin === "email" ? this.emailValidation?.diff : this.phoneValidation?.diff;
    const secs = Math.max(0, Number(diff) || 0);
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }
  _loadStyleFonts() {
    if (!(0,_angular_common__WEBPACK_IMPORTED_MODULE_28__.isPlatformBrowser)(this.platformId) || typeof document === "undefined") return;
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
    sheet.href = _verify_verify_style__WEBPACK_IMPORTED_MODULE_4__.VERIFY_FONT_HREF;
    document.head.appendChild(sheet);
  }
  // --- Passkey Logic ---
  onPasskeySuccessContinue() {
    this.showPasskeySuccess = false;
    this.successLogin(this.appLoginToken);
  }
  /**
   * After OTP success, offer an inline Faster Login enroll step when passkeys are enabled.
   * Skips the offer when this contact already has a passkey (e.g. user chose OTP instead of Passkey).
   * Returns true when enrollment UI took over (caller should not redirect yet).
   */
  _offerPasskeyRegistration(token, contact) {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.projectFlow?.loginSettings?.allowPasskeys) return false;
      const isSupported = yield _this._biometricSecurityService.isPasskeySupported();
      if (!isSupported) return false;
      try {
        const existing = yield _this._passkeyV3Service.listMyPasskeys(token);
        if ((existing?.data || []).length > 0) {
          _this.passkeyExistsForContact = true;
          return false;
        }
      } catch (e) {
        console.warn("[Passkeys] Could not check existing passkeys before enroll offer", e);
      }
      _this.appLoginToken = token;
      _this._pendingPasskeyIdentifier = contact;
      _this.showPasskeyEnrollStep = true;
      _this.loading = false;
      _this._changeDetectorRef.markForCheck();
      return true;
    })();
  }
  setupPasskey() {
    var _this2 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.loading || !_this2.appLoginToken || !_this2._pendingPasskeyIdentifier) return;
      yield _this2._registerPasskey(_this2.appLoginToken, _this2._pendingPasskeyIdentifier);
    })();
  }
  skipPasskey() {
    this.showPasskeyEnrollStep = false;
    this._pendingPasskeyIdentifier = "";
    this.successLogin(this.appLoginToken);
  }
  _registerPasskey(token, contact) {
    var _this3 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.loading = true;
      _this3._changeDetectorRef.markForCheck();
      try {
        _this3._biometricSecurityService.cancelPendingCeremony();
        const optsRes = yield _this3._passkeyV3Service.getRegistrationOptions(token);
        const {
          challengeId,
          options
        } = optsRes.data;
        const credential = yield _this3._biometricSecurityService.startRegistration(options);
        yield _this3._passkeyV3Service.verifyRegistration(token, {
          challengeId,
          credential
        });
        _this3.passkeyExistsForContact = true;
        _this3._handlePasskeySuccess();
      } catch (error) {
        console.error("Passkey Registration Failed", error);
        _this3.loading = false;
        _this3._changeDetectorRef.markForCheck();
      }
    })();
  }
  _handlePasskeySuccess() {
    this.showPasskeyEnrollStep = false;
    this._pendingPasskeyIdentifier = "";
    this.showPasskeySuccess = true;
    this.loading = false;
    this._changeDetectorRef.markForCheck();
  }
  _checkAndLoginWithPasskey(contact) {
    var _this4 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this4.projectFlow?.loginSettings?.allowPasskeys || !_this4.project?._id) return false;
      _this4.lastPasskeyAttemptFound = false;
      try {
        _this4.passkeyAvailable = true;
        _this4.loading = true;
        _this4._changeDetectorRef.markForCheck();
        _this4._biometricSecurityService.cancelPendingCeremony();
        const trimmed = `${contact || ""}`.trim();
        const isEmail = trimmed.includes("@");
        const optsRes = yield _this4._passkeyV3Service.getAuthenticationOptions({
          projectId: _this4.project._id,
          projectFlowId: _this4.projectFlow?._id,
          ...(trimmed && isEmail ? {
            email: trimmed
          } : {}),
          ...(trimmed && !isEmail ? {
            phone: trimmed
          } : {})
        });
        const {
          challengeId,
          options
        } = optsRes.data;
        _this4.lastPasskeyAttemptFound = Boolean(options.allowCredentials?.length);
        const credential = yield _this4._biometricSecurityService.startAuthentication(options, false);
        const verifyRes = yield _this4._passkeyV3Service.verifyAuthentication({
          challengeId,
          projectId: _this4.project._id,
          credential
        });
        if (verifyRes?.data?.token) {
          _this4.appLoginToken = verifyRes.data.token;
          const passkeyContact = trimmed || verifyRes.data.authUser?.email || verifyRes.data.authUser?.phone || "";
          if (_this4._maybeTriggerMfaStep(verifyRes.data.token, passkeyContact)) {
            return true;
          }
          _this4.successLogin(verifyRes.data.token);
          return true;
        }
        return false;
      } catch (e) {
        if (e?.name !== "AbortError") {
          console.error("[Passkey Login] Authentication failed", e);
        }
        _this4.loading = false;
        _this4._changeDetectorRef.markForCheck();
        return false;
      }
    })();
  }
  constructor(platformId, _activatedRoute, _router, _appService, _authService, _changeDetectorRef, _countryService, _demoService, _formBuilder, _passwordlessService, _projectStorageService, _splashScreenService, _translocoService, _passkeyV3Service, _oidcV3Service, _biometricSecurityService, _magicLinkV3Service, _mfaV3Service, _antiBotChallengeService, _smartLinkRuntime) {
    this.platformId = platformId;
    this._activatedRoute = _activatedRoute;
    this._router = _router;
    this._appService = _appService;
    this._authService = _authService;
    this._changeDetectorRef = _changeDetectorRef;
    this._countryService = _countryService;
    this._demoService = _demoService;
    this._formBuilder = _formBuilder;
    this._passwordlessService = _passwordlessService;
    this._projectStorageService = _projectStorageService;
    this._splashScreenService = _splashScreenService;
    this._translocoService = _translocoService;
    this._passkeyV3Service = _passkeyV3Service;
    this._oidcV3Service = _oidcV3Service;
    this._biometricSecurityService = _biometricSecurityService;
    this._magicLinkV3Service = _magicLinkV3Service;
    this._mfaV3Service = _mfaV3Service;
    this._antiBotChallengeService = _antiBotChallengeService;
    this._smartLinkRuntime = _smartLinkRuntime;
    this.unsubscriber$ = new rxjs__WEBPACK_IMPORTED_MODULE_29__.Subject();
    this.projectLoadError = null;
    this.showAlert = false;
    // Passkey State
    this.isPasskeyLoading = false;
    this.passkeySupported = false;
    this.passkeyAvailable = false;
    this.passkeyExistsForContact = false;
    this.lastPasskeyAttemptFound = false;
    this.showPasskeyEnrollStep = false;
    this.showPasskeySuccess = false;
    this.oidcRequestId = null;
    this._pendingPasskeyIdentifier = "";
    // Magic Link State
    this.sendingMagicLink = false;
    this.magicLinkSent = false;
    this.magicLinkEmailMasked = "";
    this.magicLinkCooldown = 0;
    this._magicLinkCooldownTimer = null;
    // TOTP MFA State
    this.showMfaStep = false;
    this.mfaStepMode = "challenge";
    this.mfaStepToken = "";
    this._pendingMfaIdentifier = "";
    this.logoMetrics = {
      ..._verify_verify_style__WEBPACK_IMPORTED_MODULE_4__.DEFAULT_VERIFY_LOGO_METRICS
    };
    this.queryStyleId = null;
    this.otpBoxes = [0, 1, 2, 3, 4, 5];
    this.v2OtpDigits = ["", "", "", "", "", ""];
    this._otpAbortController = null;
    this.showSignUpPicker = false;
    this.antiBotHeaders = null;
    this.alert = {
      type: "success",
      message: ""
    };
    this.flagCodes = {
      en: "us",
      es: "es",
      br: "br",
      fr: "fr",
      it: "it",
      ru: "ru",
      kr: "kr",
      in: "in",
      cn: "cn",
      ph: "ph"
    };
    this.setLanguage();
    this._passwordlessService.flow = "login";
    this.emailValidation = null;
    this.phoneValidation = null;
    this._splashScreenService.show();
    this.demoData = this._demoService.getDemoData();
    this._demoService.cleanVariables();
    localStorage.removeItem("accessToken");
    this.deviceDetails = this._appService.getDeviceDetails({
      requestGeolocation: false
    });
    this.sendingOTP = false;
    this.smsSent = false;
  }
  ngOnInit() {
    var _this5 = this;
    this._loadStyleFonts();
    this._smartLinkRuntime?.captureFromUrl();
    this.queryStyleId = (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_4__.parseVerifyStyle)(this._activatedRoute.snapshot.queryParamMap.get("style"));
    this._activatedRoute.queryParamMap.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_30__.takeUntil)(this.unsubscriber$)).subscribe(params => {
      this.queryStyleId = (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_4__.parseVerifyStyle)(params.get("style"));
      this._changeDetectorRef.markForCheck();
    });
    this._activatedRoute.params.subscribe(params => {
      this.requestProject(params.id);
    });
    this._ensureLanguageSync();
    this._demoService.geoLocation$.subscribe({
      next: function () {
        var _ref = (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (response) {
          if (!response) return;
          _this5.location = yield _this5._demoService.extractLocationFromLatLng(response.lat, response.lng);
          _this5.location.countryCode = _this5._countryService.findCountryCodeByName(_this5.location.country);
          _this5.location.os = _this5.deviceDetails?.platform;
          _this5.location.type = "browser";
          localStorage.setItem("loginLocation", JSON.stringify(_this5.location));
        });
        return function next(_x) {
          return _ref.apply(this, arguments);
        };
      }(),
      error: () => {},
      complete: () => {}
    });
  }
  onCountryCodeChange(value) {
    if (!value || !this.typeLogin) return;
    this.phoneValidation = null;
    this.smsSent = false;
    this.stopTimer();
    this.sendingOTP = false;
    this._updatePhoneValidators(value);
  }
  ngOnDestroy() {
    this._biometricSecurityService.cancelPendingCeremony();
    this._stopWebOtpListener();
    this._stopMagicLinkCooldown();
    this.unsubscriber$.next();
    this.unsubscriber$.complete();
  }
  setLanguage() {
    if (!(0,_angular_common__WEBPACK_IMPORTED_MODULE_28__.isPlatformBrowser)(this.platformId)) this.language = "en";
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
  onLanguageChange(lang) {
    if (!this.flagCodes[lang]) return;
    this.language = lang;
    localStorage.setItem("currentLanguage", lang);
    this._translocoService.setActiveLang(lang);
    this._changeDetectorRef.markForCheck();
  }
  _ensureLanguageSync() {
    const savedLanguage = localStorage.getItem("currentLanguage");
    if (!savedLanguage || !this.flagCodes[savedLanguage] || savedLanguage === this.language) return;
    this.language = savedLanguage;
    this._translocoService.setActiveLang(savedLanguage);
    this._changeDetectorRef.markForCheck();
  }
  requestProject(projectId) {
    if (!projectId) projectId = environments_environment__WEBPACK_IMPORTED_MODULE_9__.environment.verifikProject;
    this.projectLoadError = null;
    this._passwordlessService.requestProject(projectId, "login").subscribe({
      next: v => {
        this.project = new app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_6__.Project({
          ...v.data,
          type: "login"
        });
        this.isVerifikProject = this._passwordlessService.isVerifikProject;
        this._projectStorageService.setProject(this.project);
        this.projectFlow = this.project.getLoginProjectFlow();
        if (this.projectFlow) this._projectStorageService.setProjectFlow(this.projectFlow);
        this._appService.applyDynamicTheming(this.project);
        for (let index = 0; index < v.data.projectFlows.length; index++) {
          const projectFlow = v.data.projectFlows[index];
          if (projectFlow.type === "onboarding") {
            this.kycProjectFlow = new app_core_classes_project_flow_class__WEBPACK_IMPORTED_MODULE_5__.ProjectFlow(projectFlow);
          }
        }
      },
      error: e => {
        console.info({
          errorHERE: e
        });
        this.projectLoadError = e?.error?.message || "Project not found";
        this._splashScreenService.hide();
        this._changeDetectorRef.markForCheck();
      },
      complete: () => {
        if (!this.projectFlow) return;
        this.initForm();
        this._changeDetectorRef.markForCheck();
        this._splashScreenService.hide();
      }
    });
  }
  initForm() {
    this.typeLogin = this.hasEmailChannel ? "email" : "phone";
    this.buttonSendOtp();
    this.setFieldRequiredInForm();
    this._init2FAForm();
    void this._initPasskeyUi();
    this._activatedRoute.queryParams.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_30__.takeUntil)(this.unsubscriber$)).subscribe(queryParams => {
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
        emailOTP
      });
    });
  }
  _init2FAForm() {
    this.secondFactorForm = this._formBuilder.group({
      authenticatorOTP: ["", [_angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.minLength(6)]]
    });
  }
  _initFormListeners() {
    this.signInForm.get("emailOTP").valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_30__.takeUntil)(this.unsubscriber$)).subscribe(value => {
      if (!value || value.length !== 6 || this.typeLogin !== "email") return;
      setTimeout(() => this.signIn());
    });
    this.signInForm.get("phoneOTP").valueChanges.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_30__.takeUntil)(this.unsubscriber$)).subscribe(value => {
      if (!value || value.length !== 6 || this.typeLogin !== "phone") return;
      setTimeout(() => this.signIn());
    });
  }
  _initPasskeyUi() {
    var _this6 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!(0,_angular_common__WEBPACK_IMPORTED_MODULE_28__.isPlatformBrowser)(_this6.platformId) || !_this6.canOfferPasskey) return;
      _this6.passkeySupported = yield _this6._biometricSecurityService.isPasskeySupported();
      _this6._changeDetectorRef.markForCheck();
      if (_this6.passkeySupported && (yield _this6._biometricSecurityService.isConditionalUiSupported())) {
        void _this6._startConditionalPasskeyUi();
      }
    })();
  }
  _startConditionalPasskeyUi() {
    var _this7 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.project?._id || !_this7.canOfferPasskey || _this7.showPasskeyEnrollStep || _this7.showPasskeySuccess) return;
      try {
        const optsRes = yield _this7._passkeyV3Service.getAuthenticationOptions({
          projectId: _this7.project._id,
          projectFlowId: _this7.projectFlow?._id
        });
        const {
          challengeId,
          options
        } = optsRes.data;
        const credential = yield _this7._biometricSecurityService.startAuthentication(options, true);
        _this7.loading = true;
        _this7._changeDetectorRef.markForCheck();
        const verifyRes = yield _this7._passkeyV3Service.verifyAuthentication({
          challengeId,
          projectId: _this7.project._id,
          credential
        });
        if (verifyRes?.data?.token) {
          _this7.appLoginToken = verifyRes.data.token;
          _this7.successLogin(verifyRes.data.token);
        }
      } catch (e) {
        if (e?.name !== "AbortError") {
          console.warn("[Passkeys] Conditional UI ended:", e?.message || e);
        }
      } finally {
        _this7.loading = false;
        _this7._changeDetectorRef.markForCheck();
      }
    })();
  }
  /**
   * Whether the entered phone matches the expected length for the selected country code.
   */
  _isPhoneComplete(countryCode, phone) {
    if (!countryCode || !phone) return false;
    const [min, max] = this._countryService.getPhoneLengthForCountryCode(countryCode);
    return phone.length >= min && phone.length <= max;
  }
  buttonSendOtp() {
    this.activeSendOtp = this.typeLogin === "email" ? this.projectFlow.loginSettings.email && !this.emailSent : this.projectFlow.loginSettings.phone && !this.smsSent;
  }
  setFieldRequiredInForm() {
    this.selectedCountryCode = localStorage.getItem("defaultCountryCode") || this.location?.countryCode || app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_PHONE_COUNTRY_CODE;
    this.groupFields = {
      email: [localStorage.getItem("defaultEmail") || ""],
      emailOTP: [null],
      countryCode: [this.selectedCountryCode],
      phone: [localStorage.getItem("defaultPhone") || ""],
      phoneOTP: [null]
    };
    switch (this.typeLogin) {
      case "email":
        this.groupFields["email"][1] = [_angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.email, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.minLength(6), _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.maxLength(60)];
        this.groupFields["emailOTP"][1] = [_angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.minLength(6), _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.maxLength(6)];
        break;
      case "phone":
        this.groupFields["countryCode"][1] = [_angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.required];
        this._setPhoneValidators(this.selectedCountryCode);
        this.groupFields["phoneOTP"][1] = [_angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.minLength(6), _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.maxLength(6)];
        break;
    }
    this.signInForm = this._formBuilder.group(this.groupFields);
    this._initFormListeners();
  }
  _setPhoneValidators(countryCode) {
    const phoneLength = this._countryService.getPhoneLengthForCountryCode(countryCode);
    this.groupFields["phone"][1] = [_angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.minLength(phoneLength[0]), _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.maxLength(phoneLength[1]), _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.pattern(/^\d+$/)];
  }
  _updatePhoneValidators(countryCode) {
    if (!this.signInForm || this.typeLogin !== "phone") return;
    const phoneLength = this._countryService.getPhoneLengthForCountryCode(countryCode);
    const phoneControl = this.signInForm.get("phone");
    if (!phoneControl) return;
    phoneControl.setValidators([_angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.minLength(phoneLength[0]), _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.maxLength(phoneLength[1]), _angular_forms__WEBPACK_IMPORTED_MODULE_31__.Validators.pattern(/^\d+$/)]);
    phoneControl.updateValueAndValidity();
  }
  selectLogin(event) {
    this._stopWebOtpListener();
    this._resetV2OtpDigits();
    this.resetMagicLinkState();
    this.groupFields = {};
    this.typeLogin = event.index ? "phone" : "email";
    this.passkeyExistsForContact = false;
    this.setFieldRequiredInForm();
    this.buttonSendOtp();
    this._changeDetectorRef.markForCheck();
  }
  canSendOTP() {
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
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
  isFormValid() {
    const otpField = this.signInForm.value.phoneOTP || this.signInForm.value.emailOTP;
    return Boolean(this.signInForm.valid && otpField && otpField.length === 6);
  }
  onInput(event) {
    const input = event.target;
    input.value = input.value.replace(/[^0-9]/g, "");
  }
  _signInWithEmail(dataForm) {
    this._passwordlessService.confirmEmailValidation(dataForm.email, dataForm.emailOTP, this.secondFactorForm?.value?.authenticatorOTP, this.location).subscribe({
      next: response => {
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
        this._offerPasskeyRegistration(response.data.token, dataForm.email).then(enrollOffered => {
          if (enrollOffered) return;
          this.loading = false;
          return this.successLogin(response.data.token);
        });
      },
      error: err => {
        const errKey = err?.error?.message || err?.error?.code || err?.message;
        console.error({
          err: errKey
        });
        this.errorLogin(errKey);
        this.loading = false;
      }
    });
  }
  _signInWithPhone(dataForm) {
    this._passwordlessService.confirmPhoneValidation(dataForm.countryCode, dataForm.phone, dataForm.phoneOTP, this.secondFactorForm.value.authenticatorOTP, this.location).subscribe({
      next: response => {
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
        this._offerPasskeyRegistration(response.data.token, phoneId).then(enrollOffered => {
          if (enrollOffered) return;
          this.loading = false;
          return this.successLogin(response.data.token);
        });
      },
      error: err => {
        this.errorLogin(err?.error?.message || err?.error?.code || err?.message);
        this.loading = false;
      }
    });
  }
  signIn() {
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
  _maybeTriggerMfaStep(token, identifier) {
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
  onMfaCompleted(finalToken) {
    this.showMfaStep = false;
    this.appLoginToken = finalToken;
    const identifier = this._pendingMfaIdentifier;
    this._pendingMfaIdentifier = "";
    this._offerPasskeyRegistration(finalToken, identifier).then(enrollOffered => {
      if (enrollOffered) return;
      this.loading = false;
      this.successLogin(finalToken);
    });
  }
  successLogin(token) {
    if (this.oidcRequestId) {
      void this._completeOidcAndRedirect(token);
      return;
    }
    this._authService.handleRedirect(this.projectFlow, this.project._id, token, "login");
  }
  _completeOidcAndRedirect(token) {
    var _this8 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const requestId = _this8.oidcRequestId;
      if (!requestId) {
        _this8._authService.handleRedirect(_this8.projectFlow, _this8.project._id, token, "login");
        return;
      }
      try {
        const res = yield _this8._oidcV3Service.completeAuthorization(token, requestId);
        if (res?.data?.redirectTo) {
          window.location.href = res.data.redirectTo;
          return;
        }
        throw new Error("missing_oidc_redirect");
      } catch (err) {
        const errKey = err?.error?.message || err?.error?.code || err?.message;
        _this8.errorLogin(errKey);
        _this8.loading = false;
        _this8._changeDetectorRef.markForCheck();
      }
    })();
  }
  errorLogin(error) {
    const rawKey = typeof error === "string" ? error.trim() : "";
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
      message: messageKey
    };
    this.showAlert = true;
    this._changeDetectorRef.detectChanges();
    setTimeout(() => {
      this.showAlert = false;
      this._changeDetectorRef.detectChanges();
    }, 10000);
  }
  sendOTP(event, gateway) {
    var _this9 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event.preventDefault();
      _this9._stopWebOtpListener();
      _this9._resetV2OtpDigits();
      _this9.sendingOTP = true;
      switch (_this9.typeLogin) {
        case "email":
          _this9._passwordlessService.sendEmailValidation(_this9.signInForm.value.email, _this9.location).subscribe({
            next: response => {
              _this9.emailValidation = response.data;
              _this9.emailSent = true;
              _this9._startTimer(_this9.typeLogin);
              _this9.sendingOTP = false;
            },
            error: err => {
              console.error({
                err
              });
              _this9.errorLogin(err?.error?.message || err?.error?.code || err?.message);
              _this9.sendingOTP = false;
            }
          });
          break;
        case "phone":
          _this9._passwordlessService.sendPhoneValidation(_this9.signInForm.value.countryCode, _this9.signInForm.value.phone, gateway, _this9.location).subscribe({
            next: response => {
              _this9.phoneValidation = response.data;
              _this9.smsSent = true;
              _this9._startTimer(_this9.typeLogin);
              _this9._startWebOtpListener();
              _this9.sendingOTP = false;
            },
            error: err => {
              _this9.errorLogin(err?.error?.message || err?.error?.code || err?.message);
              _this9.sendingOTP = false;
            }
          });
          break;
      }
    })();
  }
  _startTimer(field) {
    let interval;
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
  stopTimer() {
    if (this.emailValidation) this.emailValidation.diff = 0;
    if (this.phoneValidation) this.phoneValidation.diff = 0;
  }
  createAccount() {
    window.location.href = `${environments_environment__WEBPACK_IMPORTED_MODULE_9__.environment.kycUrl}/kyc/project/${this.project._id}`;
  }
  get hasEmailChannel() {
    return Boolean(this.projectFlow?.loginSettings?.email || this.projectFlow?.loginSettings?.magicLink);
  }
  get canOfferMagicLink() {
    return Boolean(this.projectFlow?.loginSettings?.magicLink);
  }
  canSendMagicLink() {
    if (!this.canOfferMagicLink || this.sendingMagicLink || this.magicLinkCooldown > 0 || this.loading) {
      return false;
    }
    const email = `${this.signInForm?.get("email")?.value || ""}`.trim();
    return Boolean(email && email.length >= 6 && email.length <= 254 && this.isValidEmail(email));
  }
  sendMagicLink(event) {
    var _this10 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      event?.preventDefault();
      if (!_this10.canSendMagicLink() || !_this10.project?._id) return;
      const email = `${_this10.signInForm.get("email")?.value || ""}`.trim().toLowerCase();
      _this10.sendingMagicLink = true;
      _this10.showAlert = false;
      _this10._changeDetectorRef.markForCheck();
      try {
        const res = yield _this10._magicLinkV3Service.send({
          project: _this10.project._id,
          projectFlow: _this10.projectFlow?._id,
          email,
          language: _this10.language || "en",
          oidcRequestId: _this10.oidcRequestId
        });
        localStorage.setItem("defaultEmail", email);
        _this10.magicLinkSent = true;
        _this10.magicLinkEmailMasked = res.data.emailMasked || _this10._maskEmail(email);
        _this10._startMagicLinkCooldown(res.data.cooldownSeconds || 60);
      } catch (err) {
        const raw = err?.error?.message || err?.error?.code || err?.message || "";
        const errKey = typeof raw === "string" ? raw.replace(/^\d{3}:/, "").trim() : "";
        _this10.errorLogin(errKey || "unexpected_error");
      } finally {
        _this10.sendingMagicLink = false;
        _this10._changeDetectorRef.markForCheck();
      }
    })();
  }
  resetMagicLinkState() {
    this._stopMagicLinkCooldown();
    this.magicLinkSent = false;
    this.magicLinkEmailMasked = "";
    this.magicLinkCooldown = 0;
    this._changeDetectorRef.markForCheck();
  }
  _startMagicLinkCooldown(seconds) {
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
  _stopMagicLinkCooldown() {
    if (this._magicLinkCooldownTimer) {
      clearInterval(this._magicLinkCooldownTimer);
      this._magicLinkCooldownTimer = null;
    }
  }
  /**
   * Whether the project flow exposes passkey login, used to render the dedicated passkey CTA.
   */
  get canOfferPasskey() {
    return Boolean(this.projectFlow?.loginSettings?.allowPasskeys);
  }
  /**
   * Surface the passkey CTA whenever passkeys are enabled on the flow and supported by the browser.
   */
  get showPasskeyButton() {
    return this.canOfferPasskey && this.passkeySupported;
  }
  /**
   * Explicit passkey sign-in entry point (supports both contact-scoped and usernameless passkeys).
   */
  signInWithPasskey() {
    var _this11 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this11.loading || !_this11.canOfferPasskey) return;
      const identifier = _this11.typeLogin === "email" ? `${_this11.signInForm.value.email || ""}`.trim() : `${_this11.signInForm.value.phone ? `${_this11.signInForm.value.countryCode || ""}${_this11.signInForm.value.phone}` : ""}`.trim();
      _this11.loading = true;
      _this11._changeDetectorRef.markForCheck();
      const loggedIn = yield _this11._checkAndLoginWithPasskey(identifier);
      if (!loggedIn) {
        _this11.loading = false;
        _this11.errorLogin(_this11.lastPasskeyAttemptFound ? "passkey_login_failed" : "passkey_not_found");
        _this11._changeDetectorRef.markForCheck();
      }
    })();
  }
  /**
   * Masked representation of the destination the OTP was sent to (privacy-friendly).
   */
  get maskedDestination() {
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
  _maskEmail(email) {
    if (!email || !email.includes("@")) return email;
    const [localPart, domain] = email.split("@");
    const visible = localPart.slice(0, 1);
    const maskedLocal = localPart.length > 1 ? `${visible}${"•".repeat(Math.min(localPart.length - 1, 4))}` : visible;
    return `${maskedLocal}@${domain}`;
  }
  /**
   * Resets the OTP step so the user can edit their email/phone again.
   */
  changeContact() {
    this._stopWebOtpListener();
    this._resetV2OtpDigits();
    this.stopTimer();
    this.passkeyExistsForContact = false;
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
  get isDark() {
    const background = this.project?.branding?.backgroundColor;
    if (background) {
      return this._isColorDark(background);
    }
    if (!(0,_angular_common__WEBPACK_IMPORTED_MODULE_28__.isPlatformBrowser)(this.platformId) || typeof window === "undefined" || !window.matchMedia) {
      return false;
    }
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }
  _isColorDark(color) {
    const hex = color.replace("#", "").trim();
    if (hex.length !== 3 && hex.length !== 6) return false;
    const normalized = hex.length === 3 ? hex.split("").map(c => c + c).join("") : hex;
    const r = parseInt(normalized.substring(0, 2), 16);
    const g = parseInt(normalized.substring(2, 4), 16);
    const b = parseInt(normalized.substring(4, 6), 16);
    if ([r, g, b].some(v => Number.isNaN(v))) return false;
    // Perceived luminance (ITU-R BT.601)
    const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    return luminance < 0.5;
  }
  onLogoLoad(event) {
    const img = event.target;
    if (!img) return;
    this.logoMetrics = (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_4__.resolveLogoMetrics)(img.naturalWidth, img.naturalHeight);
    this._changeDetectorRef.markForCheck();
  }
  _startWebOtpListener() {
    var _this12 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!(0,_angular_common__WEBPACK_IMPORTED_MODULE_28__.isPlatformBrowser)(_this12.platformId) || typeof window === "undefined") return;
      if (!("OTPCredential" in window) || !navigator.credentials) return;
      _this12._stopWebOtpListener();
      const ac = new AbortController();
      _this12._otpAbortController = ac;
      try {
        const content = yield navigator.credentials.get({
          otp: {
            transport: ["sms"]
          },
          signal: ac.signal
        });
        if (!content?.code) return;
        const rawCode = content.code.replace(/\D/g, "").slice(0, 6);
        if (rawCode.length === 6) {
          const controlName = _this12.typeLogin === "phone" ? "phoneOTP" : "emailOTP";
          const control = _this12.signInForm.get(controlName);
          if (control) {
            control.setValue(rawCode);
            control.markAsDirty();
            control.markAsTouched();
            _this12._changeDetectorRef.markForCheck();
            setTimeout(() => _this12.signIn());
          }
        }
      } catch (err) {
        if (err?.name === "AbortError") {
          return;
        }
        console.warn("WebOTP error:", err);
      }
    })();
  }
  _stopWebOtpListener() {
    if (this._otpAbortController) {
      this._otpAbortController.abort();
      this._otpAbortController = null;
    }
  }
  onOtpEnter(event) {
    event.preventDefault();
    const controlName = this.typeLogin === "email" ? "emailOTP" : "phoneOTP";
    if (this.signInForm.get(controlName)?.value?.length === 6) {
      this.signIn();
    }
  }
  get showBiometricButton() {
    return Boolean(this.projectFlow?.loginSettings?.faceLiveness);
  }
  get linkedSmartEnrollProject() {
    return this.projectFlow?.linkedProjectsMeta?.find(p => p.status === "active" && p.flowType === "onboarding");
  }
  get linkedHumanAuthnProject() {
    return this.projectFlow?.linkedProjectsMeta?.find(p => p.status === "active" && p.flowType === "humanAuthn");
  }
  get biometricButtonMode() {
    return "humanAuthn";
  }
  get biometricButtonLabel() {
    return this.linkedHumanAuthnProject ? "login.continue_with_human_id" : "login.continue_with_face";
  }
  get biometricButtonIcon() {
    return this.linkedHumanAuthnProject ? "qr_code_scanner" : "face";
  }
  _prepareAntiBotChallenge() {
    var _this13 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!(0,_angular_common__WEBPACK_IMPORTED_MODULE_28__.isPlatformBrowser)(_this13.platformId) || !_this13.project?._id) return null;
      try {
        const headers = yield _this13._antiBotChallengeService.prepareVerificationHeaders(_this13.project._id);
        _this13.antiBotHeaders = headers;
        sessionStorage.setItem(`verifik_antibot_headers_${_this13.project._id}`, JSON.stringify(headers));
        return headers;
      } catch (err) {
        console.warn("[AntiBot] Background challenge preparation failed", err);
        return null;
      }
    })();
  }
  onBiometricActionClick() {
    void this._prepareAntiBotChallenge();
    const storage = this.linkedHumanAuthnProject?.humanAuthn?.storageProvider || "ipfs";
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
        queryParams: {
          identifier,
          direct: "selfie"
        }
      });
    } else {
      this._router.navigate(["/sign-in", this.project._id, "human-id"]);
    }
  }
  get signUpProjects() {
    return (this.projectFlow?.linkedProjectsMeta || []).filter(p => p.status === "active" && p.allowSignUpRedirect === true);
  }
  get showSignUpLink() {
    return this.signUpProjects.length > 0 || Boolean(this.kycProjectFlow);
  }
  onSignUpClick(event) {
    event.preventDefault();
    const eligible = this.signUpProjects;
    if (eligible.length === 0 && this.kycProjectFlow) {
      const isV2Onboarding = this.kycProjectFlow.enrollmentClient === "v2" || Boolean(this.kycProjectFlow.verifyStyle);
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
      const primary = eligible.find(p => p._id === primaryId);
      if (primary) {
        this.selectSignUpProject(primary);
        return;
      }
    }
    const isPrimary = eligible.find(p => p.isPrimarySignUp);
    if (isPrimary) {
      this.selectSignUpProject(isPrimary);
      return;
    }
    this.showSignUpPicker = true;
    this._changeDetectorRef.markForCheck();
  }
  selectSignUpProject(target) {
    this.showSignUpPicker = false;
    const returnTo = encodeURIComponent(`/sign-in/${this.project._id}`);
    const basePath = target.target === "business" ? "/verify-business" : "/verify";
    this._router.navigateByUrl(`${basePath}/${target._id}?returnTo=${returnTo}`);
  }
  closeSignUpPicker() {
    this.showSignUpPicker = false;
    this._changeDetectorRef.markForCheck();
  }
  static #_ = this.ɵfac = function AuthSignInComponent_Factory(t) {
    return new (t || AuthSignInComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_27__.PLATFORM_ID), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_32__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_32__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_core_services_app_service__WEBPACK_IMPORTED_MODULE_13__.AppService), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_14__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_27__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_core_services_country_service__WEBPACK_IMPORTED_MODULE_15__.CountryService), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_modules_demo_demo_service__WEBPACK_IMPORTED_MODULE_16__.DemoService), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_31__.UntypedFormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](_passwordless_service__WEBPACK_IMPORTED_MODULE_17__.PasswordlessService), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_core_services_project_storage_service__WEBPACK_IMPORTED_MODULE_18__.ProjectStorageService), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](_fuse_services_splash_screen__WEBPACK_IMPORTED_MODULE_19__.FuseSplashScreenService), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_33__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_core_services_passkey_v3_service__WEBPACK_IMPORTED_MODULE_20__.PasskeyV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_core_services_oidc_v3_service__WEBPACK_IMPORTED_MODULE_21__.OidcV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_core_services_biometric_security_service__WEBPACK_IMPORTED_MODULE_22__.BiometricSecurityService), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_core_services_magic_link_v3_service__WEBPACK_IMPORTED_MODULE_23__.MagicLinkV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_core_services_mfa_v3_service__WEBPACK_IMPORTED_MODULE_24__.MfaV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_25__.AntiBotChallengeService), _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdirectiveInject"](_smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_26__.SmartLinkRuntimeService, 8));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵdefineComponent"]({
    type: AuthSignInComponent,
    selectors: [["auth-sign-in"]],
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], ["class", "w-full min-h-[100dvh] flex flex-col items-center justify-center p-6 bg-slate-50", 4, "ngIf"], ["class", "w-full min-h-[100dvh] flex flex-col items-center justify-center custom-theme-background signin-root", 3, "dark", "ngStyle", "--custom-theme-background-color", "--style-cta", "--style-cta-text", "--title", "--body", 4, "ngIf"], [1, "w-full", "min-h-[100dvh]", "flex", "flex-col", "items-center", "justify-center", "p-6", "bg-slate-50"], [1, "w-full", "max-w-md", "bg-white", "rounded-2xl", "shadow-lg", "border", "border-slate-100", "p-6", "sm:p-8", "flex", "flex-col", "items-center", "text-center", "gap-4"], [3, "languageChange"], [1, "w-full", "text-left", 3, "appearance", "type"], [1, "w-full", "min-h-[100dvh]", "flex", "flex-col", "items-center", "justify-center", "custom-theme-background", "signin-root", 3, "ngStyle"], ["ngClass.lt-md", "hidden", 1, "language-selector", 3, "languageChange"], [1, "flex", "overflow-hidden", "min-h-[100dvh]", "w-full", "signin-layout"], [1, "flex", "flex-col", "items-center", "justify-center", "w-full", "p-6", "md:p-12", "signin-panel", "signin-panel__left", 3, "ngClass"], [1, "mx-auto", "w-full", "max-w-md", "signin-card"], ["ngClass.gt-sm", "hidden", 1, "w-full", "flex", "flex-row", "items-center", "justify-start", "mb-6"], [1, "language-selector", "relative", 3, "languageChange"], ["class", "flex justify-center mb-8 signin-card__logo", 4, "ngIf"], [4, "ngIf", "ngIfElse"], ["passkeyOrSignIn", ""], [3, "isVerifikProject", "brandingImage", "showHighlight", "highlightTitle", "highlightSubtitle"], [3, "continue", 4, "ngIf"], ["class", "fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4", 4, "ngIf"], [1, "flex", "justify-center", "mb-8", "signin-card__logo"], ["alt", "Brand Logo", 1, "object-contain", "transition-all", "duration-200", 3, "src", "load"], [3, "token", "mode", "buttonColor", "buttonTextColor", "titleColor", "textColor", "completed"], [1, "signin-card__trust", "flex", "items-center", "justify-center", "gap-1.5", "mt-8"], [1, "signin-card__trust-icon"], [1, "text-xs", "font-medium"], ["signInMainContent", ""], [1, "signin-passkey-enroll", "flex", "flex-col", "items-center", "w-full"], [1, "signin-passkey-enroll__icon", "mb-6", "flex", "h-16", "w-16", "items-center", "justify-center", "rounded-2xl"], ["svgIcon", "fingerprint", 1, "signin-passkey-enroll__icon-glyph"], [1, "mb-2", "text-center", "text-2xl", "md:text-3xl", "font-semibold", "tracking-tight"], [1, "mb-8", "px-2", "text-center", "text-base", "font-medium", "leading-relaxed"], ["type", "button", 1, "signin-passkey-button", "w-full", "h-12", "min-h-12", "rounded-xl", "font-semibold", "text-base", "transition-all", "duration-200", "mb-3", 3, "disabled", "click"], ["class", "signin-passkey-button__content", 4, "ngIf"], [3, "diameter", 4, "ngIf"], ["type", "button", 1, "signin-passkey-enroll__skip", "w-full", "rounded-xl", "py-3", "font-semibold", "transition-colors", 3, "disabled", "click"], [1, "signin-passkey-button__content"], ["svgIcon", "fingerprint", 1, "signin-passkey-button__icon"], [3, "diameter"], [1, "mb-3", "text-4xl", "md:text-5xl", "font-semibold", "leading-tight", "text-center", "signin-card__title"], ["class", "flex items-center justify-center gap-1 mb-8 text-base font-normal signin-card__signup-link", 3, "color", 4, "ngIf"], ["class", "mb-6 signin-alert block", 3, "appearance", "showIcon", "type", 4, "ngIf"], [1, "w-full", "signin-form", 3, "formGroup"], ["class", "signin-tabs mb-7", 4, "ngIf"], [4, "ngIf"], ["class", "px-0", 4, "ngIf"], ["emailTabContent", ""], ["phoneTabContent", ""], ["v2OtpBlock", ""], ["otpHeader", ""], [1, "flex", "flex-col", "items-center", "w-full", "mt-6"], ["class", "grid grid-cols-2 w-full gap-3", 4, "ngIf"], ["class", "w-full signin-form__button signin-form__button--modern h-12 min-h-12 rounded-xl font-semibold text-base", "mat-flat-button", "", 3, "disabled", "background-color", "color", "click", 4, "ngIf"], ["type", "button", "class", "w-full signin-form__button signin-form__button--modern h-12 min-h-12 rounded-xl font-semibold text-base", "mat-flat-button", "", 3, "disabled", "background-color", "color", "click", 4, "ngIf"], ["type", "button", "class", "signin-magic-link-button w-full h-12 min-h-12 mt-3 rounded-xl font-semibold text-base transition-all duration-200", 3, "disabled", "click", 4, "ngIf"], ["class", "flex items-center gap-4 my-6 signin-form__divider", 4, "ngIf"], ["class", "flex flex-col w-full mb-3", 4, "ngIf"], ["class", "flex flex-col w-full", 4, "ngIf"], [1, "flex", "items-center", "justify-center", "gap-1", "mb-8", "text-base", "font-normal", "signin-card__signup-link"], [1, "font-semibold", "hover:underline", "cursor-pointer", "transition-colors", 3, "click"], [1, "mb-6", "signin-alert", "block", 3, "appearance", "showIcon", "type"], [1, "signin-tabs", "mb-7"], [1, "signin-tabs__track", "flex", "gap-1", "p-1", "rounded-xl"], ["type", "button", 1, "signin-tab", "flex-1", "inline-flex", "items-center", "justify-center", "gap-2", "px-4", "py-2.5", "text-sm", "font-semibold", "rounded-lg", "transition-all", "duration-200", 3, "click"], [1, "signin-tab__icon"], [4, "ngTemplateOutlet"], [1, "px-0"], [1, "signin-form__tab-content"], ["class", "signin-magic-link-sent rounded-2xl border border-slate-200/90 bg-slate-50/70 p-6 text-center", 4, "ngIf"], ["class", "w-full flex flex-col relative signin-otp", 4, "ngIf"], [1, "signin-magic-link-sent", "rounded-2xl", "border", "border-slate-200/90", "bg-slate-50/70", "p-6", "text-center"], [1, "mx-auto", "mb-4", "flex", "h-12", "w-12", "items-center", "justify-center", "rounded-2xl", "bg-blue-50", "text-blue-600"], [1, "!h-6", "!w-6", "!text-[24px]"], [1, "text-lg", "font-semibold", "mb-1.5"], [1, "text-sm", "leading-relaxed", "mb-4"], [1, "flex", "flex-col", "gap-2.5"], ["type", "button", 1, "signin-magic-link-button", "w-full", "h-11", "min-h-11", "rounded-xl", "font-semibold", "text-sm", "transition-all", "duration-200", 3, "disabled", "click"], ["type", "button", 1, "w-full", "py-2", "text-xs", "font-semibold", "hover:underline", "transition-colors", 3, "click"], ["class", "sa-v2-field", "for", "email", 4, "ngIf", "ngIfElse"], ["legacyEmailInput", ""], ["for", "email", 1, "sa-v2-field"], ["type", "email", "autocomplete", "email webauthn", "formControlName", "email", "id", "email", "required", "", 1, "sa-v2-input", 3, "readOnly"], ["class", "sa-v2-error", 4, "ngIf"], [1, "sa-v2-error"], ["appearance", "outline", 1, "w-full", "signin-form__field"], ["for", "email", 1, "signin-form__label"], ["autocomplete", "email webauthn", "formControlName", "email", "id", "email", "matInput", "", "required", "", 3, "readOnly"], ["class", "signin-form__error", 4, "ngIf"], [1, "signin-form__error"], [1, "w-full", "flex", "flex-col", "relative", "signin-otp"], ["legacyEmailOtp", ""], ["class", "otp-loading-overlay", 4, "ngIf"], [4, "ngTemplateOutlet", "ngTemplateOutletContext"], [1, "signin-otp__input-wrap", "relative", "w-full", "mt-1"], ["type", "text", "id", "emailOTP", "formControlName", "emailOTP", "inputmode", "numeric", "autocomplete", "one-time-code", "pattern", "[0-9]*", "maxlength", "6", "placeholder", "\u00B7\u00B7\u00B7\u00B7\u00B7\u00B7", 1, "signin-otp__single-input", "w-full", 3, "keydown.enter"], [1, "otp-loading-overlay"], ["class", "sa-v2-field", "for", "phone", 4, "ngIf", "ngIfElse"], ["legacyPhoneInput", ""], ["for", "phone", 1, "sa-v2-field"], [1, "sa-v2-phone-row"], ["formControlName", "countryCode", "id", "countryCode", 1, "sa-v2-select", 3, "change"], [3, "value", 4, "ngFor", "ngForOf"], ["type", "tel", "inputmode", "tel", "autocomplete", "tel webauthn", "formControlName", "phone", "id", "phone", "required", "", 1, "sa-v2-input", 3, "readOnly"], [3, "value"], [1, "flex", "gap-2"], ["fieldClass", "w-32 sm:w-36 signin-form__field", "label", "login.code", "selectId", "countryCode", 1, "flex-shrink-0", 3, "control", "readOnly", "required", "selectionChange"], ["appearance", "outline", 1, "flex-1", "signin-form__field"], ["for", "phone", 1, "signin-form__label"], ["autocomplete", "tel webauthn", "formControlName", "phone", "id", "phone", "matInput", "", "required", "", 3, "readOnly"], ["legacyPhoneOtp", ""], ["type", "text", "id", "phoneOTP", "formControlName", "phoneOTP", "inputmode", "numeric", "autocomplete", "one-time-code", "pattern", "[0-9]*", "maxlength", "6", "placeholder", "\u00B7\u00B7\u00B7\u00B7\u00B7\u00B7", 1, "signin-otp__single-input", "w-full", 3, "keydown.enter"], [1, "sa-v2-otp-wrap"], [1, "sa-v2-otp-heading"], [1, "sa-v2-contact-card"], [1, "sa-v2-contact-info"], ["class", "sa-v2-contact-icon", "viewBox", "0 0 20 20", "aria-hidden", "true", 4, "ngIf"], [1, "sa-v2-contact-value"], ["type", "button", 1, "sa-v2-change-btn", 3, "disabled", "click"], ["viewBox", "0 0 16 16", "aria-hidden", "true"], ["d", "M11.2 2.3a1.5 1.5 0 0 1 2.1 2.1l-7.6 7.6-2.9.8.8-2.9 7.6-7.6Z", "fill", "none", "stroke", "currentColor", "stroke-width", "1.5", "stroke-linejoin", "round"], [1, "sa-v2-otp", 3, "paste"], ["type", "text", "inputmode", "numeric", "maxlength", "6", 3, "name", "value", "input", "keydown", 4, "ngFor", "ngForOf"], ["class", "sa-v2-resend-row", 4, "ngIf"], ["viewBox", "0 0 20 20", "aria-hidden", "true", 1, "sa-v2-contact-icon"], ["x", "2.5", "y", "4.5", "width", "15", "height", "11", "rx", "2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "m3 5.5 7 5 7-5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round", "stroke-linejoin", "round"], ["x", "5.5", "y", "2.5", "width", "9", "height", "15", "rx", "2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M8.5 14.5h3", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round"], ["type", "text", "inputmode", "numeric", "maxlength", "6", 3, "name", "value", "input", "keydown"], [1, "sa-v2-resend-row"], ["viewBox", "0 0 20 20", "aria-hidden", "true"], ["cx", "10", "cy", "10", "r", "7.5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M10 6v4.2l2.8 1.8", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "signin-otp__header", "flex", "items-start", "justify-between", "gap-3", "mb-3"], [1, "min-w-0"], [1, "signin-otp__title", "text-base", "font-semibold"], [1, "signin-otp__subtitle", "text-sm", "mt-0.5", "truncate"], ["type", "button", 1, "signin-otp__change", "shrink-0", "text-sm", "font-semibold", "hover:underline", 3, "click"], [1, "grid", "grid-cols-2", "w-full", "gap-3"], ["class", "signin-form__button signin-form__button--modern h-12 min-h-12 w-full rounded-xl font-semibold text-base", "mat-flat-button", "", 3, "col-span-2", "disabled", "background-color", "color", "click", 4, "ngIf"], ["mat-flat-button", "", 1, "signin-form__button", "signin-form__button--modern", "h-12", "min-h-12", "w-full", "rounded-xl", "font-semibold", "text-base", 3, "disabled", "click"], [1, "signin-form__button-content"], [1, "signin-form__button-icon"], ["mat-flat-button", "", 1, "w-full", "signin-form__button", "signin-form__button--modern", "h-12", "min-h-12", "rounded-xl", "font-semibold", "text-base", 3, "disabled", "click"], ["type", "button", "mat-flat-button", "", 1, "w-full", "signin-form__button", "signin-form__button--modern", "h-12", "min-h-12", "rounded-xl", "font-semibold", "text-base", 3, "disabled", "click"], ["type", "button", 1, "signin-magic-link-button", "w-full", "h-12", "min-h-12", "mt-3", "rounded-xl", "font-semibold", "text-base", "transition-all", "duration-200", 3, "disabled", "click"], [1, "flex", "items-center", "gap-4", "my-6", "signin-form__divider"], [1, "flex-1", "border-t", "signin-form__divider-line"], [1, "text-sm", "font-medium"], [1, "flex", "flex-col", "w-full", "mb-3"], ["type", "button", 1, "signin-biometric-button", "w-full", "h-12", "min-h-12", "rounded-xl", "font-semibold", "text-base", "transition-all", "duration-200", 3, "disabled", "click"], [1, "signin-biometric-button__content"], [1, "signin-biometric-button__icon"], [1, "flex", "flex-col", "w-full"], ["type", "button", 1, "signin-passkey-button", "w-full", "h-12", "min-h-12", "rounded-xl", "font-semibold", "text-base", "transition-all", "duration-200", 3, "disabled", "click"], [1, "flex", "items-center", "justify-center", "gap-1.5", "mt-2.5", "signin-passkey-helper"], [1, "signin-passkey-helper__icon"], [1, "text-xs"], ["matTooltipPosition", "above", 1, "signin-passkey-helper__info", 3, "matTooltip"], [3, "continue"], [1, "fixed", "inset-0", "z-50", "flex", "items-center", "justify-center", "bg-black/50", "p-4"], [1, "bg-white", "rounded-2xl", "p-6", "max-w-sm", "w-full", "shadow-2xl"], [1, "text-lg", "font-bold", "text-slate-900", "mb-1"], [1, "text-xs", "text-slate-500", "mb-4"], [1, "flex", "flex-col", "gap-2"], ["type", "button", "class", "w-full text-left p-3 rounded-xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/50 transition-all flex items-center justify-between", 3, "click", 4, "ngFor", "ngForOf"], ["type", "button", 1, "w-full", "mt-4", "py-2", "text-xs", "font-semibold", "text-slate-500", "hover:text-slate-800", "text-center", 3, "click"], ["type", "button", 1, "w-full", "text-left", "p-3", "rounded-xl", "border", "border-slate-200", "hover:border-indigo-500", "hover:bg-indigo-50/50", "transition-all", "flex", "items-center", "justify-between", 3, "click"], [1, "text-sm", "font-semibold", "text-slate-800"], [1, "text-xs", "text-slate-500"], [1, "text-slate-400"]],
    template: function AuthSignInComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_27__["ɵɵtemplate"](0, AuthSignInComponent_ng_container_0_Template, 3, 2, "ng-container", 0);
      }
    },
    dependencies: [app_core_components_country_code_select_country_code_select_component__WEBPACK_IMPORTED_MODULE_7__.CountryCodeSelectComponent, _passkey_success_passkey_success_component__WEBPACK_IMPORTED_MODULE_10__.PasskeySuccessComponent, _mfa_step_mfa_step_component__WEBPACK_IMPORTED_MODULE_11__.AuthMfaStepComponent, _angular_common__WEBPACK_IMPORTED_MODULE_28__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_28__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_28__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_28__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_28__.NgTemplateOutlet, _angular_common__WEBPACK_IMPORTED_MODULE_28__.NgStyle, _angular_common__WEBPACK_IMPORTED_MODULE_28__.LowerCasePipe, _angular_flex_layout__WEBPACK_IMPORTED_MODULE_34__.FlexLayoutModule, _angular_flex_layout_extended__WEBPACK_IMPORTED_MODULE_35__.DefaultClassDirective, _angular_flex_layout_extended__WEBPACK_IMPORTED_MODULE_35__.DefaultStyleDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_31__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_31__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_31__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_31__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.PatternValidator, _fuse_components_alert__WEBPACK_IMPORTED_MODULE_3__.FuseAlertComponent, app_layout_common_languages_languages_component__WEBPACK_IMPORTED_MODULE_8__.LanguagesComponent, _angular_material_button__WEBPACK_IMPORTED_MODULE_36__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_36__.MatButton, _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_37__.MatCheckboxModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_38__.MatFormFieldModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_38__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_38__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_38__.MatError, _angular_material_icon__WEBPACK_IMPORTED_MODULE_39__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_39__.MatIcon, _angular_material_input__WEBPACK_IMPORTED_MODULE_40__.MatInputModule, _angular_material_input__WEBPACK_IMPORTED_MODULE_40__.MatInput, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_41__.MatProgressSpinnerModule, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_41__.MatProgressSpinner, _angular_material_select__WEBPACK_IMPORTED_MODULE_42__.MatSelectModule, _angular_material_tabs__WEBPACK_IMPORTED_MODULE_43__.MatTabsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_31__.FormControlName, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_33__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_33__.TranslocoDirective, app_shared_components_verifik_media_display__WEBPACK_IMPORTED_MODULE_12__.VerifikMediaDisplayComponent, _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_44__.MatTooltipModule, _angular_material_tooltip__WEBPACK_IMPORTED_MODULE_44__.MatTooltip],
    styles: [".signin-panel__left {\n  background-color: var(--custom-theme-background-color, var(--custom-verifik-background, #ffffff));\n}\n.signin-panel__right {\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 3rem;\n}\n\n.signin-card__title {\n  font-weight: 700;\n  letter-spacing: -0.025em;\n  line-height: 1.2;\n}\n\n.signin-card__trust {\n  color: #94a3b8;\n}\n.signin-card__trust-icon.mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  line-height: 14px;\n}\n\n.signin-tabs__track {\n  background-color: #f1f5f9;\n  border: 1px solid rgba(226, 232, 240, 0.8);\n}\n.signin-tabs .signin-tab {\n  color: #64748b;\n  background-color: transparent;\n  box-shadow: none;\n}\n.signin-tabs .signin-tab .signin-tab__icon.mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  line-height: 18px;\n}\n.signin-tabs .signin-tab:hover:not(.active) {\n  color: #475569;\n}\n.signin-tabs .signin-tab.active {\n  background-color: #ffffff;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.12);\n}\n\n.signin-form {\n  /* Mobile responsiveness for OTP component */\n}\n.signin-form__tab-content {\n  min-width: 100%;\n  padding: 0;\n}\n.signin-form__field {\n  margin-bottom: 1rem;\n}\n.signin-form__field .mat-mdc-form-field-outline {\n  color: var(--custom-verifik-accent-300, #cbd5e1);\n}\n.signin-form__field .mat-mdc-form-field-focus-overlay {\n  background-color: transparent;\n}\n.signin-form__field.mat-focused .mat-mdc-form-field-outline {\n  color: var(--custom-verifik-primary-500, #6366f1);\n}\n.signin-form__field.mat-focused .mat-mdc-form-field-label {\n  color: var(--custom-verifik-primary-600, #4f46e5);\n}\n.signin-form__field .mat-mdc-form-field-label {\n  color: var(--custom-verifik-accent-600, #475569);\n}\n.signin-form__field .mat-mdc-input-element {\n  color: var(--custom-verifik-accent-800, #1e293b);\n  font-family: \"Poppins\", sans-serif;\n}\n.signin-form__field .mat-mdc-form-field-required-marker {\n  color: var(--custom-verifik-warn-500, #ef4444);\n}\n.signin-form__input {\n  font-size: 1rem !important;\n}\n.signin-form__label {\n  color: #64748b;\n  font-weight: 500;\n  font-size: 0.875rem;\n}\n.signin-form__tab-content {\n  min-width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n@media (max-width: 640px) {\n  .signin-form__tab-content {\n    min-width: auto;\n  }\n  .signin-form :host ::ng-deep one-time-password-input .otp-input-container {\n    gap: 0.5rem;\n    justify-content: center;\n  }\n  .signin-form :host ::ng-deep one-time-password-input .otp-digit {\n    width: 2.5rem !important;\n    height: 2.5rem !important;\n    padding: 0.5rem !important;\n  }\n  .signin-form :host ::ng-deep one-time-password-input .otp-digit-text {\n    font-size: 1.5rem !important;\n  }\n}\n.signin-form__tab-label {\n  color: var(--custom-verifik-accent-600, #475569);\n  font-weight: 500;\n  text-transform: uppercase;\n  font-size: 0.875rem;\n  letter-spacing: 0.05em;\n}\n.signin-form__tab-label:hover {\n  color: var(--custom-verifik-primary-600, #4f46e5);\n}\n.signin-form__error {\n  color: #dc2626;\n  font-size: 0.875rem;\n  margin-top: 0.5rem;\n  font-weight: 500;\n}\n.signin-form__actions {\n  gap: 0.75rem;\n  margin-top: 2rem;\n}\n.signin-form__button--modern {\n  min-height: 3rem;\n  padding: 0.75rem 1.5rem;\n  border-radius: 0.75rem;\n  font-weight: 600;\n  font-size: 1rem;\n  text-transform: none;\n  letter-spacing: 0;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.signin-form__button--modern:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;\n}\n.signin-form__button--modern:active:not(:disabled) {\n  transform: translateY(0);\n}\n.signin-form__button--modern:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  transform: none;\n}\n.signin-form__divider {\n  color: #94a3b8;\n}\n.signin-form__biometrics-button--modern {\n  min-height: 3rem;\n  padding: 0.75rem 1.5rem;\n  border-radius: 0.75rem;\n  font-weight: 600;\n  font-size: 1rem;\n  text-transform: none;\n  letter-spacing: 0;\n  background-color: transparent;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.signin-form__biometrics-button--modern:hover {\n  background-color: rgba(99, 102, 241, 0.05);\n  transform: translateY(-2px);\n}\n.signin-form__biometrics-button--modern:active {\n  transform: translateY(0);\n}\n.signin-form__toggle-password .mat-icon {\n  color: var(--custom-verifik-accent-500, #64748b);\n}\n.signin-form__toggle-password:hover .mat-icon {\n  color: var(--custom-verifik-primary-500, #6366f1);\n}\n\n/* One-time-password-input component styling */\n:host ::ng-deep one-time-password-input .otp-input-container {\n  gap: 1rem;\n}\n:host ::ng-deep one-time-password-input .otp-digit {\n  border-color: var(--custom-verifik-accent-300, #cbd5e1);\n  background-color: var(--custom-verifik-background, #ffffff);\n}\n:host ::ng-deep one-time-password-input .otp-digit:hover {\n  border-color: var(--custom-verifik-primary-400, #818cf8);\n}\n:host ::ng-deep one-time-password-input .otp-digit--active {\n  border-color: var(--custom-verifik-primary-500, #6366f1);\n  box-shadow: 0 0 0 2px var(--custom-verifik-primary-200, #c7d2fe);\n}\n:host ::ng-deep one-time-password-input .otp-digit--error {\n  border-color: var(--custom-verifik-warn-500, #ef4444);\n}\n:host ::ng-deep one-time-password-input .otp-digit--disabled {\n  background-color: var(--custom-verifik-accent-100, #f1f5f9);\n  border-color: var(--custom-verifik-accent-200, #e2e8f0);\n  color: var(--custom-verifik-accent-400, #94a3b8);\n}\n:host ::ng-deep one-time-password-input .otp-digit-text {\n  color: var(--custom-verifik-accent-800, #1e293b);\n}\n:host ::ng-deep one-time-password-input .otp-digit-text--disabled {\n  color: var(--custom-verifik-accent-400, #94a3b8);\n}\n:host ::ng-deep one-time-password-input .otp-cursor-blink {\n  background-color: var(--custom-verifik-primary-500, #6366f1);\n}\n:host ::ng-deep one-time-password-input .mat-progress-spinner {\n  color: var(--custom-verifik-primary-500, #6366f1);\n}\n\n.welcome__step {\n  background-color: #e4e9f1;\n  border-radius: 12px;\n  height: 24px;\n  margin-right: 12px;\n  min-height: 24px;\n  min-width: 24px;\n  padding: 2px;\n  text-align: center;\n  width: 24px;\n}\n.welcome__step mat-icon {\n  transform: scale(0.8);\n  margin-left: -2px;\n  margin-top: -1px;\n}\n.welcome__step--large {\n  border-radius: 18px;\n  font-size: 14px;\n  height: 36px;\n  min-height: 36px;\n  min-width: 36px;\n  padding: 4px;\n  width: 36px;\n}\n.welcome__step--large mat-icon {\n  transform: scale(0.8);\n  margin-left: 0;\n  margin-top: 0;\n}\n.welcome__image {\n  width: 162px;\n}\n.welcome__step-column {\n  margin-top: 24px;\n}\n.welcome__step-row {\n  padding: 12px 0;\n}\n.welcome__step-row--active {\n  font-weight: 600;\n}\n.welcome__step-row--condensed {\n  padding: 8px 0;\n}\n.welcome__step-row--forward {\n  z-index: 9999;\n}\n.welcome__step-number {\n  display: block;\n}\n.welcome__step-number--large {\n  height: 24px;\n  min-height: 24px;\n  min-width: 24px;\n  padding: 2px;\n  width: 24px;\n}\n.welcome__step-text {\n  padding: 2px;\n  background-color: #e4e9f1;\n  border-radius: 12px;\n}\n.welcome__step-text--large {\n  padding: 8px 12px;\n  font-size: 14px;\n  height: 36px;\n  border-radius: 18px;\n  min-width: 180px;\n}\n.welcome__icon--medium {\n  font-size: 64px;\n}\n.welcome__icon--medium.mat-icon {\n  height: 64px;\n  width: 64px;\n}\n.welcome__icon--large {\n  font-size: 128px;\n}\n.welcome__icon--large.mat-icon {\n  height: 128px;\n  width: 128px;\n}\n.welcome__icon--rounded {\n  font-size: 96px;\n}\n.welcome__icon--rounded.mat-icon {\n  border-radius: 64px;\n  height: 128px;\n  width: 128px;\n}\n\n.verify__chip {\n  height: 40px !important;\n  border-radius: 20px !important;\n}\n.verify__chip .mdc-evolution-chip__action {\n  padding-left: 4px;\n  padding-right: 4px;\n}\n.verify__chip .mdc-evolution-chip__action:before {\n  border-radius: 20px !important;\n}\n.verify__chip--large {\n  height: 48px !important;\n  border-radius: 24px !important;\n}\n.verify__chip--large .mdc-evolution-chip__action:before {\n  border-radius: 24px !important;\n}\n.verify__chip--no-border .mdc-evolution-chip__action:before {\n  border: none !important;\n}\n.verify__icon {\n  font-size: small;\n}\n.verify__icon--color-white {\n  color: #ffffff;\n  border-radius: 24px;\n}\n\n/* Responsive design with Tailwind breakpoints */\n@media (max-width: 767px) {\n  .signin-form__actions {\n    margin-top: 1.5rem;\n  }\n  .signin-form__button {\n    min-height: 3rem;\n    padding: 0.75rem 1rem;\n    font-size: 0.875rem;\n  }\n  .signin-form__biometrics-button {\n    min-height: 3rem;\n    padding: 0.75rem 1rem;\n    font-size: 0.875rem;\n  }\n}\n.language-selector {\n  margin: 48px;\n  position: absolute;\n  top: 0;\n  right: 0;\n  z-index: 20;\n}\n@media screen and (max-width: 959px) {\n  .language-selector {\n    margin: 8px;\n  }\n}\n@media (max-width: 380px) {\n  .language-selector {\n    margin: 4px !important;\n  }\n}\n.language-selector.relative {\n  position: relative;\n  top: auto;\n  right: auto;\n  margin: 0;\n}\n\n.custom-theme-background {\n  background-color: var(--custom-theme-background-color, var(--custom-verifik-background, #ffffff));\n}\n\n.signin-alert {\n  border-radius: 0.75rem;\n  padding: 1rem;\n}\n\n.otp-loading-overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background-color: var(--custom-theme-background-color, var(--custom-verifik-background, #ffffff));\n  opacity: 0.6;\n  z-index: 10;\n  border-radius: 8px;\n}\n.otp-loading-overlay mat-spinner ::ng-deep circle {\n  stroke: var(--custom-verifik-primary-500, #6366f1);\n}\n\n.signin-form__button-icon.mat-icon,\n.signin-form .signin-tab__icon.mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  line-height: 18px;\n  margin: 0;\n}\n.signin-form__button-content {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  line-height: 1;\n  white-space: nowrap;\n}\n.signin-form__divider {\n  color: #94a3b8;\n}\n.signin-form__divider-line {\n  border-color: #e2e8f0;\n}\n\n.signin-form__button.mat-mdc-button-base .mdc-button__label,\n.signin-form__biometrics-button.mat-mdc-button-base .mdc-button__label {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n}\n.signin-form__button.mat-mdc-button-base:disabled, .signin-form__button.mat-mdc-button-base.mat-mdc-button-disabled,\n.signin-form__biometrics-button.mat-mdc-button-base:disabled,\n.signin-form__biometrics-button.mat-mdc-button-base.mat-mdc-button-disabled {\n  opacity: 0.4;\n  filter: saturate(0.65);\n  box-shadow: none !important;\n  transform: none !important;\n}\n\n.signin-passkey-button {\n  background-color: #0f172a;\n  color: #ffffff;\n  border: 1px solid #0f172a;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.12);\n  cursor: pointer;\n}\n.signin-passkey-button__content {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  line-height: 1;\n  white-space: nowrap;\n}\n.signin-passkey-button__icon.mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  line-height: 20px;\n  margin: 0;\n}\n.signin-passkey-button:hover:not(:disabled) {\n  background-color: #1e293b;\n  transform: translateY(-2px);\n  box-shadow: 0 8px 18px -8px rgba(15, 23, 42, 0.5);\n}\n.signin-passkey-button:active:not(:disabled) {\n  transform: translateY(0);\n}\n.signin-passkey-button:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  transform: none;\n}\n\n.signin-passkey-helper {\n  color: #64748b;\n}\n.signin-passkey-helper__icon.mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n  line-height: 15px;\n  color: #10b981;\n}\n.signin-passkey-helper__info.mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n  line-height: 15px;\n  color: #94a3b8;\n  cursor: help;\n  transition: color 0.15s ease;\n}\n.signin-passkey-helper__info.mat-icon:hover {\n  color: #64748b;\n}\n\n.signin-passkey-enroll__icon {\n  background-color: #eff6ff;\n  border: 1px solid #dbeafe;\n  box-shadow: inset 0 1px 2px rgba(59, 130, 246, 0.08);\n}\n.signin-passkey-enroll__icon-glyph.mat-icon {\n  font-size: 32px;\n  width: 32px;\n  height: 32px;\n  line-height: 32px;\n  color: #2563eb;\n}\n.signin-passkey-enroll__skip {\n  background: none;\n  border: none;\n  cursor: pointer;\n}\n.signin-passkey-enroll__skip:hover:not(:disabled) {\n  color: #0f172a !important;\n}\n.signin-passkey-enroll__skip:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.signin-otp__change {\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n}\n\n.custom-theme-background.dark .signin-tabs__track {\n  background-color: rgba(31, 41, 55, 0.7);\n  border-color: rgba(55, 65, 81, 0.8);\n}\n.custom-theme-background.dark .signin-tab {\n  color: #94a3b8;\n}\n.custom-theme-background.dark .signin-tab:hover:not(.active) {\n  color: #cbd5e1;\n}\n.custom-theme-background.dark .signin-tab.active {\n  background-color: #0b0f1a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);\n}\n.custom-theme-background.dark .signin-form__divider-line {\n  border-color: #1f2937;\n}\n.custom-theme-background.dark .signin-form__label {\n  color: #94a3b8;\n}\n.custom-theme-background.dark .signin-passkey-button {\n  background-color: #ffffff;\n  color: #0b0f1a;\n  border-color: #ffffff;\n}\n.custom-theme-background.dark .signin-passkey-button:hover:not(:disabled) {\n  background-color: #e2e8f0;\n}\n.custom-theme-background.dark .signin-passkey-helper {\n  color: #94a3b8;\n}\n.custom-theme-background.dark .signin-passkey-enroll__icon {\n  background-color: rgba(37, 99, 235, 0.15);\n  border-color: rgba(59, 130, 246, 0.35);\n}\n.custom-theme-background.dark .signin-passkey-enroll__icon-glyph.mat-icon {\n  color: #93c5fd;\n}\n.custom-theme-background.dark .signin-passkey-enroll__skip:hover:not(:disabled) {\n  color: #e2e8f0 !important;\n}\n.custom-theme-background.dark .signin-card__trust {\n  color: #64748b;\n}\n.custom-theme-background.dark .signin-panel__left {\n  background-color: var(--custom-theme-background-color, #0b0f1a);\n}\n.custom-theme-background.dark ::ng-deep one-time-password-input .otp-digit {\n  background-color: rgba(17, 24, 39, 0.6);\n  border-color: #374151;\n}\n.custom-theme-background.dark ::ng-deep one-time-password-input .otp-digit-text {\n  color: #e5e7eb;\n}\n.custom-theme-background.dark .otp-loading-overlay {\n  background-color: rgba(11, 15, 26, 0.7);\n}\n.custom-theme-background.dark .signin-panel--centered .signin-card {\n  background: #111827;\n  border-color: #1f2937;\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);\n}\n.custom-theme-background.dark .signin-biometric-button {\n  border-color: var(--style-cta, #818cf8);\n  color: var(--style-cta, #818cf8);\n}\n.custom-theme-background.dark .signin-biometric-button:hover:not(:disabled) {\n  background-color: rgba(129, 140, 248, 0.12);\n}\n.custom-theme-background.dark .signin-otp__single-input {\n  background-color: rgba(17, 24, 39, 0.8);\n  border-color: #374151;\n  color: #f1f5f9;\n}\n.custom-theme-background.dark .signin-otp__single-input:focus {\n  border-color: var(--style-cta, #818cf8);\n  box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.3);\n}\n\n.signin-panel--centered {\n  max-width: 100% !important;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.signin-panel--centered .signin-card {\n  background: #ffffff;\n  border-radius: 1.5rem;\n  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04);\n  border: 1px solid rgba(226, 232, 240, 0.8);\n  padding: 2.5rem;\n}\n\n.signin-biometric-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 1.5px solid var(--style-cta, #6366f1);\n  background-color: transparent;\n  color: var(--style-cta, #6366f1);\n  cursor: pointer;\n}\n.signin-biometric-button:hover:not(:disabled) {\n  background-color: rgba(99, 102, 241, 0.08);\n}\n.signin-biometric-button__content {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.signin-biometric-button__icon {\n  font-size: 1.25rem;\n  width: 1.25rem;\n  height: 1.25rem;\n}\n\n.signin-otp__single-input {\n  font-family: ui-monospace, SFMono-Regular, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace;\n  font-size: 1.625rem;\n  font-weight: 600;\n  letter-spacing: 0.42em;\n  text-align: center;\n  min-height: 54px;\n  height: 54px;\n  padding: 0.5rem 1rem;\n  border-radius: 0.75rem;\n  border: 1.5px solid var(--custom-verifik-accent-300, #cbd5e1);\n  background-color: #ffffff;\n  color: var(--custom-verifik-accent-800, #0f172a);\n  box-sizing: border-box;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.signin-otp__single-input::placeholder {\n  letter-spacing: 0.35em;\n  color: #94a3b8;\n}\n.signin-otp__single-input:focus {\n  outline: none;\n  border-color: var(--style-cta, #6366f1);\n  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);\n}\n.signin-otp__single-input.has-error {\n  border-color: #ef4444;\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);\n}\n\n.signin-root[data-verify-style] {\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n}\n.signin-root[data-verify-style] .signin-panel__left {\n  background-color: var(--custom-theme-background-color, var(--style-page, #ffffff));\n}\n.signin-root[data-verify-style] .signin-card {\n  width: 100% !important;\n  max-width: 440px !important;\n  background: var(--style-card, #ffffff) !important;\n  border: var(--style-card-border, 0) !important;\n  box-shadow: var(--style-card-shadow, 0 20px 45px -20px rgba(15, 23, 42, 0.12)) !important;\n  border-radius: var(--style-radius-card, 28px) !important;\n  padding: 36px 32px 32px !important;\n  box-sizing: border-box;\n}\n.signin-root[data-verify-style] .signin-card__logo {\n  justify-content: flex-start !important;\n  margin-bottom: 20px !important;\n}\n.signin-root[data-verify-style] .signin-card__logo img {\n  display: block;\n  width: auto !important;\n  object-fit: contain;\n  object-position: left center;\n}\n.signin-root[data-verify-style] .signin-card__title {\n  font-family: var(--style-display, \"Inter\", sans-serif) !important;\n  font-size: var(--style-headline, 32px) !important;\n  font-weight: var(--style-display-weight, 700) !important;\n  letter-spacing: var(--style-display-tracking, -0.03em) !important;\n  text-transform: var(--style-display-transform, none) !important;\n  line-height: var(--style-display-line, 1.1) !important;\n  text-align: var(--style-headline-align, left) !important;\n  color: var(--style-ink, var(--title, #0f172a)) !important;\n  margin-bottom: 10px !important;\n}\n.signin-root[data-verify-style] .signin-card__signup-link {\n  justify-content: flex-start !important;\n  font-size: 14.5px !important;\n  margin-bottom: 24px !important;\n  color: var(--style-body, var(--body, #64748b)) !important;\n}\n.signin-root[data-verify-style] .signin-card__signup-link a {\n  color: var(--style-mark, var(--accent, var(--style-cta, #2642ff))) !important;\n  font-weight: 600;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n.signin-root[data-verify-style] .signin-tabs {\n  margin-bottom: 20px !important;\n}\n.signin-root[data-verify-style] .signin-tabs__track {\n  background-color: var(--style-segment, #f7fafc) !important;\n  border-radius: var(--style-radius-button, 9999px) !important;\n  border: 1px solid var(--style-line, rgba(204, 209, 218, 0.7)) !important;\n  padding: 4px !important;\n}\n.signin-root[data-verify-style] .signin-tabs .signin-tab {\n  border-radius: var(--style-radius-button, 9999px) !important;\n  color: var(--style-body, #666666);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 14px;\n  font-weight: 500;\n  padding: 8px 14px;\n}\n.signin-root[data-verify-style] .signin-tabs .signin-tab.active {\n  background-color: var(--style-segment-on, #ffffff) !important;\n  color: var(--style-segment-on-text, var(--style-mark, var(--style-ink))) !important;\n  font-weight: 600;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);\n}\n.signin-root[data-verify-style] .sa-v2-field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  width: 100%;\n  font-family: var(--style-label-font, var(--style-body-font, \"Inter\", sans-serif));\n  font-size: var(--style-label-size, 14px);\n  font-weight: 500;\n  letter-spacing: var(--style-label-tracking, 0);\n  text-transform: var(--style-label-transform, none);\n  color: var(--style-label, var(--style-body, #666666));\n}\n.signin-root[data-verify-style] .sa-v2-input,\n.signin-root[data-verify-style] .sa-v2-select {\n  width: 100%;\n  border: 1px solid var(--style-line, #ccd1da);\n  border-radius: var(--style-radius-input, 16px);\n  padding: 12px 14px;\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 16px;\n  font-weight: 400;\n  letter-spacing: 0;\n  text-transform: none;\n  color: var(--style-ink, var(--title, #010333));\n  background: var(--style-input-bg, #ffffff);\n  box-sizing: border-box;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.signin-root[data-verify-style] .sa-v2-input:focus,\n.signin-root[data-verify-style] .sa-v2-select:focus {\n  outline: none;\n  border-color: var(--style-focus, var(--style-cta, #2642ff));\n}\n.signin-root[data-verify-style] .sa-v2-select {\n  appearance: none !important;\n  cursor: pointer;\n  padding-right: 36px;\n  padding-inline-end: 36px;\n  background-color: var(--style-input-bg, #ffffff);\n  background-image: url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E\");\n  background-position: right 12px center;\n  background-repeat: no-repeat;\n  background-size: 15px 15px;\n}\n.signin-root[data-verify-style] .sa-v2-select::picker-icon {\n  display: none !important;\n}\n.signin-root[data-verify-style] .sa-v2-select::-ms-expand {\n  display: none;\n}\n.signin-root[data-verify-style] .sa-v2-phone-row {\n  display: flex;\n  gap: 8px;\n  width: 100%;\n}\n.signin-root[data-verify-style] .sa-v2-phone-row .sa-v2-select {\n  max-width: 116px;\n  padding-right: 32px;\n  padding-inline-end: 32px;\n  background-position: right 10px center;\n  flex-shrink: 0;\n}\n.signin-root[data-verify-style] .sa-v2-error {\n  font-size: 12.5px;\n  font-weight: 500;\n  color: #dc2626;\n  letter-spacing: 0;\n  text-transform: none;\n}\n.signin-root[data-verify-style] .sa-v2-otp-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  width: 100%;\n}\n.signin-root[data-verify-style] .sa-v2-otp-heading {\n  font-family: var(--style-display, var(--style-body-font, \"Inter\", sans-serif));\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title, #010333));\n}\n.signin-root[data-verify-style] .sa-v2-contact-card {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 12px;\n  border-radius: 12px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.24));\n  background: var(--style-input-bg, #ffffff);\n  box-sizing: border-box;\n}\n.signin-root[data-verify-style] .sa-v2-contact-info {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n}\n.signin-root[data-verify-style] .sa-v2-contact-icon {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n  color: var(--style-body, #666666);\n}\n.signin-root[data-verify-style] .sa-v2-contact-value {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title, #010333));\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.signin-root[data-verify-style] .sa-v2-change-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 10px;\n  border-radius: 8px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.28));\n  background: var(--style-card, #ffffff);\n  color: var(--style-ink, var(--title, #010333));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.signin-root[data-verify-style] .sa-v2-change-btn svg {\n  width: 13px;\n  height: 13px;\n}\n.signin-root[data-verify-style] .sa-v2-change-btn:hover:not(:disabled) {\n  background: rgba(127, 127, 127, 0.08);\n  border-color: var(--style-ink, var(--title));\n}\n.signin-root[data-verify-style] .sa-v2-otp {\n  display: flex;\n  gap: 8px;\n  width: 100%;\n}\n.signin-root[data-verify-style] .sa-v2-otp input {\n  width: 100%;\n  min-width: 0;\n  flex: 1;\n  text-align: center;\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 24px;\n  font-weight: 600;\n  padding: 12px 4px;\n  border: 1px solid var(--style-line, #ccd1da);\n  border-radius: var(--style-radius-input, 16px);\n  background: var(--style-input-bg, #ffffff);\n  color: var(--style-ink, var(--title, #010333));\n  box-sizing: border-box;\n}\n.signin-root[data-verify-style] .sa-v2-otp input:focus {\n  outline: none;\n  border-color: var(--style-focus, var(--style-cta, #2642ff));\n}\n.signin-root[data-verify-style] .sa-v2-resend-row {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--style-body, #666666);\n  font-variant-numeric: tabular-nums;\n}\n.signin-root[data-verify-style] .sa-v2-resend-row svg {\n  width: 15px;\n  height: 15px;\n  opacity: 0.8;\n}\n.signin-root[data-verify-style] .signin-form__field .mdc-text-field--outlined {\n  background-color: var(--style-input-bg, #ffffff) !important;\n  border-radius: var(--style-radius-input, 0.75rem) !important;\n}\n.signin-root[data-verify-style] .signin-form__field .mat-mdc-input-element {\n  color: var(--style-ink, var(--title, #0f172a)) !important;\n  font-family: var(--style-body-font, \"Inter\", sans-serif) !important;\n}\n.signin-root[data-verify-style] .signin-form__field .mat-mdc-form-field-label,\n.signin-root[data-verify-style] .signin-form__field .signin-form__label {\n  color: var(--style-body, #475569) !important;\n}\n.signin-root[data-verify-style] .signin-form__button--modern {\n  min-height: 48px !important;\n  height: 48px !important;\n  border-radius: var(--style-radius-button, 100px) !important;\n  border: var(--style-cta-border, none) !important;\n  box-shadow: var(--style-cta-shadow, none) !important;\n  font-family: var(--style-body-font, \"Inter\", sans-serif) !important;\n  font-size: var(--style-cta-size, 15px) !important;\n  font-weight: var(--style-cta-weight, 500) !important;\n  padding: var(--style-cta-pad, 11px 24px) !important;\n}\n.signin-root[data-verify-style] .signin-biometric-button,\n.signin-root[data-verify-style] .signin-passkey-button,\n.signin-root[data-verify-style] .signin-magic-link-button {\n  border-radius: var(--style-secondary-radius, 0.75rem) !important;\n  border: var(--style-secondary-border, 1.5px solid var(--accent, var(--style-cta, #6366f1))) !important;\n  color: var(--accent, var(--style-cta, #6366f1)) !important;\n}\n.signin-root[data-verify-style] .signin-card__trust {\n  color: var(--style-label, #8d8d8d) !important;\n  margin-top: 24px !important;\n}\n@media (max-width: 1023px) {\n  .signin-root[data-verify-style] verifik-media-display .verifik-media-panel {\n    display: none !important;\n  }\n}\n\n.signin-root[data-verify-style=e] .signin-card__logo,\n.signin-root[data-verify-style=e] .signin-card__signup-link {\n  justify-content: center !important;\n}\n\n.signin-root[data-verify-style=d] {\n  color-scheme: dark;\n}\n.signin-root[data-verify-style=d] .signin-card__signup-link {\n  justify-content: flex-start;\n}\n.signin-root[data-verify-style=d] .signin-card__signup-link a {\n  color: #60a5fa !important;\n}\n.signin-root[data-verify-style=d] .signin-biometric-button,\n.signin-root[data-verify-style=d] .signin-passkey-button,\n.signin-root[data-verify-style=d] .signin-magic-link-button {\n  background-color: rgba(59, 130, 246, 0.12);\n  border-color: #3b82f6 !important;\n  color: #93c5fd !important;\n}\n.signin-root[data-verify-style=d] .signin-form__divider-line {\n  border-color: #1e3a5f !important;\n}\n\n.signin-root[data-verify-style=f] .signin-tabs__track {\n  border: 1.5px solid #000000 !important;\n}\n\n.signin-magic-link-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background-color: transparent;\n  border: 1.5px solid var(--style-cta, #6366f1);\n  color: var(--style-cta, #6366f1);\n  cursor: pointer;\n}\n.signin-magic-link-button:hover:not(:disabled) {\n  background-color: rgba(99, 102, 241, 0.06);\n}\n.signin-magic-link-button:disabled {\n  opacity: 0.48;\n  cursor: not-allowed;\n}"],
    encapsulation: 2,
    data: {
      animation: _fuse_animations__WEBPACK_IMPORTED_MODULE_2__.fuseAnimations
    }
  });
}


/***/ }),

/***/ 78912:
/*!********************************************************!*\
  !*** ./src/app/modules/auth/sign-in/sign-in.routes.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var app_modules_auth_sign_in_sign_in_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! app/modules/auth/sign-in/sign-in.component */ 73015);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! environments/environment */ 4254);


const defaultPath = window.location.hostname.includes("localhost") || window.location.hostname.includes("staging-access.verifik.co") ? `/sign-in/${environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.sandboxProject}` : `/sign-in/${environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.verifikProject}`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  path: "",
  pathMatch: "full",
  redirectTo: defaultPath
}, {
  path: ":id/biometrics",
  redirectTo: ":id/human-id",
  pathMatch: "full"
}, {
  path: ":id/human-id",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_modules_auth_verify_verify-selfie_component_ts"), __webpack_require__.e("src_app_modules_auth_human-id-login_human-id-login_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ../human-id-login/human-id-login.component */ 29779)).then(m => m.HumanIdLoginComponent)
}, {
  path: ":id",
  component: app_modules_auth_sign_in_sign_in_component__WEBPACK_IMPORTED_MODULE_0__.AuthSignInComponent
}]);

/***/ })

}]);