"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_auth_confirmation-required_confirmation-required_routes_ts"],{

/***/ 81651:
/*!***************************************************************************************!*\
  !*** ./src/app/modules/auth/confirmation-required/confirmation-required.component.ts ***!
  \***************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthConfirmationRequiredComponent: () => (/* binding */ AuthConfirmationRequiredComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/router */ 54711);
/* harmony import */ var _fuse_animations__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @fuse/animations */ 39004);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var _project__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../project */ 36012);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_flex_layout__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/flex-layout */ 73050);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ngneat/transloco */ 76106);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/forms */ 10843);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @angular/material/button */ 21516);
/* harmony import */ var _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/material/checkbox */ 65223);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/material/form-field */ 57277);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/material/icon */ 27975);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/material/input */ 54040);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/material/progress-spinner */ 20213);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/material/select */ 32580);
/* harmony import */ var _fuse_components_alert__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @fuse/components/alert */ 58250);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! rxjs */ 44659);
/* harmony import */ var app_layout_common_languages_languages_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! app/layout/common/languages/languages.component */ 51447);
/* harmony import */ var app_core_components_country_code_select_country_code_select_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! app/core/components/country-code-select/country-code-select.component */ 78933);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _kyc_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../kyc.service */ 57533);
/* harmony import */ var _fuse_services_splash_screen__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @fuse/services/splash-screen */ 91502);
/* harmony import */ var app_core_services_country_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! app/core/services/country.service */ 60816);
/* harmony import */ var app_modules_demo_demo_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! app/modules/demo/demo.service */ 66344);
/* harmony import */ var app_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! app/core/auth/auth.service */ 60374);
/* harmony import */ var app_core_services_app_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! app/core/services/app.service */ 81997);
/* harmony import */ var _angular_flex_layout_flex__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/flex-layout/flex */ 61170);




































