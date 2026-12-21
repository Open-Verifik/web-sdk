"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_auth_verify-business_verify-business_routes_ts"],{

/***/ 37171:
/*!********************************************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/components/business-company-form.component.ts ***!
  \********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BusinessCompanyFormComponent: () => (/* binding */ BusinessCompanyFormComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var _verify_business_flow__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../verify-business-flow */ 94761);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../verify-business-session.service */ 22100);










const _c0 = ["companyFormEl"];
function BusinessCompanyFormComponent_ng_container_0_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "svg", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "path", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r2.session.error);
  }
}
function BusinessCompanyFormComponent_ng_container_0_option_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "option", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const j_r19 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", j_r19.code);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", j_r19.name, " (", j_r19.code, ") ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_option_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "option", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const et_r20 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", et_r20.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", et_r20.label, " ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_span_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.fieldRequired") || "This field is required.", " ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_span_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.errLegalName") || "Please enter the legal corporate name (min 2 characters).", " ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_span_44_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.errTaxId") || "Please enter a valid tax identification number.", " ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_label_45_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("title", t_r1("verifyBusiness.calcBadgeTooltip"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" Calc: ", ctx_r24.session.company.checkDigit, " ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_label_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "label", 65)(1, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 66)(4, "input", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_label_45_Template_input_ngModelChange_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r27);
      const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r26.session.company.checkDigit = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](5, BusinessCompanyFormComponent_ng_container_0_label_45_span_5_Template, 2, 2, "span", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.checkDigit") || "D\u00EDgito (DV)");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r10.session.company.checkDigit);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r10.session.company.checkDigit);
  }
}
function BusinessCompanyFormComponent_ng_container_0_span_54_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.errStreet") || "Please enter the registered street address.", " ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_span_60_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.errCity") || "City is required.", " ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_span_74_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.errEmail") || "Please enter a valid corporate email address.", " ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_span_79_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.errPhone") || "Please enter a valid business phone number.", " ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_label_85_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "label", 74)(1, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "input", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_label_85_Template_input_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r34);
      const ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r33.session.company.industry = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.industry") || "Sector Econ\u00F3mico");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r15.session.company.industry)("placeholder", t_r1("verifyBusiness.industryPlaceholder"));
  }
}
function BusinessCompanyFormComponent_ng_container_0_fieldset_86_option_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "option", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const vol_r37 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", vol_r37.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1(vol_r37.labelKey) || vol_r37.fallback, " ");
  }
}
function BusinessCompanyFormComponent_ng_container_0_fieldset_86_Template(rf, ctx) {
  if (rf & 1) {
    const _r40 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "fieldset", 30)(1, "legend", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 19)(4, "label", 76)(5, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "input", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_fieldset_86_Template_input_ngModelChange_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r40);
      const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r39.session.company.industry = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "label", 78)(9, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "div", 13)(12, "select", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_fieldset_86_Template_select_ngModelChange_12_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r40);
      const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r41.session.company.expectedMonthlyVolume = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "option", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](15, BusinessCompanyFormComponent_ng_container_0_fieldset_86_option_15_Template, 2, 2, "option", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "div", 32)(17, "label", 81)(18, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "textarea", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_fieldset_86_Template_textarea_ngModelChange_20_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r40);
      const ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r42.session.company.intendedUseCase = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "div", 32)(22, "label", 83)(23, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "input", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_fieldset_86_Template_input_ngModelChange_25_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r40);
      const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r43.session.company.privacyPolicyUrl = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreference"](13);
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.useCaseLegend") || "Intended Use Case & Compliance Profile");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.industry") || "Sector Econ\u00F3mico");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r16.session.company.industry)("placeholder", t_r1("verifyBusiness.industryPlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.expectedMonthlyVolume") || "Expected Monthly Volume");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r16.session.company.expectedMonthlyVolume);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.selectVolumePlaceholder") || "Select range...");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r16.monthlyVolumeOptions);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.intendedUseCase") || "Intended Use Case");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r16.session.company.intendedUseCase)("placeholder", t_r1("verifyBusiness.intendedUseCasePlaceholder") || "Describe how your company will use the service");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.privacyPolicyUrl") || "Company Privacy Policy URL");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r16.isFieldInvalid(_r3, "privacyPolicyUrl"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r16.session.company.privacyPolicyUrl)("placeholder", t_r1("verifyBusiness.privacyPolicyUrlPlaceholder") || "https://company.com/privacy");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r16.isFieldInvalid(_r3, "privacyPolicyUrl") ? "true" : "false");
  }
}
function BusinessCompanyFormComponent_ng_container_0_span_89_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", t_r1("verifyBusiness.continueToDocs") || "Continuar", " \u2192");
  }
}
function BusinessCompanyFormComponent_ng_container_0_span_90_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "span", 86);
  }
}
function BusinessCompanyFormComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 1)(2, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "header", 3)(5, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "h1", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, BusinessCompanyFormComponent_ng_container_0_div_11_Template, 5, 1, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "form", 8, 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngSubmit", function BusinessCompanyFormComponent_ng_container_0_Template_form_ngSubmit_12_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreference"](13);
      const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r46.submit(_r3));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "div", 10)(16, "label", 11)(17, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "div", 13)(20, "select", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_select_ngModelChange_20_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r48.onJurisdictionChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](21, BusinessCompanyFormComponent_ng_container_0_option_21_Template, 2, 3, "option", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](22, "label", 16)(23, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "div", 13)(26, "select", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_select_ngModelChange_26_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r49.session.company.entityType = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](27, BusinessCompanyFormComponent_ng_container_0_option_27_Template, 2, 2, "option", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](28, BusinessCompanyFormComponent_ng_container_0_span_28_Template, 2, 1, "span", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](29, "div", 19)(30, "label", 20)(31, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "input", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_33_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r50.session.company.legalName = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](34, BusinessCompanyFormComponent_ng_container_0_span_34_Template, 2, 1, "span", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](35, "label", 23)(36, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](38, "input", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_38_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r51.session.company.commercialName = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](39, "div", 25)(40, "label", 26)(41, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](43, "input", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_43_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r52.session.company.taxId = $event);
    })("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_43_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r53.onTaxIdChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](44, BusinessCompanyFormComponent_ng_container_0_span_44_Template, 2, 1, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](45, BusinessCompanyFormComponent_ng_container_0_label_45_Template, 6, 3, "label", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](46, "fieldset", 30)(47, "legend", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](49, "div", 32)(50, "label", 33)(51, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](53, "input", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_53_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r54 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r54.session.company.address.street = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](54, BusinessCompanyFormComponent_ng_container_0_span_54_Template, 2, 1, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](55, "div", 36)(56, "label", 37)(57, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](59, "input", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_59_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r55.session.company.address.city = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](60, BusinessCompanyFormComponent_ng_container_0_span_60_Template, 2, 1, "span", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](61, "label", 40)(62, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](63);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](64, "input", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_64_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r56.session.company.address.state = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](65, "label", 42)(66, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](67);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](68, "input", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_68_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r57.session.company.address.postalCode = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](69, "div", 19)(70, "label", 44)(71, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](72);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](73, "input", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_73_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r58.session.company.email = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](74, BusinessCompanyFormComponent_ng_container_0_span_74_Template, 2, 1, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](75, "label", 47)(76, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](77);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](78, "input", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_78_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r59.session.company.phone = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](79, BusinessCompanyFormComponent_ng_container_0_span_79_Template, 2, 1, "span", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](80, "div", 19)(81, "label", 50)(82, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](83);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](84, "input", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessCompanyFormComponent_ng_container_0_Template_input_ngModelChange_84_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r60.session.company.website = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](85, BusinessCompanyFormComponent_ng_container_0_label_85_Template, 4, 3, "label", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](86, BusinessCompanyFormComponent_ng_container_0_fieldset_86_Template, 26, 17, "fieldset", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](87, "div", 54)(88, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](89, BusinessCompanyFormComponent_ng_container_0_span_89_Template, 2, 1, "span", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](90, BusinessCompanyFormComponent_ng_container_0_span_90_Template, 1, 0, "span", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    const _r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreference"](13);
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.validationAnnouncement);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.step1Badge") || "Paso 1 de 4");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.companyTitle") || "Perfil de la Compa\u00F1\u00EDa");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.companySubtitle") || "Ingrese los datos legales y fiscales de la entidad corporativa para iniciar la verificaci\u00F3n oficial.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.error);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.jurisdiction") || "Pa\u00EDs / Jurisdicci\u00F3n");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.currentJurisdiction.code);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r0.isFieldInvalid(_r3, "jurisdiction") ? "true" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r0.jurisdictions);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.entityType") || "Tipo de Sociedad");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r0.isFieldInvalid(_r3, "entityType"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.entityType);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r0.isFieldInvalid(_r3, "entityType") ? "true" : "false")("aria-describedby", ctx_r0.isFieldInvalid(_r3, "entityType") ? "entityType-error" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r0.availableEntityTypes);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.isFieldInvalid(_r3, "entityType"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.legalName") || "Raz\u00F3n Social");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r0.isFieldInvalid(_r3, "legalName"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.legalName)("placeholder", t_r1("verifyBusiness.legalNamePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r0.isFieldInvalid(_r3, "legalName") ? "true" : "false")("aria-describedby", ctx_r0.isFieldInvalid(_r3, "legalName") ? "legalName-error" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.isFieldInvalid(_r3, "legalName"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.commercialName") || "Nombre Comercial (DBA)");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.commercialName)("placeholder", t_r1("verifyBusiness.commercialNamePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("has-dv", ctx_r0.currentJurisdiction.hasCheckDigit);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.currentJurisdiction.taxIdLabel);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r0.isFieldInvalid(_r3, "taxId"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.taxId)("placeholder", ctx_r0.currentJurisdiction.taxIdMask || t_r1("verifyBusiness.taxIdPlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r0.isFieldInvalid(_r3, "taxId") ? "true" : "false")("aria-describedby", ctx_r0.isFieldInvalid(_r3, "taxId") ? "taxId-error" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.isFieldInvalid(_r3, "taxId"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.currentJurisdiction.hasCheckDigit);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.registeredAddress") || "Domicilio Fiscal Principal");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.streetAddress") || "Direcci\u00F3n");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r0.isFieldInvalid(_r3, "addressStreet"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.address.street)("placeholder", t_r1("verifyBusiness.streetAddressPlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r0.isFieldInvalid(_r3, "addressStreet") ? "true" : "false")("aria-describedby", ctx_r0.isFieldInvalid(_r3, "addressStreet") ? "addressStreet-error" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.isFieldInvalid(_r3, "addressStreet"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.city") || "Ciudad");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r0.isFieldInvalid(_r3, "addressCity"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.address.city)("placeholder", t_r1("verifyBusiness.cityPlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r0.isFieldInvalid(_r3, "addressCity") ? "true" : "false")("aria-describedby", ctx_r0.isFieldInvalid(_r3, "addressCity") ? "addressCity-error" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.isFieldInvalid(_r3, "addressCity"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.state") || "Estado / Provincia");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.address.state)("placeholder", t_r1("verifyBusiness.statePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.postalCode") || "C\u00F3digo Postal");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.address.postalCode)("placeholder", t_r1("verifyBusiness.postalCodePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.corporateEmail") || "Correo Corporativo");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r0.isFieldInvalid(_r3, "corporateEmail"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.email)("placeholder", t_r1("verifyBusiness.corporateEmailPlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r0.isFieldInvalid(_r3, "corporateEmail") ? "true" : "false")("aria-describedby", ctx_r0.isFieldInvalid(_r3, "corporateEmail") ? "corporateEmail-error" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.isFieldInvalid(_r3, "corporateEmail"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.corporatePhone") || "Tel\u00E9fono Empresarial");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r0.isFieldInvalid(_r3, "corporatePhone"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.phone)("placeholder", t_r1("verifyBusiness.corporatePhonePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r0.isFieldInvalid(_r3, "corporatePhone") ? "true" : "false")("aria-describedby", ctx_r0.isFieldInvalid(_r3, "corporatePhone") ? "corporatePhone-error" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.isFieldInvalid(_r3, "corporatePhone"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("row-single", ctx_r0.session.flowPolicy.collectUseCase);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.website") || "Sitio Web (Opcional)");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r0.isFieldInvalid(_r3, "website"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.session.company.website)("placeholder", t_r1("verifyBusiness.websitePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r0.isFieldInvalid(_r3, "website") ? "true" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r0.session.flowPolicy.collectUseCase);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.flowPolicy.collectUseCase);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r0.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-busy", ctx_r0.session.busy ? "true" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r0.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.busy);
  }
}
class BusinessCompanyFormComponent {
  constructor(session, _transloco) {
    this.session = session;
    this._transloco = _transloco;
    this.jurisdictions = _verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.COUNTRY_JURISDICTIONS;
    this.currentJurisdiction = _verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.COUNTRY_JURISDICTIONS[0];
    this.submittedAttempt = false;
    this.validationAnnouncement = "";
    this.monthlyVolumeOptions = [{
      value: "under_10k",
      labelKey: "verifyBusiness.volumeUnder10k",
      fallback: "< $10,000 USD / mo"
    }, {
      value: "10k_50k",
      labelKey: "verifyBusiness.volume10k50k",
      fallback: "$10,000 - $50,000 USD / mo"
    }, {
      value: "50k_250k",
      labelKey: "verifyBusiness.volume50k250k",
      fallback: "$50,000 - $250,000 USD / mo"
    }, {
      value: "250k_1m",
      labelKey: "verifyBusiness.volume250k1m",
      fallback: "$250,000 - $1M USD / mo"
    }, {
      value: "over_1m",
      labelKey: "verifyBusiness.volumeOver1m",
      fallback: "> $1M USD / mo"
    }];
    this._destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
  }
  ngOnInit() {
    this._syncFromSession();
    this.session.changed.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this._destroy$)).subscribe(() => {
      this._syncFromSession();
    });
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  _syncFromSession() {
    this._syncAllowedJurisdictions();
    const countryCode = this.session.company.country || this.jurisdictions[0]?.code || "CO";
    this.selectJurisdiction(countryCode, false);
  }
  _syncAllowedJurisdictions() {
    const docTypeCountries = Array.isArray(this.session.projectFlow?.business?.documentTypes) ? this.session.projectFlow.business.documentTypes.map(dt => String(dt?.country || "").trim()).filter(Boolean) : [];
    const allowedProjCountries = Array.isArray(this.session.project?.allowedCountries) ? this.session.project.allowedCountries.map(c => String(c || "").trim()).filter(Boolean) : [];
    const rawList = docTypeCountries.length > 0 ? docTypeCountries : allowedProjCountries;
    if (rawList.length > 0) {
      const lowerSet = new Set(rawList.map(c => c.toLowerCase()));
      const filtered = _verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.COUNTRY_JURISDICTIONS.filter(j => lowerSet.has(j.code.toLowerCase()) || lowerSet.has(j.name.toLowerCase()) || j.countryKey && lowerSet.has(j.countryKey.toLowerCase()));
      if (filtered.length > 0) {
        this.jurisdictions = filtered;
      }
    }
  }
  get availableEntityTypes() {
    return this.currentJurisdiction.entityTypes || [];
  }
  onJurisdictionChange(code) {
    this.selectJurisdiction(code, true);
  }
  selectJurisdiction(code, reloadConfig = false) {
    const norm = String(code || "").trim().toLowerCase();
    const found = this.jurisdictions.find(j => j.code.toLowerCase() === norm || j.name.toLowerCase() === norm || j.countryKey && j.countryKey.toLowerCase() === norm) || this.jurisdictions[0];
    this.currentJurisdiction = found;
    this.session.company.country = found.code;
    this.session.company.address.country = found.code;
    const exists = found.entityTypes.some(e => e.value === this.session.company.entityType);
    if (!exists && found.entityTypes.length > 0) {
      this.session.company.entityType = found.entityTypes[0].value;
    }
    if (found.code === "CO" && this.session.company.taxId) {
      this.onTaxIdChange();
    }
    if (reloadConfig) {
      this.session.loadFlowConfig(found.code);
    }
  }
  onTaxIdChange() {
    if (this.currentJurisdiction.code === "CO") {
      const dv = (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.calculateCheckDigit)(this.session.company.taxId);
      this.session.company.checkDigit = dv;
    }
  }
  isFieldInvalid(form, name) {
    const ctrl = form?.controls?.[name];
    if (!ctrl) return false;
    return ctrl.invalid && (ctrl.touched || this.submittedAttempt);
  }
  canProceed() {
    return (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.canProceedFromCompany)(this.session.company);
  }
  submit(form) {
    if (this.session.busy) return;
    if (form?.invalid || !this.canProceed()) {
      this.submittedAttempt = true;
      form?.control?.markAllAsTouched();
      const msg = this._transloco.translate("verifyBusiness.errCompanyRequiredFields") || "Please complete all required company profile fields before continuing.";
      this.session.error = msg;
      this.validationAnnouncement = "";
      setTimeout(() => {
        this.validationAnnouncement = msg;
        const firstInvalid = this.companyFormEl?.nativeElement?.querySelector("input.ng-invalid, select.ng-invalid, textarea.ng-invalid");
        firstInvalid?.focus();
      }, 0);
      return;
    }
    this.validationAnnouncement = "";
    this.session.saveCompany(this.session.company).subscribe();
  }
  static #_ = this.ɵfac = function BusinessCompanyFormComponent_Factory(t) {
    return new (t || BusinessCompanyFormComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__.VerifyBusinessSessionService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_5__.TranslocoService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: BusinessCompanyFormComponent,
    selectors: [["business-company-form"]],
    viewQuery: function BusinessCompanyFormComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.companyFormEl = _t.first);
      }
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "company-form-wrap"], ["aria-live", "polite", "role", "status", 1, "visually-hidden"], [1, "section-head"], [1, "step-badge"], ["tabindex", "-1", 1, "title"], [1, "subtitle"], ["class", "error-banner", "role", "alert", 4, "ngIf"], ["novalidate", "", 1, "form", 3, "ngSubmit"], ["companyForm", "ngForm", "companyFormEl", ""], [1, "field-group"], ["for", "company-jurisdiction", 1, "label"], [1, "label-text"], [1, "select-wrap"], ["id", "company-jurisdiction", "name", "jurisdiction", "autocomplete", "country", 1, "input", 3, "ngModel", "ngModelChange"], [3, "value", 4, "ngFor", "ngForOf"], ["for", "company-entity-type", 1, "label"], ["id", "company-entity-type", "name", "entityType", "required", "", 1, "input", 3, "ngModel", "ngModelChange"], ["id", "entityType-error", "class", "field-error", 4, "ngIf"], [1, "field-row"], ["for", "company-legal-name", 1, "label"], ["id", "company-legal-name", "type", "text", "name", "legalName", "autocomplete", "organization", "minlength", "2", "required", "", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["id", "legalName-error", "class", "field-error", 4, "ngIf"], ["for", "company-commercial-name", 1, "label"], ["id", "company-commercial-name", "type", "text", "name", "commercialName", "aria-invalid", "false", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], [1, "field-row", "row-tax"], ["for", "company-tax-id", 1, "label"], ["id", "company-tax-id", "type", "text", "name", "taxId", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "minlength", "4", "required", "", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["id", "taxId-error", "class", "field-error", 4, "ngIf"], ["class", "label", "for", "company-check-digit", 4, "ngIf"], [1, "address-fieldset"], [1, "legend"], [1, "field-row", "row-single"], ["for", "company-address-street", 1, "label"], ["id", "company-address-street", "type", "text", "name", "addressStreet", "autocomplete", "address-line1", "minlength", "3", "required", "", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["id", "addressStreet-error", "class", "field-error", 4, "ngIf"], [1, "field-row", "row-three"], ["for", "company-address-city", 1, "label"], ["id", "company-address-city", "type", "text", "name", "addressCity", "autocomplete", "address-level2", "minlength", "2", "required", "", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["id", "addressCity-error", "class", "field-error", 4, "ngIf"], ["for", "company-address-state", 1, "label"], ["id", "company-address-state", "type", "text", "name", "addressState", "autocomplete", "address-level1", "aria-invalid", "false", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["for", "company-address-postal", 1, "label"], ["id", "company-address-postal", "type", "text", "name", "addressPostal", "autocomplete", "postal-code", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "aria-invalid", "false", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["for", "company-email", 1, "label"], ["id", "company-email", "type", "email", "name", "corporateEmail", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "required", "", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["id", "corporateEmail-error", "class", "field-error", 4, "ngIf"], ["for", "company-phone", 1, "label"], ["id", "company-phone", "type", "tel", "name", "corporatePhone", "autocomplete", "tel", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "minlength", "7", "required", "", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["id", "corporatePhone-error", "class", "field-error", 4, "ngIf"], ["for", "company-website", 1, "label"], ["id", "company-website", "type", "url", "name", "website", "autocomplete", "url", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["class", "label", "for", "company-industry", 4, "ngIf"], ["class", "address-fieldset", 4, "ngIf"], [1, "actions"], ["type", "submit", "enterkeyhint", "next", 1, "primary-btn", 3, "disabled"], ["class", "btn-content", 4, "ngIf"], ["class", "spinner-small", "aria-hidden", "true", 4, "ngIf"], ["role", "alert", 1, "error-banner"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "error-icon"], ["d", "M12 9v4m0 4h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], [3, "value"], ["id", "entityType-error", 1, "field-error"], ["id", "legalName-error", 1, "field-error"], ["id", "taxId-error", 1, "field-error"], ["for", "company-check-digit", 1, "label"], [1, "dv-wrap"], ["id", "company-check-digit", "type", "text", "name", "checkDigit", "inputmode", "numeric", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "maxlength", "1", "placeholder", "0", "aria-invalid", "false", 1, "input", "dv-input", 3, "ngModel", "ngModelChange"], ["class", "dv-badge", 3, "title", 4, "ngIf"], [1, "dv-badge", 3, "title"], ["id", "addressStreet-error", 1, "field-error"], ["id", "addressCity-error", 1, "field-error"], ["id", "corporateEmail-error", 1, "field-error"], ["id", "corporatePhone-error", 1, "field-error"], ["for", "company-industry", 1, "label"], ["id", "company-industry", "type", "text", "name", "industry", "aria-invalid", "false", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["for", "company-industry-uc", 1, "label"], ["id", "company-industry-uc", "type", "text", "name", "industry", "aria-invalid", "false", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["for", "company-monthly-volume", 1, "label"], ["id", "company-monthly-volume", "name", "expectedMonthlyVolume", "aria-invalid", "false", 1, "input", 3, "ngModel", "ngModelChange"], ["value", ""], ["for", "company-intended-use-case", 1, "label"], ["id", "company-intended-use-case", "name", "intendedUseCase", "rows", "2", "aria-invalid", "false", 1, "input", "textarea-input", 3, "ngModel", "placeholder", "ngModelChange"], ["for", "company-privacy-url", 1, "label"], ["id", "company-privacy-url", "type", "url", "name", "privacyPolicyUrl", "autocomplete", "url", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], [1, "btn-content"], ["aria-hidden", "true", 1, "spinner-small"]],
    template: function BusinessCompanyFormComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](0, BusinessCompanyFormComponent_ng_container_0_Template, 91, 92, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_7__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.MinLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgForm, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_5__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_5__.TranslocoDirective],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n\n.company-form-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n\n.section-head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.step-badge[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  padding: 4px 10px;\n  border-radius: 9999px;\n  background: rgba(127, 127, 127, 0.12);\n  color: var(--style-ink, var(--title, #0e0f0c));\n}\n\n.title[_ngcontent-%COMP%] {\n  font-family: var(--style-display, \"Inter\", sans-serif);\n  font-size: 24px;\n  font-weight: var(--style-display-weight, 700);\n  letter-spacing: var(--style-display-tracking, -0.02em);\n  line-height: var(--style-display-line, 1.15);\n  color: var(--style-ink, var(--title, #0e0f0c));\n  margin: 0;\n}\n\n.subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.45;\n  color: var(--style-body, var(--body, #454745));\n  margin: 0;\n}\n\n.error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #dc2626;\n  font-size: 13.5px;\n  font-weight: 500;\n}\n\n.error-icon[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n\n.form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.field-group[_ngcontent-%COMP%], .field-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  column-gap: 14px;\n  row-gap: 6px;\n  align-items: end;\n}\n\n.field-row.row-single[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(0, 1fr);\n}\n\n.field-row.row-three[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n}\n\n.field-row.row-tax[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(0, 1fr);\n}\n\n.field-row.row-tax.has-dv[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(0, 1fr) 156px;\n}\n\n.label[_ngcontent-%COMP%] {\n  grid-row: span 2;\n  display: grid;\n  \n  grid-template-rows: auto auto;\n  grid-template-rows: subgrid;\n  row-gap: 6px;\n  min-inline-size: 0;\n  font-family: var(--style-label-font, \"Inter\", sans-serif);\n  font-size: var(--style-label-size, 13.5px);\n  font-weight: 600;\n  text-transform: var(--style-label-transform, none);\n  letter-spacing: var(--style-label-tracking, 0);\n  color: var(--style-label, var(--style-ink, #1e1e1e));\n}\n\n.label-text[_ngcontent-%COMP%] {\n  align-self: end;\n  line-height: 1.3;\n}\n\n.input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 44px;\n  padding: 0 14px;\n  border-radius: var(--style-radius-input, 10px);\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.3));\n  background: var(--style-input-bg, #ffffff);\n  color: var(--style-ink, var(--title, #0e0f0c));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 14.5px;\n  box-sizing: border-box;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n\n.input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--style-cta, #1c6cff);\n  box-shadow: 0 0 0 2px rgba(28, 108, 255, 0.15);\n}\n\n.input[_ngcontent-%COMP%]:is(:user-invalid, .user-invalid-fallback)[_ngcontent-%COMP%] {\n  border-color: #dc2626;\n  background-color: rgba(239, 68, 68, 0.04);\n}\n\n.input[_ngcontent-%COMP%]:is(:user-invalid, .user-invalid-fallback)[_ngcontent-%COMP%]:focus {\n  border-color: #dc2626;\n  box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.18);\n}\n\n.textarea-input[_ngcontent-%COMP%] {\n  height: auto;\n  min-height: 68px;\n  padding: 10px 14px;\n  resize: vertical;\n}\n\n.field-error[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: #dc2626;\n  line-height: 1.35;\n}\n\n.title[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n\n.visually-hidden[_ngcontent-%COMP%]:where(:not(:focus-within, [_ngcontent-%COMP%]:active)) {\n  position: absolute !important;\n  clip-path: inset(50%) !important;\n  overflow: hidden !important;\n  width: 1px !important;\n  height: 1px !important;\n  margin: -1px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  white-space: nowrap !important;\n}\n\n.select-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n\nselect.input[_ngcontent-%COMP%] {\n  appearance: none !important;\n  cursor: pointer;\n  padding-right: 36px;\n  padding-inline-end: 36px;\n  background-image: url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E\");\n  background-position: right 12px center;\n  background-repeat: no-repeat;\n  background-size: 15px 15px;\n}\nselect.input[_ngcontent-%COMP%]::picker-icon {\n  display: none !important;\n}\nselect.input[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n\n.dv-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  height: 44px;\n}\n\n.dv-input[_ngcontent-%COMP%] {\n  width: 56px;\n  flex-shrink: 0;\n  text-align: center;\n  font-weight: 700;\n}\n\n.dv-badge[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 600;\n  padding: 4px 8px;\n  border-radius: 6px;\n  background: rgba(34, 197, 94, 0.15);\n  color: #16a34a;\n  white-space: nowrap;\n}\n\n.address-fieldset[_ngcontent-%COMP%] {\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.2));\n  border-radius: var(--style-radius-input, 12px);\n  padding: 16px;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.legend[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: var(--style-ink, var(--title));\n  padding: 0 6px;\n}\n\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  margin-top: 10px;\n}\n\n.primary-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 48px;\n  padding: var(--style-cta-pad, 12px 28px);\n  border-radius: var(--style-radius-button, 9999px);\n  border: var(--style-cta-border, 0);\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: var(--style-cta-size, 15px);\n  font-weight: var(--style-cta-weight, 600);\n  box-shadow: var(--style-cta-shadow, none);\n  cursor: pointer;\n  transition: transform 0.12s ease, opacity 0.15s ease;\n}\n\n.primary-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  opacity: 0.92;\n  transform: translateY(-1px);\n}\n\n.primary-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n\n.spinner-small[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  border: 2px solid currentColor;\n  border-top-color: transparent;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.btn-content[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  white-space: nowrap;\n}\n\n@media (max-width: 639px) {\n  .title[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .field-group[_ngcontent-%COMP%], .field-row[_ngcontent-%COMP%], .field-row.row-three[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n    row-gap: 12px;\n  }\n  .field-row.row-tax.has-dv[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr) 138px;\n    row-gap: 6px;\n  }\n  .actions[_ngcontent-%COMP%]   .primary-btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"]
  });
}


/***/ }),

/***/ 69807:
/*!************************************************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/components/business-documents-upload.component.ts ***!
  \************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BusinessDocumentsUploadComponent: () => (/* binding */ BusinessDocumentsUploadComponent),
/* harmony export */   SIGNATORY_POA_SLOT: () => (/* binding */ SIGNATORY_POA_SLOT)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var _verify_business_flow__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../verify-business-flow */ 94761);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../verify-business-session.service */ 22100);










const _c0 = ["fileInput"];
function BusinessDocumentsUploadComponent_ng_container_0_div_13_ul_8_li_1_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const req_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](": ", req_r11.reason, "");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_13_ul_8_li_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "li")(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](3, BusinessDocumentsUploadComponent_ng_container_0_div_13_ul_8_li_1_span_3_Template, 2, 1, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const req_r11 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](req_r11.documentType);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", req_r11.reason);
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_13_ul_8_li_2_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const rej_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](": ", rej_r14.rejectionReason, "");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_13_ul_8_li_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "li")(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, BusinessDocumentsUploadComponent_ng_container_0_div_13_ul_8_li_2_span_4_Template, 2, 1, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const rej_r14 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](rej_r14.documentType || rej_r14.filename);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" (", t_r1("verifyBusiness.rejectedBadge") || "Rejected", ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", rej_r14.rejectionReason);
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_13_ul_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "ul", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, BusinessDocumentsUploadComponent_ng_container_0_div_13_ul_8_li_1_Template, 4, 2, "li", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, BusinessDocumentsUploadComponent_ng_container_0_div_13_ul_8_li_2_Template, 5, 3, "li", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r8.unfulfilledRequestedDocs);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r8.rejectedActiveDocs);
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 21)(1, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "svg", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "path", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, BusinessDocumentsUploadComponent_ng_container_0_div_13_ul_8_Template, 3, 2, "ul", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.changesRequestedTitle") || "Compliance Requested Updates");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.changesRequestedDesc") || "Please upload updated replacements for the requested or rejected documents below.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r3.unfulfilledRequestedDocs.length > 0 || ctx_r3.rejectedActiveDocs.length > 0);
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "svg", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "path", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r4.session.error);
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_span_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const slot_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](slot_r19.documentType);
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_span_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.required") || "Obligatorio");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.optional") || "Opcional");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_span_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "svg", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "path", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.attached") || "Adjuntado", " ");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_span_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.pendingUpload") || "Pendiente", " ");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_span_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.rejectedBadge") || "Rejected");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_span_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.approvedBadge") || "Approved");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_span_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const doc_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r38.formatFileSize(doc_r35.size));
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_span_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const doc_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", doc_r35.rejectionReason, " ");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 57)(1, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "svg", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "path", 60)(4, "polyline", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "div", 62)(6, "div", 63)(7, "span", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_span_9_Template, 2, 1, "span", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_span_10_Template, 2, 1, "span", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_span_11_Template, 2, 1, "span", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](12, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_span_12_Template, 2, 1, "span", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "button", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_Template_button_click_13_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r45);
      const doc_r35 = restoredCtx.$implicit;
      const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r44.removeDoc(doc_r35));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const doc_r35 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-rejected", ctx_r34.isDocRejected(doc_r35));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("title", doc_r35.filename);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](doc_r35.filename);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r34.isDocRejected(doc_r35));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r34.isDocApproved(doc_r35));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", doc_r35.size);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r34.isDocRejected(doc_r35) && doc_r35.rejectionReason);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("title", t_r1("verifyBusiness.removeFileTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", t_r1("verifyBusiness.removeFileTitle") || "Remove file");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_div_1_Template, 15, 10, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const slot_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r25.getDocumentsForSlot(slot_r19));
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "span", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.uploading") || "Cargando archivo...");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "svg", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "path", 78)(3, "polyline", 79)(4, "line", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "p", 81)(6, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "span", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.clickToUpload") || "Haga clic para subir");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.orDragAndDrop") || "o arrastre el archivo aqu\u00ED", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.maxSizeHint") || "PDF, PNG, JPG (m\u00E1x. 25 MB)");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_div_3_option_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "option", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const r_r52 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", r_r52.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1(r_r52.labelKey) || r_r52.fallback, " ");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r55 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 86)(1, "label", 87)(2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "select", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_div_3_Template_select_ngModelChange_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r55);
      const slot_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
      const ctx_r54 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r54.slotDraftReasons[ctx_r54.slotNoteKey(slot_r19)] = $event);
    })("ngModelChange", function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_div_3_Template_select_ngModelChange_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r55);
      const slot_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
      const ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r57.syncSlotNoteToSession(slot_r19));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](5, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_div_3_option_5_Template, 2, 2, "option", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "label", 87)(7, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "textarea", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_div_3_Template_textarea_ngModelChange_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r55);
      const slot_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
      const ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r59.slotDraftNotes[ctx_r59.slotNoteKey(slot_r19)] = $event);
    })("ngModelChange", function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_div_3_Template_textarea_ngModelChange_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r55);
      const slot_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
      const ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r61.syncSlotNoteToSession(slot_r19));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const slot_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("id", "slot-note-" + slot_r19.slotKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("for", "reason-" + slot_r19.slotKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.missingDocReasonLabel") || "Reason");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("id", "reason-" + slot_r19.slotKey)("ngModel", ctx_r50.slotDraftReasons[ctx_r50.slotNoteKey(slot_r19)])("name", "reason_" + slot_r19.slotKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r50.missingDocReasons);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("for", "note-" + slot_r19.slotKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.missingDocDetailLabel") || "Additional details for compliance");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("id", "note-" + slot_r19.slotKey)("ngModel", ctx_r50.slotDraftNotes[ctx_r50.slotNoteKey(slot_r19)])("name", "note_" + slot_r19.slotKey)("placeholder", t_r1("verifyBusiness.missingDocNotePlaceholder") || "e.g. Will provide once issued next week");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r67 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 83)(1, "button", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r67);
      const slot_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
      const ctx_r65 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r65.toggleSlotNote(slot_r19));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](3, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_div_3_Template, 10, 13, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const slot_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-expanded", ctx_r28.isNoteExpanded(slot_r19))("aria-controls", "slot-note-" + slot_r19.slotKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r28.isNoteExpanded(slot_r19) ? t_r1("verifyBusiness.hideMissingDocNote") || "Hide missing-document note" : t_r1("verifyBusiness.addMissingDocNote") || "Don't have this right now \u2014 add note", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r28.isNoteExpanded(slot_r19));
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r71 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 31)(1, "div", 32)(2, "div", 33)(3, "div", 34)(4, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](6, BusinessDocumentsUploadComponent_ng_container_0_div_16_span_6_Template, 2, 1, "span", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](7, BusinessDocumentsUploadComponent_ng_container_0_div_16_span_7_Template, 2, 1, "span", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, BusinessDocumentsUploadComponent_ng_container_0_div_16_span_8_Template, 2, 1, "span", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "p", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](12, BusinessDocumentsUploadComponent_ng_container_0_div_16_span_12_Template, 4, 1, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, BusinessDocumentsUploadComponent_ng_container_0_div_16_span_13_Template, 2, 1, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](14, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_14_Template, 2, 1, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "button", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("dragover", function BusinessDocumentsUploadComponent_ng_container_0_div_16_Template_button_dragover_15_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r71);
      const slot_r19 = restoredCtx.$implicit;
      const ctx_r70 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r70.onDragOver($event, slot_r19.slotKey));
    })("dragleave", function BusinessDocumentsUploadComponent_ng_container_0_div_16_Template_button_dragleave_15_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r71);
      const ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r72.onDragLeave($event));
    })("drop", function BusinessDocumentsUploadComponent_ng_container_0_div_16_Template_button_drop_15_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r71);
      const slot_r19 = restoredCtx.$implicit;
      const ctx_r73 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r73.onFileDrop($event, slot_r19));
    })("click", function BusinessDocumentsUploadComponent_ng_container_0_div_16_Template_button_click_15_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r71);
      const slot_r19 = restoredCtx.$implicit;
      const ctx_r74 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r74.triggerUpload(slot_r19));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](16, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_16_Template, 4, 1, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](17, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_17_Template, 11, 3, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](18, BusinessDocumentsUploadComponent_ng_container_0_div_16_div_18_Template, 4, 4, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const slot_r19 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-completed", ctx_r5.hasDocumentForSlot(slot_r19))("drag-over", ctx_r5.dragCategory === slot_r19.slotKey || ctx_r5.dragCategory === slot_r19.category);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("data-slot-key", slot_r19.slotKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"]((slot_r19.titleKey ? t_r1(slot_r19.titleKey) : "") || slot_r19.fallbackTitle);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", slot_r19.documentType);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", slot_r19.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !slot_r19.required);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"]((slot_r19.descriptionKey ? t_r1(slot_r19.descriptionKey) : "") || slot_r19.fallbackDescription);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r5.hasDocumentForSlot(slot_r19));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r5.hasDocumentForSlot(slot_r19));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r5.getDocumentsForSlot(slot_r19).length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r5.uploadProgress[slot_r19.slotKey] || ctx_r5.uploadProgress[slot_r19.category]);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r5.uploadProgress[slot_r19.slotKey] && !ctx_r5.uploadProgress[slot_r19.category]);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r5.session.flowPolicy.allowPartialSubmissionWithNotes && !ctx_r5.hasDocumentForSlot(slot_r19));
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_22_span_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.attached") || "Adjuntado", " ");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_22_span_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.pendingUpload") || "Pendiente", " ");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_22_div_15_div_1_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.rejectedBadge") || "Rejected");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_22_div_15_div_1_span_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const doc_r84 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](doc_r84.rejectionReason);
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_22_div_15_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r90 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 57)(1, "div", 62)(2, "div", 63)(3, "span", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](5, BusinessDocumentsUploadComponent_ng_container_0_div_22_div_15_div_1_span_5_Template, 2, 1, "span", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](6, BusinessDocumentsUploadComponent_ng_container_0_div_22_div_15_div_1_span_6_Template, 2, 1, "span", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "button", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessDocumentsUploadComponent_ng_container_0_div_22_div_15_div_1_Template_button_click_7_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r90);
      const doc_r84 = restoredCtx.$implicit;
      const ctx_r89 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r89.removeDoc(doc_r84));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const doc_r84 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    const ctx_r83 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-rejected", ctx_r83.isDocRejected(doc_r84));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("title", doc_r84.filename);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](doc_r84.filename);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r83.isDocRejected(doc_r84));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r83.isDocRejected(doc_r84) && doc_r84.rejectionReason);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", t_r1("verifyBusiness.removeFileTitle") || "Remove file");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_22_div_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, BusinessDocumentsUploadComponent_ng_container_0_div_22_div_15_div_1_Template, 9, 7, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r78 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r78.getDocumentsForSlot(ctx_r78.signatoryPoaSlot));
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_22_div_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](1, "span", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.uploading") || "Cargando archivo...");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_22_div_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 76)(1, "p", 81)(2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "span", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.clickToUpload") || "Haga clic para subir");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.orDragAndDrop") || "o arrastre el archivo aqu\u00ED", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.maxSizeHint") || "PDF, PNG, JPG (m\u00E1x. 25 MB)");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r95 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 92)(1, "div", 32)(2, "div", 33)(3, "div", 34)(4, "span", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "span", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "p", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, BusinessDocumentsUploadComponent_ng_container_0_div_22_span_13_Template, 2, 1, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](14, BusinessDocumentsUploadComponent_ng_container_0_div_22_span_14_Template, 2, 1, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](15, BusinessDocumentsUploadComponent_ng_container_0_div_22_div_15_Template, 2, 1, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "button", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("dragover", function BusinessDocumentsUploadComponent_ng_container_0_div_22_Template_button_dragover_16_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r95);
      const ctx_r94 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r94.onDragOver($event, ctx_r94.signatoryPoaSlot.slotKey));
    })("dragleave", function BusinessDocumentsUploadComponent_ng_container_0_div_22_Template_button_dragleave_16_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r95);
      const ctx_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r96.onDragLeave($event));
    })("drop", function BusinessDocumentsUploadComponent_ng_container_0_div_22_Template_button_drop_16_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r95);
      const ctx_r97 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r97.onFileDrop($event, ctx_r97.signatoryPoaSlot));
    })("click", function BusinessDocumentsUploadComponent_ng_container_0_div_22_Template_button_click_16_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r95);
      const ctx_r98 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r98.triggerUpload(ctx_r98.signatoryPoaSlot));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](17, BusinessDocumentsUploadComponent_ng_container_0_div_22_div_17_Template, 4, 1, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](18, BusinessDocumentsUploadComponent_ng_container_0_div_22_div_18_Template, 7, 3, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-completed", ctx_r6.hasDocumentForSlot(ctx_r6.signatoryPoaSlot))("drag-over", ctx_r6.dragCategory === ctx_r6.signatoryPoaSlot.slotKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("data-slot-key", ctx_r6.signatoryPoaSlot.slotKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1(ctx_r6.signatoryPoaSlot.titleKey) || ctx_r6.signatoryPoaSlot.fallbackTitle);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r6.signatoryPoaSlot.documentType);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.required") || "Obligatorio");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1(ctx_r6.signatoryPoaSlot.descriptionKey) || ctx_r6.signatoryPoaSlot.fallbackDescription);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r6.hasDocumentForSlot(ctx_r6.signatoryPoaSlot));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r6.hasDocumentForSlot(ctx_r6.signatoryPoaSlot));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r6.getDocumentsForSlot(ctx_r6.signatoryPoaSlot).length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r6.uploadProgress[ctx_r6.signatoryPoaSlot.slotKey]);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r6.uploadProgress[ctx_r6.signatoryPoaSlot.slotKey]);
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_div_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r101 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 94)(1, "label", 95)(2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "textarea", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessDocumentsUploadComponent_ng_container_0_div_23_Template_textarea_ngModelChange_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r101);
      const ctx_r100 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r100.session.submissionNotes = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.globalComplianceNotesLabel") || "General notes for compliance team (optional)");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r7.session.submissionNotes)("placeholder", t_r1("verifyBusiness.globalComplianceNotesPlaceholder") || "Add any context about missing documents or expected delivery dates...");
  }
}
function BusinessDocumentsUploadComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r104 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 1)(2, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "header", 3)(5, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "h1", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "input", 7, 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("change", function BusinessDocumentsUploadComponent_ng_container_0_Template_input_change_11_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r104);
      const ctx_r103 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r103.onFileSelected($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, BusinessDocumentsUploadComponent_ng_container_0_div_13_Template, 9, 3, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](14, BusinessDocumentsUploadComponent_ng_container_0_div_14_Template, 5, 1, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](16, BusinessDocumentsUploadComponent_ng_container_0_div_16_Template, 19, 16, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "div", 13)(18, "label", 14)(19, "input", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessDocumentsUploadComponent_ng_container_0_Template_input_ngModelChange_19_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r104);
      const ctx_r105 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r105.notListedOnRegistry = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](22, BusinessDocumentsUploadComponent_ng_container_0_div_22_Template, 19, 14, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](23, BusinessDocumentsUploadComponent_ng_container_0_div_23_Template, 5, 3, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](24, "div", 18)(25, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessDocumentsUploadComponent_ng_container_0_Template_button_click_25_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r104);
      const ctx_r106 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r106.back());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](27, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessDocumentsUploadComponent_ng_container_0_Template_button_click_27_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r104);
      const ctx_r107 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r107.next());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](28, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.validationAnnouncement);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.step2Badge") || "Paso 2 de 4");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.documentsTitle") || "Documentos Corporativos");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.documentsSubtitle") || "Adjunte los soportes legales de constituci\u00F3n y registro tributario. Se aceptan archivos PDF multip\u00E1gina e im\u00E1genes de alta resoluci\u00F3n (hasta 25 MB por archivo).", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.showChangesRequestedBanner);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.error);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r0.slots);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r0.notListedOnRegistry);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-expanded", ctx_r0.showSignatoryPoaSlot);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.notListedOnRegistryToggle") || "I am not listed on the commercial registry (Power of Attorney required)", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.showSignatoryPoaSlot);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.flowPolicy.allowPartialSubmissionWithNotes);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("\u2190 ", t_r1("verifyBusiness.back") || "Atr\u00E1s", "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r0.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-busy", ctx_r0.session.busy ? "true" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", t_r1("verifyBusiness.continueToMembers") || "Continuar a Miembros y Beneficiarios", " \u2192");
  }
}
const SIGNATORY_POA_SLOT = {
  slotKey: "SIGNATORY_POA",
  category: "other",
  documentType: "SIGNATORY_POA",
  titleKey: "verifyBusiness.slotPoaTitle",
  fallbackTitle: "Power of Attorney / Signatory Authorization",
  descriptionKey: "verifyBusiness.slotPoaDesc",
  fallbackDescription: "Signed Power of Attorney or board resolution authorizing the signatory to act on behalf of the company.",
  required: true,
  icon: "file"
};
const COUNTRY_DEFAULT_SLOTS = {
  CO: [{
    slotKey: "CAMCOM_CO",
    category: "business_document",
    documentType: "CAMCOM_CO",
    titleKey: "verifyBusiness.slotBusinessTitle",
    fallbackTitle: "Certificado de Existencia y Representación Legal (Cámara de Comercio)",
    descriptionKey: "verifyBusiness.slotBusinessDesc",
    fallbackDescription: "Certificado expedido por la Cámara de Comercio con fecha no mayor a 90 días (PDF o imagen).",
    required: true,
    ocrFields: ["Razón Social", "NIT", "Matrícula Mercantil", "Representante Legal"],
    icon: "incorporation"
  }, {
    slotKey: "RUT_CO",
    category: "tax_document",
    documentType: "RUT_CO",
    titleKey: "verifyBusiness.slotTaxTitle",
    fallbackTitle: "Registro Único Tributario (RUT)",
    descriptionKey: "verifyBusiness.slotTaxDesc",
    fallbackDescription: "Formulario oficial del Registro Único Tributario con NIT, actividad CIIU y estado activo.",
    required: true,
    ocrFields: ["Razón Social (Casilla 35)", "NIT (Casilla 5)", "DV (Casilla 6)", "CIIU (Casilla 46)"],
    icon: "tax"
  }, {
    slotKey: "CERT_BANCO_CO",
    category: "bank_document",
    documentType: "CERT_BANCO_CO",
    titleKey: "verifyBusiness.slotBankTitle",
    fallbackTitle: "Certificación Bancaria Corporativa",
    descriptionKey: "verifyBusiness.slotBankDesc",
    fallbackDescription: "Certificación bancaria oficial a nombre de la empresa emitida en los últimos 90 días.",
    required: false,
    ocrFields: ["Titular", "NIT", "Entidad Financiera", "Número de Cuenta"],
    icon: "bank"
  }],
  MX: [{
    slotKey: "ACTA_CONST_MX",
    category: "business_document",
    documentType: "ACTA_CONST_MX",
    titleKey: "",
    fallbackTitle: "Acta Constitutiva y Poderes Notariales",
    descriptionKey: "",
    fallbackDescription: "Escritura pública constitutiva protocolizada ante Notario o Corredor Público con Folio Mercantil.",
    required: true,
    ocrFields: ["Denominación Social", "Escritura Pública", "Folio Mercantil (RPPC)", "Representante Legal"],
    icon: "incorporation"
  }, {
    slotKey: "CSF_SAT_MX",
    category: "tax_document",
    documentType: "CSF_SAT_MX",
    titleKey: "",
    fallbackTitle: "Constancia de Situación Fiscal (RFC)",
    descriptionKey: "",
    fallbackDescription: "Constancia oficial vigente con Cédula de Identificación Fiscal (CIF), RFC y domicilio fiscal.",
    required: true,
    ocrFields: ["Razón Social", "RFC", "idCIF", "Régimen de Capital", "Código Postal"],
    icon: "tax"
  }, {
    slotKey: "ESTADO_CUENTA_MX",
    category: "bank_document",
    documentType: "ESTADO_CUENTA_MX",
    titleKey: "",
    fallbackTitle: "Carátula / Estado de Cuenta Bancario (CLABE)",
    descriptionKey: "",
    fallbackDescription: "Carátula o estado de cuenta bancario corporativo con CLABE interbancaria de 18 dígitos.",
    required: false,
    ocrFields: ["Titular", "RFC", "Banco", "CLABE Interbancaria"],
    icon: "bank"
  }],
  US: [{
    slotKey: "ARTICLES_INC_US",
    category: "business_document",
    documentType: "ARTICLES_INC_US",
    titleKey: "",
    fallbackTitle: "Certificate of Incorporation / Articles of Organization",
    descriptionKey: "",
    fallbackDescription: "State-stamped formation document (Articles of Incorporation or Articles of Organization) or Certificate of Good Standing.",
    required: true,
    ocrFields: ["Legal Entity Name", "State File Number", "State of Formation", "Formation Date"],
    icon: "incorporation"
  }, {
    slotKey: "IRS_EIN_W9_US",
    category: "tax_document",
    documentType: "IRS_EIN_W9_US",
    titleKey: "",
    fallbackTitle: "Form W-9 / EIN Confirmation Letter (CP 575)",
    descriptionKey: "",
    fallbackDescription: "Signed Form W-9 or official EIN assignment confirmation letter.",
    required: true,
    ocrFields: ["Legal Name", "EIN", "Federal Tax Classification", "Registered Address"],
    icon: "tax"
  }, {
    slotKey: "BANK_LETTER_US",
    category: "bank_document",
    documentType: "BANK_LETTER_US",
    titleKey: "",
    fallbackTitle: "Corporate Bank Verification Letter / Statement",
    descriptionKey: "",
    fallbackDescription: "Official bank verification letter or recent corporate account statement.",
    required: false,
    ocrFields: ["Account Holder", "Bank Name", "ABA Routing Number", "Account Number"],
    icon: "bank"
  }],
  WORLD: [{
    slotKey: "CERT_INC_WORLD",
    category: "business_document",
    documentType: "CERT_INC_WORLD",
    titleKey: "verifyBusiness.slotBusinessWorldTitle",
    fallbackTitle: "Certificate of Incorporation / Commercial Registry Extract",
    descriptionKey: "verifyBusiness.slotBusinessWorldDesc",
    fallbackDescription: "Official certificate of incorporation or good standing issued by the local corporate registry.",
    required: true,
    icon: "incorporation"
  }, {
    slotKey: "TAX_CERT_WORLD",
    category: "tax_document",
    documentType: "TAX_CERT_WORLD",
    titleKey: "verifyBusiness.slotTaxWorldTitle",
    fallbackTitle: "Tax Registration Certificate (TIN / VAT)",
    descriptionKey: "verifyBusiness.slotTaxWorldDesc",
    fallbackDescription: "Official tax authority registration certificate showing legal name and tax identification number.",
    required: true,
    icon: "tax"
  }, {
    slotKey: "BANK_LETTER_WORLD",
    category: "bank_document",
    documentType: "BANK_LETTER_WORLD",
    titleKey: "verifyBusiness.slotBankTitle",
    fallbackTitle: "Official Bank Account Certification",
    descriptionKey: "verifyBusiness.slotBankDesc",
    fallbackDescription: "Official bank letter or account certification issued in the company's name within the last 90 days.",
    required: false,
    icon: "bank"
  }]
};
class BusinessDocumentsUploadComponent {
  constructor(session, _el, _transloco) {
    this.session = session;
    this._el = _el;
    this._transloco = _transloco;
    this.activeSlotForUpload = null;
    this.activeCategoryForUpload = "business_document";
    this.dragCategory = null;
    this.uploadProgress = {};
    this.slots = [...COUNTRY_DEFAULT_SLOTS["CO"]];
    this.notListedOnRegistry = false;
    this.expandedNoteSlots = {};
    this.slotDraftReasons = {};
    this.slotDraftNotes = {};
    this.validationAnnouncement = "";
    this.missingDocReasons = [{
      value: "held_by_legal_finance",
      labelKey: "verifyBusiness.reasonHeldByLegalFinance",
      fallback: "Held by Legal / Finance team"
    }, {
      value: "pending_government_issuance",
      labelKey: "verifyBusiness.reasonPendingGov",
      fallback: "Pending government / registry issuance"
    }, {
      value: "engineer_onboarding_first",
      labelKey: "verifyBusiness.reasonEngineerFirst",
      fallback: "Technical integration in progress first"
    }, {
      value: "other",
      labelKey: "verifyBusiness.reasonOther",
      fallback: "Other reason"
    }];
    this.signatoryPoaSlot = SIGNATORY_POA_SLOT;
    this._destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_3__.Subject();
  }
  ngOnInit() {
    this._syncDraftNotesFromSession();
    this.rebuildSlotsForCountry();
    this.session.changed.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.takeUntil)(this._destroy$)).subscribe(() => {
      this._syncDraftNotesFromSession();
      this.rebuildSlotsForCountry();
    });
  }
  ngOnDestroy() {
    this._destroy$.next();
    this._destroy$.complete();
  }
  _syncDraftNotesFromSession() {
    for (const note of this.session.missingDocumentNotes || []) {
      const key = note.documentType || note.category;
      if (!key) continue;
      this.slotDraftReasons[key] = note.reason || "held_by_legal_finance";
      this.slotDraftNotes[key] = note.note || "";
      this.expandedNoteSlots[key] = true;
    }
  }
  get currentCountryName() {
    const code = (this.session.company?.country || "CO").toUpperCase();
    const found = _verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.COUNTRY_JURISDICTIONS.find(j => j.code.toUpperCase() === code || j.countryKey?.toUpperCase() === code || j.name.toUpperCase() === code);
    return found?.countryKey || found?.name || "Colombia";
  }
  get unfulfilledRequestedDocs() {
    return (this.session.requestedDocuments || []).filter(d => !d.fulfilledAt);
  }
  get rejectedActiveDocs() {
    return (this.session.documents || []).filter(d => !d.supersededAt && String(d.status || "").toUpperCase() === "REJECTED");
  }
  get showChangesRequestedBanner() {
    return String(this.session.dossierStatus || "").toUpperCase() === "CHANGES_REQUESTED" || this.unfulfilledRequestedDocs.length > 0 || this.rejectedActiveDocs.length > 0;
  }
  get showSignatoryPoaSlot() {
    const alreadyInMainSlots = this.slots.some(s => s.documentType === "SIGNATORY_POA");
    if (alreadyInMainSlots) return false;
    const hasPoaDoc = this.getDocumentsForSlot(this.signatoryPoaSlot).length > 0;
    const requestedPoa = this.unfulfilledRequestedDocs.some(d => d.documentType === "SIGNATORY_POA");
    return this.notListedOnRegistry || hasPoaDoc || requestedPoa;
  }
  get effectiveRequiredSlots() {
    return this.showSignatoryPoaSlot ? [...this.slots, this.signatoryPoaSlot] : this.slots;
  }
  rebuildSlotsForCountry() {
    const hideBankForTier = Boolean(this.session.flowPolicy?.enableProgressiveTiers);
    if (Array.isArray(this.session.apiDocumentSlots) && this.session.apiDocumentSlots.length > 0) {
      const mapped = [];
      for (const apiSlot of this.session.apiDocumentSlots) {
        if (hideBankForTier && apiSlot.category === "bank_document") continue;
        if (apiSlot.documentType === "SIGNATORY_POA" && apiSlot.conditional) continue;
        mapped.push({
          slotKey: apiSlot.slotKey || apiSlot.documentType || apiSlot.category,
          category: apiSlot.category || "business_document",
          documentType: apiSlot.documentType,
          promptTemplateId: apiSlot.promptTemplateId,
          titleKey: apiSlot.titleKey || "",
          fallbackTitle: apiSlot.title || apiSlot.documentType || apiSlot.category,
          descriptionKey: apiSlot.descriptionKey || "",
          fallbackDescription: apiSlot.description || "",
          required: Boolean(apiSlot.required),
          ocrFields: apiSlot.ocrFields,
          icon: apiSlot.icon || (apiSlot.category === "tax_document" ? "tax" : apiSlot.category === "bank_document" ? "bank" : "incorporation")
        });
      }
      if (mapped.length > 0) {
        this.slots = mapped;
        this._autoEnablePoaIfPresent();
        return;
      }
    }
    const rawCode = (this.session.company?.country || "CO").toUpperCase();
    const foundJurisdiction = _verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.COUNTRY_JURISDICTIONS.find(j => j.code.toUpperCase() === rawCode || j.countryKey?.toUpperCase() === rawCode || j.name.toUpperCase() === rawCode);
    const countryCode = foundJurisdiction?.code || "CO";
    const countryKey = foundJurisdiction?.countryKey || foundJurisdiction?.name || "Colombia";
    const flowDocTypes = Array.isArray(this.session.projectFlow?.business?.documentTypes) ? this.session.projectFlow.business.documentTypes : [];
    const countryBlock = flowDocTypes.find(dt => String(dt?.country || "").toLowerCase() === countryKey.toLowerCase() || String(dt?.country || "").toLowerCase() === countryCode.toLowerCase() || String(dt?.country || "").toLowerCase() === String(foundJurisdiction?.name || "").toLowerCase()) || flowDocTypes.find(dt => String(dt?.country || "") === "World");
    if (countryBlock && Array.isArray(countryBlock.configurations)) {
      const dynamicSlots = [];
      for (const cfg of countryBlock.configurations) {
        if (!cfg?.active) continue;
        const cat = cfg.documentCategory || "business_document";
        if (hideBankForTier && cat === "bank_document") continue;
        const templates = Array.isArray(cfg.documentTemplates) ? cfg.documentTemplates : [];
        for (const entry of templates) {
          const pt = entry?.promptTemplate;
          if (!pt || typeof pt !== "object") continue;
          const dt = pt.documentType && typeof pt.documentType === "object" ? pt.documentType : null;
          const code = dt?.code || pt.documentTypes?.[0] || cat.toUpperCase();
          const name = dt?.name || pt.name || code;
          const fieldsList = Array.isArray(pt.fields) && pt.fields.length > 0 ? pt.fields : Array.isArray(dt?.fields) ? dt.fields : [];
          const fieldNames = fieldsList.slice(0, 5).map(f => f.name || f.mapKey).filter(Boolean);
          dynamicSlots.push({
            slotKey: `${cat}:${code}`,
            category: cat,
            documentType: code,
            promptTemplateId: pt._id,
            titleKey: "",
            fallbackTitle: name,
            descriptionKey: "",
            fallbackDescription: pt.description || (fieldNames.length > 0 ? `Extracción automática OCR: ${fieldNames.join(", ")}.` : "Adjunte el soporte oficial en formato PDF o imagen de alta resolución."),
            required: entry.required === "mandatory",
            ocrFields: fieldNames,
            icon: cat === "tax_document" ? "tax" : cat === "bank_document" ? "bank" : "incorporation"
          });
        }
      }
      if (dynamicSlots.length > 0) {
        this.slots = dynamicSlots;
        this._autoEnablePoaIfPresent();
        return;
      }
    }
    const fallback = COUNTRY_DEFAULT_SLOTS[countryCode] || COUNTRY_DEFAULT_SLOTS["WORLD"] || COUNTRY_DEFAULT_SLOTS["CO"];
    this.slots = fallback.filter(s => !(hideBankForTier && s.category === "bank_document"));
    this._autoEnablePoaIfPresent();
  }
  _autoEnablePoaIfPresent() {
    const hasPoa = this.getDocumentsForSlot(this.signatoryPoaSlot).length > 0;
    const requestedPoa = this.unfulfilledRequestedDocs.some(d => d.documentType === "SIGNATORY_POA");
    if (hasPoa || requestedPoa) {
      this.notListedOnRegistry = true;
    }
  }
  getDocumentsForSlot(slot) {
    return this.session.documents.filter(d => {
      if (d.supersededAt) return false;
      return slot.documentType && d.documentType ? d.documentType === slot.documentType : d.category === slot.category;
    });
  }
  getDocumentsForCategory(category) {
    return this.session.documents.filter(d => !d.supersededAt && d.category === category);
  }
  hasDocumentForSlot(slot) {
    return this.getDocumentsForSlot(slot).some(d => String(d.status || "").toUpperCase() !== "REJECTED");
  }
  isDocRejected(doc) {
    return String(doc.status || "").toUpperCase() === "REJECTED";
  }
  isDocApproved(doc) {
    const st = String(doc.status || "").toUpperCase();
    return st === "APPROVED" || st === "VALIDATED" || st === "VERIFIED";
  }
  hasDocumentForCategory(category) {
    return this.getDocumentsForCategory(category).some(d => !this.isDocRejected(d));
  }
  slotNoteKey(slot) {
    return slot.documentType || slot.category;
  }
  isNoteExpanded(slot) {
    return Boolean(this.expandedNoteSlots[this.slotNoteKey(slot)]);
  }
  toggleSlotNote(slot) {
    const key = this.slotNoteKey(slot);
    const next = !this.expandedNoteSlots[key];
    this.expandedNoteSlots[key] = next;
    if (next) {
      if (!this.slotDraftReasons[key]) {
        this.slotDraftReasons[key] = "held_by_legal_finance";
      }
      this.syncSlotNoteToSession(slot);
    } else {
      this.session.missingDocumentNotes = this.session.missingDocumentNotes.filter(n => (n.documentType || n.category) !== key);
      delete this.slotDraftNotes[key];
    }
  }
  syncSlotNoteToSession(slot) {
    const key = this.slotNoteKey(slot);
    const reason = this.slotDraftReasons[key] || "held_by_legal_finance";
    const note = (this.slotDraftNotes[key] || "").trim();
    const nextNotes = this.session.missingDocumentNotes.filter(n => (n.documentType || n.category) !== key);
    nextNotes.push({
      category: slot.category,
      documentType: slot.documentType,
      reason,
      note,
      addedAt: new Date().toISOString()
    });
    this.session.missingDocumentNotes = nextNotes;
  }
  canProceed() {
    return (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.canProceedFromDocuments)(this.session.documents, this.effectiveRequiredSlots, {
      allowPartialSubmissionWithNotes: this.session.flowPolicy?.allowPartialSubmissionWithNotes
    });
  }
  triggerUpload(categoryOrSlot) {
    if (typeof categoryOrSlot === "string") {
      this.activeCategoryForUpload = categoryOrSlot;
      this.activeSlotForUpload = this.effectiveRequiredSlots.find(s => s.category === categoryOrSlot) || null;
    } else {
      this.activeSlotForUpload = categoryOrSlot;
      this.activeCategoryForUpload = categoryOrSlot.category;
    }
    if (this.fileInput?.nativeElement) {
      this.fileInput.nativeElement.value = "";
      this.fileInput.nativeElement.click();
    }
  }
  onFileSelected(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (file) {
      this._processFile(file, this.activeCategoryForUpload, this.activeSlotForUpload || undefined);
    }
  }
  onDragOver(event, categoryOrKey) {
    event.preventDefault();
    event.stopPropagation();
    this.dragCategory = categoryOrKey;
  }
  onDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    this.dragCategory = null;
  }
  onFileDrop(event, categoryOrSlot) {
    event.preventDefault();
    event.stopPropagation();
    this.dragCategory = null;
    const file = event.dataTransfer?.files?.[0];
    if (file) {
      if (typeof categoryOrSlot === "string") {
        const slot = this.effectiveRequiredSlots.find(s => s.category === categoryOrSlot);
        this._processFile(file, categoryOrSlot, slot);
      } else {
        this._processFile(file, categoryOrSlot.category, categoryOrSlot);
      }
    }
  }
  _processFile(file, category, slot) {
    if (file.size > 25 * 1024 * 1024) {
      this.session.error = this._transloco.translate("verifyBusiness.fileTooLargeError") || "El archivo seleccionado supera el límite máximo permitido de 25 MB.";
      return;
    }
    const progressKey = slot?.slotKey || category;
    this.uploadProgress[progressKey] = true;
    this.uploadProgress[category] = true;
    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result || "");
      const base64 = raw.replace(/^data:.*;base64,/, "");
      this.session.uploadDocument(category, file, base64, {
        documentType: slot?.documentType,
        documentTypeName: slot?.fallbackTitle,
        promptTemplateId: slot?.promptTemplateId
      }).subscribe({
        next: () => {
          this.uploadProgress[progressKey] = false;
          this.uploadProgress[category] = false;
        },
        error: () => {
          this.uploadProgress[progressKey] = false;
          this.uploadProgress[category] = false;
        }
      });
    };
    reader.readAsDataURL(file);
  }
  removeDoc(doc) {
    const idx = this.session.documents.indexOf(doc);
    if (idx >= 0) {
      this.session.removeDocument(idx);
    }
  }
  formatFileSize(bytes) {
    if (!bytes) return "";
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }
  next() {
    if (this.session.busy) return;
    this.session.error = null;
    if (!this.canProceed()) {
      const msg = this._transloco.translate("verifyBusiness.errMissingRequiredDocs") || "Please upload all required corporate documents before continuing.";
      this.session.error = msg;
      this.validationAnnouncement = "";
      setTimeout(() => {
        this.validationAnnouncement = msg;
        const firstMissingSlot = this.effectiveRequiredSlots.find(s => s.required && !this.hasDocumentForSlot(s));
        if (firstMissingSlot) {
          const trigger = this._el.nativeElement.querySelector(`[data-slot-key="${firstMissingSlot.slotKey}"] .dropzone-trigger`);
          trigger?.focus();
        }
      }, 0);
      return;
    }
    this.validationAnnouncement = "";
    const hasNotesToSave = this.session.flowPolicy?.allowPartialSubmissionWithNotes || this.session.missingDocumentNotes.length > 0 || Boolean(this.session.submissionNotes?.trim());
    if (hasNotesToSave) {
      this.session.saveDocumentNotes(this.session.missingDocumentNotes, this.session.submissionNotes).subscribe(ok => {
        if (ok) {
          this.session.goTo("representatives");
        }
      });
    } else {
      this.session.goTo("representatives");
    }
  }
  back() {
    this.session.goTo("company");
  }
  static #_ = this.ɵfac = function BusinessDocumentsUploadComponent_Factory(t) {
    return new (t || BusinessDocumentsUploadComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__.VerifyBusinessSessionService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ElementRef), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_5__.TranslocoService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: BusinessDocumentsUploadComponent,
    selectors: [["business-documents-upload"]],
    viewQuery: function BusinessDocumentsUploadComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.fileInput = _t.first);
      }
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "docs-upload-wrap"], ["aria-live", "polite", "role", "status", 1, "visually-hidden"], [1, "section-head"], [1, "step-badge"], ["tabindex", "-1", 1, "title"], [1, "subtitle"], ["type", "file", "accept", ".pdf,image/png,image/jpeg,image/jpg", 1, "hidden-file-input", 3, "change"], ["fileInput", ""], ["class", "changes-requested-banner", "role", "status", 4, "ngIf"], ["class", "error-banner", "role", "alert", 4, "ngIf"], [1, "slots-list"], ["class", "slot-card", 3, "is-completed", "drag-over", 4, "ngFor", "ngForOf"], [1, "poa-toggle-card"], ["for", "signatory-poa-toggle", 1, "poa-toggle-label"], ["id", "signatory-poa-toggle", "type", "checkbox", "name", "notListedOnRegistry", "aria-controls", "signatory-poa-slot", 3, "ngModel", "ngModelChange"], ["id", "signatory-poa-slot", "class", "slot-card", 3, "is-completed", "drag-over", 4, "ngIf"], ["class", "global-notes-card", 4, "ngIf"], [1, "actions"], ["type", "button", "enterkeyhint", "previous", 1, "secondary-btn", 3, "click"], ["type", "button", "enterkeyhint", "next", 1, "primary-btn", 3, "disabled", "click"], ["role", "status", 1, "changes-requested-banner"], [1, "changes-head"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "error-icon"], ["d", "M12 9v4m0 4h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], [1, "changes-desc"], ["class", "changes-list", 4, "ngIf"], [1, "changes-list"], [4, "ngFor", "ngForOf"], [4, "ngIf"], ["role", "alert", 1, "error-banner"], [1, "slot-card"], [1, "slot-header"], [1, "slot-meta"], [1, "slot-title-row"], [1, "slot-title"], ["class", "optional-badge", "style", "font-family: monospace", 4, "ngIf"], ["class", "required-badge", 4, "ngIf"], ["class", "optional-badge", 4, "ngIf"], [1, "slot-desc"], [1, "slot-status-indicator"], ["class", "status-pill ok", 4, "ngIf"], ["class", "status-pill pending", 4, "ngIf"], ["class", "uploaded-files-list", 4, "ngIf"], ["type", "button", 1, "dropzone", "dropzone-trigger", 3, "dragover", "dragleave", "drop", "click"], ["class", "upload-loader", 4, "ngIf"], ["class", "dropzone-content", 4, "ngIf"], ["class", "slot-note-wrap", 4, "ngIf"], [1, "optional-badge", 2, "font-family", "monospace"], [1, "required-badge"], [1, "optional-badge"], [1, "status-pill", "ok"], ["viewBox", "0 0 20 20", "fill", "currentColor", "aria-hidden", "true", 1, "check-icon"], ["fill-rule", "evenodd", "d", "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z", "clip-rule", "evenodd"], [1, "status-pill", "pending"], [1, "uploaded-files-list"], ["class", "file-chip", 3, "is-rejected", 4, "ngFor", "ngForOf"], [1, "file-chip"], ["aria-hidden", "true", 1, "file-chip-icon"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"], ["points", "14 2 14 8 20 8"], [1, "file-chip-info"], [1, "file-name-row"], [1, "file-name", 3, "title"], ["class", "doc-status-badge rejected", 4, "ngIf"], ["class", "doc-status-badge approved", 4, "ngIf"], ["class", "file-size", 4, "ngIf"], ["class", "doc-rejection-reason", 4, "ngIf"], ["type", "button", 1, "file-remove-btn", 3, "title", "click"], [1, "doc-status-badge", "rejected"], [1, "doc-status-badge", "approved"], [1, "file-size"], [1, "doc-rejection-reason"], [1, "upload-loader"], ["aria-hidden", "true", 1, "spinner-small"], [1, "dropzone-content"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "aria-hidden", "true", 1, "upload-icon"], ["d", "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"], ["points", "17 8 12 3 7 8"], ["x1", "12", "y1", "3", "x2", "12", "y2", "15"], [1, "dropzone-text"], [1, "dropzone-hint"], [1, "slot-note-wrap"], ["type", "button", 1, "note-toggle-btn", 3, "click"], ["class", "slot-note-panel", 3, "id", 4, "ngIf"], [1, "slot-note-panel", 3, "id"], [1, "note-field-label", 3, "for"], [1, "note-select", 3, "id", "ngModel", "name", "ngModelChange"], [3, "value", 4, "ngFor", "ngForOf"], ["rows", "2", 1, "note-textarea", 3, "id", "ngModel", "name", "placeholder", "ngModelChange"], [3, "value"], ["id", "signatory-poa-slot", 1, "slot-card"], ["type", "button", 1, "file-remove-btn", 3, "click"], [1, "global-notes-card"], ["for", "global-submission-notes", 1, "note-field-label"], ["id", "global-submission-notes", "rows", "3", "name", "submissionNotes", 1, "note-textarea", 3, "ngModel", "placeholder", "ngModelChange"]],
    template: function BusinessDocumentsUploadComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](0, BusinessDocumentsUploadComponent_ng_container_0_Template, 30, 16, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_7__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.CheckboxControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgModel, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_5__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_5__.TranslocoDirective],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n\n.docs-upload-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n\n.section-head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.step-badge[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  padding: 4px 10px;\n  border-radius: 9999px;\n  background: rgba(127, 127, 127, 0.12);\n  color: var(--style-ink, var(--title, #0e0f0c));\n}\n\n.title[_ngcontent-%COMP%] {\n  font-family: var(--style-display, \"Inter\", sans-serif);\n  font-size: 24px;\n  font-weight: var(--style-display-weight, 700);\n  letter-spacing: var(--style-display-tracking, -0.02em);\n  line-height: var(--style-display-line, 1.15);\n  color: var(--style-ink, var(--title, #0e0f0c));\n  margin: 0;\n}\n\n.subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.45;\n  color: var(--style-body, var(--body, #454745));\n  margin: 0;\n}\n\n.hidden-file-input[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #dc2626;\n  font-size: 13.5px;\n  font-weight: 500;\n}\n\n.error-icon[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n\n.slots-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.slot-card[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.25));\n  border-radius: var(--style-radius-input, 14px);\n  padding: 18px;\n  background: var(--style-input-bg, #ffffff);\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n  transition: border-color 0.15s ease, box-shadow 0.15s ease;\n}\n\n.slot-card.is-completed[_ngcontent-%COMP%] {\n  border-color: rgba(34, 197, 94, 0.45);\n}\n\n.slot-card.drag-over[_ngcontent-%COMP%] {\n  border-color: var(--style-cta, #1c6cff);\n  background: rgba(127, 127, 127, 0.08);\n}\n\n.slot-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  gap: 12px;\n}\n\n.slot-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  flex: 1;\n}\n\n.slot-title-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.slot-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: var(--style-ink, var(--title));\n}\n\n.required-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  padding: 2px 7px;\n  border-radius: 4px;\n  background: rgba(239, 68, 68, 0.12);\n  color: #ef4444;\n}\n\n.optional-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  text-transform: uppercase;\n  padding: 2px 7px;\n  border-radius: 4px;\n  background: rgba(127, 127, 127, 0.12);\n  color: var(--style-body, #6a6c6a);\n}\n\n.slot-desc[_ngcontent-%COMP%] {\n  font-size: 13px;\n  line-height: 1.4;\n  color: var(--style-body, #6a6c6a);\n  margin: 0;\n}\n\n.slot-status-indicator[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n}\n\n.status-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 9999px;\n}\n\n.status-pill.ok[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.15);\n  color: #16a34a;\n}\n\n.status-pill.pending[_ngcontent-%COMP%] {\n  background: rgba(127, 127, 127, 0.1);\n  color: var(--style-body, #6a6c6a);\n}\n\n.check-icon[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n}\n\n.uploaded-files-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.file-chip[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 12px;\n  background: rgba(127, 127, 127, 0.08);\n  border-radius: 8px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.15));\n}\n\n.file-chip-icon[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  color: var(--style-ink, var(--title));\n  flex-shrink: 0;\n}\n\n.file-chip-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n}\n\n.file-chip-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n  min-width: 0;\n}\n\n.file-name[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.file-size[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--style-body, #6a6c6a);\n}\n\n.file-remove-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  font-size: 20px;\n  line-height: 1;\n  color: #ef4444;\n  cursor: pointer;\n  padding: 2px 6px;\n  border-radius: 4px;\n}\n\n.file-remove-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n\n.dropzone[_ngcontent-%COMP%] {\n  width: 100%;\n  font: inherit;\n  border: 1.5px dashed var(--style-line, rgba(127, 127, 127, 0.35));\n  border-radius: 10px;\n  padding: 16px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  background: rgba(127, 127, 127, 0.03);\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n\n.dropzone[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--style-cta, #1c6cff);\n  outline-offset: 2px;\n}\n\n.title[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n\n.visually-hidden[_ngcontent-%COMP%]:where(:not(:focus-within, [_ngcontent-%COMP%]:active)) {\n  position: absolute !important;\n  clip-path: inset(50%) !important;\n  overflow: hidden !important;\n  width: 1px !important;\n  height: 1px !important;\n  margin: -1px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  white-space: nowrap !important;\n}\n\n.changes-requested-banner[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: rgba(245, 158, 11, 0.12);\n  border: 1px solid rgba(245, 158, 11, 0.4);\n  color: #92400e;\n  font-size: 13.5px;\n}\n\n.changes-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.changes-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  line-height: 1.4;\n}\n\n.changes-list[_ngcontent-%COMP%] {\n  margin: 0;\n  padding-inline-start: 18px;\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.file-chip.is-rejected[_ngcontent-%COMP%] {\n  border-color: rgba(239, 68, 68, 0.45);\n  background: rgba(239, 68, 68, 0.06);\n}\n\n.file-name-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.doc-status-badge[_ngcontent-%COMP%] {\n  font-size: 10.5px;\n  font-weight: 700;\n  text-transform: uppercase;\n  padding: 2px 6px;\n  border-radius: 4px;\n}\n\n.doc-status-badge.rejected[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.14);\n  color: #dc2626;\n}\n\n.doc-status-badge.approved[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.15);\n  color: #16a34a;\n}\n\n.doc-rejection-reason[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #dc2626;\n}\n\n.slot-note-wrap[_ngcontent-%COMP%], .global-notes-card[_ngcontent-%COMP%], .poa-toggle-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.poa-toggle-card[_ngcontent-%COMP%], .global-notes-card[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.25));\n  border-radius: var(--style-radius-input, 12px);\n  background: var(--style-input-bg, rgba(127, 127, 127, 0.03));\n}\n\n.poa-toggle-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n  cursor: pointer;\n}\n\n.note-toggle-btn[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  background: none;\n  border: 0;\n  padding: 4px 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--style-cta, #1c6cff);\n  text-decoration: underline;\n  cursor: pointer;\n}\n\n.slot-note-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 12px;\n  border-radius: 10px;\n  background: rgba(127, 127, 127, 0.05);\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.2));\n}\n\n.note-field-label[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n}\n\n.note-select[_ngcontent-%COMP%], .note-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  box-sizing: border-box;\n  padding: 8px 12px;\n  border-radius: 8px;\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.3));\n  background: var(--style-input-bg, #ffffff);\n  color: var(--style-ink, var(--title));\n  font: inherit;\n  font-size: 13.5px;\n}\n\n.note-select[_ngcontent-%COMP%] {\n  appearance: none !important;\n  cursor: pointer;\n  padding-right: 34px;\n  padding-inline-end: 34px;\n  background-color: var(--style-input-bg, #ffffff);\n  background-image: url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E\");\n  background-position: right 10px center;\n  background-repeat: no-repeat;\n  background-size: 15px 15px;\n}\n.note-select[_ngcontent-%COMP%]::picker-icon {\n  display: none !important;\n}\n.note-select[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n\n.note-textarea[_ngcontent-%COMP%] {\n  resize: vertical;\n}\n\n.dropzone[_ngcontent-%COMP%]:hover {\n  background: rgba(127, 127, 127, 0.07);\n  border-color: var(--style-cta, #1c6cff);\n}\n\n.dropzone-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n}\n\n.upload-icon[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n  color: var(--style-ink, var(--title));\n}\n\n.dropzone-text[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  color: var(--style-ink, var(--title));\n  margin: 0;\n}\n\n.dropzone-hint[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  color: var(--style-body, #6a6c6a);\n}\n\n.upload-loader[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13.5px;\n  color: var(--style-ink, var(--title));\n}\n\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-top: 10px;\n  gap: 12px;\n}\n\n.primary-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 48px;\n  padding: var(--style-cta-pad, 12px 28px);\n  border-radius: var(--style-radius-button, 9999px);\n  border: var(--style-cta-border, 0);\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: var(--style-cta-size, 15px);\n  font-weight: var(--style-cta-weight, 600);\n  box-shadow: var(--style-cta-shadow, none);\n  cursor: pointer;\n  transition: transform 0.12s ease, opacity 0.15s ease;\n}\n\n.primary-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  opacity: 0.92;\n  transform: translateY(-1px);\n}\n\n.primary-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n\n.secondary-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: var(--style-secondary-border, 1px solid var(--style-line, #ccd1da));\n  color: var(--style-ink, var(--title));\n  min-height: 48px;\n  padding: 12px 20px;\n  border-radius: var(--style-secondary-radius, var(--style-radius-button, 9999px));\n  font-size: 14.5px;\n  font-weight: 600;\n  cursor: pointer;\n  -webkit-text-decoration: var(--style-secondary-decoration, none);\n          text-decoration: var(--style-secondary-decoration, none);\n}\n\n.secondary-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(127, 127, 127, 0.08);\n}\n\n.spinner-small[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border: 2px solid currentColor;\n  border-top-color: transparent;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (max-width: 639px) {\n  .title[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .actions[_ngcontent-%COMP%]   .primary-btn[_ngcontent-%COMP%], .actions[_ngcontent-%COMP%]   .secondary-btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"]
  });
}


