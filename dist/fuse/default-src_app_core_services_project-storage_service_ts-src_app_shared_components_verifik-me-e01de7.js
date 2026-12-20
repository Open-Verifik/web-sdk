"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["default-src_app_core_services_project-storage_service_ts-src_app_shared_components_verifik-me-e01de7"],{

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