const _c0 = ["otpNgForm"];
const _c1 = ["signUpNgForm"];
const _c2 = function (a0, a1) {
  return {
    method: a0,
    destination: a1
  };
};
function AuthConfirmationRequiredComponent_div_1_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 23)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "uppercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r6.project.branding.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind2"](3, 3, "signup.verify_code_sent", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction2"](8, _c2, ctx_r6.currentValidation.email ? "Verifik" : _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 6, ctx_r6.phoneGateway), ctx_r6.currentValidation.email || ctx_r6.currentValidation.countryCode + " " + ctx_r6.currentValidation.phone)), " ");
  }
}
function AuthConfirmationRequiredComponent_div_1_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r7.project.branding.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 3, "confirmation.pick_phone_gateway_title"), " ");
  }
}
function AuthConfirmationRequiredComponent_div_1_small_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "small", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_1_small_8_Template_small_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r16);
      const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r15.showUpdatePhoneCard());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r8.project.branding.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 3, "signup.change_your_phone_title"), " ");
  }
}
const _c3 = function (a1) {
  return ["/sign-up", a1];
};
function AuthConfirmationRequiredComponent_div_1_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 25)(1, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "a", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](6, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r9.project.branding.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 5, "login.no_account"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("routerLink", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](9, _c3, ctx_r9.project._id));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](6, 7, "login.register_here_link"));
  }
}
function AuthConfirmationRequiredComponent_div_1_fuse_alert_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "fuse-alert", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("appearance", "outline")("showIcon", false)("type", ctx_r10.alert.type)("@shake", ctx_r10.alert.type === "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 5, ctx_r10.alert.message), " ");
  }
}
function AuthConfirmationRequiredComponent_div_1_mat_form_field_13_mat_icon_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "mat-icon", 34);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("svgIcon", "heroicons_solid:eye");
  }
}
function AuthConfirmationRequiredComponent_div_1_mat_form_field_13_mat_icon_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "mat-icon", 34);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("svgIcon", "heroicons_solid:eye-slash");
  }
}
function AuthConfirmationRequiredComponent_div_1_mat_form_field_13_mat_error_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "mat-error", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 1, "login.required_otp"), " ");
  }
}
function AuthConfirmationRequiredComponent_div_1_mat_form_field_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "mat-form-field", 28)(1, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "input", 29, 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("input", function AuthConfirmationRequiredComponent_div_1_mat_form_field_13_Template_input_input_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r22);
      const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r21.onInput($event));
    })("keyup", function AuthConfirmationRequiredComponent_div_1_mat_form_field_13_Template_input_keyup_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r22);
      const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r23.checkSixDigits());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_1_mat_form_field_13_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r22);
      const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](_r17.type === "password" ? _r17.type = "text" : _r17.type = "password");
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, AuthConfirmationRequiredComponent_div_1_mat_form_field_13_mat_icon_7_Template, 1, 1, "mat-icon", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, AuthConfirmationRequiredComponent_div_1_mat_form_field_13_mat_icon_8_Template, 1, 1, "mat-icon", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](9, AuthConfirmationRequiredComponent_div_1_mat_form_field_13_mat_error_9_Template, 3, 3, "mat-error", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](5);
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r12.project.branding.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 7, "login.email_otp"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formControlName", "otp");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", _r17.type === "password");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", _r17.type === "text");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r12.otpForm.get("otp").hasError("required"));
  }
}
function AuthConfirmationRequiredComponent_div_1_div_14_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_1_div_14_button_1_Template_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r28);
      const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r27.sendPhoneOTP($event, "sms"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2, " SMS ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r25.project.branding.buttonTextColor)("background", ctx_r25.project.branding.buttonColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("col-span-2", ctx_r25.phoneGateway !== "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", !ctx_r25.canSendOTP());
  }
}
function AuthConfirmationRequiredComponent_div_1_div_14_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_1_div_14_button_2_Template_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r30);
      const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r29.sendPhoneOTP($event, "whatsapp"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2, " Whatsapp ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r26.project.branding.buttonTextColor)("background", ctx_r26.project.branding.buttonColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("col-span-2", ctx_r26.phoneGateway !== "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", !ctx_r26.canSendOTP());
  }
}
function AuthConfirmationRequiredComponent_div_1_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AuthConfirmationRequiredComponent_div_1_div_14_button_1_Template, 3, 7, "button", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, AuthConfirmationRequiredComponent_div_1_div_14_button_2_Template, 3, 7, "button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r13.phoneGateway === "sms" || ctx_r13.phoneGateway === "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r13.phoneGateway === "whatsapp" || ctx_r13.phoneGateway === "both");
  }
}
function AuthConfirmationRequiredComponent_div_1_div_15_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 2, "confirmation.remaining_time"), " ", ctx_r31.remainingTime, " ");
  }
}
function AuthConfirmationRequiredComponent_div_1_div_15_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 1, "confirmation.resend_code_part_one"));
  }
}
function AuthConfirmationRequiredComponent_div_1_div_15_a_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "a", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_1_div_15_a_3_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r35);
      const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r34._initValidations());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 1, "confirmation.resend_code_part_two"));
  }
}
function AuthConfirmationRequiredComponent_div_1_div_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AuthConfirmationRequiredComponent_div_1_div_15_span_1_Template, 3, 4, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, AuthConfirmationRequiredComponent_div_1_div_15_span_2_Template, 3, 3, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, AuthConfirmationRequiredComponent_div_1_div_15_a_3_Template, 3, 3, "a", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r14.remainingTime !== "Expired");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r14.remainingTime === "Expired");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r14.remainingTime === "Expired");
  }
}
function AuthConfirmationRequiredComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 6)(1, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "img", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "div", 9)(4, "div", 10)(5, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, AuthConfirmationRequiredComponent_div_1_div_6_Template, 5, 11, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, AuthConfirmationRequiredComponent_div_1_div_7_Template, 3, 5, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, AuthConfirmationRequiredComponent_div_1_small_8_Template, 3, 5, "small", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](9, AuthConfirmationRequiredComponent_div_1_div_9_Template, 7, 11, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](10, AuthConfirmationRequiredComponent_div_1_fuse_alert_10_Template, 3, 7, "fuse-alert", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "form", 16, 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](13, AuthConfirmationRequiredComponent_div_1_mat_form_field_13_Template, 10, 9, "mat-form-field", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](14, AuthConfirmationRequiredComponent_div_1_div_14_Template, 3, 2, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](15, AuthConfirmationRequiredComponent_div_1_div_15_Template, 4, 3, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](16, "div", 21)(17, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](19, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](20, "languages", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("languageChange", function AuthConfirmationRequiredComponent_div_1_Template_languages_languageChange_20_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r37);
      const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r36.onLanguageChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()()()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", ctx_r0.project.branding.logo, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.currentValidation.email || ctx_r0.currentValidation.phone && ctx_r0.phoneGateway !== "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.currentValidation.phone && ctx_r0.phoneGateway === "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.currentValidation.countryCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.kycProjectFlow);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.showAlert);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formGroup", ctx_r0.otpForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.currentValidation.email || ctx_r0.currentValidation.phone && ctx_r0.phoneGateway !== "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r0.loading && ctx_r0.currentValidation.phone && ctx_r0.phoneGateway === "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.remainingTime);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](19, 12, "powered_by_verifik"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("colorText", ctx_r0.project.branding.textColor);
  }
}
function AuthConfirmationRequiredComponent_div_2_div_1_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r43 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_2_div_1_button_14_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r43);
      const ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r42.continueWithoutKYC());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r41.project.branding.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 3, "add_biometrics.verifik_dismiss"), " ");
  }
}
function AuthConfirmationRequiredComponent_div_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 47)(1, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "img", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "h2", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](5, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "h3", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](8, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "div", 52)(10, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_2_div_1_Template_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r45);
      const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r44.startKYC());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](13, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](14, AuthConfirmationRequiredComponent_div_2_div_1_button_14_Template, 4, 5, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](5, 8, "add_biometrics.verifik_title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](8, 10, "add_biometrics.verifik_content"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r38.project.branding.buttonTextColor)("background", ctx_r38.project.branding.buttonColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](13, 12, "add_biometrics.verifik_button"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r38.showSkipDoingKYC);
  }
}
function AuthConfirmationRequiredComponent_div_2_ng_container_2_div_1_button_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r49 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_2_ng_container_2_div_1_button_18_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r49);
      const ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r48.continueWithoutKYC());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r47.project.branding.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 3, "add_biometrics.dismiss"), " ");
  }
}
function AuthConfirmationRequiredComponent_div_2_ng_container_2_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r51 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 57)(1, "div", 48)(2, "h1", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](5, "img", 59)(6, "img", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "h2", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](9, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "h3", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](12, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "div", 52)(14, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_2_ng_container_2_div_1_Template_button_click_14_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r51);
      const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r50.startKYC());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](17, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](18, AuthConfirmationRequiredComponent_div_2_ng_container_2_div_1_button_18_Template, 4, 5, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r46.project.branding.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 14, "signup.kyc_start_popup.project_title"), " ", ctx_r46.project.name, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r46.project.branding.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](9, 16, "signup.kyc_start_popup.title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](12, 18, "signup.kyc_start_popup.content"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r46.project.branding.buttonTextColor)("background", ctx_r46.project.branding.buttonColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](17, 20, "add_biometrics.button"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r46.showSkipDoingKYC);
  }
}
function AuthConfirmationRequiredComponent_div_2_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AuthConfirmationRequiredComponent_div_2_ng_container_2_div_1_Template, 19, 22, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r39.isVerifikProject);
  }
}
function AuthConfirmationRequiredComponent_div_2_ng_container_3_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r54 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 57)(1, "div", 48)(2, "h1", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](5, "img", 59)(6, "img", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "h3", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](9, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "div", 52)(11, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_2_ng_container_3_div_1_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r54);
      const ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r53.continueWithoutKYC());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](14, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r52.project.branding.titleColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 7, "signup.end_step.title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](9, 9, "signup.kyc_start_popup.content_end"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r52.project.branding.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](14, 11, "signup.kyc_start_popup.end"), " ");
  }
}
function AuthConfirmationRequiredComponent_div_2_ng_container_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AuthConfirmationRequiredComponent_div_2_ng_container_3_div_1_Template, 15, 13, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r40.isVerifikProject);
  }
}
function AuthConfirmationRequiredComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r56 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AuthConfirmationRequiredComponent_div_2_div_1_Template, 15, 14, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, AuthConfirmationRequiredComponent_div_2_ng_container_2_Template, 2, 1, "ng-container", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, AuthConfirmationRequiredComponent_div_2_ng_container_3_Template, 2, 1, "ng-container", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "div", 21)(5, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](7, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "languages", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("languageChange", function AuthConfirmationRequiredComponent_div_2_Template_languages_languageChange_8_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r56);
      const ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r55.onLanguageChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r1.isVerifikProject);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r1.endstep);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r1.endstep);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](7, 5, "powered_by_verifik"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("colorText", ctx_r1.project.branding.textColor);
  }
}
function AuthConfirmationRequiredComponent_div_3_mat_error_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 2, "login.phone"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 4, "signup.is_required"), " ");
  }
}
function AuthConfirmationRequiredComponent_div_3_mat_error_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "mat-error");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](2, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate2"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](2, 2, "signup.please_enter_a_valid"), " ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 4, "login.phone"), " ");
  }
}
function AuthConfirmationRequiredComponent_div_3_button_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r62 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_3_button_20_Template_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r62);
      const ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r61.updatePhone($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](3, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r60.project.branding.buttonTextColor)("background", ctx_r60.project.branding.buttonColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("col-span-2", ctx_r60.phoneGateway === "sms" || ctx_r60.phoneGateway === "whatsapp");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", !ctx_r60.canUpdatePhone());
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](3, 8, "signup.change_your_phone_button"), " ");
  }
}
function AuthConfirmationRequiredComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 63)(1, "div", 47)(2, "div", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "div", 25)(6, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](8, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "form", 16, 65)(11, "div", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](12, "app-country-code-select", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "mat-form-field", 68)(14, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](16, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](17, "input", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](18, AuthConfirmationRequiredComponent_div_3_mat_error_18_Template, 4, 6, "mat-error", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](19, AuthConfirmationRequiredComponent_div_3_mat_error_19_Template, 4, 6, "mat-error", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](20, AuthConfirmationRequiredComponent_div_3_button_20_Template, 4, 10, "button", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 12, "signup.change_your_phone_title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](8, 14, "signup.change_your_phone_description"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formGroup", ctx_r2.phoneForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("control", ctx_r2.phoneForm.get("countryCode"))("required", true);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r2.project.branding.textColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](16, 16, "login.phone"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("formControlName", "phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r2.phoneForm.get("phone").hasError("required"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r2.phoneForm.get("phone").hasError("phone"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r2.currentValidation.countryCode);
  }
}
function AuthConfirmationRequiredComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 63)(1, "div", 47)(2, "div", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "div", 25)(6, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](8, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 2, "signup.project_flow_not_set"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](8, 4, "signup.project_flow_not_set_description"));
  }
}
function AuthConfirmationRequiredComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r64 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 73)(1, "div", 74)(2, "div", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](4, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "button", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function AuthConfirmationRequiredComponent_div_5_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r64);
      const ctx_r63 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r63.goBack());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipe"](8, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](4, 6, "signup." + ctx_r4.errorContent.message), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("color", ctx_r4.project.branding.buttonTextColor)("background", ctx_r4.project.branding.buttonColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpipeBind1"](8, 8, "go_back"), " ");
  }
}
function AuthConfirmationRequiredComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "img", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("background", ctx_r5.project.branding.imageBackgroundColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", ctx_r5.project.branding.image, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
  }
}
class AuthConfirmationRequiredComponent {
  /**
   * Constructor
   */
  constructor(_KYCService, _splashScreenService, _activatedRoute, _changeDetectorRef, _router, _formBuilder, _countryService, _demoService, _authService, _translocoService, _appService) {
    this._KYCService = _KYCService;
    this._splashScreenService = _splashScreenService;
    this._activatedRoute = _activatedRoute;
    this._changeDetectorRef = _changeDetectorRef;
    this._router = _router;
    this._formBuilder = _formBuilder;
    this._countryService = _countryService;
    this._demoService = _demoService;
    this._authService = _authService;
    this._translocoService = _translocoService;
    this._appService = _appService;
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
    this._splashScreenService.show();
    this.deviceDetails = this._appService.getDeviceDetails();
  }
  ngOnInit() {
    var _this = this;
    this._activatedRoute.params.subscribe(params => {
      this.token = this._router.url.split("?token=")[1];
      if (typeof this.token === "string" && this.token.trim()) {
        localStorage.setItem("accessToken", this.token);
      }
      this._requestAppRegistration();
    });
    this._demoService.geoLocation$.subscribe({
      next: function () {
        var _ref = (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (response) {
          if (!response || _this.location) return;
          _this.location = yield _this._demoService.extractLocationFromLatLng(response.lat, response.lng);
          _this.location.os = _this.deviceDetails?.platform;
          _this.location.type = "desktop";
          _this.location.countryCode = _this._countryService.findCountryCodeByName(_this.location.country);
        });
        return function next(_x) {
          return _ref.apply(this, arguments);
        };
      }(),
      error: exception => {},
      complete: () => {}
    });
  }
  _requestAppRegistration() {
    this._KYCService.getAppRegistration({
      populates: ["project", "projectFlow", "emailValidation", "phoneValidation", "informationValidation"]
    }).subscribe({
      next: response => {
        this.appRegistration = response.data;
        this.project = new _project__WEBPACK_IMPORTED_MODULE_3__.ProjectModel(this.appRegistration.project);
        this.projectFlow = new _project__WEBPACK_IMPORTED_MODULE_3__.ProjectFlowModel(this.appRegistration.projectFlow);
        // Update the KYCService with the current project data
        this._KYCService.setProjectData(this.project, this.projectFlow);
        this._initForm();
        this.isVerifikProject = Boolean(this.project._id === environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.verifikProject || this.project._id === environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.sandboxProject);
        this.isVerifikProject = false;
        const steps = this.projectFlow.onboardingSettings.steps;
        const mandatorySteps = ["basicInformation", "document", "form", "liveness"];
        this.showSkipDoingKYC = !mandatorySteps.some(step => steps[step] === "mandatory");
        if (steps.document === "skip" && steps.liveness === "skip") {
          this.endstep = true;
        }
      },
      error: exception => {
        this.errorContent = exception.error;
        this._splashScreenService.hide();
      },
      complete: () => {
        this._splashScreenService.hide();
        this._initValidations();
      }
    });
  }
  /**
   *
   */
  _initValidations() {
    // verify codes
    this.currentValidation = null;
    setTimeout(() => {
      this._initEmailValidation();
      this._initPhoneValidation();
      this._completeAppRegistration();
      this._changeDetectorRef.detectChanges();
    }, 500);
  }
  _initEmailValidation() {
    if (this.projectFlow.onboardingSettings.signUpForm.emailGateway !== "mailgun") return;
    if (this.appRegistration.emailValidation?.status === "validated") return;
    if (this.loading) return;
    this.loading = true;
    this._splashScreenService.show();
    this._KYCService.sendEmailValidation(this.appRegistration.email).subscribe({
      next: response => {
        this.currentValidation = response.data;
        this._linkValidation();
        this.startCountdown();
        this.loading = false;
        this._splashScreenService.hide();
      },
      error: exception => {
        this.errorContent = exception.error;
        this._splashScreenService.hide();
      },
      complete: () => {}
    });
  }
  /**
   * init phone validation
   */
  _initPhoneValidation(phoneGateway) {
    this.phoneGateway = phoneGateway || this.projectFlow.onboardingSettings.signUpForm.phoneGateway;
    if (this.appRegistration.countryCode === "-1") this.phoneGateway = "both";
    if (this.phoneGateway === "both" && !this.currentValidation) {
      this.currentValidation = !this.appRegistration.phoneValidation ? {
        _id: "new",
        countryCode: this.appRegistration.countryCode,
        phone: this.appRegistration.phone
      } : this.appRegistration.phoneValidation?.status !== "validated" ? this.appRegistration.phoneValidation : null;
      if (this.remainingTime) {
        this.remainingTime = null;
        this.countdownSubscription.unsubscribe();
      }
    }
    if (!["whatsapp", "sms"].includes(this.phoneGateway)) return;
    if (this.appRegistration.phoneValidation?.status === "validated") return;
    if (this.loading) return;
    this.loading = true;
    this._splashScreenService.show();
    this._KYCService.sendPhoneValidation(this.appRegistration.countryCode, this.appRegistration.phone, this.phoneGateway).subscribe({
      next: response => {
        this.currentValidation = response.data;
        this._linkValidation();
        this.startCountdown();
        this.loading = false;
        this._splashScreenService.hide();
      },
      error: exception => {
        this.errorContent = exception.error;
        this.loading = false;
        this._splashScreenService.hide();
      },
      complete: () => {
        this.loading = false;
        this._splashScreenService.hide();
      }
    });
    return true;
  }
  _initForm() {
    try {
      this.otpForm = this._formBuilder.group({
        otp: ["", [_angular_forms__WEBPACK_IMPORTED_MODULE_14__.Validators.required]]
      });
      const fields = {};
      fields["countryCode"] = [this.location?.countryCode || "+1", [_angular_forms__WEBPACK_IMPORTED_MODULE_14__.Validators.required]];
      fields["phone"] = [this.appRegistration.phone, [_angular_forms__WEBPACK_IMPORTED_MODULE_14__.Validators.required]];
      if (environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.production) {
        fields["phone"][1].push(_angular_forms__WEBPACK_IMPORTED_MODULE_14__.Validators.min(8), _angular_forms__WEBPACK_IMPORTED_MODULE_14__.Validators.max(10));
      }
      this.phoneForm = this._formBuilder.group(fields);
    } catch (exception) {
      console.error({
        exception
      });
    }
  }
  startCountdown() {
    if (this.countdownSubscription) this.countdownSubscription.unsubscribe();
    const expiresAt = Date.now() + 2 * 60 * 1000; // Add 2 minutes in milliseconds
    this.countdownSubscription = (0,rxjs__WEBPACK_IMPORTED_MODULE_15__.interval)(1000).subscribe(() => {
      let now = Date.now();
      let distance = expiresAt - now;
      if (distance < 0) {
        this.remainingTime = "Expired";
        this.countdownSubscription.unsubscribe();
        return;
      }
      let minutes = Math.floor(distance % (1000 * 60 * 60) / (1000 * 60));
      let seconds = Math.floor(distance % (1000 * 60) / 1000);
      this.remainingTime = `${minutes}m ${seconds}s`;
    });
  }
  onInput(event) {
    const input = event.target;
    input.value = input.value.replace(/[^0-9]/g, "");
  }
  checkSixDigits() {
    const isValid = Boolean(this.otpForm.value.otp?.length === 6);
    if (!isValid) return;
    this.confirmValidation();
  }
  confirmValidation() {
    if (this.loading) return;
    this.loading = Boolean(this.currentValidation.email || this.currentValidation.phone && this.phoneGateway !== "both");
    if (this.currentValidation.email) {
      this._splashScreenService.show();
      this._confirmEmailValidation();
    } else if (this.currentValidation.phone && this.phoneGateway !== "both") {
      this._splashScreenService.show();
      this._confirmPhoneValidation();
    }
  }
  _confirmEmailValidation() {
    this._KYCService.confirmEmailValidation(this.appRegistration.email, this.otpForm.value.otp).subscribe({
      next: response => {
        this.appRegistration.emailValidation = response.data;
      },
      error: exception => {
        this.otpForm.reset();
        this.loading = false;
        this._splashScreenService.hide();
      },
      complete: () => {
        this.otpForm.reset();
        this.loading = false;
        this._splashScreenService.hide();
        this._initValidations();
      }
    });
  }
  _confirmPhoneValidation() {
    this._KYCService.confirmPhoneValidation(this.currentValidation.countryCode, this.currentValidation.phone, this.otpForm.value.otp).subscribe({
      next: response => {
        this.appRegistration.phoneValidation = response.data;
      },
      error: exception => {
        this.otpForm.reset();
        this._splashScreenService.hide();
        this.loading = false;
      },
      complete: () => {
        this.otpForm.reset();
        this.loading = false;
        this._splashScreenService.hide();
        this._initValidations();
      }
    });
  }
  canSendOTP() {
    return Boolean(!this.sendingOTP && !this.loading);
  }
  canUpdatePhone() {
    const isValid = Boolean(this.phoneForm.value.phone?.length >= 8 && this.phoneForm.value.countryCode);
    return isValid;
  }
  sendPhoneOTP(event, phoneGateway) {
    this._initPhoneValidation(phoneGateway);
  }
  _linkValidation() {
    const data = {};
    if (this.currentValidation.email) {
      data["emailValidation"] = this.currentValidation._id;
      this.appRegistration.emailValidation = this.currentValidation;
    } else if (this.currentValidation.phone) {
      data["phoneValidation"] = this.currentValidation._id;
      this.appRegistration.phoneValidation = this.currentValidation;
    }
    this._KYCService.updateAppRegistration(data).subscribe({
      next: response => {
        // do something
      },
      error: exception => {
        console.error({
          exception
        });
      },
      complete: () => {}
    });
  }
  _completeAppRegistration() {
    if (this.projectFlow.onboardingSettings.signUpForm.emailGateway === "mailgun" && this.appRegistration.emailValidation?.status !== "validated") return;
    if (["whatsapp", "sms", "both"].includes(this.projectFlow.onboardingSettings.signUpForm.phoneGateway) && this.appRegistration.phoneValidation?.status !== "validated") return;
    if (this.loading) return;
    if (typeof this.token === "string" && this.token.trim()) {
      localStorage.setItem("accessToken", this.token);
    }
    this._syncAppRegistration("signUpForm", "ONGOING", "redirect");
  }
  _syncAppRegistration(step, status, action) {
    const promise = this._KYCService.syncAppRegistration(step, status);
    promise.subscribe({
      next: response => {
        this.currentValidation = null;
        this.syncResponse = response.data;
      },
      error: () => {},
      complete: () => {
        if (status === "COMPLETED_WITHOUT_KYC" && action === "redirect") {
          this._authService.handleRedirect(this.projectFlow, this.project._id, this.syncResponse.token, "onboarding");
        }
        if (step === "instructions" && action === "redirect") {
          this._router.navigate(["/kyc"], {
            queryParams: {
              token: this.syncResponse.token
            }
          });
        }
      }
    });
    return promise;
  }
  startKYC() {
    this._syncAppRegistration("instructions", "ONGOING", "redirect");
  }
  goBack() {
    this._router.navigate(["sign-up", this.project._id]);
  }
  continueWithoutKYC() {
    this._syncAppRegistration("skipKYC", "COMPLETED_WITHOUT_KYC", "redirect");
  }
  showUpdatePhoneCard() {
    if (this.currentValidation) {
      this.currentValidation.countryCode = "-1";
    }
    this._changeDetectorRef.detectChanges();
  }
  updatePhone(event) {
    this._KYCService.updateAppRegistration({
      _id: this.appRegistration._id,
      countryCode: this.phoneForm.value.countryCode,
      phone: this.phoneForm.value.phone,
      replacePhone: true
    }).subscribe(response => {
      this.appRegistration.countryCode = response.data.countryCode;
      this.appRegistration.phone = response.data.phone;
      this.currentValidation.countryCode = response.data.countryCode;
      this.currentValidation.phone = response.data.phone;
      this._initValidations();
      this._changeDetectorRef.detectChanges();
    });
  }
  /**
   * Handle language change from LanguagesComponent
   */
  onLanguageChange(lang) {
    if (!this.flagCodes || !this.flagCodes[lang]) return;
    localStorage.setItem("currentLanguage", lang);
    this._translocoService.setActiveLang(lang);
    this._changeDetectorRef.markForCheck();
  }
  ngOnDestroy() {
    if (this.countdownSubscription) {
      this.countdownSubscription.unsubscribe();
    }
  }
  static #_ = this.ɵfac = function AuthConfirmationRequiredComponent_Factory(t) {
    return new (t || AuthConfirmationRequiredComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_kyc_service__WEBPACK_IMPORTED_MODULE_7__.KYCService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_fuse_services_splash_screen__WEBPACK_IMPORTED_MODULE_8__.FuseSplashScreenService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_16__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_13__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_16__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_14__.UntypedFormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](app_core_services_country_service__WEBPACK_IMPORTED_MODULE_9__.CountryService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](app_modules_demo_demo_service__WEBPACK_IMPORTED_MODULE_10__.DemoService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](app_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_11__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_17__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](app_core_services_app_service__WEBPACK_IMPORTED_MODULE_12__.AppService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
    type: AuthConfirmationRequiredComponent,
    selectors: [["auth-confirmation-required"]],
    viewQuery: function AuthConfirmationRequiredComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_c1, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.otpNgForm = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.signUpNgForm = _t.first);
      }
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵStandaloneFeature"]],
    decls: 7,
    vars: 8,
    consts: [["fxLayout", "row", "fxLayoutAlign", "center center", 1, "w-full"], ["fxLayout", "row", "fxLayoutAlign", "center end", "class", "flex w-full", 4, "ngIf"], ["class", "flex items-center justify-center sm:w-auto p-16 rounded-2xl shadow bg-card", "fxLayout", "column", "fxLayoutAlign", "start center", 4, "ngIf"], ["class", "md:flex md:items-center md:justify-end w-full sm:w-auto md:h-full md:w-1/2 py-8 px-4 sm:p-12 md:p-16 sm:rounded-2xl md:rounded-none sm:shadow md:shadow-none sm:bg-card", 4, "ngIf"], ["class", "flex mr-3 sm:w-auto p-16 rounded-2xl shadow bg-card", "fxLayout", "column", "fxLayoutAlign", "center center", 4, "ngIf"], ["class", "relative hidden md:flex flex-auto justify-center h-full overflow-hidden dark:border-r w-full", "fxLayout", "row", "fxLayoutAlign", "center center", 3, "background", 4, "ngIf"], ["fxLayout", "row", "fxLayoutAlign", "center end", 1, "flex", "w-full"], ["fxLayout", "row", "fxLayoutAlign", "start center"], [1, "main-logo", "w-14", 3, "src"], [1, "flex", "rounded-2xl", "shadow", "bg-card", "overflow-hidden", "sign-in-content"], ["fxLayout", "row", "fxLayoutAlign", "start center", 1, "w-full", "sm:w-auto", "py-8", "px-4", "sm:p-12"], [1, "w-400", "mx-auto", "sm:mx-0"], ["class", "mt-8 text-2xl font-extrabold tracking-tight leading-tight", 3, "color", 4, "ngIf"], ["class", "cursor-pointer underline", 3, "color", "click", 4, "ngIf"], ["class", "flex items-baseline mt-0.5 font-medium", 3, "color", 4, "ngIf"], ["class", "mt-8 -mb-4", 3, "appearance", "showIcon", "type", 4, "ngIf"], [1, "mt-8", 3, "formGroup"], ["otpNgForm", "ngForm"], ["class", "w-full", 4, "ngIf"], ["class", "grid grid-cols-2 w-full", 4, "ngIf"], ["class", "mt-2 text-md font-medium text-secondary", 4, "ngIf"], ["fxLayout", "row", "fxLayoutAlign", "center center", 1, "w-full", "text-center", "mt-6"], [3, "colorText", "languageChange"], [1, "mt-8", "text-2xl", "font-extrabold", "tracking-tight", "leading-tight"], [1, "cursor-pointer", "underline", 3, "click"], [1, "flex", "items-baseline", "mt-0.5", "font-medium"], [1, "ml-1", "text-primary-500", "hover:underline", "cursor-pointer", 3, "routerLink"], [1, "mt-8", "-mb-4", 3, "appearance", "showIcon", "type"], [1, "w-full"], ["id", "otp", "matInput", "", "type", "password", 3, "formControlName", "input", "keyup"], ["passwordField", ""], ["mat-icon-button", "", "type", "button", "matSuffix", "", 3, "click"], ["class", "icon-size-5", 3, "svgIcon", 4, "ngIf"], ["class", "p-1", 4, "ngIf"], [1, "icon-size-5", 3, "svgIcon"], [1, "p-1"], [1, "grid", "grid-cols-2", "w-full"], ["mat-stroked-button", "", "class", "w-11/12 mt-4", "color", "primary", 3, "col-span-2", "disabled", "color", "background", "click", 4, "ngIf"], ["mat-stroked-button", "", "class", "mt-4", "color", "primary", 3, "col-span-2", "disabled", "color", "background", "click", 4, "ngIf"], ["mat-stroked-button", "", "color", "primary", 1, "w-11/12", "mt-4", 3, "disabled", "click"], ["mat-stroked-button", "", "color", "primary", 1, "mt-4", 3, "disabled", "click"], [1, "mt-2", "text-md", "font-medium", "text-secondary"], [4, "ngIf"], ["class", "ml-1 text-primary-500 hover:underline cursor-pointer", 3, "click", 4, "ngIf"], [1, "ml-1", "text-primary-500", "hover:underline", "cursor-pointer", 3, "click"], ["fxLayout", "column", "fxLayoutAlign", "start center", 1, "flex", "items-center", "justify-center", "sm:w-auto", "p-16", "rounded-2xl", "shadow", "bg-card"], ["class", "w-full max-w-80 sm:w-80 mx-auto sm:mx-0", 4, "ngIf"], [1, "w-full", "max-w-80", "sm:w-80", "mx-auto", "sm:mx-0"], ["fxLayout", "column", "fxLayoutAlign", "start center"], ["src", "https://cdn.verifik.co/access/goldcoins3x.png", "alt", "", 1, "w-36"], [1, "pt-2", "credits-h2"], [1, "credits-h3"], ["fxLayout", "column", "fxLayoutAlign", "center center", 1, "w-full"], ["mat-stroked-button", "", 1, "w-11/12", "mt-4", "biometrics-button", 3, "click"], ["mat-stroked-button", "", "class", "w-11/12 mt-4 biometrics-button", "color", "primary", 3, "click", 4, "ngIf"], ["mat-stroked-button", "", "color", "primary", 1, "w-11/12", "mt-4", "biometrics-button", 3, "click"], ["class", "w-full max-w-80 sm:w-80 mx-auto sm:mx-0", "fxLayout", "column", "fxLayoutAlign", "start center", 4, "ngIf"], ["fxLayout", "column", "fxLayoutAlign", "start center", 1, "w-full", "max-w-80", "sm:w-80", "mx-auto", "sm:mx-0"], [1, "mt-4", "text-4xl", "font-extrabold", "tracking-tight", "leading-tight", "text-center"], ["src", "https://cdn.verifik.co/access/divider.svg", "alt", "", 1, "w-full", "pb-8", "pt-8"], ["src", "https://cdn.verifik.co/access/biometrics_icon.svg", "alt", "", 1, "w-28"], [1, "pt-2", "text-2xl", "font-extrabold"], [1, "credits-h3", "text-center"], [1, "md:flex", "md:items-center", "md:justify-end", "w-full", "sm:w-auto", "md:h-full", "md:w-1/2", "py-8", "px-4", "sm:p-12", "md:p-16", "sm:rounded-2xl", "md:rounded-none", "sm:shadow", "md:shadow-none", "sm:bg-card"], [1, "text-4xl", "font-extrabold", "tracking-tight", "leading-tight"], ["phoneNgForm", "ngForm"], ["fxLayout", "row", "fxLayoutAlign", "start center", 1, "flex", "flex-row", "gap-2", "items-start"], ["fieldClass", "w-32 sm:w-36", "label", "login.country_code", 1, "flex-shrink-0", 3, "control", "required"], [1, "w-full", "flex-1"], ["id", "phone", "matInput", "", 3, "formControlName"], ["mat-stroked-button", "", "class", "w-full mt-4", "color", "primary", 3, "col-span-2", "disabled", "color", "background", "click", 4, "ngIf"], ["mat-stroked-button", "", "color", "primary", 1, "w-full", "mt-4", 3, "disabled", "click"], [1, "mt-8", "text-4xl", "font-extrabold", "tracking-tight", "leading-tight"], ["fxLayout", "column", "fxLayoutAlign", "center center", 1, "flex", "mr-3", "sm:w-auto", "p-16", "rounded-2xl", "shadow", "bg-card"], [1, "w-full", "text-center", "sm:w-80", "mx-auto", "sm:mx-0"], [1, "mt-8", "text-3xl", "font-extrabold", "tracking-tight", "leading-tight"], ["mat-stroked-button", "", "color", "primary", 1, "w-full", "mt-4", 3, "click"], ["fxLayout", "row", "fxLayoutAlign", "center center", 1, "relative", "hidden", "md:flex", "flex-auto", "justify-center", "h-full", "overflow-hidden", "dark:border-r", "w-full"], ["alt", "", 1, "hhalf-width-image", 3, "src"]],
    template: function AuthConfirmationRequiredComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, AuthConfirmationRequiredComponent_div_1_Template, 21, 14, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, AuthConfirmationRequiredComponent_div_2_Template, 9, 7, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, AuthConfirmationRequiredComponent_div_3_Template, 21, 18, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, AuthConfirmationRequiredComponent_div_4_Template, 9, 6, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, AuthConfirmationRequiredComponent_div_5_Template, 9, 10, "div", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, AuthConfirmationRequiredComponent_div_6_Template, 2, 3, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("background", ctx.project == null ? null : ctx.project.branding.backgroundColor);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx.errorContent && ctx.appRegistration && ctx.project && ctx.otpForm && ctx.currentValidation && ctx.currentValidation._id && ctx.currentValidation.countryCode !== "-1");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx.syncResponse);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx.errorContent && ctx.currentValidation && ctx.currentValidation.countryCode === "-1");
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx.errorContent && (!ctx.project || !ctx.projectFlow || !ctx.projectFlow._id || !ctx.project._id));
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx.errorContent);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx.project && ctx.project.branding.image && ctx.appRegistration && ctx.otpForm && ctx.currentValidation && ctx.currentValidation._id);
      }
    },
    dependencies: [_angular_flex_layout__WEBPACK_IMPORTED_MODULE_18__.FlexLayoutModule, _angular_flex_layout_flex__WEBPACK_IMPORTED_MODULE_19__.DefaultLayoutDirective, _angular_flex_layout_flex__WEBPACK_IMPORTED_MODULE_19__.DefaultLayoutAlignDirective, _angular_router__WEBPACK_IMPORTED_MODULE_16__.RouterLink, _angular_common__WEBPACK_IMPORTED_MODULE_20__.NgIf, _fuse_components_alert__WEBPACK_IMPORTED_MODULE_4__.FuseAlertComponent, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_14__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_14__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormControlName, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_21__.MatFormFieldModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_21__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_21__.MatLabel, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_21__.MatError, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_21__.MatSuffix, _angular_material_input__WEBPACK_IMPORTED_MODULE_22__.MatInputModule, _angular_material_input__WEBPACK_IMPORTED_MODULE_22__.MatInput, _angular_material_button__WEBPACK_IMPORTED_MODULE_23__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_23__.MatButton, _angular_material_button__WEBPACK_IMPORTED_MODULE_23__.MatIconButton, _angular_material_icon__WEBPACK_IMPORTED_MODULE_24__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_24__.MatIcon, _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_25__.MatCheckboxModule, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_26__.MatProgressSpinnerModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_17__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_17__.TranslocoPipe, _angular_common__WEBPACK_IMPORTED_MODULE_20__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_20__.UpperCasePipe, app_core_components_country_code_select_country_code_select_component__WEBPACK_IMPORTED_MODULE_6__.CountryCodeSelectComponent, _angular_material_select__WEBPACK_IMPORTED_MODULE_27__.MatSelectModule, app_layout_common_languages_languages_component__WEBPACK_IMPORTED_MODULE_5__.LanguagesComponent],
    styles: [".signin-panel__left {\n  background-color: var(--custom-theme-background-color, var(--custom-verifik-background, #ffffff));\n}\n.signin-panel__right {\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 3rem;\n}\n\n.signin-card__title {\n  font-weight: 700;\n  letter-spacing: -0.025em;\n  line-height: 1.2;\n}\n\n.signin-card__trust {\n  color: #94a3b8;\n}\n.signin-card__trust-icon.mat-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  line-height: 14px;\n}\n\n.signin-tabs__track {\n  background-color: #f1f5f9;\n  border: 1px solid rgba(226, 232, 240, 0.8);\n}\n.signin-tabs .signin-tab {\n  color: #64748b;\n  background-color: transparent;\n  box-shadow: none;\n}\n.signin-tabs .signin-tab .signin-tab__icon.mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  line-height: 18px;\n}\n.signin-tabs .signin-tab:hover:not(.active) {\n  color: #475569;\n}\n.signin-tabs .signin-tab.active {\n  background-color: #ffffff;\n  box-shadow: 0 1px 3px rgba(15, 23, 42, 0.12);\n}\n\n.signin-form {\n  /* Mobile responsiveness for OTP component */\n}\n.signin-form__tab-content {\n  min-width: 100%;\n  padding: 0;\n}\n.signin-form__field {\n  margin-bottom: 1rem;\n}\n.signin-form__field .mat-mdc-form-field-outline {\n  color: var(--custom-verifik-accent-300, #cbd5e1);\n}\n.signin-form__field .mat-mdc-form-field-focus-overlay {\n  background-color: transparent;\n}\n.signin-form__field.mat-focused .mat-mdc-form-field-outline {\n  color: var(--custom-verifik-primary-500, #6366f1);\n}\n.signin-form__field.mat-focused .mat-mdc-form-field-label {\n  color: var(--custom-verifik-primary-600, #4f46e5);\n}\n.signin-form__field .mat-mdc-form-field-label {\n  color: var(--custom-verifik-accent-600, #475569);\n}\n.signin-form__field .mat-mdc-input-element {\n  color: var(--custom-verifik-accent-800, #1e293b);\n  font-family: \"Poppins\", sans-serif;\n}\n.signin-form__field .mat-mdc-form-field-required-marker {\n  color: var(--custom-verifik-warn-500, #ef4444);\n}\n.signin-form__input {\n  font-size: 1rem !important;\n}\n.signin-form__label {\n  color: #64748b;\n  font-weight: 500;\n  font-size: 0.875rem;\n}\n.signin-form__tab-content {\n  min-width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n@media (max-width: 640px) {\n  .signin-form__tab-content {\n    min-width: auto;\n  }\n  .signin-form :host ::ng-deep one-time-password-input .otp-input-container {\n    gap: 0.5rem;\n    justify-content: center;\n  }\n  .signin-form :host ::ng-deep one-time-password-input .otp-digit {\n    width: 2.5rem !important;\n    height: 2.5rem !important;\n    padding: 0.5rem !important;\n  }\n  .signin-form :host ::ng-deep one-time-password-input .otp-digit-text {\n    font-size: 1.5rem !important;\n  }\n}\n.signin-form__tab-label {\n  color: var(--custom-verifik-accent-600, #475569);\n  font-weight: 500;\n  text-transform: uppercase;\n  font-size: 0.875rem;\n  letter-spacing: 0.05em;\n}\n.signin-form__tab-label:hover {\n  color: var(--custom-verifik-primary-600, #4f46e5);\n}\n.signin-form__error {\n  color: #dc2626;\n  font-size: 0.875rem;\n  margin-top: 0.5rem;\n  font-weight: 500;\n}\n.signin-form__actions {\n  gap: 0.75rem;\n  margin-top: 2rem;\n}\n.signin-form__button--modern {\n  min-height: 3rem;\n  padding: 0.75rem 1.5rem;\n  border-radius: 0.75rem;\n  font-weight: 600;\n  font-size: 1rem;\n  text-transform: none;\n  letter-spacing: 0;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.signin-form__button--modern:hover:not(:disabled) {\n  transform: translateY(-2px);\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;\n}\n.signin-form__button--modern:active:not(:disabled) {\n  transform: translateY(0);\n}\n.signin-form__button--modern:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  transform: none;\n}\n.signin-form__divider {\n  color: #94a3b8;\n}\n.signin-form__biometrics-button--modern {\n  min-height: 3rem;\n  padding: 0.75rem 1.5rem;\n  border-radius: 0.75rem;\n  font-weight: 600;\n  font-size: 1rem;\n  text-transform: none;\n  letter-spacing: 0;\n  background-color: transparent;\n  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);\n}\n.signin-form__biometrics-button--modern:hover {\n  background-color: rgba(99, 102, 241, 0.05);\n  transform: translateY(-2px);\n}\n.signin-form__biometrics-button--modern:active {\n  transform: translateY(0);\n}\n.signin-form__toggle-password .mat-icon {\n  color: var(--custom-verifik-accent-500, #64748b);\n}\n.signin-form__toggle-password:hover .mat-icon {\n  color: var(--custom-verifik-primary-500, #6366f1);\n}\n\n/* One-time-password-input component styling */\n:host ::ng-deep one-time-password-input .otp-input-container {\n  gap: 1rem;\n}\n:host ::ng-deep one-time-password-input .otp-digit {\n  border-color: var(--custom-verifik-accent-300, #cbd5e1);\n  background-color: var(--custom-verifik-background, #ffffff);\n}\n:host ::ng-deep one-time-password-input .otp-digit:hover {\n  border-color: var(--custom-verifik-primary-400, #818cf8);\n}\n:host ::ng-deep one-time-password-input .otp-digit--active {\n  border-color: var(--custom-verifik-primary-500, #6366f1);\n  box-shadow: 0 0 0 2px var(--custom-verifik-primary-200, #c7d2fe);\n}\n:host ::ng-deep one-time-password-input .otp-digit--error {\n  border-color: var(--custom-verifik-warn-500, #ef4444);\n}\n:host ::ng-deep one-time-password-input .otp-digit--disabled {\n  background-color: var(--custom-verifik-accent-100, #f1f5f9);\n  border-color: var(--custom-verifik-accent-200, #e2e8f0);\n  color: var(--custom-verifik-accent-400, #94a3b8);\n}\n:host ::ng-deep one-time-password-input .otp-digit-text {\n  color: var(--custom-verifik-accent-800, #1e293b);\n}\n:host ::ng-deep one-time-password-input .otp-digit-text--disabled {\n  color: var(--custom-verifik-accent-400, #94a3b8);\n}\n:host ::ng-deep one-time-password-input .otp-cursor-blink {\n  background-color: var(--custom-verifik-primary-500, #6366f1);\n}\n:host ::ng-deep one-time-password-input .mat-progress-spinner {\n  color: var(--custom-verifik-primary-500, #6366f1);\n}\n\n.welcome__step {\n  background-color: #e4e9f1;\n  border-radius: 12px;\n  height: 24px;\n  margin-right: 12px;\n  min-height: 24px;\n  min-width: 24px;\n  padding: 2px;\n  text-align: center;\n  width: 24px;\n}\n.welcome__step mat-icon {\n  transform: scale(0.8);\n  margin-left: -2px;\n  margin-top: -1px;\n}\n.welcome__step--large {\n  border-radius: 18px;\n  font-size: 14px;\n  height: 36px;\n  min-height: 36px;\n  min-width: 36px;\n  padding: 4px;\n  width: 36px;\n}\n.welcome__step--large mat-icon {\n  transform: scale(0.8);\n  margin-left: 0;\n  margin-top: 0;\n}\n.welcome__image {\n  width: 162px;\n}\n.welcome__step-column {\n  margin-top: 24px;\n}\n.welcome__step-row {\n  padding: 12px 0;\n}\n.welcome__step-row--active {\n  font-weight: 600;\n}\n.welcome__step-row--condensed {\n  padding: 8px 0;\n}\n.welcome__step-row--forward {\n  z-index: 9999;\n}\n.welcome__step-number {\n  display: block;\n}\n.welcome__step-number--large {\n  height: 24px;\n  min-height: 24px;\n  min-width: 24px;\n  padding: 2px;\n  width: 24px;\n}\n.welcome__step-text {\n  padding: 2px;\n  background-color: #e4e9f1;\n  border-radius: 12px;\n}\n.welcome__step-text--large {\n  padding: 8px 12px;\n  font-size: 14px;\n  height: 36px;\n  border-radius: 18px;\n  min-width: 180px;\n}\n.welcome__icon--medium {\n  font-size: 64px;\n}\n.welcome__icon--medium.mat-icon {\n  height: 64px;\n  width: 64px;\n}\n.welcome__icon--large {\n  font-size: 128px;\n}\n.welcome__icon--large.mat-icon {\n  height: 128px;\n  width: 128px;\n}\n.welcome__icon--rounded {\n  font-size: 96px;\n}\n.welcome__icon--rounded.mat-icon {\n  border-radius: 64px;\n  height: 128px;\n  width: 128px;\n}\n\n.verify__chip {\n  height: 40px !important;\n  border-radius: 20px !important;\n}\n.verify__chip .mdc-evolution-chip__action {\n  padding-left: 4px;\n  padding-right: 4px;\n}\n.verify__chip .mdc-evolution-chip__action:before {\n  border-radius: 20px !important;\n}\n.verify__chip--large {\n  height: 48px !important;\n  border-radius: 24px !important;\n}\n.verify__chip--large .mdc-evolution-chip__action:before {\n  border-radius: 24px !important;\n}\n.verify__chip--no-border .mdc-evolution-chip__action:before {\n  border: none !important;\n}\n.verify__icon {\n  font-size: small;\n}\n.verify__icon--color-white {\n  color: #ffffff;\n  border-radius: 24px;\n}\n\n/* Responsive design with Tailwind breakpoints */\n@media (max-width: 767px) {\n  .signin-form__actions {\n    margin-top: 1.5rem;\n  }\n  .signin-form__button {\n    min-height: 3rem;\n    padding: 0.75rem 1rem;\n    font-size: 0.875rem;\n  }\n  .signin-form__biometrics-button {\n    min-height: 3rem;\n    padding: 0.75rem 1rem;\n    font-size: 0.875rem;\n  }\n}\n.language-selector {\n  margin: 48px;\n  position: absolute;\n  top: 0;\n  right: 0;\n  z-index: 20;\n}\n@media screen and (max-width: 959px) {\n  .language-selector {\n    margin: 8px;\n  }\n}\n@media (max-width: 380px) {\n  .language-selector {\n    margin: 4px !important;\n  }\n}\n.language-selector.relative {\n  position: relative;\n  top: auto;\n  right: auto;\n  margin: 0;\n}\n\n.custom-theme-background {\n  background-color: var(--custom-theme-background-color, var(--custom-verifik-background, #ffffff));\n}\n\n.signin-alert {\n  border-radius: 0.75rem;\n  padding: 1rem;\n}\n\n.otp-loading-overlay {\n  position: absolute;\n  top: 0;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  background-color: var(--custom-theme-background-color, var(--custom-verifik-background, #ffffff));\n  opacity: 0.6;\n  z-index: 10;\n  border-radius: 8px;\n}\n.otp-loading-overlay mat-spinner ::ng-deep circle {\n  stroke: var(--custom-verifik-primary-500, #6366f1);\n}\n\n.signin-form__button-icon.mat-icon,\n.signin-form .signin-tab__icon.mat-icon {\n  font-size: 18px;\n  width: 18px;\n  height: 18px;\n  line-height: 18px;\n  margin: 0;\n}\n.signin-form__button-content {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  line-height: 1;\n  white-space: nowrap;\n}\n.signin-form__divider {\n  color: #94a3b8;\n}\n.signin-form__divider-line {\n  border-color: #e2e8f0;\n}\n\n.signin-form__button.mat-mdc-button-base .mdc-button__label,\n.signin-form__biometrics-button.mat-mdc-button-base .mdc-button__label {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n}\n.signin-form__button.mat-mdc-button-base:disabled, .signin-form__button.mat-mdc-button-base.mat-mdc-button-disabled,\n.signin-form__biometrics-button.mat-mdc-button-base:disabled,\n.signin-form__biometrics-button.mat-mdc-button-base.mat-mdc-button-disabled {\n  opacity: 0.4;\n  filter: saturate(0.65);\n  box-shadow: none !important;\n  transform: none !important;\n}\n\n.signin-passkey-button {\n  background-color: #0f172a;\n  color: #ffffff;\n  border: 1px solid #0f172a;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.12);\n  cursor: pointer;\n}\n.signin-passkey-button__content {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.5rem;\n  line-height: 1;\n  white-space: nowrap;\n}\n.signin-passkey-button__icon.mat-icon {\n  font-size: 20px;\n  width: 20px;\n  height: 20px;\n  line-height: 20px;\n  margin: 0;\n}\n.signin-passkey-button:hover:not(:disabled) {\n  background-color: #1e293b;\n  transform: translateY(-2px);\n  box-shadow: 0 8px 18px -8px rgba(15, 23, 42, 0.5);\n}\n.signin-passkey-button:active:not(:disabled) {\n  transform: translateY(0);\n}\n.signin-passkey-button:disabled {\n  opacity: 0.6;\n  cursor: not-allowed;\n  transform: none;\n}\n\n.signin-passkey-helper {\n  color: #64748b;\n}\n.signin-passkey-helper__icon.mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n  line-height: 15px;\n  color: #10b981;\n}\n.signin-passkey-helper__info.mat-icon {\n  font-size: 15px;\n  width: 15px;\n  height: 15px;\n  line-height: 15px;\n  color: #94a3b8;\n  cursor: help;\n  transition: color 0.15s ease;\n}\n.signin-passkey-helper__info.mat-icon:hover {\n  color: #64748b;\n}\n\n.signin-passkey-enroll__icon {\n  background-color: #eff6ff;\n  border: 1px solid #dbeafe;\n  box-shadow: inset 0 1px 2px rgba(59, 130, 246, 0.08);\n}\n.signin-passkey-enroll__icon-glyph.mat-icon {\n  font-size: 32px;\n  width: 32px;\n  height: 32px;\n  line-height: 32px;\n  color: #2563eb;\n}\n.signin-passkey-enroll__skip {\n  background: none;\n  border: none;\n  cursor: pointer;\n}\n.signin-passkey-enroll__skip:hover:not(:disabled) {\n  color: #0f172a !important;\n}\n.signin-passkey-enroll__skip:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.signin-otp__change {\n  background: none;\n  border: none;\n  cursor: pointer;\n  padding: 0;\n}\n\n.custom-theme-background.dark .signin-tabs__track {\n  background-color: rgba(31, 41, 55, 0.7);\n  border-color: rgba(55, 65, 81, 0.8);\n}\n.custom-theme-background.dark .signin-tab {\n  color: #94a3b8;\n}\n.custom-theme-background.dark .signin-tab:hover:not(.active) {\n  color: #cbd5e1;\n}\n.custom-theme-background.dark .signin-tab.active {\n  background-color: #0b0f1a;\n  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);\n}\n.custom-theme-background.dark .signin-form__divider-line {\n  border-color: #1f2937;\n}\n.custom-theme-background.dark .signin-form__label {\n  color: #94a3b8;\n}\n.custom-theme-background.dark .signin-passkey-button {\n  background-color: #ffffff;\n  color: #0b0f1a;\n  border-color: #ffffff;\n}\n.custom-theme-background.dark .signin-passkey-button:hover:not(:disabled) {\n  background-color: #e2e8f0;\n}\n.custom-theme-background.dark .signin-passkey-helper {\n  color: #94a3b8;\n}\n.custom-theme-background.dark .signin-passkey-enroll__icon {\n  background-color: rgba(37, 99, 235, 0.15);\n  border-color: rgba(59, 130, 246, 0.35);\n}\n.custom-theme-background.dark .signin-passkey-enroll__icon-glyph.mat-icon {\n  color: #93c5fd;\n}\n.custom-theme-background.dark .signin-passkey-enroll__skip:hover:not(:disabled) {\n  color: #e2e8f0 !important;\n}\n.custom-theme-background.dark .signin-card__trust {\n  color: #64748b;\n}\n.custom-theme-background.dark .signin-panel__left {\n  background-color: var(--custom-theme-background-color, #0b0f1a);\n}\n.custom-theme-background.dark ::ng-deep one-time-password-input .otp-digit {\n  background-color: rgba(17, 24, 39, 0.6);\n  border-color: #374151;\n}\n.custom-theme-background.dark ::ng-deep one-time-password-input .otp-digit-text {\n  color: #e5e7eb;\n}\n.custom-theme-background.dark .otp-loading-overlay {\n  background-color: rgba(11, 15, 26, 0.7);\n}\n.custom-theme-background.dark .signin-panel--centered .signin-card {\n  background: #111827;\n  border-color: #1f2937;\n  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);\n}\n.custom-theme-background.dark .signin-biometric-button {\n  border-color: var(--style-cta, #818cf8);\n  color: var(--style-cta, #818cf8);\n}\n.custom-theme-background.dark .signin-biometric-button:hover:not(:disabled) {\n  background-color: rgba(129, 140, 248, 0.12);\n}\n.custom-theme-background.dark .signin-otp__single-input {\n  background-color: rgba(17, 24, 39, 0.8);\n  border-color: #374151;\n  color: #f1f5f9;\n}\n.custom-theme-background.dark .signin-otp__single-input:focus {\n  border-color: var(--style-cta, #818cf8);\n  box-shadow: 0 0 0 3px rgba(129, 140, 248, 0.3);\n}\n\n.signin-panel--centered {\n  max-width: 100% !important;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n.signin-panel--centered .signin-card {\n  background: #ffffff;\n  border-radius: 1.5rem;\n  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 8px 10px -6px rgba(0, 0, 0, 0.04);\n  border: 1px solid rgba(226, 232, 240, 0.8);\n  padding: 2.5rem;\n}\n\n.signin-biometric-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  border: 1.5px solid var(--style-cta, #6366f1);\n  background-color: transparent;\n  color: var(--style-cta, #6366f1);\n  cursor: pointer;\n}\n.signin-biometric-button:hover:not(:disabled) {\n  background-color: rgba(99, 102, 241, 0.08);\n}\n.signin-biometric-button__content {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.5rem;\n}\n.signin-biometric-button__icon {\n  font-size: 1.25rem;\n  width: 1.25rem;\n  height: 1.25rem;\n}\n\n.signin-otp__single-input {\n  font-family: ui-monospace, SFMono-Regular, \"SF Mono\", Menlo, Consolas, \"Liberation Mono\", monospace;\n  font-size: 1.625rem;\n  font-weight: 600;\n  letter-spacing: 0.42em;\n  text-align: center;\n  min-height: 54px;\n  height: 54px;\n  padding: 0.5rem 1rem;\n  border-radius: 0.75rem;\n  border: 1.5px solid var(--custom-verifik-accent-300, #cbd5e1);\n  background-color: #ffffff;\n  color: var(--custom-verifik-accent-800, #0f172a);\n  box-sizing: border-box;\n  transition: border-color 0.2s ease, box-shadow 0.2s ease;\n}\n.signin-otp__single-input::placeholder {\n  letter-spacing: 0.35em;\n  color: #94a3b8;\n}\n.signin-otp__single-input:focus {\n  outline: none;\n  border-color: var(--style-cta, #6366f1);\n  box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.15);\n}\n.signin-otp__single-input.has-error {\n  border-color: #ef4444;\n  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.15);\n}\n\n.signin-root[data-verify-style] {\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n}\n.signin-root[data-verify-style] .signin-panel__left {\n  background-color: var(--custom-theme-background-color, var(--style-page, #ffffff));\n}\n.signin-root[data-verify-style] .signin-card {\n  width: 100% !important;\n  max-width: 440px !important;\n  background: var(--style-card, #ffffff) !important;\n  border: var(--style-card-border, 0) !important;\n  box-shadow: var(--style-card-shadow, 0 20px 45px -20px rgba(15, 23, 42, 0.12)) !important;\n  border-radius: var(--style-radius-card, 28px) !important;\n  padding: 36px 32px 32px !important;\n  box-sizing: border-box;\n}\n.signin-root[data-verify-style] .signin-card__logo {\n  justify-content: flex-start !important;\n  margin-bottom: 20px !important;\n}\n.signin-root[data-verify-style] .signin-card__logo img {\n  display: block;\n  width: auto !important;\n  object-fit: contain;\n  object-position: left center;\n}\n.signin-root[data-verify-style] .signin-card__title {\n  font-family: var(--style-display, \"Inter\", sans-serif) !important;\n  font-size: var(--style-headline, 32px) !important;\n  font-weight: var(--style-display-weight, 700) !important;\n  letter-spacing: var(--style-display-tracking, -0.03em) !important;\n  text-transform: var(--style-display-transform, none) !important;\n  line-height: var(--style-display-line, 1.1) !important;\n  text-align: var(--style-headline-align, left) !important;\n  color: var(--style-ink, var(--title, #0f172a)) !important;\n  margin-bottom: 10px !important;\n}\n.signin-root[data-verify-style] .signin-card__signup-link {\n  justify-content: flex-start !important;\n  font-size: 14.5px !important;\n  margin-bottom: 24px !important;\n  color: var(--style-body, var(--body, #64748b)) !important;\n}\n.signin-root[data-verify-style] .signin-card__signup-link a {\n  color: var(--style-mark, var(--accent, var(--style-cta, #2642ff))) !important;\n  font-weight: 600;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n.signin-root[data-verify-style] .signin-tabs {\n  margin-bottom: 20px !important;\n}\n.signin-root[data-verify-style] .signin-tabs__track {\n  background-color: var(--style-segment, #f7fafc) !important;\n  border-radius: var(--style-radius-button, 9999px) !important;\n  border: 1px solid var(--style-line, rgba(204, 209, 218, 0.7)) !important;\n  padding: 4px !important;\n}\n.signin-root[data-verify-style] .signin-tabs .signin-tab {\n  border-radius: var(--style-radius-button, 9999px) !important;\n  color: var(--style-body, #666666);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 14px;\n  font-weight: 500;\n  padding: 8px 14px;\n}\n.signin-root[data-verify-style] .signin-tabs .signin-tab.active {\n  background-color: var(--style-segment-on, #ffffff) !important;\n  color: var(--style-segment-on-text, var(--style-mark, var(--style-ink))) !important;\n  font-weight: 600;\n  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.08);\n}\n.signin-root[data-verify-style] .sa-v2-field {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  width: 100%;\n  font-family: var(--style-label-font, var(--style-body-font, \"Inter\", sans-serif));\n  font-size: var(--style-label-size, 14px);\n  font-weight: 500;\n  letter-spacing: var(--style-label-tracking, 0);\n  text-transform: var(--style-label-transform, none);\n  color: var(--style-label, var(--style-body, #666666));\n}\n.signin-root[data-verify-style] .sa-v2-input,\n.signin-root[data-verify-style] .sa-v2-select {\n  width: 100%;\n  border: 1px solid var(--style-line, #ccd1da);\n  border-radius: var(--style-radius-input, 16px);\n  padding: 12px 14px;\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 16px;\n  font-weight: 400;\n  letter-spacing: 0;\n  text-transform: none;\n  color: var(--style-ink, var(--title, #010333));\n  background: var(--style-input-bg, #ffffff);\n  box-sizing: border-box;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.signin-root[data-verify-style] .sa-v2-input:focus,\n.signin-root[data-verify-style] .sa-v2-select:focus {\n  outline: none;\n  border-color: var(--style-focus, var(--style-cta, #2642ff));\n}\n.signin-root[data-verify-style] .sa-v2-select {\n  appearance: none !important;\n  cursor: pointer;\n  padding-right: 36px;\n  padding-inline-end: 36px;\n  background-color: var(--style-input-bg, #ffffff);\n  background-image: url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E\");\n  background-position: right 12px center;\n  background-repeat: no-repeat;\n  background-size: 15px 15px;\n}\n.signin-root[data-verify-style] .sa-v2-select::picker-icon {\n  display: none !important;\n}\n.signin-root[data-verify-style] .sa-v2-select::-ms-expand {\n  display: none;\n}\n.signin-root[data-verify-style] .sa-v2-phone-row {\n  display: flex;\n  gap: 8px;\n  width: 100%;\n}\n.signin-root[data-verify-style] .sa-v2-phone-row .sa-v2-select {\n  max-width: 116px;\n  padding-right: 32px;\n  padding-inline-end: 32px;\n  background-position: right 10px center;\n  flex-shrink: 0;\n}\n.signin-root[data-verify-style] .sa-v2-error {\n  font-size: 12.5px;\n  font-weight: 500;\n  color: #dc2626;\n  letter-spacing: 0;\n  text-transform: none;\n}\n.signin-root[data-verify-style] .sa-v2-otp-wrap {\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  width: 100%;\n}\n.signin-root[data-verify-style] .sa-v2-otp-heading {\n  font-family: var(--style-display, var(--style-body-font, \"Inter\", sans-serif));\n  font-size: 18px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title, #010333));\n}\n.signin-root[data-verify-style] .sa-v2-contact-card {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 12px;\n  border-radius: 12px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.24));\n  background: var(--style-input-bg, #ffffff);\n  box-sizing: border-box;\n}\n.signin-root[data-verify-style] .sa-v2-contact-info {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n}\n.signin-root[data-verify-style] .sa-v2-contact-icon {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n  color: var(--style-body, #666666);\n}\n.signin-root[data-verify-style] .sa-v2-contact-value {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title, #010333));\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n.signin-root[data-verify-style] .sa-v2-change-btn {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 10px;\n  border-radius: 8px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.28));\n  background: var(--style-card, #ffffff);\n  color: var(--style-ink, var(--title, #010333));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n}\n.signin-root[data-verify-style] .sa-v2-change-btn svg {\n  width: 13px;\n  height: 13px;\n}\n.signin-root[data-verify-style] .sa-v2-change-btn:hover:not(:disabled) {\n  background: rgba(127, 127, 127, 0.08);\n  border-color: var(--style-ink, var(--title));\n}\n.signin-root[data-verify-style] .sa-v2-otp {\n  display: flex;\n  gap: 8px;\n  width: 100%;\n}\n.signin-root[data-verify-style] .sa-v2-otp input {\n  width: 100%;\n  min-width: 0;\n  flex: 1;\n  text-align: center;\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 24px;\n  font-weight: 600;\n  padding: 12px 4px;\n  border: 1px solid var(--style-line, #ccd1da);\n  border-radius: var(--style-radius-input, 16px);\n  background: var(--style-input-bg, #ffffff);\n  color: var(--style-ink, var(--title, #010333));\n  box-sizing: border-box;\n}\n.signin-root[data-verify-style] .sa-v2-otp input:focus {\n  outline: none;\n  border-color: var(--style-focus, var(--style-cta, #2642ff));\n}\n.signin-root[data-verify-style] .sa-v2-resend-row {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--style-body, #666666);\n  font-variant-numeric: tabular-nums;\n}\n.signin-root[data-verify-style] .sa-v2-resend-row svg {\n  width: 15px;\n  height: 15px;\n  opacity: 0.8;\n}\n.signin-root[data-verify-style] .signin-form__field .mdc-text-field--outlined {\n  background-color: var(--style-input-bg, #ffffff) !important;\n  border-radius: var(--style-radius-input, 0.75rem) !important;\n}\n.signin-root[data-verify-style] .signin-form__field .mat-mdc-input-element {\n  color: var(--style-ink, var(--title, #0f172a)) !important;\n  font-family: var(--style-body-font, \"Inter\", sans-serif) !important;\n}\n.signin-root[data-verify-style] .signin-form__field .mat-mdc-form-field-label,\n.signin-root[data-verify-style] .signin-form__field .signin-form__label {\n  color: var(--style-body, #475569) !important;\n}\n.signin-root[data-verify-style] .signin-form__button--modern {\n  min-height: 48px !important;\n  height: 48px !important;\n  border-radius: var(--style-radius-button, 100px) !important;\n  border: var(--style-cta-border, none) !important;\n  box-shadow: var(--style-cta-shadow, none) !important;\n  font-family: var(--style-body-font, \"Inter\", sans-serif) !important;\n  font-size: var(--style-cta-size, 15px) !important;\n  font-weight: var(--style-cta-weight, 500) !important;\n  padding: var(--style-cta-pad, 11px 24px) !important;\n}\n.signin-root[data-verify-style] .signin-biometric-button,\n.signin-root[data-verify-style] .signin-passkey-button,\n.signin-root[data-verify-style] .signin-magic-link-button {\n  border-radius: var(--style-secondary-radius, 0.75rem) !important;\n  border: var(--style-secondary-border, 1.5px solid var(--accent, var(--style-cta, #6366f1))) !important;\n  color: var(--accent, var(--style-cta, #6366f1)) !important;\n}\n.signin-root[data-verify-style] .signin-card__trust {\n  color: var(--style-label, #8d8d8d) !important;\n  margin-top: 24px !important;\n}\n@media (max-width: 1023px) {\n  .signin-root[data-verify-style] verifik-media-display .verifik-media-panel {\n    display: none !important;\n  }\n}\n\n.signin-root[data-verify-style=e] .signin-card__logo,\n.signin-root[data-verify-style=e] .signin-card__signup-link {\n  justify-content: center !important;\n}\n\n.signin-root[data-verify-style=d] {\n  color-scheme: dark;\n}\n.signin-root[data-verify-style=d] .signin-card__signup-link {\n  justify-content: flex-start;\n}\n.signin-root[data-verify-style=d] .signin-card__signup-link a {\n  color: #60a5fa !important;\n}\n.signin-root[data-verify-style=d] .signin-biometric-button,\n.signin-root[data-verify-style=d] .signin-passkey-button,\n.signin-root[data-verify-style=d] .signin-magic-link-button {\n  background-color: rgba(59, 130, 246, 0.12);\n  border-color: #3b82f6 !important;\n  color: #93c5fd !important;\n}\n.signin-root[data-verify-style=d] .signin-form__divider-line {\n  border-color: #1e3a5f !important;\n}\n\n.signin-root[data-verify-style=f] .signin-tabs__track {\n  border: 1.5px solid #000000 !important;\n}\n\n.signin-magic-link-button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background-color: transparent;\n  border: 1.5px solid var(--style-cta, #6366f1);\n  color: var(--style-cta, #6366f1);\n  cursor: pointer;\n}\n.signin-magic-link-button:hover:not(:disabled) {\n  background-color: rgba(99, 102, 241, 0.06);\n}\n.signin-magic-link-button:disabled {\n  opacity: 0.48;\n  cursor: not-allowed;\n}"],
    encapsulation: 2,
    data: {
      animation: _fuse_animations__WEBPACK_IMPORTED_MODULE_1__.fuseAnimations
    }
  });
}