/***/ }),

/***/ 17274:
/*!*********************************************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/components/business-rep-kyc-modal.component.ts ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BusinessRepKycModalComponent: () => (/* binding */ BusinessRepKycModalComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var qrcode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! qrcode */ 68314);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../verify-business-session.service */ 22100);







const _c0 = ["kycDialog"];
const _c1 = ["qrCanvas"];
function BusinessRepKycModalComponent_ng_container_0_p_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate4"](" ", ctx_r3.rep.firstName, " ", ctx_r3.rep.lastName, " \u2022 ", ctx_r3.rep.documentType, ": ", ctx_r3.rep.documentNumber, " ");
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 11)(1, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "svg", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "polyline", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "h2", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepKycModalComponent_ng_container_0_div_10_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r7);
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r6.close());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.kycVerifiedSuccess") || "\u00A1Identidad Verificada con \u00C9xito!");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.kycVerifiedSuccessDesc") || "La prueba biom\u00E9trica y el documento de identidad fueron validados satisfactoriamente.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.continue") || "Volver al Registro", " ");
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 29)(1, "p", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "canvas", 32, 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](7, "input", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "button", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepKycModalComponent_ng_container_0_div_11_div_8_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r14);
      const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r13.copyLink());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.qrInstructions") || "Escanee el c\u00F3digo QR con la c\u00E1mara de su tel\u00E9fono inteligente para capturar su documento y realizar la prueba de vida facial.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", ctx_r9.repKycUrl);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", t_r1("verifyBusiness.repKycTitle") || "Verification link");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r9.linkCopied ? t_r1("verifyBusiness.copied") || "Copiado!" : t_r1("verifyBusiness.copy") || "Copiar", " ");
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 37)(1, "p", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "svg", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "rect", 40)(6, "line", 41)(7, "line", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepKycModalComponent_ng_container_0_div_11_div_9_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r17);
      const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r16.openInlineWindow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.inlineInstructions") || "Abra el flujo biom\u00E9trico en una ventana dedicada para escanear su documento de identidad y selfie con la c\u00E1mara de este equipo.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.launchBiometrics") || "Iniciar Captura Biom\u00E9trica", " \u2192 ");
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_4_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "...");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_4_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.inviteSent") || "Sent", " \u2713 ");
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_4_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.sendEmail") || "Enviar Correo", " ");
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 47)(1, "div", 48)(2, "span", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "button", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_4_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r28);
      const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r27.sendInvite("email"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](7, BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_4_ng_container_7_Template, 2, 0, "ng-container", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_4_ng_container_8_Template, 2, 1, "ng-container", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_4_ng_container_9_Template, 2, 1, "ng-container", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.emailLabel") || "Correo Electr\u00F3nico");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r19.rep == null ? null : ctx_r19.rep.email);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r19.sendingChannel !== null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r19.sendingChannel === "email");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r19.sendingChannel !== "email" && ctx_r19.inviteSent && ctx_r19.lastSentChannel === "email");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r19.sendingChannel !== "email" && !(ctx_r19.inviteSent && ctx_r19.lastSentChannel === "email"));
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_5_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "...");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_5_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.inviteSent") || "Sent", " \u2713 ");
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_5_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.sendSms") || "Enviar SMS", " ");
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 47)(1, "div", 48)(2, "span", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "button", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_5_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r36);
      const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r35.sendInvite("sms"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](7, BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_5_ng_container_7_Template, 2, 0, "ng-container", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_5_ng_container_8_Template, 2, 1, "ng-container", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_5_ng_container_9_Template, 2, 1, "ng-container", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.smsLabel") || "Mensaje SMS / WhatsApp");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r20.rep == null ? null : ctx_r20.rep.phone);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r20.sendingChannel !== null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r20.sendingChannel === "sms");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r20.sendingChannel !== "sms" && ctx_r20.inviteSent && ctx_r20.lastSentChannel === "sms");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r20.sendingChannel !== "sms" && !(ctx_r20.inviteSent && ctx_r20.lastSentChannel === "sms"));
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 53)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("\u2713 ", t_r1("verifyBusiness.inviteDispatchedSuccess") || "\u00A1Enlace de verificaci\u00F3n enviado satisfactoriamente!", "");
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 43)(1, "p", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_4_Template, 10, 6, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](5, BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_5_Template, 10, 6, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](6, BusinessRepKycModalComponent_ng_container_0_div_11_div_10_div_6_Template, 3, 1, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.dispatchInstructions") || "Env\u00EDe un enlace seguro de verificaci\u00F3n directamente al correo o tel\u00E9fono del representante.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r11.rep == null ? null : ctx_r11.rep.email);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r11.rep == null ? null : ctx_r11.rep.phone);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r11.inviteSent);
  }
}
function BusinessRepKycModalComponent_ng_container_0_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r41 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 18)(1, "div", 19)(2, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepKycModalComponent_ng_container_0_div_11_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r41);
      const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r40.activeTab = "qr");
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "button", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepKycModalComponent_ng_container_0_div_11_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r41);
      const ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r42.activeTab = "inline");
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "button", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepKycModalComponent_ng_container_0_div_11_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r41);
      const ctx_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r43.activeTab = "sms");
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, BusinessRepKycModalComponent_ng_container_0_div_11_div_8_Template, 10, 4, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, BusinessRepKycModalComponent_ng_container_0_div_11_div_9_Template, 10, 2, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, BusinessRepKycModalComponent_ng_container_0_div_11_div_10_Template, 7, 4, "div", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](12, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", t_r1("verifyBusiness.kycMethodsLabel") || "Verification methods");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("active", ctx_r5.activeTab === "qr");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-selected", ctx_r5.activeTab === "qr");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.tabQr") || "C\u00F3digo QR M\u00F3vil", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("active", ctx_r5.activeTab === "inline");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-selected", ctx_r5.activeTab === "inline");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.tabInline") || "Este Dispositivo", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("active", ctx_r5.activeTab === "sms");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-selected", ctx_r5.activeTab === "sms");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.tabDispatch") || "SMS / Correo", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r5.activeTab === "qr");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r5.activeTab === "inline");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r5.activeTab === "sms");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.waitingBiometrics") || "Esperando confirmaci\u00F3n biom\u00E9trica en tiempo real...", " ");
  }
}
function BusinessRepKycModalComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r46 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "dialog", 1, 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("cancel", function BusinessRepKycModalComponent_ng_container_0_Template_dialog_cancel_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r46);
      const ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r45.onDialogCancel($event));
    })("close", function BusinessRepKycModalComponent_ng_container_0_Template_dialog_close_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r46);
      const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r47.onDialogClose());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "header", 3)(4, "div", 4)(5, "h1", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](7, BusinessRepKycModalComponent_ng_container_0_p_7_Template, 2, 4, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "button", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepKycModalComponent_ng_container_0_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r46);
      const ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r48.close());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, BusinessRepKycModalComponent_ng_container_0_div_10_Template, 10, 3, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, BusinessRepKycModalComponent_ng_container_0_div_11_Template, 15, 17, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.repKycTitle") || "Verificaci\u00F3n de Identidad del Representante", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.rep);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", t_r1("verifyBusiness.closeModal") || "Close");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (ctx_r0.rep == null ? null : ctx_r0.rep.kycStatus) === "COMPLETED");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", (ctx_r0.rep == null ? null : ctx_r0.rep.kycStatus) !== "COMPLETED");
  }
}
class BusinessRepKycModalComponent {
  constructor(session, _cdr) {
    this.session = session;
    this._cdr = _cdr;
    this.activeTab = "qr";
    this.linkCopied = false;
    this.inviteSent = false;
    this.sendingChannel = null;
    this.lastSentChannel = null;
    this._renderedQrUrl = "";
    this._renderedQrCanvas = null;
  }
  ngOnInit() {
    if (this.session.activeRepForKyc) {
      this.session.startPollingRepKyc();
    }
  }
  ngAfterViewInit() {
    const dialog = this.kycDialog?.nativeElement;
    if (dialog && !dialog.open && typeof dialog.showModal === "function") {
      dialog.showModal();
    }
  }
  ngAfterViewChecked() {
    const canvasEl = this.qrCanvas?.nativeElement;
    if (this.activeTab === "qr" && canvasEl) {
      const url = this.repKycUrl;
      if (this._renderedQrUrl !== url || this._renderedQrCanvas !== canvasEl) {
        this._renderedQrUrl = url;
        this._renderedQrCanvas = canvasEl;
        void qrcode__WEBPACK_IMPORTED_MODULE_0__.toCanvas(canvasEl, url, {
          width: 200,
          margin: 1,
          color: {
            dark: "#0e0f0c",
            light: "#ffffff"
          }
        });
      }
    }
  }
  ngOnDestroy() {
    const dialog = this.kycDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    this.session.stopPolling();
  }
  get rep() {
    return this.session.activeRepForKyc;
  }
  get repKycUrl() {
    const repToken = this.rep?.kycToken || this.rep?.kycAppRegistration || this.rep?._id || this.session.token || "";
    return `${window.location.origin}/verify/${this.session.projectId}?token=${encodeURIComponent(repToken)}&rep=1&handoff=1`;
  }
  copyLink() {
    navigator.clipboard.writeText(this.repKycUrl).then(() => {
      this.linkCopied = true;
      this._cdr.detectChanges();
      setTimeout(() => {
        this.linkCopied = false;
        this._cdr.detectChanges();
      }, 3000);
    });
  }
  sendInvite(channel) {
    if (!this.rep || this.sendingChannel) return;
    this.sendingChannel = channel;
    this.inviteSent = false;
    this._cdr.detectChanges();
    this.session.dispatchRepInvite(this.rep, channel).subscribe({
      next: ok => {
        this.sendingChannel = null;
        if (ok) {
          this.inviteSent = true;
          this.lastSentChannel = channel;
          this._cdr.detectChanges();
          setTimeout(() => {
            this.inviteSent = false;
            this._cdr.detectChanges();
          }, 5000);
        } else {
          this._cdr.detectChanges();
        }
      },
      error: () => {
        this.sendingChannel = null;
        this._cdr.detectChanges();
      }
    });
  }
  openInlineWindow() {
    window.open(this.repKycUrl, "_blank", "width=480,height=720");
  }
  onDialogCancel(_event) {
    // Native Esc closes the dialog and fires 'close'; state syncs in onDialogClose
  }
  onDialogClose() {
    if (this.session.kycModalOpen) {
      this.session.closeKycModal();
    }
  }
  close() {
    const dialog = this.kycDialog?.nativeElement;
    if (dialog?.open) {
      dialog.close();
    }
    if (this.session.kycModalOpen) {
      this.session.closeKycModal();
    }
  }
  static #_ = this.ɵfac = function BusinessRepKycModalComponent_Factory(t) {
    return new (t || BusinessRepKycModalComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__.VerifyBusinessSessionService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_2__.ChangeDetectorRef));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: BusinessRepKycModalComponent,
    selectors: [["business-rep-kyc-modal"]],
    viewQuery: function BusinessRepKycModalComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c1, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.kycDialog = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.qrCanvas = _t.first);
      }
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], ["aria-labelledby", "kyc-modal-title", 1, "kyc-dialog", 3, "cancel", "close"], ["kycDialog", ""], [1, "modal-header"], [1, "modal-title-wrap"], ["id", "kyc-modal-title", 1, "modal-title"], ["class", "modal-subtitle", 4, "ngIf"], ["type", "button", 1, "modal-close-btn", 3, "click"], ["class", "kyc-success-panel", 4, "ngIf"], ["class", "modal-body", 4, "ngIf"], [1, "modal-subtitle"], [1, "kyc-success-panel"], ["aria-hidden", "true", 1, "success-icon-wrap"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", 1, "success-icon"], ["points", "20 6 9 17 4 12"], [1, "success-title"], [1, "success-desc"], ["type", "button", 1, "primary-btn", 3, "click"], [1, "modal-body"], ["role", "tablist", 1, "tabs-nav"], ["type", "button", "role", "tab", "id", "kyc-tab-qr", 1, "tab-btn", 3, "click"], ["type", "button", "role", "tab", "id", "kyc-tab-inline", 1, "tab-btn", 3, "click"], ["type", "button", "role", "tab", "id", "kyc-tab-sms", 1, "tab-btn", 3, "click"], ["role", "tabpanel", "aria-labelledby", "kyc-tab-qr", "class", "tab-pane qr-pane", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "kyc-tab-inline", "class", "tab-pane inline-pane", 4, "ngIf"], ["role", "tabpanel", "aria-labelledby", "kyc-tab-sms", "class", "tab-pane dispatch-pane", 4, "ngIf"], ["role", "status", 1, "polling-indicator"], ["aria-hidden", "true", 1, "pulsing-dot"], [1, "polling-text"], ["role", "tabpanel", "aria-labelledby", "kyc-tab-qr", 1, "tab-pane", "qr-pane"], [1, "instruction-text"], [1, "qr-canvas-box"], [1, "qr-canvas"], ["qrCanvas", ""], [1, "link-copy-box"], ["type", "text", "readonly", "", 1, "link-input", 3, "value"], ["type", "button", 1, "copy-btn", 3, "click"], ["role", "tabpanel", "aria-labelledby", "kyc-tab-inline", 1, "tab-pane", "inline-pane"], [1, "inline-cta-box"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "aria-hidden", "true", 1, "inline-icon"], ["x", "2", "y", "3", "width", "20", "height", "14", "rx", "2", "ry", "2"], ["x1", "8", "y1", "21", "x2", "16", "y2", "21"], ["x1", "12", "y1", "17", "x2", "12", "y2", "21"], ["role", "tabpanel", "aria-labelledby", "kyc-tab-sms", 1, "tab-pane", "dispatch-pane"], [1, "dispatch-options"], ["class", "dispatch-item", 4, "ngIf"], ["class", "invite-sent-alert", "role", "status", 4, "ngIf"], [1, "dispatch-item"], [1, "dispatch-info"], [1, "dispatch-channel"], [1, "dispatch-val"], ["type", "button", 1, "dispatch-btn", 3, "disabled", "click"], [4, "ngIf"], ["role", "status", 1, "invite-sent-alert"]],
    template: function BusinessRepKycModalComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](0, BusinessRepKycModalComponent_ng_container_0_Template, 12, 5, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_4__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_4__.TranslocoDirective],
    styles: ["[_nghost-%COMP%] {\n  display: contents;\n}\n\ndialog.kyc-dialog[_ngcontent-%COMP%] {\n  padding: 0;\n  width: min(480px, 100vw - 32px);\n  max-width: 480px;\n  max-height: calc(100dvh - 32px);\n  margin: auto;\n  background: var(--style-card, #ffffff);\n  color: var(--style-ink, var(--title, #0e0f0c));\n  border-radius: var(--style-radius-card, 24px);\n  border: var(--style-card-border, 1px solid rgba(127, 127, 127, 0.2));\n  box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);\n  overflow: auto;\n}\n\ndialog.kyc-dialog[open][_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  animation: _ngcontent-%COMP%_popIn 0.2s cubic-bezier(0.16, 1, 0.3, 1);\n}\n\ndialog.kyc-dialog[_ngcontent-%COMP%]:modal {\n  overscroll-behavior: contain;\n}\n\ndialog.kyc-dialog[_ngcontent-%COMP%]::backdrop {\n  background: rgba(0, 0, 0, 0.65);\n  -webkit-backdrop-filter: blur(4px);\n          backdrop-filter: blur(4px);\n  overflow: hidden;\n  overscroll-behavior: contain;\n}\n\n@keyframes _ngcontent-%COMP%_popIn {\n  from {\n    opacity: 0;\n    transform: scale(0.96);\n  }\n  to {\n    opacity: 1;\n    transform: scale(1);\n  }\n}\n.modal-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: flex-start;\n  padding: 20px 24px 16px;\n  border-bottom: 1px solid var(--style-line, rgba(127, 127, 127, 0.15));\n}\n\n.modal-title-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.modal-title[_ngcontent-%COMP%] {\n  font-family: var(--style-display, \"Inter\", sans-serif);\n  font-size: 17px;\n  font-weight: 700;\n  color: var(--style-ink, var(--title, #0e0f0c));\n  margin: 0;\n}\n\n.modal-subtitle[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--style-body, #6a6c6a);\n  margin: 0;\n}\n\n.modal-close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  font-size: 26px;\n  line-height: 1;\n  color: var(--style-body, #6a6c6a);\n  cursor: pointer;\n  padding: 0 4px;\n}\n\n.modal-body[_ngcontent-%COMP%] {\n  padding: 20px 24px;\n  display: flex;\n  flex-direction: column;\n  gap: 18px;\n}\n\n.tabs-nav[_ngcontent-%COMP%] {\n  display: flex;\n  background: rgba(127, 127, 127, 0.1);\n  border-radius: 10px;\n  padding: 4px;\n  gap: 4px;\n}\n\n.tab-btn[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 1;\n  background: none;\n  border: 0;\n  padding: 8px 12px;\n  font-size: 12.5px;\n  font-weight: 600;\n  border-radius: 7px;\n  cursor: pointer;\n  color: var(--style-body, #6a6c6a);\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n\n.tab-btn.active[_ngcontent-%COMP%], .tab-btn[aria-selected=true][_ngcontent-%COMP%] {\n  background: var(--style-card, #ffffff);\n  color: var(--style-ink, var(--title));\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.08);\n}\n\n.tab-btn[aria-selected=true][_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  inset: auto 12px 2px;\n  border-block-end: 2px solid var(--style-cta, #1c6cff);\n}\n\n.tab-pane[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  align-items: center;\n  text-align: center;\n}\n\n.instruction-text[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  line-height: 1.45;\n  color: var(--style-body, #454745);\n  margin: 0;\n}\n\n.qr-canvas-box[_ngcontent-%COMP%] {\n  padding: 12px;\n  background: #ffffff;\n  border-radius: 16px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.2));\n  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);\n  display: grid;\n  place-content: center;\n  min-inline-size: 200px;\n  min-block-size: 200px;\n}\n\n.qr-canvas[_ngcontent-%COMP%] {\n  display: block;\n  aspect-ratio: 1/1;\n}\n\n.link-copy-box[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  gap: 8px;\n}\n\n.link-input[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 38px;\n  padding: 0 10px;\n  font-size: 12px;\n  border-radius: 8px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.3));\n  background: rgba(127, 127, 127, 0.05);\n  color: var(--style-body, #6a6c6a);\n}\n\n.copy-btn[_ngcontent-%COMP%] {\n  padding: 0 14px;\n  font-size: 12.5px;\n  font-weight: 600;\n  border-radius: 8px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.3));\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  cursor: pointer;\n}\n\n.inline-cta-box[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n  padding: 24px;\n  width: 100%;\n  box-sizing: border-box;\n  border: 1px dashed var(--style-line, rgba(127, 127, 127, 0.3));\n  border-radius: 14px;\n  background: rgba(127, 127, 127, 0.03);\n}\n\n.inline-icon[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  color: var(--style-ink, var(--title));\n}\n\n.dispatch-options[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  width: 100%;\n}\n\n.dispatch-item[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 12px 14px;\n  border-radius: 10px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.2));\n  background: rgba(127, 127, 127, 0.03);\n}\n\n.dispatch-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 2px;\n}\n\n.dispatch-channel[_ngcontent-%COMP%] {\n  font-size: 11px;\n  text-transform: uppercase;\n  font-weight: 700;\n  color: var(--style-body, #6a6c6a);\n}\n\n.dispatch-val[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n}\n\n.dispatch-btn[_ngcontent-%COMP%] {\n  padding: 8px 14px;\n  font-size: 12.5px;\n  font-weight: 600;\n  border-radius: 7px;\n  border: 0;\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  cursor: pointer;\n}\n\n.invite-sent-alert[_ngcontent-%COMP%] {\n  padding: 10px 14px;\n  border-radius: 8px;\n  background: rgba(34, 197, 94, 0.15);\n  color: #16a34a;\n  font-size: 13px;\n  font-weight: 600;\n  width: 100%;\n  box-sizing: border-box;\n}\n\n.polling-indicator[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 8px 12px;\n  border-radius: 8px;\n  background: rgba(127, 127, 127, 0.06);\n  width: 100%;\n  box-sizing: border-box;\n}\n\n.pulsing-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #3b82f6;\n  animation: _ngcontent-%COMP%_pulse 1.5s infinite;\n}\n\n@keyframes _ngcontent-%COMP%_pulse {\n  0% {\n    transform: scale(0.85);\n    opacity: 0.5;\n  }\n  50% {\n    transform: scale(1.25);\n    opacity: 1;\n  }\n  100% {\n    transform: scale(0.85);\n    opacity: 0.5;\n  }\n}\n.polling-text[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--style-body, #6a6c6a);\n}\n\n.kyc-success-panel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 36px 24px;\n  text-align: center;\n  gap: 14px;\n}\n\n.success-icon-wrap[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  background: rgba(34, 197, 94, 0.16);\n  color: #16a34a;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.success-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n}\n\n.success-title[_ngcontent-%COMP%] {\n  font-size: 19px;\n  font-weight: 700;\n  color: var(--style-ink, var(--title));\n  margin: 0;\n}\n\n.success-desc[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--style-body, #6a6c6a);\n  margin: 0;\n  max-width: 340px;\n}\n\n.primary-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 44px;\n  padding: 10px 24px;\n  border-radius: var(--style-radius-button, 9999px);\n  border: var(--style-cta-border, 0);\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  font-size: 14.5px;\n  font-weight: 600;\n  cursor: pointer;\n}"]
  });
}


