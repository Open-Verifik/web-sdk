"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_auth_magic-link_magic-link_routes_ts"],{

/***/ 81729:
/*!************************************************************************!*\
  !*** ./src/app/modules/auth/magic-link/magic-link-verify.component.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MagicLinkVerifyComponent: () => (/* binding */ MagicLinkVerifyComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/button */ 21516);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/icon */ 27975);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/material/progress-spinner */ 20213);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngneat/transloco */ 76106);
/* harmony import */ var _mfa_step_mfa_step_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../mfa-step/mfa-step.component */ 28343);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 54711);
/* harmony import */ var app_core_services_magic_link_v3_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! app/core/services/magic-link-v3.service */ 59308);
/* harmony import */ var app_core_services_mfa_v3_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! app/core/services/mfa-v3.service */ 8120);
/* harmony import */ var app_core_services_oidc_v3_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! app/core/services/oidc-v3.service */ 19081);
/* harmony import */ var app_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! app/core/auth/auth.service */ 60374);
/* harmony import */ var _fuse_services_splash_screen__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @fuse/services/splash-screen */ 91502);




















function MagicLinkVerifyComponent_ng_container_0_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "img", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("src", ctx_r2.inspectData.branding.logo, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵsanitizeUrl"])("alt", ctx_r2.inspectData.projectName || "Logo");
  }
}
function MagicLinkVerifyComponent_ng_container_0_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "mat-spinner", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "h1", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("diameter", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r3.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r3.state === "loading" ? t_r1("login.magic_link_checking") : t_r1("login.magic_link_signing_in"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r3.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_please_wait"), " ");
  }
}
function MagicLinkVerifyComponent_ng_container_0_ng_container_5_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 20)(1, "mat-icon", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, "mail_outline");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r9.inspectData.emailMasked);
  }
}
const _c0 = function (a0) {
  return {
    project: a0
  };
};
function MagicLinkVerifyComponent_ng_container_0_ng_container_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 13)(2, "mat-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, "mark_email_read");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "h1", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "p", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](8, MagicLinkVerifyComponent_ng_container_0_ng_container_5_div_8_Template, 5, 1, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function MagicLinkVerifyComponent_ng_container_0_ng_container_5_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r11);
      const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r10.confirmAndSignIn(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function MagicLinkVerifyComponent_ng_container_0_ng_container_5_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r11);
      const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r12.backToSignIn());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r4.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_confirm_title", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpureFunction1"](13, _c0, (ctx_r4.inspectData == null ? null : ctx_r4.inspectData.projectName) || "Verifik")), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r4.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_confirm_subtitle"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r4.inspectData == null ? null : ctx_r4.inspectData.emailMasked);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("background-color", ctx_r4.buttonColor)("color", ctx_r4.buttonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_confirm_cta"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_back_to_sign_in"), " ");
  }
}
function MagicLinkVerifyComponent_ng_container_0_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "auth-mfa-step", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("completed", function MagicLinkVerifyComponent_ng_container_0_ng_container_6_Template_auth_mfa_step_completed_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r15);
      const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r14.onMfaCompleted($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("token", ctx_r5.mfaToken)("mode", ctx_r5.mfaMode)("buttonColor", ctx_r5.buttonColor)("buttonTextColor", ctx_r5.buttonTextColor)("titleColor", ctx_r5.titleColor)("textColor", ctx_r5.textColor);
  }
}
function MagicLinkVerifyComponent_ng_container_0_ng_container_7_p_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2).$implicit;
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r16.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_redirecting"), " ");
  }
}
function MagicLinkVerifyComponent_ng_container_0_ng_container_7_p_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "p", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r17.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", ctx_r17.verifiedEmail, " ");
  }
}
function MagicLinkVerifyComponent_ng_container_0_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 23)(2, "mat-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, "check_circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "h1", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](6, MagicLinkVerifyComponent_ng_container_0_ng_container_7_p_6_Template, 2, 3, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](7, MagicLinkVerifyComponent_ng_container_0_ng_container_7_p_7_Template, 2, 3, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r6.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_success_title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r6.willRedirect);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", !ctx_r6.willRedirect && ctx_r6.verifiedEmail);
  }
}
function MagicLinkVerifyComponent_ng_container_0_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 26)(2, "mat-icon", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](3, "link_off");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "h1", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](6, "p", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function MagicLinkVerifyComponent_ng_container_0_ng_container_8_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r21);
      const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r20.backToSignIn());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().$implicit;
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r7.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_error_title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("color", ctx_r7.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", t_r1(ctx_r7.errorKey), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("background-color", ctx_r7.buttonColor)("color", ctx_r7.buttonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", t_r1("login.magic_link_back_to_sign_in"), " ");
  }
}
function MagicLinkVerifyComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 1)(2, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](3, MagicLinkVerifyComponent_ng_container_0_div_3_Template, 2, 2, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](4, MagicLinkVerifyComponent_ng_container_0_ng_container_4_Template, 7, 7, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](5, MagicLinkVerifyComponent_ng_container_0_ng_container_5_Template, 13, 15, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](6, MagicLinkVerifyComponent_ng_container_0_ng_container_6_Template, 2, 6, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](7, MagicLinkVerifyComponent_ng_container_0_ng_container_7_Template, 8, 5, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](8, MagicLinkVerifyComponent_ng_container_0_ng_container_8_Template, 10, 11, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "div", 5)(10, "mat-icon", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11, "lock");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵstyleProp"]("background-color", ctx_r0.backgroundColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r0.inspectData == null ? null : ctx_r0.inspectData.branding == null ? null : ctx_r0.inspectData.branding.logo);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r0.state === "loading" || ctx_r0.state === "verifying");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r0.state === "confirm");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r0.state === "mfa");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r0.state === "success");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx_r0.state === "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](t_r1("login.secured_by"));
  }
}
class MagicLinkVerifyComponent {
  constructor(_route, _router, _magicLinkService, _mfaV3Service, _oidcV3Service, _authService, _splashScreenService, _translocoService, _cdr) {
    this._route = _route;
    this._router = _router;
    this._magicLinkService = _magicLinkService;
    this._mfaV3Service = _mfaV3Service;
    this._oidcV3Service = _oidcV3Service;
    this._authService = _authService;
    this._splashScreenService = _splashScreenService;
    this._translocoService = _translocoService;
    this._cdr = _cdr;
    this.state = "loading";
    this.token = "";
    this.projectId = "";
    this.oidcRequestId = null;
    this.inspectData = null;
    this.verifiedEmail = "";
    this.willRedirect = true;
    this.errorKey = "login.magic_link_invalid";
    this.mfaMode = "challenge";
    this.mfaToken = "";
    this._verifiedData = null;
  }
  ngOnInit() {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this._splashScreenService.hide();
      const params = _this._route.snapshot.queryParamMap;
      _this.token = (params.get("token") || "").trim();
      _this.projectId = (params.get("project") || "").trim();
      _this.oidcRequestId = (params.get("oidc_request") || "").trim() || null;
      if (!_this.token) {
        _this._setError("magic_link_invalid");
        return;
      }
      try {
        const res = yield _this._magicLinkService.inspect(_this.token);
        _this.inspectData = res.data;
        if (!_this.projectId && res.data.projectId) {
          _this.projectId = res.data.projectId;
        }
        if (!_this.oidcRequestId && res.data.oidcRequestId) {
          _this.oidcRequestId = res.data.oidcRequestId;
        }
        if (res.data.requiresConfirmation) {
          _this.state = "confirm";
          _this._cdr.markForCheck();
          return;
        }
        yield _this.confirmAndSignIn(false);
      } catch (err) {
        _this._setError(_this._extractErrorCode(err));
      }
    })();
  }
  confirmAndSignIn(confirmed = true) {
    var _this2 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.token || _this2.state === "verifying") return;
      _this2.state = "verifying";
      _this2._cdr.markForCheck();
      try {
        const res = yield _this2._magicLinkService.verify(_this2.token, confirmed);
        const data = res.data;
        _this2._verifiedData = data;
        _this2.verifiedEmail = data.authUser?.email || _this2.inspectData?.emailMasked || "";
        const claim = _this2._mfaV3Service.extractMfaClaim(data.token);
        if (claim.mfaPending && claim.mfaAction || claim.mfaAction === "optional_enroll") {
          _this2.mfaToken = data.token;
          _this2.mfaMode = claim.mfaAction;
          _this2.state = "mfa";
          _this2._cdr.markForCheck();
          return;
        }
        yield _this2._finalizeLogin(data.token);
      } catch (err) {
        const code = _this2._extractErrorCode(err);
        if (code === "magic_link_confirmation_required") {
          _this2.state = "confirm";
          _this2._cdr.markForCheck();
          return;
        }
        _this2._setError(code);
      }
    })();
  }
  onMfaCompleted(finalToken) {
    var _this3 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this3._finalizeLogin(finalToken);
      } catch (err) {
        _this3._setError(_this3._extractErrorCode(err));
      }
    })();
  }
  _finalizeLogin(finalToken) {
    var _this4 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const data = _this4._verifiedData;
      const finalProjectId = data?.projectId || _this4.projectId;
      const finalOidcRequestId = data?.oidcRequestId || _this4.oidcRequestId;
      _this4.state = "success";
      _this4._cdr.markForCheck();
      if (finalOidcRequestId) {
        const oidcRes = yield _this4._oidcV3Service.completeAuthorization(finalToken, finalOidcRequestId);
        if (oidcRes?.data?.redirectTo) {
          window.location.href = oidcRes.data.redirectTo;
          return;
        }
        throw new Error("missing_oidc_redirect");
      }
      const isVerifikPlatformProject = finalProjectId === environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.verifikProject || finalProjectId === environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.sandboxProject;
      const redirectUrl = (data?.redirectUrl || "").trim();
      if (!isVerifikPlatformProject && !redirectUrl) {
        _this4.willRedirect = false;
        _this4._cdr.markForCheck();
        return;
      }
      const minimalFlow = {
        integrations: {
          redirectUrl
        }
      };
      _this4._authService.handleRedirect(minimalFlow, finalProjectId, finalToken, "login");
    })();
  }
  backToSignIn() {
    if (this.projectId) {
      void this._router.navigate(["/sign-in", this.projectId], {
        queryParams: this.oidcRequestId ? {
          oidc_request: this.oidcRequestId
        } : undefined
      });
      return;
    }
    void this._router.navigate(["/"]);
  }
  get buttonColor() {
    return this.inspectData?.branding?.buttonColor || "#2563eb";
  }
  get buttonTextColor() {
    return this.inspectData?.branding?.buttonTextColor || "#ffffff";
  }
  get backgroundColor() {
    return this.inspectData?.branding?.backgroundColor || "#f8fafc";
  }
  get titleColor() {
    return this.inspectData?.branding?.titleColor || "#0f172a";
  }
  get textColor() {
    return this.inspectData?.branding?.textColor || "#475569";
  }
  _extractErrorCode(err) {
    const raw = err?.error?.message || err?.error?.code || err?.message || "";
    if (typeof raw === "string") {
      const clean = raw.replace(/^\d{3}:/, "").trim();
      if (clean) return clean;
    }
    return "magic_link_invalid";
  }
  _setError(code) {
    const loginKey = `login.${code}`;
    this.errorKey = this._translocoService.translate(loginKey) !== loginKey ? loginKey : "login.magic_link_invalid";
    this.state = "error";
    this._cdr.markForCheck();
  }
  static #_ = this.ɵfac = function MagicLinkVerifyComponent_Factory(t) {
    return new (t || MagicLinkVerifyComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_9__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](app_core_services_magic_link_v3_service__WEBPACK_IMPORTED_MODULE_3__.MagicLinkV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](app_core_services_mfa_v3_service__WEBPACK_IMPORTED_MODULE_4__.MfaV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](app_core_services_oidc_v3_service__WEBPACK_IMPORTED_MODULE_5__.OidcV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](app_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_6__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_fuse_services_splash_screen__WEBPACK_IMPORTED_MODULE_7__.FuseSplashScreenService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_10__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_8__.ChangeDetectorRef));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
    type: MagicLinkVerifyComponent,
    selectors: [["auth-magic-link-verify"]],
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "ml-verify-root", "min-h-[100dvh]", "w-full", "flex", "flex-col", "items-center", "justify-center", "p-6"], [1, "ml-verify-card", "w-full", "max-w-md", "rounded-2xl", "bg-white", "shadow-xl", "border", "border-slate-200/80", "p-8", "text-center"], ["class", "flex justify-center mb-6", 4, "ngIf"], [4, "ngIf"], [1, "mt-8", "flex", "items-center", "justify-center", "gap-1.5", "text-xs", "font-medium", "text-slate-400"], [1, "!h-3.5", "!w-3.5", "!text-[14px]"], [1, "flex", "justify-center", "mb-6"], [1, "max-h-12", "max-w-[200px]", "object-contain", 3, "src", "alt"], [1, "flex", "flex-col", "items-center", "gap-4", "py-6"], [3, "diameter"], [1, "text-xl", "font-semibold"], [1, "text-sm"], [1, "mx-auto", "mb-5", "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-2xl", "bg-blue-50", "text-blue-600"], [1, "!h-7", "!w-7", "!text-[28px]"], [1, "text-2xl", "font-semibold", "tracking-tight", "mb-2"], [1, "text-sm", "leading-relaxed", "mb-5"], ["class", "inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-1.5 text-sm font-medium text-slate-700 mb-6", 4, "ngIf"], ["type", "button", "mat-flat-button", "", 1, "w-full", "h-12", "min-h-12", "rounded-xl", "font-semibold", "text-base", 3, "click"], ["type", "button", 1, "w-full", "mt-3", "py-2.5", "text-sm", "font-medium", "text-slate-500", "hover:text-slate-800", "transition-colors", 3, "click"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "border", "border-slate-200", "bg-slate-50", "px-4", "py-1.5", "text-sm", "font-medium", "text-slate-700", "mb-6"], [1, "!h-4", "!w-4", "!text-[16px]", "text-slate-500"], [3, "token", "mode", "buttonColor", "buttonTextColor", "titleColor", "textColor", "completed"], [1, "mx-auto", "mb-5", "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-2xl", "bg-emerald-50", "text-emerald-600"], [1, "text-2xl", "font-semibold", "mb-2"], ["class", "text-sm", 3, "color", 4, "ngIf"], [1, "mx-auto", "mb-5", "flex", "h-14", "w-14", "items-center", "justify-center", "rounded-2xl", "bg-rose-50", "text-rose-600"], [1, "text-sm", "leading-relaxed", "mb-6"]],
    template: function MagicLinkVerifyComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](0, MagicLinkVerifyComponent_ng_container_0_Template, 14, 9, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_11__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgIf, _angular_material_button__WEBPACK_IMPORTED_MODULE_12__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_12__.MatButton, _angular_material_icon__WEBPACK_IMPORTED_MODULE_13__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_13__.MatIcon, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_14__.MatProgressSpinnerModule, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_14__.MatProgressSpinner, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_10__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_10__.TranslocoDirective, _mfa_step_mfa_step_component__WEBPACK_IMPORTED_MODULE_1__.AuthMfaStepComponent],
    styles: [".ml-verify-root {\n  font-family: inherit;\n}\n\n.ml-verify-card {\n  animation: mlFadeIn 180ms ease-out;\n}\n\n@keyframes mlFadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(6px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}"],
    encapsulation: 2
  });
}


/***/ }),

/***/ 62902:
/*!**************************************************************!*\
  !*** ./src/app/modules/auth/magic-link/magic-link.routes.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _magic_link_verify_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./magic-link-verify.component */ 81729);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  path: "verify",
  component: _magic_link_verify_component__WEBPACK_IMPORTED_MODULE_0__.MagicLinkVerifyComponent
}, {
  path: "",
  redirectTo: "verify",
  pathMatch: "full"
}]);

/***/ })

}]);