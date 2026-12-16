"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_auth_step-up_step-up_routes_ts"],{

/***/ 44969:
/*!******************************************************************!*\
  !*** ./src/app/modules/auth/step-up/step-up-camera.component.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StepUpCameraComponent: () => (/* binding */ StepUpCameraComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 34587);





const _c0 = ["videoEl"];
function StepUpCameraComponent_div_1_img_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "img", 13);
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("src", ctx_r6.capturedImage, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeUrl"]);
  }
}
function StepUpCameraComponent_div_1_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("oval-frame-ready", ctx_r7.cameraState === "ready");
  }
}
function StepUpCameraComponent_div_1_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Starting camera...");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
}
function StepUpCameraComponent_div_1_ng_container_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r9.hint);
  }
}
function StepUpCameraComponent_div_1_ng_container_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, "Selfie captured. Review or retake.");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
}
function StepUpCameraComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "video", 7, 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](3, StepUpCameraComponent_div_1_img_3_Template, 1, 1, "img", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](4, StepUpCameraComponent_div_1_div_4_Template, 2, 2, "div", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 11)(6, "span", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](7, StepUpCameraComponent_div_1_ng_container_7_Template, 2, 0, "ng-container", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, StepUpCameraComponent_div_1_ng_container_8_Template, 2, 1, "ng-container", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](9, StepUpCameraComponent_div_1_ng_container_9_Template, 2, 0, "ng-container", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵclassProp"]("is-hidden", ctx_r0.cameraState === "captured");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.cameraState === "captured" && ctx_r0.capturedImage);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.cameraState !== "captured");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.cameraState === "starting");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.cameraState === "ready");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.cameraState === "captured");
  }
}
function StepUpCameraComponent_div_2_label_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "label", 22)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, "Upload Selfie Photo");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "input", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("change", function StepUpCameraComponent_div_2_label_8_Template_input_change_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r13);
      const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r12.onFallbackFileSelected($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx_r11.submitting);
  }
}
function StepUpCameraComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 16)(1, "p", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "p", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](5, "div", 19)(6, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function StepUpCameraComponent_div_2_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r15);
      const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r14.startCamera());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](7, " Retry Camera ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](8, StepUpCameraComponent_div_2_label_8_Template, 4, 1, "label", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r1.cameraErrorTitle);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r1.cameraErrorDetail);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx_r1.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r1.allowFileFallback);
  }
}
function StepUpCameraComponent_button_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function StepUpCameraComponent_button_4_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r17);
      const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r16.startCamera());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, " Start Camera ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵstyleProp"]("background-color", ctx_r2.buttonColor)("color", ctx_r2.buttonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx_r2.submitting);
  }
}
function StepUpCameraComponent_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function StepUpCameraComponent_button_5_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r19);
      const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r18.captureSelfie());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1, " Capture Selfie ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵstyleProp"]("background-color", ctx_r3.buttonColor)("color", ctx_r3.buttonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx_r3.submitting || ctx_r3.cameraState !== "ready");
  }
}
function StepUpCameraComponent_ng_container_6_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function StepUpCameraComponent_ng_container_6_button_3_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r22);
      const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r21.submitCaptured());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵstyleProp"]("background-color", ctx_r20.buttonColor)("color", ctx_r20.buttonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx_r20.submitting || !ctx_r20.capturedImage);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", ctx_r20.submitting ? "Verifying..." : ctx_r20.submitLabel, " ");
  }
}
function StepUpCameraComponent_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "button", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function StepUpCameraComponent_ng_container_6_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r24);
      const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r23.retakeSelfie());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](2, " Retake ");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](3, StepUpCameraComponent_ng_container_6_button_3_Template, 2, 6, "button", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("disabled", ctx_r4.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r4.showSubmitButton);
  }
}
class StepUpCameraComponent {
  constructor(_cdr) {
    this._cdr = _cdr;
    this.hint = "Center your face inside the oval guide";
    this.submitLabel = "Verify Selfie";
    this.submitting = false;
    this.autoStart = true;
    this.showSubmitButton = true;
    this.allowFileFallback = true;
    this.buttonColor = "#1d4ed8";
    this.buttonTextColor = "#ffffff";
    this.imageChanged = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.submitted = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.cameraState = "idle";
    this.capturedImage = null;
    this.cameraErrorTitle = "Camera access unavailable";
    this.cameraErrorDetail = "Allow camera permission in your browser settings and click Retry Camera, or upload a selfie photo instead.";
    this._stream = null;
    this._destroyed = false;
  }
  ngOnInit() {
    if (this.autoStart) {
      void this.startCamera();
    }
  }
  ngOnDestroy() {
    this._destroyed = true;
    this.stopCamera();
  }
  startCamera() {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this._destroyed) return;
      _this.stopCamera();
      _this.capturedImage = null;
      _this.imageChanged.emit(null);
      if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
        _this.cameraState = "unavailable";
        _this.cameraErrorTitle = "Camera API is unavailable";
        _this.cameraErrorDetail = "This browser or context does not support WebRTC camera capture. Upload a selfie photo to continue.";
        _this._cdr.markForCheck();
        return;
      }
      _this.cameraState = "starting";
      _this._cdr.markForCheck();
      try {
        const stream = yield navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "user"
          }
        });
        if (_this._destroyed) {
          stream.getTracks().forEach(t => t.stop());
          return;
        }
        _this._stream = stream;
        // Wait a microtask so *ngIf renders the <video #videoEl> element before binding srcObject.
        yield Promise.resolve();
        const video = _this.videoRef?.nativeElement;
        if (!video || _this._destroyed) {
          _this.stopCamera();
          return;
        }
        video.onloadedmetadata = () => {
          if (!_this._destroyed && _this.cameraState === "starting") {
            _this.cameraState = "ready";
            _this._cdr.markForCheck();
          }
        };
        video.srcObject = stream;
        yield video.play().catch(() => undefined);
        if (!_this._destroyed && video.readyState >= 2) {
          _this.cameraState = "ready";
          _this._cdr.markForCheck();
        }
      } catch (err) {
        _this.stopCamera();
        const name = err?.name || "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
          _this.cameraState = "denied";
          _this.cameraErrorTitle = "Camera permission denied";
          _this.cameraErrorDetail = "Grant camera permission for this site and retry, or upload a selfie image below.";
        } else {
          _this.cameraState = "unavailable";
          _this.cameraErrorTitle = "Unable to start camera";
          _this.cameraErrorDetail = err?.message || "No usable front camera was detected. You can upload a selfie photo below.";
        }
        _this._cdr.markForCheck();
      }
    })();
  }
  captureSelfie() {
    const video = this.videoRef?.nativeElement;
    if (!video || video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
      return;
    }
    const canvas = document.createElement("canvas");
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    this.capturedImage = dataUrl;
    this.cameraState = "captured";
    this.stopCamera();
    this.imageChanged.emit(dataUrl);
    this._cdr.markForCheck();
  }
  retakeSelfie() {
    this.capturedImage = null;
    this.imageChanged.emit(null);
    void this.startCamera();
  }
  submitCaptured() {
    if (!this.capturedImage || this.submitting) return;
    this.submitted.emit(this.capturedImage);
  }
  onFallbackFileSelected(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file || !file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (this._destroyed || typeof reader.result !== "string") return;
      this.stopCamera();
      this.capturedImage = reader.result;
      this.cameraState = "captured";
      this.imageChanged.emit(this.capturedImage);
      this._cdr.markForCheck();
    };
    reader.readAsDataURL(file);
    input.value = "";
  }
  stopCamera() {
    if (this._stream) {
      this._stream.getTracks().forEach(track => track.stop());
      this._stream = null;
    }
    const video = this.videoRef?.nativeElement;
    if (video && video.srcObject) {
      video.srcObject = null;
    }
  }
  static #_ = this.ɵfac = function StepUpCameraComponent_Factory(t) {
    return new (t || StepUpCameraComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: StepUpCameraComponent,
    selectors: [["step-up-camera"]],
    viewQuery: function StepUpCameraComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵviewQuery"](_c0, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵloadQuery"]()) && (ctx.videoRef = _t.first);
      }
    },
    inputs: {
      hint: "hint",
      submitLabel: "submitLabel",
      submitting: "submitting",
      autoStart: "autoStart",
      showSubmitButton: "showSubmitButton",
      allowFileFallback: "allowFileFallback",
      buttonColor: "buttonColor",
      buttonTextColor: "buttonTextColor"
    },
    outputs: {
      imageChanged: "imageChanged",
      submitted: "submitted"
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵStandaloneFeature"]],
    decls: 7,
    vars: 5,
    consts: [[1, "camera-shell"], ["class", "viewfinder", 4, "ngIf"], ["class", "camera-fallback", "role", "alert", 4, "ngIf"], [1, "camera-actions"], ["type", "button", "class", "btn-primary", 3, "backgroundColor", "color", "disabled", "click", 4, "ngIf"], [4, "ngIf"], [1, "viewfinder"], ["autoplay", "", "playsinline", "", "muted", "", 1, "viewfinder-video"], ["videoEl", ""], ["alt", "Captured selfie preview", "class", "viewfinder-preview", 3, "src", 4, "ngIf"], ["class", "oval-overlay", "aria-hidden", "true", 4, "ngIf"], ["role", "status", "aria-live", "polite", 1, "camera-hint"], [1, "camera-hint-pill"], ["alt", "Captured selfie preview", 1, "viewfinder-preview", 3, "src"], ["aria-hidden", "true", 1, "oval-overlay"], [1, "oval-frame"], ["role", "alert", 1, "camera-fallback"], [1, "font-semibold"], [1, "mt-1"], [1, "mt-3", "flex", "flex-wrap", "gap-2"], ["type", "button", 1, "btn-secondary", 3, "disabled", "click"], ["class", "upload-label", 4, "ngIf"], [1, "upload-label"], ["type", "file", "accept", "image/*", "capture", "user", 1, "sr-only-input", 3, "disabled", "change"], ["type", "button", 1, "btn-primary", 3, "disabled", "click"]],
    template: function StepUpCameraComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, StepUpCameraComponent_div_1_Template, 10, 7, "div", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](2, StepUpCameraComponent_div_2_Template, 9, 4, "div", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "div", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](4, StepUpCameraComponent_button_4_Template, 2, 5, "button", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](5, StepUpCameraComponent_button_5_Template, 2, 5, "button", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](6, StepUpCameraComponent_ng_container_6_Template, 4, 2, "ng-container", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.cameraState === "starting" || ctx.cameraState === "ready" || ctx.cameraState === "captured");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.cameraState === "denied" || ctx.cameraState === "unavailable");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.cameraState === "idle");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.cameraState === "ready" || ctx.cameraState === "starting");
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx.cameraState === "captured");
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_2__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_2__.NgIf],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.camera-shell[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.75rem;\n}\n\n.viewfinder[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 4/3;\n  border-radius: 1rem;\n  overflow: hidden;\n  background: #0f172a;\n  border: 1.5px solid var(--su-border, #64748b);\n}\n\n.viewfinder-video[_ngcontent-%COMP%], .viewfinder-preview[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\n.viewfinder-video[_ngcontent-%COMP%] {\n  transform: scaleX(-1);\n}\n\n.is-hidden[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.oval-overlay[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  pointer-events: none;\n}\n\n.oval-frame[_ngcontent-%COMP%] {\n  width: 56%;\n  height: 82%;\n  max-width: 210px;\n  max-height: 256px;\n  border-radius: 50%;\n  border: 3px dashed #cbd5e1;\n  box-shadow: 0 0 0 9999px rgba(15, 23, 42, 0.42);\n}\n\n.oval-frame-ready[_ngcontent-%COMP%] {\n  border-color: #34d399;\n}\n\n.camera-hint[_ngcontent-%COMP%] {\n  position: absolute;\n  inset-block-end: 0.625rem;\n  inset-inline: 0.75rem;\n  display: flex;\n  justify-content: center;\n  pointer-events: none;\n}\n\n.camera-hint-pill[_ngcontent-%COMP%] {\n  border-radius: 9999px;\n  padding: 0.25rem 0.75rem;\n  font-size: 0.75rem;\n  font-weight: 500;\n  color: #f8fafc;\n  background: rgba(15, 23, 42, 0.82);\n  border: 1px solid rgba(148, 163, 184, 0.55);\n}\n\n.camera-fallback[_ngcontent-%COMP%] {\n  border-radius: 0.875rem;\n  border: 1.5px solid var(--su-warn-border, #b45309);\n  background: var(--su-warn-bg, #fffbeb);\n  color: var(--su-warn-text, #78350f);\n  padding: 1rem;\n  font-size: 0.8125rem;\n  line-height: 1.45;\n}\n\n.camera-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.625rem;\n}\n\n.btn-primary[_ngcontent-%COMP%] {\n  flex: 1 1 auto;\n  min-height: 2.625rem;\n  border-radius: 0.75rem;\n  padding: 0.625rem 1rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  border: 1px solid transparent;\n  cursor: pointer;\n  transition: opacity 0.15s ease;\n}\n\n.btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n\n.btn-secondary[_ngcontent-%COMP%] {\n  flex: 0 1 auto;\n  min-height: 2.625rem;\n  border-radius: 0.75rem;\n  padding: 0.625rem 1rem;\n  font-size: 0.875rem;\n  font-weight: 500;\n  background: var(--su-surface-subtle, #f1f5f9);\n  color: var(--su-text, #0f172a);\n  border: 1.5px solid var(--su-border, #64748b);\n  cursor: pointer;\n}\n\n.btn-secondary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n\n.upload-label[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  min-height: 2.5rem;\n  border-radius: 0.75rem;\n  padding: 0.5rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  background: var(--su-surface, #ffffff);\n  color: var(--su-text, #0f172a);\n  border: 1.5px solid var(--su-border, #64748b);\n  cursor: pointer;\n}\n\n.sr-only-input[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}"],
    changeDetection: 0
  });
}