/***/ }),

/***/ 23611:
/*!***********************************************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/components/business-representatives.component.ts ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BusinessRepresentativesComponent: () => (/* binding */ BusinessRepresentativesComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var _verify_business_flow__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../verify-business-flow */ 94761);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../verify-business-session.service */ 22100);









const _c0 = ["repFormEl"];
const _c1 = ["addMemberBtn"];
function BusinessRepresentativesComponent_ng_container_0_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "svg", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "path", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r2.session.error);
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 20)(1, "div", 21)(2, "span", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.tier1ProgressTitle") || "Tier 1 Verification Progress");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-met", ctx_r3.verifiedRepsCount >= ctx_r3.minVerifiedRequired);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate3"](" ", ctx_r3.verifiedRepsCount, " / ", ctx_r3.minVerifiedRequired, " ", t_r1("verifyBusiness.verified") || "Verificado", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.tier1ProgressDesc") || "At least one legal representative must complete biometric KYC to unlock Tier 1 approval.", " ");
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 25)(1, "div", 26)(2, "span", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](7, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.equityTally") || "Participaci\u00F3n Accionaria Declarada");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-full", ctx_r4.totalOwnership >= 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", ctx_r4.totalOwnership, "% / 100%");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵstyleProp"]("width", ctx_r4.totalOwnership > 100 ? 100 : ctx_r4.totalOwnership, "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("is-full", ctx_r4.totalOwnership >= 100);
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 31)(1, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepresentativesComponent_ng_container_0_div_14_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r12);
      const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r11.openSelfAsRepresentative());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.selfRepCta") || "I am the Legal Representative \u2014 Verify Me Now", " \u2192 ");
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, " UBO \u2265 25% ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "\u2022");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const rep_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", rep_r15.ownershipPercentage, "", t_r1("verifyBusiness.equityShareSuffix"), " ");
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "svg", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "path", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.verified") || "Verificado", " ");
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.inProgress") || "En Proceso", " ");
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.kycRequired") || "Requiere KYC", " ");
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_button_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "button", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_button_6_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r34);
      const rep_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
      const ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r32.dispatchInvite(rep_r15, "email"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "svg", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "path", 70)(3, "polyline", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r29.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.sendEmail") || "Enviar Correo");
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_button_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "button", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_button_7_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r38);
      const rep_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
      const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r36.dispatchInvite(rep_r15, "sms"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r30.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.sendSms") || "Enviar SMS");
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.inviteSent") || "Enlace Enviado", " \u2713 ");
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r43 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 61)(1, "button", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r43);
      const rep_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
      const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r41.verifyIdentity(rep_r15));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "svg", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](3, "path", 64)(4, "circle", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](6, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_button_6_Template, 6, 2, "button", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](7, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_button_7_Template, 3, 2, "button", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_span_8_Template, 2, 1, "span", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const rep_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.verifyIdentityNow") || "Verificar Identidad Ahora", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", rep_r15.email);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", rep_r15.phone);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", rep_r15.inviteSentAt);
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 35)(1, "div", 36)(2, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "div", 38)(5, "div", 39)(6, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_8_Template, 2, 0, "span", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "div", 42)(10, "span", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13, "\u2022");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](14, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](16, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_16_Template, 2, 0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](17, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_17_Template, 2, 2, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](19, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_19_Template, 4, 1, "span", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](20, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_20_Template, 2, 1, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](21, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_span_21_Template, 2, 1, "span", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](22, "button", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepresentativesComponent_ng_container_0_div_15_div_1_Template_button_click_22_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r47);
      const i_r16 = restoredCtx.index;
      const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r46.removeMember(i_r16));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](23, " \u00D7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](24, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_div_24_Template, 9, 4, "div", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const rep_r15 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", rep_r15.firstName.charAt(0), "", rep_r15.lastName.charAt(0), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"]("", rep_r15.firstName, " ", rep_r15.lastName, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r14.session.flowPolicy.collectUboDeclaration && (rep_r15.isUBO || rep_r15.ownershipPercentage >= 25));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.roles." + rep_r15.role) || ctx_r14.getRoleLabel(rep_r15.role));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"]("", rep_r15.documentType, ": ", rep_r15.documentNumber, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r14.session.flowPolicy.collectOwnershipPercentage && rep_r15.ownershipPercentage);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r14.session.flowPolicy.collectOwnershipPercentage && rep_r15.ownershipPercentage);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", rep_r15.kycStatus === "COMPLETED");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", rep_r15.kycStatus === "IN_PROGRESS");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !rep_r15.kycStatus || rep_r15.kycStatus === "PENDING");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("title", t_r1("verifyBusiness.removeMemberTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", t_r1("verifyBusiness.removeMemberTitle") || "Remove member");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", rep_r15.kycStatus !== "COMPLETED");
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, BusinessRepresentativesComponent_ng_container_0_div_15_div_1_Template, 25, 16, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r6.session.representatives);
  }
}
function BusinessRepresentativesComponent_ng_container_0_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r51 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 73)(1, "button", 74, 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepresentativesComponent_ng_container_0_div_16_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r51);
      const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r50.openAddMember());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "svg", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "line", 77)(5, "line", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r7.session.flowPolicy.collectUboDeclaration ? t_r1("verifyBusiness.addMember") || "Agregar Representante Legal o Beneficiario Final" : t_r1("verifyBusiness.addRepresentativeOnly") || "Agregar Representante Legal", " ");
  }
}
function BusinessRepresentativesComponent_ng_container_0_form_17_option_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "option", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const r_r61 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", r_r61.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.roles." + r_r61.value) || r_r61.label);
  }
}
function BusinessRepresentativesComponent_ng_container_0_form_17_label_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r64 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "label", 110)(1, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "input", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessRepresentativesComponent_ng_container_0_form_17_label_24_Template_input_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r64);
      const ctx_r63 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r63.newMember.ownershipPercentage = $event);
    })("ngModelChange", function BusinessRepresentativesComponent_ng_container_0_form_17_label_24_Template_input_ngModelChange_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r64);
      const ctx_r65 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r65.onOwnershipChange());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.ownershipPct") || "% de Participaci\u00F3n");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r56.newMember.ownershipPercentage)("placeholder", t_r1("verifyBusiness.ownershipPctPlaceholder"));
  }
}
function BusinessRepresentativesComponent_ng_container_0_form_17_option_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "option", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const dt_r67 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", dt_r67.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.docTypes." + dt_r67.value) || dt_r67.label);
  }
}
function BusinessRepresentativesComponent_ng_container_0_form_17_div_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r70 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 112)(1, "label", 113)(2, "input", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessRepresentativesComponent_ng_container_0_form_17_div_45_Template_input_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r70);
      const ctx_r69 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r69.newMember.isUBO = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r58 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r58.newMember.isUBO);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.isUBODeclaration") || "Declarar como Beneficiario Final (UBO) con control efectivo");
  }
}
function BusinessRepresentativesComponent_ng_container_0_form_17_span_50_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r59.autoLaunchKycOnSave ? t_r1("verifyBusiness.saveAndVerifyMe") || "Save & Verify Now" : t_r1("verifyBusiness.saveMember") || "Guardar Miembro", " ");
  }
}
function BusinessRepresentativesComponent_ng_container_0_form_17_span_51_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "span", 115);
  }
}
function BusinessRepresentativesComponent_ng_container_0_form_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r74 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "form", 79, 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngSubmit", function BusinessRepresentativesComponent_ng_container_0_form_17_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r74);
      const _r53 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreference"](1);
      const ctx_r73 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r73.saveNewMember(_r53));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 81)(4, "h2", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "button", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepresentativesComponent_ng_container_0_form_17_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r74);
      const ctx_r75 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r75.cancelAddMember());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "div", 84)(9, "label", 85)(10, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "input", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessRepresentativesComponent_ng_container_0_form_17_Template_input_ngModelChange_12_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r74);
      const ctx_r76 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r76.newMember.firstName = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "label", 88)(14, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "input", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessRepresentativesComponent_ng_container_0_form_17_Template_input_ngModelChange_16_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r74);
      const ctx_r77 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r77.newMember.lastName = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "div", 84)(18, "label", 90)(19, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "div", 91)(22, "select", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessRepresentativesComponent_ng_container_0_form_17_Template_select_ngModelChange_22_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r74);
      const ctx_r78 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r78.newMember.role = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](23, BusinessRepresentativesComponent_ng_container_0_form_17_option_23_Template, 2, 2, "option", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](24, BusinessRepresentativesComponent_ng_container_0_form_17_label_24_Template, 4, 3, "label", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "div", 84)(26, "label", 95)(27, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](29, "div", 91)(30, "select", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessRepresentativesComponent_ng_container_0_form_17_Template_select_ngModelChange_30_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r74);
      const ctx_r79 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r79.newMember.documentType = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](31, BusinessRepresentativesComponent_ng_container_0_form_17_option_31_Template, 2, 2, "option", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](32, "label", 97)(33, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](35, "input", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessRepresentativesComponent_ng_container_0_form_17_Template_input_ngModelChange_35_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r74);
      const ctx_r80 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r80.newMember.documentNumber = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](36, "div", 84)(37, "label", 99)(38, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](40, "input", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessRepresentativesComponent_ng_container_0_form_17_Template_input_ngModelChange_40_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r74);
      const ctx_r81 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r81.newMember.email = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](41, "label", 101)(42, "span", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](43);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](44, "input", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessRepresentativesComponent_ng_container_0_form_17_Template_input_ngModelChange_44_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r74);
      const ctx_r82 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r82.newMember.phone = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](45, BusinessRepresentativesComponent_ng_container_0_form_17_div_45_Template, 5, 2, "div", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](46, "div", 104)(47, "button", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepresentativesComponent_ng_container_0_form_17_Template_button_click_47_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r74);
      const ctx_r83 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r83.cancelAddMember());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](49, "button", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](50, BusinessRepresentativesComponent_ng_container_0_form_17_span_50_Template, 2, 1, "span", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](51, BusinessRepresentativesComponent_ng_container_0_form_17_span_51_Template, 1, 0, "span", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const _r53 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵreference"](1);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.newMemberTitle") || "Nuevo Miembro / Representante");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", t_r1("verifyBusiness.cancel") || "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.firstName") || "Nombres");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r8.isFieldInvalid(_r53, "firstName"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r8.newMember.firstName)("placeholder", t_r1("verifyBusiness.firstNamePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r8.isFieldInvalid(_r53, "firstName") ? "true" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.lastName") || "Apellidos");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r8.isFieldInvalid(_r53, "lastName"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r8.newMember.lastName)("placeholder", t_r1("verifyBusiness.lastNamePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r8.isFieldInvalid(_r53, "lastName") ? "true" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("row-single", !ctx_r8.session.flowPolicy.collectOwnershipPercentage);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.role") || "Rol / Cargo");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r8.newMember.role);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r8.availableRoles);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r8.session.flowPolicy.collectOwnershipPercentage);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.docType") || "Tipo de Documento");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r8.newMember.documentType);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r8.docTypes);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.docNumber") || "N\u00FAmero de Documento");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r8.isFieldInvalid(_r53, "documentNumber"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r8.newMember.documentNumber)("placeholder", t_r1("verifyBusiness.docNumberPlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r8.isFieldInvalid(_r53, "documentNumber") ? "true" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.email") || "Correo Electr\u00F3nico");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("user-invalid-fallback", ctx_r8.isFieldInvalid(_r53, "email"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r8.newMember.email)("placeholder", t_r1("verifyBusiness.emailPlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r8.isFieldInvalid(_r53, "email") ? "true" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.phone") || "Tel\u00E9fono M\u00F3vil");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r8.newMember.phone)("placeholder", t_r1("verifyBusiness.phonePlaceholder"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r8.session.flowPolicy.collectUboDeclaration);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.cancel") || "Cancelar", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r8.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-busy", ctx_r8.session.busy ? "true" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r8.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r8.session.busy);
  }
}
function BusinessRepresentativesComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r86 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 1)(2, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "header", 3)(5, "span", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "h1", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, BusinessRepresentativesComponent_ng_container_0_div_11_Template, 5, 1, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](12, BusinessRepresentativesComponent_ng_container_0_div_12_Template, 8, 7, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](13, BusinessRepresentativesComponent_ng_container_0_div_13_Template, 8, 8, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](14, BusinessRepresentativesComponent_ng_container_0_div_14_Template, 3, 1, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](15, BusinessRepresentativesComponent_ng_container_0_div_15_Template, 2, 1, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](16, BusinessRepresentativesComponent_ng_container_0_div_16_Template, 7, 1, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](17, BusinessRepresentativesComponent_ng_container_0_form_17_Template, 52, 44, "form", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "div", 14)(19, "button", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepresentativesComponent_ng_container_0_Template_button_click_19_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r86);
      const ctx_r85 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r85.back());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessRepresentativesComponent_ng_container_0_Template_button_click_21_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r86);
      const ctx_r87 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r87.next());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](22, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.validationAnnouncement);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.step3Badge") || "Paso 3 de 4");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r0.session.flowPolicy.collectUboDeclaration ? t_r1("verifyBusiness.membersTitle") || "Representantes Legales y Beneficiarios Finales" : t_r1("verifyBusiness.membersTitleRepOnly") || "Representante Legal", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r0.session.flowPolicy.collectUboDeclaration ? t_r1("verifyBusiness.membersSubtitle") || "Registre a los representantes legales facultados y a las personas naturales que posean directa o indirectamente el 25% o m\u00E1s del capital social (UBO)." : t_r1("verifyBusiness.membersSubtitleRepOnly") || "Registre al representante legal autorizado y complete la verificaci\u00F3n biom\u00E9trica de identidad.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.error);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.showTier1Callout);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.flowPolicy.collectOwnershipPercentage);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.flowPolicy.allowSelfAsRepresentative && !ctx_r0.isAddingMember);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.representatives.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r0.isAddingMember);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.isAddingMember);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" \u2190 ", t_r1("verifyBusiness.back") || "Atr\u00E1s", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r0.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-busy", ctx_r0.session.busy ? "true" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", t_r1("verifyBusiness.continueToReview") || "Continuar a Revisi\u00F3n Final", " \u2192");
  }
}
class BusinessRepresentativesComponent {
  constructor(session, _transloco) {
    this.session = session;
    this._transloco = _transloco;
    this.isAddingMember = false;
    this.autoLaunchKycOnSave = false;
    this.submittedAttempt = false;
    this.validationAnnouncement = "";
    this.newMember = this._emptyMember();
    this.allRoles = [{
      value: "legal_representative",
      label: "Representante Legal Principal"
    }, {
      value: "beneficial_owner",
      label: "Beneficiario Final (UBO >= 25%)"
    }, {
      value: "signatory",
      label: "Firmante Autorizado / Apoderado"
    }, {
      value: "director",
      label: "Miembro de Junta / Director"
    }, {
      value: "executive",
      label: "Ejecutivo / C-Level"
    }];
    this.docTypes = [{
      value: "CC",
      label: "Cédula de Ciudadanía"
    }, {
      value: "CE",
      label: "Cédula de Extranjería"
    }, {
      value: "PASSPORT",
      label: "Pasaporte"
    }, {
      value: "ID",
      label: "Documento Nacional de Identidad"
    }];
  }
  get availableRoles() {
    if (this.session.flowPolicy?.collectUboDeclaration === false) {
      return this.allRoles.filter(r => r.value !== "beneficial_owner");
    }
    return this.allRoles;
  }
  get totalOwnership() {
    return this.session.representatives.reduce((sum, r) => sum + (Number(r.ownershipPercentage) || 0), 0);
  }
  get verifiedRepsCount() {
    return (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.countVerifiedRepresentatives)(this.session.representatives);
  }
  get minVerifiedRequired() {
    return this.session.flowPolicy?.minVerifiedRepresentatives ?? 1;
  }
  get showTier1Callout() {
    return Boolean(this.session.flowPolicy?.enableProgressiveTiers && this.session.flowPolicy?.tier1RequiresRepresentativeKyc);
  }
  canProceed() {
    return (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.canProceedFromRepresentatives)(this.session.representatives, {
      collectOwnershipPercentage: this.session.flowPolicy?.collectOwnershipPercentage
    });
  }
  openAddMember() {
    this.newMember = this._emptyMember();
    this.autoLaunchKycOnSave = false;
    this.submittedAttempt = false;
    this.isAddingMember = true;
  }
  openSelfAsRepresentative() {
    this.newMember = {
      ...this._emptyMember(),
      role: "legal_representative",
      email: this.session.company?.email || "",
      phone: this.session.company?.phone || ""
    };
    this.autoLaunchKycOnSave = true;
    this.submittedAttempt = false;
    this.isAddingMember = true;
  }
  cancelAddMember() {
    this.isAddingMember = false;
    this.autoLaunchKycOnSave = false;
    this.submittedAttempt = false;
    this.newMember = this._emptyMember();
  }
  onOwnershipChange() {
    const pct = Number(this.newMember.ownershipPercentage) || 0;
    if (this.session.flowPolicy?.collectUboDeclaration !== false && (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.isUBOByOwnership)(pct)) {
      this.newMember.isUBO = true;
    }
  }
  isFieldInvalid(form, name) {
    const ctrl = form?.controls?.[name];
    if (!ctrl) return false;
    return ctrl.invalid && (ctrl.touched || this.submittedAttempt);
  }
  saveNewMember(form) {
    if (this.session.busy) return;
    if (form?.invalid || !this.newMember.firstName?.trim() || !this.newMember.lastName?.trim() || !this.newMember.documentNumber?.trim() || !this.newMember.email?.trim()) {
      this.submittedAttempt = true;
      form?.control?.markAllAsTouched();
      const msg = this._transloco.translate("verifyBusiness.errRequiredRepFields") || "Por favor complete los campos obligatorios del representante.";
      this.session.error = msg;
      this._announceAndFocusFirstInvalid();
      return;
    }
    if (this.session.flowPolicy?.collectOwnershipPercentage !== false) {
      const pct = Number(this.newMember.ownershipPercentage) || 0;
      if (pct < 0 || pct > 100) {
        this.session.error = this._transloco.translate("verifyBusiness.errInvalidOwnershipRange") || "El porcentaje de participación debe estar entre 0% y 100%.";
        return;
      }
      if (this.totalOwnership + pct > 100) {
        this.session.error = this._transloco.translate("verifyBusiness.errOwnershipExceeds100") || `La suma total de participación no puede exceder el 100% (actual: ${this.totalOwnership}%).`;
        return;
      }
      if (this.session.flowPolicy?.collectUboDeclaration !== false) {
        this.newMember.isUBO = this.newMember.isUBO || (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.isUBOByOwnership)(pct);
      }
    } else {
      this.newMember.ownershipPercentage = 0;
      if (this.session.flowPolicy?.collectUboDeclaration === false) {
        this.newMember.isUBO = false;
      }
    }
    const docNum = this.newMember.documentNumber.trim();
    const shouldOpenKyc = this.autoLaunchKycOnSave;
    this.session.saveRepresentative(this.newMember).subscribe({
      next: ok => {
        if (ok) {
          this.isAddingMember = false;
          this.autoLaunchKycOnSave = false;
          this.submittedAttempt = false;
          this.newMember = this._emptyMember();
          if (shouldOpenKyc) {
            const saved = this.session.representatives.find(r => r.documentNumber === docNum) || this.session.representatives[this.session.representatives.length - 1];
            if (saved) {
              this.verifyIdentity(saved);
            }
          }
        }
      }
    });
  }
  _announceAndFocusFirstInvalid() {
    this.validationAnnouncement = "";
    setTimeout(() => {
      this.validationAnnouncement = this.session.error || "";
      const firstInvalid = this.repFormEl?.nativeElement?.querySelector("input.ng-invalid, select.ng-invalid, textarea.ng-invalid");
      firstInvalid?.focus();
    }, 0);
  }
  removeMember(index) {
    this.session.removeRepresentative(index);
  }
  verifyIdentity(rep) {
    this.session.openKycModal(rep);
  }
  dispatchInvite(rep, channel = "email") {
    this.session.dispatchRepInvite(rep, channel).subscribe();
  }
  getRoleLabel(role) {
    const found = this.allRoles.find(r => r.value === role);
    return found ? found.label : role;
  }
  next() {
    if (this.session.busy) return;
    this.session.error = null;
    if (!this.canProceed()) {
      const msg = this.session.representatives.length === 0 ? this._transloco.translate("verifyBusiness.errAtLeastOneRep") || "Please add at least one legal representative before continuing." : this._transloco.translate("verifyBusiness.errOwnershipExceeds100") || "Please check representative details and ownership totals.";
      this.session.error = msg;
      this.validationAnnouncement = "";
      setTimeout(() => {
        this.validationAnnouncement = msg;
        this.addMemberBtn?.nativeElement?.focus();
      }, 0);
      return;
    }
    this.validationAnnouncement = "";
    this.session.goTo("review");
  }
  back() {
    this.session.goTo("documents");
  }
  _emptyMember() {
    return {
      firstName: "",
      lastName: "",
      role: "legal_representative",
      isUBO: false,
      ownershipPercentage: 0,
      documentType: "CC",
      documentNumber: "",
      email: "",
      phone: "",
      kycStatus: "PENDING"
    };
  }
  static #_ = this.ɵfac = function BusinessRepresentativesComponent_Factory(t) {
    return new (t || BusinessRepresentativesComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__.VerifyBusinessSessionService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_3__.TranslocoService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: BusinessRepresentativesComponent,
    selectors: [["business-representatives"]],
    viewQuery: function BusinessRepresentativesComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c1, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.repFormEl = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.addMemberBtn = _t.first);
      }
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "members-wrap"], ["aria-live", "polite", "role", "status", 1, "visually-hidden"], [1, "section-head"], [1, "step-badge"], ["tabindex", "-1", 1, "title"], [1, "subtitle"], ["class", "error-banner", "role", "alert", 4, "ngIf"], ["class", "tier1-callout", "role", "status", 4, "ngIf"], ["class", "ownership-summary-card", 4, "ngIf"], ["class", "self-rep-cta", 4, "ngIf"], ["class", "members-list", 4, "ngIf"], ["class", "add-member-cta", 4, "ngIf"], ["class", "add-member-form-card", "novalidate", "", 3, "ngSubmit", 4, "ngIf"], [1, "actions"], ["type", "button", "enterkeyhint", "previous", 1, "secondary-btn", 3, "click"], ["type", "button", "enterkeyhint", "next", 1, "primary-btn", 3, "disabled", "click"], ["role", "alert", 1, "error-banner"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "error-icon"], ["d", "M12 9v4m0 4h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["role", "status", 1, "tier1-callout"], [1, "tier1-row"], [1, "tier1-title"], [1, "tier1-count"], [1, "tier1-desc"], [1, "ownership-summary-card"], [1, "ownership-header"], [1, "ownership-title"], [1, "ownership-pct"], [1, "ownership-track"], [1, "ownership-fill"], [1, "self-rep-cta"], ["type", "button", 1, "self-verify-btn", 3, "click"], [1, "members-list"], ["class", "member-card", 4, "ngFor", "ngForOf"], [1, "member-card"], [1, "member-head"], ["aria-hidden", "true", 1, "member-avatar"], [1, "member-info"], [1, "member-name-row"], [1, "member-name"], ["class", "ubo-badge", 4, "ngIf"], [1, "member-details-row"], [1, "member-role"], [1, "separator"], [1, "member-doc"], ["class", "separator", 4, "ngIf"], ["class", "member-equity", 4, "ngIf"], [1, "member-status-block"], ["class", "kyc-pill ok", 4, "ngIf"], ["class", "kyc-pill in-progress", 4, "ngIf"], ["class", "kyc-pill pending", 4, "ngIf"], ["type", "button", 1, "remove-member-btn", 3, "title", "click"], ["class", "member-foot-actions", 4, "ngIf"], [1, "ubo-badge"], [1, "member-equity"], [1, "kyc-pill", "ok"], ["viewBox", "0 0 20 20", "fill", "currentColor", "aria-hidden", "true", 1, "check-icon"], ["fill-rule", "evenodd", "d", "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z", "clip-rule", "evenodd"], [1, "kyc-pill", "in-progress"], [1, "kyc-pill", "pending"], [1, "member-foot-actions"], ["type", "button", 1, "verify-now-btn", 3, "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true", 1, "camera-icon"], ["d", "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"], ["cx", "12", "cy", "13", "r", "4"], ["type", "button", "class", "send-invite-btn", 3, "disabled", "click", 4, "ngIf"], ["class", "invite-sent-chip", 4, "ngIf"], ["type", "button", 1, "send-invite-btn", 3, "disabled", "click"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true", 1, "mail-icon"], ["d", "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"], ["points", "22,6 12,13 2,6"], [1, "invite-sent-chip"], [1, "add-member-cta"], ["type", "button", 1, "add-btn", 3, "click"], ["addMemberBtn", ""], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true", 1, "plus-icon"], ["x1", "12", "y1", "5", "x2", "12", "y2", "19"], ["x1", "5", "y1", "12", "x2", "19", "y2", "12"], ["novalidate", "", 1, "add-member-form-card", 3, "ngSubmit"], ["repForm", "ngForm", "repFormEl", ""], [1, "form-head"], [1, "form-title"], ["type", "button", 1, "close-btn", 3, "click"], [1, "field-row"], ["for", "rep-first-name", 1, "label"], [1, "label-text"], ["id", "rep-first-name", "type", "text", "name", "firstName", "autocomplete", "given-name", "required", "", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["for", "rep-last-name", 1, "label"], ["id", "rep-last-name", "type", "text", "name", "lastName", "autocomplete", "family-name", "required", "", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["for", "rep-role", 1, "label"], [1, "select-wrap"], ["id", "rep-role", "name", "role", "aria-invalid", "false", 1, "input", 3, "ngModel", "ngModelChange"], [3, "value", 4, "ngFor", "ngForOf"], ["class", "label", "for", "rep-ownership", 4, "ngIf"], ["for", "rep-doc-type", 1, "label"], ["id", "rep-doc-type", "name", "docType", "aria-invalid", "false", 1, "input", 3, "ngModel", "ngModelChange"], ["for", "rep-doc-number", 1, "label"], ["id", "rep-doc-number", "type", "text", "name", "documentNumber", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "required", "", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["for", "rep-email", 1, "label"], ["id", "rep-email", "type", "email", "name", "email", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "required", "", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["for", "rep-phone", 1, "label"], ["id", "rep-phone", "type", "tel", "name", "phone", "autocomplete", "tel", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "aria-invalid", "false", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], ["class", "ubo-checkbox-row", 4, "ngIf"], [1, "form-actions"], ["type", "button", 1, "cancel-btn", 3, "click"], ["type", "submit", 1, "save-btn", 3, "disabled"], [4, "ngIf"], ["class", "spinner-small", "aria-hidden", "true", 4, "ngIf"], [3, "value"], ["for", "rep-ownership", 1, "label"], ["id", "rep-ownership", "type", "number", "name", "ownershipPercentage", "min", "0", "max", "100", "aria-invalid", "false", 1, "input", 3, "ngModel", "placeholder", "ngModelChange"], [1, "ubo-checkbox-row"], ["for", "rep-is-ubo", 1, "checkbox-label"], ["id", "rep-is-ubo", "type", "checkbox", "name", "isUBO", 3, "ngModel", "ngModelChange"], ["aria-hidden", "true", 1, "spinner-small"]],
    template: function BusinessRepresentativesComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](0, BusinessRepresentativesComponent_ng_container_0_Template, 24, 15, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.CheckboxControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.MinValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.MaxValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgForm, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_3__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_3__.TranslocoDirective],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n\n.members-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n\n.section-head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.step-badge[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  padding: 4px 10px;\n  border-radius: 9999px;\n  background: rgba(127, 127, 127, 0.12);\n  color: var(--style-ink, var(--title, #0e0f0c));\n}\n\n.title[_ngcontent-%COMP%] {\n  font-family: var(--style-display, \"Inter\", sans-serif);\n  font-size: 24px;\n  font-weight: var(--style-display-weight, 700);\n  letter-spacing: var(--style-display-tracking, -0.02em);\n  line-height: var(--style-display-line, 1.15);\n  color: var(--style-ink, var(--title, #0e0f0c));\n  margin: 0;\n}\n\n.subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.45;\n  color: var(--style-body, var(--body, #454745));\n  margin: 0;\n}\n\n.error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #dc2626;\n  font-size: 13.5px;\n  font-weight: 500;\n}\n\n.error-icon[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n\n.ownership-summary-card[_ngcontent-%COMP%] {\n  padding: 14px 16px;\n  border-radius: var(--style-radius-input, 12px);\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.25));\n  background: var(--style-input-bg, rgba(127, 127, 127, 0.05));\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.ownership-header[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 13.5px;\n}\n\n.ownership-title[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n}\n\n.ownership-pct[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--style-ink, var(--title));\n}\n\n.ownership-pct.is-full[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n\n.ownership-track[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 8px;\n  background: rgba(127, 127, 127, 0.15);\n  border-radius: 9999px;\n  overflow: hidden;\n}\n\n.ownership-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background: var(--style-cta, #1c6cff);\n  border-radius: 9999px;\n  transition: width 0.3s ease;\n}\n\n.ownership-fill.is-full[_ngcontent-%COMP%] {\n  background: #16a34a;\n}\n\n.members-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.member-card[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.25));\n  border-radius: var(--style-radius-input, 14px);\n  padding: 16px;\n  background: var(--style-input-bg, #ffffff);\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.member-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n}\n\n.member-avatar[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border-radius: 50%;\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  font-weight: 700;\n  font-size: 15px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  text-transform: uppercase;\n}\n\n.member-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  flex: 1;\n  min-width: 0;\n}\n\n.member-name-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.member-name[_ngcontent-%COMP%] {\n  font-size: 15.5px;\n  font-weight: 700;\n  color: var(--style-ink, var(--title));\n}\n\n.ubo-badge[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  padding: 2px 7px;\n  border-radius: 4px;\n  background: rgba(14, 165, 233, 0.15);\n  color: #0284c7;\n}\n\n.member-details-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  color: var(--style-body, #6a6c6a);\n  flex-wrap: wrap;\n}\n\n.separator[_ngcontent-%COMP%] {\n  color: rgba(127, 127, 127, 0.5);\n}\n\n.member-status-block[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-shrink: 0;\n}\n\n.kyc-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  font-size: 12px;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 9999px;\n}\n\n.kyc-pill.ok[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.15);\n  color: #16a34a;\n}\n\n.kyc-pill.in-progress[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.15);\n  color: #2563eb;\n}\n\n.kyc-pill.pending[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n}\n\n.check-icon[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n}\n\n.remove-member-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  font-size: 20px;\n  line-height: 1;\n  color: #ef4444;\n  cursor: pointer;\n  padding: 2px 6px;\n  border-radius: 4px;\n}\n\n.remove-member-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(239, 68, 68, 0.1);\n}\n\n.member-foot-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  flex-wrap: wrap;\n  padding-top: 8px;\n  border-top: 1px dashed var(--style-line, rgba(127, 127, 127, 0.2));\n}\n\n.verify-now-btn[_ngcontent-%COMP%], .send-invite-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 13px;\n  font-weight: 600;\n  padding: 8px 14px;\n  border-radius: 8px;\n  cursor: pointer;\n  transition: background-color 0.15s ease, opacity 0.15s ease;\n}\n\n.verify-now-btn[_ngcontent-%COMP%] {\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  border: 0;\n}\n\n.verify-now-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n}\n\n.send-invite-btn[_ngcontent-%COMP%] {\n  background: rgba(127, 127, 127, 0.1);\n  color: var(--style-ink, var(--title));\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.25));\n}\n\n.send-invite-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(127, 127, 127, 0.16);\n}\n\n.camera-icon[_ngcontent-%COMP%], .mail-icon[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n}\n\n.add-member-cta[_ngcontent-%COMP%] {\n  display: flex;\n}\n\n.add-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 48px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  border: 1.5px dashed var(--style-line, rgba(127, 127, 127, 0.35));\n  border-radius: var(--style-radius-input, 12px);\n  background: rgba(127, 127, 127, 0.03);\n  color: var(--style-ink, var(--title));\n  font-size: 14px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n\n.add-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(127, 127, 127, 0.08);\n  border-color: var(--style-cta, #1c6cff);\n}\n\n.plus-icon[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n}\n\n.add-member-form-card[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.35));\n  border-radius: var(--style-radius-input, 14px);\n  padding: 20px;\n  background: var(--style-card, #ffffff);\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.form-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.form-title[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  color: var(--style-ink, var(--title));\n  margin: 0;\n}\n\n.close-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  font-size: 24px;\n  cursor: pointer;\n  color: var(--style-body, #6a6c6a);\n}\n\n.field-row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  column-gap: 12px;\n  row-gap: 5px;\n  align-items: end;\n}\n\n.label[_ngcontent-%COMP%] {\n  grid-row: span 2;\n  display: grid;\n  grid-template-rows: auto auto;\n  grid-template-rows: subgrid;\n  row-gap: 5px;\n  min-inline-size: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--style-label, var(--style-ink, #1e1e1e));\n}\n\n.label-text[_ngcontent-%COMP%] {\n  align-self: end;\n  line-height: 1.3;\n}\n\n.input[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 42px;\n  padding: 0 12px;\n  border-radius: var(--style-radius-input, 8px);\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.3));\n  background: var(--style-input-bg, #ffffff);\n  color: var(--style-ink, var(--title, #0e0f0c));\n  font-size: 14px;\n  box-sizing: border-box;\n}\n\n.input[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--style-cta, #1c6cff);\n}\n\n.input[_ngcontent-%COMP%]:is(:user-invalid, .user-invalid-fallback)[_ngcontent-%COMP%] {\n  border-color: #dc2626;\n  background-color: rgba(239, 68, 68, 0.04);\n}\n\n.field-row.row-single[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(0, 1fr);\n}\n\n.title[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n\n.visually-hidden[_ngcontent-%COMP%]:where(:not(:focus-within, [_ngcontent-%COMP%]:active)) {\n  position: absolute !important;\n  clip-path: inset(50%) !important;\n  overflow: hidden !important;\n  width: 1px !important;\n  height: 1px !important;\n  margin: -1px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  white-space: nowrap !important;\n}\n\n.tier1-callout[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  border-radius: var(--style-radius-input, 12px);\n  border: 1px solid rgba(59, 130, 246, 0.35);\n  background: rgba(59, 130, 246, 0.07);\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.tier1-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n}\n\n.tier1-count[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: #2563eb;\n}\n\n.tier1-count.is-met[_ngcontent-%COMP%] {\n  color: #16a34a;\n}\n\n.tier1-desc[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12.5px;\n  color: var(--style-body, #6a6c6a);\n}\n\n.self-rep-cta[_ngcontent-%COMP%] {\n  display: flex;\n}\n\n.self-verify-btn[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 48px;\n  padding: 12px 18px;\n  border-radius: var(--style-radius-input, 12px);\n  border: 1.5px solid var(--style-cta, #9fe870);\n  background: rgba(159, 232, 112, 0.14);\n  color: var(--style-ink, var(--title));\n  font-size: 14px;\n  font-weight: 700;\n  cursor: pointer;\n  text-align: center;\n  transition: opacity 0.15s ease;\n}\n\n.self-verify-btn[_ngcontent-%COMP%]:hover {\n  opacity: 0.9;\n}\n\n.invite-sent-chip[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  font-size: 12px;\n  font-weight: 600;\n  color: #16a34a;\n}\n\n.select-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n}\n\nselect.input[_ngcontent-%COMP%] {\n  appearance: none !important;\n  cursor: pointer;\n  padding-right: 36px;\n  padding-inline-end: 36px;\n  background-image: url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E\");\n  background-position: right 12px center;\n  background-repeat: no-repeat;\n  background-size: 15px 15px;\n}\nselect.input[_ngcontent-%COMP%]::picker-icon {\n  display: none !important;\n}\nselect.input[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n\n.ubo-checkbox-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  margin-top: 4px;\n}\n\n.checkbox-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-size: 13.5px;\n  color: var(--style-ink, var(--title));\n  cursor: pointer;\n}\n\n.form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 10px;\n  margin-top: 8px;\n}\n\n.cancel-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.3));\n  padding: 10px 18px;\n  border-radius: 8px;\n  font-weight: 600;\n  cursor: pointer;\n  color: var(--style-ink, var(--title));\n}\n\n.save-btn[_ngcontent-%COMP%] {\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  border: 0;\n  padding: 10px 22px;\n  border-radius: 8px;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.save-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-top: 10px;\n  gap: 12px;\n}\n\n.primary-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 48px;\n  padding: var(--style-cta-pad, 12px 28px);\n  border-radius: var(--style-radius-button, 9999px);\n  border: var(--style-cta-border, 0);\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: var(--style-cta-size, 15px);\n  font-weight: var(--style-cta-weight, 600);\n  box-shadow: var(--style-cta-shadow, none);\n  cursor: pointer;\n  transition: transform 0.12s ease, opacity 0.15s ease;\n}\n\n.primary-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  opacity: 0.92;\n  transform: translateY(-1px);\n}\n\n.primary-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n\n.secondary-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: var(--style-secondary-border, 1px solid var(--style-line, #ccd1da));\n  color: var(--style-ink, var(--title));\n  min-height: 48px;\n  padding: 12px 20px;\n  border-radius: var(--style-secondary-radius, var(--style-radius-button, 9999px));\n  font-size: 14.5px;\n  font-weight: 600;\n  cursor: pointer;\n  -webkit-text-decoration: var(--style-secondary-decoration, none);\n          text-decoration: var(--style-secondary-decoration, none);\n}\n\n.secondary-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(127, 127, 127, 0.08);\n}\n\n.spinner-small[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border: 2px solid currentColor;\n  border-top-color: transparent;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (max-width: 639px) {\n  .title[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .field-row[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n    row-gap: 10px;\n  }\n  .actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .actions[_ngcontent-%COMP%]   .primary-btn[_ngcontent-%COMP%], .actions[_ngcontent-%COMP%]   .secondary-btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"]
  });
}


