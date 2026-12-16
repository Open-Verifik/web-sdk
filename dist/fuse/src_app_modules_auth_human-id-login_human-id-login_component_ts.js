"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_auth_human-id-login_human-id-login_component_ts"],{

/***/ 29779:
/*!*************************************************************************!*\
  !*** ./src/app/modules/auth/human-id-login/human-id-login.component.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HumanIdLoginComponent: () => (/* binding */ HumanIdLoginComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/forms */ 10843);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/material/button */ 21516);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/material/icon */ 27975);
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/material/progress-spinner */ 20213);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/router */ 54711);
/* harmony import */ var _fuse_components_alert__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @fuse/components/alert */ 58250);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngneat/transloco */ 76106);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! rxjs */ 8824);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! rxjs */ 93519);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! environments/environment */ 4254);
/* harmony import */ var app_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! app/core/auth/auth.service */ 60374);
/* harmony import */ var app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! app/core/classes/project.class */ 95198);
/* harmony import */ var app_core_embed_verifik_embed_bridge_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! app/core/embed/verifik-embed-bridge.service */ 35207);
/* harmony import */ var app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! app/core/services/anti-bot-challenge.service */ 68090);
/* harmony import */ var app_layout_common_languages_languages_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! app/layout/common/languages/languages.component */ 51447);
/* harmony import */ var app_modules_auth_verify_verify_selfie_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! app/modules/auth/verify/verify-selfie.component */ 84122);
/* harmony import */ var _passwordless_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../passwordless.service */ 57732);
/* harmony import */ var _smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../smart-link/smart-link-runtime.service */ 40100);


