/***/ }),

/***/ 42379:
/*!*********************************************************************!*\
  !*** ./src/app/modules/auth/step-up/step-up-challenge.component.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StepUpChallengeComponent: () => (/* binding */ StepUpChallengeComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 10843);
/* harmony import */ var _simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @simplewebauthn/browser */ 80356);
/* harmony import */ var _step_up_camera_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./step-up-camera.component */ 44969);
/* harmony import */ var _step_up_human_id_util__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./step-up-human-id.util */ 80198);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 54711);
/* harmony import */ var app_core_services_step_up_v3_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! app/core/services/step-up-v3.service */ 78594);











const _c0 = ["tabButton"];
function StepUpChallengeComponent_img_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "img", 12);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("src", ctx_r0.challenge == null ? null : ctx_r0.challenge.branding == null ? null : ctx_r0.challenge.branding.logo, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsanitizeUrl"]);
  }
}
function StepUpChallengeComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 13)(1, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, "Demo / Sandbox");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
}
function StepUpChallengeComponent_p_7_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" for ", ctx_r8.challenge.projectName, "");
  }
}
function StepUpChallengeComponent_p_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " Confirm ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "span", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, StepUpChallengeComponent_p_7_span_4_Template, 2, 1, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r2.challenge.actionType);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r2.challenge.projectName);
  }
}
function StepUpChallengeComponent_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " Loading security challenge... ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r4.errorMessage, " ");
  }
}
function StepUpChallengeComponent_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r5.statusMessage, " ");
  }
}
function StepUpChallengeComponent_section_11_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("via ", ctx_r9.completedMethodLabel, "");
  }
}
function StepUpChallengeComponent_section_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "section", 20)(1, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, "Verification Confirmed");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "p", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4, " Your action is authorized with an AAL2 cryptographic proof ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](5, StepUpChallengeComponent_section_11_span_5_Template, 2, 1, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](6, ". You may return to the application. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r6.completedMethodLabel);
  }
}
function StepUpChallengeComponent_ng_container_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " No supported verification methods are enabled for this step-up challenge. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_button_2_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](0, "span", 37);
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "button", 34, 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function StepUpChallengeComponent_ng_container_12_ng_container_2_button_2_Template_button_click_0_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r24);
      const method_r19 = restoredCtx.$implicit;
      const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r23.selectMethod(method_r19));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](2, StepUpChallengeComponent_ng_container_12_ng_container_2_button_2_span_2_Template, 1, 0, "span", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const method_r19 = ctx.$implicit;
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("id", "step-up-tab-" + method_r19);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵattribute"]("aria-selected", ctx_r13.activeMethod === method_r19)("aria-controls", "step-up-panel-" + method_r19)("tabindex", ctx_r13.activeMethod === method_r19 ? 0 : -1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r13.isMethodAvailable(method_r19));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r13.getMethodLabel(method_r19));
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_3_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " No active passkey was detected on your account for this project. Register a passkey in your account security settings or choose another verification method. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_3_button_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "button", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_3_button_6_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r28);
      const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r27.cancelPasskeyVerification());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " Cancel Passkey Prompt ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, StepUpChallengeComponent_ng_container_12_ng_container_2_div_3_div_1_Template, 2, 0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "p", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3, " Confirm your identity using a passkey registered to your account (Touch ID, Face ID, Windows Hello, or security key). ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "button", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_3_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r30);
      const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r29.verifyWithPasskey());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](6, StepUpChallengeComponent_ng_container_12_ng_container_2_div_3_button_6_Template, 2, 0, "button", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r14.isMethodAvailable("passkey"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵstyleProp"]("background-color", ctx_r14.primaryButtonColor)("color", ctx_r14.primaryButtonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r14.submitting || !ctx_r14.isMethodAvailable("passkey"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r14.submitting && ctx_r14.passkeyInFlight ? "Waiting for Passkey..." : "Verify with Passkey", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r14.passkeyInFlight);
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_4_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " Authenticator (TOTP) is not enrolled on your account yet. Choose another verification method or enroll an authenticator first. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, StepUpChallengeComponent_ng_container_12_ng_container_2_div_4_div_1_Template, 2, 0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "form", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngSubmit", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_4_Template_form_ngSubmit_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r33);
      const ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r32.verifyWithTotp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "div")(4, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, " Authenticator 6-digit code or 8-character recovery code ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "input", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_4_Template_input_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r33);
      const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r34.totpCode = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](7, "p", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](8, " Enter the 6-digit code from your authenticator app, or one of your 8-character recovery codes. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](9, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r15.isMethodAvailable("totp"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx_r15.totpCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵstyleProp"]("background-color", ctx_r15.primaryButtonColor)("color", ctx_r15.primaryButtonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r15.submitting || !ctx_r15.isTotpCodeValid || !ctx_r15.isMethodAvailable("totp"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r15.submitting ? "Verifying..." : "Confirm Code", " ");
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_5_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " No enrolled face reference was found on your account for 1:1 liveness matching. Complete biometric onboarding first or choose another method. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, StepUpChallengeComponent_ng_container_12_ng_container_2_div_5_div_1_Template, 2, 0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "p", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3, " Capture a live selfie to confirm liveness and verify your face against your enrolled profile. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "step-up-camera", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("submitted", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_5_Template_step_up_camera_submitted_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r37);
      const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r36.verifyWithFaceLiveness($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r16.isMethodAvailable("face_liveness"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("autoStart", ctx_r16.isMethodAvailable("face_liveness"))("showSubmitButton", true)("submitting", ctx_r16.submitting)("buttonColor", ctx_r16.primaryButtonColor)("buttonTextColor", ctx_r16.primaryButtonTextColor);
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_ng_container_12_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " No enrolled HumanID was detected on your account. You can still paste your HumanID or upload your HumanID QR code. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_ng_container_12_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " Enrolled HumanID detected. Capture a live selfie to verify your Zero-Knowledge proof. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_ng_container_12_div_1_Template, 2, 0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](2, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_ng_container_12_div_2_Template, 2, 0, "div", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r38.isMethodAvailable("human_id"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r38.isMethodAvailable("human_id"));
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_13_p_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "p", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r45 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r45.humanIdTextError, " ");
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r47 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div")(1, "label", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, " HumanID Proof String or JSON ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "textarea", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_13_Template_textarea_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r47);
      const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r46.pastedHumanId = $event);
    })("ngModelChange", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_13_Template_textarea_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r47);
      const ctx_r48 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r48.onHumanIdTextChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_13_p_4_Template, 2, 1, "p", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx_r39.pastedHumanId);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r39.humanIdTextError);
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_14_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " Decoding HumanID QR code... ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_14_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelement"](1, "img", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](2, "div", 40)(3, "p", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](6, "Now capture your live selfie below.");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("src", ctx_r50.humanIdQrDataUrl, _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r50.humanIdDecodedQrToken ? "QR proof extracted" : "QR image ready for server extraction", " ");
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r52 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 65)(1, "label", 66)(2, "span", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, "PNG, JPG, or WEBP containing your HumanID QR code");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "input", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("change", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_14_Template_input_change_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r52);
      const ctx_r51 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r51.onHumanIdQrSelected($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](7, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_14_div_7_Template, 2, 0, "div", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](8, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_14_div_8_Template, 7, 2, "div", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r40.humanIdQrDataUrl ? "Replace HumanID QR Image" : "Choose HumanID QR Code Image", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r40.submitting || ctx_r40.decodingQr);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r40.decodingQr);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r40.humanIdQrDataUrl);
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r54 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 75)(1, "div")(2, "label", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](3, " Biometric Validation ID ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "input", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_15_Template_input_ngModelChange_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r54);
      const ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r53.humanIdBiometricValidationId = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx_r41.humanIdBiometricValidationId);
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_step_up_camera_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r56 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "step-up-camera", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("imageChanged", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_step_up_camera_16_Template_step_up_camera_imageChanged_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r56);
      const ctx_r55 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r55.onHumanIdSelfieChanged($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r42 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("autoStart", true)("showSubmitButton", false)("submitting", ctx_r42.submitting)("buttonColor", ctx_r42.primaryButtonColor)("buttonTextColor", ctx_r42.primaryButtonTextColor);
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r58 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 53)(1, "p", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](2, " Verify with Zero-Knowledge HumanAuthn by decrypting your HumanID proof with a live selfie, or submit a fresh HumanID verification proof. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "div", 54)(4, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r58);
      const ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r57.setHumanIdMode("enrolled"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, " Enrolled HumanID ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r58);
      const ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r59.setHumanIdMode("paste"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](7, " Paste HumanID ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r58);
      const ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r60.setHumanIdMode("qr_upload"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](9, " Upload QR Image ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "button", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_Template_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r58);
      const ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r61.setHumanIdMode("token"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](11, " Validation / Proof ID ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](12, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_ng_container_12_Template, 3, 2, "ng-container", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](13, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_13_Template, 5, 2, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](14, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_14_Template, 9, 4, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](15, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_div_15_Template, 5, 1, "div", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](16, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_step_up_camera_16_Template, 1, 5, "step-up-camera", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](17, "button", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("click", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_Template_button_click_17_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r58);
      const ctx_r62 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r62.verifyWithHumanId());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("su-subtab-active", ctx_r17.humanIdMode === "enrolled");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("su-subtab-active", ctx_r17.humanIdMode === "paste");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("su-subtab-active", ctx_r17.humanIdMode === "qr_upload");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵclassProp"]("su-subtab-active", ctx_r17.humanIdMode === "token");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r17.humanIdMode === "enrolled");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r17.humanIdMode === "paste");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r17.humanIdMode === "qr_upload");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r17.humanIdMode === "token");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r17.humanIdMode !== "token");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵstyleProp"]("background-color", ctx_r17.primaryButtonColor)("color", ctx_r17.primaryButtonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r17.submitting || !ctx_r17.canSubmitHumanId);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r17.submitting ? "Verifying HumanID..." : "Verify with HumanID", " ");
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_7_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " Verified Government KYC record found on your account. Confirm below to complete step-up verification. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_7_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1, " No fresh Government KYC record (completed within the last 15 minutes) was found on your account. Complete a fresh KYC verification or provide a recently verified KYC record ID below. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r66 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, StepUpChallengeComponent_ng_container_12_ng_container_2_div_7_div_1_Template, 2, 0, "div", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](2, StepUpChallengeComponent_ng_container_12_ng_container_2_div_7_div_2_Template, 2, 0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "form", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngSubmit", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_7_Template_form_ngSubmit_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r66);
      const ctx_r65 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r65.verifyWithKyc());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "div")(5, "label", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](6, " Document / ID Number Confirmation (optional) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](7, "input", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_7_Template_input_ngModelChange_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r66);
      const ctx_r67 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r67.kycDocumentNumber = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](8, "p", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](9, " Optional: confirm the document number from your verified government ID. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](10, "details", 82)(11, "summary", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](12, "Advanced: Specify KYC Record ID (optional)");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](13, "div", 84)(14, "div")(15, "label", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](16, "App Registration ID");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](17, "input", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_7_Template_input_ngModelChange_17_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r66);
      const ctx_r68 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r68.kycAppRegistrationId = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](18, "div")(19, "label", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](20, "Document Validation ID");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](21, "input", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("ngModelChange", function StepUpChallengeComponent_ng_container_12_ng_container_2_div_7_Template_input_ngModelChange_21_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r66);
      const ctx_r69 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r69.kycDocumentValidationId = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](22, "button", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r18.isMethodAvailable("kyc"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx_r18.isMethodAvailable("kyc"));
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx_r18.kycDocumentNumber);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx_r18.kycAppRegistrationId);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngModel", ctx_r18.kycDocumentValidationId);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵstyleProp"]("background-color", ctx_r18.primaryButtonColor)("color", ctx_r18.primaryButtonTextColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("disabled", ctx_r18.submitting || !ctx_r18.isMethodAvailable("kyc") && !ctx_r18.kycAppRegistrationId.trim() && !ctx_r18.kycDocumentValidationId.trim());
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"](" ", ctx_r18.submitting ? "Verifying KYC..." : "Verify Government KYC", " ");
  }
}
function StepUpChallengeComponent_ng_container_12_ng_container_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r71 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](1, "div", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵlistener"]("keydown", function StepUpChallengeComponent_ng_container_12_ng_container_2_Template_div_keydown_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵrestoreView"](_r71);
      const ctx_r70 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵresetView"](ctx_r70.onTabListKeyDown($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](2, StepUpChallengeComponent_ng_container_12_ng_container_2_button_2_Template, 5, 6, "button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](3, StepUpChallengeComponent_ng_container_12_ng_container_2_div_3_Template, 7, 8, "div", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](4, StepUpChallengeComponent_ng_container_12_ng_container_2_div_4_Template, 11, 8, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](5, StepUpChallengeComponent_ng_container_12_ng_container_2_div_5_Template, 5, 6, "div", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](6, StepUpChallengeComponent_ng_container_12_ng_container_2_div_6_Template, 19, 19, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](7, StepUpChallengeComponent_ng_container_12_ng_container_2_div_7_Template, 24, 11, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngForOf", ctx_r11.allowedMethods);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r11.activeMethod === "passkey");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r11.activeMethod === "totp");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r11.activeMethod === "face_liveness");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r11.activeMethod === "human_id");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r11.activeMethod === "kyc");
  }
}
function StepUpChallengeComponent_ng_container_12_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate1"]("Expires ", ctx_r12.expiresAtFormatted, "");
  }
}
function StepUpChallengeComponent_ng_container_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](1, StepUpChallengeComponent_ng_container_12_div_1_Template, 2, 0, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](2, StepUpChallengeComponent_ng_container_12_ng_container_2_Template, 8, 6, "ng-container", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](3, "footer", 24)(4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, "Challenge: ");
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](6, "code", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](8, StepUpChallengeComponent_ng_container_12_span_8_Template, 2, 1, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r7.allowedMethods.length === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r7.allowedMethods.length > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtextInterpolate"](ctx_r7.challenge.challengeId);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx_r7.expiresAtFormatted);
  }
}
const SUPPORTED_STEP_UP_METHODS = ["passkey", "totp", "face_liveness", "human_id", "kyc"];
const METHOD_LABELS = {
  passkey: "Passkey",
  totp: "Authenticator",
  face_liveness: "Face Liveness",
  human_id: "HumanID",
  kyc: "Gov KYC"
};
const ERROR_MESSAGES = {
  mfa_not_enrolled: "Authenticator (TOTP) is not enrolled on your account.",
  invalid_totp_code: "Invalid authenticator code. Check the 6-digit code and try again.",
  totp_code_replayed: "This authenticator code was already used. Wait for the next code and try again.",
  invalid_recovery_code: "Invalid or already used recovery code.",
  passkey_not_found: "This passkey is no longer registered on your account.",
  passkey_not_verified: "Passkey verification could not be confirmed.",
  face_not_enrolled: "No enrolled face reference was found for your account.",
  liveness_failed: "Liveness check did not pass. Ensure good lighting and look directly at the camera.",
  face_mismatch: "Your live selfie did not match your enrolled profile. Please retake and try again.",
  missing_human_id_proof: "No HumanID proof was found. Paste your HumanID or upload your HumanID QR image.",
  humanid_proof_requires_biometric: "HumanID verification requires a live selfie along with your HumanID proof.",
  human_id_not_verified: "HumanID verification failed. Ensure your selfie and HumanID proof match.",
  human_id_not_validated: "HumanID validation is not completed or verified yet.",
  human_id_proof_expired: "This HumanID proof has expired. Capture a fresh verification.",
  step_up_proof_replayed: "This verification proof has already been used. Perform a fresh verification.",
  kyc_not_completed: "Your Government KYC verification is not completed yet.",
  kyc_not_validated: "Your Government KYC document validation is not active or verified.",
  kyc_proof_expired: "Your Government KYC verification is older than 15 minutes. Complete a fresh KYC verification and try again.",
  kyc_document_mismatch: "The document number entered does not match your verified KYC record.",
  kyc_record_not_found: "No matching Government KYC record was found.",
  session_invalid: "Your session has expired or been revoked. Please sign in again.",
  step_up_expired: "This verification challenge has expired.",
  step_up_already_completed: "This verification challenge has already been completed.",
  step_up_subject_mismatch: "This verification record does not match the signed-in account for this challenge.",
  step_up_tenant_mismatch: "This verification record belongs to another project."
};
class StepUpChallengeComponent {
  constructor(_route, _stepUpService, _cdr) {
    this._route = _route;
    this._stepUpService = _stepUpService;
    this._cdr = _cdr;
    this.challengeId = "";
    this.sessionToken = "";
    this.returnUrl = "";
    this.loading = true;
    this.submitting = false;
    this.passkeyInFlight = false;
    this.errorMessage = "";
    this.statusMessage = "";
    this.completedProof = "";
    this.completedMethodLabel = "";
    this.completedSandbox = false;
    this.challenge = null;
    this.allowedMethods = [];
    this.activeMethod = null;
    // TOTP state
    this.totpCode = "";
    // HumanID state
    this.humanIdMode = "enrolled";
    this.pastedHumanId = "";
    this.isHumanIdTextValid = false;
    this.humanIdTextError = "";
    this.humanIdQrDataUrl = null;
    this.humanIdDecodedQrToken = null;
    this.decodingQr = false;
    this.humanIdSelfieImage = null;
    this.humanIdBiometricValidationId = "";
    // KYC state
    this.kycDocumentNumber = "";
    this.kycAppRegistrationId = "";
    this.kycDocumentValidationId = "";
    this._passkeyAbortController = null;
    this._zxingReaderPromise = null;
    this._destroyed = false;
  }
  get primaryButtonColor() {
    return this.challenge?.branding?.buttonColor || "#1d4ed8";
  }
  get primaryButtonTextColor() {
    return this.challenge?.branding?.buttonTextColor || "#ffffff";
  }
  get expiresAtFormatted() {
    if (!this.challenge?.expiresAt) return "";
    const parsed = new Date(this.challenge.expiresAt);
    if (Number.isNaN(parsed.getTime())) return "";
    return parsed.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });
  }
  get isSandboxChallenge() {
    return Boolean(this.completedSandbox || this.challenge?.sandbox);
  }
  get isTotpCodeValid() {
    const raw = this.totpCode.trim();
    if (!raw) return false;
    const digits = raw.replace(/[\s-]+/g, "");
    if (/^\d{6}$/.test(digits)) return true;
    return raw.replace(/[^A-Za-z0-9]/g, "").length === 8;
  }
  get canSubmitHumanId() {
    if (this.submitting || this.decodingQr) return false;
    if (this.humanIdMode === "enrolled") {
      return this.isMethodAvailable("human_id") && Boolean(this.humanIdSelfieImage);
    }
    if (this.humanIdMode === "paste") {
      return Boolean(this.humanIdSelfieImage) && this.isHumanIdTextValid;
    }
    if (this.humanIdMode === "qr_upload") {
      return Boolean(this.humanIdSelfieImage) && Boolean(this.humanIdQrDataUrl || this.humanIdDecodedQrToken);
    }
    return Boolean(this.humanIdBiometricValidationId.trim());
  }
  ngOnInit() {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this.challengeId = _this._route.snapshot.paramMap.get("challengeId") || "";
      const query = _this._route.snapshot.queryParamMap;
      const urlToken = (query.get("token") || "").trim();
      const stepUpTokenKey = _this.challengeId ? `verifik_step_up_token:${_this.challengeId}` : "verifik_step_up_token";
      if (urlToken && typeof sessionStorage !== "undefined") {
        sessionStorage.setItem(stepUpTokenKey, urlToken);
      }
      const sessionToken = typeof sessionStorage !== "undefined" ? sessionStorage.getItem(stepUpTokenKey) || "" : "";
      const storageToken = typeof localStorage !== "undefined" ? localStorage.getItem("accessToken") || "" : "";
      _this.sessionToken = urlToken || sessionToken || storageToken || "";
      if (typeof window !== "undefined" && query.has("token") && window.history?.replaceState) {
        const cleanUrl = new URL(window.location.href);
        cleanUrl.searchParams.delete("token");
        window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
      }
      if (!_this.challengeId) {
        _this.errorMessage = "Missing step-up challenge identifier.";
        _this.loading = false;
        _this._cdr.markForCheck();
        return;
      }
      if (!_this.sessionToken) {
        _this.errorMessage = "Sign in to complete this security verification.";
        _this.loading = false;
        _this._cdr.markForCheck();
        return;
      }
      try {
        const res = yield _this._stepUpService.inspectChallenge(_this.challengeId, _this.sessionToken);
        if (_this._destroyed) return;
        _this.challenge = res.data;
        _this.returnUrl = res.data.returnUrl || "";
        _this.allowedMethods = _this._resolveAllowedMethods(res.data.allowedMethods);
        _this.activeMethod = _this._pickInitialMethod(_this.allowedMethods);
        _this.humanIdMode = _this.isMethodAvailable("human_id") ? "enrolled" : "paste";
      } catch (err) {
        if (_this._destroyed) return;
        _this.errorMessage = _this._resolveErrorMessage(err, "This verification challenge is invalid or expired.");
      } finally {
        if (!_this._destroyed) {
          _this.loading = false;
          _this._cdr.markForCheck();
        }
      }
    })();
  }
  ngOnDestroy() {
    this._destroyed = true;
    this._abortPasskeyCeremony();
  }
  getMethodLabel(method) {
    return METHOD_LABELS[method] || method;
  }
  isMethodAvailable(method) {
    if (!this.challenge?.allowedMethods?.includes(method)) return false;
    const avail = this.challenge.availableForUser;
    if (!avail) return true;
    const flag = avail[method];
    return flag === undefined ? true : Boolean(flag);
  }
  selectMethod(method) {
    if (this.activeMethod === method) return;
    this._abortPasskeyCeremony();
    this.activeMethod = method;
    this.errorMessage = "";
    this.statusMessage = "";
    this.humanIdSelfieImage = null;
    this._cdr.markForCheck();
  }
  onTabListKeyDown(event) {
    if (this.allowedMethods.length === 0) return;
    const currentIdx = this.activeMethod ? this.allowedMethods.indexOf(this.activeMethod) : 0;
    let nextIdx = null;
    if (event.key === "ArrowRight") {
      nextIdx = (currentIdx + 1) % this.allowedMethods.length;
    } else if (event.key === "ArrowLeft") {
      nextIdx = (currentIdx - 1 + this.allowedMethods.length) % this.allowedMethods.length;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = this.allowedMethods.length - 1;
    }
    if (nextIdx === null) return;
    event.preventDefault();
    const targetMethod = this.allowedMethods[nextIdx];
    this.selectMethod(targetMethod);
    const targetBtn = this.tabButtons?.get(nextIdx)?.nativeElement;
    targetBtn?.focus();
  }
  cancelPasskeyVerification() {
    this._abortPasskeyCeremony();
    this.submitting = false;
    this.passkeyInFlight = false;
    this.statusMessage = "";
    this._cdr.markForCheck();
  }
  verifyWithPasskey() {
    var _this2 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this2.challenge || _this2.submitting) return;
      if (typeof navigator === "undefined" || typeof PublicKeyCredential === "undefined" || !navigator.credentials?.get) {
        _this2.errorMessage = "Passkeys are not supported in this browser or context.";
        _this2._cdr.markForCheck();
        return;
      }
      _this2._abortPasskeyCeremony();
      const controller = new AbortController();
      _this2._passkeyAbortController = controller;
      _this2.submitting = true;
      _this2.passkeyInFlight = true;
      _this2.errorMessage = "";
      _this2.statusMessage = "";
      _this2._cdr.markForCheck();
      let serverRpId = "";
      let assertionPayload = null;
      try {
        const optRes = yield _this2._stepUpService.getPasskeyOptions({
          projectId: _this2.challenge.projectId,
          projectFlowId: _this2.challenge.projectFlowId || undefined
        }, _this2.sessionToken);
        if (controller.signal.aborted || _this2._destroyed) return;
        const serverOptions = optRes.data?.options;
        serverRpId = typeof serverOptions?.rpId === "string" ? serverOptions.rpId.trim() : "";
        if (!serverRpId) {
          throw new Error("Server passkey options did not include a relying party ID.");
        }
        const allowCredentials = Array.isArray(serverOptions.allowCredentials) ? serverOptions.allowCredentials.map(item => ({
          id: (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.base64URLStringToBuffer)(item.id),
          type: item.type || "public-key",
          transports: Array.isArray(item.transports) ? item.transports : undefined
        })) : undefined;
        if (Array.isArray(allowCredentials) && allowCredentials.length === 0) {
          throw new Error("No active passkey is registered on your account for this project.");
        }
        const publicKey = {
          challenge: (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.base64URLStringToBuffer)(serverOptions.challenge),
          rpId: serverRpId,
          timeout: serverOptions.timeout,
          userVerification: serverOptions.userVerification,
          allowCredentials,
          extensions: serverOptions.extensions
        };
        const credential = yield navigator.credentials.get({
          publicKey,
          signal: controller.signal
        });
        if (!credential || controller.signal.aborted || _this2._destroyed) {
          return;
        }
        const assertionResponse = credential.response;
        assertionPayload = {
          id: credential.id,
          rawId: (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.bufferToBase64URLString)(credential.rawId),
          response: {
            authenticatorData: (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.bufferToBase64URLString)(assertionResponse.authenticatorData),
            clientDataJSON: (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.bufferToBase64URLString)(assertionResponse.clientDataJSON),
            signature: (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.bufferToBase64URLString)(assertionResponse.signature),
            userHandle: assertionResponse.userHandle ? (0,_simplewebauthn_browser__WEBPACK_IMPORTED_MODULE_1__.bufferToBase64URLString)(assertionResponse.userHandle) : undefined
          },
          type: "public-key",
          clientExtensionResults: credential.getClientExtensionResults(),
          authenticatorAttachment: credential.authenticatorAttachment === "platform" || credential.authenticatorAttachment === "cross-platform" ? credential.authenticatorAttachment : undefined
        };
        const res = yield _this2._stepUpService.completeWithPasskey(_this2.challengeId, optRes.data.challengeId, assertionPayload, _this2.sessionToken);
        _this2._handleCompleted(res.data.proofToken, res.data.verifiedMethod, res.data.returnUrl, res.data.sandbox);
      } catch (err) {
        if (controller.signal.aborted || err?.name === "AbortError" || _this2._destroyed) {
          return;
        }
        if (err?.status === 404 || err?.error?.code === "passkey_not_found") {
          yield _this2._signalUnknownCredentialSafe(serverRpId, assertionPayload?.id || "");
        }
        _this2.errorMessage = _this2._resolveErrorMessage(err, "Passkey verification failed.");
      } finally {
        if (_this2._passkeyAbortController === controller) {
          _this2._passkeyAbortController = null;
        }
        if (!_this2._destroyed) {
          _this2.submitting = false;
          _this2.passkeyInFlight = false;
          _this2._cdr.markForCheck();
        }
      }
    })();
  }
  verifyWithTotp() {
    var _this3 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3.isTotpCodeValid || _this3.submitting) return;
      _this3.submitting = true;
      _this3.errorMessage = "";
      _this3.statusMessage = "";
      _this3._cdr.markForCheck();
      try {
        const res = yield _this3._stepUpService.completeWithTotp(_this3.challengeId, _this3.totpCode.trim(), _this3.sessionToken);
        _this3._handleCompleted(res.data.proofToken, res.data.verifiedMethod, res.data.returnUrl, res.data.sandbox);
      } catch (err) {
        _this3.errorMessage = _this3._resolveErrorMessage(err, "Invalid verification code. Please try again.");
      } finally {
        if (!_this3._destroyed) {
          _this3.submitting = false;
          _this3._cdr.markForCheck();
        }
      }
    })();
  }
  verifyWithFaceLiveness(image) {
    var _this4 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!image || _this4.submitting) return;
      _this4.submitting = true;
      _this4.errorMessage = "";
      _this4.statusMessage = "";
      _this4._cdr.markForCheck();
      try {
        const res = yield _this4._stepUpService.completeWithFaceLiveness(_this4.challengeId, image, _this4.sessionToken);
        _this4._handleCompleted(res.data.proofToken, res.data.verifiedMethod, res.data.returnUrl, res.data.sandbox);
      } catch (err) {
        _this4.errorMessage = _this4._resolveErrorMessage(err, "Face liveness verification failed. Please retake your selfie and try again.");
      } finally {
        if (!_this4._destroyed) {
          _this4.submitting = false;
          _this4._cdr.markForCheck();
        }
      }
    })();
  }
  setHumanIdMode(mode) {
    this.humanIdMode = mode;
    this.errorMessage = "";
    this.statusMessage = "";
    this._cdr.markForCheck();
  }
  onHumanIdTextChange(value) {
    this.pastedHumanId = value;
    this.isHumanIdTextValid = (0,_step_up_human_id_util__WEBPACK_IMPORTED_MODULE_3__.validateHumanIdFormat)(value);
    this.humanIdTextError = value.trim() && !this.isHumanIdTextValid ? "Paste a valid Base64 HumanID string, data URL, or JSON proof." : "";
    this._cdr.markForCheck();
  }
  onHumanIdSelfieChanged(image) {
    this.humanIdSelfieImage = image;
    this._cdr.markForCheck();
  }
  onHumanIdQrSelected(event) {
    var _this5 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const input = event.target;
      const file = input.files?.[0];
      input.value = "";
      if (!file || !file.type.startsWith("image/")) {
        _this5.errorMessage = "Please select a valid QR code image file.";
        _this5._cdr.markForCheck();
        return;
      }
      _this5.decodingQr = true;
      _this5.errorMessage = "";
      _this5.humanIdDecodedQrToken = null;
      _this5._cdr.markForCheck();
      try {
        const dataUrl = yield _this5._fileToDataUrl(file);
        _this5.humanIdQrDataUrl = dataUrl;
        try {
          const reader = yield _this5._loadZxing();
          const results = yield reader.readBarcodes(file, {
            formats: ["QRCode"],
            maxNumberOfSymbols: 1,
            tryHarder: true
          });
          const hit = (results || []).find(r => r?.isValid && r?.text);
          if (hit?.text) {
            _this5.humanIdDecodedQrToken = (0,_step_up_human_id_util__WEBPACK_IMPORTED_MODULE_3__.extractHumanIdToken)(hit.text);
          }
        } catch {
          // Fall back to sending qrImageBase64 for server-side QR extraction
        }
      } catch {
        _this5.errorMessage = "Unable to read the selected QR image.";
      } finally {
        if (!_this5._destroyed) {
          _this5.decodingQr = false;
          _this5._cdr.markForCheck();
        }
      }
    })();
  }
  verifyWithHumanId() {
    var _this6 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6.canSubmitHumanId) return;
      _this6.submitting = true;
      _this6.errorMessage = "";
      _this6.statusMessage = "";
      _this6._cdr.markForCheck();
      try {
        const os = (0,_step_up_human_id_util__WEBPACK_IMPORTED_MODULE_3__.detectHumanIdOs)();
        let payload = {
          os
        };
        if (_this6.humanIdMode === "enrolled") {
          payload = {
            image: _this6.humanIdSelfieImage,
            os
          };
        } else if (_this6.humanIdMode === "paste") {
          const extracted = (0,_step_up_human_id_util__WEBPACK_IMPORTED_MODULE_3__.extractHumanIdToken)(_this6.pastedHumanId);
          payload = extracted.startsWith("data:image/") ? {
            qrImageBase64: extracted,
            image: _this6.humanIdSelfieImage,
            os
          } : {
            humanIdToken: extracted,
            image: _this6.humanIdSelfieImage,
            os
          };
        } else if (_this6.humanIdMode === "qr_upload") {
          payload = {
            image: _this6.humanIdSelfieImage,
            os,
            ...(_this6.humanIdDecodedQrToken ? {
              humanIdToken: _this6.humanIdDecodedQrToken
            } : {
              qrImageBase64: _this6.humanIdQrDataUrl || undefined
            })
          };
        } else {
          payload = {
            biometricValidationId: _this6.humanIdBiometricValidationId.trim()
          };
        }
        const res = yield _this6._stepUpService.completeWithHumanId(_this6.challengeId, payload, _this6.sessionToken);
        _this6._handleCompleted(res.data.proofToken, res.data.verifiedMethod, res.data.returnUrl, res.data.sandbox);
      } catch (err) {
        _this6.errorMessage = _this6._resolveErrorMessage(err, "HumanID verification failed. Check your HumanID proof and live selfie.");
      } finally {
        if (!_this6._destroyed) {
          _this6.submitting = false;
          _this6._cdr.markForCheck();
        }
      }
    })();
  }
  verifyWithKyc() {
    var _this7 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this7.submitting) return;
      _this7.submitting = true;
      _this7.errorMessage = "";
      _this7.statusMessage = "";
      _this7._cdr.markForCheck();
      try {
        const res = yield _this7._stepUpService.completeWithKyc(_this7.challengeId, {
          documentNumber: _this7.kycDocumentNumber.trim() || undefined,
          appRegistrationId: _this7.kycAppRegistrationId.trim() || undefined,
          documentValidationId: _this7.kycDocumentValidationId.trim() || undefined
        }, _this7.sessionToken);
        _this7._handleCompleted(res.data.proofToken, res.data.verifiedMethod, res.data.returnUrl, res.data.sandbox);
      } catch (err) {
        _this7.errorMessage = _this7._resolveErrorMessage(err, "Government KYC verification could not be confirmed.");
      } finally {
        if (!_this7._destroyed) {
          _this7.submitting = false;
          _this7._cdr.markForCheck();
        }
      }
    })();
  }
  _resolveAllowedMethods(methods) {
    if (!Array.isArray(methods)) return [];
    const seen = new Set();
    const resolved = [];
    for (const item of methods) {
      if (SUPPORTED_STEP_UP_METHODS.includes(item) && !seen.has(item)) {
        const method = item;
        seen.add(method);
        resolved.push(method);
      }
    }
    return resolved;
  }
  _pickInitialMethod(methods) {
    if (methods.length === 0) return null;
    const firstAvailable = methods.find(method => this.isMethodAvailable(method));
    return firstAvailable || methods[0];
  }
  _abortPasskeyCeremony() {
    if (this._passkeyAbortController) {
      this._passkeyAbortController.abort();
      this._passkeyAbortController = null;
    }
  }
  _signalUnknownCredentialSafe(rpId, credentialId) {
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!rpId || !credentialId || !/^[A-Za-z0-9_-]+$/.test(credentialId)) return;
      const pkc = globalThis?.PublicKeyCredential;
      if (typeof pkc?.signalUnknownCredential !== "function") return;
      try {
        yield pkc.signalUnknownCredential({
          rpId,
          credentialId
        });
      } catch (signalErr) {
        console.warn("PublicKeyCredential.signalUnknownCredential failed:", signalErr);
      }
    })();
  }
  _resolveErrorMessage(err, fallback) {
    const rawCode = String(err?.error?.code || err?.code || "").trim();
    const rawMessage = String(err?.error?.message || err?.message || "").trim();
    const extractedCode = rawMessage.includes(":") ? rawMessage.split(":").slice(1).join(":") : rawMessage;
    if (rawCode && ERROR_MESSAGES[rawCode]) return ERROR_MESSAGES[rawCode];
    if (extractedCode && ERROR_MESSAGES[extractedCode]) return ERROR_MESSAGES[extractedCode];
    if (rawMessage && !/^\d{3}:[a-z0-9_]+$/i.test(rawMessage)) return rawMessage;
    return fallback;
  }
  _fileToDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ""));
      reader.onerror = () => reject(new Error("file_read_error"));
      reader.readAsDataURL(file);
    });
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
  _resolveAllowedPopupOrigin(rawUrl) {
    if (!rawUrl) return "";
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol === "https:" || parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") {
        return parsed.origin;
      }
    } catch {
      // Ignore malformed URLs
    }
    return "";
  }
  _handleCompleted(proofToken, verifiedMethod, serverReturnUrl, sandbox) {
    this.completedProof = proofToken;
    this.completedSandbox = Boolean(sandbox ?? this.challenge?.sandbox);
    this.completedMethodLabel = verifiedMethod && METHOD_LABELS[verifiedMethod] ? METHOD_LABELS[verifiedMethod] : verifiedMethod || "";
    this._abortPasskeyCeremony();
    this._cdr.markForCheck();
    const redirectTarget = serverReturnUrl || this.returnUrl;
    if (typeof window !== "undefined" && window.opener && window.opener !== window) {
      const referrerOrigin = typeof document !== "undefined" ? this._resolveAllowedPopupOrigin(document.referrer) : "";
      const targetOrigin = this._resolveAllowedPopupOrigin(redirectTarget) || referrerOrigin || window.location.origin;
      try {
        window.opener.postMessage({
          type: "verifik_step_up_completed",
          challengeId: this.challengeId,
          proofToken,
          verifiedMethod: verifiedMethod || "",
          ...(typeof this.completedSandbox === "boolean" ? {
            sandbox: this.completedSandbox
          } : {})
        }, targetOrigin);
      } catch {
        // Ignore cross-origin postMessage restrictions
      }
    }
    if (redirectTarget && typeof window !== "undefined") {
      try {
        const target = new URL(redirectTarget);
        if (target.protocol === "https:" || target.hostname === "localhost" || target.hostname === "127.0.0.1") {
          target.searchParams.set("step_up_proof", proofToken);
          target.searchParams.set("challenge_id", this.challengeId);
          window.location.href = target.toString();
        }
      } catch {
        // Ignore invalid returnUrl
      }
    }
  }
  static #_ = this.ɵfac = function StepUpChallengeComponent_Factory(t) {
    return new (t || StepUpChallengeComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](app_core_services_step_up_v3_service__WEBPACK_IMPORTED_MODULE_4__.StepUpV3Service), _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_5__.ChangeDetectorRef));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵdefineComponent"]({
    type: StepUpChallengeComponent,
    selectors: [["auth-step-up-challenge"]],
    viewQuery: function StepUpChallengeComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵviewQuery"](_c0, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵloadQuery"]()) && (ctx.tabButtons = _t);
      }
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵStandaloneFeature"]],
    decls: 13,
    vars: 8,
    consts: [[1, "su-page"], ["aria-labelledby", "step-up-heading", 1, "su-card"], [1, "su-header"], ["alt", "Project logo", "class", "su-logo", 3, "src", 4, "ngIf"], ["id", "step-up-heading", 1, "su-title"], ["class", "su-sandbox-badge-wrap", 4, "ngIf"], ["class", "su-subtitle", 4, "ngIf"], ["class", "py-8 text-center text-sm", "style", "color: var(--su-text-muted)", "role", "status", "aria-live", "polite", 4, "ngIf"], ["class", "su-banner su-banner-error", "role", "alert", 4, "ngIf"], ["class", "su-banner su-banner-ok", "role", "status", "aria-live", "polite", 4, "ngIf"], ["class", "su-banner su-banner-ok text-center", "aria-live", "polite", 4, "ngIf"], [4, "ngIf"], ["alt", "Project logo", 1, "su-logo", 3, "src"], [1, "su-sandbox-badge-wrap"], ["role", "status", 1, "su-sandbox-badge"], [1, "su-subtitle"], [1, "su-action-chip"], ["role", "status", "aria-live", "polite", 1, "py-8", "text-center", "text-sm", 2, "color", "var(--su-text-muted)"], ["role", "alert", 1, "su-banner", "su-banner-error"], ["role", "status", "aria-live", "polite", 1, "su-banner", "su-banner-ok"], ["aria-live", "polite", 1, "su-banner", "su-banner-ok", "text-center"], [1, "text-sm", "font-semibold"], [1, "mt-1", "text-xs"], ["class", "su-banner su-banner-warn", "role", "alert", 4, "ngIf"], [1, "su-footer-meta"], [1, "font-mono"], ["role", "alert", 1, "su-banner", "su-banner-warn"], ["role", "tablist", "aria-label", "Step-up verification methods", 1, "su-tablist", 3, "keydown"], ["type", "button", "role", "tab", "class", "su-tab", 3, "id", "click", 4, "ngFor", "ngForOf"], ["role", "tabpanel", "id", "step-up-panel-passkey", "aria-labelledby", "step-up-tab-passkey", "tabindex", "0", "class", "su-tabpanel", 4, "ngIf"], ["role", "tabpanel", "id", "step-up-panel-totp", "aria-labelledby", "step-up-tab-totp", "tabindex", "0", "class", "su-tabpanel", 4, "ngIf"], ["role", "tabpanel", "id", "step-up-panel-face_liveness", "aria-labelledby", "step-up-tab-face_liveness", "tabindex", "0", "class", "su-tabpanel", 4, "ngIf"], ["role", "tabpanel", "id", "step-up-panel-human_id", "aria-labelledby", "step-up-tab-human_id", "tabindex", "0", "class", "su-tabpanel", 4, "ngIf"], ["role", "tabpanel", "id", "step-up-panel-kyc", "aria-labelledby", "step-up-tab-kyc", "tabindex", "0", "class", "su-tabpanel", 4, "ngIf"], ["type", "button", "role", "tab", 1, "su-tab", 3, "id", "click"], ["tabButton", ""], ["class", "su-tab-dot", "aria-hidden", "true", "title", "Available on your account", 4, "ngIf"], ["aria-hidden", "true", "title", "Available on your account", 1, "su-tab-dot"], ["role", "tabpanel", "id", "step-up-panel-passkey", "aria-labelledby", "step-up-tab-passkey", "tabindex", "0", 1, "su-tabpanel"], ["class", "su-banner su-banner-warn", "role", "status", 4, "ngIf"], [1, "su-helper"], ["type", "button", 1, "su-btn-primary", 3, "disabled", "click"], ["type", "button", "class", "su-btn-secondary", 3, "click", 4, "ngIf"], ["role", "status", 1, "su-banner", "su-banner-warn"], ["type", "button", 1, "su-btn-secondary", 3, "click"], ["role", "tabpanel", "id", "step-up-panel-totp", "aria-labelledby", "step-up-tab-totp", "tabindex", "0", 1, "su-tabpanel"], [1, "space-y-3", 3, "ngSubmit"], ["for", "step-up-totp-input", 1, "su-label"], ["id", "step-up-totp-input", "type", "text", "name", "code", "autocomplete", "one-time-code", "autocapitalize", "characters", "spellcheck", "false", "maxlength", "16", "placeholder", "123456 or ABCD1234", 1, "su-input", "su-input-otp", 3, "ngModel", "ngModelChange"], [1, "su-helper", "mt-1.5"], ["type", "submit", 1, "su-btn-primary", 3, "disabled"], ["role", "tabpanel", "id", "step-up-panel-face_liveness", "aria-labelledby", "step-up-tab-face_liveness", "tabindex", "0", 1, "su-tabpanel"], ["hint", "Center your face inside the oval guide", "submitLabel", "Verify Face Liveness", 3, "autoStart", "showSubmitButton", "submitting", "buttonColor", "buttonTextColor", "submitted"], ["role", "tabpanel", "id", "step-up-panel-human_id", "aria-labelledby", "step-up-tab-human_id", "tabindex", "0", 1, "su-tabpanel"], ["role", "group", "aria-label", "HumanID input mode", 1, "su-subtabs"], ["type", "button", 1, "su-subtab", 3, "click"], ["class", "space-y-2", 4, "ngIf"], ["class", "space-y-3", 4, "ngIf"], ["hint", "Look directly at the camera to unlock HumanID", 3, "autoStart", "showSubmitButton", "submitting", "buttonColor", "buttonTextColor", "imageChanged", 4, "ngIf"], ["class", "su-banner su-banner-ok", "role", "status", 4, "ngIf"], ["role", "status", 1, "su-banner", "su-banner-ok"], ["for", "step-up-humanid-text", 1, "su-label"], ["id", "step-up-humanid-text", "name", "pastedHumanId", "rows", "3", "placeholder", "Paste your Base64 HumanID or JSON proof...", 1, "su-textarea", "font-mono", "text-xs", 3, "ngModel", "ngModelChange"], ["class", "mt-1 text-xs font-medium", "style", "color: var(--su-error-text)", 4, "ngIf"], [1, "mt-1", "text-xs", "font-medium", 2, "color", "var(--su-error-text)"], [1, "space-y-2"], [1, "su-dropzone"], [1, "font-semibold"], ["type", "file", "accept", "image/*", 1, "su-sr-only", 3, "disabled", "change"], ["class", "su-helper", "role", "status", "aria-live", "polite", 4, "ngIf"], ["class", "flex items-center gap-3", 4, "ngIf"], ["role", "status", "aria-live", "polite", 1, "su-helper"], [1, "flex", "items-center", "gap-3"], ["alt", "Uploaded HumanID QR preview", 1, "su-qr-preview", 3, "src"], [1, "font-semibold", 2, "color", "var(--su-text)"], [1, "space-y-3"], ["for", "step-up-hid-bv-id", 1, "su-label"], ["id", "step-up-hid-bv-id", "type", "text", "name", "humanIdBiometricValidationId", "placeholder", "24-char ObjectId", 1, "su-input", "font-mono", "text-xs", 3, "ngModel", "ngModelChange"], ["hint", "Look directly at the camera to unlock HumanID", 3, "autoStart", "showSubmitButton", "submitting", "buttonColor", "buttonTextColor", "imageChanged"], ["role", "tabpanel", "id", "step-up-panel-kyc", "aria-labelledby", "step-up-tab-kyc", "tabindex", "0", 1, "su-tabpanel"], ["for", "step-up-kyc-doc-number", 1, "su-label"], ["id", "step-up-kyc-doc-number", "type", "text", "name", "kycDocumentNumber", "autocomplete", "off", "placeholder", "Enter document number if requested", 1, "su-input", 3, "ngModel", "ngModelChange"], [1, "su-details"], [1, "su-details-summary"], [1, "mt-3", "space-y-2.5"], ["for", "step-up-kyc-reg-id", 1, "su-label"], ["id", "step-up-kyc-reg-id", "type", "text", "name", "kycAppRegistrationId", "placeholder", "AppRegistration ID", 1, "su-input", "font-mono", "text-xs", 3, "ngModel", "ngModelChange"], ["for", "step-up-kyc-dv-id", 1, "su-label"], ["id", "step-up-kyc-dv-id", "type", "text", "name", "kycDocumentValidationId", "placeholder", "DocumentValidation ID", 1, "su-input", "font-mono", "text-xs", 3, "ngModel", "ngModelChange"]],
    template: function StepUpChallengeComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](0, "div", 0)(1, "main", 1)(2, "header", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](3, StepUpChallengeComponent_img_3_Template, 1, 1, "img", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementStart"](4, "h1", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtext"](5, "Additional Verification Required");
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](6, StepUpChallengeComponent_div_6_Template, 3, 0, "div", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](7, StepUpChallengeComponent_p_7_Template, 5, 2, "p", 6);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](8, StepUpChallengeComponent_div_8_Template, 2, 0, "div", 7);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](9, StepUpChallengeComponent_div_9_Template, 2, 1, "div", 8);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](10, StepUpChallengeComponent_div_10_Template, 2, 1, "div", 9);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](11, StepUpChallengeComponent_section_11_Template, 7, 1, "section", 10);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵtemplate"](12, StepUpChallengeComponent_ng_container_12_Template, 9, 4, "ng-container", 11);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵelementEnd"]()();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.challenge == null ? null : ctx.challenge.branding == null ? null : ctx.challenge.branding.logo);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx.loading && ctx.isSandboxChallenge);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.challenge);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", ctx.loading);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx.loading && ctx.errorMessage);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx.loading && ctx.statusMessage && !ctx.errorMessage);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx.loading && ctx.completedProof);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_5__["ɵɵproperty"]("ngIf", !ctx.loading && ctx.challenge && !ctx.completedProof);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_8__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_8__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgForm, _step_up_camera_component__WEBPACK_IMPORTED_MODULE_2__.StepUpCameraComponent],
    styles: ["[_nghost-%COMP%] {\n  display: flex;\n  width: 100%;\n  min-height: 100vh;\n  --su-page-bg: #f8fafc;\n  --su-surface: #ffffff;\n  --su-surface-subtle: #f1f5f9;\n  --su-text: #0f172a;\n  --su-text-muted: #475569;\n  --su-border: #64748b;\n  --su-border-subtle: #cbd5e1;\n  --su-accent: #1d4ed8;\n  --su-accent-soft: #eff6ff;\n  --su-focus: #1d4ed8;\n  --su-error-bg: #fef2f2;\n  --su-error-border: #b91c1c;\n  --su-error-text: #991b1b;\n  --su-warn-bg: #fffbeb;\n  --su-warn-border: #b45309;\n  --su-warn-text: #78350f;\n  --su-ok-bg: #ecfdf5;\n  --su-ok-border: #047857;\n  --su-ok-text: #065f46;\n}\n\n@media (prefers-color-scheme: dark) {\n  [_nghost-%COMP%] {\n    --su-page-bg: #0b1120;\n    --su-surface: #111827;\n    --su-surface-subtle: #1e293b;\n    --su-text: #f8fafc;\n    --su-text-muted: #cbd5e1;\n    --su-border: #64748b;\n    --su-border-subtle: #334155;\n    --su-accent: #93c5fd;\n    --su-accent-soft: #1e293b;\n    --su-focus: #60a5fa;\n    --su-error-bg: #3b1219;\n    --su-error-border: #f87171;\n    --su-error-text: #fecaca;\n    --su-warn-bg: #36220a;\n    --su-warn-border: #fbbf24;\n    --su-warn-text: #fde68a;\n    --su-ok-bg: #072d22;\n    --su-ok-border: #34d399;\n    --su-ok-text: #a7f3d0;\n  }\n}\nbody.light[_nghost-%COMP%], body.light   [_nghost-%COMP%], html.light[_nghost-%COMP%], html.light   [_nghost-%COMP%] {\n  --su-page-bg: #f8fafc;\n  --su-surface: #ffffff;\n  --su-surface-subtle: #f1f5f9;\n  --su-text: #0f172a;\n  --su-text-muted: #475569;\n  --su-border: #64748b;\n  --su-border-subtle: #cbd5e1;\n  --su-accent: #1d4ed8;\n  --su-accent-soft: #eff6ff;\n  --su-focus: #1d4ed8;\n  --su-error-bg: #fef2f2;\n  --su-error-border: #b91c1c;\n  --su-error-text: #991b1b;\n  --su-warn-bg: #fffbeb;\n  --su-warn-border: #b45309;\n  --su-warn-text: #78350f;\n  --su-ok-bg: #ecfdf5;\n  --su-ok-border: #047857;\n  --su-ok-text: #065f46;\n}\n\n.dark[_nghost-%COMP%], .dark   [_nghost-%COMP%] {\n  --su-page-bg: #0b1120;\n  --su-surface: #111827;\n  --su-surface-subtle: #1e293b;\n  --su-text: #f8fafc;\n  --su-text-muted: #cbd5e1;\n  --su-border: #64748b;\n  --su-border-subtle: #334155;\n  --su-accent: #93c5fd;\n  --su-accent-soft: #1e293b;\n  --su-focus: #60a5fa;\n  --su-error-bg: #3b1219;\n  --su-error-border: #f87171;\n  --su-error-text: #fecaca;\n  --su-warn-bg: #36220a;\n  --su-warn-border: #fbbf24;\n  --su-warn-text: #fde68a;\n  --su-ok-bg: #072d22;\n  --su-ok-border: #34d399;\n  --su-ok-text: #a7f3d0;\n}\n\n.su-page[_ngcontent-%COMP%] {\n  width: 100%;\n  flex: 1 1 auto;\n  min-height: 100vh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 2rem 1rem;\n  background: var(--su-page-bg);\n  color: var(--su-text);\n}\n\n.su-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 32rem;\n  border-radius: 1.25rem;\n  border: 1.5px solid var(--su-border);\n  background: var(--su-surface);\n  padding: 1.5rem;\n  box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.12);\n}\n\n.su-header[_ngcontent-%COMP%] {\n  margin-bottom: 1.25rem;\n  text-align: center;\n}\n\n.su-logo[_ngcontent-%COMP%] {\n  margin: 0 auto 0.75rem;\n  height: 2.5rem;\n  object-fit: contain;\n}\n\n.su-title[_ngcontent-%COMP%] {\n  font-size: 1.125rem;\n  font-weight: 700;\n  color: var(--su-text);\n  line-height: 1.35;\n}\n\n.su-subtitle[_ngcontent-%COMP%] {\n  margin-top: 0.375rem;\n  font-size: 0.8125rem;\n  color: var(--su-text-muted);\n}\n\n.su-sandbox-badge-wrap[_ngcontent-%COMP%] {\n  margin-top: 0.5rem;\n  display: flex;\n  justify-content: center;\n}\n\n.su-sandbox-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 0.1875rem 0.625rem;\n  border-radius: 9999px;\n  background: var(--su-warn-bg);\n  border: 1px solid var(--su-warn-border);\n  color: var(--su-warn-text);\n  font-size: 0.75rem;\n  font-weight: 700;\n  letter-spacing: 0.02em;\n  text-transform: uppercase;\n}\n\n.su-action-chip[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.125rem 0.4375rem;\n  border-radius: 0.375rem;\n  background: var(--su-surface-subtle);\n  border: 1px solid var(--su-border);\n  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n  font-size: 0.75rem;\n  font-weight: 600;\n  color: var(--su-text);\n}\n\n.su-banner[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n  border-radius: 0.875rem;\n  padding: 0.75rem 0.875rem;\n  font-size: 0.8125rem;\n  line-height: 1.45;\n  border: 1.5px solid transparent;\n}\n\n.su-banner-error[_ngcontent-%COMP%] {\n  background: var(--su-error-bg);\n  border-color: var(--su-error-border);\n  color: var(--su-error-text);\n}\n\n.su-banner-warn[_ngcontent-%COMP%] {\n  background: var(--su-warn-bg);\n  border-color: var(--su-warn-border);\n  color: var(--su-warn-text);\n}\n\n.su-banner-ok[_ngcontent-%COMP%] {\n  background: var(--su-ok-bg);\n  border-color: var(--su-ok-border);\n  color: var(--su-ok-text);\n}\n\n\n.su-tablist[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: row;\n  flex-wrap: nowrap;\n  align-items: stretch;\n  gap: 0.25rem;\n  overflow-x: auto;\n  overflow-y: hidden;\n  scrollbar-width: thin;\n  border-block-end: 1.5px solid var(--su-border-subtle);\n  margin-bottom: 1.125rem;\n  padding-block-end: 0;\n}\n\n.su-tab[_ngcontent-%COMP%] {\n  flex: 0 0 auto;\n  display: inline-flex;\n  align-items: center;\n  gap: 0.375rem;\n  white-space: nowrap;\n  padding: 0.625rem 0.75rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: var(--su-text-muted);\n  background: transparent;\n  border: 0;\n  border-block-end: 3px solid transparent;\n  border-start-start-radius: 0.5rem;\n  border-start-end-radius: 0.5rem;\n  cursor: pointer;\n  transition: color 0.15s ease, background-color 0.15s ease, border-color 0.15s ease;\n}\n\n.su-tab[_ngcontent-%COMP%]:hover {\n  color: var(--su-text);\n  background: var(--su-surface-subtle);\n}\n\n.su-tab[aria-selected=true][_ngcontent-%COMP%] {\n  color: var(--su-accent);\n  background: var(--su-accent-soft);\n  border-block-end: 3px solid currentColor;\n}\n\n.su-tab[_ngcontent-%COMP%]:focus-visible, .su-btn-primary[_ngcontent-%COMP%]:focus-visible, .su-btn-secondary[_ngcontent-%COMP%]:focus-visible, .su-input[_ngcontent-%COMP%]:focus-visible, .su-textarea[_ngcontent-%COMP%]:focus-visible, .su-subtab[_ngcontent-%COMP%]:focus-visible, .su-details-summary[_ngcontent-%COMP%]:focus-visible {\n  outline: 2.5px solid var(--su-focus);\n  outline-offset: 2px;\n}\n\n@media (forced-colors: active) {\n  .su-tab[_ngcontent-%COMP%] {\n    forced-color-adjust: auto;\n  }\n  .su-tab[aria-selected=true][_ngcontent-%COMP%] {\n    border-block-end: 3px solid Highlight;\n    color: Highlight;\n    font-weight: 700;\n  }\n}\n.su-tab-dot[_ngcontent-%COMP%] {\n  width: 0.4375rem;\n  height: 0.4375rem;\n  border-radius: 9999px;\n  background: var(--su-ok-border);\n  flex-shrink: 0;\n}\n\n.su-tabpanel[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 0.875rem;\n}\n\n.su-tabpanel[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n\n.su-label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: var(--su-text);\n  margin-bottom: 0.375rem;\n}\n\n.su-helper[_ngcontent-%COMP%] {\n  font-size: 0.75rem;\n  color: var(--su-text-muted);\n  line-height: 1.45;\n}\n\n.su-input[_ngcontent-%COMP%], .su-textarea[_ngcontent-%COMP%] {\n  width: 100%;\n  border-radius: 0.75rem;\n  border: 1.5px solid var(--su-border);\n  background: var(--su-surface);\n  color: var(--su-text);\n  padding: 0.625rem 0.75rem;\n  font-size: 0.875rem;\n}\n\n.su-input[_ngcontent-%COMP%]::placeholder, .su-textarea[_ngcontent-%COMP%]::placeholder {\n  color: var(--su-text-muted);\n  opacity: 0.8;\n}\n\n.su-input-otp[_ngcontent-%COMP%] {\n  text-align: center;\n  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;\n  font-size: 1.0625rem;\n  letter-spacing: 0.18em;\n}\n\n.su-btn-primary[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 2.75rem;\n  border-radius: 0.75rem;\n  border: 1px solid transparent;\n  padding: 0.625rem 1rem;\n  font-size: 0.875rem;\n  font-weight: 600;\n  cursor: pointer;\n  transition: opacity 0.15s ease;\n}\n\n.su-btn-primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n\n.su-btn-secondary[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 2.5rem;\n  border-radius: 0.75rem;\n  border: 1.5px solid var(--su-border);\n  background: var(--su-surface-subtle);\n  color: var(--su-text);\n  padding: 0.5rem 0.875rem;\n  font-size: 0.8125rem;\n  font-weight: 600;\n  cursor: pointer;\n}\n\n.su-btn-secondary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.55;\n  cursor: not-allowed;\n}\n\n.su-subtabs[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 0.5rem;\n}\n\n.su-subtab[_ngcontent-%COMP%] {\n  border-radius: 0.625rem;\n  border: 1.5px solid var(--su-border);\n  background: var(--su-surface);\n  color: var(--su-text-muted);\n  padding: 0.5rem 0.625rem;\n  font-size: 0.75rem;\n  font-weight: 600;\n  cursor: pointer;\n  text-align: center;\n}\n\n.su-subtab-active[_ngcontent-%COMP%] {\n  background: var(--su-accent-soft);\n  color: var(--su-accent);\n  border-color: var(--su-accent);\n}\n\n.su-dropzone[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 0.375rem;\n  border: 1.5px dashed var(--su-border);\n  border-radius: 0.875rem;\n  background: var(--su-surface-subtle);\n  padding: 1rem;\n  text-align: center;\n  cursor: pointer;\n  font-size: 0.8125rem;\n  color: var(--su-text);\n}\n\n.su-qr-preview[_ngcontent-%COMP%] {\n  max-height: 7.5rem;\n  border-radius: 0.5rem;\n  border: 1px solid var(--su-border);\n  object-fit: contain;\n  background: #ffffff;\n  padding: 0.25rem;\n}\n\n.su-details[_ngcontent-%COMP%] {\n  border-radius: 0.75rem;\n  border: 1.5px solid var(--su-border);\n  background: var(--su-surface-subtle);\n  padding: 0.625rem 0.75rem;\n}\n\n.su-details-summary[_ngcontent-%COMP%] {\n  font-size: 0.8125rem;\n  font-weight: 600;\n  color: var(--su-text);\n  cursor: pointer;\n}\n\n.su-sr-only[_ngcontent-%COMP%] {\n  position: absolute;\n  width: 1px;\n  height: 1px;\n  padding: 0;\n  margin: -1px;\n  overflow: hidden;\n  clip: rect(0, 0, 0, 0);\n  white-space: nowrap;\n  border: 0;\n}\n\n.su-footer-meta[_ngcontent-%COMP%] {\n  margin-top: 1.25rem;\n  padding-top: 0.875rem;\n  border-top: 1px solid var(--su-border-subtle);\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 0.5rem;\n  font-size: 0.75rem;\n  color: var(--su-text-muted);\n}"],
    changeDetection: 0
  });
}