/***/ }),

/***/ 406:
/*!*********************************************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/components/business-review-submit.component.ts ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BusinessReviewSubmitComponent: () => (/* binding */ BusinessReviewSubmitComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var _verify_business_flow__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../verify-business-flow */ 94761);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../verify-business-session.service */ 22100);









const _c0 = ["attestationCheckbox"];
const _c1 = ["tier1KycBtn"];
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "svg", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "path", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r4.session.error);
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 52)(1, "div", 53)(2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "button", 54, 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessReviewSubmitComponent_ng_container_0_div_1_div_11_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r19);
      const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r18.editRepresentatives());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.tier1WarningTitle") || "Representative Identity Verification Required");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.tier1WarningDesc") || "To complete Tier 1 submission, at least one legal representative must finish biometric KYC.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.completeRepKycNow") || "Complete Representative KYC Now", " \u2192 ");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 20)(1, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.commercialName") || "Nombre Comercial");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r6.session.company.commercialName);
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_span_35_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("-", ctx_r7.session.company.checkDigit, "");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_span_47_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](", ", ctx_r8.session.company.address.state, "");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_58_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 20)(1, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.intendedUseCase") || "Intended Use Case");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r9.session.company.intendedUseCase);
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_59_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 20)(1, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.expectedMonthlyVolume") || "Expected Monthly Volume");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r10.session.company.expectedMonthlyVolume);
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_71_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "svg", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "path", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 59)(4, "span", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "span", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "span", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const doc_r24 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r11.categoryLabelKey(doc_r24.category) ? t_r1(ctx_r11.categoryLabelKey(doc_r24.category)) : doc_r24.category);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](doc_r24.filename);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.uploadedBadge") || "Cargado");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_72_div_8_p_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "p", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const note_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](note_r28.note);
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_72_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 66)(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, BusinessReviewSubmitComponent_ng_container_0_div_1_div_72_div_8_p_4_Template, 2, 1, "p", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const note_r28 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](note_r28.documentType || note_r28.category);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" (", note_r28.reason, ") ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", note_r28.note);
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_72_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 66)(1, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "p", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", t_r1("verifyBusiness.globalComplianceNotesLabel") || "General Notes", ":");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r27.session.submissionNotes);
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_72_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 12)(1, "div", 13)(2, "div", 14)(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessReviewSubmitComponent_ng_container_0_div_1_div_72_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r33);
      const ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r32.editDocuments());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "div", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, BusinessReviewSubmitComponent_ng_container_0_div_1_div_72_div_8_Template, 5, 3, "div", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](9, BusinessReviewSubmitComponent_ng_container_0_div_1_div_72_div_9_Template, 5, 2, "div", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.summaryMissingNotes") || "Compliance & Pending Document Notes");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.edit") || "Editar", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r12.session.missingDocumentNotes);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r12.session.submissionNotes == null ? null : ctx_r12.session.submissionNotes.trim());
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_86_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const rep_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("\u2022 ", rep_r35.ownershipPercentage, "%");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_86_span_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.verified") || "Verificado");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_86_span_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.pendingKycBadge") || "Pendiente KYC");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_div_86_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 69)(1, "div", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 71)(4, "span", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "span", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](8, BusinessReviewSubmitComponent_ng_container_0_div_1_div_86_span_8_Template, 2, 1, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "div", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, BusinessReviewSubmitComponent_ng_container_0_div_1_div_86_span_10_Template, 2, 1, "span", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, BusinessReviewSubmitComponent_ng_container_0_div_1_div_86_span_11_Template, 2, 1, "span", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const rep_r35 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", rep_r35.firstName.charAt(0), "", rep_r35.lastName.charAt(0), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"]("", rep_r35.firstName, " ", rep_r35.lastName, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate3"](" ", t_r1("verifyBusiness.roles." + rep_r35.role) || rep_r35.role, " \u2022 ", rep_r35.documentType, ": ", rep_r35.documentNumber, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r13.session.flowPolicy.collectOwnershipPercentage && rep_r35.ownershipPercentage);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", rep_r35.kycStatus === "COMPLETED");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", rep_r35.kycStatus !== "COMPLETED");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_span_100_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "svg", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "path", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.submitDossier") || "Finalizar y Enviar");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_span_101_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "span", 82);
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 3)(1, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "header", 5)(4, "span", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "h1", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](10, BusinessReviewSubmitComponent_ng_container_0_div_1_div_10_Template, 5, 1, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, BusinessReviewSubmitComponent_ng_container_0_div_1_div_11_Template, 9, 3, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](12, "div", 11)(13, "div", 12)(14, "div", 13)(15, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "svg", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](17, "rect", 16)(18, "path", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessReviewSubmitComponent_ng_container_0_div_1_Template_button_click_21_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r45);
      const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r44.editCompany());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "div", 19)(24, "div", 20)(25, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](27, "span", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](29, BusinessReviewSubmitComponent_ng_container_0_div_1_div_29_Template, 5, 2, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](30, "div", 20)(31, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "span", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](34);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](35, BusinessReviewSubmitComponent_ng_container_0_div_1_span_35_Template, 2, 1, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](37, "div", 20)(38, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](39);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](40, "span", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](41);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](42, "div", 26)(43, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](44);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](45, "span", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](47, BusinessReviewSubmitComponent_ng_container_0_div_1_span_47_Template, 2, 1, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](48, "div", 20)(49, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](50);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](51, "span", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](52);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](53, "div", 20)(54, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](55);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](56, "span", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](57);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](58, BusinessReviewSubmitComponent_ng_container_0_div_1_div_58_Template, 5, 2, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](59, BusinessReviewSubmitComponent_ng_container_0_div_1_div_59_Template, 5, 2, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](60, "div", 12)(61, "div", 13)(62, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](63, "svg", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](64, "path", 27)(65, "polyline", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](66, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](67);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](68, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessReviewSubmitComponent_ng_container_0_div_1_Template_button_click_68_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r45);
      const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r46.editDocuments());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](69);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](70, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](71, BusinessReviewSubmitComponent_ng_container_0_div_1_div_71_Template, 10, 3, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](72, BusinessReviewSubmitComponent_ng_container_0_div_1_div_72_Template, 10, 4, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](73, "div", 12)(74, "div", 13)(75, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](76, "svg", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](77, "path", 32)(78, "circle", 33)(79, "path", 34)(80, "path", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](81, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](82);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](83, "button", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessReviewSubmitComponent_ng_container_0_div_1_Template_button_click_83_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r45);
      const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r47.editRepresentatives());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](84);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](85, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](86, BusinessReviewSubmitComponent_ng_container_0_div_1_div_86_Template, 12, 10, "div", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](87, "form", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngSubmit", function BusinessReviewSubmitComponent_ng_container_0_div_1_Template_form_ngSubmit_87_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r45);
      const ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r48.submit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](88, "div", 39)(89, "label", 40)(90, "input", 41, 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("ngModelChange", function BusinessReviewSubmitComponent_ng_container_0_div_1_Template_input_ngModelChange_90_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r45);
      const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r49.session.legalAttestation = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](92, "span", 43)(93, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](94);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](95);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](96, "div", 44)(97, "button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessReviewSubmitComponent_ng_container_0_div_1_Template_button_click_97_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r45);
      const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r50.editRepresentatives());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](98);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](99, "button", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](100, BusinessReviewSubmitComponent_ng_container_0_div_1_span_100_Template, 5, 1, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](101, BusinessReviewSubmitComponent_ng_container_0_div_1_span_101_Template, 1, 0, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r2.validationAnnouncement);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.step4Badge") || "Paso 4 de 4");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.reviewTitle") || "Revisi\u00F3n Final y Declaraci\u00F3n Juramentada");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.reviewSubtitle") || "Revise cuidadosamente la informaci\u00F3n corporativa consolidada antes de firmar y radicar formalmente el expediente.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.session.error);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.isTier1KycIncomplete);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.summaryCompany") || "Datos de la Empresa");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.edit") || "Editar", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.legalName") || "Raz\u00F3n Social");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r2.session.company.legalName);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.session.company.commercialName);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.taxIdNumber") || "Identificaci\u00F3n Fiscal");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r2.session.company.taxId, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.session.company.checkDigit);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" (", ctx_r2.session.company.country, ") ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.entityType") || "Tipo de Sociedad");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r2.session.company.entityType);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.address") || "Domicilio Fiscal");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", ctx_r2.session.company.address.street, ", ", ctx_r2.session.company.address.city, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.session.company.address.state);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.email") || "Correo de Contacto");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r2.session.company.email);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.phone") || "Tel\u00E9fono");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r2.session.company.phone);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.session.company.intendedUseCase);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.session.company.expectedMonthlyVolume);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"]("", t_r1("verifyBusiness.summaryDocs") || "Documentos Adjuntos", " (", ctx_r2.activeDocuments.length, ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.edit") || "Editar", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r2.activeDocuments);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.hasCustomerNotes);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate2"](" ", ctx_r2.session.flowPolicy.collectUboDeclaration ? t_r1("verifyBusiness.summaryMembers") || "Miembros y Beneficiarios" : t_r1("verifyBusiness.summaryRepsOnly") || "Representantes Legales", " (", ctx_r2.session.representatives.length, ") ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.edit") || "Editar", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx_r2.session.representatives);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("has-error", ctx_r2.submittedAttempt && !ctx_r2.session.legalAttestation);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngModel", ctx_r2.session.legalAttestation);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-invalid", ctx_r2.submittedAttempt && !ctx_r2.session.legalAttestation ? "true" : "false");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.attestationStatementBold") || "Declaro bajo la gravedad de juramento");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.attestationStatementText") || "que toda la informaci\u00F3n consignada y los documentos corporativos aportados son aut\u00E9nticos, vigentes y corresponden a la realidad jur\u00EDdica de la entidad, y que poseo plenas facultades estatutarias y legales para actuar en nombre y representaci\u00F3n de la compa\u00F1\u00EDa.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" \u2190 ", t_r1("verifyBusiness.back") || "Atr\u00E1s", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("disabled", ctx_r2.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-busy", ctx_r2.session.busy ? "true" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx_r2.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.session.busy);
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_2_span_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("-", ctx_r52.session.company.checkDigit, "");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_2_div_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 92)(1, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.referenceNumber") || "Radicado No.");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r53.session.registrationId);
  }
}
const _c2 = function (a0) {
  return {
    seconds: a0
  };
};
function BusinessReviewSubmitComponent_ng_container_0_div_2_div_33_Template(rf, ctx) {
  if (rf & 1) {
    const _r57 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 102)(1, "p", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "button", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function BusinessReviewSubmitComponent_ng_container_0_div_2_div_33_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r57);
      const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r56.redirectNow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2).$implicit;
    const ctx_r54 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.redirectingCountdown", _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpureFunction1"](2, _c2, ctx_r54.session.redirectCountdown)) || "Redirigiendo autom\u00E1ticamente en " + ctx_r54.session.redirectCountdown + " segundos...", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.redirectNow") || "Continuar ahora", " \u2192 ");
  }
}
function BusinessReviewSubmitComponent_ng_container_0_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 83)(1, "div", 84)(2, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "svg", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](4, "path", 87)(5, "polyline", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "h1", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "p", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](10, "div", 91)(11, "div", 92)(12, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](14, "span", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "div", 92)(17, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "span", 95);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](21, BusinessReviewSubmitComponent_ng_container_0_div_2_span_21_Template, 2, 1, "span", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](22, BusinessReviewSubmitComponent_ng_container_0_div_2_div_22_Template, 5, 2, "div", 96);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "div", 92)(24, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](26, "span", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](28, "div", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](29, "svg", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](30, "path", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](31, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](33, BusinessReviewSubmitComponent_ng_container_0_div_2_div_33_Template, 5, 4, "div", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r3.isPartialSubmission ? t_r1("verifyBusiness.submittedPartialTitle") || "Partial Registration Submitted (Tier 1)" : t_r1("verifyBusiness.submittedSuccessTitle") || "Registro Empresarial Radicado", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx_r3.isPartialSubmission ? t_r1("verifyBusiness.submittedPartialDesc") || "Your initial corporate dossier and pending-document notes have been received for Tier 1 review. You can upload the remaining documents whenever ready." : t_r1("verifyBusiness.submittedSuccessDesc") || "Su expediente corporativo ha sido recibido formalmente y est\u00E1 siendo evaluado en tiempo real con las fuentes oficiales y listas restrictivas.", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.companyName") || "Empresa");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r3.session.company.legalName);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.taxId") || "Identificaci\u00F3n Fiscal");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r3.session.company.taxId);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r3.session.company.checkDigit);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r3.session.registrationId);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.status") || "Estado");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", (ctx_r3.session.submissionResult == null ? null : ctx_r3.session.submissionResult.status) || t_r1("verifyBusiness.statusInOfficialVerification"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](t_r1("verifyBusiness.securitySealText") || "Verificado y protegido por Verifik KYB SmartEngine");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r3.redirectUrl);
  }
}
function BusinessReviewSubmitComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](1, BusinessReviewSubmitComponent_ng_container_0_div_1_Template, 102, 47, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, BusinessReviewSubmitComponent_ng_container_0_div_2_Template, 34, 12, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.screen === "review");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r0.session.screen === "submitted");
  }
}
class BusinessReviewSubmitComponent {
  constructor(session, _transloco) {
    this.session = session;
    this._transloco = _transloco;
    this.submittedAttempt = false;
    this.validationAnnouncement = "";
  }
  get activeDocuments() {
    return (this.session.documents || []).filter(d => !d.supersededAt);
  }
  get verifiedRepsCount() {
    return (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_0__.countVerifiedRepresentatives)(this.session.representatives);
  }
  get minVerifiedRequired() {
    return this.session.flowPolicy?.minVerifiedRepresentatives ?? 1;
  }
  get isTier1KycIncomplete() {
    return Boolean(this.session.flowPolicy?.enableProgressiveTiers && this.session.flowPolicy?.tier1RequiresRepresentativeKyc && this.verifiedRepsCount < this.minVerifiedRequired);
  }
  get hasCustomerNotes() {
    return (this.session.missingDocumentNotes?.length || 0) > 0 || Boolean(this.session.submissionNotes?.trim());
  }
  get isPartialSubmission() {
    return String(this.session.submissionResult?.status || "").toUpperCase() === "SUBMITTED_PARTIAL";
  }
  categoryLabelKey(cat) {
    const map = {
      business_document: "verifyBusiness.slotBusinessTitle",
      tax_document: "verifyBusiness.slotTaxTitle",
      bank_document: "verifyBusiness.slotBankTitle",
      proof_of_address: "verifyBusiness.slotOtherTitle",
      other: "verifyBusiness.slotOtherTitle"
    };
    return map[cat] || "";
  }
  canSubmit() {
    return this.session.legalAttestation === true;
  }
  editCompany() {
    this.session.goTo("company");
  }
  editDocuments() {
    this.session.goTo("documents");
  }
  editRepresentatives() {
    this.session.goTo("representatives");
  }
  submit() {
    if (this.session.busy) return;
    this.session.error = null;
    if (this.isTier1KycIncomplete) {
      const msg = this._transloco.translate("verifyBusiness.errRepresentativeKycRequired") || "At least one legal representative must complete identity verification (KYC) before submitting.";
      this.session.error = msg;
      this.validationAnnouncement = "";
      setTimeout(() => {
        this.validationAnnouncement = msg;
        this.tier1KycBtn?.nativeElement?.focus();
      }, 0);
      return;
    }
    if (!this.canSubmit()) {
      this.submittedAttempt = true;
      const msg = this._transloco.translate("verifyBusiness.errAttestationRequired") || "Please accept the sworn attestation declaration before submitting.";
      this.session.error = msg;
      this.validationAnnouncement = "";
      setTimeout(() => {
        this.validationAnnouncement = msg;
        this.attestationCheckbox?.nativeElement?.focus();
      }, 0);
      return;
    }
    this.validationAnnouncement = "";
    this.session.submitRegistration().subscribe();
  }
  get redirectUrl() {
    return this.session.projectFlow?.integrations?.redirectUrl;
  }
  redirectNow() {
    if (this.redirectUrl) {
      window.location.href = this.redirectUrl;
    }
  }
  static #_ = this.ɵfac = function BusinessReviewSubmitComponent_Factory(t) {
    return new (t || BusinessReviewSubmitComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__.VerifyBusinessSessionService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_3__.TranslocoService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
    type: BusinessReviewSubmitComponent,
    selectors: [["business-review-submit"]],
    viewQuery: function BusinessReviewSubmitComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c1, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.attestationCheckbox = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.tier1KycBtn = _t.first);
      }
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], ["class", "review-wrap", 4, "ngIf"], ["class", "submitted-wrap", 4, "ngIf"], [1, "review-wrap"], ["aria-live", "polite", "role", "status", 1, "visually-hidden"], [1, "section-head"], [1, "step-badge"], ["tabindex", "-1", 1, "title"], [1, "subtitle"], ["class", "error-banner", "role", "alert", 4, "ngIf"], ["class", "tier-warning-banner", "role", "status", 4, "ngIf"], [1, "dossier-blocks"], [1, "summary-card"], [1, "card-head"], [1, "card-head-title"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "aria-hidden", "true", 1, "head-icon"], ["x", "2", "y", "7", "width", "20", "height", "14", "rx", "2", "ry", "2"], ["d", "M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"], ["type", "button", 1, "edit-link", 3, "click"], [1, "summary-grid"], [1, "grid-item"], [1, "item-label"], [1, "item-value", "font-bold"], ["class", "grid-item", 4, "ngIf"], [1, "item-value"], [4, "ngIf"], [1, "grid-item", "span-full"], ["d", "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"], ["points", "14 2 14 8 20 8"], [1, "docs-checklist"], ["class", "doc-check-row", 4, "ngFor", "ngForOf"], ["class", "summary-card", 4, "ngIf"], ["d", "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"], ["cx", "9", "cy", "7", "r", "4"], ["d", "M23 21v-2a4 4 0 0 0-3-3.87"], ["d", "M16 3.13a4 4 0 0 1 0 7.75"], [1, "members-checklist"], ["class", "member-check-row", 4, "ngFor", "ngForOf"], ["novalidate", "", 1, "attestation-form", 3, "ngSubmit"], [1, "attestation-box"], ["for", "attestation-checkbox", 1, "attestation-checkbox-label"], ["id", "attestation-checkbox", "type", "checkbox", "name", "legalAttestation", "required", "", 1, "attestation-checkbox", 3, "ngModel", "ngModelChange"], ["attestationCheckbox", ""], [1, "attestation-text"], [1, "actions"], ["type", "button", "enterkeyhint", "previous", 1, "secondary-btn", 3, "click"], ["type", "submit", "enterkeyhint", "done", 1, "submit-btn", 3, "disabled"], ["class", "btn-content", 4, "ngIf"], ["class", "spinner-small", "aria-hidden", "true", 4, "ngIf"], ["role", "alert", 1, "error-banner"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "error-icon"], ["d", "M12 9v4m0 4h.01M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18Z", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["role", "status", 1, "tier-warning-banner"], [1, "tier-warning-body"], ["type", "button", 1, "tier-warning-btn", 3, "click"], ["tier1KycBtn", ""], [1, "doc-check-row"], ["viewBox", "0 0 20 20", "fill", "currentColor", "aria-hidden", "true", 1, "ok-icon"], ["fill-rule", "evenodd", "d", "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z", "clip-rule", "evenodd"], [1, "doc-meta-info"], [1, "doc-cat-label"], [1, "doc-file-label"], [1, "status-pill", "ok"], [1, "notes-summary-list"], ["class", "note-summary-row", 4, "ngFor", "ngForOf"], ["class", "note-summary-row", 4, "ngIf"], [1, "note-summary-row"], ["class", "note-summary-text", 4, "ngIf"], [1, "note-summary-text"], [1, "member-check-row"], ["aria-hidden", "true", 1, "member-check-avatar"], [1, "member-check-info"], [1, "member-check-name"], [1, "member-check-sub"], [1, "member-check-badge"], ["class", "kyc-pill ok", 4, "ngIf"], ["class", "kyc-pill pending", 4, "ngIf"], [1, "kyc-pill", "ok"], [1, "kyc-pill", "pending"], [1, "btn-content"], ["viewBox", "0 0 20 20", "fill", "currentColor", "aria-hidden", "true", 1, "lock-icon"], ["fill-rule", "evenodd", "d", "M10 2a5 5 0 00-5 5v2a2 2 0 00-2 2v5a2 2 0 002 2h10a2 2 0 002-2v-5a2 2 0 00-2-2H7V7a3 3 0 016 0v2h2V7a5 5 0 00-5-5z", "clip-rule", "evenodd"], ["aria-hidden", "true", 1, "spinner-small"], [1, "submitted-wrap"], [1, "submitted-card"], ["aria-hidden", "true", 1, "shield-icon-wrap"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2", 1, "shield-icon"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"], ["points", "9 12 11 14 15 10"], ["tabindex", "-1", 1, "submitted-title"], [1, "submitted-subtitle"], [1, "dossier-receipt"], [1, "receipt-row"], [1, "receipt-label"], [1, "receipt-val", "font-bold"], [1, "receipt-val"], ["class", "receipt-row", 4, "ngIf"], [1, "security-seal"], ["viewBox", "0 0 20 20", "fill", "currentColor", "aria-hidden", "true", 1, "seal-icon"], ["fill-rule", "evenodd", "d", "M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z", "clip-rule", "evenodd"], ["class", "redirect-banner", 4, "ngIf"], [1, "receipt-val", "font-mono"], [1, "redirect-banner"], [1, "redirect-text"], ["type", "button", 1, "redirect-now-btn", 3, "click"]],
    template: function BusinessReviewSubmitComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](0, BusinessReviewSubmitComponent_ng_container_0_Template, 3, 2, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.CheckboxControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.CheckboxRequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgForm, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_3__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_3__.TranslocoDirective],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n\n.review-wrap[_ngcontent-%COMP%], .submitted-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 20px;\n}\n\n.section-head[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.step-badge[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  font-size: 12px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.05em;\n  padding: 4px 10px;\n  border-radius: 9999px;\n  background: rgba(127, 127, 127, 0.12);\n  color: var(--style-ink, var(--title, #0e0f0c));\n}\n\n.title[_ngcontent-%COMP%] {\n  font-family: var(--style-display, \"Inter\", sans-serif);\n  font-size: 24px;\n  font-weight: var(--style-display-weight, 700);\n  letter-spacing: var(--style-display-tracking, -0.02em);\n  line-height: var(--style-display-line, 1.15);\n  color: var(--style-ink, var(--title, #0e0f0c));\n  margin: 0;\n}\n\n.subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.45;\n  color: var(--style-body, var(--body, #454745));\n  margin: 0;\n}\n\n.error-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: rgba(239, 68, 68, 0.1);\n  border: 1px solid rgba(239, 68, 68, 0.3);\n  color: #dc2626;\n  font-size: 13.5px;\n  font-weight: 500;\n}\n\n.error-icon[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  flex-shrink: 0;\n}\n\n.dossier-blocks[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.summary-card[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.25));\n  border-radius: var(--style-radius-input, 14px);\n  padding: 18px;\n  background: var(--style-input-bg, #ffffff);\n  display: flex;\n  flex-direction: column;\n  gap: 14px;\n}\n\n.card-head[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding-bottom: 10px;\n  border-bottom: 1px solid var(--style-line, rgba(127, 127, 127, 0.15));\n}\n\n.card-head-title[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.card-head-title[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%], .card-head-title[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 15.5px;\n  font-weight: 700;\n  color: var(--style-ink, var(--title));\n  margin: 0;\n}\n\n.title[_ngcontent-%COMP%]:focus, .submitted-title[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n\n.visually-hidden[_ngcontent-%COMP%]:where(:not(:focus-within, [_ngcontent-%COMP%]:active)) {\n  position: absolute !important;\n  clip-path: inset(50%) !important;\n  overflow: hidden !important;\n  width: 1px !important;\n  height: 1px !important;\n  margin: -1px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  white-space: nowrap !important;\n}\n\n.tier-warning-banner[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n  padding: 14px 16px;\n  border-radius: 12px;\n  background: rgba(245, 158, 11, 0.12);\n  border: 1.5px solid rgba(245, 158, 11, 0.45);\n  color: #92400e;\n}\n\n.tier-warning-body[_ngcontent-%COMP%] {\n  flex: 1 1 260px;\n  font-size: 13.5px;\n}\n\n.tier-warning-body[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  line-height: 1.4;\n}\n\n.tier-warning-btn[_ngcontent-%COMP%] {\n  padding: 10px 16px;\n  border-radius: 8px;\n  border: 0;\n  background: #d97706;\n  color: #ffffff;\n  font-size: 13px;\n  font-weight: 700;\n  cursor: pointer;\n}\n\n.notes-summary-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  font-size: 13px;\n  color: var(--style-ink, var(--title));\n}\n\n.note-summary-row[_ngcontent-%COMP%] {\n  padding: 8px 12px;\n  border-radius: 8px;\n  background: rgba(127, 127, 127, 0.05);\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.15));\n}\n\n.note-summary-text[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  color: var(--style-body, #6a6c6a);\n}\n\n.attestation-form[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n}\n\n.attestation-box.has-error[_ngcontent-%COMP%] {\n  border-color: #dc2626;\n  background: rgba(239, 68, 68, 0.05);\n}\n\n.head-icon[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  color: var(--style-cta, var(--style-ink));\n}\n\n.edit-link[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  font-size: 13px;\n  font-weight: 600;\n  color: var(--style-cta, #1c6cff);\n  cursor: pointer;\n  text-decoration: underline;\n}\n\n.summary-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  column-gap: 16px;\n  row-gap: 4px;\n}\n\n.grid-item[_ngcontent-%COMP%] {\n  grid-row: span 2;\n  display: grid;\n  grid-template-rows: auto 1fr;\n  grid-template-rows: subgrid;\n  row-gap: 3px;\n  margin-block-end: 8px;\n  min-inline-size: 0;\n}\n\n.grid-item.span-full[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n}\n\n.item-label[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  text-transform: uppercase;\n  font-weight: 600;\n  color: var(--style-body, #6a6c6a);\n  letter-spacing: 0.03em;\n  align-self: end;\n}\n\n.item-value[_ngcontent-%COMP%] {\n  font-size: 14px;\n  color: var(--style-ink, var(--title));\n  overflow-wrap: anywhere;\n}\n\n.font-bold[_ngcontent-%COMP%] {\n  font-weight: 700;\n}\n\n.font-mono[_ngcontent-%COMP%] {\n  font-family: monospace;\n}\n\n.docs-checklist[_ngcontent-%COMP%], .members-checklist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}\n\n.doc-check-row[_ngcontent-%COMP%], .member-check-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  padding: 8px 12px;\n  border-radius: 8px;\n  background: rgba(127, 127, 127, 0.05);\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.15));\n}\n\n.ok-icon[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  color: #16a34a;\n  flex-shrink: 0;\n}\n\n.doc-meta-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n  min-width: 0;\n}\n\n.doc-cat-label[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n}\n\n.doc-file-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--style-body, #6a6c6a);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.member-check-avatar[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 50%;\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  font-weight: 700;\n  font-size: 13px;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  text-transform: uppercase;\n}\n\n.member-check-info[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n  min-width: 0;\n}\n\n.member-check-name[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 700;\n  color: var(--style-ink, var(--title));\n}\n\n.member-check-sub[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--style-body, #6a6c6a);\n}\n\n.status-pill[_ngcontent-%COMP%], .kyc-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11.5px;\n  font-weight: 600;\n  padding: 3px 8px;\n  border-radius: 9999px;\n  flex-shrink: 0;\n}\n\n.status-pill.ok[_ngcontent-%COMP%], .kyc-pill.ok[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.15);\n  color: #16a34a;\n}\n\n.kyc-pill.pending[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n}\n\n.attestation-box[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.35));\n  border-radius: var(--style-radius-input, 14px);\n  padding: 16px 18px;\n  background: rgba(127, 127, 127, 0.04);\n}\n\n.attestation-checkbox-label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  cursor: pointer;\n}\n\n.attestation-checkbox[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n  margin-top: 2px;\n  cursor: pointer;\n  flex-shrink: 0;\n  accent-color: var(--style-cta, #1c6cff);\n}\n\n.attestation-text[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  line-height: 1.5;\n  color: var(--style-ink, var(--title));\n}\n\n.actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  margin-top: 10px;\n  gap: 12px;\n}\n\n.submit-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  min-height: 50px;\n  padding: var(--style-cta-pad, 14px 32px);\n  border-radius: var(--style-radius-button, 9999px);\n  border: var(--style-cta-border, 0);\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: var(--style-cta-size, 15.5px);\n  font-weight: var(--style-cta-weight, 700);\n  box-shadow: var(--style-cta-shadow, none);\n  cursor: pointer;\n  transition: transform 0.12s ease, opacity 0.15s ease;\n}\n\n.submit-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  opacity: 0.92;\n  transform: translateY(-1px);\n}\n\n.submit-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n  transform: none;\n}\n\n.btn-content[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  white-space: nowrap;\n}\n\n.lock-icon[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  display: block;\n  flex-shrink: 0;\n}\n\n.secondary-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: var(--style-secondary-border, 1px solid var(--style-line, #ccd1da));\n  color: var(--style-ink, var(--title));\n  min-height: 48px;\n  padding: 12px 20px;\n  border-radius: var(--style-secondary-radius, var(--style-radius-button, 9999px));\n  font-size: 14.5px;\n  font-weight: 600;\n  cursor: pointer;\n  -webkit-text-decoration: var(--style-secondary-decoration, none);\n          text-decoration: var(--style-secondary-decoration, none);\n}\n\n.secondary-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(127, 127, 127, 0.08);\n}\n\n\n.submitted-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  text-align: center;\n  gap: 16px;\n  padding: 24px 12px;\n}\n\n.shield-icon-wrap[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  border-radius: 50%;\n  background: rgba(34, 197, 94, 0.16);\n  color: #16a34a;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  margin-bottom: 4px;\n}\n\n.shield-icon[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n}\n\n.submitted-title[_ngcontent-%COMP%] {\n  font-family: var(--style-display, \"Inter\", sans-serif);\n  font-size: 24px;\n  font-weight: 700;\n  color: var(--style-ink, var(--title));\n  margin: 0;\n}\n\n.submitted-subtitle[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--style-body, #454745);\n  max-width: 440px;\n  margin: 0;\n}\n\n.dossier-receipt[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 440px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.25));\n  border-radius: 14px;\n  padding: 16px 20px;\n  background: rgba(127, 127, 127, 0.04);\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  margin: 8px 0;\n}\n\n.receipt-row[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  font-size: 13.5px;\n}\n\n.receipt-label[_ngcontent-%COMP%] {\n  color: var(--style-body, #6a6c6a);\n}\n\n.receipt-val[_ngcontent-%COMP%] {\n  color: var(--style-ink, var(--title));\n}\n\n.security-seal[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 12px;\n  font-weight: 600;\n  color: var(--style-body, #6a6c6a);\n}\n\n.seal-icon[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  color: #16a34a;\n}\n\n.redirect-banner[_ngcontent-%COMP%] {\n  margin-top: 12px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n}\n\n.redirect-text[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--style-body, #6a6c6a);\n  margin: 0;\n}\n\n.redirect-now-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--style-cta, #1c6cff);\n  cursor: pointer;\n  text-decoration: underline;\n}\n\n.spinner-small[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border: 2px solid currentColor;\n  border-top-color: transparent;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (max-width: 639px) {\n  .title[_ngcontent-%COMP%] {\n    font-size: 20px;\n  }\n  .summary-grid[_ngcontent-%COMP%] {\n    grid-template-columns: minmax(0, 1fr);\n  }\n  .actions[_ngcontent-%COMP%] {\n    flex-direction: column-reverse;\n  }\n  .actions[_ngcontent-%COMP%]   .submit-btn[_ngcontent-%COMP%], .actions[_ngcontent-%COMP%]   .secondary-btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}"]
  });
}


/***/ }),

