"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_auth_smart-link_smart-link_routes_ts"],{

/***/ 48444:
/*!*************************************************************************!*\
  !*** ./src/app/modules/auth/smart-link/smart-link-receipt.component.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SmartLinkReceiptComponent: () => (/* binding */ SmartLinkReceiptComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/forms */ 10843);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ngneat/transloco */ 76106);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 8824);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 93519);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 82201);
/* harmony import */ var _verify_verify_style__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../verify/verify-style */ 14810);
/* harmony import */ var _smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./smart-link-ui.helper */ 43925);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 54711);
/* harmony import */ var _smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./smart-link-runtime.service */ 40100);













function SmartLinkReceiptComponent_ng_container_0_section_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "section", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "h1", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("aria-label", t_r1("smartLink.receipt.loading"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](t_r1("smartLink.receipt.loading"));
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "section", 6)(1, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](2, "svg", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](3, "circle", 11)(4, "line", 12)(5, "circle", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "h1", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](t_r1("smartLink.error.notFoundTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](t_r1("smartLink.error.notFoundBody"));
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_6_img_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "img", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("load", function SmartLinkReceiptComponent_ng_container_0_section_6_img_3_Template_img_load_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r17);
      const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r16.onLogoLoad($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("src", ctx_r8.receipt.project == null ? null : ctx_r8.receipt.project.branding == null ? null : ctx_r8.receipt.project.branding.logo, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeUrl"])("alt", (ctx_r8.receipt.project == null ? null : ctx_r8.receipt.project.name) || ctx_r8.receipt.projectName || "");
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_6_div_6_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const lang_r19 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", lang_r19.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](lang_r19.label);
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_6_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "svg", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](2, "circle", 38)(3, "path", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "label", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "select", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngModelChange", function SmartLinkReceiptComponent_ng_container_0_section_6_div_6_Template_select_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r21);
      const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r20.onLanguageChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](7, SmartLinkReceiptComponent_ng_container_0_section_6_div_6_option_7_Template, 2, 2, "option", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "svg", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](9, "path", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2).$implicit;
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](t_r1("verify.languageTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngModel", ctx_r9.activeLang);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("aria-label", t_r1("verify.languageTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx_r9.languages);
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_6__svg_svg_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "svg", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "rect", 47)(2, "circle", 48)(3, "path", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_6__svg_svg_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "svg", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "path", 50)(2, "circle", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_6_div_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 27)(1, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "strong", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2).$implicit;
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](t_r1("smartLink.receipt.verifiedName"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r12.receipt.verifiedName);
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_6_div_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 27)(1, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "span", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](5, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2).$implicit;
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](t_r1("smartLink.receipt.completedAt"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](5, 2, ctx_r13.receipt.completedAt, "medium"));
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_6_button_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function SmartLinkReceiptComponent_ng_container_0_section_6_button_30_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r26);
      const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r25.printReceipt());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.receipt.downloadPdf"), " ");
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_6_button_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function SmartLinkReceiptComponent_ng_container_0_section_6_button_31_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r29);
      const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r28.closeWindow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.receipt.closeWindow"), " ");
  }
}
function SmartLinkReceiptComponent_ng_container_0_section_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "section", 6)(1, "header", 15)(2, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](3, SmartLinkReceiptComponent_ng_container_0_section_6_img_3_Template, 1, 2, "img", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](4, "span", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](6, SmartLinkReceiptComponent_ng_container_0_section_6_div_6_Template, 10, 4, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "svg", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](9, "path", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "h1", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](12, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](14, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](15, SmartLinkReceiptComponent_ng_container_0_section_6__svg_svg_15_Template, 4, 0, "svg", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](16, SmartLinkReceiptComponent_ng_container_0_section_6__svg_svg_16_Template, 3, 0, "svg", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](17, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](19, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](20, SmartLinkReceiptComponent_ng_container_0_section_6_div_20_Template, 5, 2, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](21, "div", 27)(22, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](24, "strong", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](26, SmartLinkReceiptComponent_ng_container_0_section_6_div_26_Template, 6, 5, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](27, "div", 30)(28, "button", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function SmartLinkReceiptComponent_ng_container_0_section_6_Template_button_click_28_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r32);
      const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r31.copyConfirmationCode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](29);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](30, SmartLinkReceiptComponent_ng_container_0_section_6_button_30_Template, 2, 1, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](31, SmartLinkReceiptComponent_ng_container_0_section_6_button_31_Template, 2, 1, "button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](32, "p", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](33);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]().$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵstyleProp"]("--logo-h", ctx_r4.logoMetrics.heightPx, "px")("--logo-max-w", ctx_r4.logoMetrics.maxWidthPx, "px");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("data-logo-shape", ctx_r4.logoMetrics.shape);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r4.receipt.project == null ? null : ctx_r4.receipt.project.branding == null ? null : ctx_r4.receipt.project.branding.logo);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"]((ctx_r4.receipt.project == null ? null : ctx_r4.receipt.project.name) || ctx_r4.receipt.projectName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r4.languages.length > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](t_r1("smartLink.receipt.title"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r4.receipt.receiptMessage || t_r1("smartLink.receipt.defaultSubtitle"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("slr-method-badge--doc", ctx_r4.isDocAndFaceBadge);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r4.isDocAndFaceBadge);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx_r4.isDocAndFaceBadge);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](t_r1(ctx_r4.verificationMethodBadgeKey));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r4.receipt.verifiedName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](t_r1("smartLink.receipt.confirmationCode"));
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](ctx_r4.receipt.confirmationCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r4.receipt.completedAt);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r4.copied ? t_r1("smartLink.receipt.copied") : t_r1("smartLink.receipt.copyCode"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r4.receipt.allowPdfDownload !== false);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r4.canCloseWindow);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](t_r1("smartLink.receipt.returnHint"));
  }
}
function SmartLinkReceiptComponent_ng_container_0_aside_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "aside", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "img", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵstyleProp"]("background-color", ctx_r5.bannerBgColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("src", ctx_r5.bannerImage, _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsanitizeUrl"]);
  }
}
function SmartLinkReceiptComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "div", 1)(2, "div", 2)(3, "main", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](4, SmartLinkReceiptComponent_ng_container_0_section_4_Template, 4, 2, "section", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](5, SmartLinkReceiptComponent_ng_container_0_section_5_Template, 10, 2, "section", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](6, SmartLinkReceiptComponent_ng_container_0_section_6_Template, 34, 23, "section", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](7, SmartLinkReceiptComponent_ng_container_0_aside_7_Template, 2, 3, "aside", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵstyleProp"]("color-scheme", ctx_r0.isDarkSurface ? "dark" : "light");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵclassProp"]("has-banner", ctx_r0.hasBanner)("is-dark-surface", ctx_r0.isDarkSurface);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngClass", "style-" + ctx_r0.styleId)("ngStyle", ctx_r0.styleVars);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵattribute"]("data-style", ctx_r0.styleId);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r0.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx_r0.loading && ctx_r0.error);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx_r0.loading && !ctx_r0.error && ctx_r0.receipt);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r0.hasBanner);
  }
}
class SmartLinkReceiptComponent {
  constructor(_route, _cdr, _smartLink, _transloco) {
    this._route = _route;
    this._cdr = _cdr;
    this._smartLink = _smartLink;
    this._transloco = _transloco;
    this.receipt = null;
    this.styleId = "a";
    this.styleVars = {
      ..._verify_verify_style__WEBPACK_IMPORTED_MODULE_1__.VERIFY_STYLES.a.variables
    };
    this.isDarkSurface = false;
    this.bannerImage = "";
    this.bannerBgColor = "#f1f5f9";
    this.logoMetrics = {
      ..._verify_verify_style__WEBPACK_IMPORTED_MODULE_1__.DEFAULT_VERIFY_LOGO_METRICS
    };
    this.loading = true;
    this.copied = false;
    this.error = false;
    this.languages = [];
    this.activeLang = "en";
    this._destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_5__.Subject();
    this._styleOverride = null;
    this._userSelectedLanguage = false;
    this.languages = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_2__.getAvailableSmartLinkLanguages)(this._transloco);
    this.activeLang = this._transloco.getActiveLang() || "en";
  }
  ngOnInit() {
    (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_2__.ensureSmartLinkFontsLoaded)();
    this._transloco.langChanges$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_6__.takeUntil)(this._destroy$)).subscribe(lang => {
      this.activeLang = lang;
      this._cdr.markForCheck();
    });
    this._styleOverride = this._route.snapshot.queryParamMap.get("style");
    this._route.paramMap.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_6__.takeUntil)(this._destroy$)).subscribe(params => {
      const shortCode = (params.get("slugOrToken") || "").trim();
      if (!shortCode) {
        this.loading = false;
        this.error = true;
        this._cdr.markForCheck();
        return;
      }
      void this._loadReceipt(shortCode);
    });
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  get hasBanner() {
    return this.bannerImage.length > 0;
  }
  get canCloseWindow() {
    return typeof window !== "undefined" && Boolean(window.opener);
  }
  get verificationMethodBadgeKey() {
    if (!this.receipt) return "smartLink.receipt.badgeFaceLiveness";
    if (this.receipt.outcomeType === "human_id") return "smartLink.receipt.badgeHumanId";
    if (this.receipt.outcomeType === "kyb") return "smartLink.receipt.badgeBusiness";
    if (this.receipt.requireDocument || this.receipt.outcomeType === "kyc" && this.receipt.requireDocument !== false) {
      return "smartLink.receipt.badgeDocAndFace";
    }
    return "smartLink.receipt.badgeFaceLiveness";
  }
  get isDocAndFaceBadge() {
    return this.verificationMethodBadgeKey === "smartLink.receipt.badgeDocAndFace";
  }
  onLogoLoad(event) {
    const img = event.target;
    if (!img) return;
    this.logoMetrics = (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_1__.resolveLogoMetrics)(img.naturalWidth, img.naturalHeight);
    this._cdr.markForCheck();
  }
  onLanguageChange(langId) {
    const normalized = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_2__.normalizeSupportedSmartLinkLang)(langId, this._transloco);
    if (!normalized) return;
    this._userSelectedLanguage = true;
    this.activeLang = normalized;
    this._transloco.setActiveLang(normalized);
    this._cdr.markForCheck();
  }
  copyConfirmationCode() {
    const code = this.receipt?.confirmationCode;
    if (!code || typeof navigator === "undefined" || !navigator.clipboard) return;
    void navigator.clipboard.writeText(code).then(() => {
      this.copied = true;
      this._cdr.markForCheck();
      setTimeout(() => {
        this.copied = false;
        this._cdr.markForCheck();
      }, 2500);
    }).catch(() => undefined);
  }
  printReceipt() {
    if (typeof window !== "undefined") {
      window.print();
    }
  }
  closeWindow() {
    if (typeof window === "undefined") return;
    try {
      window.close();
    } catch {
      // ignore if browser blocks programmatic close
    }
  }
  _loadReceipt(shortCode) {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const tokenFromQuery = (_this._route.snapshot.queryParamMap.get("t") || "").trim();
      if (tokenFromQuery) {
        _this._smartLink.saveAccessToken(shortCode, tokenFromQuery);
      }
      const cached = _this._smartLink.getCachedReceipt(shortCode);
      if (cached) {
        _this._applyReceipt(cached);
        return;
      }
      try {
        const fetched = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.firstValueFrom)(_this._smartLink.getReceipt(shortCode, tokenFromQuery || undefined));
        _this._applyReceipt(fetched);
      } catch {
        _this.loading = false;
        _this.error = true;
        _this._cdr.markForCheck();
      }
    })();
  }
  _applyReceipt(payload) {
    this.receipt = payload;
    this.loading = false;
    this.error = false;
    const theme = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_2__.resolveSmartLinkTheme)(this._styleOverride, payload.verifyStyle || "a", payload.project?.branding);
    this.styleId = theme.styleId;
    this.styleVars = theme.styleVars;
    this.isDarkSurface = theme.isDarkSurface;
    this.bannerImage = theme.bannerImage;
    this.bannerBgColor = theme.bannerBgColor;
    this._applyDefaultLanguage(payload.project?.defaultLanguage);
    this._cdr.markForCheck();
  }
  _applyDefaultLanguage(lang) {
    if (this._userSelectedLanguage || !lang) return;
    const normalized = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_2__.normalizeSupportedSmartLinkLang)(lang, this._transloco);
    if (normalized && normalized !== this.activeLang) {
      this.activeLang = normalized;
      this._transloco.setActiveLang(normalized);
    }
  }
  static #_ = this.ɵfac = function SmartLinkReceiptComponent_Factory(t) {
    return new (t || SmartLinkReceiptComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_8__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_4__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_3__.SmartLinkRuntimeService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_9__.TranslocoService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: SmartLinkReceiptComponent,
    selectors: [["smart-link-receipt"]],
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "slr-page", 3, "ngClass", "ngStyle"], [1, "slr-shell-layout"], [1, "slr-shell-main"], ["class", "slr-card", 4, "ngIf"], ["class", "slr-shell-banner no-print", "aria-hidden", "true", 3, "background-color", 4, "ngIf"], [1, "slr-card"], ["role", "status", 1, "slr-spinner"], [1, "slr-title"], ["aria-hidden", "true", 1, "slr-error-icon"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["cx", "12", "cy", "12", "r", "9"], ["x1", "12", "y1", "8", "x2", "12", "y2", "12.5"], ["cx", "12", "cy", "16", "r", "0.8", "fill", "currentColor", "stroke", "none"], [1, "slr-subtitle"], [1, "slr-header"], [1, "slr-brand"], ["class", "slr-logo", 3, "src", "alt", "load", 4, "ngIf"], [1, "slr-project-name"], ["class", "slr-lang-wrap no-print", 4, "ngIf"], ["aria-hidden", "true", 1, "slr-check"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "m5 12 5 5L20 7"], [1, "slr-method-badge"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true", 4, "ngIf"], [1, "slr-meta"], ["class", "slr-meta-row", 4, "ngIf"], [1, "slr-meta-row"], [1, "slr-meta-label"], [1, "slr-meta-code"], [1, "slr-actions", "no-print"], ["type", "button", 1, "slr-btn", "slr-btn--primary", 3, "click"], ["type", "button", "class", "slr-btn slr-btn--secondary", 3, "click", 4, "ngIf"], ["type", "button", "class", "slr-btn slr-btn--ghost", 3, "click", 4, "ngIf"], [1, "slr-chat-hint", "no-print"], [1, "slr-logo", 3, "src", "alt", "load"], [1, "slr-lang-wrap", "no-print"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "slr-lang-icon"], ["cx", "12", "cy", "12", "r", "8.5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["for", "slr-lang-select", 1, "sr-only"], ["id", "slr-lang-select", 1, "slr-lang-select", 3, "ngModel", "ngModelChange"], [3, "value", 4, "ngFor", "ngForOf"], ["viewBox", "0 0 20 20", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "aria-hidden", "true", 1, "slr-lang-caret"], ["d", "m6 8 4 4 4-4", "stroke-linecap", "round", "stroke-linejoin", "round"], [3, "value"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true"], ["x", "3", "y", "5", "width", "18", "height", "14", "rx", "2.5"], ["cx", "8.5", "cy", "11.5", "r", "2"], ["d", "M13 10h5M13 14h3.5", "stroke-linecap", "round"], ["d", "M9 12.75 11.25 15 15 9.75", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "slr-meta-value"], ["type", "button", 1, "slr-btn", "slr-btn--secondary", 3, "click"], ["type", "button", 1, "slr-btn", "slr-btn--ghost", 3, "click"], ["aria-hidden", "true", 1, "slr-shell-banner", "no-print"], ["alt", "", "width", "800", "height", "1000", 1, "slr-banner-img", 3, "src"]],
    template: function SmartLinkReceiptComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](0, SmartLinkReceiptComponent_ng_container_0_Template, 8, 13, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_10__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgStyle, _angular_common__WEBPACK_IMPORTED_MODULE_10__.DatePipe, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_11__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_11__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_11__.NgModel, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_9__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_9__.TranslocoDirective],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n}\n\n.sr-only[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n\n.slr-page[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  background: var(--style-page, #e8ebe6);\n  color: var(--style-body, #454745);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  box-sizing: border-box;\n}\n\n.slr-shell-layout[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n}\n\n.slr-page.has-banner[_ngcontent-%COMP%]   .slr-shell-layout[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n}\n\n.slr-shell-main[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 24px 16px;\n  box-sizing: border-box;\n}\n\n.slr-shell-banner[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  height: 100dvh;\n  min-height: 100dvh;\n  width: 100%;\n  overflow: hidden;\n  border-left: 1px solid rgba(127, 127, 127, 0.14);\n}\n\n.slr-banner-img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  aspect-ratio: 4/5;\n  object-fit: cover;\n}\n\n.slr-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 460px;\n  margin: auto 0;\n  background: var(--style-card, #ffffff);\n  border: var(--style-card-border, 0);\n  border-radius: var(--style-radius-card, 24px);\n  box-shadow: var(--style-card-shadow, 0 20px 50px rgba(15, 23, 42, 0.08));\n  padding: 28px;\n  box-sizing: border-box;\n  text-align: center;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 16px;\n}\n\n.slr-header[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-height: 44px;\n}\n\n.slr-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  flex: 1;\n}\n\n.slr-logo[_ngcontent-%COMP%] {\n  display: block;\n  height: var(--logo-h, 36px);\n  max-width: var(--logo-max-w, 160px);\n  width: auto;\n  object-fit: contain;\n  flex-shrink: 0;\n}\n\n.slr-project-name[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 16px;\n  color: var(--style-ink, #0e0f0c);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.slr-lang-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 36px;\n  padding: 0 12px;\n  margin-left: auto;\n  border-radius: 9999px;\n  border: 1px solid color-mix(in srgb, var(--style-line, #94a3b8) 40%, transparent);\n  background: color-mix(in srgb, var(--style-input-bg, #ffffff) 75%, transparent);\n  color: var(--style-ink, #0e0f0c);\n  flex-shrink: 0;\n  box-sizing: border-box;\n}\n\n.slr-lang-icon[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  display: block;\n  opacity: 0.85;\n  pointer-events: none;\n}\n\n.slr-lang-select[_ngcontent-%COMP%] {\n  appearance: none !important;\n  border: 0;\n  margin: 0;\n  padding: 0 18px 0 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.2;\n  height: 34px;\n  cursor: pointer;\n}\n.slr-lang-select[_ngcontent-%COMP%]::picker-icon {\n  display: none !important;\n}\n.slr-lang-select[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n.slr-lang-select[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--style-cta, #2563eb);\n  outline-offset: 2px;\n  border-radius: 6px;\n}\n\n.slr-lang-caret[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 14px;\n  height: 14px;\n  pointer-events: none;\n  opacity: 0.8;\n}\n\n.slr-check[_ngcontent-%COMP%], .slr-error-icon[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 9999px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.slr-check[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%], .slr-error-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 28px;\n  height: 28px;\n}\n\n.slr-check[_ngcontent-%COMP%] {\n  background: color-mix(in srgb, var(--style-cta, #16a34a) 18%, transparent);\n  color: var(--style-ink, #16a34a);\n}\n\n.slr-error-icon[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n\n.slr-page.is-dark-surface[_ngcontent-%COMP%]   .slr-error-icon[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.18);\n  color: #fca5a5;\n}\n\n.slr-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--style-display, \"Inter\", sans-serif);\n  font-size: clamp(24px, 3vw, 28px);\n  font-weight: var(--style-display-weight, 800);\n  line-height: var(--style-display-line, 1.08);\n  letter-spacing: var(--style-display-tracking, -0.02em);\n  text-transform: var(--style-display-transform, none);\n  color: var(--style-ink, #0e0f0c);\n}\n\n.slr-subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  line-height: 1.5;\n  color: var(--style-body, #454745);\n}\n\n.slr-method-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 14px;\n  border-radius: 9999px;\n  font-size: 13px;\n  font-weight: 600;\n  border: 1px solid color-mix(in srgb, var(--style-line, #94a3b8) 45%, transparent);\n  background: color-mix(in srgb, var(--style-cta, #2563eb) 10%, transparent);\n  color: var(--style-ink, #0e0f0c);\n}\n.slr-method-badge[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n}\n\n.slr-meta[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 14px 16px;\n  border-radius: 14px;\n  border: 1px solid color-mix(in srgb, var(--style-line, #94a3b8) 35%, transparent);\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.slr-meta-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  font-size: 14px;\n  text-align: left;\n}\n\n.slr-meta-label[_ngcontent-%COMP%] {\n  color: var(--style-label, #64748b);\n  flex-shrink: 0;\n}\n\n.slr-meta-value[_ngcontent-%COMP%] {\n  color: var(--style-ink, #0e0f0c);\n  text-align: right;\n  word-break: break-word;\n}\n\n.slr-meta-code[_ngcontent-%COMP%] {\n  font-family: \"IBM Plex Mono\", ui-monospace, monospace;\n  font-size: 15px;\n  letter-spacing: 0.04em;\n  color: var(--style-ink, #0e0f0c);\n}\n\n.slr-actions[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.slr-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 48px;\n  padding: 12px 20px;\n  border-radius: var(--style-radius-button, 9999px);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: max(1rem, 1em);\n  font-weight: var(--style-cta-weight, 600);\n  cursor: pointer;\n}\n.slr-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--style-cta, #2563eb);\n  outline-offset: 2px;\n}\n.slr-btn--primary[_ngcontent-%COMP%] {\n  border: var(--style-cta-border, 0);\n  box-shadow: var(--style-cta-shadow, none);\n  background: var(--style-cta, #2563eb);\n  color: var(--style-cta-text, #ffffff);\n}\n.slr-btn--secondary[_ngcontent-%COMP%] {\n  border: 1.5px solid color-mix(in srgb, var(--style-line, #94a3b8) 55%, transparent);\n  background: transparent;\n  color: var(--style-ink, #0e0f0c);\n}\n.slr-btn--ghost[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  color: var(--style-body, #454745);\n  text-decoration: underline;\n}\n\n.slr-chat-hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  color: var(--style-label, #64748b);\n}\n\n.slr-spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 9999px;\n  border: 3px solid color-mix(in srgb, var(--style-cta, #2563eb) 22%, transparent);\n  border-top-color: var(--style-cta, #2563eb);\n  animation: _ngcontent-%COMP%_slr-spin 0.8s linear infinite;\n}\n\n@keyframes _ngcontent-%COMP%_slr-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.slr-page.style-f[_ngcontent-%COMP%]   .slr-btn--secondary[_ngcontent-%COMP%], .slr-page.style-f[_ngcontent-%COMP%]   .slr-lang-wrap[_ngcontent-%COMP%] {\n  border-color: #000000;\n}\n\n@media (max-width: 767px) {\n  .slr-page.has-banner[_ngcontent-%COMP%]   .slr-shell-layout[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .slr-shell-banner[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .slr-shell-main[_ngcontent-%COMP%] {\n    padding: 16px;\n    align-items: center;\n    justify-content: center;\n  }\n  .slr-card[_ngcontent-%COMP%] {\n    margin: auto 0;\n    padding: 22px 18px;\n    border-radius: var(--style-radius-card-mobile, 20px);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .slr-spinner[_ngcontent-%COMP%] {\n    animation-duration: 2.4s;\n  }\n}\n@media print {\n  .no-print[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .slr-shell-layout[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr) !important;\n  }\n  .slr-page[_ngcontent-%COMP%] {\n    background: #ffffff !important;\n    padding: 0;\n  }\n  .slr-card[_ngcontent-%COMP%] {\n    box-shadow: none !important;\n    border: 1px solid #e2e8f0 !important;\n  }\n}"]
  });
}


/***/ }),