/***/ }),

/***/ 69420:
/*!************************************************************************************!*\
  !*** ./src/app/modules/auth/confirmation-required/confirmation-required.routes.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var app_modules_auth_confirmation_required_confirmation_required_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! app/modules/auth/confirmation-required/confirmation-required.component */ 81651);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! environments/environment */ 4254);


const defaultPath = window.location.hostname.includes("localhost") || window.location.hostname.includes("staging-access.verifik.co") ? `/sign-in/${environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.sandboxProject}` : `/sign-in/${environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.verifikProject}`;
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  path: "",
  pathMatch: "full",
  redirectTo: defaultPath
}, {
  path: ":id",
  component: app_modules_auth_confirmation_required_confirmation_required_component__WEBPACK_IMPORTED_MODULE_0__.AuthConfirmationRequiredComponent
}]);

/***/ }),

/***/ 36012:
/*!*****************************************!*\
  !*** ./src/app/modules/auth/project.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppRegistrationModel: () => (/* binding */ AppRegistrationModel),
/* harmony export */   InformationValidationModel: () => (/* binding */ InformationValidationModel),
/* harmony export */   ProjectFlowFormFieldModel: () => (/* binding */ ProjectFlowFormFieldModel),
/* harmony export */   ProjectFlowFormModel: () => (/* binding */ ProjectFlowFormModel),
/* harmony export */   ProjectFlowModel: () => (/* binding */ ProjectFlowModel),
/* harmony export */   ProjectModel: () => (/* binding */ ProjectModel),
/* harmony export */   WhitelistModel: () => (/* binding */ WhitelistModel)
/* harmony export */ });
class WhitelistModel {
  constructor(data = {}) {
    this.name = data.name || null;
    this.email = data.email || null;
    this.phone = data.phone || null;
    this.countryCode = data.countryCode || null;
  }
}
class ProjectModel {
  constructor(data = {}) {
    this._id = data._id || "new";
    this.client = data.client;
    this.type = data.type;
    this.name = data.name;
    this.identifier = data.identifier;
    this.contactEmail = data.contactEmail;
    this.privacyUrl = data.privacyUrl;
    this.termsAndConditionsUrl = data.termsAndConditionsUrl;
    this.status = data.status;
    this.dataProtection = data.dataProtection || {
      name: ""
    };
    this.branding = data.branding || {
      bgColor: "#01236D",
      buttonTextColor: "#B2BDD3",
      txtColor: "#8091B6",
      titleColor: "#FFFFFF",
      logo: "",
      rightImage: "https://cdn.verifik.co/assets/auth/authb.svg",
      rightImagePosition: "end end",
      rightBackgroundColor: "white"
    }; // add default branding stuff
    this.projectFlows = data.projectFlows;
    this.allowedCountries = data.allowedCountries || [];
    this.emailEnabled = false;
    this.phoneEnabled = false;
    this.emailAuthyEnabled = false;
    this.phoneAuthyEnabled = false;
    this.faceLivenessEnabled = false;
    this.faceLivenessAuthyEnabled = false;
    this.usesWhiteList = false;
    this.whiteListLength = 0;
    this.currentStep = data.currentStep;
    this.lastStep = data.lastStep;
    if (Array.isArray(data.projectFlows) && data.projectFlows.length) {
      for (let index = 0; index < this.projectFlows.length; index++) {
        const projectFlow = this.projectFlows[index];
        if (["paused", "draft"].includes(projectFlow.status)) continue;
        if (projectFlow.status === "active" && projectFlow.type === this.type) {
          this.currentProjectFlow = new ProjectFlowModel(projectFlow);
          break;
        }
        if (projectFlow.type === this.type) {
          this.currentProjectFlow = new ProjectFlowModel(projectFlow);
        }
      }
    }
    if (this.currentProjectFlow?.faceLivenessAuthy) this.faceLivenessAuthyEnabled = true;
  }
}
class ProjectFlowModel {
  constructor(data = {}) {
    this._id = data._id;
    this.client = data.client;
    this.project = data.project;
    this.userFeatures = data.userFeatures;
    this.type = data.type;
    this.status = data.status;
    this.version = data.version;
    this.redirectUrl = data.redirectUrl;
    this.webhookUrl = data.webhookUrl;
    this.identityUrl = data.identityUrl;
    this.allowedCountries = data.allowedCountries || [];
    this.faceLivenessAuthy = data.faceLivenessAuthy;
    this.webAuthN = data.webAuthN;
    this.documentValidation = data.documentValidation;
    this.appQRCode = data.appQRCode;
    this.loginSettings = data.loginSettings;
    this.systemForm = data.systemForm;
    this.onboardingSettings = data.onboardingSettings || {
      basicInformation: {
        fullName: false,
        age: false,
        gender: false,
        address: false,
        postalCode: false
      }
    };
    if (this.onboardingSettings && !this.onboardingSettings.basicInformation) {
      this.onboardingSettings.basicInformation = {
        fullName: false,
        age: false,
        gender: false,
        address: false,
        postalCode: false
      };
    }
    if (this.onboardingSettings && !this.onboardingSettings.signUpForm) {
      this.onboardingSettings.signUpForm = {
        fullName: false,
        email: false,
        emailGateway: "none",
        phone: false,
        phoneGateway: "none",
        legalDocument: false,
        legalDocumentValidation: "none",
        showTermsAndConditions: false,
        showPrivacyNotice: false
      };
    }
  }
}
class ProjectFlowFormFieldModel {
  constructor(data = {}) {
    this._id = data._id || (Math.random() + 1).toString(36).substring(5);
    this.client = data.client;
    this.staff = data.staff;
    this.form = data.form;
    this.label = data.label;
    this.container = data.container;
    this.type = data.type;
    this.charactersLimit = data.charactersLimit;
    this.placeHolder = data.placeHolder;
  }
}
class ProjectFlowFormModel {
  constructor(data = {}) {
    this._id = data._id;
    this.client = data.client;
    this.project = data.project;
    this.projectFlow = data.projectFlow;
    this.title = data.title;
    this.version = data.version;
    this.formFields = [];
    if (data.formFields) {
      for (let index = 0; index < data.formFields.length; index++) {
        const formField = data.formFields[index];
        if (!formField._id) {
          continue;
        }
        this.formFields.push(new ProjectFlowFormFieldModel(formField));
      }
    }
  }
}
class InformationValidationModel {
  constructor(data = {}) {
    if (!data && !data._id) {
      return;
    }
    this._id = data._id;
    this.address = data.address;
    this.age = data.age;
    this.appRegistration = data.appRegistration;
    this.city = data.city;
    this.client = data.client;
    this.country = data.country;
    this.criminalData = data.criminalData;
    this.dateOfBirth = data.dateOfBirth;
    this.documentNumber = data.documentNumber;
    this.documentType = data.documentType;
    this.extraParams = data.extraParams;
    this.firstName = data.firstName;
    this.gender = data.gender;
    this.lastName = data.lastName;
    this.name = data.name;
    this.notes = data.notes;
    this.postalCode = data.postalCode;
    this.project = data.project;
    this.projectFlow = data.projectFlow;
    this.status = data.status;
    this.type = data.type;
    this.validationMethod = data.validationMethod;
  }
}
class AppRegistrationModel {
  constructor(data) {
    this._id = data._id;
    this.client = data.client;
    this.project = data.project;
    this.projectFlow = data.projectFlow;
    this.status = data.status;
    this.email = data.email;
    this.phone = data.phone;
    this.countryCode = data.countryCode;
    this.currentStep = data.currentStep;
    this.MATiD = data.MATiD;
    this.informationValidation = data.informationValidation;
    this.InformationValidation = data.informationValidation && data.informationValidation._id ? new InformationValidationModel(data.informationValidation) : null;
    this.emailValidation = data.emailValidation;
    this.phoneValidation = data.phoneValidation;
    this.documentValidation = data.documentValidation;
    this.biometricValidation = data.biometricValidation;
    this.cryptoValidation = data.cryptoValidation;
    this.formSubmittion = data.formSubmittion;
    this.signature = data.signature;
  }
}

/***/ })

}]);