/***/ 94761:
/*!**********************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/verify-business-flow.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   COUNTRY_JURISDICTIONS: () => (/* binding */ COUNTRY_JURISDICTIONS),
/* harmony export */   STEP_ORDER: () => (/* binding */ STEP_ORDER),
/* harmony export */   STEP_SEGMENTS: () => (/* binding */ STEP_SEGMENTS),
/* harmony export */   calculateCheckDigit: () => (/* binding */ calculateCheckDigit),
/* harmony export */   canProceedFromCompany: () => (/* binding */ canProceedFromCompany),
/* harmony export */   canProceedFromDocuments: () => (/* binding */ canProceedFromDocuments),
/* harmony export */   canProceedFromRepresentatives: () => (/* binding */ canProceedFromRepresentatives),
/* harmony export */   canSubmitReview: () => (/* binding */ canSubmitReview),
/* harmony export */   countVerifiedRepresentatives: () => (/* binding */ countVerifiedRepresentatives),
/* harmony export */   hasRequiredVerifiedRepresentative: () => (/* binding */ hasRequiredVerifiedRepresentative),
/* harmony export */   isTerminalBusinessStatus: () => (/* binding */ isTerminalBusinessStatus),
/* harmony export */   isUBOByOwnership: () => (/* binding */ isUBOByOwnership),
/* harmony export */   resolveResumeStep: () => (/* binding */ resolveResumeStep),
/* harmony export */   stepIndex: () => (/* binding */ stepIndex),
/* harmony export */   validateCheckDigit: () => (/* binding */ validateCheckDigit)
/* harmony export */ });
/**
 * Colombian official tax ID Modulus 11 check digit weights.
 * Applied right-to-left from least significant digit.
 */