/***/ 71642:
/*!**************************************************************************!*\
  !*** ./src/app/modules/auth/smart-link/smart-link-resolver.component.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SmartLinkResolverComponent: () => (/* binding */ SmartLinkResolverComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/forms */ 10843);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ngneat/transloco */ 76106);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 8824);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 93519);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs */ 10854);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs */ 82201);
/* harmony import */ var _verify_verify_selfie_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../verify/verify-selfie.component */ 84122);
/* harmony import */ var _verify_verify_style__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../verify/verify-style */ 14810);
/* harmony import */ var _smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./smart-link-ui.helper */ 43925);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 54711);
/* harmony import */ var _smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./smart-link-runtime.service */ 40100);
/* harmony import */ var app_core_services_country_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! app/core/services/country.service */ 60816);















function SmartLinkResolverComponent_ng_container_0_header_5_div_1_img_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "img", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("load", function SmartLinkResolverComponent_ng_container_0_header_5_div_1_img_1_Template_img_load_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r15);
      const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r14.onLogoLoad($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("src", ctx_r13.config == null ? null : ctx_r13.config.project == null ? null : ctx_r13.config.project.branding == null ? null : ctx_r13.config.project.branding.logo, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"])("alt", (ctx_r13.config == null ? null : ctx_r13.config.project == null ? null : ctx_r13.config.project.name) || "");
  }
}
function SmartLinkResolverComponent_ng_container_0_header_5_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](1, SmartLinkResolverComponent_ng_container_0_header_5_div_1_img_1_Template, 1, 2, "img", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵstyleProp"]("--logo-h", ctx_r11.logoMetrics.heightPx, "px")("--logo-max-w", ctx_r11.logoMetrics.maxWidthPx, "px");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("data-logo-shape", ctx_r11.logoMetrics.shape);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r11.config == null ? null : ctx_r11.config.project == null ? null : ctx_r11.config.project.branding == null ? null : ctx_r11.config.project.branding.logo);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](ctx_r11.config == null ? null : ctx_r11.config.project == null ? null : ctx_r11.config.project.name);
  }
}
function SmartLinkResolverComponent_ng_container_0_header_5_div_2_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const lang_r17 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", lang_r17.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](lang_r17.label);
  }
}
function SmartLinkResolverComponent_ng_container_0_header_5_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "svg", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](2, "circle", 21)(3, "path", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "label", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "select", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function SmartLinkResolverComponent_ng_container_0_header_5_div_2_Template_select_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r19);
      const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r18.onLanguageChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](7, SmartLinkResolverComponent_ng_container_0_header_5_div_2_option_7_Template, 2, 2, "option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "svg", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](9, "path", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("verify.languageTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r12.activeLang);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-label", t_r1("verify.languageTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r12.languages);
  }
}
function SmartLinkResolverComponent_ng_container_0_header_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "header", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](1, SmartLinkResolverComponent_ng_container_0_header_5_div_1_Template, 4, 7, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](2, SmartLinkResolverComponent_ng_container_0_header_5_div_2_Template, 10, 4, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r2.config == null ? null : ctx_r2.config.project);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r2.languages.length > 1);
  }
}
function SmartLinkResolverComponent_ng_container_0_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](1, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "h1", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-label", ctx_r3.loading ? t_r1("smartLink.loadingTitle") : t_r1("smartLink.routingTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](ctx_r3.loading ? t_r1("smartLink.loadingTitle") : t_r1("smartLink.routingTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](ctx_r3.loading ? t_r1("smartLink.loadingBody") : t_r1("smartLink.routingBody"));
  }
}
function SmartLinkResolverComponent_ng_container_0_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 29)(1, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "svg", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "circle", 35)(4, "line", 36)(5, "circle", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "h1", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1(ctx_r4.errorTitleKey));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1(ctx_r4.errorBodyKey));
  }
}
function SmartLinkResolverComponent_ng_container_0_form_8_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 49)(1, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function SmartLinkResolverComponent_ng_container_0_form_8_div_6_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r29);
      const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r28.setIdentifierChannel("email"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function SmartLinkResolverComponent_ng_container_0_form_8_div_6_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r29);
      const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r30.setIdentifierChannel("phone"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-label", t_r1("smartLink.lookup.channelGroupLabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("is-active", ctx_r23.identifierChannel === "email");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-pressed", ctx_r23.identifierChannel === "email");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.lookup.tabEmail"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("is-active", ctx_r23.identifierChannel === "phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-pressed", ctx_r23.identifierChannel === "phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.lookup.tabPhone"), " ");
  }
}
function SmartLinkResolverComponent_ng_container_0_form_8_input_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "input", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function SmartLinkResolverComponent_ng_container_0_form_8_input_10_Template_input_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r33);
      const ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r32.onIdentifierChange($event));
    })("blur", function SmartLinkResolverComponent_ng_container_0_form_8_input_10_Template_input_blur_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r33);
      const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r34.onIdentifierBlur());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("user-invalid-fallback", ctx_r24.showIdentifierError);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r24.identifier)("placeholder", t_r1("smartLink.lookup.emailPlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-invalid", ctx_r24.showIdentifierError ? "true" : "false")("aria-describedby", ctx_r24.showIdentifierError ? "sl-identifier-error" : null);
  }
}
function SmartLinkResolverComponent_ng_container_0_form_8_div_11_option_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const dial_r38 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", dial_r38.code);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate2"](" ", dial_r38.code, " (", t_r1(dial_r38.name), ") ");
  }
}
function SmartLinkResolverComponent_ng_container_0_form_8_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r41 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 52)(1, "label", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "select", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function SmartLinkResolverComponent_ng_container_0_form_8_div_11_Template_select_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r41);
      const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r40.onCountryCodeChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](4, SmartLinkResolverComponent_ng_container_0_form_8_div_11_option_4_Template, 2, 3, "option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "input", 55, 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function SmartLinkResolverComponent_ng_container_0_form_8_div_11_Template_input_ngModelChange_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r41);
      const _r37 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵreference"](6);
      const ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r42.onIdentifierChange($event, _r37));
    })("blur", function SmartLinkResolverComponent_ng_container_0_form_8_div_11_Template_input_blur_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r41);
      const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r43.onIdentifierBlur());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.lookup.countryCodeLabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r25.countryCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r25.dialCodes);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("user-invalid-fallback", ctx_r25.showIdentifierError);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r25.identifier)("placeholder", t_r1("smartLink.lookup.phonePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-invalid", ctx_r25.showIdentifierError ? "true" : "false")("aria-describedby", ctx_r25.showIdentifierError ? "sl-identifier-error" : null);
  }
}
function SmartLinkResolverComponent_ng_container_0_form_8_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "svg", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](2, "circle", 58)(3, "line", 59)(4, "circle", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1(ctx_r26.inlineErrorKey));
  }
}
function SmartLinkResolverComponent_ng_container_0_form_8_span_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](0, "span", 61);
  }
}
function SmartLinkResolverComponent_ng_container_0_form_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "form", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngSubmit", function SmartLinkResolverComponent_ng_container_0_form_8_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r47);
      const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r46.onIdentifierFormSubmit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div", 39)(2, "h1", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](6, SmartLinkResolverComponent_ng_container_0_form_8_div_6_Template, 5, 9, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](7, "div", 41)(8, "label", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](10, SmartLinkResolverComponent_ng_container_0_form_8_input_10_Template, 1, 6, "input", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](11, SmartLinkResolverComponent_ng_container_0_form_8_div_11_Template, 7, 9, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](12, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](13, SmartLinkResolverComponent_ng_container_0_form_8_ng_container_13_Template, 7, 1, "ng-container", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](14, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](15, SmartLinkResolverComponent_ng_container_0_form_8_span_15_Template, 1, 0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](16, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.lookup.personalTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.lookup.personalSubtitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r5.canSwitchIdentifier);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("for", ctx_r5.identifierInputId);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", ctx_r5.identifierChannel === "phone" ? t_r1("smartLink.lookup.phoneLabel") : t_r1("smartLink.lookup.emailLabel"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r5.identifierChannel === "email");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r5.identifierChannel === "phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r5.showIdentifierError);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx_r5.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-busy", ctx_r5.submitting ? "true" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r5.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](ctx_r5.submitting ? t_r1("smartLink.actions.continuing") : t_r1("smartLink.actions.continue"));
  }
}
function SmartLinkResolverComponent_ng_container_0_form_9_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "svg", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](2, "circle", 58)(3, "line", 59)(4, "circle", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1(ctx_r49.otpErrorKey));
  }
}
function SmartLinkResolverComponent_ng_container_0_form_9_span_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](0, "span", 61);
  }
}
function SmartLinkResolverComponent_ng_container_0_form_9_button_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r54 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "button", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function SmartLinkResolverComponent_ng_container_0_form_9_button_23_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r54);
      const ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r53.resendOtp(ctx_r53.otpPhoneGateway === "sms" ? "whatsapp" : "sms"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    const ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx_r51.submitting || ctx_r51.otpResendCooldown > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", ctx_r51.otpPhoneGateway === "sms" ? t_r1("smartLink.otp.switchWhatsapp") : t_r1("smartLink.otp.switchSms"), " ");
  }
}
const _c0 = function (a0) {
  return {
    target: a0
  };
};
const _c1 = function (a0) {
  return {
    seconds: a0
  };
};
function SmartLinkResolverComponent_ng_container_0_form_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r57 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "form", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngSubmit", function SmartLinkResolverComponent_ng_container_0_form_9_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r57);
      const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r56.submitOtp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div", 39)(2, "span", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "h1", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "div", 41)(9, "label", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](11, "p", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](13, "input", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function SmartLinkResolverComponent_ng_container_0_form_9_Template_input_ngModelChange_13_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r57);
      const ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r58.onOtpChange($event));
    })("blur", function SmartLinkResolverComponent_ng_container_0_form_9_Template_input_blur_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r57);
      const ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r59.onOtpBlur());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](14, "div", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](15, SmartLinkResolverComponent_ng_container_0_form_9_ng_container_15_Template, 7, 1, "ng-container", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](16, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](17, SmartLinkResolverComponent_ng_container_0_form_9_span_17_Template, 1, 0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](18, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](20, "div", 67)(21, "button", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function SmartLinkResolverComponent_ng_container_0_form_9_Template_button_click_21_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r57);
      const ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r60.resendOtp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](23, SmartLinkResolverComponent_ng_container_0_form_9_button_23_Template, 2, 2, "button", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](24, "button", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function SmartLinkResolverComponent_ng_container_0_form_9_Template_button_click_24_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r57);
      const ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r61.backToIdentifierFromOtp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.otp.badge"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.otp.title"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.otp.subtitle", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpureFunction1"](21, _c0, ctx_r6.otpMaskedTarget)));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.otp.codeLabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.otp.hint"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("user-invalid-fallback", ctx_r6.showOtpError);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r6.otpCode)("placeholder", t_r1("smartLink.otp.codePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-invalid", ctx_r6.showOtpError ? "true" : "false")("aria-describedby", ctx_r6.otpDescribedBy);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r6.showOtpError);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx_r6.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("aria-busy", ctx_r6.submitting ? "true" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r6.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](ctx_r6.submitting ? t_r1("smartLink.otp.verifying") : t_r1("smartLink.otp.verifyAction"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx_r6.submitting || ctx_r6.otpResendCooldown > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", ctx_r6.otpResendCooldown > 0 ? t_r1("smartLink.otp.resendCountdown", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpureFunction1"](23, _c1, ctx_r6.otpResendCooldown)) : t_r1("smartLink.otp.resendAction"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r6.otpChannel === "phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx_r6.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.faceVerify.switchAccount"), " ");
  }
}
function SmartLinkResolverComponent_ng_container_0_div_10_verify_selfie_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r66 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "verify-selfie", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("captured", function SmartLinkResolverComponent_ng_container_0_div_10_verify_selfie_9_Template_verify_selfie_captured_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r66);
      const ctx_r65 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r65.onSelfieCaptured($event));
    })("permissionDenied", function SmartLinkResolverComponent_ng_container_0_div_10_verify_selfie_9_Template_verify_selfie_permissionDenied_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r66);
      const ctx_r67 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r67.onSelfiePermissionDenied());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r63 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("phase", ctx_r63.selfiePhase)("canSkip", false)("isHumanAuthn", false);
  }
}
function SmartLinkResolverComponent_ng_container_0_div_10_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r69 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "button", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function SmartLinkResolverComponent_ng_container_0_div_10_button_10_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r69);
      const ctx_r68 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r68.backToIdentifier());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.faceVerify.switchAccount"), " ");
  }
}
function SmartLinkResolverComponent_ng_container_0_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 70)(1, "div", 39)(2, "span", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "h1", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "div", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](9, SmartLinkResolverComponent_ng_container_0_div_10_verify_selfie_9_Template, 1, 3, "verify-selfie", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](10, SmartLinkResolverComponent_ng_container_0_div_10_button_10_Template, 2, 1, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.faceVerify.badge"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.faceVerify.welcomeBackTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.faceVerify.subtitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r7.showSelfieCapture);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r7.canChangeIdentifierFromFace && !ctx_r7.verifyingFace);
  }
}
function SmartLinkResolverComponent_ng_container_0_div_11_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r74 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "button", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function SmartLinkResolverComponent_ng_container_0_div_11_button_13_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r74);
      const ctx_r73 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r73.backToIdentifier());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.faceVerify.switchAccount"), " ");
  }
}
function SmartLinkResolverComponent_ng_container_0_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r77 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 29)(1, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "svg", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "circle", 35)(4, "line", 36)(5, "circle", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "h1", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "p", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](10, "div", 76)(11, "button", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function SmartLinkResolverComponent_ng_container_0_div_11_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r77);
      const ctx_r76 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r76.retryFaceVerify());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](13, SmartLinkResolverComponent_ng_container_0_div_11_button_13_Template, 2, 1, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]().$implicit;
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.faceVerify.failedTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1(ctx_r8.faceErrorKey));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.actions.retry"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r8.canChangeIdentifierFromFace);
  }
}
function SmartLinkResolverComponent_ng_container_0_span_15_a_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "a", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    const ctx_r79 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("href", ctx_r79.config == null ? null : ctx_r79.config.project == null ? null : ctx_r79.config.project.privacyUrl, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.privacy"), " ");
  }
}
function SmartLinkResolverComponent_ng_container_0_span_15_a_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "a", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2).$implicit;
    const ctx_r80 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("href", ctx_r80.config == null ? null : ctx_r80.config.project == null ? null : ctx_r80.config.project.termsAndConditionsUrl, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", t_r1("smartLink.terms"), " ");
  }
}
function SmartLinkResolverComponent_ng_container_0_span_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](1, SmartLinkResolverComponent_ng_container_0_span_15_a_1_Template, 2, 2, "a", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](2, SmartLinkResolverComponent_ng_container_0_span_15_a_2_Template, 2, 2, "a", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r9.config == null ? null : ctx_r9.config.project == null ? null : ctx_r9.config.project.privacyUrl);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r9.config == null ? null : ctx_r9.config.project == null ? null : ctx_r9.config.project.termsAndConditionsUrl);
  }
}
function SmartLinkResolverComponent_ng_container_0_aside_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "aside", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](1, "img", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵstyleProp"]("background-color", ctx_r10.bannerBgColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("src", ctx_r10.bannerImage, _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵsanitizeUrl"]);
  }
}
function SmartLinkResolverComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div", 1)(2, "div", 2)(3, "main", 3)(4, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](5, SmartLinkResolverComponent_ng_container_0_header_5_Template, 3, 2, "header", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](6, SmartLinkResolverComponent_ng_container_0_div_6_Template, 6, 3, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](7, SmartLinkResolverComponent_ng_container_0_div_7_Template, 10, 2, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](8, SmartLinkResolverComponent_ng_container_0_form_8_Template, 18, 12, "form", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](9, SmartLinkResolverComponent_ng_container_0_form_9_Template, 26, 25, "form", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](10, SmartLinkResolverComponent_ng_container_0_div_10_Template, 11, 5, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](11, SmartLinkResolverComponent_ng_container_0_div_11_Template, 14, 4, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](12, "footer", 9)(13, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](15, SmartLinkResolverComponent_ng_container_0_span_15_Template, 3, 2, "span", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](16, SmartLinkResolverComponent_ng_container_0_aside_16_Template, 2, 3, "aside", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵstyleProp"]("color-scheme", ctx_r0.isDarkSurface ? "dark" : "light");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵclassProp"]("has-banner", ctx_r0.hasBanner)("is-dark-surface", ctx_r0.isDarkSurface);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngClass", "style-" + ctx_r0.styleId)("ngStyle", ctx_r0.styleVars);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵattribute"]("data-style", ctx_r0.styleId);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", (ctx_r0.config == null ? null : ctx_r0.config.project) || ctx_r0.languages.length > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r0.loading || ctx_r0.step === "routing");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx_r0.loading && ctx_r0.step === "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx_r0.loading && ctx_r0.step === "identifier");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx_r0.loading && ctx_r0.step === "otp");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx_r0.loading && ctx_r0.step === "faceVerify");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx_r0.loading && ctx_r0.step === "faceError");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](t_r1("smartLink.poweredBy"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", (ctx_r0.config == null ? null : ctx_r0.config.project == null ? null : ctx_r0.config.project.privacyUrl) || (ctx_r0.config == null ? null : ctx_r0.config.project == null ? null : ctx_r0.config.project.termsAndConditionsUrl));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r0.hasBanner);
  }
}
class SmartLinkResolverComponent {
  constructor(_route, _router, _cdr, _smartLink, _countries, _transloco) {
    this._route = _route;
    this._router = _router;
    this._cdr = _cdr;
    this._smartLink = _smartLink;
    this._countries = _countries;
    this._transloco = _transloco;
    this.config = null;
    this.styleId = "a";
    this.styleVars = {
      ..._verify_verify_style__WEBPACK_IMPORTED_MODULE_2__.VERIFY_STYLES.a.variables
    };
    this.isDarkSurface = false;
    this.bannerImage = "";
    this.bannerBgColor = "#f1f5f9";
    this.logoMetrics = {
      ..._verify_verify_style__WEBPACK_IMPORTED_MODULE_2__.DEFAULT_VERIFY_LOGO_METRICS
    };
    this.loading = true;
    this.submitting = false;
    this.errorCode = null;
    this.step = "routing";
    this.identifierChannel = "email";
    this.identifier = "";
    this.countryCode = "+1";
    this.identifierTouched = false;
    this.submitAttempted = false;
    this.otpCode = "";
    this.otpMaskedTarget = "";
    this.otpChannel = "email";
    this.otpPhoneGateway = "sms";
    this.otpTouched = false;
    this.otpSubmitAttempted = false;
    this.otpResendCooldown = 0;
    this.matchedNameHint = null;
    this.selfiePhase = "idle";
    this.showSelfieCapture = false;
    this.verifyingFace = false;
    this.languages = [];
    this.activeLang = "en";
    this._destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_7__.Subject();
    this._accessToken = "";
    this._styleOverride = null;
    this._userSelectedCountryCode = false;
    this._userSelectedLanguage = false;
    this._verifiedIdentifier = "";
    this._otpTimer = null;
    this._webOtpAbortController = null;
    this.dialCodes = this._dedupeDialCodes(this._countries.countryCodes);
    this._sortedDialCodes = this.dialCodes.map(d => d.code).sort((a, b) => b.length - a.length);
    this.languages = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.getAvailableSmartLinkLanguages)(this._transloco);
    this.activeLang = this._transloco.getActiveLang() || "en";
  }
  ngOnInit() {
    (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.ensureSmartLinkFontsLoaded)();
    this._transloco.langChanges$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this._destroy$)).subscribe(lang => {
      this.activeLang = lang;
      this._cdr.markForCheck();
    });
    (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.combineLatest)([this._route.paramMap, this._route.queryParamMap]).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this._destroy$)).subscribe(([params, query]) => {
      const slugOrToken = (params.get("slugOrToken") || "").trim();
      this._accessToken = (query.get("t") || "").trim();
      this._styleOverride = query.get("style");
      if (!slugOrToken) {
        this._setError("smart_link_not_found");
        return;
      }
      void this._resolveLink(slugOrToken, {
        t: this._accessToken || null,
        mode: query.get("mode")
      });
    });
  }
  ngOnDestroy() {
    this._abortWebOtp();
    this._stopOtpTimer();
    this._destroy$.next();
    this._destroy$.complete();
  }
  get allowedIdentifiers() {
    const raw = this.config?.allowedIdentifiers;
    return raw && raw.length ? raw : ["email", "phone"];
  }
  get canSwitchIdentifier() {
    return this.allowedIdentifiers.includes("email") && this.allowedIdentifiers.includes("phone");
  }
  get hasBanner() {
    return this.bannerImage.length > 0;
  }
  get identifierInputId() {
    return this.identifierChannel === "phone" ? "sl-phone-input" : "sl-email-input";
  }
  get clientValidationError() {
    const clean = this.identifier.trim();
    if (!clean) return "identifier_required";
    if (this.identifierChannel === "email") {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean) ? null : "invalid_email_format";
    }
    const normalized = this._extractDialCode(clean, false);
    const digits = (normalized ? normalized.national : clean).replace(/\D/g, "");
    return digits.length >= 6 && digits.length <= 15 ? null : "invalid_phone_format";
  }
  get activeInlineErrorCode() {
    if (this.step !== "identifier") return this.errorCode;
    if (this.errorCode) return this.errorCode;
    if (this.identifierTouched || this.submitAttempted) {
      return this.clientValidationError;
    }
    return null;
  }
  get showIdentifierError() {
    return this.step === "identifier" && Boolean(this.activeInlineErrorCode);
  }
  get inlineErrorKey() {
    return (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.mapSmartLinkInlineErrorKey)(this.activeInlineErrorCode);
  }
  get otpValidationError() {
    const clean = this.otpCode.trim();
    return /^\d{6}$/.test(clean) ? null : "invalid_otp_code";
  }
  get activeOtpErrorCode() {
    if (this.step !== "otp") return this.errorCode;
    if (this.errorCode) return this.errorCode;
    if (this.otpTouched || this.otpSubmitAttempted) {
      return this.otpValidationError;
    }
    return null;
  }
  get showOtpError() {
    return this.step === "otp" && Boolean(this.activeOtpErrorCode);
  }
  get otpErrorKey() {
    return (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.mapSmartLinkInlineErrorKey)(this.activeOtpErrorCode || "invalid_otp_code");
  }
  get otpDescribedBy() {
    return this.showOtpError ? "sl-otp-hint sl-otp-error" : "sl-otp-hint";
  }
  get faceErrorKey() {
    return (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.mapSmartLinkInlineErrorKey)(this.errorCode || "face_verify_failed");
  }
  get errorTitleKey() {
    return (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.mapSmartLinkTerminalErrorKeys)(this.errorCode).titleKey;
  }
  get errorBodyKey() {
    return (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.mapSmartLinkTerminalErrorKeys)(this.errorCode).bodyKey;
  }
  get canChangeIdentifierFromFace() {
    return !this.config?.hasPrefilledIdentifier;
  }
  onLogoLoad(event) {
    const img = event.target;
    if (!img) return;
    this.logoMetrics = (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_2__.resolveLogoMetrics)(img.naturalWidth, img.naturalHeight);
    this._cdr.markForCheck();
  }
  onLanguageChange(langId) {
    const normalized = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.normalizeSupportedSmartLinkLang)(langId, this._transloco);
    if (!normalized) return;
    this._userSelectedLanguage = true;
    this.activeLang = normalized;
    this._transloco.setActiveLang(normalized);
    this._cdr.markForCheck();
  }
  setIdentifierChannel(channel) {
    if (this.identifierChannel === channel) return;
    this.identifierChannel = channel;
    this.identifier = "";
    this.errorCode = null;
    this.identifierTouched = false;
    this.submitAttempted = false;
    this._cdr.markForCheck();
  }
  onCountryCodeChange(code) {
    if (!code) return;
    this.countryCode = code;
    this._userSelectedCountryCode = true;
    this.errorCode = null;
    this._cdr.markForCheck();
  }
  onIdentifierChange(value, inputEl) {
    this.errorCode = null;
    if (this.identifierChannel === "phone") {
      const trimmed = String(value || "").trimStart();
      if (trimmed.startsWith("+")) {
        const extracted = this._extractDialCode(trimmed, true);
        if (extracted) {
          this.countryCode = extracted.code;
          this._userSelectedCountryCode = true;
          this.identifier = extracted.national;
          if (inputEl && inputEl.value !== extracted.national) {
            inputEl.value = extracted.national;
          }
          this._cdr.markForCheck();
          return;
        }
      }
    }
    this.identifier = value;
    this._cdr.markForCheck();
  }
  onIdentifierBlur() {
    this.identifierTouched = true;
    this._cdr.markForCheck();
  }
  onIdentifierFormSubmit() {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this.config || _this.submitting) return;
      _this.submitAttempted = true;
      if (_this.identifierChannel === "phone" && _this.identifier.trim().startsWith("+")) {
        const extracted = _this._extractDialCode(_this.identifier.trim(), false);
        if (extracted) {
          _this.countryCode = extracted.code;
          _this._userSelectedCountryCode = true;
          _this.identifier = extracted.national;
        }
      }
      const validationErr = _this.clientValidationError;
      if (validationErr) {
        _this.errorCode = validationErr;
        _this._cdr.markForCheck();
        return;
      }
      const cleanId = _this.identifier.trim();
      const needsOtp = Boolean(_this.config.requiresOtp || _this._verifiedIdentifier && cleanId !== _this._verifiedIdentifier);
      if (needsOtp) {
        yield _this.sendOtpCode(_this.identifierChannel === "phone" ? "sms" : undefined);
        return;
      }
      yield _this.proceedLookup();
    })();
  }
  sendOtpCode(preferredPhoneGateway) {
    var _this2 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.config || _this2.submitting) return;
      _this2._abortWebOtp();
      const cleanId = _this2.identifier.trim();
      const activeCountryCode = _this2.identifierChannel === "phone" ? _this2.countryCode : "";
      const phoneGateway = _this2.identifierChannel === "phone" ? preferredPhoneGateway || _this2.otpPhoneGateway || "sms" : undefined;
      _this2.submitting = true;
      _this2.errorCode = null;
      _this2._cdr.markForCheck();
      try {
        const res = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.firstValueFrom)(_this2._smartLink.sendOtp({
          slugOrCode: _this2.config.shortCode,
          identifier: cleanId,
          channel: _this2.identifierChannel,
          ...(activeCountryCode ? {
            countryCode: activeCountryCode
          } : {}),
          ...(phoneGateway ? {
            phoneGateway
          } : {}),
          language: _this2.activeLang,
          t: _this2._accessToken || undefined
        }));
        if (res.accessToken) {
          _this2._accessToken = res.accessToken;
        }
        _this2.config = {
          ..._this2.config,
          shortCode: res.shortCode,
          ...(res.parentShortCode ? {
            parentShortCode: res.parentShortCode
          } : {})
        };
        _this2._smartLink.saveActiveSession({
          shortCode: res.shortCode,
          ...(_this2._accessToken ? {
            accessToken: _this2._accessToken
          } : {}),
          completionMode: _this2.config.completionMode,
          verifyStyle: _this2.styleId,
          projectName: _this2.config.project?.name,
          createdAtMs: Date.now()
        });
        _this2.otpMaskedTarget = res.maskedTarget;
        _this2.otpChannel = res.channel;
        if (res.phoneGateway) _this2.otpPhoneGateway = res.phoneGateway;
        _this2.otpCode = "";
        _this2.otpTouched = false;
        _this2.otpSubmitAttempted = false;
        _this2.errorCode = null;
        _this2.submitting = false;
        _this2.step = "otp";
        _this2._startOtpTimer(30);
        if (_this2.otpChannel === "phone") {
          _this2._startWebOtpListener();
        }
        _this2._cdr.markForCheck();
      } catch (err) {
        _this2.submitting = false;
        const code = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.extractApiErrorCode)(err, "smart_link_lookup_failed");
        if (code === "smart_link_session_expired" || code === "smart_link_session_revoked" || code === "smart_link_session_exhausted" || code === "smart_link_paused" || code === "invalid_smart_link_token" || code === "signed_session_required") {
          _this2._setError(code);
          return;
        }
        _this2.errorCode = code;
        if (_this2.step !== "otp") {
          _this2.step = "identifier";
        }
        _this2._cdr.markForCheck();
      }
    })();
  }
  onOtpChange(value) {
    this.errorCode = null;
    this.otpCode = String(value || "").replace(/\D/g, "").slice(0, 6);
    this._cdr.markForCheck();
  }
  onOtpBlur() {
    this.otpTouched = true;
    this._cdr.markForCheck();
  }
  submitOtp() {
    var _this3 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.config || _this3.submitting) return;
      _this3._abortWebOtp();
      _this3.otpSubmitAttempted = true;
      const validationErr = _this3.otpValidationError;
      if (validationErr) {
        _this3.errorCode = validationErr;
        _this3._cdr.markForCheck();
        return;
      }
      _this3.submitting = true;
      _this3.errorCode = null;
      _this3._cdr.markForCheck();
      try {
        const verifyRes = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.firstValueFrom)(_this3._smartLink.verifyOtp({
          shortCode: _this3.config.shortCode,
          code: _this3.otpCode.trim(),
          t: _this3._accessToken || undefined
        }));
        _this3._stopOtpTimer();
        _this3._verifiedIdentifier = _this3.identifier.trim();
        _this3.config = {
          ..._this3.config,
          shortCode: verifyRes.shortCode || _this3.config.shortCode,
          requiresOtp: false
        };
        if (verifyRes.verifiedContactToken) {
          _this3._smartLink.saveVerifiedContactToken(_this3.config.shortCode, verifyRes.verifiedContactToken);
        }
        _this3.submitting = false;
        yield _this3.proceedLookup();
      } catch (err) {
        _this3.submitting = false;
        const code = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.extractApiErrorCode)(err, "invalid_otp_code");
        if (code === "smart_link_session_expired" || code === "smart_link_session_revoked" || code === "smart_link_session_exhausted" || code === "smart_link_paused" || code === "invalid_smart_link_token") {
          _this3._setError(code);
          return;
        }
        _this3.errorCode = code;
        _this3._cdr.markForCheck();
      }
    })();
  }
  resendOtp(preferredPhoneGateway) {
    var _this4 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this4.otpResendCooldown > 0 || _this4.submitting) return;
      yield _this4.sendOtpCode(preferredPhoneGateway);
    })();
  }
  backToIdentifierFromOtp() {
    this._abortWebOtp();
    this._stopOtpTimer();
    this.otpCode = "";
    this.otpTouched = false;
    this.otpSubmitAttempted = false;
    this.errorCode = null;
    this.step = "identifier";
    this._cdr.markForCheck();
  }
  proceedLookup() {
    var _this5 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this5.config || _this5.submitting) return;
      _this5.submitAttempted = true;
      if (_this5.identifierChannel === "phone" && _this5.identifier.trim().startsWith("+")) {
        const extracted = _this5._extractDialCode(_this5.identifier.trim(), false);
        if (extracted) {
          _this5.countryCode = extracted.code;
          _this5._userSelectedCountryCode = true;
          _this5.identifier = extracted.national;
        }
      }
      const validationErr = _this5.clientValidationError;
      if (validationErr) {
        _this5.errorCode = validationErr;
        _this5._cdr.markForCheck();
        return;
      }
      const cleanId = _this5.identifier.trim();
      const activeCountryCode = _this5.identifierChannel === "phone" ? _this5.countryCode : "";
      _this5.submitting = true;
      _this5.errorCode = null;
      _this5.step = "routing";
      _this5._cdr.markForCheck();
      try {
        const res = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.firstValueFrom)(_this5._smartLink.lookupTarget(_this5.config.shortCode, cleanId, activeCountryCode, undefined, _this5._accessToken));
        const resolvedCode = res.shortCode || _this5.config.shortCode;
        if (res.accessToken) {
          _this5._accessToken = res.accessToken;
          _this5._smartLink.saveAccessToken(resolvedCode, res.accessToken);
        }
        const vcToken = res.verifiedContactToken || _this5._smartLink.getVerifiedContactToken(resolvedCode);
        if (vcToken) {
          _this5._smartLink.saveVerifiedContactToken(resolvedCode, vcToken);
        }
        _this5.config = {
          ..._this5.config,
          shortCode: resolvedCode,
          ...(res.parentShortCode ? {
            parentShortCode: res.parentShortCode
          } : {})
        };
        _this5._smartLink.saveActiveSession({
          shortCode: resolvedCode,
          ...(_this5._accessToken ? {
            accessToken: _this5._accessToken
          } : {}),
          ...(vcToken ? {
            verifiedContactToken: vcToken
          } : {}),
          completionMode: _this5.config.completionMode,
          verifyStyle: _this5.styleId,
          projectName: _this5.config.project?.name,
          createdAtMs: Date.now()
        });
        if (res.allowHumanIdRecovery !== undefined || res.recoveryBlockedReason) {
          _this5._smartLink.saveHumanIdRecoveryContext({
            shortCode: resolvedCode,
            allowHumanIdRecovery: Boolean(res.allowHumanIdRecovery),
            ...(res.recoveryEnrollProjectId ? {
              recoveryEnrollProjectId: res.recoveryEnrollProjectId
            } : {}),
            ...(res.recoveryReverifyToken ? {
              recoveryReverifyToken: res.recoveryReverifyToken
            } : {}),
            ...(res.recoveryBlockedReason ? {
              recoveryBlockedReason: res.recoveryBlockedReason
            } : {})
          });
        }
        if (res.requiresOtp) {
          _this5.submitting = false;
          _this5.config = {
            ..._this5.config,
            requiresOtp: true
          };
          yield _this5.sendOtpCode(_this5.identifierChannel === "phone" ? "sms" : undefined);
          return;
        }
        if (res.inlineFaceVerify) {
          _this5.matchedNameHint = null;
          _this5.selfiePhase = "idle";
          _this5.verifyingFace = false;
          _this5.showSelfieCapture = true;
          _this5.submitting = false;
          _this5.step = "faceVerify";
          _this5._cdr.markForCheck();
          return;
        }
        if (!res.targetRoute) {
          _this5.submitting = false;
          _this5.errorCode = "smart_link_lookup_failed";
          _this5.step = "identifier";
          _this5._cdr.markForCheck();
          return;
        }
        const queryParams = {
          smartLink: resolvedCode
        };
        const prefill = _this5.config.prefill || {};
        if (res.targetRoute.startsWith("/sign-in/")) {
          if (res.directSelfie) {
            queryParams["identifier"] = cleanId;
            queryParams["direct"] = "selfie";
            if (activeCountryCode) queryParams["countryCode"] = activeCountryCode;
          }
        } else if (res.directSelfie) {
          queryParams["identifier"] = cleanId;
          queryParams["direct"] = "selfie";
          if (activeCountryCode) queryParams["countryCode"] = activeCountryCode;
        } else {
          if (res.reverifyToken) {
            queryParams["token"] = res.reverifyToken;
            queryParams["reverify"] = "1";
          }
          if (prefill.email) queryParams["email"] = prefill.email;
          if (prefill.phone) queryParams["phone"] = prefill.phone;
          if (prefill.countryCode) queryParams["countryCode"] = prefill.countryCode;
          if (prefill.fullName) queryParams["fullName"] = prefill.fullName;
          if (!queryParams["email"] && (_this5.identifierChannel === "email" || cleanId.includes("@"))) {
            queryParams["email"] = cleanId;
          } else if (!queryParams["phone"] && _this5.identifierChannel === "phone") {
            queryParams["phone"] = cleanId;
            if (activeCountryCode) queryParams["countryCode"] = activeCountryCode;
          }
          if (res.requireDocument || _this5.config.requireDocument) {
            queryParams["requireDocument"] = "1";
          }
        }
        if (_this5._styleOverride) {
          queryParams["style"] = _this5._styleOverride;
        }
        yield _this5._router.navigate([res.targetRoute], {
          queryParams,
          replaceUrl: true
        });
      } catch (err) {
        _this5.submitting = false;
        const code = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.extractApiErrorCode)(err, "smart_link_lookup_failed");
        if (code === "smart_link_session_expired" || code === "smart_link_session_revoked" || code === "smart_link_session_exhausted" || code === "smart_link_paused" || code === "invalid_smart_link_token" || code === "signed_session_required" || code === "invalid_mode") {
          _this5._setError(code);
        } else {
          _this5.errorCode = code;
          _this5.step = "identifier";
          _this5._cdr.markForCheck();
        }
      }
    })();
  }
  onSelfieCaptured(scan) {
    var _this6 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.config || _this6.verifyingFace) return;
      const faceBase64 = (scan.face || scan.base64Image || "").trim();
      if (!faceBase64) {
        _this6.errorCode = "no_face_detected";
        _this6.showSelfieCapture = false;
        _this6.step = "faceError";
        _this6._cdr.markForCheck();
        return;
      }
      _this6.verifyingFace = true;
      _this6.errorCode = null;
      _this6.selfiePhase = "liveness";
      _this6._cdr.markForCheck();
      try {
        const result = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.firstValueFrom)(_this6._smartLink.verifyFace(_this6.config.shortCode, faceBase64, _this6._accessToken));
        _this6.selfiePhase = "finishing";
        _this6._cdr.markForCheck();
        yield _this6._smartLink.completeHandoffFromResult(_this6.config.shortCode, result, _this6.config.completionMode);
      } catch (err) {
        _this6.verifyingFace = false;
        _this6.selfiePhase = "idle";
        _this6.showSelfieCapture = false;
        const code = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.extractApiErrorCode)(err, "face_verify_failed");
        if (code === "smart_link_session_expired" || code === "smart_link_session_revoked" || code === "smart_link_session_exhausted" || code === "smart_link_paused" || code === "invalid_smart_link_token" || code === "face_check_attempt_limit" || code === "document_required") {
          _this6._setError(code);
          return;
        }
        _this6.errorCode = code;
        _this6.step = "faceError";
        _this6._cdr.markForCheck();
      }
    })();
  }
  onSelfiePermissionDenied() {
    this.verifyingFace = false;
    this.selfiePhase = "idle";
    this.showSelfieCapture = false;
    this.errorCode = "camera_permission_denied";
    this.step = "faceError";
    this._cdr.markForCheck();
  }
  retryFaceVerify() {
    this.errorCode = null;
    this.verifyingFace = false;
    this.selfiePhase = "idle";
    this.step = "faceVerify";
    this.showSelfieCapture = false;
    this._cdr.detectChanges();
    this.showSelfieCapture = true;
    this._cdr.markForCheck();
  }
  backToIdentifier() {
    this.showSelfieCapture = false;
    this.verifyingFace = false;
    this.selfiePhase = "idle";
    this.errorCode = null;
    this.step = "identifier";
    this._cdr.markForCheck();
  }
  _resolveLink(slugOrToken, query) {
    var _this7 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this7.loading = true;
      _this7.errorCode = null;
      _this7._cdr.markForCheck();
      try {
        const cfg = yield (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.firstValueFrom)(_this7._smartLink.resolvePublic(slugOrToken, query));
        _this7.config = cfg;
        if (_this7._accessToken) {
          _this7._smartLink.saveAccessToken(cfg.shortCode, _this7._accessToken);
        }
        _this7._applyTheme(cfg);
        _this7._applyDefaultLanguage(cfg.project?.defaultLanguage);
        if (cfg.alreadyCompleted) {
          if (cfg.receipt) {
            _this7._smartLink.cacheReceipt(cfg.shortCode, cfg.receipt);
          }
          yield _this7._router.navigate(["/l", cfg.shortCode, "receipt"], {
            replaceUrl: true
          });
          return;
        }
        const allowed = _this7.allowedIdentifiers;
        _this7.identifierChannel = allowed.includes("email") ? "email" : "phone";
        const prefill = cfg.prefill || {};
        if (prefill.countryCode && !_this7._userSelectedCountryCode) {
          const rawCode = prefill.countryCode.trim();
          _this7.countryCode = rawCode.startsWith("+") ? rawCode : `+${rawCode.replace(/^\+/, "")}`;
        }
        if (prefill.email) {
          _this7.identifierChannel = "email";
          _this7.identifier = prefill.email;
        } else if (prefill.phone) {
          _this7.identifierChannel = "phone";
          const trimmedPhone = prefill.phone.trim();
          if (trimmedPhone.startsWith("+")) {
            const extracted = _this7._extractDialCode(trimmedPhone, false);
            if (extracted) {
              if (!prefill.countryCode && !_this7._userSelectedCountryCode) {
                _this7.countryCode = extracted.code;
              }
              _this7.identifier = extracted.national;
            } else {
              _this7.identifier = trimmedPhone;
            }
          } else {
            _this7.identifier = trimmedPhone;
          }
        }
        _this7.loading = false;
        if (_this7.identifier.trim() && !cfg.requiresOtp) {
          yield _this7.proceedLookup();
          return;
        }
        _this7.step = "identifier";
        _this7._cdr.markForCheck();
      } catch (err) {
        console.error("[SmartLinkResolver] resolve failed", err);
        const code = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.extractApiErrorCode)(err, "smart_link_not_found");
        _this7._setError(code);
      }
    })();
  }
  _setError(code) {
    this._abortWebOtp();
    this._stopOtpTimer();
    this.loading = false;
    this.submitting = false;
    this.verifyingFace = false;
    this.showSelfieCapture = false;
    this.errorCode = code;
    this.step = "error";
    this._cdr.markForCheck();
  }
  _startOtpTimer(seconds) {
    this._stopOtpTimer();
    this.otpResendCooldown = Math.max(0, Math.floor(seconds));
    if (this.otpResendCooldown <= 0) return;
    this._otpTimer = setInterval(() => {
      if (this.otpResendCooldown <= 1) {
        this._stopOtpTimer();
      } else {
        this.otpResendCooldown -= 1;
        this._cdr.markForCheck();
      }
    }, 1000);
  }
  _stopOtpTimer() {
    if (this._otpTimer) {
      clearInterval(this._otpTimer);
      this._otpTimer = null;
    }
    this.otpResendCooldown = 0;
    this._cdr.markForCheck();
  }
  _startWebOtpListener() {
    if (typeof window === "undefined" || !("OTPCredential" in window) || !navigator.credentials?.get) {
      return;
    }
    this._abortWebOtp();
    const controller = new AbortController();
    this._webOtpAbortController = controller;
    void navigator.credentials.get({
      otp: {
        transport: ["sms"]
      },
      signal: controller.signal
    }).then(cred => {
      const code = String(cred?.code || "").replace(/\D/g, "").slice(0, 6);
      if (code.length === 6 && this.step === "otp") {
        this.otpCode = code;
        this._cdr.markForCheck();
        void this.submitOtp();
      }
    }).catch(() => {
      // Ignore abort or unsupported timeout silently
    });
  }
  _abortWebOtp() {
    if (this._webOtpAbortController) {
      this._webOtpAbortController.abort();
      this._webOtpAbortController = null;
    }
  }
  _applyTheme(cfg) {
    const theme = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.resolveSmartLinkTheme)(this._styleOverride, cfg.verifyStyle || "a", cfg.project?.branding);
    this.styleId = theme.styleId;
    this.styleVars = theme.styleVars;
    this.isDarkSurface = theme.isDarkSurface;
    this.bannerImage = theme.bannerImage;
    this.bannerBgColor = theme.bannerBgColor;
  }
  _applyDefaultLanguage(lang) {
    if (this._userSelectedLanguage || !lang) return;
    const normalized = (0,_smart_link_ui_helper__WEBPACK_IMPORTED_MODULE_3__.normalizeSupportedSmartLinkLang)(lang, this._transloco);
    if (normalized && normalized !== this.activeLang) {
      this.activeLang = normalized;
      this._transloco.setActiveLang(normalized);
    }
  }
  _dedupeDialCodes(list) {
    const seen = new Set();
    const out = [];
    for (const item of list) {
      if (!seen.has(item.code)) {
        seen.add(item.code);
        out.push(item);
      }
    }
    return out;
  }
  _extractDialCode(raw, requireTrailingBody) {
    const trimmed = raw.trim();
    if (!trimmed.startsWith("+")) return null;
    const afterPlus = trimmed.slice(1);
    const match = afterPlus.match(/^(\d+)(.*)$/);
    if (!match) return null;
    const leadingDigits = match[1];
    const restRaw = match[2] || "";
    for (const dial of this._sortedDialCodes) {
      const dialDigits = dial.slice(1);
      if (!leadingDigits.startsWith(dialDigits)) continue;
      const remainingDigits = leadingDigits.slice(dialDigits.length);
      if (requireTrailingBody && remainingDigits.length === 0 && !/^[\s\-\(\)]/.test(restRaw)) {
        continue;
      }
      const national = `${remainingDigits}${restRaw}`.replace(/^[\s\-]+/, "").trim();
      return {
        code: dial,
        national
      };
    }
    return null;
  }
  static #_ = this.ɵfac = function SmartLinkResolverComponent_Factory(t) {
    return new (t || SmartLinkResolverComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_11__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_11__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_6__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_4__.SmartLinkRuntimeService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](app_core_services_country_service__WEBPACK_IMPORTED_MODULE_5__.CountryService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_12__.TranslocoService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
    type: SmartLinkResolverComponent,
    selectors: [["smart-link-resolver"]],
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "sl-page", 3, "ngClass", "ngStyle"], [1, "sl-shell-layout"], [1, "sl-shell-main"], [1, "sl-card"], ["class", "sl-header", 4, "ngIf"], ["class", "sl-body sl-body--center", 4, "ngIf"], ["class", "sl-body", "novalidate", "", 3, "ngSubmit", 4, "ngIf"], ["class", "sl-body", 4, "ngIf"], [1, "sl-footer"], ["class", "sl-legal-links", 4, "ngIf"], ["class", "sl-shell-banner", "aria-hidden", "true", 3, "background-color", 4, "ngIf"], [1, "sl-header"], ["class", "sl-brand", 3, "--logo-h", "--logo-max-w", 4, "ngIf"], ["class", "sl-lang-wrap", 4, "ngIf"], [1, "sl-brand"], [3, "src", "alt", "load", 4, "ngIf"], [1, "sl-brand-name"], [3, "src", "alt", "load"], [1, "sl-lang-wrap"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "sl-lang-icon"], ["cx", "12", "cy", "12", "r", "8.5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["for", "sl-lang-select", 1, "sr-only"], ["id", "sl-lang-select", 1, "sl-lang-select", 3, "ngModel", "ngModelChange"], [3, "value", 4, "ngFor", "ngForOf"], ["viewBox", "0 0 20 20", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "aria-hidden", "true", 1, "sl-lang-caret"], ["d", "m6 8 4 4 4-4", "stroke-linecap", "round", "stroke-linejoin", "round"], [3, "value"], [1, "sl-body", "sl-body--center"], ["role", "status", 1, "sl-spinner"], [1, "sl-title"], [1, "sl-subtitle"], ["aria-hidden", "true", 1, "sl-badge", "sl-badge--error"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["cx", "12", "cy", "12", "r", "9"], ["x1", "12", "y1", "8", "x2", "12", "y2", "12.5"], ["cx", "12", "cy", "16", "r", "0.8", "fill", "currentColor", "stroke", "none"], ["novalidate", "", 1, "sl-body", 3, "ngSubmit"], [1, "sl-copy"], ["class", "sl-segment", "role", "group", 4, "ngIf"], [1, "sl-field"], [1, "sl-label"], ["id", "sl-email-input", "type", "email", "inputmode", "email", "class", "sl-input", "name", "identifier", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "enterkeyhint", "go", "required", "", 3, "user-invalid-fallback", "ngModel", "placeholder", "ngModelChange", "blur", 4, "ngIf"], ["class", "sl-phone-row", 4, "ngIf"], ["id", "sl-identifier-error", "aria-live", "polite", 1, "sl-inline-error"], [4, "ngIf"], ["type", "submit", 1, "sl-cta", 3, "disabled"], ["class", "sl-btn-spinner", "aria-hidden", "true", 4, "ngIf"], ["role", "group", 1, "sl-segment"], ["type", "button", 1, "sl-segment-btn", 3, "click"], ["id", "sl-email-input", "type", "email", "inputmode", "email", "name", "identifier", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "enterkeyhint", "go", "required", "", 1, "sl-input", 3, "ngModel", "placeholder", "ngModelChange", "blur"], [1, "sl-phone-row"], ["for", "sl-country-code", 1, "sr-only"], ["id", "sl-country-code", "name", "countryCode", "autocomplete", "tel-country-code", 1, "sl-input", "sl-dial-select", 3, "ngModel", "ngModelChange"], ["id", "sl-phone-input", "type", "tel", "inputmode", "tel", "name", "identifier", "autocomplete", "tel", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "enterkeyhint", "go", "required", "", 1, "sl-input", "sl-phone-input", 3, "ngModel", "placeholder", "ngModelChange", "blur"], ["phoneInput", ""], ["viewBox", "0 0 20 20", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "aria-hidden", "true"], ["cx", "10", "cy", "10", "r", "8"], ["x1", "10", "y1", "6.2", "x2", "10", "y2", "10.8", "stroke-linecap", "round"], ["cx", "10", "cy", "13.6", "r", "0.8", "fill", "currentColor", "stroke", "none"], ["aria-hidden", "true", 1, "sl-btn-spinner"], [1, "sl-kicker"], ["for", "sl-otp-input", 1, "sl-label"], ["id", "sl-otp-hint", 1, "sl-hint"], ["id", "sl-otp-input", "type", "text", "inputmode", "numeric", "autocomplete", "one-time-code", "pattern", "\\d{6}", "maxlength", "6", "name", "otpCode", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "enterkeyhint", "done", "required", "", 1, "sl-input", "sl-otp-input", 3, "ngModel", "placeholder", "ngModelChange", "blur"], ["id", "sl-otp-error", "aria-live", "polite", 1, "sl-inline-error"], [1, "sl-otp-actions"], ["type", "button", 1, "sl-secondary-btn", 3, "disabled", "click"], ["type", "button", "class", "sl-secondary-btn", 3, "disabled", "click", 4, "ngIf"], [1, "sl-body"], [1, "sl-selfie-host"], [3, "phase", "canSkip", "isHumanAuthn", "captured", "permissionDenied", 4, "ngIf"], ["type", "button", "class", "sl-secondary-btn", 3, "click", 4, "ngIf"], [3, "phase", "canSkip", "isHumanAuthn", "captured", "permissionDenied"], ["type", "button", 1, "sl-secondary-btn", 3, "click"], [1, "sl-error-actions"], ["type", "button", 1, "sl-cta", 3, "click"], [1, "sl-legal-links"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href", 4, "ngIf"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["aria-hidden", "true", 1, "sl-shell-banner"], ["alt", "", "width", "800", "height", "1000", 1, "sl-banner-img", 3, "src"]],
    template: function SmartLinkResolverComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](0, SmartLinkResolverComponent_ng_container_0_Template, 17, 19, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_13__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgStyle, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_14__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_14__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_14__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.PatternValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_14__.NgForm, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_12__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_12__.TranslocoDirective, _verify_verify_selfie_component__WEBPACK_IMPORTED_MODULE_1__.VerifySelfieComponent],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n}\n\n.sr-only[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n\n.sl-page[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  background: var(--style-page, #e8ebe6);\n  color: var(--style-body, #454745);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  box-sizing: border-box;\n}\n\n.sl-shell-layout[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  display: grid;\n  grid-template-columns: minmax(0, 1fr);\n}\n\n.sl-page.has-banner[_ngcontent-%COMP%]   .sl-shell-layout[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n}\n\n.sl-shell-main[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 24px 16px;\n  box-sizing: border-box;\n}\n\n.sl-shell-banner[_ngcontent-%COMP%] {\n  position: sticky;\n  top: 0;\n  height: 100dvh;\n  min-height: 100dvh;\n  width: 100%;\n  overflow: hidden;\n  border-left: 1px solid rgba(127, 127, 127, 0.14);\n}\n\n.sl-banner-img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  aspect-ratio: 4/5;\n  object-fit: cover;\n}\n\n.sl-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 460px;\n  margin: auto 0;\n  background: var(--style-card, #ffffff);\n  border: var(--style-card-border, 0);\n  box-shadow: var(--style-card-shadow, 0 20px 50px rgba(15, 23, 42, 0.08));\n  border-radius: var(--style-radius-card, 24px);\n  padding: 28px;\n  box-sizing: border-box;\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n\n.sl-header[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-height: 44px;\n}\n\n.sl-brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n  flex: 1;\n}\n.sl-brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  height: var(--logo-h, 36px);\n  max-width: var(--logo-max-w, 168px);\n  width: auto;\n  object-fit: contain;\n  flex-shrink: 0;\n}\n\n.sl-brand-name[_ngcontent-%COMP%] {\n  font-weight: 700;\n  font-size: 16px;\n  color: var(--style-ink, #0e0f0c);\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.sl-lang-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  height: 36px;\n  padding: 0 12px;\n  margin-left: auto;\n  border-radius: 9999px;\n  border: 1px solid color-mix(in srgb, var(--style-line, #94a3b8) 40%, transparent);\n  background: color-mix(in srgb, var(--style-input-bg, #ffffff) 75%, transparent);\n  color: var(--style-ink, #0e0f0c);\n  flex-shrink: 0;\n  box-sizing: border-box;\n}\n\n.sl-lang-icon[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  display: block;\n  opacity: 0.85;\n  pointer-events: none;\n}\n\n.sl-lang-select[_ngcontent-%COMP%] {\n  appearance: none !important;\n  border: 0;\n  margin: 0;\n  padding: 0 18px 0 0;\n  background: transparent;\n  color: inherit;\n  font: inherit;\n  font-size: 13px;\n  font-weight: 600;\n  line-height: 1.2;\n  height: 34px;\n  cursor: pointer;\n}\n.sl-lang-select[_ngcontent-%COMP%]::picker-icon {\n  display: none !important;\n}\n.sl-lang-select[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n.sl-lang-select[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--style-cta, #2563eb);\n  outline-offset: 2px;\n  border-radius: 6px;\n}\n\n.sl-lang-caret[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 10px;\n  top: 50%;\n  transform: translateY(-50%);\n  width: 14px;\n  height: 14px;\n  pointer-events: none;\n  opacity: 0.8;\n}\n\n.sl-body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n.sl-body--center[_ngcontent-%COMP%] {\n  align-items: center;\n  text-align: center;\n}\n\n.sl-copy[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  text-align: var(--style-headline-align, left);\n}\n\n.sl-kicker[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-self: flex-start;\n  padding: 4px 10px;\n  border-radius: 9999px;\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  background: color-mix(in srgb, var(--style-cta, #2563eb) 18%, transparent);\n  color: var(--style-ink, #0e0f0c);\n}\n\n.sl-title[_ngcontent-%COMP%] {\n  margin: 0;\n  font-family: var(--style-display, \"Inter\", sans-serif);\n  font-size: clamp(24px, 3vw, 30px);\n  font-weight: var(--style-display-weight, 800);\n  line-height: var(--style-display-line, 1.08);\n  letter-spacing: var(--style-display-tracking, -0.02em);\n  text-transform: var(--style-display-transform, none);\n  color: var(--style-ink, #0e0f0c);\n}\n\n.sl-subtitle[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 15px;\n  line-height: 1.5;\n  color: var(--style-body, #454745);\n}\n\n.sl-spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 9999px;\n  border: 3px solid color-mix(in srgb, var(--style-cta, #2563eb) 22%, transparent);\n  border-top-color: var(--style-cta, #2563eb);\n  animation: _ngcontent-%COMP%_sl-spin 0.8s linear infinite;\n}\n\n@keyframes _ngcontent-%COMP%_sl-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.sl-badge[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border-radius: 9999px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n.sl-badge[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n}\n.sl-badge--error[_ngcontent-%COMP%] {\n  background: #fee2e2;\n  color: #b91c1c;\n}\n\n.sl-page.is-dark-surface[_ngcontent-%COMP%]   .sl-badge--error[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.18);\n  color: #fca5a5;\n}\n\n.sl-segment[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 6px;\n  padding: 4px;\n  border-radius: var(--style-radius-input, 10px);\n  background: var(--style-segment, #e8ebe6);\n}\n\n.sl-segment-btn[_ngcontent-%COMP%] {\n  min-height: 48px;\n  border: 0;\n  border-radius: calc(var(--style-radius-input, 10px) - 2px);\n  background: transparent;\n  color: var(--style-body, #454745);\n  padding: 10px 12px;\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n.sl-segment-btn.is-active[_ngcontent-%COMP%] {\n  background: var(--style-segment-on, #ffffff);\n  color: var(--style-segment-on-text, #0e0f0c);\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);\n}\n.sl-segment-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--style-cta, #2563eb);\n  outline-offset: 2px;\n}\n\n.sl-field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.sl-label[_ngcontent-%COMP%] {\n  font-family: var(--style-label-font, \"Inter\", sans-serif);\n  font-size: var(--style-label-size, 14px);\n  font-weight: 600;\n  letter-spacing: var(--style-label-tracking, 0);\n  text-transform: var(--style-label-transform, none);\n  color: var(--style-ink, #0e0f0c);\n}\n\n.sl-phone-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: stretch;\n  gap: 8px;\n}\n\n.sl-dial-select[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  width: 124px;\n  max-width: 42%;\n  text-overflow: ellipsis;\n}\n\n.sl-phone-input[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  min-width: 0;\n}\n\n.sl-input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 48px;\n  box-sizing: border-box;\n  padding: 12px 14px;\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: max(1rem, 1em);\n  border-radius: var(--style-radius-input, 12px);\n  border: 1.5px solid color-mix(in srgb, var(--style-line, #94a3b8) 65%, transparent);\n  background: var(--style-input-bg, #ffffff);\n  color: var(--style-ink, #0e0f0c);\n  outline: none;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n.sl-input[_ngcontent-%COMP%]:focus {\n  border-color: var(--style-focus, var(--style-cta, #2563eb));\n  box-shadow: 0 0 0 3px color-mix(in srgb, var(--style-cta, #2563eb) 18%, transparent);\n}\n.sl-input[_ngcontent-%COMP%]:is(:user-invalid, .user-invalid-fallback)[_ngcontent-%COMP%] {\n  border-color: #dc2626;\n}\n.sl-input[_ngcontent-%COMP%]:is(:user-invalid, .user-invalid-fallback)[_ngcontent-%COMP%]:focus {\n  border-color: #dc2626;\n  box-shadow: 0 0 0 3px rgba(220, 38, 38, 0.18);\n}\n\nselect.sl-input[_ngcontent-%COMP%] {\n  appearance: none !important;\n  cursor: pointer;\n  padding-right: 36px;\n  padding-inline-end: 36px;\n  background-color: var(--style-input-bg, #ffffff);\n  background-image: url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E\");\n  background-position: right 12px center;\n  background-repeat: no-repeat;\n  background-size: 15px 15px;\n}\nselect.sl-input[_ngcontent-%COMP%]::picker-icon {\n  display: none !important;\n}\nselect.sl-input[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\nselect.sl-input.sl-dial-select[_ngcontent-%COMP%] {\n  padding-right: 32px;\n  padding-inline-end: 32px;\n  background-position: right 10px center;\n}\n\n.sl-page.is-dark-surface[_ngcontent-%COMP%]   select.sl-input[_ngcontent-%COMP%] {\n  background-image: url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E\");\n}\n\n.sl-page.is-dark-surface[_ngcontent-%COMP%]   .sl-input[_ngcontent-%COMP%] {\n  border-color: var(--style-line, #2d5284);\n  background: var(--style-input-bg, #0b1b33);\n  color: var(--style-ink, #f8fafc);\n}\n.sl-page.is-dark-surface[_ngcontent-%COMP%]   .sl-input[_ngcontent-%COMP%]:is(:user-invalid, .user-invalid-fallback)[_ngcontent-%COMP%] {\n  border-color: #f87171;\n}\n\n.sl-inline-error[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 8px;\n  margin: 2px 0 0;\n  font-size: 13px;\n  line-height: 1.4;\n  color: #b91c1c;\n}\n.sl-inline-error[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n  margin-top: 1px;\n}\n\n.sl-page.is-dark-surface[_ngcontent-%COMP%]   .sl-inline-error[_ngcontent-%COMP%] {\n  color: #fca5a5;\n}\n\n.sl-cta[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 48px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: var(--style-cta-pad, 13px 24px);\n  border: var(--style-cta-border, 0);\n  border-radius: var(--style-radius-button, 9999px);\n  box-shadow: var(--style-cta-shadow, none);\n  background: var(--style-cta, #2563eb);\n  color: var(--style-cta-text, #ffffff);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: max(1rem, 1em);\n  font-weight: var(--style-cta-weight, 600);\n  cursor: pointer;\n}\n.sl-cta[_ngcontent-%COMP%]:disabled {\n  opacity: 0.72;\n  cursor: progress;\n}\n.sl-cta[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--style-ink, #0e0f0c);\n  outline-offset: 2px;\n}\n\n.sl-btn-spinner[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  border-radius: 9999px;\n  border: 2px solid currentColor;\n  border-right-color: transparent;\n  animation: _ngcontent-%COMP%_sl-spin 0.7s linear infinite;\n}\n\n.sl-secondary-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 48px;\n  padding: 12px 18px;\n  border-radius: var(--style-radius-button, 9999px);\n  border: 1.5px solid color-mix(in srgb, var(--style-line, #94a3b8) 55%, transparent);\n  background: transparent;\n  color: var(--style-ink, #0e0f0c);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n}\n.sl-secondary-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n.sl-secondary-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--style-cta, #2563eb);\n  outline-offset: 2px;\n}\n\n.sl-hint[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13px;\n  line-height: 1.45;\n  color: var(--style-body, #475569);\n}\n\n.sl-page.is-dark-surface[_ngcontent-%COMP%]   .sl-hint[_ngcontent-%COMP%] {\n  color: var(--style-body, #cbd5e1);\n}\n\n.sl-otp-input[_ngcontent-%COMP%] {\n  text-align: center;\n  letter-spacing: 0.28em;\n  font-size: 1.25rem;\n  font-weight: 700;\n  font-variant-numeric: tabular-nums;\n}\n\n.sl-otp-actions[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.sl-error-actions[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.sl-selfie-host[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 320px;\n}\n\n.sl-footer[_ngcontent-%COMP%] {\n  padding-top: 12px;\n  border-top: 1px solid color-mix(in srgb, var(--style-line, #cbd5e1) 30%, transparent);\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  font-size: 12px;\n  color: var(--style-label, #64748b);\n}\n\n.sl-legal-links[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n}\n.sl-legal-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: inherit;\n  text-decoration: underline;\n}\n\n.sl-page.style-e[_ngcontent-%COMP%]   .sl-kicker[_ngcontent-%COMP%] {\n  align-self: center;\n}\n\n.sl-page.style-f[_ngcontent-%COMP%]   .sl-secondary-btn[_ngcontent-%COMP%], .sl-page.style-f[_ngcontent-%COMP%]   .sl-lang-wrap[_ngcontent-%COMP%] {\n  border-color: #000000;\n}\n\n@media (max-width: 767px) {\n  .sl-page.has-banner[_ngcontent-%COMP%]   .sl-shell-layout[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .sl-shell-banner[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .sl-shell-main[_ngcontent-%COMP%] {\n    padding: 16px;\n    align-items: center;\n    justify-content: center;\n  }\n  .sl-card[_ngcontent-%COMP%] {\n    margin: auto 0;\n    padding: 22px 18px;\n    border-radius: var(--style-radius-card-mobile, 20px);\n  }\n  .sl-dial-select[_ngcontent-%COMP%] {\n    width: 112px;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .sl-spinner[_ngcontent-%COMP%], .sl-btn-spinner[_ngcontent-%COMP%] {\n    animation-duration: 2.4s;\n  }\n}"]
  });
}


/***/ }),

/***/ 88170:
/*!**************************************************************!*\
  !*** ./src/app/modules/auth/smart-link/smart-link.routes.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _smart_link_receipt_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./smart-link-receipt.component */ 48444);
/* harmony import */ var _smart_link_resolver_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./smart-link-resolver.component */ 71642);


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  path: ":slugOrToken/receipt",
  component: _smart_link_receipt_component__WEBPACK_IMPORTED_MODULE_0__.SmartLinkReceiptComponent
}, {
  path: ":slugOrToken",
  component: _smart_link_resolver_component__WEBPACK_IMPORTED_MODULE_1__.SmartLinkResolverComponent
}]);

/***/ })

}]);