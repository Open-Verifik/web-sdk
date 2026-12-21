"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["default-src_app_core_components_country-code-select_country-code-select_component_ts-src_app_-6cb8fa"],{

/***/ 45271:
/*!**************************************************************************************!*\
  !*** ./src/app/core/components/country-code-select/country-code-select.component.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CountryCodeSelectComponent: () => (/* binding */ CountryCodeSelectComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/button */ 88834);
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/form-field */ 53719);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/icon */ 99213);
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/input */ 59042);
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/select */ 82798);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var app_core_services_country_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! app/core/services/country.service */ 77414);
/* harmony import */ var _angular_material_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/core */ 3);



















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


/***/ }),

/***/ 46405:
/*!**********************************************************!*\
  !*** ./src/app/core/services/project-storage.service.ts ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProjectStorageService: () => (/* binding */ ProjectStorageService)
/* harmony export */ });
/* harmony import */ var _classes_project_class__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../classes/project.class */ 32768);
/* harmony import */ var _classes_project_flow_class__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../classes/project-flow.class */ 20193);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 17705);



class ProjectStorageService {
  constructor() {
    this.PROJECT_KEY = "project";
    this.PROJECT_FLOW_KEY = "projectFlow";
  }
  getProject() {
    const projectData = localStorage.getItem(this.PROJECT_KEY);
    if (!projectData) return null;
    try {
      const parsed = JSON.parse(projectData);
      return new _classes_project_class__WEBPACK_IMPORTED_MODULE_0__.Project(parsed);
    } catch (error) {
      console.error("Error loading project from localStorage:", error);
      return null;
    }
  }
  setProject(project) {
    try {
      let projectToStore;
      if (project instanceof _classes_project_class__WEBPACK_IMPORTED_MODULE_0__.Project) {
        projectToStore = project.toJSON();
      } else {
        projectToStore = project;
      }
      localStorage.setItem(this.PROJECT_KEY, JSON.stringify(projectToStore));
    } catch (error) {
      console.error("Error saving project to localStorage:", error);
    }
  }
  getProjectFlow() {
    const projectFlowData = localStorage.getItem(this.PROJECT_FLOW_KEY);
    if (!projectFlowData) return null;
    try {
      const parsed = JSON.parse(projectFlowData);
      return new _classes_project_flow_class__WEBPACK_IMPORTED_MODULE_1__.ProjectFlow(parsed);
    } catch (error) {
      console.error("Error loading projectFlow from localStorage:", error);
      return null;
    }
  }
  setProjectFlow(projectFlow) {
    try {
      let projectFlowToStore;
      if (projectFlow instanceof _classes_project_flow_class__WEBPACK_IMPORTED_MODULE_1__.ProjectFlow) {
        projectFlowToStore = projectFlow.toJSON();
      } else {
        projectFlowToStore = projectFlow;
      }
      localStorage.setItem(this.PROJECT_FLOW_KEY, JSON.stringify(projectFlowToStore));
    } catch (error) {
      console.error("Error saving projectFlow to localStorage:", error);
    }
  }
  static #_ = this.ɵfac = function ProjectStorageService_Factory(t) {
    return new (t || ProjectStorageService)();
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
    token: ProjectStorageService,
    factory: ProjectStorageService.ɵfac,
    providedIn: "root"
  });
}


/***/ }),

/***/ 13456:
/*!******************************************************************!*\
  !*** ./src/app/shared/components/verifik-media-display/index.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VerifikMediaDisplayComponent: () => (/* reexport safe */ _verifik_media_display_component__WEBPACK_IMPORTED_MODULE_0__.VerifikMediaDisplayComponent)
/* harmony export */ });
/* harmony import */ var _verifik_media_display_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./verifik-media-display.component */ 52433);


/***/ }),

/***/ 52433:
/*!********************************************************************************************!*\
  !*** ./src/app/shared/components/verifik-media-display/verifik-media-display.component.ts ***!
  \********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VerifikMediaDisplayComponent: () => (/* binding */ VerifikMediaDisplayComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_flex_layout__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/flex-layout */ 90608);
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/icon */ 99213);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_flex_layout_flex__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/flex-layout/flex */ 52920);
/* harmony import */ var _angular_flex_layout_extended__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/flex-layout/extended */ 16038);