/***/ }),

/***/ 80198:
/*!***************************************************************!*\
  !*** ./src/app/modules/auth/step-up/step-up-human-id.util.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   detectHumanIdOs: () => (/* binding */ detectHumanIdOs),
/* harmony export */   extractHumanIdToken: () => (/* binding */ extractHumanIdToken),
/* harmony export */   validateHumanIdFormat: () => (/* binding */ validateHumanIdFormat)
/* harmony export */ });
/**
 * Pure validation & extraction helpers for HumanID proof payloads,
 * matching biometrics-javascript-sdk HumanIdLoginComponent conventions.
 */
function validateHumanIdFormat(raw) {
  const trimmed = (raw || "").trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
    try {
      const parsed = JSON.parse(trimmed);
      const hasData = parsed.data && (typeof parsed.data === "string" ? parsed.data.trim().length > 0 : typeof parsed.data === "object" ? Object.keys(parsed.data).length > 0 : false);
      return Boolean(parsed.humanId || parsed.zelfProof || parsed.proof || hasData);
    } catch {
      return false;
    }
  }
  if (/^[A-Za-z0-9+/=_-]+$/.test(trimmed) && trimmed.length >= 32) {
    return true;
  }
  if (trimmed.startsWith("data:image/")) {
    return true;
  }
  return false;
}
function extractHumanIdToken(raw) {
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
            } catch {
              // Fall through to raw innerTrimmed
            }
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
function detectHumanIdOs() {
  if (typeof navigator === "undefined") return "DESKTOP";
  const ua = navigator.userAgent || "";
  if (/iPad|iPhone|iPod/i.test(ua)) return "IOS";
  if (/Android/i.test(ua)) return "ANDROID";
  return "DESKTOP";
}

/***/ }),

/***/ 9820:
/*!********************************************************!*\
  !*** ./src/app/modules/auth/step-up/step-up.routes.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _step_up_challenge_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./step-up-challenge.component */ 42379);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  path: ":challengeId",
  component: _step_up_challenge_component__WEBPACK_IMPORTED_MODULE_0__.StepUpChallengeComponent
}]);

/***/ })

}]);