const _c0 = ["qrVideo"];
const _c1 = ["fileInput"];
function HumanIdLoginComponent_ng_container_0_img_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](0, "img", 17);
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("src", ctx_r2.project == null ? null : ctx_r2.project.branding == null ? null : ctx_r2.project.branding.logo, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵsanitizeUrl"]);
  }
}
function HumanIdLoginComponent_ng_container_0_div_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "mat-spinner", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "p", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("diameter", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](t_r1("human_id_login.session_loading"));
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_8_button_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "button", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HumanIdLoginComponent_ng_container_0_div_21_div_8_button_6_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r18);
      const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r17.toggleCamera());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "mat-icon", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2, "cameraswitch");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_8_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("human_id_login.camera_permission_denied"), " ");
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 28)(1, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](2, "video", 30, 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](5, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](6, HumanIdLoginComponent_ng_container_0_div_21_div_8_button_6_Template, 3, 0, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](7, HumanIdLoginComponent_ng_container_0_div_21_div_8_div_7_Template, 2, 1, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](8, "p", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).$implicit;
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r10.availableCameras.length > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r10.qrCameraPermissionDenied);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("human_id_login.scan_instructions"), " ");
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_9_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "mat-spinner", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("diameter", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](t_r1("human_id_login.verifying"));
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_9_fuse_alert_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "fuse-alert", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3).$implicit;
    const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("appearance", "soft")("type", "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1(ctx_r23.uploadErrorKey), " ");
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 39)(1, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("dragover", function HumanIdLoginComponent_ng_container_0_div_21_div_9_Template_div_dragover_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r27);
      const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r26.onDragOver($event));
    })("dragleave", function HumanIdLoginComponent_ng_container_0_div_21_div_9_Template_div_dragleave_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r27);
      const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r28.onDragLeave($event));
    })("drop", function HumanIdLoginComponent_ng_container_0_div_21_div_9_Template_div_drop_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r27);
      const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r29.onFileDrop($event));
    })("click", function HumanIdLoginComponent_ng_container_0_div_21_div_9_Template_div_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r27);
      const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵreference"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](_r21.click());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "input", 41, 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("change", function HumanIdLoginComponent_ng_container_0_div_21_div_9_Template_input_change_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r27);
      const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r31.onFileSelected($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "div", 43)(5, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, "cloud_upload");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "p", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "p", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](11, HumanIdLoginComponent_ng_container_0_div_21_div_9_div_11_Template, 4, 2, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](12, HumanIdLoginComponent_ng_container_0_div_21_div_9_fuse_alert_12_Template, 2, 3, "fuse-alert", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).$implicit;
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("border-indigo-400", ctx_r11.isDragOver)("bg-indigo-50", ctx_r11.isDragOver)("border-slate-200", !ctx_r11.isDragOver);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("color", (ctx_r11.project == null ? null : ctx_r11.project.branding == null ? null : ctx_r11.project.branding.buttonColor) || "#6366f1");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("human_id_login.upload_instructions"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("human_id_login.upload_hint"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r11.isDecodingUpload);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r11.uploadErrorKey);
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_10_fuse_alert_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "fuse-alert", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3).$implicit;
    const ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("appearance", "soft")("type", "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1(ctx_r33.textValidationErrorKey), " ");
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 50)(1, "label", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "textarea", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("ngModelChange", function HumanIdLoginComponent_ng_container_0_div_21_div_10_Template_textarea_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r36);
      const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r35.onTextChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](4, HumanIdLoginComponent_ng_container_0_div_21_div_10_fuse_alert_4_Template, 2, 3, "fuse-alert", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HumanIdLoginComponent_ng_container_0_div_21_div_10_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r36);
      const ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r37.submitPastedText());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2).$implicit;
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("human_id_login.code_instructions"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngModel", ctx_r12.pastedHumanId)("placeholder", t_r1("human_id_login.code_placeholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r12.textValidationErrorKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("background-color", (ctx_r12.project == null ? null : ctx_r12.project.branding == null ? null : ctx_r12.project.branding.buttonColor) || "#6366f1")("color", (ctx_r12.project == null ? null : ctx_r12.project.branding == null ? null : ctx_r12.project.branding.buttonTextColor) || "#ffffff");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("disabled", !ctx_r12.isTextValid);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("human_id_login.continue_to_selfie"), " ");
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_11_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 59)(1, "p", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "p", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "button", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HumanIdLoginComponent_ng_container_0_div_21_div_11_div_1_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r42);
      const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r41.startDocumentRecovery());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](t_r1("smartLink.humanIdRecovery.title"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](t_r1("smartLink.humanIdRecovery.recoveryBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.humanIdRecovery.recoveryCta"), " ");
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_11_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 63)(1, "p", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "p", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](t_r1("smartLink.humanIdRecovery.title"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](t_r1("smartLink.humanIdRecovery.noAnchorBody"));
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](1, HumanIdLoginComponent_ng_container_0_div_21_div_11_div_1_Template, 7, 3, "div", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](2, HumanIdLoginComponent_ng_container_0_div_21_div_11_div_2_Template, 5, 2, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r13.smartLinkRecovery.allowHumanIdRecovery);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", !ctx_r13.smartLinkRecovery.allowHumanIdRecovery);
  }
}
function HumanIdLoginComponent_ng_container_0_div_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 21)(1, "div", 22)(2, "button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HumanIdLoginComponent_ng_container_0_div_21_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r46);
      const ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r45.switchInputMode("qr_camera"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HumanIdLoginComponent_ng_container_0_div_21_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r46);
      const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r47.switchInputMode("qr_upload"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](6, "button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HumanIdLoginComponent_ng_container_0_div_21_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r46);
      const ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r48.switchInputMode("text_paste"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](8, HumanIdLoginComponent_ng_container_0_div_21_div_8_Template, 10, 3, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](9, HumanIdLoginComponent_ng_container_0_div_21_div_9_Template, 13, 12, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](10, HumanIdLoginComponent_ng_container_0_div_21_div_10_Template, 7, 10, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](11, HumanIdLoginComponent_ng_container_0_div_21_div_11_Template, 3, 2, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("active-tab", ctx_r4.inputMode === "qr_camera");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("human_id_login.tab_scan_qr"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("active-tab", ctx_r4.inputMode === "qr_upload");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("human_id_login.tab_upload_qr"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("active-tab", ctx_r4.inputMode === "text_paste");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("human_id_login.tab_enter_code"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.inputMode === "qr_camera");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.inputMode === "qr_upload");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.inputMode === "text_paste");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r4.smartLinkRecovery);
  }
}
function HumanIdLoginComponent_ng_container_0_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r51 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 64)(1, "div", 65)(2, "verify-selfie", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("captured", function HumanIdLoginComponent_ng_container_0_div_22_Template_verify_selfie_captured_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r51);
      const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r50.onSelfieCaptured($event));
    })("permissionDenied", function HumanIdLoginComponent_ng_container_0_div_22_Template_verify_selfie_permissionDenied_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r51);
      const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r52.onSelfiePermissionDenied());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("isHumanAuthn", true)("phase", ctx_r5.selfiePhase);
  }
}
function HumanIdLoginComponent_ng_container_0_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](1, "mat-spinner", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](2, "p", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("diameter", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](t_r1("human_id_login.verifying"));
  }
}
function HumanIdLoginComponent_ng_container_0_div_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 18)(1, "div", 68)(2, "mat-icon", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](3, "check_circle");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](4, "h3", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](t_r1("verify.agree"));
  }
}
function HumanIdLoginComponent_ng_container_0_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r56 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](0, "div", 71)(1, "fuse-alert", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](3, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HumanIdLoginComponent_ng_container_0_div_25_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r56);
      const ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r55.retry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]().$implicit;
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("appearance", "soft")("type", "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r8.errorMessageKey ? t_r1(ctx_r8.errorMessageKey) : ctx_r8.rawErrorMessage, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("background-color", (ctx_r8.project == null ? null : ctx_r8.project.branding == null ? null : ctx_r8.project.branding.buttonColor) || "#6366f1")("color", (ctx_r8.project == null ? null : ctx_r8.project.branding == null ? null : ctx_r8.project.branding.buttonTextColor) || "#ffffff");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", t_r1("accept"), " ");
  }
}
function HumanIdLoginComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r59 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "button", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("click", function HumanIdLoginComponent_ng_container_0_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵrestoreView"](_r59);
      const ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresetView"](ctx_r58.backToSignIn());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](5, "mat-icon", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](6, "arrow_back");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](7, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](9, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](10, HumanIdLoginComponent_ng_container_0_img_10_Template, 1, 1, "img", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](11, "languages");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](12, "div", 8)(13, "h1", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](15, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementStart"](17, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelement"](18, "div", 12)(19, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](20, HumanIdLoginComponent_ng_container_0_div_20_Template, 4, 2, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](21, HumanIdLoginComponent_ng_container_0_div_21_Template, 12, 13, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](22, HumanIdLoginComponent_ng_container_0_div_22_Template, 3, 2, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](23, HumanIdLoginComponent_ng_container_0_div_23_Template, 4, 2, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](24, HumanIdLoginComponent_ng_container_0_div_24_Template, 6, 1, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](25, HumanIdLoginComponent_ng_container_0_div_25_Template, 5, 8, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("background-color", (ctx_r0.project == null ? null : ctx_r0.project.branding == null ? null : ctx_r0.project.branding.backgroundColor) || "#f8fafc");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate"](t_r1("human_id_login.back_to_signin"));
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r0.project == null ? null : ctx_r0.project.branding == null ? null : ctx_r0.project.branding.logo);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("color", (ctx_r0.project == null ? null : ctx_r0.project.branding == null ? null : ctx_r0.project.branding.titleColor) || "#0f172a");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r0.step === "selfie" ? t_r1("human_id_login.selfie_title") : t_r1("human_id_login.title"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("color", (ctx_r0.project == null ? null : ctx_r0.project.branding == null ? null : ctx_r0.project.branding.textColor) || "#64748b");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtextInterpolate1"](" ", ctx_r0.step === "selfie" ? t_r1("human_id_login.selfie_instructions") : t_r1("human_id_login.subtitle"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("background-color", ctx_r0.step === "input" ? (ctx_r0.project == null ? null : ctx_r0.project.branding == null ? null : ctx_r0.project.branding.buttonColor) || "#6366f1" : undefined);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("bg-indigo-600", ctx_r0.step === "input")("bg-slate-200", ctx_r0.step !== "input");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵstyleProp"]("background-color", ctx_r0.step === "selfie" || ctx_r0.step === "submitting" || ctx_r0.step === "success" ? (ctx_r0.project == null ? null : ctx_r0.project.branding == null ? null : ctx_r0.project.branding.buttonColor) || "#6366f1" : undefined);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵclassProp"]("bg-indigo-600", ctx_r0.step === "selfie" || ctx_r0.step === "submitting" || ctx_r0.step === "success")("bg-slate-200", ctx_r0.step === "input" || ctx_r0.step === "loading");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r0.step === "loading");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r0.step === "input");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r0.step === "selfie");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r0.step === "submitting");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r0.step === "success");
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵproperty"]("ngIf", ctx_r0.step === "error");
  }
}
class HumanIdLoginComponent {
  constructor(platformId) {
    this.platformId = platformId;
    this._cdr = (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_11__.ChangeDetectorRef);
    this._route = (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_12__.ActivatedRoute);
    this._router = (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_12__.Router);
    this._passwordlessService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.inject)(_passwordless_service__WEBPACK_IMPORTED_MODULE_9__.PasswordlessService);
    this._authService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.inject)(app_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_3__.AuthService);
    this._transloco = (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.inject)(_ngneat_transloco__WEBPACK_IMPORTED_MODULE_13__.TranslocoService);
    this._antiBotChallengeService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.inject)(app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_6__.AntiBotChallengeService);
    this._embedBridge = (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.inject)(app_core_embed_verifik_embed_bridge_service__WEBPACK_IMPORTED_MODULE_5__.VerifikEmbedBridgeService, {
      optional: true
    });
    this._smartLinkRuntime = (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.inject)(_smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_10__.SmartLinkRuntimeService, {
      optional: true
    });
    this._destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_14__.Subject();
    // State Machine
    this.step = "loading";
    this.inputMode = "qr_camera";
    this.projectId = "";
    this.project = null;
    this.projectFlow = null;
    // Credentials & Context
    this.identifier = null;
    this.humanId = null;
    this.qrImageBase64 = null;
    this.sessionCode = null;
    this.faceBase64 = null;
    // Input Mode: Camera
    this.qrCameraReady = false;
    this.qrCameraPermissionDenied = false;
    this.availableCameras = [];
    this.selectedCameraIndex = 0;
    this.facingMode = "environment";
    this._qrStream = null;
    this._qrScanInterval = null;
    this._zxingReaderPromise = null;
    this._offscreenCanvas = null;
    // Input Mode: Upload
    this.isDragOver = false;
    this.isDecodingUpload = false;
    this.uploadErrorKey = null;
    // Input Mode: Text Paste
    this.pastedHumanId = "";
    this.isTextValid = false;
    this.textValidationErrorKey = null;
    // Step 2: Selfie
    this.selfiePhase = "idle";
    // Error & Feedback
    this.errorMessageKey = null;
    this.rawErrorMessage = null;
    this.smartLinkRecovery = null;
  }
  ngOnInit() {
    this._smartLinkRuntime?.captureFromUrl();
    this.smartLinkRecovery = this._smartLinkRuntime?.getHumanIdRecoveryContext() || null;
    this._route.paramMap.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_15__.takeUntil)(this._destroy$)).subscribe(params => {
      this.projectId = params.get("id") || "";
      if (!this.projectId) {
        this._router.navigate(["/sign-in"]);
        return;
      }
      this.smartLinkRecovery = this._smartLinkRuntime?.getHumanIdRecoveryContext() || this.smartLinkRecovery;
      this._loadProject();
    });
    this._route.queryParamMap.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_15__.takeUntil)(this._destroy$)).subscribe(query => {
      const sessionCode = query.get("sessionCode");
      const humanId = query.get("humanId");
      const identifier = query.get("identifier");
      const direct = query.get("direct");
      if (sessionCode) {
        this.sessionCode = sessionCode;
      }
      if (humanId) {
        this.humanId = humanId;
      }
      if (identifier) {
        this.identifier = identifier;
      }
      if (sessionCode || humanId || identifier && direct === "selfie") {
        this._skipToSelfie();
      }
    });
  }
  ngOnDestroy() {
    this._stopQrCamera();
    this._destroy$.next();
    this._destroy$.complete();
  }
  onWindowMessage(event) {
    if (!event.origin || !this._isTrustedMessageOrigin(event.origin)) {
      return;
    }
    if (event.data?.type === "VERIFIK_HUMAN_ID_CONTEXT") {
      const humanId = event.data.humanId;
      if (humanId) {
        this.humanId = humanId;
        this._skipToSelfie();
      }
    }
  }
  _parseTrustedOrigin(rawUrl) {
    if (!rawUrl || typeof rawUrl !== "string") return null;
    try {
      const parsed = new URL(rawUrl);
      const isLocalhost = parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1";
      if (parsed.protocol === "https:" || parsed.protocol === "http:" && isLocalhost) {
        return parsed.origin;
      }
    } catch {
      return null;
    }
    return null;
  }
  _resolveTrustedTargetOrigin() {
    const redirectOrigin = this._parseTrustedOrigin(this.projectFlow?.integrations?.redirectUrl);
    if (redirectOrigin) return redirectOrigin;
    if (typeof document !== "undefined" && document.referrer) {
      return this._parseTrustedOrigin(document.referrer);
    }
    return null;
  }
  /** True only in the dev build (src/environments/environment.ts). */
  _allowLocalDevAppOrigins() {
    return environments_environment__WEBPACK_IMPORTED_MODULE_2__.environment.production !== true;
  }
  _isTrustedMessageOrigin(origin) {
    if (typeof window !== "undefined" && origin === window.location.origin) {
      return true;
    }
    const targetOrigin = this._resolveTrustedTargetOrigin();
    if (targetOrigin && origin === targetOrigin) {
      return true;
    }
    try {
      const parsed = new URL(origin);
      const host = parsed.hostname.toLowerCase();
      if (parsed.protocol !== "https:") return false;
      if (host === "verifik.co" || host.endsWith(".verifik.co")) return true;
      // Local Docker .app hosts are trusted only in the dev build (environment.production === false).
      // Production and testing/staging builds accept only real *.verifik.co origins.
      return this._allowLocalDevAppOrigins() && (host === "verifik.app" || host.endsWith(".verifik.app") || host === "access.app" || host.endsWith(".access.app"));
    } catch {
      return false;
    }
  }
  _loadProject() {
    this.step = "loading";
    this._passwordlessService.requestProject(this.projectId, "login").subscribe({
      next: res => {
        const candidate = new app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_4__.Project({
          ...res.data,
          type: "login"
        });
        const flow = candidate.getLoginProjectFlow();
        if (flow) {
          this._applyLoadedProject(candidate, flow);
          return;
        }
        this._loadStandaloneHumanAuthnProject();
      },
      error: () => {
        this._loadStandaloneHumanAuthnProject();
      }
    });
  }
  _loadStandaloneHumanAuthnProject() {
    this._passwordlessService.requestProject(this.projectId, "onboarding").subscribe({
      next: res => {
        const candidate = new app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_4__.Project({
          ...res.data,
          type: "onboarding"
        });
        const flow = candidate.projectFlows?.find(f => f.type === "humanAuthn") || candidate.getLoginProjectFlow();
        if (!flow) {
          this.rawErrorMessage = "Failed to load HumanID project flow";
          this.step = "error";
          this._cdr.markForCheck();
          return;
        }
        this._applyLoadedProject(candidate, flow);
      },
      error: err => {
        this.rawErrorMessage = err?.error?.message || "Failed to load authentication project";
        this.step = "error";
        this._cdr.markForCheck();
      }
    });
  }
  _applyLoadedProject(project, flow) {
    this.project = project;
    this.projectFlow = flow;
    if (this.sessionCode || this.humanId || this.identifier) {
      this._skipToSelfie();
    } else {
      this.step = "input";
      setTimeout(() => {
        void this._startQrCameraMode();
      }, 100);
    }
    this._cdr.markForCheck();
  }
  startDocumentRecovery() {
    const rec = this.smartLinkRecovery;
    if (!rec?.allowHumanIdRecovery || !rec.recoveryEnrollProjectId || !rec.recoveryReverifyToken) return;
    this._stopQrCamera();
    const active = this._smartLinkRuntime?.getActiveSession();
    const queryParams = {
      smartLink: rec.shortCode || active?.shortCode || "",
      token: rec.recoveryReverifyToken,
      reverify: "1",
      humanIdRecovery: "1",
      requireDocument: "1"
    };
    if (active?.accessToken) {
      queryParams["smartLinkToken"] = active.accessToken;
    }
    void this._router.navigate(["/verify", rec.recoveryEnrollProjectId], {
      queryParams,
      replaceUrl: true
    });
  }
  _skipToSelfie() {
    this._stopQrCamera();
    this.step = "selfie";
    this._cdr.markForCheck();
  }
  // ------------------------------------------------------------------------
  // Mode Switcher
  // ------------------------------------------------------------------------
  switchInputMode(mode) {
    if (this.inputMode === mode) return;
    this.inputMode = mode;
    this.uploadErrorKey = null;
    if (mode === "qr_camera") {
      void this._startQrCameraMode();
    } else {
      this._stopQrCamera();
    }
    this._cdr.markForCheck();
  }
  // ------------------------------------------------------------------------
  // QR Camera Scanner
  // ------------------------------------------------------------------------
  _startQrCameraMode() {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!(0,_angular_common__WEBPACK_IMPORTED_MODULE_16__.isPlatformBrowser)(_this.platformId) || typeof navigator === "undefined" || !navigator.mediaDevices) return;
      _this._stopQrCamera();
      _this.qrCameraReady = false;
      _this.qrCameraPermissionDenied = false;
      try {
        yield _this._loadZxing();
        yield _this._initMediaDevices();
        yield _this._startCameraStream();
      } catch (err) {
        console.warn("Camera init error:", err);
        if (err?.name === "NotAllowedError" || err?.name === "PermissionDeniedError") {
          _this.qrCameraPermissionDenied = true;
        }
        _this._cdr.markForCheck();
      }
    })();
  }
  _initMediaDevices() {
    var _this2 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const devices = yield navigator.mediaDevices.enumerateDevices();
        _this2.availableCameras = devices.filter(d => d.kind === "videoinput");
      } catch {
        _this2.availableCameras = [];
      }
    })();
  }
  toggleCamera() {
    if (this.availableCameras.length > 1) {
      this.selectedCameraIndex = (this.selectedCameraIndex + 1) % this.availableCameras.length;
    } else {
      this.facingMode = this.facingMode === "environment" ? "user" : "environment";
    }
    void this._startCameraStream();
  }
  _startCameraStream() {
    var _this3 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3._stopCameraTracks();
      const videoConstraints = {};
      if (_this3.availableCameras.length > 1 && _this3.availableCameras[_this3.selectedCameraIndex]?.deviceId) {
        videoConstraints.deviceId = {
          exact: _this3.availableCameras[_this3.selectedCameraIndex].deviceId
        };
      } else {
        videoConstraints.facingMode = _this3.facingMode;
      }
      videoConstraints.width = {
        ideal: 1280
      };
      videoConstraints.height = {
        ideal: 720
      };
      _this3._qrStream = yield navigator.mediaDevices.getUserMedia({
        audio: false,
        video: videoConstraints
      });
      const videoEl = _this3.qrVideoRef?.nativeElement;
      if (videoEl) {
        videoEl.srcObject = _this3._qrStream;
        videoEl.onloadedmetadata = () => {
          _this3.qrCameraReady = true;
          _this3._startScanLoop();
          _this3._cdr.markForCheck();
        };
        yield videoEl.play().catch(() => undefined);
      }
    })();
  }
  _startScanLoop() {
    if (this._qrScanInterval) clearInterval(this._qrScanInterval);
    this._qrScanInterval = setInterval(() => {
      if (!this.qrCameraReady || this.step !== "input" || this.inputMode !== "qr_camera") return;
      void this._scanCurrentFrame();
    }, 200);
  }
  _scanCurrentFrame() {
    var _this4 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const video = _this4.qrVideoRef?.nativeElement;
      if (!video || video.readyState < 2 || !video.videoWidth) return;
      const canvas = _this4._offscreenCanvas || (_this4._offscreenCanvas = document.createElement("canvas"));
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext("2d", {
        willReadFrequently: true
      });
      if (!ctx) return;
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      try {
        const reader = yield _this4._loadZxing();
        const results = yield reader.readBarcodes(imageData, {
          formats: ["QRCode"],
          maxNumberOfSymbols: 1,
          tryHarder: false
        });
        const hit = (results || []).find(r => r?.isValid && r?.text);
        if (hit) {
          const snapshotDataUrl = canvas.toDataURL("image/png");
          _this4._onQrCodeExtracted(hit.text, snapshotDataUrl);
        }
      } catch {
        // Frame decode misses are normal
      }
    })();
  }
  _stopCameraTracks() {
    if (this._qrStream) {
      this._qrStream.getTracks().forEach(track => track.stop());
      this._qrStream = null;
    }
  }
  _stopQrCamera() {
    if (this._qrScanInterval) {
      clearInterval(this._qrScanInterval);
      this._qrScanInterval = null;
    }
    this._stopCameraTracks();
    this.qrCameraReady = false;
  }
  _loadZxing() {
    if (!this._zxingReaderPromise) {
      this._zxingReaderPromise = __webpack_require__.e(/*! import() */ "Users_user1_verifik_biometrics-javascript-sdk_node_modules_zxing-wasm_dist_es_reader_index_js").then(__webpack_require__.bind(__webpack_require__, /*! zxing-wasm/reader */ 90492)).then( /*#__PURE__*/function () {
        var _ref = (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (mod) {
          yield mod.prepareZXingModule({
            overrides: {
              locateFile: (path, prefix) => path.endsWith(".wasm") ? "assets/zxing_reader.wasm" : `${prefix}${path}`
            }
          });
          return mod;
        });
        return function (_x) {
          return _ref.apply(this, arguments);
        };
      }());
    }
    return this._zxingReaderPromise;
  }
  // ------------------------------------------------------------------------
  // QR Image Upload Dropzone
  // ------------------------------------------------------------------------
  onDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = true;
  }
  onDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
  }
  onFileDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    this.isDragOver = false;
    const files = event.dataTransfer?.files;
    if (files && files.length > 0) {
      void this._processUploadedFile(files[0]);
    }
  }
  onFileSelected(event) {
    const input = event.target;
    if (input.files && input.files.length > 0) {
      void this._processUploadedFile(input.files[0]);
    }
  }
  _processUploadedFile(file) {
    var _this5 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!file.type.startsWith("image/")) {
        _this5.uploadErrorKey = "human_id_login.invalid_qr";
        _this5._cdr.markForCheck();
        return;
      }
      _this5.isDecodingUpload = true;
      _this5.uploadErrorKey = null;
      _this5._cdr.markForCheck();
      try {
        const reader = yield _this5._loadZxing();
        const results = yield reader.readBarcodes(file, {
          formats: ["QRCode"],
          maxNumberOfSymbols: 1,
          tryHarder: true
        });
        const hit = (results || []).find(r => r?.isValid && r?.text);
        if (hit) {
          const dataUrl = yield _this5._fileToDataUrl(file);
          _this5._onQrCodeExtracted(hit.text, dataUrl);
        } else {
          _this5.uploadErrorKey = "human_id_login.invalid_qr";
        }
      } catch (err) {
        console.warn("Upload decode error:", err);
        _this5.uploadErrorKey = "human_id_login.invalid_qr";
      } finally {
        _this5.isDecodingUpload = false;
        _this5._cdr.markForCheck();
      }
    })();
  }
  _fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }
  // ------------------------------------------------------------------------
  // Text Paste Validation
  // ------------------------------------------------------------------------
  onTextChange(value) {
    this.pastedHumanId = value;
    this.isTextValid = this._validateHumanIdFormat(value);
    this.textValidationErrorKey = value.trim() && !this.isTextValid ? "human_id_login.invalid_code" : null;
    this._cdr.markForCheck();
  }
  _validateHumanIdFormat(str) {
    const trimmed = (str || "").trim();
    if (!trimmed) return false;
    // JSON format
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      try {
        const parsed = JSON.parse(trimmed);
        const hasData = parsed.data && (typeof parsed.data === "string" ? parsed.data.trim().length > 0 : typeof parsed.data === "object" ? Object.keys(parsed.data).length > 0 : false);
        return Boolean(parsed.humanId || parsed.zelfProof || parsed.proof || hasData);
      } catch {
        return false;
      }
    }
    // Base64 format
    const base64Regex = /^[A-Za-z0-9+/=_-]+$/;
    if (trimmed.length >= 32 && base64Regex.test(trimmed)) {
      return true;
    }
    // Data URL format
    if (trimmed.startsWith("data:image/")) {
      return true;
    }
    return false;
  }
  _extractHumanId(raw) {
    const trimmed = (raw || "").trim();
    if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
      try {
        const parsed = JSON.parse(trimmed);
        if (parsed.data !== undefined && parsed.data !== null) {
          if (typeof parsed.data === "string") {
            const innerTrimmed = parsed.data.trim();
            if (innerTrimmed.startsWith("{") && innerTrimmed.endsWith("}")) {
              try {
                const innerParsed = JSON.parse(innerTrimmed);
                const inner = innerParsed.zelfProof || innerParsed.proof || innerParsed.humanId || innerParsed.data;
                if (inner && typeof inner === "string") {
                  return inner.trim();
                }
              } catch {}
            }
            return innerTrimmed;
          }
          if (typeof parsed.data === "object") {
            const inner = parsed.data.zelfProof || parsed.data.proof || parsed.data.humanId;
            if (inner && typeof inner === "string") {
              return inner.trim();
            }
            return JSON.stringify(parsed.data);
          }
        }
        if (parsed.zelfProof && typeof parsed.zelfProof === "string") {
          return parsed.zelfProof.trim();
        }
        if (parsed.proof && typeof parsed.proof === "string") {
          return parsed.proof.trim();
        }
        if (parsed.humanId && typeof parsed.humanId === "string") {
          return parsed.humanId.trim();
        }
      } catch {
        return trimmed;
      }
    }
    return trimmed;
  }
  submitPastedText() {
    if (!this.isTextValid) return;
    this.humanId = this._extractHumanId(this.pastedHumanId);
    this._skipToSelfie();
  }
  // ------------------------------------------------------------------------
  // QR Extracted Transition
  // ------------------------------------------------------------------------
  _onQrCodeExtracted(text, dataUrl) {
    this.humanId = this._extractHumanId(text);
    this.qrImageBase64 = dataUrl;
    this._skipToSelfie();
  }
  // ------------------------------------------------------------------------
  // Step 2: Live Selfie Capture
  // ------------------------------------------------------------------------
  onSelfieCaptured(scan) {
    this.faceBase64 = scan.face || scan.base64Image;
    this.selfiePhase = "finishing";
    this.step = "submitting";
    this._cdr.markForCheck();
    void this._submitLogin();
  }
  onSelfiePermissionDenied() {
    this.errorMessageKey = "human_id_login.camera_permission_denied";
    this.step = "error";
    this._cdr.markForCheck();
  }
  // ------------------------------------------------------------------------
  // Step 3: API Submission
  // ------------------------------------------------------------------------
  _resolveAntiBotHeaders() {
    var _this6 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.projectId) return undefined;
      if ((0,_angular_common__WEBPACK_IMPORTED_MODULE_16__.isPlatformBrowser)(_this6.platformId) && typeof sessionStorage !== "undefined") {
        const storageKey = `verifik_antibot_headers_${_this6.projectId}`;
        try {
          const raw = sessionStorage.getItem(storageKey);
          if (raw) {
            const storedHeaders = app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_6__.AntiBotChallengeService.extractValidHeaders(JSON.parse(raw));
            if (storedHeaders) {
              sessionStorage.removeItem(storageKey);
              return storedHeaders;
            }
          }
        } catch {
          // Ignore malformed sessionStorage payloads and regenerate challenge below
        }
      }
      if ((0,_angular_common__WEBPACK_IMPORTED_MODULE_16__.isPlatformBrowser)(_this6.platformId) && _this6._antiBotChallengeService?.prepareVerificationHeaders) {
        try {
          const prepared = yield _this6._antiBotChallengeService.prepareVerificationHeaders(_this6.projectId);
          return app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_6__.AntiBotChallengeService.extractValidHeaders(prepared) || undefined;
        } catch (err) {
          console.warn("[AntiBot] Challenge preparation failed during HumanID login", err);
        }
      }
      return undefined;
    })();
  }
  _submitLogin() {
    var _this7 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this7.faceBase64) return;
      const payload = {
        projectId: _this7.projectId,
        faceBase64: _this7.faceBase64,
        identifier: _this7.identifier || undefined,
        humanId: _this7.humanId || undefined,
        qrImageBase64: _this7.qrImageBase64 || undefined,
        sessionCode: _this7.sessionCode || undefined
      };
      const antiBotHeaders = yield _this7._resolveAntiBotHeaders();
      _this7._sendHumanIdLogin(payload, antiBotHeaders);
    })();
  }
  _sendHumanIdLogin(payload, antiBotHeaders, isTurnstileRetry = false) {
    this._passwordlessService.humanIdLogin(payload, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_15__.takeUntil)(this._destroy$)).subscribe({
      next: res => {
        this.step = "success";
        this._cdr.markForCheck();
        // PostMessage to trusted host app / opener only
        const targetOrigin = this._resolveTrustedTargetOrigin();
        if (targetOrigin) {
          const successEvent = {
            type: "VERIFIK_HUMAN_ID_SUCCESS",
            token: res.data?.token,
            appLogin: res.data?.appLogin
          };
          if (window.opener) {
            window.opener.postMessage(successEvent, targetOrigin);
          } else if (window.parent && window.parent !== window) {
            window.parent.postMessage(successEvent, targetOrigin);
          }
        }
        this._embedBridge?.emit("verifik:completed", {
          flowType: "human_authn",
          status: "Approved",
          projectId: this.projectId,
          projectFlowId: this.projectFlow?._id || null,
          token: res.data?.token,
          appLogin: res.data?.appLogin
        });
        if (this._smartLinkRuntime?.hasActiveSession()) {
          void this._smartLinkRuntime.finalizeAndHandoff({
            outcomeType: "access",
            token: res.data?.token
          });
          return;
        }
        // Redirect to host application
        setTimeout(() => {
          this._authService.handleRedirect(this.projectFlow, this.projectId, res.data?.token, "login");
        }, 600);
      },
      error: err => {
        if (!isTurnstileRetry && this._antiBotChallengeService?.isFallbackRequired(err)) {
          void this._handleTurnstileFallbackAndRetry(payload, err);
          return;
        }
        this.rawErrorMessage = err?.error?.message || err?.message;
        this.errorMessageKey = "human_id_login.verification_failed";
        this.step = "error";
        this.selfiePhase = "idle";
        this._cdr.markForCheck();
      }
    });
  }
  _handleTurnstileFallbackAndRetry(payload, err) {
    var _this8 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const fallbackData = _this8._antiBotChallengeService.extractFallbackData(err);
        if (!fallbackData?.turnstileSiteKey) {
          throw new Error(err?.error?.message || "Turnstile fallback site key missing");
        }
        const turnstileToken = yield _this8._antiBotChallengeService.handleTurnstileFallback(fallbackData.turnstileSiteKey);
        const freshHeaders = yield _this8._antiBotChallengeService.prepareVerificationHeaders(_this8.projectId);
        const retryHeaders = {
          ...(app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_6__.AntiBotChallengeService.extractValidHeaders(freshHeaders) || {}),
          "X-Turnstile-Token": turnstileToken
        };
        _this8._sendHumanIdLogin(payload, retryHeaders, true);
      } catch (fallbackErr) {
        _this8.rawErrorMessage = fallbackErr?.error?.message || fallbackErr?.message || err?.error?.message;
        _this8.errorMessageKey = "human_id_login.verification_failed";
        _this8.step = "error";
        _this8.selfiePhase = "idle";
        _this8._cdr.markForCheck();
      }
    })();
  }
  retry() {
    this.errorMessageKey = null;
    this.rawErrorMessage = null;
    this.faceBase64 = null;
    this.selfiePhase = "idle";
    if (this.sessionCode || this.identifier) {
      this.step = "selfie";
    } else {
      this.step = "input";
      if (this.inputMode === "qr_camera") {
        setTimeout(() => {
          void this._startQrCameraMode();
        }, 100);
      }
    }
    this._cdr.markForCheck();
  }
  backToSignIn() {
    this._router.navigate(["/sign-in", this.projectId]);
  }
  static #_ = this.ɵfac = function HumanIdLoginComponent_Factory(t) {
    return new (t || HumanIdLoginComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_11__.PLATFORM_ID));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵdefineComponent"]({
    type: HumanIdLoginComponent,
    selectors: [["app-human-id-login"]],
    viewQuery: function HumanIdLoginComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵviewQuery"](_c1, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.qrVideoRef = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵloadQuery"]()) && (ctx.fileInputRef = _t.first);
      }
    },
    hostBindings: function HumanIdLoginComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵlistener"]("message", function HumanIdLoginComponent_message_HostBindingHandler($event) {
          return ctx.onWindowMessage($event);
        }, false, _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵresolveWindow"]);
      }
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "human-id-shell", "w-full", "min-h-[100dvh]", "flex", "flex-col", "items-center", "justify-center", "p-4", "sm:p-6"], [1, "human-id-card", "w-full", "max-w-lg", "bg-white", "rounded-2xl", "shadow-xl", "border", "border-slate-100", "overflow-hidden", "p-6", "sm:p-8", "flex", "flex-col"], [1, "flex", "items-center", "justify-between", "gap-2", "mb-6"], ["type", "button", 1, "back-button", "flex", "items-center", "gap-1.5", "text-sm", "font-medium", "text-slate-500", "hover:text-slate-800", "transition-colors", 3, "click"], [1, "icon-sm"], [1, "flex", "items-center", "gap-2", "ml-auto"], ["alt", "Logo", "class", "h-8 max-w-[120px] object-contain", 3, "src", 4, "ngIf"], [1, "text-center", "mb-6"], [1, "text-2xl", "font-bold", "tracking-tight", "text-slate-900"], [1, "text-sm", "text-slate-500", "mt-1"], ["aria-hidden", "true", 1, "flex", "items-center", "justify-center", "gap-2", "mb-6"], [1, "step-pill", "h-1.5", "w-16", "rounded-full", "transition-all"], ["class", "flex flex-col items-center justify-center py-12", 4, "ngIf"], ["class", "step-input-container flex flex-col", 4, "ngIf"], ["class", "step-selfie-container flex flex-col items-center", 4, "ngIf"], ["class", "flex flex-col items-center justify-center py-8", 4, "ngIf"], ["alt", "Logo", 1, "h-8", "max-w-[120px]", "object-contain", 3, "src"], [1, "flex", "flex-col", "items-center", "justify-center", "py-12"], [3, "diameter"], [1, "text-sm", "text-slate-500", "mt-4"], [1, "step-input-container", "flex", "flex-col"], [1, "mode-tabs", "grid", "grid-cols-3", "p-1", "bg-slate-100", "rounded-xl", "mb-6"], ["type", "button", 1, "tab-button", "py-2", "text-xs", "sm:text-sm", "font-medium", "rounded-lg", "transition-all", 3, "click"], ["class", "qr-camera-view flex flex-col items-center", 4, "ngIf"], ["class", "qr-upload-view flex flex-col items-center", 4, "ngIf"], ["class", "text-paste-view flex flex-col", 4, "ngIf"], ["class", "mt-6 pt-5 border-t border-slate-200", 4, "ngIf"], [1, "qr-camera-view", "flex", "flex-col", "items-center"], [1, "qr-camera-well", "relative", "w-full", "aspect-[4/3]", "max-w-sm", "rounded-xl", "overflow-hidden", "bg-black", "flex", "items-center", "justify-center"], ["autoplay", "", "playsinline", "", "muted", "", 1, "w-full", "h-full", "object-cover"], ["qrVideo", ""], [1, "reticle-box", "absolute", "inset-8", "sm:inset-10", "border-2", "border-indigo-400/80", "rounded-2xl", "pointer-events-none", "flex", "items-center", "justify-center"], [1, "scan-laser", "absolute", "inset-x-0", "top-0", "h-0.5", "bg-gradient-to-r", "from-transparent", "via-indigo-400", "to-transparent", "animate-scan-pulse"], ["type", "button", "class", "switch-camera-btn absolute bottom-3 right-3 p-2 bg-black/60 hover:bg-black/80 text-white rounded-full transition-colors", "aria-label", "Switch Camera", 3, "click", 4, "ngIf"], ["class", "p-4 mt-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-800 text-xs sm:text-sm w-full", 4, "ngIf"], [1, "text-xs", "text-slate-500", "mt-3", "text-center"], ["type", "button", "aria-label", "Switch Camera", 1, "switch-camera-btn", "absolute", "bottom-3", "right-3", "p-2", "bg-black/60", "hover:bg-black/80", "text-white", "rounded-full", "transition-colors", 3, "click"], [1, "p-4", "mt-4", "bg-amber-50", "border", "border-amber-200", "rounded-xl", "text-amber-800", "text-xs", "sm:text-sm", "w-full"], [1, "qr-upload-view", "flex", "flex-col", "items-center"], [1, "upload-dropzone", "w-full", "border-2", "border-dashed", "rounded-xl", "p-8", "flex", "flex-col", "items-center", "justify-center", "text-center", "cursor-pointer", "transition-colors", 3, "dragover", "dragleave", "drop", "click"], ["type", "file", "accept", "image/*", 1, "hidden", 3, "change"], ["fileInput", ""], [1, "p-3", "bg-indigo-50", "text-indigo-600", "rounded-full", "mb-3"], [1, "text-sm", "font-semibold", "text-slate-700"], [1, "text-xs", "text-slate-400", "mt-1"], ["class", "flex items-center gap-2 mt-4 text-xs font-medium text-indigo-600", 4, "ngIf"], ["class", "w-full mt-4", 3, "appearance", "type", 4, "ngIf"], [1, "flex", "items-center", "gap-2", "mt-4", "text-xs", "font-medium", "text-indigo-600"], [1, "w-full", "mt-4", 3, "appearance", "type"], [1, "text-paste-view", "flex", "flex-col"], ["for", "humanIdTextarea", 1, "text-xs", "font-medium", "text-slate-600", "mb-1.5"], ["id", "humanIdTextarea", "rows", "4", 1, "w-full", "p-3", "font-mono", "text-xs", "rounded-xl", "border", "border-slate-200", "focus:outline-none", "focus:ring-2", "focus:ring-indigo-500", "focus:border-transparent", "resize-none", "transition-all", 3, "ngModel", "placeholder", "ngModelChange"], ["class", "w-full mt-3", 3, "appearance", "type", 4, "ngIf"], ["type", "button", 1, "w-full", "mt-4", "py-3", "px-4", "rounded-xl", "text-white", "font-semibold", "text-sm", "transition-opacity", "disabled:opacity-50", "disabled:cursor-not-allowed", "shadow-sm", 3, "disabled", "click"], [1, "w-full", "mt-3", 3, "appearance", "type"], [1, "mt-6", "pt-5", "border-t", "border-slate-200"], ["class", "rounded-xl border border-indigo-200 bg-indigo-50 p-4 text-left", 4, "ngIf"], ["role", "note", "class", "rounded-xl border border-slate-200 bg-slate-50 p-4 text-left", 4, "ngIf"], [1, "rounded-xl", "border", "border-indigo-200", "bg-indigo-50", "p-4", "text-left"], [1, "text-sm", "font-semibold", "text-slate-900"], [1, "text-xs", "text-slate-600", "mt-1"], ["type", "button", 1, "mt-3", "w-full", "py-2.5", "px-4", "rounded-xl", "text-xs", "sm:text-sm", "font-semibold", "border", "border-indigo-600", "text-indigo-700", "bg-white", "hover:bg-indigo-50", "transition-colors", 3, "click"], ["role", "note", 1, "rounded-xl", "border", "border-slate-200", "bg-slate-50", "p-4", "text-left"], [1, "step-selfie-container", "flex", "flex-col", "items-center"], [1, "selfie-wrap", "w-full", "flex", "justify-center"], [3, "isHumanAuthn", "phase", "captured", "permissionDenied"], [1, "text-sm", "font-medium", "text-slate-600", "mt-4"], [1, "w-16", "h-16", "rounded-full", "bg-emerald-100", "text-emerald-600", "flex", "items-center", "justify-center", "mb-4"], [1, "text-3xl"], [1, "text-lg", "font-semibold", "text-slate-900"], [1, "flex", "flex-col", "items-center", "justify-center", "py-8"], [1, "w-full", "mb-6", 3, "appearance", "type"], ["type", "button", 1, "w-full", "py-3", "px-4", "rounded-xl", "text-white", "font-semibold", "text-sm", "transition-opacity", "shadow-sm", 3, "click"]],
    template: function HumanIdLoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_11__["ɵɵtemplate"](0, HumanIdLoginComponent_ng_container_0_Template, 26, 28, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_16__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_16__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.NgModel, _angular_router__WEBPACK_IMPORTED_MODULE_12__.RouterModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_13__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_13__.TranslocoDirective, _angular_material_button__WEBPACK_IMPORTED_MODULE_18__.MatButtonModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_19__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_19__.MatIcon, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_20__.MatProgressSpinnerModule, _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_20__.MatProgressSpinner, _fuse_components_alert__WEBPACK_IMPORTED_MODULE_1__.FuseAlertComponent, app_layout_common_languages_languages_component__WEBPACK_IMPORTED_MODULE_7__.LanguagesComponent, app_modules_auth_verify_verify_selfie_component__WEBPACK_IMPORTED_MODULE_8__.VerifySelfieComponent],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n\n.human-id-shell[_ngcontent-%COMP%] {\n  background-color: #f8fafc;\n}\n\n.human-id-card[_ngcontent-%COMP%] {\n  min-height: 480px;\n}\n\n.icon-sm[_ngcontent-%COMP%] {\n  font-size: 1.125rem;\n  width: 1.125rem;\n  height: 1.125rem;\n}\n\n.tab-button[_ngcontent-%COMP%] {\n  color: #64748b;\n  background: transparent;\n}\n.tab-button.active-tab[_ngcontent-%COMP%] {\n  background: #ffffff;\n  color: #0f172a;\n  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);\n}\n\n.animate-scan-pulse[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_scanPulse 2.2s ease-in-out infinite alternate;\n}\n\n@keyframes _ngcontent-%COMP%_scanPulse {\n  0% {\n    top: 5%;\n    opacity: 0.3;\n  }\n  50% {\n    opacity: 1;\n  }\n  100% {\n    top: 92%;\n    opacity: 0.3;\n  }\n}\n.selfie-wrap[_ngcontent-%COMP%] {\n  max-width: 360px;\n}"],
    changeDetection: 0
  });
}


/***/ })

}]);