const _c0 = ["videoElement"];
function VerifikMediaDisplayComponent_div_0_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 5)(1, "div", 6)(2, "mat-icon", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "verified_user");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "div", 8)(5, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](7, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r2.highlightTitle);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r2.highlightSubtitle);
  }
}
function VerifikMediaDisplayComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "div", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, VerifikMediaDisplayComponent_div_0_div_2_Template, 9, 2, "div", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleProp"]("background", "center / cover no-repeat url(" + ctx_r0.brandingImage + ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r0.showHighlight);
  }
}
function VerifikMediaDisplayComponent_div_1_video_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "video", 14, 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("canplay", function VerifikMediaDisplayComponent_div_1_video_1_Template_video_canplay_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r7);
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r6.onVideoCanPlay());
    })("error", function VerifikMediaDisplayComponent_div_1_video_1_Template_video_error_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r7);
      const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r8.onVideoError());
    })("loadeddata", function VerifikMediaDisplayComponent_div_1_video_1_Template_video_loadeddata_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r7);
      const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r9.onVideoLoaded());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](2, "source", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("autoplay", true)("loop", true)("muted", true)("playsinline", true)("preload", "metadata");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", ctx_r3.videoSource, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"]);
  }
}
function VerifikMediaDisplayComponent_div_1_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "div", 17);
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleProp"]("background", "center / cover no-repeat url(" + ctx_r4.brandingImage + ")");
  }
}
function VerifikMediaDisplayComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, VerifikMediaDisplayComponent_div_1_video_1_Template, 3, 6, "video", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, VerifikMediaDisplayComponent_div_1_div_2_Template, 1, 2, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", ctx_r1.additionalClasses);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx_r1.showFallbackImage);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx_r1.showFallbackImage && ctx_r1.brandingImage);
  }
}
class VerifikMediaDisplayComponent {
  constructor() {
    this.additionalClasses = "";
    this.brandingImage = null;
    this.isVerifikProject = false;
    this.videoSource = "/assets/animations/verifik_services.mp4";
    this.showHighlight = false;
    this.highlightTitle = "";
    this.highlightSubtitle = "";
    this._maxRetries = 3;
    this._videoLoaded = false;
    this._retryCount = 0;
    this._showFallbackImage = false;
  }
  get showFallbackImage() {
    return this._showFallbackImage;
  }
  ngOnInit() {}
  ngAfterViewInit() {
    if (this.isVerifikProject && this.videoElement) {
      this._initializeVideo();
    }
  }
  _initializeVideo() {
    if (!this.videoElement) return;
    const video = this.videoElement.nativeElement;
    video.muted = true;
    video.volume = 0;
    video.addEventListener("error", () => this._handleVideoError());
    this._playVideo();
  }
  _playVideo() {
    if (!this.videoElement || this._videoLoaded) return;
    const video = this.videoElement.nativeElement;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.then(() => {
        console.log("Video started playing successfully");
        this._videoLoaded = true;
      }).catch(() => {
        this._handleAutoplayFailure();
      });
    }
  }
  _handleVideoError() {
    if (this._retryCount < this._maxRetries) {
      this._retryCount++;
      setTimeout(() => {
        if (this.videoElement) {
          this.videoElement.nativeElement.load();
        }
      }, 1000 * this._retryCount);
    } else {
      this._showFallbackImage = true;
    }
  }
  _handleAutoplayFailure() {
    this._showFallbackImage = true;
  }
  onVideoLoaded() {
    this._videoLoaded = true;
  }
  onVideoError() {
    this._handleVideoError();
  }
  onVideoCanPlay() {
    if (this.videoElement && !this._videoLoaded) this._playVideo();
  }
  static #_ = this.ɵfac = function VerifikMediaDisplayComponent_Factory(t) {
    return new (t || VerifikMediaDisplayComponent)();
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: VerifikMediaDisplayComponent,
    selectors: [["verifik-media-display"]],
    viewQuery: function VerifikMediaDisplayComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵviewQuery"](_c0, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵloadQuery"]()) && (ctx.videoElement = _t.first);
      }
    },
    hostVars: 1,
    hostBindings: function VerifikMediaDisplayComponent_HostBindings(rf, ctx) {
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵhostProperty"]("ngClass", ctx.isVerifikProject ? "verifik-services-video--self" : "");
      }
    },
    inputs: {
      additionalClasses: "additionalClasses",
      brandingImage: "brandingImage",
      isVerifikProject: "isVerifikProject",
      videoSource: "videoSource",
      showHighlight: "showHighlight",
      highlightTitle: "highlightTitle",
      highlightSubtitle: "highlightSubtitle"
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵStandaloneFeature"]],
    decls: 2,
    vars: 2,
    consts: [["class", "verifik-media-panel relative hidden md:flex flex-auto justify-center items-end h-full overflow-hidden dark:border-r w-full", "fxLayout", "row", "fxLayoutAlign", "center end", 3, "background", 4, "ngIf"], ["class", "relative hidden md:flex flex-auto justify-center items-center h-full overflow-hidden dark:border-r w-full verifik-services-video", "fxLayout", "row", "fxLayoutAlign", "center center", 3, "ngClass", 4, "ngIf"], ["fxLayout", "row", "fxLayoutAlign", "center end", 1, "verifik-media-panel", "relative", "hidden", "md:flex", "flex-auto", "justify-center", "items-end", "h-full", "overflow-hidden", "dark:border-r", "w-full"], [1, "verifik-media-panel__overlay"], ["class", "verifik-media-panel__glass", 4, "ngIf"], [1, "verifik-media-panel__glass"], [1, "verifik-media-panel__glass-badge"], [1, "verifik-media-panel__glass-icon"], [1, "verifik-media-panel__glass-text"], [1, "verifik-media-panel__glass-title"], [1, "verifik-media-panel__glass-subtitle"], ["fxLayout", "row", "fxLayoutAlign", "center center", 1, "relative", "hidden", "md:flex", "flex-auto", "justify-center", "items-center", "h-full", "overflow-hidden", "dark:border-r", "w-full", "verifik-services-video", 3, "ngClass"], ["class", "max-w-full max-h-full object-contain", 3, "autoplay", "loop", "muted", "playsinline", "preload", "canplay", "error", "loadeddata", 4, "ngIf"], ["class", "w-full h-full", 3, "background", 4, "ngIf"], [1, "max-w-full", "max-h-full", "object-contain", 3, "autoplay", "loop", "muted", "playsinline", "preload", "canplay", "error", "loadeddata"], ["videoElement", ""], ["type", "video/mp4", 3, "src"], [1, "w-full", "h-full"]],
    template: function VerifikMediaDisplayComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](0, VerifikMediaDisplayComponent_div_0_Template, 3, 3, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, VerifikMediaDisplayComponent_div_1_Template, 3, 3, "div", 1);
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", !ctx.isVerifikProject && ctx.brandingImage);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.isVerifikProject);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf, _angular_flex_layout__WEBPACK_IMPORTED_MODULE_2__.FlexLayoutModule, _angular_flex_layout_flex__WEBPACK_IMPORTED_MODULE_3__.DefaultLayoutDirective, _angular_flex_layout_flex__WEBPACK_IMPORTED_MODULE_3__.DefaultLayoutAlignDirective, _angular_flex_layout_extended__WEBPACK_IMPORTED_MODULE_4__.DefaultClassDirective, _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__.MatIconModule, _angular_material_icon__WEBPACK_IMPORTED_MODULE_5__.MatIcon],
    styles: ["[_nghost-%COMP%] {\n  display: contents;\n  min-height: 100vh;\n  overflow: hidden;\n}\n[_nghost-%COMP%]:not(.verifik-services-video--self) {\n  background-color: #f9fafb;\n}\n.verifik-services-video--self[_nghost-%COMP%] {\n  background-color: var(--custom-verifik-background);\n}\n\n.verifik-services-video[_ngcontent-%COMP%] {\n  background-color: #e2e6ff;\n}\n\n.verifik-media-panel__overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background: linear-gradient(180deg, rgba(15, 23, 42, 0) 35%, rgba(15, 23, 42, 0.35) 75%, rgba(15, 23, 42, 0.7) 100%);\n}\n\n.verifik-media-panel__glass[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  display: flex;\n  align-items: center;\n  gap: 0.875rem;\n  margin: 0 auto 2.5rem;\n  padding: 0.875rem 1.125rem;\n  max-width: 24rem;\n  border-radius: 1rem;\n  background: rgba(255, 255, 255, 0.14);\n  border: 1px solid rgba(255, 255, 255, 0.25);\n  -webkit-backdrop-filter: blur(14px);\n          backdrop-filter: blur(14px);\n  box-shadow: 0 16px 40px -16px rgba(0, 0, 0, 0.5);\n  animation: _ngcontent-%COMP%_verifik-glass-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) both;\n}\n\n.verifik-media-panel__glass-badge[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 2.5rem;\n  height: 2.5rem;\n  flex-shrink: 0;\n  border-radius: 0.75rem;\n  background: rgba(255, 255, 255, 0.2);\n}\n\n.verifik-media-panel__glass-icon.mat-icon[_ngcontent-%COMP%] {\n  color: #ffffff;\n  font-size: 22px;\n  width: 22px;\n  height: 22px;\n  line-height: 22px;\n}\n\n.verifik-media-panel__glass-title[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #ffffff;\n  font-weight: 600;\n  font-size: 0.9375rem;\n  line-height: 1.2;\n}\n\n.verifik-media-panel__glass-subtitle[_ngcontent-%COMP%] {\n  margin: 0.125rem 0 0;\n  color: rgba(255, 255, 255, 0.8);\n  font-size: 0.8125rem;\n  line-height: 1.3;\n}\n\n@keyframes _ngcontent-%COMP%_verifik-glass-in {\n  from {\n    opacity: 0;\n    transform: translateY(16px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .verifik-media-panel__glass[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}"]
  });
}


/***/ })

}]);