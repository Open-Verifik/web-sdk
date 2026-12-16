"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["default-src_app_core_components_country-code-select_country-code-select_component_ts"],{

/***/ 78933:
/*!**************************************************************************************!*\
  !*** ./src/app/core/components/country-code-select/country-code-select.component.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CountryCodeSelectComponent: () => (/* binding */ CountryCodeSelectComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 10843);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/button */ 21516);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/form-field */ 57277);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/icon */ 27975);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/input */ 54040);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/select */ 32580);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngneat/transloco */ 76106);
/* harmony import */ var app_core_services_country_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! app/core/services/country.service */ 60816);
/* harmony import */ var _angular_material_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/core */ 32957);



















const _c0 = ["countryCodeSearchInput"];
function CountryCodeSelectComponent_mat_label_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-label");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](2, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](2, 1, ctx_r0.label));
  }
}
function CountryCodeSelectComponent_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "span", 10)(1, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](5, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const country_r5 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](country_r5.code);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](5, 2, country_r5.name));
  }
}
function CountryCodeSelectComponent_button_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function CountryCodeSelectComponent_button_10_Template_button_click_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r7);
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r6.clearCountryCodeSearch($event));
    })("keydown", function CountryCodeSelectComponent_button_10_Template_button_keydown_0_listener($event) {
      return $event.stopPropagation();
    })("mousedown", function CountryCodeSelectComponent_button_10_Template_button_mousedown_0_listener($event) {
      return $event.stopPropagation();
    })("mouseup", function CountryCodeSelectComponent_button_10_Template_button_mouseup_0_listener($event) {
      return $event.stopPropagation();
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "mat-icon");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "close");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
}
function CountryCodeSelectComponent_mat_option_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-option", 14)(1, "span", 15)(2, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](4, "span", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](6, "transloco");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const country_r11 = ctx.$implicit;
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("value", ctx_r4.getOptionId(country_r11));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](country_r11.code);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](6, 3, country_r11.name));
  }
}
class CountryCodeSelectComponent {
  constructor(_changeDetectorRef, _countryService) {
    this._changeDetectorRef = _changeDetectorRef;
    this._countryService = _countryService;
    this.disabled = false;
    this.fieldClass = "";
    this.label = "";
    this.readOnly = false;
    this.required = true;
    this.selectId = "countryCode";
    this.selectionChange = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.countryCodes = [];
    this.countryCodeSearchTerm = "";
    this.filteredCountryCodes = [];
    this.selectedOptionId = "";
    this.compareDialCodeWithOptionId = (optionId, dialCode) => {
      if (!optionId || !dialCode) return optionId === dialCode;
      if (this.selectedOptionId) return optionId === this.selectedOptionId;
      return this._countryByOptionId(optionId)?.code === dialCode;
    };
  }
  get formControl() {
    return this.control;
  }
  get selectedCountry() {
    if (!this.selectedOptionId) return null;
    return this._countryByOptionId(this.selectedOptionId);
  }
  ngOnInit() {
    this.countryCodes = this._countryService.countryCodes;
    this.filteredCountryCodes = this.countryCodes;
    this.syncSelectedOptionIdFromControl();
    this._controlValueSubscription = this.formControl.valueChanges.subscribe(() => {
      this.syncSelectedOptionIdFromControl();
    });
  }
  ngOnDestroy() {
    this._controlValueSubscription?.unsubscribe();
  }
  getOptionId(country) {
    return `${country.code}::${country.name}`;
  }
  onOptionSelected(optionId) {
    const country = this._countryByOptionId(optionId);
    if (!country) return;
    this.selectedOptionId = optionId;
    if (this.formControl.value !== country.code) {
      this.formControl.setValue(country.code);
    }
    this._changeDetectorRef.markForCheck();
    this.selectionChange.emit(country.code);
  }
  trackByCountryCode(_index, country) {
    return `${country.code}-${country.name}`;
  }
  preventInputFocus(event) {
    event.stopPropagation();
  }
  onCountryCodeSearchChange(searchTerm) {
    this.countryCodeSearchTerm = searchTerm;
    this.filteredCountryCodes = this._countryService.filterCountryCodeOptions(this.countryCodes, searchTerm);
  }
  clearCountryCodeSearch(event) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    this.countryCodeSearchTerm = "";
    this.filteredCountryCodes = this.countryCodes;
    this._changeDetectorRef.detectChanges();
    setTimeout(() => this.countryCodeSearchInput?.nativeElement?.focus(), 0);
  }
  onCountryCodeSelectOpened() {
    this.countryCodeSearchTerm = "";
    this.filteredCountryCodes = this.countryCodes;
    setTimeout(() => this.countryCodeSearchInput?.nativeElement?.focus(), 100);
  }
  onCountryCodeSelectClosed() {
    this.countryCodeSearchTerm = "";
    this.filteredCountryCodes = this.countryCodes;
  }
  syncSelectedOptionIdFromControl() {
    const dialCode = this.formControl.value;
    if (!dialCode) {
      this.selectedOptionId = "";
      return;
    }
    const current = this._countryByOptionId(this.selectedOptionId);
    if (current?.code === dialCode) return;
    const match = this.countryCodes.find(country => country.code === dialCode);
    this.selectedOptionId = match ? this.getOptionId(match) : "";
    this._changeDetectorRef.markForCheck();
  }
  _countryByOptionId(optionId) {
    if (!optionId) return null;
    const separatorIndex = optionId.indexOf("::");
    if (separatorIndex === -1) return null;
    const code = optionId.slice(0, separatorIndex);
    const name = optionId.slice(separatorIndex + 2);
    return this.countryCodes.find(country => country.code === code && country.name === name) || null;
  }
  static #_ = this.ɵfac = function CountryCodeSelectComponent_Factory(t) {
    return new (t || CountryCodeSelectComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](app_core_services_country_service__WEBPACK_IMPORTED_MODULE_0__.CountryService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: CountryCodeSelectComponent,
    selectors: [["app-country-code-select"]],
    viewQuery: function CountryCodeSelectComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵviewQuery"](_c0, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵloadQuery"]()) && (ctx.countryCodeSearchInput = _t.first);
      }
    },
    inputs: {
      control: "control",
      disabled: "disabled",
      fieldClass: "fieldClass",
      label: "label",
      readOnly: "readOnly",
      required: "required",
      selectId: "selectId"
    },
    outputs: {
      selectionChange: "selectionChange"
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵStandaloneFeature"]],
    decls: 12,
    vars: 16,
    consts: [["appearance", "outline"], [4, "ngIf"], ["panelClass", "verifik-select-search__panel", 3, "id", "compareWith", "disabled", "formControl", "required", "closed", "click", "openedChange", "selectionChange"], ["class", "country-code-trigger", 4, "ngIf"], [1, "verifik-select-search__option", 3, "click", "mousedown", "mouseup"], [1, "verifik-select-search__container"], ["type", "text", 1, "verifik-select-search__input", 3, "placeholder", "value", "click", "input", "keydown", "mousedown", "mouseup"], ["countryCodeSearchInput", ""], ["aria-label", "Clear search", "class", "verifik-select-search__clear", "mat-icon-button", "", "type", "button", 3, "click", "keydown", "mousedown", "mouseup", 4, "ngIf"], [3, "value", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "country-code-trigger"], [1, "country-code-trigger__code"], [1, "country-code-trigger__name"], ["aria-label", "Clear search", "mat-icon-button", "", "type", "button", 1, "verifik-select-search__clear", 3, "click", "keydown", "mousedown", "mouseup"], [3, "value"], [1, "country-code-option"], [1, "country-code-option__code"], [1, "country-code-option__name"]],
    template: function CountryCodeSelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "mat-form-field", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, CountryCodeSelectComponent_mat_label_1_Template, 3, 3, "mat-label", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](2, "mat-select", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("closed", function CountryCodeSelectComponent_Template_mat_select_closed_2_listener() {
          return ctx.onCountryCodeSelectClosed();
        })("click", function CountryCodeSelectComponent_Template_mat_select_click_2_listener($event) {
          return ctx.preventInputFocus($event);
        })("openedChange", function CountryCodeSelectComponent_Template_mat_select_openedChange_2_listener() {
          return ctx.onCountryCodeSelectOpened();
        })("selectionChange", function CountryCodeSelectComponent_Template_mat_select_selectionChange_2_listener($event) {
          return ctx.onOptionSelected($event.value);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "mat-select-trigger");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](4, CountryCodeSelectComponent_span_4_Template, 6, 4, "span", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "mat-option", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function CountryCodeSelectComponent_Template_mat_option_click_5_listener($event) {
          $event.preventDefault();
          return $event.stopPropagation();
        })("mousedown", function CountryCodeSelectComponent_Template_mat_option_mousedown_5_listener($event) {
          $event.preventDefault();
          return $event.stopPropagation();
        })("mouseup", function CountryCodeSelectComponent_Template_mat_option_mouseup_5_listener($event) {
          $event.preventDefault();
          return $event.stopPropagation();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 5)(7, "input", 6, 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function CountryCodeSelectComponent_Template_input_click_7_listener($event) {
          return $event.stopPropagation();
        })("input", function CountryCodeSelectComponent_Template_input_input_7_listener($event) {
          return ctx.onCountryCodeSearchChange($event.target.value);
        })("keydown", function CountryCodeSelectComponent_Template_input_keydown_7_listener($event) {
          return $event.stopPropagation();
        })("mousedown", function CountryCodeSelectComponent_Template_input_mousedown_7_listener($event) {
          return $event.stopPropagation();
        })("mouseup", function CountryCodeSelectComponent_Template_input_mouseup_7_listener($event) {
          return $event.stopPropagation();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipe"](9, "transloco");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](10, CountryCodeSelectComponent_button_10_Template, 3, 0, "button", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](11, CountryCodeSelectComponent_mat_option_11_Template, 7, 5, "mat-option", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassMap"](ctx.fieldClass);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.label);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("id", ctx.selectId)("compareWith", ctx.compareDialCodeWithOptionId)("disabled", ctx.disabled || ctx.readOnly)("formControl", ctx.formControl)("required", ctx.required);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.selectedCountry);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("placeholder", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpipeBind1"](9, 14, "search") + "...")("value", ctx.countryCodeSearchTerm);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.countryCodeSearchTerm);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx.filteredCountryCodes)("ngForTrackBy", ctx.trackByCountryCode);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_2__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_2__.NgIf, _angular_material_button__WEBPACK_IMPORTED_MODULE_3__.MatButtonModule, _angular_material_button__WEBPACK_IMPORTED_MODULE_3__.MatIconButton, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_4__.MatFormFieldModule, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_4__.MatFormField, _angular_material_form_field__WEBPACK_IMPORTED_MODULE_4__.MatLabel, _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__.MatIcon, _angular_material_input__WEBPACK_IMPORTED_MODULE_6__.MatInputModule, _angular_material_select__WEBPACK_IMPORTED_MODULE_7__.MatSelectModule, _angular_material_select__WEBPACK_IMPORTED_MODULE_7__.MatSelect, _angular_material_select__WEBPACK_IMPORTED_MODULE_7__.MatSelectTrigger, _angular_material_core__WEBPACK_IMPORTED_MODULE_8__.MatOption, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControlDirective, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_10__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_10__.TranslocoPipe],
    styles: [".verifik-select-search__panel {\n  padding: 0 0 8px !important;\n  min-width: 240px !important;\n}\n@media (max-width: 380px) {\n  .verifik-select-search__panel {\n    min-width: 200px !important;\n  }\n}\n.verifik-select-search__option {\n  padding: 0 !important;\n  height: auto !important;\n  min-height: 56px !important;\n  pointer-events: auto !important;\n  position: sticky !important;\n  top: 0px !important;\n  z-index: 1000 !important;\n  background: white !important;\n  margin: 0 !important;\n  cursor: default !important;\n  border-bottom: 1px solid #e0e0e0 !important;\n}\n.verifik-select-search__option .mat-option-text {\n  display: none;\n}\n.verifik-select-search__option .mdc-list-item__primary-text {\n  width: 100%;\n}\n.verifik-select-search__option:hover, .verifik-select-search__option:focus, .verifik-select-search__option:active, .verifik-select-search__option.mat-option-active, .verifik-select-search__option.mat-option-selected {\n  background: white !important;\n  color: inherit !important;\n}\n.verifik-select-search__option.mat-option-disabled {\n  opacity: 1 !important;\n  color: inherit !important;\n}\n.verifik-select-search__container {\n  align-items: center;\n  background: white;\n  box-sizing: border-box;\n  display: flex;\n  gap: 8px;\n  min-width: 200px;\n  padding: 12px 16px;\n  position: relative;\n  z-index: 1001;\n}\n@media (max-width: 380px) {\n  .verifik-select-search__container {\n    min-width: 180px;\n    padding: 8px 12px;\n  }\n}\n.verifik-select-search__input {\n  flex: 1;\n  outline: none;\n  font-size: 14px;\n  padding: 0;\n  box-sizing: border-box;\n  transition: all 0.2s ease;\n  min-height: 32px;\n}\n.verifik-select-search__clear {\n  flex-shrink: 0;\n  pointer-events: auto !important;\n}\n.verifik-select-search__clear .mat-icon {\n  margin-right: 0 !important;\n}\n\n.country-code-trigger {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.35rem;\n  max-width: 100%;\n  min-width: 0;\n  line-height: 1.25;\n}\n.country-code-trigger__code {\n  flex-shrink: 0;\n  font-weight: 500;\n}\n.country-code-trigger__name {\n  flex: 1;\n  font-size: 0.875rem;\n  min-width: 0;\n  opacity: 0.9;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.country-code-option {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n}\n.country-code-option__code {\n  font-weight: 500;\n}\n.country-code-option__name {\n  font-size: 0.875rem;\n  opacity: 0.85;\n  text-align: right;\n}\n\n::ng-deep .mat-mdc-select-value-text .country-code-trigger {\n  width: 100%;\n}\n\n.verifik-select-search__input:focus {\n  outline: none;\n}\n\n::ng-deep .verifik-select-search__option:hover, ::ng-deep .verifik-select-search__option:focus, ::ng-deep .verifik-select-search__option:active, ::ng-deep .verifik-select-search__option.mat-option-active, ::ng-deep .verifik-select-search__option.mat-option-selected, ::ng-deep .verifik-select-search__option.mat-option-highlighted {\n  background: white !important;\n  color: inherit !important;\n  transform: none !important;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1) !important;\n}\n::ng-deep .verifik-select-search__option .mat-ripple {\n  display: none !important;\n}\n::ng-deep .verifik-select-search__option:focus-visible {\n  outline: none !important;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1) !important;\n}\n\n::ng-deep .mat-option.verifik-select-search__option:hover {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep .mat-option.verifik-select-search__option:focus {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep .mat-option.verifik-select-search__option.mat-option-active {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep .mat-option.verifik-select-search__option.mat-option-selected {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep .mat-option.verifik-select-search__option.mat-option-highlighted {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep .mat-option.verifik-select-search__option .mat-ripple,\n::ng-deep .mat-option.verifik-select-search__option .mat-option-overlay {\n  display: none !important;\n}\n::ng-deep .mat-option.verifik-select-search__option::before, ::ng-deep .mat-option.verifik-select-search__option::after {\n  display: none !important;\n}\n\n::ng-deep .mat-option.verifik-select-search__option:hover, ::ng-deep .mat-option.verifik-select-search__option:focus, ::ng-deep .mat-option.verifik-select-search__option:active, ::ng-deep .mat-option.verifik-select-search__option.mat-option-active, ::ng-deep .mat-option.verifik-select-search__option.mat-option-selected, ::ng-deep .mat-option.verifik-select-search__option.mat-option-highlighted {\n  background: white !important;\n  color: inherit !important;\n  transform: none !important;\n  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1) !important;\n}\n::ng-deep .mat-option.verifik-select-search__option .mat-ripple,\n::ng-deep .mat-option.verifik-select-search__option .mat-option-overlay,\n::ng-deep .mat-option.verifik-select-search__option .mat-option-ripple {\n  display: none !important;\n}\n::ng-deep .mat-option.verifik-select-search__option::before, ::ng-deep .mat-option.verifik-select-search__option::after {\n  display: none !important;\n}\n\n::ng-deep mat-option.verifik-select-search__option:hover {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep mat-option.verifik-select-search__option:focus {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep mat-option.verifik-select-search__option:active {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep mat-option.verifik-select-search__option.mat-option-active {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep mat-option.verifik-select-search__option.mat-option-selected {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep mat-option.verifik-select-search__option.mat-option-highlighted {\n  background: white !important;\n  color: inherit !important;\n}\n::ng-deep mat-option.verifik-select-search__option .mat-ripple,\n::ng-deep mat-option.verifik-select-search__option .mat-option-overlay,\n::ng-deep mat-option.verifik-select-search__option .mat-option-ripple,\n::ng-deep mat-option.verifik-select-search__option .mat-ripple-element {\n  display: none !important;\n  opacity: 0 !important;\n}\n::ng-deep mat-option.verifik-select-search__option::before, ::ng-deep mat-option.verifik-select-search__option::after {\n  display: none !important;\n}\n::ng-deep mat-option.verifik-select-search__option[class*=mat-option] {\n  background: white !important;\n}\n\n::ng-deep .mat-select-panel .mat-option.verifik-select-search__option:hover, ::ng-deep .mat-select-panel .mat-option.verifik-select-search__option:focus, ::ng-deep .mat-select-panel .mat-option.verifik-select-search__option:active, ::ng-deep .mat-select-panel .mat-option.verifik-select-search__option.mat-option-active, ::ng-deep .mat-select-panel .mat-option.verifik-select-search__option.mat-option-selected, ::ng-deep .mat-select-panel .mat-option.verifik-select-search__option.mat-option-highlighted {\n  background: white !important;\n  color: inherit !important;\n  transform: none !important;\n}\n::ng-deep .mat-select-panel .mat-option.verifik-select-search__option .mat-ripple,\n::ng-deep .mat-select-panel .mat-option.verifik-select-search__option .mat-option-overlay,\n::ng-deep .mat-select-panel .mat-option.verifik-select-search__option .mat-option-ripple,\n::ng-deep .mat-select-panel .mat-option.verifik-select-search__option .mat-ripple-element {\n  display: none !important;\n  opacity: 0 !important;\n  visibility: hidden !important;\n}\n::ng-deep .mat-select-panel .mat-option.verifik-select-search__option::before, ::ng-deep .mat-select-panel .mat-option.verifik-select-search__option::after {\n  display: none !important;\n}\n\n.country-option {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  width: 100%;\n}\n\n::ng-deep .verifik-select-search__panel {\n  min-width: 300px !important;\n}\n@media (max-width: 380px) {\n  ::ng-deep .verifik-select-search__panel {\n    min-width: 200px !important;\n  }\n}"],
    encapsulation: 2
  });
}


/***/ })

}]);