const MODULUS_11_WEIGHTS = [3, 7, 13, 17, 19, 23, 29, 37, 41, 43, 47, 53, 59, 67, 71];
/**
 * Computes Colombian Modulus 11 verification digit (DV) for a given NIT.
 */
function calculateCheckDigit(nit) {
  if (!nit) return "";
  const base = nit.includes("-") ? nit.split("-")[0] : nit;
  let clean = base.replace(/\D/g, "");
  if (!clean.length) return "";
  if (clean.length === 10 && (clean.startsWith("8") || clean.startsWith("9"))) {
    clean = clean.slice(0, 9);
  }
  let total = 0;
  for (let i = 0; i < clean.length; i++) {
    const digit = parseInt(clean[clean.length - 1 - i], 10);
    const weight = MODULUS_11_WEIGHTS[i] || 3;
    total += digit * weight;
  }
  const remainder = total % 11;
  if (remainder === 0) return "0";
  if (remainder === 1) return "1";
  return String(11 - remainder);
}
/**
 * Validates whether the given NIT and Check Digit match Modulus 11 calculation.
 */
function validateCheckDigit(nit, dv) {
  if (!nit || dv === undefined || dv === null || dv === "") return false;
  const expected = calculateCheckDigit(nit);
  return expected === String(dv).trim();
}
/**
 * Determines whether a stakeholder qualifies as an Ultimate Beneficial Owner (UBO)
 * based on the standard statutory threshold of 25.0% or more equity/voting rights.
 */
function isUBOByOwnership(percentage) {
  return typeof percentage === "number" && percentage >= 25.0;
}
/**
 * Supported jurisdictions with their entity types and tax ID formats.
 */
const COUNTRY_JURISDICTIONS = [{
  code: "CO",
  name: "Colombia",
  countryKey: "Colombia",
  taxIdLabel: "NIT (Número de Identificación Tributaria)",
  taxIdMask: "900.000.000-0",
  hasCheckDigit: true,
  entityTypes: [{
    value: "SAS",
    label: "S.A.S. - Sociedad por Acciones Simplificada"
  }, {
    value: "SA",
    label: "S.A. - Sociedad Anónima"
  }, {
    value: "LTDA",
    label: "Ltda. - Sociedad de Responsabilidad Limitada"
  }, {
    value: "EU",
    label: "Empresa Unipersonal"
  }, {
    value: "SUCURSAL",
    label: "Sucursal de Sociedad Extranjera"
  }, {
    value: "PERSONA_NATURAL",
    label: "Persona Natural Comerciante"
  }, {
    value: "OTRO",
    label: "Otra Forma Jurídica"
  }]
}, {
  code: "US",
  name: "United States",
  countryKey: "United States",
  taxIdLabel: "EIN / Tax ID (Employer Identification Number)",
  taxIdMask: "00-0000000",
  hasCheckDigit: false,
  entityTypes: [{
    value: "LLC",
    label: "Limited Liability Company (LLC)"
  }, {
    value: "C_CORP",
    label: "C-Corporation"
  }, {
    value: "S_CORP",
    label: "S-Corporation"
  }, {
    value: "PARTNERSHIP",
    label: "Partnership"
  }, {
    value: "SOLE_PROPRIETOR",
    label: "Sole Proprietorship"
  }, {
    value: "NON_PROFIT",
    label: "Non-Profit Corporation (501c3)"
  }, {
    value: "OTHER",
    label: "Other Entity Type"
  }]
}, {
  code: "MX",
  name: "México",
  countryKey: "Mexico",
  taxIdLabel: "RFC (Registro Federal de Contribuyentes)",
  taxIdMask: "AAA000000AAA",
  hasCheckDigit: false,
  entityTypes: [{
    value: "SA_DE_CV",
    label: "S.A. de C.V."
  }, {
    value: "SAPI_DE_CV",
    label: "S.A.P.I. de C.V."
  }, {
    value: "S_DE_RL_DE_CV",
    label: "S. de R.L. de C.V."
  }, {
    value: "SAS",
    label: "S.A.S. (Sociedad por Acciones Simplificada)"
  }, {
    value: "PERSONA_FISICA",
    label: "Persona Física con Actividad Empresarial"
  }, {
    value: "OTRO",
    label: "Otra Persona Moral"
  }]
}, {
  code: "CL",
  name: "Chile",
  countryKey: "Chile",
  taxIdLabel: "RUT (Rol Único Tributario)",
  hasCheckDigit: true,
  entityTypes: [{
    value: "SPA",
    label: "SpA - Sociedad por Acciones"
  }, {
    value: "SRL",
    label: "Sociedad de Responsabilidad Limitada"
  }, {
    value: "SA",
    label: "Sociedad Anónima"
  }, {
    value: "EIRL",
    label: "E.I.R.L. - Empresa Individual de Resp. Ltda."
  }, {
    value: "OTRO",
    label: "Otro Tipo Social"
  }]
}, {
  code: "PE",
  name: "Perú",
  countryKey: "Peru",
  taxIdLabel: "RUC (Registro Único de Contribuyentes)",
  hasCheckDigit: false,
  entityTypes: [{
    value: "SAC",
    label: "S.A.C. - Sociedad Anónima Cerrada"
  }, {
    value: "SA",
    label: "S.A. - Sociedad Anónima"
  }, {
    value: "SRL",
    label: "S.R.L. - Sociedad Comercial de Resp. Ltda."
  }, {
    value: "EIRL",
    label: "E.I.R.L."
  }, {
    value: "OTRO",
    label: "Otro Tipo"
  }]
}, {
  code: "BR",
  name: "Brasil",
  countryKey: "Brazil",
  taxIdLabel: "CNPJ (Cadastro Nacional da Pessoa Jurídica)",
  hasCheckDigit: true,
  entityTypes: [{
    value: "LTDA",
    label: "Sociedade Limitada (LTDA)"
  }, {
    value: "SA",
    label: "Sociedade Anônima (S/A)"
  }, {
    value: "EIRELI",
    label: "EIRELI"
  }, {
    value: "MEI",
    label: "Microempreendedor Individual (MEI)"
  }, {
    value: "OUTRO",
    label: "Outro"
  }]
}, {
  code: "PA",
  name: "Panamá",
  countryKey: "Panama",
  taxIdLabel: "RUC (Registro Único de Contribuyente)",
  hasCheckDigit: true,
  entityTypes: [{
    value: "SA",
    label: "Sociedad Anónima (S.A.)"
  }, {
    value: "SRL",
    label: "Sociedad de Responsabilidad Limitada (S. de R.L.)"
  }, {
    value: "FUNDACION",
    label: "Fundación de Interés Privado"
  }, {
    value: "OTRO",
    label: "Otra Forma Jurídica"
  }]
}, {
  code: "CR",
  name: "Costa Rica",
  countryKey: "Costa Rica",
  taxIdLabel: "Cédula Jurídica (3-101 / 3-102)",
  hasCheckDigit: false,
  entityTypes: [{
    value: "SA",
    label: "Sociedad Anónima (S.A.)"
  }, {
    value: "SRL",
    label: "Sociedad de Responsabilidad Limitada (Ltda.)"
  }, {
    value: "OTRO",
    label: "Otra Forma Jurídica"
  }]
}, {
  code: "ES",
  name: "España",
  countryKey: "Spain",
  taxIdLabel: "NIF / CIF Empresarial",
  hasCheckDigit: false,
  entityTypes: [{
    value: "SL",
    label: "Sociedad Limitada (S.L.)"
  }, {
    value: "SA",
    label: "Sociedad Anónima (S.A.)"
  }, {
    value: "SLU",
    label: "Sociedad Limitada Unipersonal (S.L.U.)"
  }, {
    value: "OTRO",
    label: "Otra Forma Jurídica"
  }]
}, {
  code: "CA",
  name: "Canada",
  countryKey: "Canada",
  taxIdLabel: "BN (9-Digit Business Number)",
  hasCheckDigit: false,
  entityTypes: [{
    value: "CORP",
    label: "Corporation (Inc. / Ltd. / Corp.)"
  }, {
    value: "LP",
    label: "Limited Partnership (LP)"
  }, {
    value: "SOLE_PROPRIETOR",
    label: "Sole Proprietorship"
  }, {
    value: "OTHER",
    label: "Other Entity Type"
  }]
}, {
  code: "WORLD",
  name: "International / Other Country",
  countryKey: "World",
  taxIdLabel: "Tax Identification Number (TIN / VAT)",
  taxIdMask: "TIN / VAT / Reg. No.",
  hasCheckDigit: false,
  entityTypes: [{
    value: "CORP",
    label: "Corporation (Corp. / Inc.)"
  }, {
    value: "LLC",
    label: "Limited Liability Company (LLC)"
  }, {
    value: "LTD",
    label: "Private Limited Company (Ltd.)"
  }, {
    value: "OTHER",
    label: "Other Legal Entity"
  }]
}];
const STEP_ORDER = ["company", "documents", "representatives", "review", "submitted"];
const STEP_SEGMENTS = [{
  id: "company",
  number: 1,
  labelKey: "verifyBusiness.stepCompany",
  fallbackLabel: "Company Profile"
}, {
  id: "documents",
  number: 2,
  labelKey: "verifyBusiness.stepDocs",
  fallbackLabel: "Documents"
}, {
  id: "representatives",
  number: 3,
  labelKey: "verifyBusiness.stepMembers",
  fallbackLabel: "Members & UBOs"
}, {
  id: "review",
  number: 4,
  labelKey: "verifyBusiness.stepReview",
  fallbackLabel: "Review & Submit"
}];
function stepIndex(screen) {
  switch (screen) {
    case "company":
      return 0;
    case "documents":
      return 1;
    case "representatives":
      return 2;
    case "review":
      return 3;
    case "submitted":
      return 4;
    default:
      return 0;
  }
}
const TERMINAL_STATUSES = new Set(["COMPLETED", "FAILED", "COMPLETED_WITHOUT_REPRESENTATIVES", "NEEDS_MANUAL_VERIFICATION", "APPROVED", "REJECTED", "EXPIRED"]);
function isTerminalBusinessStatus(status) {
  return TERMINAL_STATUSES.has(status || "");
}
/**
 * Validates Step 1: Company Profile inputs.
 */
function canProceedFromCompany(profile) {
  if (!profile) return false;
  const legalNameOk = Boolean(profile.legalName && profile.legalName.trim().length >= 2);
  const taxIdOk = Boolean(profile.taxId && profile.taxId.trim().length >= 4);
  const countryOk = Boolean(profile.country && profile.country.trim().length >= 2);
  const entityTypeOk = Boolean(profile.entityType && profile.entityType.trim().length >= 1);
  const emailOk = Boolean(profile.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(profile.email.trim()));
  const phoneOk = Boolean(profile.phone && profile.phone.replace(/\D/g, "").length >= 7);
  const streetOk = Boolean(profile.address?.street && profile.address.street.trim().length >= 3);
  const cityOk = Boolean(profile.address?.city && profile.address.city.trim().length >= 2);
  return legalNameOk && taxIdOk && countryOk && entityTypeOk && emailOk && phoneOk && streetOk && cityOk;
}
function isActiveValidDoc(doc) {
  const status = String(doc.status || "").toUpperCase();
  return status !== "REJECTED" && !doc.supersededAt;
}
/**
 * Validates Step 2: Corporate Document Collection.
 * Requires at least a business existence certificate and a tax document unless partial submission with notes is enabled.
 */
function canProceedFromDocuments(docs, requiredSlots, options) {
  if (options?.allowPartialSubmissionWithNotes) {
    return true;
  }
  if (!Array.isArray(docs) || docs.length === 0) return false;
  const activeDocs = docs.filter(isActiveValidDoc);
  if (activeDocs.length === 0) return false;
  if (Array.isArray(requiredSlots) && requiredSlots.length > 0) {
    const mandatory = requiredSlots.filter(s => s.required);
    if (mandatory.length === 0) return activeDocs.length > 0;
    return mandatory.every(slot => activeDocs.some(d => slot.documentType ? d.documentType === slot.documentType || d.category === slot.category : d.category === slot.category));
  }
  const hasBusinessDoc = activeDocs.some(d => d.category === "business_document");
  const hasTaxDoc = activeDocs.some(d => d.category === "tax_document");
  return hasBusinessDoc && hasTaxDoc;
}
/**
 * Validates Step 3: Beneficial Ownership & Legal Representatives.
 * Requires at least 1 valid representative, and total ownership <= 100% when ownership collection is enabled.
 */
function canProceedFromRepresentatives(reps, options) {
  if (!Array.isArray(reps) || reps.length === 0) return false;
  const hasRep = reps.some(r => r.firstName?.trim() && r.lastName?.trim() && r.documentNumber?.trim() && r.role);
  if (!hasRep) return false;
  if (options?.collectOwnershipPercentage !== false) {
    const totalOwnership = reps.reduce((sum, r) => sum + (Number(r.ownershipPercentage) || 0), 0);
    return totalOwnership <= 100;
  }
  return true;
}
/**
 * Counts how many representatives have completed biometric KYC.
 */
function countVerifiedRepresentatives(reps) {
  if (!Array.isArray(reps)) return 0;
  return reps.filter(r => r.kycStatus === "COMPLETED").length;
}
/**
 * Checks whether the minimum number of representatives required by the flow policy have completed KYC.
 */
function hasRequiredVerifiedRepresentative(reps, policy) {
  if (policy && policy.requireRepresentativeKyc === false && !(policy.enableProgressiveTiers && policy.tier1RequiresRepresentativeKyc)) {
    return true;
  }
  const minRequired = policy?.minVerifiedRepresentatives ?? 1;
  return countVerifiedRepresentatives(reps) >= minRequired;
}
/**
 * Validates Step 5: Submission requirement (legal declaration checked).
 */
function canSubmitReview(legalAttestation) {
  return legalAttestation === true;
}
/**
 * Resolves which screen to resume when a session is loaded from backend.
 */
function resolveResumeStep(currentStep, status) {
  if (String(status || "").toUpperCase() === "CHANGES_REQUESTED") return "documents";
  if (isTerminalBusinessStatus(status)) return "submitted";
  switch (currentStep) {
    case "documents":
    case "corporate_documents":
      return "documents";
    case "representatives":
    case "members":
      return "representatives";
    case "review":
    case "attestation":
      return "review";
    case "submitted":
    case "completed":
    case "end":
      return "submitted";
    case "company":
    case "company_profile":
    default:
      return "company";
  }
}

/***/ }),

/***/ 22100:
/*!*********************************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/verify-business-session.service.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_BUSINESS_FLOW_POLICY: () => (/* binding */ DEFAULT_BUSINESS_FLOW_POLICY),
/* harmony export */   VerifyBusinessSessionService: () => (/* binding */ VerifyBusinessSessionService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common/http */ 21626);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! rxjs */ 62087);
/* harmony import */ var app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! app/core/classes/project.class */ 32768);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! environments/environment */ 45312);
/* harmony import */ var _verify_business_flow__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./verify-business-flow */ 94761);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var app_modules_auth_passwordless_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! app/modules/auth/passwordless.service */ 1598);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/router */ 7901);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var _smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../smart-link/smart-link-runtime.service */ 17258);
/* harmony import */ var app_core_embed_verifik_embed_bridge_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! app/core/embed/verifik-embed-bridge.service */ 61741);












const DEFAULT_BUSINESS_FLOW_POLICY = {
  collectOwnershipPercentage: true,
  collectUboDeclaration: true,
  allowSelfAsRepresentative: true,
  requireRepresentativeKyc: true,
  minVerifiedRepresentatives: 1,
  collectUseCase: false,
  allowPartialSubmissionWithNotes: false,
  enableProgressiveTiers: false,
  tier1RequiresRepresentativeKyc: true,
  tier2RequiresAllMandatoryDocs: true
};
const DEFAULT_COMPANY_PROFILE = {
  legalName: "",
  commercialName: "",
  taxId: "",
  checkDigit: "",
  country: "CO",
  entityType: "SAS",
  address: {
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "CO"
  },
  email: "",
  phone: "",
  industry: "",
  website: "",
  intendedUseCase: "",
  expectedMonthlyVolume: "",
  privacyPolicyUrl: ""
};
class VerifyBusinessSessionService {
  constructor(_http, _passwordless, _router, _transloco, _smartLink, _embedBridge) {
    this._http = _http;
    this._passwordless = _passwordless;
    this._router = _router;
    this._transloco = _transloco;
    this._smartLink = _smartLink;
    this._embedBridge = _embedBridge;
    this.apiUrl = environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiUrl;
    this.busy = false;
    this.compact = false;
    this.error = null;
    this.history = [];
    this.previewStyle = null;
    this.project = null;
    this.projectFlow = null;
    this.rawBranding = {};
    this.projectId = "";
    this.registrationId = "";
    this.token = null;
    this.screen = "loading";
    this.styleId = "a";
    this.flowPolicy = {
      ...DEFAULT_BUSINESS_FLOW_POLICY
    };
    this.apiDocumentSlots = [];
    this.missingDocumentNotes = [];
    this.submissionNotes = "";
    this.requestedDocuments = [];
    this.dossierStatus = "ONGOING";
    this.kybTier = "none";
    this.company = {
      ...DEFAULT_COMPANY_PROFILE,
      address: {
        ...DEFAULT_COMPANY_PROFILE.address
      }
    };
    this.documents = [];
    this.representatives = [];
    this.legalAttestation = false;
    this.submissionResult = null;
    this.redirectCountdown = 7;
    this.activeRepForKyc = null;
    this.kycModalOpen = false;
    this.changed = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
    this._destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_6__.Subject();
    this._pollTimer = null;
    this._redirectTimer = null;
  }
  ngOnDestroy() {
    this.stopPolling();
    this._stopRedirectTimer();
    this._destroy$.next();
    this._destroy$.complete();
  }
  get showHeader() {
    return this.screen !== "loading" && this.screen !== "upgrade" && this.screen !== "submitted" && this.screen !== "error";
  }
  get activeLang() {
    return this._transloco.getActiveLang() || "es";
  }
  get languages() {
    const langs = this._transloco.getAvailableLangs();
    if (!Array.isArray(langs)) return [];
    return langs.map(lang => typeof lang === "string" ? {
      id: lang,
      label: lang
    } : {
      id: lang.id,
      label: lang.label || lang.id
    });
  }
  setLanguage(lang) {
    this._transloco.setActiveLang(lang);
    this.changed.next();
  }
  _getAuthHeaders() {
    let headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpHeaders();
    if (this.token) {
      headers = headers.set("Authorization", `Bearer ${this.token}`).set("x-session-token", this.token);
    }
    return headers;
  }
  open(projectId, tokenFromQuery) {
    this.projectId = projectId;
    this.screen = "loading";
    this.error = null;
    this.changed.next();
    const savedToken = this._readSavedToken(projectId);
    const hasExplicitQueryToken = Boolean(tokenFromQuery?.trim());
    const effectiveToken = tokenFromQuery?.trim() || savedToken;
    this._passwordless.requestProject(projectId, "onboarding").pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this._destroy$)).subscribe({
      next: response => {
        this.rawBranding = response.data?.branding || {};
        this.project = new app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_0__.Project({
          ...response.data,
          type: "onboarding"
        });
        this.projectFlow = this.project.getProjectFlowByTarget("business") || this.project.getOnboardingProjectFlow();
        const defaultLang = response.data?.defaultLanguage;
        if (typeof defaultLang === "string" && defaultLang.trim()) {
          const normalized = defaultLang.trim().toLowerCase();
          this._transloco.setActiveLang(normalized);
        }
        if (!response.planCode) {
          this.screen = "upgrade";
          this.changed.next();
          return;
        }
        this.loadFlowConfig();
        if (effectiveToken) {
          this._resumeWithToken(effectiveToken, hasExplicitQueryToken);
        } else {
          this._createNewSession(true);
        }
      },
      error: err => {
        this.error = err?.error?.message || "Error al cargar la configuración del proyecto";
        this.screen = "error";
        this.changed.next();
      }
    });
  }
  loadFlowConfig(country) {
    if (!this.projectId) return;
    const countryParam = encodeURIComponent(country || this.company.country || "Colombia");
    this._http.get(`${this.apiUrl}/v2/business-registrations/flow-config/${this.projectId}?country=${countryParam}`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this._destroy$), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(null))).subscribe(res => {
      if (res?.success && res?.data) {
        if (res.data.flowPolicy) {
          this.flowPolicy = {
            ...DEFAULT_BUSINESS_FLOW_POLICY,
            ...res.data.flowPolicy
          };
        }
        if (Array.isArray(res.data.documentSlots)) {
          this.apiDocumentSlots = res.data.documentSlots;
        }
        this.changed.next();
      }
    });
  }
  _createNewSession(forceNew = true) {
    const payload = {
      projectId: this.projectId,
      projectFlowId: this.projectFlow?._id,
      forceNew
    };
    this._http.post(`${this.apiUrl}/v2/business-registrations`, payload).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this._destroy$)).subscribe({
      next: res => {
        if (res?.success && res?.data) {
          this._applyDossier(res.data);
          const regDoc = res.data.businessRegistration || res.data;
          this._applyResumeScreen(regDoc?.currentStep, regDoc?.status);
        } else {
          this.screen = "company";
        }
        this.changed.next();
      },
      error: () => {
        // Fallback to local new session if backend sandbox is offline
        this.screen = "company";
        this.changed.next();
      }
    });
  }
  _resumeWithToken(token, isExplicitQueryToken = false) {
    this.token = token;
    this._http.get(`${this.apiUrl}/v2/business-registrations/session/${token}`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.takeUntil)(this._destroy$)).subscribe({
      next: res => {
        if (res?.success && res?.data) {
          const regDoc = res.data.businessRegistration || res.data;
          const status = String(regDoc?.status || "").toUpperCase();
          if (!isExplicitQueryToken && ["COMPLETED", "COMPLETED_WITHOUT_REPRESENTATIVES", "FAILED", "EXPIRED"].includes(status)) {
            this._clearSavedToken(this.projectId);
            this.token = null;
            this.registrationId = "";
            this._createNewSession(true);
            return;
          }
          this._applyDossier(res.data);
          this._applyResumeScreen(regDoc?.currentStep, regDoc?.status);
        } else {
          this.screen = "company";
        }
        this.changed.next();
      },
      error: err => {
        this._clearSavedToken(this.projectId);
        this.token = null;
        this.registrationId = "";
        if (isExplicitQueryToken) {
          this.error = err?.error?.message || "Your verification session expired or is invalid. Please launch verification again from your account.";
          this.screen = "error";
          this.changed.next();
          return;
        }
        this._createNewSession(true);
      }
    });
  }
  _applyResumeScreen(currentStep, status) {
    const resolved = (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_2__.resolveResumeStep)(currentStep, status);
    const stepOrder = ["company", "documents", "representatives", "review"];
    const idx = stepOrder.indexOf(resolved);
    if (idx > 0) {
      this.history = stepOrder.slice(0, idx);
    } else {
      this.history = [];
    }
    this.screen = resolved;
  }
  _applyDossier(dossier) {
    const regDoc = dossier.businessRegistration || dossier;
    const resolvedToken = dossier.token || dossier.sessionToken || regDoc?.sessionToken;
    if (resolvedToken) {
      this.token = resolvedToken;
      this._saveToken(this.projectId, resolvedToken);
    }
    if (dossier._id || dossier.registrationId || regDoc?._id) {
      this.registrationId = dossier.registrationId || dossier._id || regDoc._id;
    }
    const incomingPolicy = regDoc?.flowPolicy || dossier.flowPolicy;
    if (incomingPolicy && typeof incomingPolicy === "object") {
      this.flowPolicy = {
        ...DEFAULT_BUSINESS_FLOW_POLICY,
        ...incomingPolicy
      };
    }
    const incomingSlots = dossier.documentSlots || regDoc?.documentSlots;
    if (Array.isArray(incomingSlots)) {
      this.apiDocumentSlots = incomingSlots;
    }
    if (regDoc?.status || dossier.status) {
      this.dossierStatus = regDoc?.status || dossier.status;
    }
    if (regDoc?.kybTier || dossier.kybTier) {
      this.kybTier = regDoc?.kybTier || dossier.kybTier;
    }
    const rawNotes = regDoc?.missingDocumentNotes ?? dossier.missingDocumentNotes;
    if (Array.isArray(rawNotes)) {
      this.missingDocumentNotes = rawNotes;
    }
    const rawSubmissionNotes = regDoc?.submissionNotes ?? dossier.submissionNotes;
    if (typeof rawSubmissionNotes === "string") {
      this.submissionNotes = rawSubmissionNotes;
    }
    const rawRequestedDocs = regDoc?.requestedDocuments ?? dossier.requestedDocuments;
    if (Array.isArray(rawRequestedDocs)) {
      this.requestedDocuments = rawRequestedDocs;
    }
    const info = regDoc?.businessDetails || regDoc?.companyInfo;
    if (info && (info.legalName || info.taxId || info.email)) {
      const addrObj = typeof info.address === "object" && info.address !== null ? info.address : null;
      this.company = {
        ...DEFAULT_COMPANY_PROFILE,
        legalName: info.legalName || "",
        commercialName: info.commercialName || info.tradeName || "",
        taxId: info.taxId || "",
        checkDigit: info.checkDigit !== undefined && info.checkDigit !== null ? String(info.checkDigit) : "",
        country: info.country || "CO",
        entityType: info.entityType || "SAS",
        email: info.email || "",
        phone: info.phone || "",
        industry: info.industry || info.economicActivityCode || "",
        website: info.website || "",
        intendedUseCase: info.intendedUseCase || "",
        expectedMonthlyVolume: info.expectedMonthlyVolume || "",
        privacyPolicyUrl: info.privacyPolicyUrl || "",
        address: {
          ...DEFAULT_COMPANY_PROFILE.address,
          street: addrObj?.street || info.addressLine1 || (typeof info.address === "string" ? info.address : "") || "",
          city: addrObj?.city || info.city || "",
          state: addrObj?.state || info.state || "",
          postalCode: addrObj?.postalCode || info.postalCode || "",
          country: addrObj?.country || info.country || "CO"
        }
      };
    }
    const rawDocs = Array.isArray(regDoc?.documents) ? regDoc.documents : Array.isArray(regDoc?.corporateDocuments) ? regDoc.corporateDocuments : null;
    if (rawDocs) {
      this.documents = rawDocs.map(d => ({
        _id: d._id,
        category: d.category,
        documentType: d.documentType || d.ocrData?.documentType || "",
        documentTypeName: d.documentTypeName || d.ocrData?.documentTypeName || "",
        promptTemplateId: d.promptTemplate || d.ocrData?.promptTemplateId || "",
        filename: d.filename || d.fileName || "documento",
        fileUrl: d.fileUrl || d.url,
        mimeType: d.mimeType || "application/pdf",
        status: d.status || "uploaded",
        rejectionReason: d.rejectionReason,
        version: d.version,
        supersededAt: d.supersededAt,
        ocrData: d.ocrData,
        uploadedAt: d.uploadedAt
      }));
    }
    const rawReps = Array.isArray(regDoc?.representatives) ? regDoc.representatives : Array.isArray(regDoc?.companyMembers) ? regDoc.companyMembers : null;
    if (rawReps) {
      this.representatives = rawReps.map(r => {
        const full = String(r.fullName || "").trim();
        const parts = full ? full.split(/\s+/) : [];
        return {
          _id: r._id,
          firstName: r.firstName || parts[0] || "",
          lastName: r.lastName || parts.slice(1).join(" ") || "",
          role: r.role || "legal_representative",
          isUBO: Boolean(r.isUBO),
          ownershipPercentage: Number(r.ownershipPercentage) || 0,
          documentType: r.documentType || "CC",
          documentNumber: r.documentNumber || "",
          email: r.email || "",
          phone: r.phone || "",
          kycStatus: r.kycStatus || "PENDING",
          kycAppRegistration: r.kycAppRegistration,
          kycToken: r.kycToken || r.invitationToken || "",
          inviteSentAt: r.inviteSentAt || r.invitedAt
        };
      });
    }
  }
  saveCompany(profile) {
    this.busy = true;
    this.error = null;
    this.company = {
      ...profile
    };
    if (this.company.country === "CO" && this.company.taxId && !this.company.checkDigit) {
      this.company.checkDigit = (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_2__.calculateCheckDigit)(this.company.taxId);
    }
    if (!this.registrationId) {
      this.busy = false;
      this.loadFlowConfig(this.company.country);
      this.goTo("documents");
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(true);
    }
    const addr = this.company.address || {};
    const apiPayload = {
      legalName: this.company.legalName || "",
      commercialName: this.company.commercialName || "",
      taxId: this.company.taxId || "",
      checkDigit: this.company.checkDigit || "",
      country: this.company.country || "CO",
      entityType: this.company.entityType || "SAS",
      address: [addr.street, addr.city, addr.state, addr.postalCode].filter(Boolean).join(", "),
      addressLine1: addr.street || "",
      city: addr.city || "",
      state: addr.state || "",
      postalCode: addr.postalCode || "",
      email: this.company.email || "",
      phone: this.company.phone || "",
      website: this.company.website || "",
      economicActivityCode: this.company.industry || "",
      intendedUseCase: this.company.intendedUseCase || "",
      expectedMonthlyVolume: this.company.expectedMonthlyVolume || "",
      privacyPolicyUrl: this.company.privacyPolicyUrl || ""
    };
    return this._http.patch(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/company`, apiPayload, {
      headers: this._getAuthHeaders()
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_11__.map)(res => {
      this.busy = false;
      if (res?.success && res?.data) {
        this._applyDossier(res.data);
      }
      this.loadFlowConfig(this.company.country);
      this.goTo("documents");
      return true;
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(err => {
      this.busy = false;
      this.error = err?.error?.message || "Error al guardar el perfil de la compañía";
      this.changed.next();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(false);
    }));
  }
  saveDocumentNotes(missingDocumentNotes, submissionNotes) {
    this.missingDocumentNotes = [...missingDocumentNotes];
    this.submissionNotes = submissionNotes || "";
    if (!this.registrationId) {
      this.changed.next();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(true);
    }
    this.busy = true;
    this.error = null;
    return this._http.patch(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/document-notes`, {
      missingDocumentNotes: this.missingDocumentNotes,
      submissionNotes: this.submissionNotes
    }, {
      headers: this._getAuthHeaders()
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_11__.map)(res => {
      this.busy = false;
      if (res?.success && res?.data) {
        this._applyDossier(res.data);
      }
      this.changed.next();
      return true;
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(err => {
      this.busy = false;
      this.error = err?.error?.message || "Error al guardar las notas de documentos";
      this.changed.next();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(false);
    }));
  }
  uploadDocument(category, file, fileBase64, meta) {
    this.busy = true;
    this.error = null;
    const payload = {
      category,
      documentType: meta?.documentType || undefined,
      promptTemplateId: meta?.promptTemplateId || undefined,
      fileBase64,
      filename: file.name,
      mimeType: file.type || "application/pdf"
    };
    if (!this.registrationId) {
      this.busy = false;
      const localDoc = {
        _id: "local_" + Date.now(),
        category,
        documentType: meta?.documentType,
        documentTypeName: meta?.documentTypeName,
        promptTemplateId: meta?.promptTemplateId,
        filename: file.name,
        mimeType: file.type || "application/pdf",
        size: file.size,
        status: "uploaded",
        uploadedAt: new Date().toISOString()
      };
      this.documents = [...this.documents, localDoc];
      this.changed.next();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(localDoc);
    }
    return this._http.post(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/documents`, payload, {
      headers: this._getAuthHeaders()
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_11__.map)(res => {
      this.busy = false;
      if (res?.success && res?.data) {
        if (res.data.businessRegistration) {
          this._applyDossier(res.data.businessRegistration);
          const docPayload = res.data.document;
          const matched = docPayload?._id ? this.documents.find(d => d._id === docPayload._id) : this.documents[this.documents.length - 1];
          this.changed.next();
          return matched || {
            _id: docPayload?._id || "doc_" + Date.now(),
            category: docPayload?.category || category,
            documentType: docPayload?.documentType || meta?.documentType,
            documentTypeName: docPayload?.documentTypeName || meta?.documentTypeName,
            promptTemplateId: docPayload?.promptTemplate || meta?.promptTemplateId,
            filename: docPayload?.filename || docPayload?.fileName || file.name,
            fileUrl: docPayload?.fileUrl || docPayload?.url,
            mimeType: docPayload?.mimeType || file.type,
            size: file.size,
            status: docPayload?.status || "uploaded",
            ocrData: docPayload?.ocrData,
            uploadedAt: new Date().toISOString()
          };
        }
        const docPayload = res.data.document || res.data;
        const newDoc = {
          _id: docPayload._id || "doc_" + Date.now(),
          category: docPayload.category || category,
          documentType: docPayload.documentType || meta?.documentType,
          documentTypeName: docPayload.documentTypeName || docPayload.ocrData?.documentTypeName || meta?.documentTypeName,
          promptTemplateId: docPayload.promptTemplate || docPayload.ocrData?.promptTemplateId || meta?.promptTemplateId,
          filename: docPayload.filename || docPayload.fileName || file.name,
          fileUrl: docPayload.fileUrl || docPayload.url,
          mimeType: docPayload.mimeType || file.type,
          size: file.size,
          status: docPayload.status || "uploaded",
          rejectionReason: docPayload.rejectionReason,
          version: docPayload.version,
          supersededAt: docPayload.supersededAt,
          ocrData: docPayload.ocrData,
          uploadedAt: new Date().toISOString()
        };
        this.documents = [...this.documents, newDoc];
        this.changed.next();
        return newDoc;
      }
      return null;
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(err => {
      this.busy = false;
      this.error = err?.error?.message || "Error al subir el documento corporativo";
      this.changed.next();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(null);
    }));
  }
  removeDocument(docIndex) {
    this.documents.splice(docIndex, 1);
    this.changed.next();
  }
  saveRepresentative(rep) {
    this.busy = true;
    this.error = null;
    if (!this.registrationId) {
      this.busy = false;
      const existingIndex = this.representatives.findIndex(r => r.documentNumber === rep.documentNumber);
      if (existingIndex >= 0) {
        this.representatives[existingIndex] = {
          ...rep
        };
      } else {
        this.representatives.push({
          ...rep,
          _id: "local_rep_" + Date.now()
        });
      }
      this.changed.next();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(true);
    }
    const repPayload = {
      ...rep,
      fullName: `${rep.firstName || ""} ${rep.lastName || ""}`.trim() || "Representative"
    };
    return this._http.post(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/representatives`, repPayload, {
      headers: this._getAuthHeaders()
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_11__.map)(res => {
      this.busy = false;
      const updatedRaw = res?.data?.member || res?.data;
      if (res?.success && updatedRaw) {
        const full = String(updatedRaw.fullName || "").trim();
        const parts = full ? full.split(/\s+/) : [];
        const updated = {
          _id: updatedRaw._id,
          firstName: updatedRaw.firstName || rep.firstName || parts[0] || "",
          lastName: updatedRaw.lastName || rep.lastName || parts.slice(1).join(" ") || "",
          role: updatedRaw.role || rep.role,
          isUBO: Boolean(updatedRaw.isUBO),
          ownershipPercentage: Number(updatedRaw.ownershipPercentage) || 0,
          documentType: updatedRaw.documentType || rep.documentType,
          documentNumber: String(updatedRaw.documentNumber || rep.documentNumber),
          email: updatedRaw.email || rep.email,
          phone: updatedRaw.phone || rep.phone,
          kycStatus: updatedRaw.kycStatus || "PENDING",
          kycAppRegistration: updatedRaw.kycAppRegistration,
          kycToken: updatedRaw.kycToken || updatedRaw.invitationToken || "",
          inviteSentAt: updatedRaw.inviteSentAt || updatedRaw.invitedAt
        };
        const idx = this.representatives.findIndex(r => r._id && r._id === updated._id || r.documentNumber === updated.documentNumber);
        if (idx >= 0) {
          this.representatives[idx] = updated;
        } else {
          this.representatives.push(updated);
        }
      }
      this.changed.next();
      return true;
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(err => {
      this.busy = false;
      this.error = err?.error?.message || "Error al registrar el representante";
      this.changed.next();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(false);
    }));
  }
  removeRepresentative(repIndex) {
    this.representatives.splice(repIndex, 1);
    this.changed.next();
  }
  dispatchRepInvite(rep, channel = "email") {
    if (!this.registrationId || !rep._id) {
      rep.inviteSentAt = new Date().toISOString();
      this.changed.next();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(true);
    }
    const body = {
      channel,
      origin: typeof window !== "undefined" ? window.location.origin : "https://access.verifik.co",
      language: this.activeLang
    };
    return this._http.post(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/representatives/${rep._id}/dispatch-invite`, body, {
      headers: this._getAuthHeaders()
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_11__.map)(res => {
      if (res?.success) {
        rep.inviteSentAt = new Date().toISOString();
        if (res?.data?.kycToken) {
          rep.kycToken = res.data.kycToken;
        }
        this.changed.next();
        return true;
      }
      return false;
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(false)));
  }
  startPollingRepKyc() {
    this.stopPolling();
    this._pollTimer = setInterval(() => {
      if (!this.token) return;
      this._http.get(`${this.apiUrl}/v2/business-registrations/session/${this.token}`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_12__.timeout)(4000), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(null))).subscribe(res => {
        if (res?.success && res?.data) {
          this._applyDossier(res.data);
          if (this.activeRepForKyc) {
            const matched = this.representatives.find(r => r._id === this.activeRepForKyc?._id || r.documentNumber === this.activeRepForKyc?.documentNumber);
            if (matched) {
              this.activeRepForKyc = matched;
              if (matched.kycStatus === "COMPLETED") {
                this.closeKycModal();
              }
            }
          }
          this.changed.next();
        }
      });
    }, 3000);
  }
  stopPolling() {
    if (this._pollTimer) {
      clearInterval(this._pollTimer);
      this._pollTimer = null;
    }
  }
  openKycModal(rep) {
    this.activeRepForKyc = rep;
    this.kycModalOpen = true;
    this.startPollingRepKyc();
    this.changed.next();
  }
  closeKycModal() {
    this.kycModalOpen = false;
    this.activeRepForKyc = null;
    this.stopPolling();
    this.changed.next();
  }
  submitRegistration() {
    this.busy = true;
    this.error = null;
    const payload = {
      legalAttestation: true,
      signatureDate: new Date().toISOString(),
      missingDocumentNotes: this.missingDocumentNotes,
      submissionNotes: this.submissionNotes
    };
    if (!this.registrationId) {
      this.busy = false;
      this.screen = "submitted";
      this.submissionResult = {
        status: "COMPLETED",
        registrationId: "REG-" + Date.now().toString().slice(-6)
      };
      this._startRedirectCountdown();
      this.changed.next();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(true);
    }
    return this._http.post(`${this.apiUrl}/v2/business-registrations/${this.registrationId}/submit`, payload, {
      headers: this._getAuthHeaders()
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_11__.map)(res => {
      this.busy = false;
      this.submissionResult = res?.data || {
        status: "COMPLETED"
      };
      this.screen = "submitted";
      if (this._embedBridge?.isEmbedded) {
        this._embedBridge.emit("verifik:completed", {
          flowType: "kyb",
          status: "In Review",
          projectFlowId: this.projectFlow?._id || null,
          linkedRecordId: this.registrationId || null
        });
      } else {
        this._startRedirectCountdown();
      }
      this.changed.next();
      return true;
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(err => {
      this.busy = false;
      const errCode = String(err?.error?.code || err?.error?.error || "");
      const errMsg = String(err?.error?.message || "");
      if (err?.status === 400 && (errCode === "representative_kyc_required" || errMsg.includes("representative_kyc_required"))) {
        this.error = this._transloco.translate("verifyBusiness.errRepresentativeKycRequired") || "At least one legal representative must complete identity verification (KYC) before submitting.";
      } else {
        this.error = errMsg || "Error al completar la verificación empresarial";
      }
      this.changed.next();
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(false);
    }));
  }
  _isFinalizedSubmission() {
    const status = String(this.submissionResult?.status || "").trim();
    return status === "COMPLETED" || status === "COMPLETED_WITHOUT_REPRESENTATIVES";
  }
  redirectNow() {
    this._stopRedirectTimer();
    if (this._smartLink?.hasActiveSession()) {
      if (this._isFinalizedSubmission() && this.token) {
        void this._smartLink.finalizeAndHandoff({
          outcomeType: "kyb",
          token: this.token
        });
      } else {
        const shortCode = this._smartLink.getActiveSession()?.shortCode;
        if (shortCode) {
          this._smartLink.reportEvent(shortCode, {
            type: "IN_PROGRESS",
            step: String(this.submissionResult?.status || "pending_review").toLowerCase(),
            summary: "Business verification pending review",
            registrationToken: this.token || undefined,
            outcomeType: "kyb"
          }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(null))).subscribe();
        }
      }
      return;
    }
    const redirectUrl = this.projectFlow?.integrations?.redirectUrl;
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  }
  _startRedirectCountdown() {
    const hasSmartLink = Boolean(this._smartLink?.hasActiveSession());
    if (hasSmartLink && (!this._isFinalizedSubmission() || !this.token)) {
      const shortCode = this._smartLink?.getActiveSession()?.shortCode;
      if (shortCode) {
        this._smartLink?.reportEvent(shortCode, {
          type: "IN_PROGRESS",
          step: String(this.submissionResult?.status || "pending_review").toLowerCase(),
          summary: "Business verification pending review",
          registrationToken: this.token || undefined,
          outcomeType: "kyb"
        }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.of)(null))).subscribe();
      }
      return;
    }
    const redirectUrl = this.projectFlow?.integrations?.redirectUrl;
    if (!hasSmartLink && !redirectUrl) return;
    this.redirectCountdown = 7;
    this._stopRedirectTimer();
    this._redirectTimer = setInterval(() => {
      this.redirectCountdown--;
      if (this.redirectCountdown <= 0) {
        this.redirectNow();
      }
      this.changed.next();
    }, 1000);
  }
  _stopRedirectTimer() {
    if (this._redirectTimer) {
      clearInterval(this._redirectTimer);
      this._redirectTimer = null;
    }
  }
  goTo(nextScreen) {
    if (this.screen !== nextScreen && this.screen !== "loading") {
      this.history.push(this.screen);
    }
    this.screen = nextScreen;
    this.error = null;
    this.changed.next();
  }
  jumpToStep(step) {
    if (this.screen === "loading" || this.screen === "upgrade" || this.screen === "submitted" || this.screen === "error" || this.screen === step) {
      return;
    }
    const stepOrder = ["company", "documents", "representatives", "review"];
    const idx = stepOrder.indexOf(step);
    if (idx > 0) {
      this.history = stepOrder.slice(0, idx);
    } else {
      this.history = [];
    }
    this.screen = step;
    this.error = null;
    this.changed.next();
  }
  back() {
    if (this.history.length > 0) {
      this.screen = this.history.pop() || "company";
      this.error = null;
      this.changed.next();
    }
  }
  canProceedFromStep(step) {
    switch (step) {
      case "company":
        return (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_2__.canProceedFromCompany)(this.company);
      case "documents":
        return (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_2__.canProceedFromDocuments)(this.documents, undefined, {
          allowPartialSubmissionWithNotes: this.flowPolicy.allowPartialSubmissionWithNotes
        });
      case "representatives":
        return (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_2__.canProceedFromRepresentatives)(this.representatives, {
          collectOwnershipPercentage: this.flowPolicy.collectOwnershipPercentage
        });
      case "review":
        return (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_2__.canSubmitReview)(this.legalAttestation);
      default:
        return false;
    }
  }
  _saveToken(projectId, token) {
    const key = `verifik_business_token_${projectId}`;
    try {
      localStorage.setItem(key, token);
    } catch {}
    try {
      sessionStorage.setItem(key, token);
    } catch {}
  }
  _readSavedToken(projectId) {
    const key = `verifik_business_token_${projectId}`;
    try {
      const fromLocal = localStorage.getItem(key);
      if (fromLocal) return fromLocal;
    } catch {}
    try {
      const fromSession = sessionStorage.getItem(key);
      if (fromSession) {
        try {
          localStorage.setItem(key, fromSession);
        } catch {}
        return fromSession;
      }
    } catch {}
    return null;
  }
  _clearSavedToken(projectId) {
    const key = `verifik_business_token_${projectId}`;
    try {
      localStorage.removeItem(key);
    } catch {}
    try {
      sessionStorage.removeItem(key);
    } catch {}
  }
  static #_ = this.ɵfac = function VerifyBusinessSessionService_Factory(t) {
    return new (t || VerifyBusinessSessionService)(_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_7__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinject"](app_modules_auth_passwordless_service__WEBPACK_IMPORTED_MODULE_3__.PasswordlessService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_14__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_15__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinject"](_smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_4__.SmartLinkRuntimeService, 8), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵinject"](app_core_embed_verifik_embed_bridge_service__WEBPACK_IMPORTED_MODULE_5__.VerifikEmbedBridgeService, 8));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineInjectable"]({
    token: VerifyBusinessSessionService,
    factory: VerifyBusinessSessionService.ɵfac
  });
}


/***/ }),

/***/ 87082:
/*!*********************************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/verify-business-shell.component.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VerifyBusinessShellComponent: () => (/* binding */ VerifyBusinessShellComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! rxjs */ 84572);
/* harmony import */ var app_core_validation__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! app/core/validation */ 61102);
/* harmony import */ var _verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./verify-business-session.service */ 22100);
/* harmony import */ var _components_business_company_form_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/business-company-form.component */ 37171);
/* harmony import */ var _components_business_documents_upload_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/business-documents-upload.component */ 69807);
/* harmony import */ var _components_business_representatives_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/business-representatives.component */ 23611);
/* harmony import */ var _components_business_rep_kyc_modal_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/business-rep-kyc-modal.component */ 17274);
/* harmony import */ var _components_business_review_submit_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/business-review-submit.component */ 406);
/* harmony import */ var _verify_business_flow__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./verify-business-flow */ 94761);
/* harmony import */ var _verify_verify_style__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../verify/verify-style */ 29408);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/router */ 7901);
/* harmony import */ var _smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../smart-link/smart-link-runtime.service */ 17258);



















function VerifyBusinessShellComponent_ng_container_0_header_7_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function VerifyBusinessShellComponent_ng_container_0_header_7_button_1_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r17);
      const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r16.session.back());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "svg", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](2, "path", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-label", t_r1("verifyBusiness.back"));
  }
}
function VerifyBusinessShellComponent_ng_container_0_header_7_img_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "img", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("load", function VerifyBusinessShellComponent_ng_container_0_header_7_img_3_Template_img_load_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r20);
      const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r19.onLogoLoad($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("src", ctx_r15.session.project == null ? null : ctx_r15.session.project.branding == null ? null : ctx_r15.session.project.branding.logo, _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵsanitizeUrl"])("alt", ctx_r15.projectName)("ngClass", "logo-" + ctx_r15.logoMetrics.shape);
  }
}
function VerifyBusinessShellComponent_ng_container_0_header_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "header", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](1, VerifyBusinessShellComponent_ng_container_0_header_7_button_1_Template, 3, 1, "button", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](3, VerifyBusinessShellComponent_ng_container_0_header_7_img_3_Template, 1, 3, "img", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "div", 18)(7, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](8, "KYB SmartBusiness");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.session.history.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("--logo-h", ctx_r2.logoMetrics.heightPx, "px")("--logo-max-w", ctx_r2.logoMetrics.maxWidthPx, "px");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("data-logo-shape", ctx_r2.logoMetrics.shape);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r2.session.project == null ? null : ctx_r2.session.project.branding == null ? null : ctx_r2.session.project.branding.logo);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r2.projectName);
  }
}
function VerifyBusinessShellComponent_ng_container_0_nav_8_li_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r25 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "li", 28)(1, "button", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function VerifyBusinessShellComponent_ng_container_0_nav_8_li_2_Template_button_click_1_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r25);
      const seg_r22 = restoredCtx.$implicit;
      const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r24.session.jumpToStep(seg_r22.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "span", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "span", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const seg_r22 = ctx.$implicit;
    const i_r23 = ctx.index;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2).$implicit;
    const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("filled", i_r23 <= ctx_r21.progressAt)("current", i_r23 === ctx_r21.progressAt);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-current", i_r23 === ctx_r21.progressAt ? "step" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](seg_r22.number);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r21.getSegmentLabel(seg_r22, t_r1));
  }
}
function VerifyBusinessShellComponent_ng_container_0_nav_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "nav", 23)(1, "ol", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](2, VerifyBusinessShellComponent_ng_container_0_nav_8_li_2_Template, 6, 7, "li", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](3, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](4, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("aria-label", t_r1("verifyBusiness.progressNavLabel") || "Business verification steps");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngForOf", ctx_r3.segments);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("width", (ctx_r3.progressAt + 1) / ctx_r3.segments.length * 100, "%");
  }
}
function VerifyBusinessShellComponent_ng_container_0_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "p", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](t_r1("verifyBusiness.loadingConfig") || "Cargando flujo de verificaci\u00F3n empresarial...");
  }
}
function VerifyBusinessShellComponent_ng_container_0_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 32)(1, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "svg", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](3, "path", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](4, "h1", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](t_r1("verifyBusiness.upgradeTitle") || "Plan Inactivo");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](t_r1("verifyBusiness.upgradeBody") || "Este proyecto requiere cr\u00E9ditos o un plan empresarial activo para procesar registros corporativos.");
  }
}
function VerifyBusinessShellComponent_ng_container_0_div_12_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "button", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵlistener"]("click", function VerifyBusinessShellComponent_ng_container_0_div_12_button_10_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵrestoreView"](_r32);
      const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵresetView"](ctx_r31.session.back());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate1"](" ", t_r1("verifyBusiness.back") || "Regresar", " ");
  }
}
function VerifyBusinessShellComponent_ng_container_0_div_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "div", 32)(1, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](2, "svg", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](3, "circle", 40)(4, "line", 41)(5, "line", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](6, "h1", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](8, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](10, VerifyBusinessShellComponent_ng_container_0_div_12_button_10_Template, 2, 1, "button", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]().$implicit;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](t_r1("verifyBusiness.errorTitle") || "Ha Ocurrido un Error");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r6.session.error || t_r1("verifyBusiness.errorDesc") || "No se pudo continuar con el registro. Por favor intente nuevamente.");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r6.session.history.length > 0);
  }
}
function VerifyBusinessShellComponent_ng_container_0_business_company_form_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "business-company-form");
  }
}
function VerifyBusinessShellComponent_ng_container_0_business_documents_upload_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "business-documents-upload");
  }
}
function VerifyBusinessShellComponent_ng_container_0_business_representatives_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "business-representatives");
  }
}
function VerifyBusinessShellComponent_ng_container_0_business_review_submit_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "business-review-submit");
  }
}
function VerifyBusinessShellComponent_ng_container_0_business_review_submit_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "business-review-submit");
  }
}
function VerifyBusinessShellComponent_ng_container_0_aside_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](0, "aside", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](1, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("background-color", ctx_r12.bannerBgColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("background-image", "url(" + ctx_r12.bannerImage + ")");
  }
}
function VerifyBusinessShellComponent_ng_container_0_business_rep_kyc_modal_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelement"](0, "business-rep-kyc-modal");
  }
}
function VerifyBusinessShellComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](1, "div", 1)(2, "div", 2)(3, "div", 3)(4, "section", 4)(5, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](7, VerifyBusinessShellComponent_ng_container_0_header_7_Template, 9, 8, "header", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](8, VerifyBusinessShellComponent_ng_container_0_nav_8_Template, 5, 4, "nav", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementStart"](9, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](10, VerifyBusinessShellComponent_ng_container_0_div_10_Template, 4, 1, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](11, VerifyBusinessShellComponent_ng_container_0_div_11_Template, 8, 2, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](12, VerifyBusinessShellComponent_ng_container_0_div_12_Template, 11, 3, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](13, VerifyBusinessShellComponent_ng_container_0_business_company_form_13_Template, 1, 0, "business-company-form", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](14, VerifyBusinessShellComponent_ng_container_0_business_documents_upload_14_Template, 1, 0, "business-documents-upload", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](15, VerifyBusinessShellComponent_ng_container_0_business_representatives_15_Template, 1, 0, "business-representatives", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](16, VerifyBusinessShellComponent_ng_container_0_business_review_submit_16_Template, 1, 0, "business-review-submit", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](17, VerifyBusinessShellComponent_ng_container_0_business_review_submit_17_Template, 1, 0, "business-review-submit", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](18, VerifyBusinessShellComponent_ng_container_0_aside_18_Template, 2, 4, "aside", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](19, VerifyBusinessShellComponent_ng_container_0_business_rep_kyc_modal_19_Template, 1, 0, "business-rep-kyc-modal", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵstyleProp"]("--style-cta", ctx_r0.customCtaColor)("--accent", ctx_r0.customCtaColor)("--style-cta-text", ctx_r0.customCtaTextColor)("--accent-text", ctx_r0.customCtaTextColor)("--title", ctx_r0.customTitleColor)("--style-ink", ctx_r0.customTitleColor)("--body", ctx_r0.customBodyColor)("--style-body", ctx_r0.customBodyColor)("--style-page", ctx_r0.customPageColor)("--style-page-mobile", ctx_r0.customPageColor)("--branding-image-bg", ctx_r0.bannerBgColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("compact", ctx_r0.session.compact)("has-banner", ctx_r0.hasBanner);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngClass", "style-" + ctx_r0.styleId);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵattribute"]("data-style", ctx_r0.styleId);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵclassProp"]("dimmed", ctx_r0.session.kycModalOpen);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtextInterpolate"](ctx_r0.liveAnnouncement);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.session.showHeader);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.session.showHeader);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitch", ctx_r0.session.screen);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "loading");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "upgrade");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "company");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "documents");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "representatives");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "review");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngSwitchCase", "submitted");
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.hasBanner);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵproperty"]("ngIf", ctx_r0.session.kycModalOpen);
  }
}
const STEP_SCREEN_SET = new Set(["company", "documents", "representatives", "review"]);
class VerifyBusinessShellComponent {
  constructor(session, _cdr, _el, _route, _router, _transloco, _smartLink) {
    this.session = session;
    this._cdr = _cdr;
    this._el = _el;
    this._route = _route;
    this._router = _router;
    this._transloco = _transloco;
    this._smartLink = _smartLink;
    this.styleId = "a";
    this.logoMetrics = {
      ..._verify_verify_style__WEBPACK_IMPORTED_MODULE_8__.DEFAULT_VERIFY_LOGO_METRICS
    };
    this.segments = _verify_business_flow__WEBPACK_IMPORTED_MODULE_7__.STEP_SEGMENTS;
    this.liveAnnouncement = "";
    this._destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_11__.Subject();
    this._preview = null;
    this._lastScreen = null;
    this._onCompactChange = event => {
      this.session.compact = event.matches;
      this._cdr.detectChanges();
    };
  }
  ngOnInit() {
    this._loadStyleFonts();
    this._compactMql = window.matchMedia("(max-width: 639px)");
    this.session.compact = this._compactMql.matches;
    this._compactMql.addEventListener?.("change", this._onCompactChange);
    this.session.changed.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_12__.takeUntil)(this._destroy$)).subscribe(() => {
      this._applyStyle();
      const currentScreen = this.session.screen;
      const screenChanged = this._lastScreen !== currentScreen;
      this._lastScreen = currentScreen;
      this._cdr.detectChanges();
      if (screenChanged && STEP_SCREEN_SET.has(currentScreen)) {
        this._focusActiveStepHeading();
      }
    });
    (0,rxjs__WEBPACK_IMPORTED_MODULE_13__.combineLatest)([this._route.paramMap, this._route.queryParamMap]).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_12__.takeUntil)(this._destroy$)).subscribe(([params, query]) => {
      const parsedEntry = (0,app_core_validation__WEBPACK_IMPORTED_MODULE_0__.parseVerifyEntry)({
        projectId: params.get("projectId") || "",
        token: query.get("token"),
        style: query.get("style"),
        smartLink: query.get("smartLink"),
        smartLinkSession: query.get("smartLinkSession"),
        smartLinkToken: query.get("smartLinkToken"),
        t: query.get("t")
      });
      if (!parsedEntry.success) {
        return;
      }
      const projectId = parsedEntry.data.projectId;
      const smartLinkCode = parsedEntry.data.smartLink;
      const smartLinkToken = parsedEntry.data.smartLinkToken || null;
      if (smartLinkCode) {
        const slParams = new URLSearchParams();
        slParams.set("smartLink", smartLinkCode);
        if (smartLinkToken) slParams.set("smartLinkToken", smartLinkToken);
        this._smartLink?.captureFromUrl(`?${slParams.toString()}`);
      }
      this._preview = parsedEntry.data.style || null;
      this.session.previewStyle = (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_8__.parseVerifyStyle)(this._preview);
      this._applyStyle();
      const redeemedToken = typeof history !== "undefined" ? history.state?.kybRedeemedToken : undefined;
      const incomingToken = (0,app_core_validation__WEBPACK_IMPORTED_MODULE_0__.parseOptionalSdkField)(app_core_validation__WEBPACK_IMPORTED_MODULE_0__.sdkTokenSchema, redeemedToken) || parsedEntry.data.token || undefined;
      this.session.open(projectId, incomingToken);
    });
  }
  ngOnDestroy() {
    this._compactMql?.removeEventListener?.("change", this._onCompactChange);
    this._destroy$.next();
    this._destroy$.complete();
  }
  get progressAt() {
    return (0,_verify_business_flow__WEBPACK_IMPORTED_MODULE_7__.stepIndex)(this.session.screen);
  }
  getSegmentLabel(seg, t) {
    if (seg.id === "representatives" && !this.session.flowPolicy.collectUboDeclaration) {
      return t("verifyBusiness.stepMembersRepOnly") || "Legal Representative";
    }
    return t(seg.labelKey) || seg.fallbackLabel;
  }
  _focusActiveStepHeading() {
    queueMicrotask(() => {
      const heading = this._el.nativeElement.querySelector(".body h1[tabindex='-1']");
      if (heading) {
        heading.focus();
        const titleText = heading.textContent?.trim();
        if (titleText) {
          const stepNum = this.progressAt + 1;
          const stepPrefix = this._transloco.translate("verifyBusiness.stepProgressAnnouncement", {
            current: stepNum,
            total: this.segments.length
          });
          this.liveAnnouncement = stepPrefix && stepPrefix !== "verifyBusiness.stepProgressAnnouncement" ? `${stepPrefix}: ${titleText}` : `${titleText}`;
          this._cdr.detectChanges();
        }
      }
    });
  }
  get bannerImage() {
    const raw = this.session.rawBranding || {};
    const img = typeof raw.image === "string" ? raw.image.trim() : "";
    return img;
  }
  get hasBanner() {
    return this.bannerImage.length > 0;
  }
  get bannerBgColor() {
    const b = this.session.project?.branding;
    return b?.imageBackgroundColor || b?.rightBackgroundColor || "#f9fafb";
  }
  _resolveCustomColor(field) {
    if (this.session.previewStyle) return null;
    const raw = this.session.rawBranding || {};
    if (!raw.backgroundColor || !String(raw.backgroundColor).trim()) return null;
    const val = typeof raw[field] === "string" ? raw[field].trim() : "";
    if (!val) return null;
    const presetDefault = _verify_verify_style__WEBPACK_IMPORTED_MODULE_8__.VERIFY_STYLE_COLOR_DEFAULTS[this.styleId]?.[field];
    if (presetDefault && val.toLowerCase() === presetDefault.toLowerCase()) {
      return null;
    }
    return val;
  }
  get customCtaColor() {
    return this._resolveCustomColor("buttonColor");
  }
  get customCtaTextColor() {
    return this._resolveCustomColor("buttonTextColor");
  }
  get customTitleColor() {
    return this._resolveCustomColor("titleColor");
  }
  get customBodyColor() {
    return this._resolveCustomColor("textColor");
  }
  get customPageColor() {
    return this._resolveCustomColor("backgroundColor");
  }
  get projectName() {
    const name = this.session.project?.name;
    return typeof name === "string" && name.trim() ? name.trim() : "Verifik KYB";
  }
  onLogoLoad(event) {
    const img = event.target;
    if (!img) return;
    this.logoMetrics = (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_8__.resolveLogoMetrics)(img.naturalWidth, img.naturalHeight);
    this._cdr.detectChanges();
  }
  _applyStyle() {
    const flow = this.session.projectFlow;
    this.styleId = (0,_verify_verify_style__WEBPACK_IMPORTED_MODULE_8__.resolveVerifyStyle)(this._preview, flow?.verifyStyle, flow?.enrollmentClient || "v2");
    this.session.styleId = this.styleId;
  }
  _loadStyleFonts() {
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
    sheet.href = _verify_verify_style__WEBPACK_IMPORTED_MODULE_8__.VERIFY_FONT_HREF;
    document.head.appendChild(sheet);
  }
  static #_ = this.ɵfac = function VerifyBusinessShellComponent_Factory(t) {
    return new (t || VerifyBusinessShellComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__.VerifyBusinessSessionService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_10__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_10__.ElementRef), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_14__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_14__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_15__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdirectiveInject"](_smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_9__.SmartLinkRuntimeService, 8));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵdefineComponent"]({
    type: VerifyBusinessShellComponent,
    selectors: [["verify-business-shell"]],
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵProvidersFeature"]([_verify_business_session_service__WEBPACK_IMPORTED_MODULE_1__.VerifyBusinessSessionService]), _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "page", 3, "ngClass"], [1, "shell-layout"], [1, "shell-main"], [1, "card"], ["aria-live", "polite", "role", "status", 1, "visually-hidden"], ["class", "top", 4, "ngIf"], ["class", "progress-bar-wrap", 4, "ngIf"], [1, "body", 3, "ngSwitch"], ["class", "center-screen", 4, "ngSwitchCase"], [4, "ngSwitchCase"], ["class", "shell-banner", 3, "background-color", 4, "ngIf"], [4, "ngIf"], [1, "top"], ["type", "button", "class", "back", 3, "click", 4, "ngIf"], [1, "brand"], [3, "src", "alt", "ngClass", "load", 4, "ngIf"], [1, "brand-title"], [1, "header-tag"], ["type", "button", 1, "back", 3, "click"], ["viewBox", "0 0 24 24", "aria-hidden", "true"], ["d", "M15 5 8 12l7 7", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], [3, "src", "alt", "ngClass", "load"], [1, "progress-bar-wrap"], [1, "progress-segments"], ["class", "progress-seg", 3, "filled", "current", 4, "ngFor", "ngForOf"], ["aria-hidden", "true", 1, "progress-track"], [1, "progress-track-fill"], [1, "progress-seg"], ["type", "button", 1, "seg-btn", 3, "click"], [1, "seg-number"], [1, "seg-title"], [1, "center-screen"], ["aria-hidden", "true", 1, "spinner"], [1, "loading-text"], ["aria-hidden", "true", 1, "warning-icon-wrap"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"], ["tabindex", "-1"], ["aria-hidden", "true", 1, "error-icon-wrap"], ["cx", "12", "cy", "12", "r", "10"], ["x1", "15", "y1", "9", "x2", "9", "y2", "15"], ["x1", "9", "y1", "9", "x2", "15", "y2", "15"], ["type", "button", "class", "primary-btn", 3, "click", 4, "ngIf"], ["type", "button", 1, "primary-btn", 3, "click"], [1, "shell-banner"], [1, "banner-media"]],
    template: function VerifyBusinessShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_10__["ɵɵtemplate"](0, VerifyBusinessShellComponent_ng_container_0_Template, 20, 44, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_16__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_16__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_16__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_16__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_16__.NgSwitch, _angular_common__WEBPACK_IMPORTED_MODULE_16__.NgSwitchCase, _angular_forms__WEBPACK_IMPORTED_MODULE_17__.FormsModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_15__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_15__.TranslocoDirective, _components_business_company_form_component__WEBPACK_IMPORTED_MODULE_2__.BusinessCompanyFormComponent, _components_business_documents_upload_component__WEBPACK_IMPORTED_MODULE_3__.BusinessDocumentsUploadComponent, _components_business_representatives_component__WEBPACK_IMPORTED_MODULE_4__.BusinessRepresentativesComponent, _components_business_rep_kyc_modal_component__WEBPACK_IMPORTED_MODULE_5__.BusinessRepKycModalComponent, _components_business_review_submit_component__WEBPACK_IMPORTED_MODULE_6__.BusinessReviewSubmitComponent],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  color: var(--title, #0e0f0c);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n}\n\n.page[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  background: var(--style-page, #e8ebe6);\n  color: var(--body, #454745);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  padding: var(--style-page-pad, 20px 16px);\n  box-sizing: border-box;\n  display: flex;\n  justify-content: center;\n  align-items: flex-start;\n}\n\n.shell-layout[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  justify-content: center;\n}\n\n.has-banner[_ngcontent-%COMP%]   .shell-layout[_ngcontent-%COMP%] {\n  max-width: 1280px;\n  margin: 0 auto;\n}\n\n.shell-main[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 680px;\n  display: flex;\n  flex-direction: column;\n}\n\n.card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  min-height: 580px;\n  background: var(--style-card, #ffffff);\n  padding: 32px 36px 48px;\n  border: var(--style-card-border, 0);\n  border-radius: var(--style-radius-card, 28px);\n  box-shadow: var(--style-card-shadow, 0 8px 30px rgba(0, 0, 0, 0.05));\n  box-sizing: border-box;\n  transition: filter 0.2s ease;\n}\n\n.dimmed[_ngcontent-%COMP%] {\n  filter: brightness(0.55);\n  pointer-events: none;\n}\n\n.top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 44px;\n  margin-bottom: 20px;\n}\n\n.back[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--title, #0e0f0c);\n  cursor: pointer;\n  padding: 0;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  flex-shrink: 0;\n  transition: background-color 0.15s ease;\n}\n\n.back[_ngcontent-%COMP%]:hover {\n  background: rgba(127, 127, 127, 0.1);\n}\n\n.back[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n}\n\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-inline-size: 0;\n  flex: 1;\n  color: var(--style-ink, var(--title, #0e0f0c));\n  font-size: 16px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n\n.brand-title[_ngcontent-%COMP%] {\n  min-inline-size: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  height: var(--logo-h, 36px);\n  max-height: var(--logo-h, 36px);\n  max-width: var(--logo-max-w, 120px);\n  width: auto;\n  object-fit: contain;\n  object-position: left center;\n  flex-shrink: 0;\n}\n\n.header-tag[_ngcontent-%COMP%] {\n  flex-shrink: 0;\n  white-space: nowrap;\n  font-size: 11px;\n  font-weight: 700;\n  text-transform: uppercase;\n  letter-spacing: 0.06em;\n  padding: 4px 10px;\n  border-radius: 9999px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.3));\n  color: var(--style-body, #6a6c6a);\n}\n\n\n.progress-bar-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin-bottom: 28px;\n}\n\n.progress-segments[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 0;\n  padding: 0;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 4px;\n}\n\n.progress-seg[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  font-size: 12px;\n  color: var(--style-body, #a0a0a0);\n  opacity: 0.6;\n  transition: opacity 0.2s ease, color 0.2s ease;\n}\n\n.seg-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  padding: 4px 2px;\n  font: inherit;\n  color: inherit;\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  cursor: pointer;\n  border-radius: 6px;\n}\n\n.seg-btn[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--style-cta, #1c6cff);\n  outline-offset: 2px;\n}\n\n.visually-hidden[_ngcontent-%COMP%]:where(:not(:focus-within, [_ngcontent-%COMP%]:active)) {\n  position: absolute !important;\n  clip-path: inset(50%) !important;\n  overflow: hidden !important;\n  width: 1px !important;\n  height: 1px !important;\n  margin: -1px !important;\n  padding: 0 !important;\n  border: 0 !important;\n  white-space: nowrap !important;\n}\n\n.progress-seg.filled[_ngcontent-%COMP%] {\n  opacity: 1;\n  color: var(--style-ink, var(--title));\n}\n\n.progress-seg.current[_ngcontent-%COMP%] {\n  font-weight: 700;\n  color: var(--style-cta, var(--style-ink));\n}\n\n.seg-number[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  border-radius: 50%;\n  background: rgba(127, 127, 127, 0.15);\n  font-size: 10px;\n  font-weight: 700;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.progress-seg.filled[_ngcontent-%COMP%]   .seg-number[_ngcontent-%COMP%] {\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n}\n\n.progress-track[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 4px;\n  background: var(--style-line, rgba(127, 127, 127, 0.2));\n  border-radius: var(--style-radius-progress, 9999px);\n  overflow: hidden;\n}\n\n.progress-track-fill[_ngcontent-%COMP%] {\n  height: 100%;\n  background: var(--style-cta, #9fe870);\n  border-radius: var(--style-radius-progress, 9999px);\n  transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n.body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n}\n\n.center-screen[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  padding: 48px 24px;\n  gap: 16px;\n  flex: 1;\n}\n\n.spinner[_ngcontent-%COMP%] {\n  width: 44px;\n  height: 44px;\n  border: 3px solid rgba(127, 127, 127, 0.2);\n  border-top-color: var(--style-cta, #1c6cff);\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n\n.loading-text[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  color: var(--style-body, #6a6c6a);\n  margin: 0;\n}\n\n.warning-icon-wrap[_ngcontent-%COMP%], .error-icon-wrap[_ngcontent-%COMP%] {\n  width: 60px;\n  height: 60px;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.warning-icon-wrap[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.15);\n  color: #d97706;\n}\n\n.error-icon-wrap[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.15);\n  color: #dc2626;\n}\n\n.warning-icon-wrap[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%], .error-icon-wrap[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n}\n\n.shell-banner[_ngcontent-%COMP%] {\n  display: none;\n}\n\n@media (min-width: 1100px) {\n  .has-banner[_ngcontent-%COMP%]   .shell-layout[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: 680px 1fr;\n    gap: 32px;\n    align-items: stretch;\n  }\n  .has-banner[_ngcontent-%COMP%]   .shell-banner[_ngcontent-%COMP%] {\n    display: block;\n    border-radius: var(--style-radius-card, 28px);\n    overflow: hidden;\n    min-height: 580px;\n  }\n  .banner-media[_ngcontent-%COMP%] {\n    width: 100%;\n    height: 100%;\n    background-size: cover;\n    background-position: center;\n    background-repeat: no-repeat;\n  }\n}\n@media (max-width: 639px) {\n  .page[_ngcontent-%COMP%] {\n    padding: 0;\n  }\n  .card[_ngcontent-%COMP%] {\n    min-height: 100dvh;\n    border-radius: 0;\n    padding: 20px 16px 36px;\n  }\n  .progress-seg[_ngcontent-%COMP%]   .seg-title[_ngcontent-%COMP%] {\n    display: none;\n  }\n}\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n\n\n.page.style-a[_ngcontent-%COMP%] {\n  --style-page: #e8ebe6;\n  --style-page-mobile: #ffffff;\n  --style-card: #ffffff;\n  --style-card-border: 0;\n  --style-card-shadow: none;\n  --style-input-bg: #ffffff;\n  --style-focus: #163300;\n  --style-ink: #0e0f0c;\n  --style-body: #454745;\n  --style-label: #6a6c6a;\n  --style-line: #868685;\n  --style-cta: #9fe870;\n  --style-cta-text: #163300;\n  --style-cta-pad: 12px 28px;\n  --style-cta-weight: 600;\n  --style-cta-border: 0;\n  --style-display: \"Inter\", sans-serif;\n  --style-body-font: \"Inter\", sans-serif;\n  --style-label-font: \"Inter\", sans-serif;\n  --style-display-weight: 900;\n  --style-display-tracking: -0.04em;\n  --style-radius-card: 28px;\n  --style-radius-button: 9999px;\n  --style-radius-input: 10px;\n  --style-radius-progress: 9999px;\n  --title: #0e0f0c;\n  --body: #454745;\n}\n\n\n.page.style-b[_ngcontent-%COMP%] {\n  --style-page: #e5e5e5;\n  --style-page-mobile: #e5e5e5;\n  --style-card: #ffffff;\n  --style-card-border: 0;\n  --style-card-shadow: none;\n  --style-input-bg: #ffffff;\n  --style-ink: #000000;\n  --style-body: #444444;\n  --style-label: #000000;\n  --style-line: #c6c6c6;\n  --style-cta: #000000;\n  --style-cta-text: #ffffff;\n  --style-cta-pad: 14px 28px;\n  --style-cta-weight: 600;\n  --style-cta-border: 0;\n  --style-display: \"Barlow Condensed\", \"Arial Narrow\", sans-serif;\n  --style-body-font: \"Inter\", sans-serif;\n  --style-label-font: \"IBM Plex Mono\", ui-monospace, monospace;\n  --style-label-size: 12px;\n  --style-label-tracking: 0.04em;\n  --style-label-transform: uppercase;\n  --style-display-weight: 700;\n  --style-display-tracking: -0.03em;\n  --style-display-transform: uppercase;\n  --style-radius-card: 32px;\n  --style-radius-button: 8px;\n  --style-radius-input: 8px;\n  --style-radius-progress: 0px;\n  --style-secondary-border: 1.5px solid #444444;\n  --style-secondary-radius: 4px;\n  --title: #000000;\n  --body: #444444;\n}\n\n\n.page.style-c[_ngcontent-%COMP%] {\n  --style-page: #ffffff;\n  --style-page-mobile: #ffffff;\n  --style-card: #fafafa;\n  --style-card-border: 0;\n  --style-card-shadow: rgb(36, 38, 40) 0px 0px 0px 1px, rgba(27, 28, 29, 0.08) 0px 1px 2px 0px;\n  --style-input-bg: #ffffff;\n  --style-ink: #1e1e1e;\n  --style-body: #666666;\n  --style-label: #8d8d8d;\n  --style-line: #ccd1da;\n  --style-cta: #0d111b;\n  --style-cta-text: #ffffff;\n  --style-cta-pad: 12px 28px;\n  --style-cta-weight: 600;\n  --style-cta-border: 0;\n  --style-display: \"Outfit\", sans-serif;\n  --style-body-font: \"Outfit\", sans-serif;\n  --style-label-font: \"Outfit\", sans-serif;\n  --style-display-weight: 600;\n  --style-display-tracking: -0.03em;\n  --style-radius-card: 32px;\n  --style-radius-button: 100px;\n  --style-radius-input: 14px;\n  --style-radius-progress: 100px;\n  --title: #1e1e1e;\n  --body: #666666;\n}\n\n\n.page.style-d[_ngcontent-%COMP%] {\n  --style-page: #000814;\n  --style-page-mobile: #000814;\n  --style-card: #010d1e;\n  --style-card-border: 1px solid #11263b;\n  --style-card-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), inset 0 -10px 18px rgba(0, 0, 0, 0.45);\n  --style-input-bg: #001533;\n  --style-ink: #ffffff;\n  --style-body: #ccced0;\n  --style-label: #ccced0;\n  --style-line: #11263b;\n  --style-cta: #1c6cff;\n  --style-cta-text: #ffffff;\n  --style-cta-pad: 12px 24px;\n  --style-cta-weight: 600;\n  --style-cta-border: 0;\n  --style-display: \"Space Grotesk\", sans-serif;\n  --style-body-font: \"Inter\", sans-serif;\n  --style-label-font: \"Inter\", sans-serif;\n  --style-display-weight: 600;\n  --style-display-tracking: -0.02em;\n  --style-radius-card: 24px;\n  --style-radius-button: 16px;\n  --style-radius-input: 14px;\n  --style-radius-progress: 16px;\n  --style-secondary-border: 1px solid #11263b;\n  --style-secondary-radius: 16px;\n  --title: #ffffff;\n  --body: #ccced0;\n}\n\n\n.page.style-e[_ngcontent-%COMP%] {\n  --style-page: #f6f6fa;\n  --style-page-mobile: #f6f6fa;\n  --style-card: #ffffff;\n  --style-card-border: 0;\n  --style-card-shadow: rgba(36, 36, 41, 0.07) 0px 8px 34px, rgba(37, 36, 41, 0.09) 0px 1px 2px;\n  --style-input-bg: #ffffff;\n  --style-ink: #151581;\n  --style-body: #292824;\n  --style-label: #a1a1cd;\n  --style-line: #f6f5f4;\n  --style-cta: #ffffff;\n  --style-cta-text: #151581;\n  --style-cta-pad: 12px 28px;\n  --style-cta-weight: 600;\n  --style-cta-border: 1px solid #a1a1cd;\n  --style-display: \"Inter Tight\", \"Inter\", sans-serif;\n  --style-body-font: \"Inter\", sans-serif;\n  --style-label-font: \"Inter\", sans-serif;\n  --style-display-weight: 500;\n  --style-display-tracking: -0.03em;\n  --style-radius-card: 40px;\n  --style-radius-button: 48px;\n  --style-radius-input: 16px;\n  --style-radius-progress: 48px;\n  --style-secondary-border: 1px solid #a1a1cd;\n  --style-secondary-radius: 48px;\n  --title: #151581;\n  --body: #292824;\n}\n\n\n.page.style-f[_ngcontent-%COMP%] {\n  --style-page: #f2f2f2;\n  --style-page-mobile: #f2f2f2;\n  --style-card: #ffffff;\n  --style-card-border: 1px solid #000000;\n  --style-card-shadow: 8px 8px 0 0 #000100;\n  --style-input-bg: #ffffff;\n  --style-ink: #000000;\n  --style-body: #6e6e6e;\n  --style-label: #000000;\n  --style-line: #000000;\n  --style-cta: #adff02;\n  --style-cta-text: #000000;\n  --style-cta-pad: 12px 28px;\n  --style-cta-weight: 700;\n  --style-cta-border: 1px solid #000000;\n  --style-display: \"Roboto Condensed\", \"Arial Narrow\", sans-serif;\n  --style-body-font: \"Inter\", sans-serif;\n  --style-label-font: \"Inter\", sans-serif;\n  --style-label-size: 14px;\n  --style-display-weight: 900;\n  --style-display-tracking: -0.033em;\n  --style-radius-card: 16px;\n  --style-radius-button: 8px;\n  --style-radius-input: 6px;\n  --style-radius-progress: 0px;\n  --style-secondary-border: 1.5px solid #000000;\n  --style-secondary-radius: 6px;\n  --title: #000000;\n  --body: #6e6e6e;\n}"]
  });
}


/***/ }),

/***/ 11810:
/*!************************************************************************!*\
  !*** ./src/app/modules/auth/verify-business/verify-business.routes.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _verify_business_shell_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./verify-business-shell.component */ 87082);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  path: ":projectId",
  component: _verify_business_shell_component__WEBPACK_IMPORTED_MODULE_0__.VerifyBusinessShellComponent
}]);

/***/ })

}]);