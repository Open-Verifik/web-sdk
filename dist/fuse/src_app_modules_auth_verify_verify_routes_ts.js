"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["src_app_modules_auth_verify_verify_routes_ts"],{

/***/ 68027:
/*!****************************************************************!*\
  !*** ./src/app/modules/auth/verify/verify-camera.component.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VerifyCameraComponent: () => (/* binding */ VerifyCameraComponent)
/* harmony export */ });
/* harmony import */ var _workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 10467);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _vladmandic_face_api__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @vladmandic/face-api */ 23472);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var _verify_scan__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./verify-scan */ 58636);
/* harmony import */ var app_modules_auth_smart_enroll_colombian_barcode_readiness_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! app/modules/auth/smart-enroll/colombian-barcode-readiness.service */ 74633);
/* harmony import */ var app_modules_demo_demo_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! app/modules/demo/demo.service */ 61566);









const _c0 = ["video"];
const _c1 = ["still"];
const _c2 = ["faceCard"];
const _c3 = ["*"];
class VerifyCameraComponent {
  constructor(_barcode, _demo) {
    this._barcode = _barcode;
    this._demo = _demo;
    /** `passport`, `license` or `government_id`: picks the frame shape and the shape the card must have. */
    this.category = "";
    this.checkBarcode = false;
    this.mode = "auto";
    this.promptTemplate = null;
    this.side = "front";
    this.captured = new _angular_core__WEBPACK_IMPORTED_MODULE_4__.EventEmitter();
    this.permissionDenied = new _angular_core__WEBPACK_IMPORTED_MODULE_4__.EventEmitter();
    /** What the auto scan sees right now. The shell shows `hintKey` and colours the frame from `state`. */
    this.state = "starting";
    this.hintKey = _verify_scan__WEBPACK_IMPORTED_MODULE_1__.HINT_KEYS.starting;
    /** True while the frame is good and we are counting frames before the shot. */
    this.framed = false;
    /** The card outline we found, in % of the camera well, so the screen can snap a frame onto it. */
    this.outline = null;
    this.outlineOk = false;
    this._alive = true;
    this._capturing = false;
    this._cardRect = null;
    this._detecting = false;
    this._hits = 0;
    this._lastFaces = null;
    this._misses = 0;
    this._crop = null;
    this._probe = null;
    this._stream = null;
    this._avgMs = 120;
    this._grid = null;
    this._tick = 0;
    this._timer = null;
    this._weakHits = 0;
    this._destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_5__.Subject();
    this._onKey = event => {
      if (event.code !== "Space" || this.mode !== "manual") return;
      event.preventDefault();
      this.shutter();
    };
  }
  ngOnInit() {
    this._start();
    window.addEventListener("keydown", this._onKey);
  }
  ngOnDestroy() {
    this._alive = false;
    window.removeEventListener("keydown", this._onKey);
    this._stop();
    this._destroy$.next();
    this._destroy$.complete();
  }
  shutter() {
    void this._capture("CAMERA");
  }
  _start() {
    var _this = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this._demo.loadModels();
      } catch {
        // Manual shutter still works when the face model is unavailable.
      }
      try {
        _this._stream = yield navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: "environment",
            width: {
              ideal: 1280
            },
            height: {
              ideal: 720
            }
          }
        });
      } catch {
        _this.permissionDenied.emit();
        return;
      }
      const video = _this.videoRef?.nativeElement;
      if (!video || !_this._alive) {
        _this._stop();
        return;
      }
      video.srcObject = _this._stream;
      yield video.play().catch(() => undefined);
      _this._loop();
    })();
  }
  get aspect() {
    return (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.aspectFor)(this.category);
  }
  /**
   * One scan at a time, paced by how long the last one took: a slow phone is asked for fewer scans instead of
   * piling them up, and nothing runs while the tab is hidden.
   */
  _loop() {
    var _this2 = this;
    if (!this._alive) return;
    const delay = Math.min(900, Math.max(300, this._avgMs * 2));
    this._timer = setTimeout( /*#__PURE__*/(0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const started = performance.now();
      if (!document.hidden) yield _this2._watch();
      _this2._avgMs = _this2._avgMs * 0.7 + (performance.now() - started) * 0.3;
      _this2._loop();
    }), delay);
  }
  _watch() {
    var _this3 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3._alive || _this3._capturing) return;
      if (_this3.mode !== "auto") {
        _this3._show({
          state: "manual",
          hintKey: _verify_scan__WEBPACK_IMPORTED_MODULE_1__.HINT_KEYS.manual,
          ready: false
        });
        _this3.outline = null;
        _this3._hits = 0;
        _this3._weakHits = 0;
        return;
      }
      // The interval keeps ticking while a detection runs; never stack them.
      if (_this3._detecting) return;
      _this3._detecting = true;
      _this3._tick += 1;
      try {
        const result = yield _this3._judge();
        if (!_this3._alive || _this3._capturing) return;
        // A round that skipped the face model says nothing new: keep the hint on screen instead of flipping it
        // between "looking" and the last real advice, and leave the weak-streak untouched.
        if (result.skipped) {
          _this3._hits = 0;
          const keepHint = !["starting", "steady", "manual", "searching"].includes(_this3.state);
          if (!keepHint || result.state === "noFace") _this3._show(result);
          return;
        }
        _this3._show(result);
        _this3._hits = result.ready ? _this3._hits + 1 : 0;
        // The card outline was not found but the face and image are fine: wait longer before trusting it. These rounds
        // come every few scans, so four in a row is about five seconds.
        _this3._weakHits = result.weak ? _this3._weakHits + 1 : 0;
        if (_this3._hits >= 3 || _this3._weakHits >= 4) void _this3._capture("CAMERA");
      } finally {
        _this3._detecting = false;
      }
    })();
  }
  _show(result) {
    this.state = result.state;
    this.hintKey = result.hintKey;
    this.framed = result.ready;
  }
  _judge() {
    var _this4 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const canvas = _this4._drawStill();
      if (!canvas) return {
        state: "starting",
        hintKey: _verify_scan__WEBPACK_IMPORTED_MODULE_1__.HINT_KEYS.starting,
        ready: false
      };
      const aspect = _this4.aspect;
      const guide = (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.guideRect)(canvas.width, canvas.height, aspect);
      const region = _this4._regionStats(canvas, guide);
      const shape = _this4._findShape(canvas, guide, aspect);
      if (_this4.side === "front") {
        // The face model is the expensive part. Run it when a card shape is in view, and only now and then otherwise.
        const worthChecking = shape.found && shape.coverage >= 0.5 || _this4._tick % 3 === 0;
        const faces = worthChecking ? yield _this4._detectFaces(canvas, guide) : undefined;
        if (faces && faces.length) _this4._lastFaces = faces;
        _this4._misses = faces === null || faces && faces.length ? 0 : _this4._misses + 1;
        return {
          ...(0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.judgeFront)({
            aspect,
            cardRect: _this4._cardRect,
            faces,
            guide,
            missesInARow: _this4._misses,
            region,
            shape
          }),
          skipped: faces === undefined
        };
      }
      if (_this4.checkBarcode && _this4._barcode.shouldCheck({
        enabled: _this4.checkBarcode,
        promptTemplate: _this4.promptTemplate,
        side: "back"
      })) {
        yield _this4._barcode.sampleCanvas(canvas);
        if (_this4._barcode.ready) return {
          state: "steady",
          hintKey: _verify_scan__WEBPACK_IMPORTED_MODULE_1__.HINT_KEYS.steady,
          ready: true
        };
      }
      return (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.judgeBack)(region, shape, aspect);
    })();
  }
  /**
   * Looks for the four card edges on a tiny grayscale copy of the area around the guide (256px wide), then
   * publishes the outline so the screen can snap a frame onto the card.
   */
  _findShape(canvas, guide, aspect) {
    const pad = 0.3;
    const x = Math.max(0, guide.x - guide.width * pad);
    const y = Math.max(0, guide.y - guide.height * pad);
    const width = Math.min(canvas.width - x, guide.width * (1 + pad * 2));
    const height = Math.min(canvas.height - y, guide.height * (1 + pad * 2));
    const gridWidth = 256;
    const scale = gridWidth / width;
    const gridHeight = Math.max(16, Math.round(height * scale));
    const grid = this._grid || (this._grid = document.createElement("canvas"));
    grid.width = gridWidth;
    grid.height = gridHeight;
    const context = grid.getContext("2d", {
      willReadFrequently: true
    });
    if (!context) return {
      found: false,
      aspect: 0,
      coverage: 0,
      offsetX: 0,
      offsetY: 0,
      rect: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
      }
    };
    context.drawImage(canvas, x, y, width, height, 0, 0, gridWidth, gridHeight);
    const {
      data
    } = context.getImageData(0, 0, gridWidth, gridHeight);
    const luminance = new Float32Array(gridWidth * gridHeight);
    for (let index = 0; index < luminance.length; index += 1) {
      const offset = index * 4;
      luminance[index] = data[offset] * 0.3 + data[offset + 1] * 0.59 + data[offset + 2] * 0.11;
    }
    const guideInGrid = {
      x: (guide.x - x) * scale,
      y: (guide.y - y) * scale,
      width: guide.width * scale,
      height: guide.height * scale
    };
    const shape = (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.findDocumentEdges)(luminance, gridWidth, gridHeight, guideInGrid, aspect);
    if (!shape.found) {
      this.outline = null;
      this.outlineOk = false;
      this._cardRect = null;
      return shape;
    }
    // grid pixels -> video pixels -> percentages of the visible well
    const visible = (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.visibleRect)(canvas.width, canvas.height);
    const toVideoX = value => x + value / scale;
    const toVideoY = value => y + value / scale;
    const videoRect = {
      x: toVideoX(shape.rect.x),
      y: toVideoY(shape.rect.y),
      width: shape.rect.width / scale,
      height: shape.rect.height / scale
    };
    this.outline = {
      left: (videoRect.x - visible.x) / visible.width * 100,
      top: (videoRect.y - visible.y) / visible.height * 100,
      width: videoRect.width / visible.width * 100,
      height: videoRect.height / visible.height * 100
    };
    this.outlineOk = (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.judgeShape)(shape, aspect).ok;
    this._cardRect = this.outlineOk ? videoRect : null;
    return shape;
  }
  /**
   * Face boxes in video pixels, or `null` when the face model could not run.
   *
   * The detector shrinks whatever it gets to ~416px. The photo on an ID is small, so on a full 1280px frame it shrank to
   * a few pixels and was never found. Looking only at the area around the guide keeps it large enough to detect.
   */
  _detectFaces(canvas, guide) {
    var _this5 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const margin = 0.08;
      const x = Math.max(0, guide.x - guide.width * margin);
      const y = Math.max(0, guide.y - guide.height * margin);
      const width = Math.min(canvas.width - x, guide.width * (1 + margin * 2));
      const height = Math.min(canvas.height - y, guide.height * (1 + margin * 2));
      const scale = 512 / width;
      const crop = _this5._crop || (_this5._crop = document.createElement("canvas"));
      crop.width = 512;
      crop.height = Math.max(1, Math.round(height * scale));
      crop.getContext("2d")?.drawImage(canvas, x, y, width, height, 0, 0, crop.width, crop.height);
      try {
        const detections = yield _vladmandic_face_api__WEBPACK_IMPORTED_MODULE_6__.detectAllFaces(crop, _this5._demo.faceEngine);
        // Plain detections carry `box`; only landmark results add `alignedRect`. Reading `alignedRect` alone made every
        // frame look empty, so auto capture never fired. Filter out low-confidence partial detections.
        return detections.filter(detection => (detection.score ?? detection.detection?.score ?? 1) >= 0.45).map(detection => {
          const box = detection.alignedRect?.box || detection.box;
          return {
            x: x + box.x / scale,
            y: y + box.y / scale,
            width: box.width / scale,
            height: box.height / scale
          };
        });
      } catch {
        return null;
      }
    })();
  }
  _capture(inputMethod) {
    var _this6 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this6._alive || _this6._capturing) return;
      const canvas = _this6._drawStill();
      if (!canvas) return;
      _this6._capturing = true;
      _this6._alive = false;
      _this6._stop();
      // Crop tightly to the detected card (or the guide frame) with a small border margin so Review and OCR only see the ID.
      const cardCanvas = _this6._cropDocument(canvas);
      const raw = cardCanvas.toDataURL("image/jpeg", 0.92);
      let base64 = raw.replace(/^data:.*;base64,/, "");
      let face;
      let barcodeReadAttempts;
      if (_this6.side === "front") face = yield _this6._cropFace(raw, canvas);
      if (_this6.side === "back" && _this6.checkBarcode && _this6._barcode.shouldCheck({
        enabled: _this6.checkBarcode,
        promptTemplate: _this6.promptTemplate,
        side: "back"
      })) {
        const decision = yield _this6._barcode.evaluateShutter(raw);
        barcodeReadAttempts = decision.attempts;
        if (decision.accept && decision.image) {
          base64 = decision.image;
        }
      }
      _this6.captured.emit({
        barcodeReadAttempts,
        base64Image: base64,
        face,
        front: _this6.side === "front",
        inputMethod,
        rawImage: raw,
        source: "document"
      });
    })();
  }
  /** Crops the video frame to the detected card rectangle (or the guide frame) plus a 6% border margin. */
  _cropDocument(canvas) {
    const target = this._cardRect || (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.guideRect)(canvas.width, canvas.height, this.aspect);
    const padX = target.width * 0.06;
    const padY = target.height * 0.06;
    const x = Math.max(0, Math.round(target.x - padX));
    const y = Math.max(0, Math.round(target.y - padY));
    const width = Math.min(canvas.width - x, Math.max(1, Math.round(target.width + padX * 2)));
    const height = Math.min(canvas.height - y, Math.max(1, Math.round(target.height + padY * 2)));
    const out = document.createElement("canvas");
    out.width = width;
    out.height = height;
    out.getContext("2d")?.drawImage(canvas, x, y, width, height, 0, 0, width, height);
    return out;
  }
  _cropFace(raw, fullCanvas) {
    var _this7 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const image = new Image();
      image.src = raw;
      yield image.decode().catch(() => undefined);
      const cutCanvas = _this7.faceCardRef?.nativeElement || document.createElement("canvas");
      try {
        let detections = [];
        try {
          detections = yield _vladmandic_face_api__WEBPACK_IMPORTED_MODULE_6__.detectAllFaces(image, _this7._demo.faceEngine).withFaceLandmarks(!_this7._demo.useSsdMobilenetv1);
        } catch {
          detections = [];
        }
        if (!detections?.length) {
          detections = yield _vladmandic_face_api__WEBPACK_IMPORTED_MODULE_6__.detectAllFaces(image, _this7._demo.faceEngine);
        }
        const found = detections?.length ? _this7._demo.findBiggestFace(detections) : null;
        const box = found?.alignedRect?.box || found?.detection?.box || found?.box;
        if (box) {
          const cropped = _this7._demo.cutFaceIdCard(image, box, cutCanvas);
          const clean = String(cropped || "").replace(/^data:.*;base64,/, "");
          if (clean) return clean;
        }
      } catch {
        // Fall back to the last face rect detected during live framing
      }
      if (_this7._lastFaces?.length && fullCanvas) {
        const best = _this7._lastFaces.reduce((acc, r) => r.width * r.height > acc.width * acc.height ? r : acc, _this7._lastFaces[0]);
        const ctx = cutCanvas.getContext("2d");
        if (ctx) {
          const width = Math.min(fullCanvas.width, Math.max(1, Math.ceil(best.width * 2)));
          const height = Math.min(fullCanvas.height, Math.max(1, Math.ceil(best.height * 2)));
          const sx = Math.max(0, Math.min(fullCanvas.width - width, Math.floor(best.x - best.width / 2)));
          const sy = Math.max(0, Math.min(fullCanvas.height - height, Math.floor(best.y - best.height / 2)));
          cutCanvas.width = width;
          cutCanvas.height = height;
          ctx.drawImage(fullCanvas, sx, sy, width, height, 0, 0, width, height);
          const cropped = cutCanvas.toDataURL("image/jpeg", 0.9);
          return String(cropped || "").replace(/^data:.*;base64,/, "") || undefined;
        }
      }
      return undefined;
    })();
  }
  _drawStill() {
    const video = this.videoRef?.nativeElement;
    const canvas = this.stillRef?.nativeElement;
    if (!video || !canvas || !video.videoWidth) return null;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext("2d")?.drawImage(video, 0, 0, canvas.width, canvas.height);
    return canvas;
  }
  /** Contrast and sharpness of the pixels inside the guide, measured on a small copy to stay cheap. */
  _regionStats(canvas, guide) {
    const width = 160;
    const height = Math.max(1, Math.round(width * guide.height / guide.width));
    const probe = this._probe || (this._probe = document.createElement("canvas"));
    probe.width = width;
    probe.height = height;
    const context = probe.getContext("2d", {
      willReadFrequently: true
    });
    if (!context) return {
      contrast: 0,
      sharpness: 0
    };
    context.drawImage(canvas, guide.x, guide.y, guide.width, guide.height, 0, 0, width, height);
    const {
      data
    } = context.getImageData(0, 0, width, height);
    const luminance = new Float32Array(width * height);
    for (let index = 0; index < luminance.length; index += 1) {
      const offset = index * 4;
      luminance[index] = data[offset] * 0.3 + data[offset + 1] * 0.59 + data[offset + 2] * 0.11;
    }
    return {
      contrast: (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.luminanceVariance)(luminance),
      sharpness: (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.laplacianVariance)(luminance, width, height)
    };
  }
  _stop() {
    if (this._timer) clearTimeout(this._timer);
    this._timer = null;
    this._stream?.getTracks().forEach(track => track.stop());
    this._stream = null;
  }
  static #_ = this.ɵfac = function VerifyCameraComponent_Factory(t) {
    return new (t || VerifyCameraComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](app_modules_auth_smart_enroll_colombian_barcode_readiness_service__WEBPACK_IMPORTED_MODULE_2__.ColombianBarcodeReadinessService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](app_modules_demo_demo_service__WEBPACK_IMPORTED_MODULE_3__.DemoService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
    type: VerifyCameraComponent,
    selectors: [["verify-camera"]],
    viewQuery: function VerifyCameraComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c1, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c2, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.videoRef = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.stillRef = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.faceCardRef = _t.first);
      }
    },
    inputs: {
      category: "category",
      checkBarcode: "checkBarcode",
      mode: "mode",
      promptTemplate: "promptTemplate",
      side: "side"
    },
    outputs: {
      captured: "captured",
      permissionDenied: "permissionDenied"
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵStandaloneFeature"]],
    ngContentSelectors: _c3,
    decls: 8,
    vars: 0,
    consts: [[1, "well"], ["autoplay", "", "muted", "", "playsinline", ""], ["video", ""], ["hidden", ""], ["still", ""], ["faceCard", ""]],
    template: function VerifyCameraComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵprojectionDef"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](1, "video", 1, 2)(3, "canvas", 3, 4)(5, "canvas", 3, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵprojection"](7);
        _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.well[_ngcontent-%COMP%] {\n  position: relative;\n  overflow: hidden;\n  border-radius: 16px;\n  background: #111;\n  aspect-ratio: 3/4;\n}\n\nvideo[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n}\n\n.pill[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  top: 18px;\n  transform: translateX(-50%);\n  max-width: calc(100% - 32px);\n}\n\n.pill[_ngcontent-%COMP%]:empty {\n  display: none;\n}"]
  });
}


/***/ }),

/***/ 5509:
/*!******************************************************************!*\
  !*** ./src/app/modules/auth/verify/verify-human-id.component.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VerifyHumanIdComponent: () => (/* binding */ VerifyHumanIdComponent)
/* harmony export */ });
/* harmony import */ var _workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 10467);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngneat/transloco */ 20464);







const _c0 = ["titleEl"];
function VerifyHumanIdComponent_ng_container_0_img_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](0, "img", 24);
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("src", ctx_r3.result.value, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeUrl"])("alt", t_r1("verify.humanIdQrAlt"));
  }
}
function VerifyHumanIdComponent_ng_container_0_ng_template_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "code", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r5.result.value);
  }
}
function VerifyHumanIdComponent_ng_container_0_ul_18_li_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const key_r12 = ctx.$implicit;
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](t_r1("verify.humanIdField_" + key_r12));
  }
}
function VerifyHumanIdComponent_ng_container_0_ul_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "ul", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](1, VerifyHumanIdComponent_ng_container_0_ul_18_li_1_Template, 2, 1, "li", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵattribute"]("aria-label", t_r1("verify.humanIdPublicData"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngForOf", ctx_r6.publicDataKeys);
  }
}
function VerifyHumanIdComponent_ng_container_0__svg_svg_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "svg", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "rect", 29)(2, "path", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
function VerifyHumanIdComponent_ng_container_0__svg_svg_30_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "svg", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](1, "path", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
}
const _c1 = function (a0) {
  return {
    project: a0
  };
};
function VerifyHumanIdComponent_ng_container_0_button_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](0, "button", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function VerifyHumanIdComponent_ng_container_0_button_37_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r16);
      const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r15.continued.emit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]().$implicit;
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate1"](" ", t_r1("verify.submittedContinueBtn", _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵpureFunction1"](1, _c1, ctx_r9.projectName)), " ");
  }
}
function VerifyHumanIdComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](1, "section", 1)(2, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](3, "svg", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](4, "path", 4)(5, "path", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](6, "div", 6)(7, "h1", 7, 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](10, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](12, "div", 9)(13, "span", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](15, VerifyHumanIdComponent_ng_container_0_img_15_Template, 1, 2, "img", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](16, VerifyHumanIdComponent_ng_container_0_ng_template_16_Template, 2, 1, "ng-template", null, 12, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](18, VerifyHumanIdComponent_ng_container_0_ul_18_Template, 2, 2, "ul", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](19, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](20, "svg", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelement"](21, "path", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](22, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](24, "p", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](26, "div", 17)(27, "span", 18)(28, "button", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵlistener"]("click", function VerifyHumanIdComponent_ng_container_0_Template_button_click_28_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵrestoreView"](_r19);
      const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵresetView"](ctx_r18.copy());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](29, VerifyHumanIdComponent_ng_container_0__svg_svg_29_Template, 3, 0, "svg", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](30, VerifyHumanIdComponent_ng_container_0__svg_svg_30_Template, 2, 0, "svg", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](31, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](33, "span", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](34);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementStart"](35, "a", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtext"](36);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](37, VerifyHumanIdComponent_ng_container_0_button_37_Template, 2, 3, "button", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵreference"](17);
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](t_r1("verify.humanIdTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](t_r1("verify.humanIdSubtitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](t_r1("verify.humanIdKeyLabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.isQr)("ngIfElse", _r4);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.publicDataKeys.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](t_r1(ctx_r0.storageKey));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](t_r1("verify.humanIdSaveWarning"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵattribute"]("data-copied", ctx_r0.copyState === "copied" ? "" : null)("data-failed", ctx_r0.copyState === "failed" ? "" : null);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.copyState !== "copied");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.copyState === "copied");
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](t_r1(ctx_r0.isQr ? "verify.humanIdCopyQr" : "verify.humanIdCopy"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](ctx_r0.statusMessage);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("href", ctx_r0.downloadHref, _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵattribute"]("download", ctx_r0.downloadName);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtextInterpolate"](t_r1("verify.humanIdDownload"));
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵproperty"]("ngIf", ctx_r0.showContinue);
  }
}
let lastAnnouncedCopyMessage = "";
/** Writes text or PNG QR data URLs with the Async Clipboard API; falls back to execCommand for embedded or non-secure contexts. */
const writeToClipboard = /*#__PURE__*/function () {
  var _ref = (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (value, asQrImage) {
    if (asQrImage && value.startsWith("data:image/") && typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
      try {
        const response = yield fetch(value);
        const blob = yield response.blob();
        yield navigator.clipboard.write([new ClipboardItem({
          [blob.type || "image/png"]: blob
        })]);
        return true;
      } catch {
        // Fall back to copying the data URL text below if image clipboard write is denied or unsupported.
      }
    }
    try {
      yield navigator.clipboard.writeText(value);
      return true;
    } catch {
      const field = Object.assign(document.createElement("textarea"), {
        value
      });
      field.setAttribute("readonly", "");
      field.style.cssText = "position:fixed;inset-block-start:0;opacity:0";
      document.body.append(field);
      field.select();
      try {
        return document.execCommand("copy");
      } finally {
        field.remove();
      }
    }
  });
  return function writeToClipboard(_x, _x2) {
    return _ref.apply(this, arguments);
  };
}();
/**
 * Final HumanAuthn screen: the enrollee gets their HumanID once (encrypted string or QR).
 * Verifik never keeps the face; the HumanID is the public key they use to come back.
 */
class VerifyHumanIdComponent {
  constructor() {
    this._cdr = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_1__.ChangeDetectorRef);
    this._transloco = (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_ngneat_transloco__WEBPACK_IMPORTED_MODULE_2__.TranslocoService);
    this.publicDataKeys = [];
    this.projectName = "";
    this.showContinue = true;
    this.continued = new _angular_core__WEBPACK_IMPORTED_MODULE_1__.EventEmitter();
    this.copyState = "idle";
    this.statusMessage = "";
    /** Object URL for the text download; released when replaced or destroyed. */
    this._textUrl = "";
  }
  ngAfterViewInit() {
    this.titleEl?.nativeElement.focus({
      preventScroll: true
    });
  }
  get isQr() {
    return this.result.outputFormat === "qrCode";
  }
  get storageKey() {
    return `verify.humanIdStorage_${this.result.storage}`;
  }
  get downloadName() {
    return this.isQr ? "human-id-qr.png" : "human-id.txt";
  }
  get downloadHref() {
    if (this.isQr) return this.result.value;
    if (!this._textUrl) {
      this._textUrl = URL.createObjectURL(new Blob([this.result.value], {
        type: "text/plain;charset=utf-8"
      }));
    }
    return this._textUrl;
  }
  copy() {
    var _this = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const copied = yield writeToClipboard(_this.result.value, _this.isQr);
      clearTimeout(_this._feedbackTimer);
      if (_this._rafId != null) cancelAnimationFrame(_this._rafId);
      let message = _this._transloco.translate(copied ? "verify.humanIdCopied" : "verify.humanIdCopyFailed");
      if (message === lastAnnouncedCopyMessage) {
        message += "\u00A0";
      }
      lastAnnouncedCopyMessage = message;
      _this.copyState = "idle";
      _this.statusMessage = "";
      _this._cdr.detectChanges();
      _this.copyState = copied ? "copied" : "failed";
      _this._cdr.markForCheck();
      _this._rafId = requestAnimationFrame(() => {
        _this.statusMessage = message;
        _this._cdr.markForCheck();
      });
      _this._feedbackTimer = setTimeout(() => {
        _this.copyState = "idle";
        _this.statusMessage = "";
        _this._cdr.markForCheck();
      }, 2000);
    })();
  }
  ngOnDestroy() {
    clearTimeout(this._feedbackTimer);
    if (this._rafId != null) cancelAnimationFrame(this._rafId);
    if (this._textUrl) URL.revokeObjectURL(this._textUrl);
  }
  static #_ = this.ɵfac = function VerifyHumanIdComponent_Factory(t) {
    return new (t || VerifyHumanIdComponent)();
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineComponent"]({
    type: VerifyHumanIdComponent,
    selectors: [["verify-human-id"]],
    viewQuery: function VerifyHumanIdComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵviewQuery"](_c0, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵloadQuery"]()) && (ctx.titleEl = _t.first);
      }
    },
    inputs: {
      result: "result",
      publicDataKeys: "publicDataKeys",
      projectName: "projectName",
      showContinue: "showContinue"
    },
    outputs: {
      continued: "continued"
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], ["aria-labelledby", "human-id-title", 1, "human-id"], ["aria-hidden", "true", 1, "human-id-hero"], ["viewBox", "0 0 24 24", "aria-hidden", "true"], ["d", "M9 3H5a2 2 0 0 0-2 2v4m18 0V5a2 2 0 0 0-2-2h-4M3 15v4a2 2 0 0 0 2 2h4m10 0h4a2 2 0 0 0 2-2v-4", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "m8.5 12.5 2.4 2.4 4.6-5", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "human-id-headings"], ["id", "human-id-title", "tabindex", "-1"], ["titleEl", ""], [1, "human-id-card"], [1, "human-id-label"], ["class", "human-id-qr", 3, "src", "alt", 4, "ngIf", "ngIfElse"], ["keyTpl", ""], ["class", "human-id-chips", "role", "list", 4, "ngIf"], [1, "human-id-storage"], ["d", "M12 3 4 6v5c0 4.6 3.2 8.4 8 10 4.8-1.6 8-5.4 8-10V6l-8-3Z", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linejoin", "round"], [1, "human-id-warning"], [1, "human-id-actions"], [1, "human-id-copy"], ["type", "button", 1, "primary", "human-id-copy-button", 3, "click"], ["class", "human-id-copy-icon", "viewBox", "0 0 24 24", "aria-hidden", "true", 4, "ngIf"], ["role", "status", 1, "human-id-tip"], [1, "secondary", "human-id-download", 3, "href"], ["type", "button", "class", "secondary human-id-continue", 3, "click", 4, "ngIf"], [1, "human-id-qr", 3, "src", "alt"], [1, "human-id-key"], ["role", "list", 1, "human-id-chips"], [4, "ngFor", "ngForOf"], ["viewBox", "0 0 24 24", "aria-hidden", "true", 1, "human-id-copy-icon"], ["x", "9", "y", "9", "width", "11", "height", "11", "rx", "2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.9"], ["d", "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1", "fill", "none", "stroke", "currentColor", "stroke-width", "1.9", "stroke-linecap", "round"], ["d", "m5 12.5 4.2 4.2L19 7", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["type", "button", 1, "secondary", "human-id-continue", 3, "click"]],
    template: function VerifyHumanIdComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵtemplate"](0, VerifyHumanIdComponent_ng_container_0_Template, 38, 18, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_2__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_2__.TranslocoDirective],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n\n.human-id[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n  width: 100%;\n  padding: 4px 0 12px;\n  text-align: center;\n}\n\n.human-id-hero[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  inline-size: 56px;\n  block-size: 56px;\n  border-radius: 18px;\n  background: var(--style-segment, rgba(15, 23, 42, 0.06));\n  border: 1px solid var(--style-card-border, rgba(15, 23, 42, 0.1));\n  color: var(--style-ink, var(--title));\n}\n.human-id-hero[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  inline-size: 28px;\n  block-size: 28px;\n}\n\n.human-id-headings[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: 0 0 6px;\n  font-size: 24px;\n  line-height: 1.2;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  text-wrap: balance;\n  color: var(--style-ink, var(--title));\n}\n.human-id-headings[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]:focus {\n  outline: none;\n}\n.human-id-headings[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0 auto;\n  max-inline-size: 320px;\n  font-size: 13.5px;\n  line-height: 1.45;\n  text-wrap: pretty;\n  color: var(--style-body, var(--body));\n  opacity: 0.85;\n}\n\n.human-id-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  inline-size: 100%;\n  padding: 14px;\n  border-radius: 14px;\n  text-align: start;\n  background: var(--style-segment, rgba(15, 23, 42, 0.04));\n  border: 1px solid var(--style-card-border, rgba(15, 23, 42, 0.1));\n}\n\n.human-id-label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: var(--style-body, var(--body));\n}\n\n.human-id-key[_ngcontent-%COMP%] {\n  display: block;\n  max-block-size: 96px;\n  overflow: auto;\n  padding: 10px 12px;\n  border-radius: 10px;\n  border: 1px solid var(--style-card-border, rgba(15, 23, 42, 0.1));\n  background: var(--style-surface, rgba(255, 255, 255, 0.7));\n  color: var(--style-ink, var(--title));\n  font: 500 12px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace;\n  overflow-wrap: anywhere;\n  word-break: break-all;\n}\n\n.human-id-qr[_ngcontent-%COMP%] {\n  align-self: center;\n  inline-size: min(100%, 220px);\n  aspect-ratio: 1;\n  object-fit: contain;\n  padding: 8px;\n  border-radius: 12px;\n  background: #fff;\n}\n\n.human-id-chips[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin: 0;\n  padding: 0;\n  list-style: none;\n}\n.human-id-chips[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 3px 9px;\n  border-radius: 999px;\n  font-size: 11px;\n  font-weight: 600;\n  background: var(--style-surface, rgba(255, 255, 255, 0.7));\n  border: 1px solid var(--style-card-border, rgba(15, 23, 42, 0.1));\n  color: var(--style-ink, var(--title));\n}\n\n.human-id-storage[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  margin: 0;\n  font-size: 12px;\n  line-height: 1.4;\n  color: var(--style-body, var(--body));\n}\n.human-id-storage[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  flex: none;\n  inline-size: 16px;\n  block-size: 16px;\n}\n\n.human-id-warning[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 12px;\n  line-height: 1.45;\n  text-wrap: balance;\n  color: var(--style-body, var(--body));\n}\n\n.human-id-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  inline-size: 100%;\n}\n.human-id-actions[_ngcontent-%COMP%]   .human-id-copy[_ngcontent-%COMP%] {\n  position: relative;\n  display: block;\n}\n.human-id-actions[_ngcontent-%COMP%]   .human-id-copy-button[_ngcontent-%COMP%], .human-id-actions[_ngcontent-%COMP%]   .human-id-download[_ngcontent-%COMP%], .human-id-actions[_ngcontent-%COMP%]   .human-id-continue[_ngcontent-%COMP%] {\n  inline-size: 100%;\n  min-inline-size: 24px;\n  min-block-size: 44px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  font-weight: 600;\n  text-decoration: none;\n  box-sizing: border-box;\n}\n.human-id-actions[_ngcontent-%COMP%]   .human-id-copy-icon[_ngcontent-%COMP%] {\n  flex: none;\n  inline-size: 18px;\n  block-size: 18px;\n}\n.human-id-actions[_ngcontent-%COMP%]   .human-id-tip[_ngcontent-%COMP%] {\n  position: absolute;\n  inset-block-end: calc(100% + 6px);\n  inset-inline: 0;\n  margin-inline: auto;\n  inline-size: max-content;\n  max-inline-size: 100%;\n  padding: 4px 10px;\n  border-radius: 8px;\n  font-size: 12px;\n  font-weight: 600;\n  background: var(--style-ink, #0f172a);\n  color: var(--style-surface, #fff);\n  opacity: 0;\n  transition: opacity 0.15s ease;\n  pointer-events: none;\n}\n.human-id-actions[_ngcontent-%COMP%]   .human-id-tip[_ngcontent-%COMP%]:not(:empty) {\n  opacity: 1;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .human-id-tip[_ngcontent-%COMP%] {\n    transition-duration: 0.01ms;\n  }\n}"],
    changeDetection: 0
  });
}


/***/ }),

/***/ 38436:
/*!***************************************************!*\
  !*** ./src/app/modules/auth/verify/verify-otp.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OTP_CLIENT_TIMEOUT_MS: () => (/* binding */ OTP_CLIENT_TIMEOUT_MS),
/* harmony export */   resolveOtpConfirmError: () => (/* binding */ resolveOtpConfirmError),
/* harmony export */   resolveOtpSendError: () => (/* binding */ resolveOtpSendError)
/* harmony export */ });
/** Client-side cap for OTP send and confirm. The HTTP wrapper's `timeout` header does not abort the request. */
const OTP_CLIENT_TIMEOUT_MS = 30000;
const WRONG = {
  messageKey: "verify.otpWrong",
  offerResend: false,
  keepCode: false,
  continueFlow: false,
  probeValidated: false
};
const EXPIRED = {
  messageKey: "verify.otpExpired",
  offerResend: true,
  keepCode: false,
  continueFlow: false,
  probeValidated: false
};
const MISSING = {
  messageKey: "verify.otpMissing",
  offerResend: true,
  keepCode: false,
  continueFlow: false,
  probeValidated: true
};
const LOCKED = {
  messageKey: "verify.otpLocked",
  offerResend: false,
  keepCode: false,
  continueFlow: false,
  probeValidated: false
};
const ALREADY = {
  messageKey: "",
  offerResend: false,
  keepCode: false,
  continueFlow: true,
  probeValidated: false
};
const RETRY = {
  messageKey: "verify.otpRetry",
  offerResend: false,
  keepCode: true,
  continueFlow: false,
  probeValidated: false
};
const BLOCKED = {
  messageKey: "verify.otpUnavailable",
  offerResend: false,
  keepCode: false,
  continueFlow: false,
  probeValidated: false
};
const errorParts = error => {
  const err = error;
  const status = Number(err?.status ?? err?.statusCode ?? err?.error?.status ?? 0) || 0;
  const raw = err?.error?.message ?? err?.message ?? err?.error?.code ?? "";
  const text = String(raw || "");
  const colon = text.match(/^(\d{3}):\s*(.+)$/);
  const token = (colon ? colon[2] : text).trim().toLowerCase();
  const parsedStatus = colon ? Number(colon[1]) : status;
  if (err?.name === "TimeoutError") {
    return {
      status: 0,
      token: "timeout"
    };
  }
  return {
    status: parsedStatus || status,
    token
  };
};
const includesAny = (token, parts) => parts.some(part => token.includes(part));
/**
 * Map a confirm failure onto the existing OTP banner.
 * Lockout and geo refusals stay refusals: they do not unlock a resend or continue the signup.
 */
const resolveOtpConfirmError = error => {
  const {
    status,
    token
  } = errorParts(error);
  if (includesAny(token, ["already_validated", "already validated"])) return ALREADY;
  if (includesAny(token, ["otp_does_not_match", "otp does not match", "invalid_otp", "invalid otp"])) return WRONG;
  if (status === 412 || includesAny(token, ["expired", "emailvalidation_has_expired", "phonevalidation_has_expired"])) {
    return EXPIRED;
  }
  if (includesAny(token, ["otp_max_attempts", "too many requests", "rate_limit_exceeded", "too many incorrect"])) {
    return LOCKED;
  }
  if (status === 429) return LOCKED;
  if (token === "forbidden" || token === "access forbidden") return BLOCKED;
  if (includesAny(token, ["not_found", "validation_not_found"]) || status === 404) return MISSING;
  if (includesAny(token, ["otp_send_failed", "send_failed"])) return {
    ...MISSING,
    probeValidated: false
  };
  if (status === 403) return WRONG;
  if (status >= 500 || status === 0 || token === "timeout" || token.includes("network") || token.includes("http failure")) {
    return RETRY;
  }
  return RETRY;
};
/** First send and resend failures. The resend control is enabled so the user is not stuck on a countdown. */
const resolveOtpSendError = error => {
  const {
    status,
    token
  } = errorParts(error);
  if (includesAny(token, ["otp_max_attempts", "too many requests", "rate_limit_exceeded"]) || status === 429 && !token.includes("cooldown") && !token.includes("recently")) {
    return {
      messageKey: "verify.otpLocked",
      offerResend: true
    };
  }
  if (token.includes("cooldown") || token.includes("recently_sent") || token.includes("otp_resend_cooldown")) {
    return {
      messageKey: "verify.otpSendFailed",
      offerResend: true
    };
  }
  return {
    messageKey: "verify.otpSendFailed",
    offerResend: true
  };
};

/***/ }),

/***/ 48636:
/*!****************************************************************!*\
  !*** ./src/app/modules/auth/verify/verify-select.component.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VerifySelectComponent: () => (/* binding */ VerifySelectComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 17705);




function VerifySelectComponent_ul_6_li_1__svg_svg_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "svg", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "path", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
}
function VerifySelectComponent_ul_6_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "li", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("mouseenter", function VerifySelectComponent_ul_6_li_1_Template_li_mouseenter_0_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r6);
      const i_r3 = restoredCtx.index;
      const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r5.active = i_r3);
    })("click", function VerifySelectComponent_ul_6_li_1_Template_li_click_0_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵrestoreView"](_r6);
      const option_r2 = restoredCtx.$implicit;
      const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresetView"](ctx_r7.choose(option_r2));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](3, VerifySelectComponent_ul_6_li_1__svg_svg_3_Template, 2, 0, "svg", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const option_r2 = ctx.$implicit;
    const i_r3 = ctx.index;
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("active", i_r3 === ctx_r1.active)("selected", option_r2.value === ctx_r1.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("id", ctx_r1.optionId(i_r3));
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-selected", option_r2.value === ctx_r1.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](option_r2.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", option_r2.value === ctx_r1.value);
  }
}
function VerifySelectComponent_ul_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "ul", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, VerifySelectComponent_ul_6_li_1_Template, 4, 8, "li", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("id", ctx_r0.listId);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngForOf", ctx_r0.options)("ngForTrackBy", ctx_r0.trackByIndex);
  }
}
let nextId = 0;
/**
 * A listbox dropdown that replaces the native <select>: the arrow keeps its distance from the border, the list
 * follows the active look, and it works with the keyboard (arrows, Home/End, Enter, Escape, type to jump).
 */
class VerifySelectComponent {
  constructor() {
    this.options = [];
    this.value = null;
    this.placeholder = "—";
    this.ariaLabel = "";
    this.disabled = false;
    this.valueChange = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
    this.listId = `verify-select-${nextId++}`;
    this.open = false;
    this.active = -1;
    this._cdr = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_0__.ChangeDetectorRef);
    this._host = (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.inject)(_angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef);
    this._typed = "";
    this._typedTimer = null;
  }
  get selected() {
    return this.options.find(option => option.value === this.value) || null;
  }
  trackByIndex(index) {
    return index;
  }
  optionId(index) {
    return `${this.listId}-${index}`;
  }
  toggle() {
    if (this.disabled) return;
    if (this.open) this._close();else this._open();
  }
  choose(option) {
    this.valueChange.emit(option.value);
    this._close();
  }
  onKeydown(event) {
    if (this.disabled) return;
    const last = this.options.length - 1;
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        if (!this.open) this._open();else this._move(Math.min(this.active + 1, last));
        return;
      case "ArrowUp":
        event.preventDefault();
        if (!this.open) this._open();else this._move(Math.max(this.active - 1, 0));
        return;
      case "Home":
        if (!this.open) return;
        event.preventDefault();
        this._move(0);
        return;
      case "End":
        if (!this.open) return;
        event.preventDefault();
        this._move(last);
        return;
      case "Enter":
      case " ":
        event.preventDefault();
        if (!this.open) this._open();else if (this.options[this.active]) this.choose(this.options[this.active]);
        return;
      case "Escape":
        if (!this.open) return;
        event.preventDefault();
        event.stopPropagation();
        this._close();
        return;
      case "Tab":
        if (this.open) this._close();
        return;
    }
    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey) this._typeAhead(event.key);
  }
  onDocumentClick(event) {
    if (this.open && !this._host.nativeElement.contains(event.target)) this._close();
  }
  _open() {
    const index = this.options.findIndex(option => option.value === this.value);
    this.open = true;
    this.active = index >= 0 ? index : 0;
    this._cdr.markForCheck();
    setTimeout(() => this._scrollToActive());
  }
  _close() {
    this.open = false;
    this.active = -1;
    this._cdr.markForCheck();
  }
  _move(index) {
    this.active = index;
    this._cdr.markForCheck();
    this._scrollToActive();
  }
  _typeAhead(char) {
    if (this._typedTimer) clearTimeout(this._typedTimer);
    this._typed += char.toLowerCase();
    this._typedTimer = setTimeout(() => this._typed = "", 600);
    const index = this.options.findIndex(option => option.label.toLowerCase().startsWith(this._typed));
    if (index < 0) return;
    if (!this.open) this._open();
    this._move(index);
  }
  _scrollToActive() {
    this._host.nativeElement.querySelector(`#${this.optionId(this.active)}`)?.scrollIntoView({
      block: "nearest"
    });
  }
  static #_ = this.ɵfac = function VerifySelectComponent_Factory(t) {
    return new (t || VerifySelectComponent)();
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
    type: VerifySelectComponent,
    selectors: [["verify-select"]],
    hostBindings: function VerifySelectComponent_HostBindings(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function VerifySelectComponent_click_HostBindingHandler($event) {
          return ctx.onDocumentClick($event);
        }, false, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵresolveDocument"]);
      }
    },
    inputs: {
      options: "options",
      value: "value",
      placeholder: "placeholder",
      ariaLabel: "ariaLabel",
      disabled: "disabled"
    },
    outputs: {
      valueChange: "valueChange"
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵStandaloneFeature"]],
    decls: 7,
    vars: 13,
    consts: [[1, "select", 3, "keydown"], ["type", "button", "role", "combobox", "aria-haspopup", "listbox", 1, "trigger", 3, "disabled", "click"], [1, "current"], ["viewBox", "0 0 20 20", "aria-hidden", "true", 1, "chevron"], ["d", "m5 8 5 5 5-5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round"], ["class", "list", "role", "listbox", 3, "id", 4, "ngIf"], ["role", "listbox", 1, "list", 3, "id"], ["role", "option", 3, "id", "active", "selected", "mouseenter", "click", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["role", "option", 3, "id", "mouseenter", "click"], ["class", "check", "viewBox", "0 0 20 20", "aria-hidden", "true", 4, "ngIf"], ["viewBox", "0 0 20 20", "aria-hidden", "true", 1, "check"], ["d", "m4.5 10.5 3.5 3.5 7.5-8", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"]],
    template: function VerifySelectComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("keydown", function VerifySelectComponent_Template_div_keydown_0_listener($event) {
          return ctx.onKeydown($event);
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](1, "button", 1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function VerifySelectComponent_Template_button_click_1_listener() {
          return ctx.toggle();
        });
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "span", 2);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnamespaceSVG"]();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "svg", 3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](5, "path", 4);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](6, VerifySelectComponent_ul_6_Template, 2, 3, "ul", 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
      }
      if (rf & 2) {
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("open", ctx.open)("disabled", ctx.disabled);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("disabled", ctx.disabled);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-expanded", ctx.open)("aria-controls", ctx.listId)("aria-label", ctx.ariaLabel || null)("aria-activedescendant", ctx.open && ctx.active >= 0 ? ctx.optionId(ctx.active) : null);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("placeholder", !ctx.selected);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.selected ? ctx.selected.label : ctx.placeholder);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
        _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.open);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  margin-top: 6px;\n}\n\n.select[_ngcontent-%COMP%] {\n  position: relative;\n}\n\n.trigger[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  width: 100%;\n  min-height: 48px;\n  \n  padding: 11px 16px 11px 14px;\n  border: 1px solid var(--style-line, #868685);\n  border-radius: var(--style-radius-input, 10px);\n  background: var(--style-input-bg, var(--style-card, #fff));\n  color: var(--style-ink, var(--title));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 16px;\n  font-weight: 400;\n  letter-spacing: 0;\n  text-align: left;\n  text-transform: none;\n  cursor: pointer;\n}\n\n.trigger[_ngcontent-%COMP%]:focus-visible, .select.open[_ngcontent-%COMP%]   .trigger[_ngcontent-%COMP%] {\n  outline: none;\n  border-color: var(--style-focus, var(--style-ink, #163300));\n}\n\n.trigger[_ngcontent-%COMP%]:focus-visible {\n  box-shadow: 0 0 0 3px rgba(127, 127, 127, 0.25);\n}\n\n.select.disabled[_ngcontent-%COMP%]   .trigger[_ngcontent-%COMP%] {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.current[_ngcontent-%COMP%] {\n  min-width: 0;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.current.placeholder[_ngcontent-%COMP%] {\n  opacity: 0.55;\n}\n\n.chevron[_ngcontent-%COMP%] {\n  flex: none;\n  width: 18px;\n  height: 18px;\n  transition: transform 0.18s ease;\n}\n\n.select.open[_ngcontent-%COMP%]   .chevron[_ngcontent-%COMP%] {\n  transform: rotate(180deg);\n}\n\n.list[_ngcontent-%COMP%] {\n  margin: 6px 0 0;\n  padding: 4px;\n  max-height: 208px;\n  overflow-y: auto;\n  list-style: none;\n  border: 1px solid var(--style-line, #868685);\n  border-radius: var(--style-radius-input, 10px);\n  background: var(--style-card, #fff);\n}\n\n.list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  min-height: 44px;\n  padding: 10px 12px;\n  border-radius: calc(var(--style-radius-input, 10px) - 2px);\n  color: var(--style-ink, var(--title));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 16px;\n  cursor: pointer;\n}\n\n.list[_ngcontent-%COMP%]   li.active[_ngcontent-%COMP%] {\n  background: rgba(127, 127, 127, 0.14);\n}\n\n.list[_ngcontent-%COMP%]   li.selected[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n\n.check[_ngcontent-%COMP%] {\n  flex: none;\n  width: 18px;\n  height: 18px;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .chevron[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}"],
    changeDetection: 0
  });
}


/***/ }),

/***/ 70904:
/*!***************************************************************!*\
  !*** ./src/app/modules/auth/verify/verify-session.service.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VerifySessionService: () => (/* binding */ VerifySessionService)
/* harmony export */ });
/* harmony import */ var _workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 10467);
/* harmony import */ var _vladmandic_face_api__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @vladmandic/face-api */ 23472);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! rxjs */ 62087);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! rxjs */ 44668);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! rxjs */ 96697);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! rxjs */ 25558);
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! environments/environment */ 45312);
/* harmony import */ var app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! app/core/classes/project.class */ 32768);
/* harmony import */ var app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! app/core/constants/phone-defaults */ 10381);
/* harmony import */ var app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! app/core/services/app-registration-session.storage */ 31968);
/* harmony import */ var app_modules_auth_sign_up_kyc_country_restriction__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! app/modules/auth/sign-up/kyc-country-restriction */ 37548);
/* harmony import */ var _verify_otp__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./verify-otp */ 38436);
/* harmony import */ var _verify_flow__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./verify-flow */ 12077);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var app_core_services_app_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! app/core/services/app.service */ 69915);
/* harmony import */ var app_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! app/core/auth/auth.service */ 35524);
/* harmony import */ var app_core_services_country_service__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! app/core/services/country.service */ 77414);
/* harmony import */ var app_modules_demo_demo_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! app/modules/demo/demo.service */ 61566);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/common/http */ 21626);
/* harmony import */ var app_modules_auth_kyc_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! app/modules/auth/kyc.service */ 40031);
/* harmony import */ var app_modules_auth_passwordless_service__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! app/modules/auth/passwordless.service */ 1598);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/router */ 7901);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var _smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../smart-link/smart-link-runtime.service */ 17258);





















const FULL_REGISTRATION_POPULATES = ["biometricValidation", "compareFaceVerification", "documentFace", "documentValidation", "emailValidation", "face", "informationValidation", "person", "phoneValidation", "project", "projectFlow"];
const HANDOFF_POLL_INTERVAL_MS = 2500;
class VerifySessionService {
  constructor(_app, _auth, _countries, _demo, _http, _kyc, _passwordless, _router, _transloco, _smartLink) {
    this._app = _app;
    this._auth = _auth;
    this._countries = _countries;
    this._demo = _demo;
    this._http = _http;
    this._kyc = _kyc;
    this._passwordless = _passwordless;
    this._router = _router;
    this._transloco = _transloco;
    this._smartLink = _smartLink;
    this.busy = false;
    this.captureSide = "front";
    this.category = "";
    this.compact = false;
    this.copied = false;
    this.country = "";
    this.countries = [];
    this.detectedCountry = "";
    this.documentMethod = "scan";
    this.draft = this._emptyDraft();
    this.errorKey = "";
    this.errorTitleKey = "verify.errorTitle";
    this.retryTitleKey = "verify.retryTitle";
    this.retryBodyKey = "verify.retryBody";
    this.retryAttemptsRemaining = null;
    this.docImageFailed = false;
    this.selfieImageFailed = false;
    this.frontDocumentFace = null;
    this.frontDocumentImage = null;
    this.handoffPhase = "qr";
    this.hasReturnTo = false;
    this.history = [];
    this.isMobileHandoff = false;
    this.isRepresentativeKyc = false;
    this.repContext = null;
    this.manualVerificationRequested = false;
    this.mode = "auto";
    this.nameValidationState = "idle";
    this.ocrDraft = {};
    this.ocrEditing = false;
    this.ocrFields = [];
    this.ocrOriginal = {};
    this.pending = null;
    this.project = null;
    this.projectFlow = null;
    this.projectId = "";
    this.redirectSeconds = 7;
    this.registration = null;
    this.retryTarget = "front";
    /** HumanAuthn: result of the HumanID creation. Kept in memory only so it is never persisted in the browser. */
    this.humanId = null;
    this.screen = "loading";
    this.selfieImage = null;
    this.selfiePhase = "idle";
    this.sheet = null;
    this.showQrOverride = false;
    this.editingContact = false;
    this.editEmailDraft = "";
    this.editCountryCodeDraft = "";
    this.editPhoneDraft = "";
    this.resendSecondsLeft = 0;
    this.resendingCode = false;
    this.codeSentFeedback = false;
    this.otpErrorKey = "";
    /** Short confirmation shown on the screen that follows a successful OTP. */
    this.verifiedNoticeKey = "";
    this.previewStyle = null;
    /** `?order=a|b` from the URL; wins over the order saved on the project so both can be compared. */
    this.orderOverride = null;
    this.requireKyc = false;
    this.requireDocument = false;
    this.reverifyMode = false;
    this.template = null;
    this.changed = new rxjs__WEBPACK_IMPORTED_MODULE_15__.Subject();
    this.selfieDone$ = new rxjs__WEBPACK_IMPORTED_MODULE_15__.Subject();
    this._agreed = false;
    this._choseVerifyNow = false;
    this._destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_15__.Subject();
    this._documentFailures = 0;
    this._documentFaceRetakes = 0;
    this._feedbackTimer = null;
    this._handoffPollInFlight = false;
    this._handoffPollTimer = null;
    this._key = "";
    this._lastFailureReason = "";
    this._lastFailureStep = "";
    this._livenessFailures = 0;
    this._location = null;
    this._emailSend$ = null;
    this._phoneSend$ = null;
    this._prefillCountryCode = "";
    this._redirectTimer = null;
    this._reportedTerminalFailure = false;
    this._resendCountdownTimer = null;
    this._settingsCache = null;
    this._settingsRequireDoc = false;
    this._settingsSource = null;
    this._skippedDocument = false;
    this._skippedLiveness = false;
    this._token = "";
    this._rawToken = "";
    this._tokenLoadFailed = false;
    this._userSelectedLang = false;
    this._onVisibilityChange = () => {
      if (typeof document !== "undefined" && document.visibilityState === "visible" && this.screen === "handoff") {
        this._pollHandoffStatus();
      }
    };
    this._passwordless.flow = "onboarding";
    this._device = this._app.getDeviceDetails();
    this._watchLocation();
  }
  ngOnDestroy() {
    this._stopHandoffPolling();
    this._stopResendCountdown();
    if (this._feedbackTimer) clearTimeout(this._feedbackTimer);
    if (this._redirectTimer) clearTimeout(this._redirectTimer);
    this._destroy$.next();
    this._destroy$.complete();
  }
  markMobileHandoff(projectId) {
    this.isMobileHandoff = true;
    try {
      if (projectId) sessionStorage.setItem(`verifik_handoff_${projectId}`, "1");
    } catch {}
  }
  toggleQrOverride(showQr) {
    this.showQrOverride = showQr;
    this._touch();
  }
  get settings() {
    if (!this.projectFlow) return null;
    if (this._settingsSource !== this.projectFlow || this._settingsRequireDoc !== this.requireDocument || !this._settingsCache) {
      const base = settingsFromFlow(this.projectFlow);
      this._settingsCache = this.requireDocument ? {
        ...base,
        document: "mandatory",
        useGovernmentId: base.useGovernmentId || !base.usePassport && !base.useLicense
      } : base;
      this._settingsSource = this.projectFlow;
      this._settingsRequireDoc = this.requireDocument;
    }
    return this._settingsCache;
  }
  get flowOrder() {
    return this.orderOverride || this.projectFlow?.flowOrder || "contact_first";
  }
  get showHeader() {
    return this.screen !== "loading" && this.screen !== "upgrade" && this.screen !== "countryBlocked" && this.screen !== "submitted" && this.screen !== "humanId";
  }
  get sessionUrl() {
    const params = new URLSearchParams();
    if (this._token) params.set("token", this._token);
    if (this.previewStyle) params.set("style", this.previewStyle);
    if (this.orderOverride) params.set("order", this.orderOverride === "consent_first" ? "b" : "a");
    if (this.requireKyc) params.set("requireKyc", "1");
    if (this.requireDocument) params.set("requireDocument", "1");
    const activeSmartLink = this._smartLink?.getActiveSession();
    if (activeSmartLink?.shortCode) params.set("smartLink", activeSmartLink.shortCode);
    if (activeSmartLink?.accessToken) params.set("smartLinkToken", activeSmartLink.accessToken);
    if (this.reverifyMode) params.set("reverify", "1");
    params.set("handoff", "1");
    const query = params.toString();
    return `${window.location.origin}/verify/${this.projectId}${query ? `?${query}` : ""}`;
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
  get activeLang() {
    return this._transloco.getActiveLang();
  }
  get categories() {
    if (!this.projectFlow || !this.settings) return [];
    const fromFlow = this.projectFlow.documentCategories(this.country) || [];
    const allowed = fromFlow.length ? fromFlow : flagCategories(this.settings);
    return allowed.filter(category => categoryAllowed(category, this.settings));
  }
  get templates() {
    if (!this.projectFlow || !this.country || !this.category) return [];
    return (this.projectFlow.promptTemplates(this.country, this.category) || []).filter(item => item && (item._id || item.name));
  }
  get checkBarcode() {
    return this.captureSide === "back" && Boolean(this.settings?.colombianBarcodeValidation);
  }
  /** Cropped portrait extracted from the front of the ID document. */
  get documentFaceImage() {
    if (this.registration?.documentFace?.isPurged) return null;
    const raw = this.registration?.documentFace?.base64 || this.registration?.documentFace?.url || (!this.registration?.documentFace ? this.frontDocumentFace || this.pending?.face : null);
    if (!raw) return null;
    return String(raw).startsWith("data:") || String(raw).startsWith("http") ? String(raw) : `data:image/jpeg;base64,${raw}`;
  }
  /** Live selfie portrait (or ID portrait fallback when liveness was not run) for the submitted screen. */
  get submittedSelfie() {
    if (this.selfieImageFailed) return null;
    if (this.registration?.face?.isPurged) return null;
    const rawFace = this.registration?.face?.base64 || this.registration?.face?.url || this.registration?.biometricValidation?.url || (!this.registration?.face ? this.selfieImage : null);
    if (rawFace) return String(rawFace).startsWith("data:") || String(rawFace).startsWith("http") ? String(rawFace) : `data:image/jpeg;base64,${rawFace}`;
    return this.documentFaceImage;
  }
  /** Scanned front of the ID document for the submitted screen when document verification was used. */
  get submittedDocument() {
    if (this.docImageFailed) return null;
    if (this.registration?.documentValidation?.isPurged) return null;
    const docUrl = this.registration?.documentValidation?.frontUrl || this.registration?.documentValidation?.url;
    if (docUrl) return String(docUrl);
    if (this.registration?.documentValidation && typeof this.registration.documentValidation === "object") {
      return null;
    }
    return this.frontDocumentImage || this.pending?.rawImage || null;
  }
  onSubmittedDocError() {
    this.docImageFailed = true;
    this._touch();
  }
  onSubmittedSelfieError() {
    this.selfieImageFailed = true;
    this._touch();
  }
  get skippedLiveness() {
    return Boolean(this._skippedLiveness || this.settings?.liveness === "skip");
  }
  get skippedDocument() {
    return Boolean(this._skippedDocument || this.settings?.document === "skip");
  }
  get hasLoginFlow() {
    return Boolean(this.project?.projectFlows?.some(flow => flow.type === "login" && flow.status !== "paused"));
  }
  get isContactOnly() {
    return Boolean(this.settings && !(0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.cameraStepsAhead)(this.settings));
  }
  /** Verifik's own signup (and its sandbox twin). Other clients keep their existing finish copy. */
  get isVerifikSignup() {
    return this._passwordless.isVerifikProject;
  }
  get showAccountCreated() {
    return this.isVerifikSignup && !this.reverifyMode && !this.isRepresentativeKyc && this.registration?.status !== "FAILED";
  }
  /** True when neither document nor liveness is mandatory (and at least one is optional), allowing the user to defer KYC. */
  get canSkipKyc() {
    return !this.requireKyc && !this.requireDocument && !this.isRepresentativeKyc && (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.canSkipIdentity)(this.settings);
  }
  /** True when an optional document step may be skipped individually. */
  get canSkipDocumentStep() {
    return !this.requireKyc && !this.requireDocument && !this.canSkipKyc && this.settings?.document === "optional";
  }
  /** True when an optional liveness step may be skipped individually. */
  get canSkipLivenessStep() {
    return !this.requireKyc && this.settings?.liveness === "optional";
  }
  /** True when the registration completed without KYC (user chose to do identity verification later). */
  get completedWithoutKyc() {
    if (this.registration?.status === "COMPLETED_WITHOUT_KYC" || this.registration?.currentStep === "skipKYC") {
      return true;
    }
    return !this.registration?.documentValidation && !this.registration?.biometricValidation && (this._skippedDocument && this._skippedLiveness || this._skippedDocument && this.settings?.liveness === "skip" || this._skippedLiveness && this.settings?.document === "skip");
  }
  /** AI classification result comparing requested document type vs. scanned document. */
  get documentClassification() {
    return this.registration?.documentValidation?.OCRExtraction?.documentClassification || null;
  }
  /** True when the scanned document does not match the requested document type/country. */
  get documentMismatch() {
    return Boolean(this.documentClassification && this.documentClassification.isMatch === false);
  }
  get verifyNamesEnabled() {
    return Boolean(this.projectFlow?.onboardingSettings?.document?.verifyNames);
  }
  get verifyCriminalHistoryEnabled() {
    return Boolean(this.projectFlow?.onboardingSettings?.document?.verifyCriminalHistory);
  }
  get zeroKnowledgeEnabled() {
    return Boolean(this.projectFlow?.onboardingSettings?.document?.zero_knowledge);
  }
  get scanAllowed() {
    return this.settings?.scanAllowed !== false;
  }
  get uploadAllowed() {
    return this.settings?.uploadAllowed !== false;
  }
  get bothDocumentMethodsAllowed() {
    return this.scanAllowed && this.uploadAllowed;
  }
  get uploadOnlyDocumentMethod() {
    return !this.scanAllowed && this.uploadAllowed;
  }
  get effectiveDocumentMethod() {
    if (!this.scanAllowed && this.uploadAllowed) return "upload";
    if (this.scanAllowed && !this.uploadAllowed) return "scan";
    return this.documentMethod;
  }
  get modifiedOcrCount() {
    return this.ocrFields.filter(f => this.isOcrFieldModified(f.key)).length;
  }
  isOcrFieldModified(key) {
    return String(this.ocrDraft[key] ?? "").trim() !== String(this.ocrOriginal[key] ?? "").trim();
  }
  toggleOcrEditing() {
    this.ocrEditing = !this.ocrEditing;
    this._touch();
  }
  resetOcrField(key) {
    this.ocrDraft[key] = this.ocrOriginal[key] ?? "";
    this._touch();
  }
  resetAllOcrFields() {
    this.ocrDraft = {
      ...this.ocrOriginal
    };
    this._touch();
  }
  retakeFromOcrReview() {
    this._startDocumentCapture("front");
  }
  changeDocumentTypeFromOcrReview() {
    this.sheet = "document";
    this._touch();
  }
  resolveErrorText(t) {
    const key = this.errorKey;
    if (!key) return t("verify.errorBody");
    if (key.includes(".")) {
      const translated = t(key);
      if (translated && translated !== key) return translated;
    }
    for (const ns of ["errors.", "liveness.", "id_scanning.", "verify."]) {
      const candidate = `${ns}${key}`;
      const translated = t(candidate);
      if (translated && translated !== candidate) return translated;
    }
    return key;
  }
  resolveRetryText(t) {
    const key = this.retryBodyKey;
    if (!key) return t("verify.retryBody");
    if (key.includes(".")) {
      const translated = t(key);
      if (translated && translated !== key) return translated;
    }
    for (const ns of ["liveness.", "id_scanning.", "errors.", "verify."]) {
      const candidate = `${ns}${key}`;
      const translated = t(candidate);
      if (translated && translated !== candidate) return translated;
    }
    return t("verify.retryBody");
  }
  _mapBiometricReason(reason) {
    const key = String(reason || "").trim();
    const knownQuality = {
      face_not_centered: "liveness.face_not_centered",
      face_rotation_too_large: "liveness.face_rotation_too_large",
      face_occluded: "liveness.face_occluded",
      no_face_detected: "liveness.no_face_detected",
      multiple_faces_detected: "liveness.multiple_faces_detected",
      face_too_far: "liveness.face_too_far",
      face_too_close: "liveness.face_too_close",
      poor_lighting: "liveness.poor_lighting",
      face_not_visible: "liveness.face_not_visible",
      image_too_large: "liveness.image_too_large",
      liveness_failed: "errors.liveness_failed",
      liveness_score_not_acceptable: "errors.Liveness_score_not_acceptable",
      face_compare_failed: "verify.faceCompareFailed"
    };
    return knownQuality[key] || (key && !key.includes("unknown") ? `liveness.${key}` : "verify.retryBody");
  }
  _mapDocumentReason(reason) {
    const key = String(reason || "").trim();
    const knownDoc = {
      document_not_detected: "id_scanning.document_not_detected_description",
      country_mismatch: "id_scanning.country_mismatch",
      face_not_found: "id_scanning.face_not_found_details",
      failed_to_read: "id_scanning.error_extracting_document_information",
      error_extracting_document_information: "id_scanning.error_extracting_document_information",
      driver_license_not_allowed: "id_scanning.driver_license_not_allowed",
      passport_not_allowed: "id_scanning.passport_not_allowed",
      document_liveness_failed: "verify.documentLivenessFailed"
    };
    return knownDoc[key] || "verify.retryBody";
  }
  open(projectId, rawToken, options) {
    const isDifferentProject = Boolean(this.projectId && this.projectId !== projectId);
    if (isDifferentProject) {
      this.requireKyc = false;
      this.requireDocument = false;
      this.reverifyMode = false;
      this._prefillCountryCode = "";
      this._lastFailureReason = "";
      this._lastFailureStep = "";
      this._reportedTerminalFailure = false;
      this._settingsCache = null;
    }
    try {
      if (!this.isMobileHandoff && projectId && sessionStorage.getItem(`verifik_handoff_${projectId}`) === "1") {
        this.isMobileHandoff = true;
      }
    } catch {}
    this._rawToken = typeof rawToken === "string" ? rawToken.trim() : "";
    if (this._rawToken && !(0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__.isUsableAppRegistrationSessionToken)(this._rawToken)) {
      this.isRepresentativeKyc = true;
    }
    const token = resolveToken(projectId, rawToken);
    this.requireKyc = Boolean(options?.requireKyc || !isDifferentProject && this.requireKyc || tokenHasRequireKyc(token || this._rawToken));
    this.requireDocument = Boolean(options?.requireDocument || !isDifferentProject && this.requireDocument || tokenHasRequireDocument(token || this._rawToken));
    this.reverifyMode = Boolean(options?.reverifyMode || !isDifferentProject && this.reverifyMode || tokenHasReverifyMode(token || this._rawToken));
    if (this.reverifyMode && token && (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__.isUsableAppRegistrationSessionToken)(token)) {
      (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__.saveSignUpAppRegistrationToken)(projectId, token);
    }
    this._applyPrefill(options?.prefill);
    const key = `${projectId}:${token || this._rawToken}`;
    if (key === this._key && this.screen !== "loading") return;
    const sameProject = this.projectId === projectId && this.projectFlow;
    this._key = key;
    this.projectId = projectId;
    this._tokenLoadFailed = false;
    this._setToken(token);
    if (sameProject) {
      this._loadRegistrationOrStart();
      return;
    }
    this.screen = "loading";
    this._touch();
    this._passwordless.requestProject(projectId, "onboarding").pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe({
      next: response => this._applyProject(response),
      error: () => this._fail("verify.errorBody")
    });
  }
  back() {
    if (this.sheet) {
      this.sheet = null;
      this._touch();
      return;
    }
    if (this.editingContact) {
      this.cancelEditContact();
      return;
    }
    if (this.screen === "submitted" || this.screen === "humanId") return;
    if (this.screen === "handoff") this._stopHandoffPolling();
    if (this.screen === "emailCode" || this.screen === "phoneCode") {
      this._stopResendCountdown();
      this.otpErrorKey = "";
      this.codeSentFeedback = false;
      this.verifiedNoticeKey = "";
    }
    const wasError = this.screen === "error";
    const previous = this.history.pop();
    if (!previous) {
      if (wasError) {
        this.errorKey = "";
        this.errorTitleKey = "verify.errorTitle";
        this._seedPhoneGateway();
        const first = (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(this.settings)[0] || "consent";
        this.screen = first;
        this._clearStaleRegistrationToken();
        this._touch();
      }
      return;
    }
    if (wasError) {
      this.errorKey = "";
      this.errorTitleKey = "verify.errorTitle";
      if (previous === "signup" || !this.registration || this._tokenLoadFailed) {
        this.history = [];
        this._seedPhoneGateway();
        this.screen = previous === "signup" ? "signup" : (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(this.settings)[0] || "consent";
        this._clearStaleRegistrationToken();
        this._touch();
        return;
      }
    }
    this.screen = previous;
    if (this.screen === "handoff") {
      this._startHandoffPolling();
    }
    this._touch();
  }
  openSheet(sheet) {
    this.sheet = sheet;
    this._touch();
  }
  closeSheet() {
    this.sheet = null;
    this._touch();
  }
  continueContact() {
    const settings = this.settings;
    const order = settings ? (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(settings) : [];
    const index = order.indexOf(this.screen);
    if (index < 0) return;
    if (index < order.length - 1) {
      this._push(order[index + 1]);
      return;
    }
    if (this.registration?._id && this._token) {
      this._continueExistingRegistration();
      return;
    }
    this._createRegistration();
  }
  setGateway(gateway) {
    this.draft.phoneGateway = gateway;
    this._persistPhoneGateway(gateway);
    this._touch();
  }
  submitCode() {
    if (this.screen === "emailCode") this._confirmEmail();
    if (this.screen === "phoneCode") this._confirmPhone();
  }
  get canResendCode() {
    return this.resendSecondsLeft <= 0 && !this.resendingCode && !this.busy && !this.editingContact;
  }
  get resendTimerFormatted() {
    const total = Math.max(0, Math.floor(this.resendSecondsLeft));
    const mins = Math.floor(total / 60);
    const secs = total % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  }
  get activeEmailTarget() {
    return (this.draft.email || this.registration?.email || "").trim();
  }
  get activePhoneTarget() {
    const code = (this.draft.countryCode || this.registration?.countryCode || "").trim();
    const phone = (this.draft.phone || this.registration?.phone || "").trim();
    return `${code} ${phone}`.trim();
  }
  clearOtpMessages() {
    if (!this.otpErrorKey) return;
    this.otpErrorKey = "";
    this._touch();
  }
  startEditContact() {
    if (this.busy || this.resendingCode) return;
    this.otpErrorKey = "";
    this.codeSentFeedback = false;
    this.editEmailDraft = this.activeEmailTarget;
    this.editCountryCodeDraft = this.draft.countryCode || this.registration?.countryCode || app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_PHONE_COUNTRY_CODE;
    this.editPhoneDraft = this.draft.phone || this.registration?.phone || "";
    this.editingContact = true;
    this._touch();
  }
  cancelEditContact() {
    this.editingContact = false;
    this.otpErrorKey = "";
    this._touch();
  }
  canSaveEditedContact() {
    if (this.busy || this.resendingCode) return false;
    if (this.screen === "emailCode") {
      const email = this.editEmailDraft.replace(/\s/g, "").trim();
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }
    if (this.screen === "phoneCode") {
      const digits = this.editPhoneDraft.replace(/\D/g, "");
      return digits.length >= 6 && Boolean(this.editCountryCodeDraft);
    }
    return false;
  }
  saveEditedContact() {
    if (!this.canSaveEditedContact() || !this.registration?._id) return;
    this.busy = true;
    this.otpErrorKey = "";
    this._touch();
    if (this.screen === "emailCode") {
      const email = this.editEmailDraft.replace(/\s/g, "").trim().toLowerCase();
      this._kyc.updateAppRegistration({
        _id: this.registration._id,
        email,
        replaceEmail: true
      }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe({
        next: res => {
          const updatedEmail = res?.data?.email || email;
          this.draft.email = updatedEmail;
          this.draft.otp = "";
          if (this.registration) {
            this.registration.email = updatedEmail;
            this.registration.emailValidation = null;
          }
          this.busy = false;
          this.editingContact = false;
          this._sendEmailCode(true);
        },
        error: () => {
          this.busy = false;
          this.otpErrorKey = "signup.invalid_email";
          this._touch();
        }
      });
      return;
    }
    if (this.screen === "phoneCode") {
      const countryCode = this.editCountryCodeDraft.trim() || app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_PHONE_COUNTRY_CODE;
      const phone = this.editPhoneDraft.replace(/\D/g, "");
      this._kyc.updateAppRegistration({
        _id: this.registration._id,
        countryCode,
        phone,
        replacePhone: true
      }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe({
        next: res => {
          const updatedCode = res?.data?.countryCode || countryCode;
          const updatedPhone = res?.data?.phone || phone;
          this.draft.countryCode = updatedCode;
          this.draft.phone = updatedPhone;
          this.draft.otp = "";
          if (this.registration) {
            this.registration.countryCode = updatedCode;
            this.registration.phone = updatedPhone;
            this.registration.phoneValidation = null;
          }
          this.busy = false;
          this.editingContact = false;
          this._sendPhoneCode(true);
        },
        error: () => {
          this.busy = false;
          this.otpErrorKey = "signup.invalid_phone";
          this._touch();
        }
      });
    }
  }
  resendCode() {
    if (!this.canResendCode) return;
    this.draft.otp = "";
    this.otpErrorKey = "";
    if (this.screen === "emailCode") this._sendEmailCode(true);
    if (this.screen === "phoneCode") this._sendPhoneCode(true);
  }
  proceedToConsent() {
    this._choseVerifyNow = true;
    this._push("consent");
  }
  skipKycForNow() {
    if (!this.canSkipKyc || this.busy) return;
    this._skippedDocument = true;
    this._skippedLiveness = true;
    if (!this.registration) {
      const screens = this.settings ? (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(this.settings) : [];
      if (screens.length) {
        this._push(screens[0]);
        return;
      }
      this._createRegistration();
      return;
    }
    this._finish("COMPLETED_WITHOUT_KYC", "skipKYC");
  }
  agree() {
    this._agreed = true;
    this._choseVerifyNow = true;
    if (!this.registration) {
      const screens = this.settings ? (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(this.settings) : [];
      if (this.flowOrder === "consent_first" && screens.length) {
        this._push(screens[0]);
        return;
      }
      this._createRegistration();
      return;
    }
    this._enterAfterAgree();
  }
  decline() {
    this._push("decline");
  }
  backToConsent() {
    this.screen = "consent";
    this._touch();
  }
  leaveProject() {
    if (this.canSkipKyc && this.registration?._id) {
      this.skipKycForNow();
      return;
    }
    const redirectUrl = this.projectFlow?.integrations?.redirectUrl;
    if (redirectUrl) window.location.href = redirectUrl;
  }
  continueOnDevice() {
    this._stopHandoffPolling();
    this.sheet = null;
    this._enterCapture();
  }
  copyLink() {
    var _this = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield navigator.clipboard.writeText(_this.sessionUrl);
        _this.copied = true;
        _this._touch();
      } catch {
        _this.copied = false;
      }
    })();
  }
  skipDocument() {
    if (this.requireKyc || this.requireDocument || this.settings?.document === "mandatory") return;
    this._skippedDocument = true;
    if (this.settings?.liveness === "skip") {
      this._finish("COMPLETED_WITHOUT_KYC", "skipKYC");
      return;
    }
    this._push("selfieIntro");
  }
  skipLiveness() {
    if (this.requireKyc || this.settings?.liveness === "mandatory") return;
    this._skippedLiveness = true;
    const status = this._skippedDocument || this.settings?.document === "skip" ? "COMPLETED_WITHOUT_KYC" : "COMPLETED";
    const step = status === "COMPLETED_WITHOUT_KYC" ? "skipKYC" : "end";
    this._finish(status, step);
  }
  imReady() {
    this.country = this.countries.length === 1 ? this.countries[0].country : this.country;
    this._syncDocumentMethod();
    this._syncCategory();
    this.sheet = "document";
    this._touch();
  }
  selectDocumentMethod(method) {
    if (method === "scan" && !this.scanAllowed) return;
    if (method === "upload" && !this.uploadAllowed) return;
    this.documentMethod = method;
    if ((this.screen === "front" || this.screen === "back") && method === "scan") {
      void this._openCamera(this.captureSide);
      return;
    }
    this._touch();
  }
  selectCountry(country) {
    this.country = country;
    this.category = "";
    this.template = null;
    this._syncCategory();
    this._touch();
  }
  selectCategory(category) {
    this.category = category;
    this.template = null;
    this._syncTemplate();
    this._touch();
  }
  selectTemplate(template) {
    this.template = template;
    this._touch();
  }
  confirmDocument() {
    if (!this.country || !this.category) return;
    if (!this.template) this._syncTemplate();
    if (!this.template) return;
    this.sheet = null;
    this._startDocumentCapture("front");
  }
  grantCamera() {
    var _this2 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const stream = yield navigator.mediaDevices.getUserMedia({
          video: true
        });
        stream.getTracks().forEach(track => track.stop());
        _this2.sheet = null;
        _this2._push(_this2.captureSide);
      } catch {
        _this2.errorKey = "verify.cameraBody";
        _this2._touch();
      }
    })();
  }
  onCaptured(scan) {
    if (this.captureSide === "front" && scan.face) {
      this.frontDocumentFace = scan.face;
    }
    this.pending = scan;
    this._push(this.captureSide === "front" ? "reviewFront" : "reviewBack");
  }
  retake() {
    this.pending = null;
    this._startDocumentCapture(this.captureSide);
  }
  useFile(scan) {
    this.sheet = null;
    this.documentMethod = "upload";
    this.mode = "manual";
    const pendingScan = {
      ...scan,
      inputMethod: "FILE_UPLOAD",
      front: this.captureSide === "front"
    };
    this.pending = pendingScan;
    if (this.captureSide === "front" && pendingScan.rawImage && !pendingScan.face) {
      void this._extractFaceFromRaw(pendingScan.rawImage).then(face => {
        if (face) {
          pendingScan.face = face;
          this.frontDocumentFace = face;
          this._touch();
        }
      }).catch(err => {
        console.warn("Document face extraction skipped:", err);
      });
    }
    this._push(this.captureSide === "front" ? "reviewFront" : "reviewBack");
  }
  submitPhoto() {
    if (this.screen === "reviewBack" || this.captureSide === "back") {
      this._submitBack();
    } else {
      this._submitFront();
    }
  }
  confirmOcrReview() {
    if (this.busy || this.documentMismatch) return;
    const docId = this.registration?.documentValidation?._id;
    if (!docId) {
      this._proceedAfterOcrReview();
      return;
    }
    this.busy = true;
    this._touch();
    const hadChanges = this.modifiedOcrCount > 0;
    const updatedOcr = {
      ...(this.registration?.documentValidation?.OCRExtraction || {}),
      ...this.ocrDraft
    };
    this._kyc.updateDocumentValidation(docId, {
      OCRExtraction: this.ocrDraft
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe(res => {
      if (res?.data) {
        this.registration.documentValidation = res.data;
      } else if (this.registration?.documentValidation) {
        this.registration.documentValidation.OCRExtraction = updatedOcr;
      }
      this._kyc.appRegistration = this.registration;
      this.ocrOriginal = {
        ...this.ocrDraft
      };
      this.ocrEditing = false;
      if (this.verifyNamesEnabled && !this.manualVerificationRequested && (hadChanges || this.nameValidationState === "idle" || this.nameValidationState === "mismatch")) {
        this.nameValidationState = "running";
        this._touch();
        this._kyc.updateDocumentValidationNameValidation({
          _id: docId,
          force: hadChanges
        }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe(valRes => {
          const data = valRes?.data?.documentValidation || valRes?.data;
          if (data?._id) {
            this.registration.documentValidation = data;
          }
          if (valRes?.data?.informationValidation) {
            this.registration.informationValidation = valRes.data.informationValidation;
          }
          this._kyc.appRegistration = this.registration;
          if (data?.namesMatch === false && data?.infoValidationSupported !== false) {
            this.nameValidationState = "mismatch";
            this.busy = false;
            this._touch();
            return;
          }
          this.nameValidationState = data?.infoValidationSupported === false ? "unsupported" : "passed";
          this._dispatchPostDocumentChecks();
          this._proceedAfterOcrReview();
        });
        return;
      }
      this._dispatchPostDocumentChecks();
      this._proceedAfterOcrReview();
    });
  }
  proceedWithManualVerification() {
    if (this.busy) return;
    const docId = this.registration?.documentValidation?._id;
    this.manualVerificationRequested = true;
    if (!docId) {
      this.confirmOcrReview();
      return;
    }
    this.busy = true;
    this._touch();
    this._kyc.setDocumentValidationManualVerification({
      _id: docId,
      reason: "name_mismatch_user_proceeded",
      timeoutType: "name_validation",
      elapsedTime: 0
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe(() => {
      this.busy = false;
      this.confirmOcrReview();
    });
  }
  runNameValidation(silent = true) {
    const docId = this.registration?.documentValidation?._id;
    if (!docId || !this.verifyNamesEnabled) return;
    this.nameValidationState = "running";
    if (!silent) this._touch();
    this._kyc.updateDocumentValidationNameValidation({
      _id: docId
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe(res => {
      const data = res?.data?.documentValidation || res?.data;
      if (!data) {
        this.nameValidationState = "error";
        this._touch();
        return;
      }
      if (data._id) {
        this.registration.documentValidation = data;
      }
      if (res?.data?.informationValidation) {
        this.registration.informationValidation = res.data.informationValidation;
      }
      this._kyc.appRegistration = this.registration;
      if (data.namesMatch === false && data.infoValidationSupported !== false) {
        this.nameValidationState = "mismatch";
      } else if (data.infoValidationSupported === false) {
        this.nameValidationState = "unsupported";
      } else {
        this.nameValidationState = "passed";
      }
      this._touch();
    });
  }
  readyForBack() {
    this._startDocumentCapture("back");
  }
  continueSelfie() {
    this._push("selfie");
  }
  onSelfie(scan) {
    this._submitSelfie(scan);
  }
  tryAgain() {
    this.pending = null;
    if (this.retryTarget === "selfie") this._push("selfie");else this._startDocumentCapture("front");
  }
  selectLanguage(id) {
    this._userSelectedLang = true;
    this._transloco.setActiveLang(id);
    this.sheet = null;
    this._touch();
  }
  setMode(mode) {
    this.mode = mode;
    this.sheet = null;
    if (this.documentMethod !== "scan" && this.scanAllowed) {
      this.documentMethod = "scan";
      if (this.screen === "front" || this.screen === "back") {
        void this._openCamera(this.captureSide);
        return;
      }
    }
    this._touch();
  }
  anotherDevice() {
    this.sheet = null;
    this._enterHandoff();
  }
  redirectNow() {
    if (this._redirectTimer) {
      clearInterval(this._redirectTimer);
      this._redirectTimer = null;
    }
    if (this.registration?.status === "NEEDS_MANUAL_VERIFICATION" && this._smartLink?.hasActiveSession()) {
      const slCode = this._smartLink.getActiveSession()?.shortCode;
      if (slCode) {
        this._smartLink.reportEvent(slCode, {
          type: "IN_PROGRESS",
          step: "manual_review",
          summary: "Verification requires manual review",
          registrationToken: this._token || undefined,
          outcomeType: "kyc"
        }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe();
      }
      this._smartLink.clearActiveSession();
    } else if (this.registration?.status === "FAILED" && this._smartLink?.hasActiveSession()) {
      this._smartLink.clearActiveSession();
    }
    const token = this._token;
    const projectId = this.project?._id || this.projectId;
    if (!this.projectFlow || !token) return;
    if (this._documentStepBlocksBridge(token)) {
      this.redirectSeconds = 0;
      this._openPendingDocumentStep();
      return;
    }
    this._auth.handleRedirect(this.projectFlow, projectId, token, "onboarding", Boolean(this.project?.demoMode));
  }
  leaveBlockedCountry() {
    this.leaveProject();
  }
  _applyProject(response) {
    this.project = new app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_2__.Project({
      ...response.data,
      type: "onboarding"
    });
    this.projectFlow = this.project.getOnboardingProjectFlow() || null;
    this._kyc.setProjectData(this.project, this.projectFlow);
    this._applyDefaultLanguage(response.data?.defaultLanguage);
    if (this.projectFlow?.target === "business" && (this._rawToken || this._token)) {
      this.isRepresentativeKyc = true;
    }
    if ((0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.enrollmentClientFrom)(this.projectFlow?.enrollmentClient) !== "v2" && !this.projectFlow?.verifyStyle) {
      this._router.navigate(["/sign-up", this.projectId], {
        queryParams: this._token ? {
          token: this._token
        } : {},
        replaceUrl: true
      });
      return;
    }
    if (this.settings?.countryCode && !this._prefillCountryCode) {
      this.draft.countryCode = this.settings.countryCode;
    }
    if (!response.planCode) {
      this.busy = false;
      this.screen = "upgrade";
      this._touch();
      return;
    }
    this._syncDocumentMethod();
    this._loadCountries();
    this._checkCountry(response);
  }
  _checkCountry(response) {
    const allowed = response.data?.allowedCountries || this.project?.allowedCountries;
    if (!allowed?.length || allowed.some(country => String(country).toLowerCase() === "all")) {
      this._loadRegistrationOrStart();
      return;
    }
    this._passwordless.requestIpLocation().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe({
      next: ip => {
        if ((0,app_modules_auth_sign_up_kyc_country_restriction__WEBPACK_IMPORTED_MODULE_5__.shouldBlockCountry)(allowed, ip?.data)) {
          this.detectedCountry = ip?.data?.country || "";
          this.busy = false;
          this.screen = "countryBlocked";
          this._touch();
          return;
        }
        this._loadRegistrationOrStart();
      },
      error: () => this._loadRegistrationOrStart()
    });
  }
  _loadRegistrationOrStart() {
    if (this._rawToken && (this.projectFlow?.target === "business" || !this._token)) {
      this._http.get(`${environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiUrl}/v2/business-registrations/rep-kyc/${encodeURIComponent(this._rawToken)}`).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe({
        next: res => {
          const data = res?.data;
          if (data?.token) {
            this._setToken(data.token);
          }
          if (data?.representativesPolicy && this.projectFlow) {
            this.projectFlow.representativesPolicy = data.representativesPolicy;
          }
          if (data?.member) {
            this.isRepresentativeKyc = true;
            this.repContext = {
              memberId: data.member._id,
              fullName: data.member.fullName || `${data.member.firstName || ""} ${data.member.lastName || ""}`.trim(),
              documentType: data.member.documentType || "ID",
              documentNumber: data.member.documentNumber || "",
              role: data.member.role || "legal_representative",
              companyName: data.companyInfo?.legalName || data.companyInfo?.commercialName || "",
              country: data.companyInfo?.country || "",
              businessRegistrationId: data.businessRegistrationId
            };
            if (!this.country) {
              const companyCountry = String(data.companyInfo?.country || "").trim();
              const matchedCountry = this.countries.find(c => c.country.toLowerCase() === companyCountry.toLowerCase() || c.code?.toLowerCase() === companyCountry.toLowerCase());
              this.country = matchedCountry?.country || this.countries[0]?.country || "Colombia";
            }
            if (!this.category) {
              const docTypeUpper = String(data.member.documentType || "").toUpperCase();
              if (docTypeUpper === "PA" || docTypeUpper === "PASSPORT") {
                this.category = "passport";
              } else if (docTypeUpper === "LIC" || docTypeUpper === "LICENSE") {
                this.category = "license";
              } else {
                this.category = "government_id";
              }
            }
            this._syncCategory();
          }
          if (this._token) {
            this._kyc.getAppRegistration({
              populates: FULL_REGISTRATION_POPULATES
            }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe({
              next: regRes => {
                this.registration = regRes.data || data?.appRegistration;
                this._kyc.appRegistration = this.registration;
                this._documentFailures = this.registration?.failedDocumentValidations?.length || 0;
                this._livenessFailures = this.registration?.failedBiometricValidations?.length || 0;
                this._applyResume();
              },
              error: () => {
                if (data?.appRegistration) {
                  this.registration = data.appRegistration;
                  this._kyc.appRegistration = this.registration;
                  this._applyResume();
                  return;
                }
                this._startFresh();
              }
            });
            return;
          }
          this._startFresh();
        },
        error: err => {
          if (this._token) {
            this.isRepresentativeKyc = false;
            this._fetchRegistrationByToken();
            return;
          }
          this.isRepresentativeKyc = false;
          this._tokenLoadFailed = true;
          this.busy = false;
          this._fail(err?.error?.message || "verify.errorBody");
        }
      });
      return;
    }
    if (!this._token) {
      this._startFresh();
      return;
    }
    this._fetchRegistrationByToken();
  }
  _fetchRegistrationByToken() {
    this._kyc.getAppRegistration({
      populates: FULL_REGISTRATION_POPULATES
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe({
      next: response => {
        this._tokenLoadFailed = false;
        this.registration = response.data;
        this._kyc.appRegistration = this.registration;
        this._documentFailures = this.registration?.failedDocumentValidations?.length || 0;
        this._livenessFailures = this.registration?.failedBiometricValidations?.length || 0;
        this._applyResume();
      },
      error: error => {
        const status = Number(error?.status ?? 0);
        const isExplicitToken = Boolean(this._rawToken);
        const isStaleCachedToken = !isExplicitToken && (status === 401 || status === 404);
        if (isStaleCachedToken) {
          (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__.clearSignUpAppRegistrationToken)(this.projectId);
          this._token = "";
          localStorage.removeItem("accessToken");
          this._startFresh();
          return;
        }
        this._tokenLoadFailed = true;
        this.busy = false;
        this._fail(error?.error?.message || "verify.errorBody");
      }
    });
  }
  _startFresh() {
    const settings = this.settings;
    const screens = settings ? (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(settings) : [];
    const contactOnly = Boolean(settings && !(0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.cameraStepsAhead)(settings));
    const preCaptureScreen = this.canSkipKyc ? "kycPrompt" : "consent";
    this._seedPhoneGateway();
    this.history = [];
    this.busy = false;
    this.screen = contactOnly ? screens[0] || "signup" : this.flowOrder === "consent_first" ? preCaptureScreen : screens[0] || preCaptureScreen;
    this._touch();
  }
  _seedPhoneGateway() {
    const gateway = this.settings?.phoneGateway;
    if (gateway === "sms" || gateway === "whatsapp") {
      this.draft.phoneGateway = gateway;
      return;
    }
    this._restoreChosenPhoneGateway();
  }
  _phoneGatewayStorageKey() {
    return `verifik_otp_gateway_${this.projectId}`;
  }
  _readStoredPhoneGateway() {
    try {
      return sessionStorage.getItem(this._phoneGatewayStorageKey()) || "";
    } catch {
      return "";
    }
  }
  _persistPhoneGateway(gateway) {
    if (gateway !== "sms" && gateway !== "whatsapp") return;
    try {
      sessionStorage.setItem(this._phoneGatewayStorageKey(), gateway);
    } catch {
      // Session storage can be blocked. The in-memory choice still applies for this page.
    }
  }
  /** Keep SMS vs WhatsApp when a "both" project resumes a saved signup. */
  _restoreChosenPhoneGateway() {
    if (this.settings?.phoneGateway !== "both") return;
    const fromRecord = [this.registration?.phoneGateway, this.registration?.phoneValidation?.phoneGateway].find(value => value === "sms" || value === "whatsapp");
    const chosen = this._readStoredPhoneGateway() || fromRecord;
    if (chosen === "sms" || chosen === "whatsapp") this.draft.phoneGateway = chosen;
  }
  _activePhoneGateway() {
    return this.draft.phoneGateway === "whatsapp" ? "whatsapp" : "sms";
  }
  _applyResume() {
    const settings = this.settings;
    if (!settings) return this._fail("verify.errorBody");
    this._applyDefaultLanguage(this.registration?.language);
    if (this.registration?.reverifyMode) {
      this.reverifyMode = true;
    }
    const document = this.registration?.documentValidation;
    let screen = (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.resumeScreen)({
      currentStep: this.registration?.currentStep,
      documentFailed: document?.status === "FAILED",
      documentMismatch: this.documentMismatch,
      documentStep: settings.document,
      emailNeeded: (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.needsEmailCode)(settings, this.registration?.emailValidation?.status === "validated"),
      handoff: this.isMobileHandoff,
      hasBack: Boolean(document?.backUrl || document?.hasBackImage),
      hasBiometric: Boolean(this.registration?.biometricValidation || !this.reverifyMode && this.registration?.zelfKey?.issued),
      hasDocument: Boolean(document),
      livenessStep: settings.liveness,
      needsBack: (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.documentNeedsBack)(document?.documentCategory || this.category, document?.requiresBackSide),
      phoneNeeded: (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.needsPhoneCode)(settings, this.registration?.phoneValidation?.status === "validated"),
      requireKyc: this.requireKyc,
      status: this.registration?.status
    });
    if (screen === "kycPrompt" && (this._choseVerifyNow || this.isRepresentativeKyc)) {
      screen = "consent";
    }
    if ((screen === "consent" || screen === "kycPrompt") && this._skippedDocument && this._skippedLiveness && this.canSkipKyc) {
      this._finish("COMPLETED_WITHOUT_KYC", "skipKYC");
      return;
    }
    if ((screen === "consent" || screen === "kycPrompt") && this._agreed) {
      this._enterAfterAgree();
      return;
    }
    // If Desktop refreshes while waiting on the handoff screen (`currentStep === "instructions"`),
    // restore the handoff screen & poller on Desktop instead of jumping into desktop camera capture.
    if (!this.compact && !this.isMobileHandoff && !this.isRepresentativeKyc && this.registration?.currentStep === "instructions" && !document && !this.registration?.biometricValidation && !this.registration?.zelfKey?.issued && (screen === "ready" || screen === "selfieIntro")) {
      this._enterHandoff();
      return;
    }
    if (this.registration?.email && !this.draft.email) {
      this.draft.email = this.registration.email;
    }
    if (this.registration?.phone && !this.draft.phone) {
      this.draft.phone = this.registration.phone;
    }
    if (this.registration?.countryCode && (!this.draft.countryCode || this.draft.countryCode === app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_PHONE_COUNTRY_CODE)) {
      this.draft.countryCode = this.registration.countryCode;
    }
    if (screen === "submitted" && this._documentStepBlocksBridge(this.registration?.token || this._token)) {
      screen = "ready";
    }
    this._seedPhoneGateway();
    if (screen === "emailCode") this._sendEmailCode();
    if (screen === "phoneCode") this._sendPhoneCode();
    if (screen === "submitted" || screen === "humanId") {
      if (screen === "submitted" && !(0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.cameraStepsAhead)(settings) && this.registration?.status !== "COMPLETED_WITHOUT_KYC" && this.registration?.status !== "COMPLETED") {
        this._skippedDocument = true;
        this._skippedLiveness = true;
        this._finish("COMPLETED_WITHOUT_KYC", "skipKYC");
        return;
      }
      this._showSubmitted(this.registration?.token || this._token);
      return;
    }
    this._hydrateDocumentMeta(document);
    this._syncDocumentMethod();
    if (screen === "ocrReview") {
      this._hydrateOcrDraft();
      if (!this.documentMismatch && this.verifyNamesEnabled) {
        this.runNameValidation(true);
      }
    }
    if (screen === "back" || screen === "flip" || screen === "reviewBack") {
      this.captureSide = "back";
    }
    // When Mobile opens the handoff link (or resumes into capture), notify the backend
    // so the Desktop handoff poller immediately transitions to the "Connected to phone" progress view.
    if (this.isMobileHandoff && this.registration?._id) {
      if (screen === "ready" && this.registration.currentStep !== "document") {
        this._kyc.syncAppRegistration("document", "ONGOING").pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null)), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe();
      } else if (screen === "selfieIntro" && this.registration.currentStep !== "liveness") {
        this._kyc.syncAppRegistration("liveness", "ONGOING").pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null)), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe();
      }
    }
    const preCaptureScreen = this.canSkipKyc ? "kycPrompt" : "consent";
    const first = this.isRepresentativeKyc ? settings.document !== "skip" ? "ready" : "selfieIntro" : (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(settings)[0] || preCaptureScreen;
    if (screen === first) {
      this.history = [];
    } else if (!this.isRepresentativeKyc && screen === "consent" && this.canSkipKyc) {
      this.history = [...((0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(settings)[0] ? [(0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(settings)[0]] : []), "kycPrompt"];
    } else if (!this.isRepresentativeKyc && (screen === "ready" || screen === "selfieIntro") && !this.isMobileHandoff) {
      this.history = [...((0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(settings)[0] ? [(0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(settings)[0]] : []), ...(this.canSkipKyc ? ["kycPrompt"] : []), "consent"];
    } else {
      this.history = [first];
    }
    this.busy = false;
    this.screen = screen;
    this._touch();
  }
  _hydrateDocumentMeta(document) {
    if (!document || typeof document !== "object") return;
    if (document.country) this.country = document.country;
    if (document.documentCategory) this.category = document.documentCategory;
    if (document.inputMethod === "FILE_UPLOAD" && this.uploadAllowed) {
      this.documentMethod = "upload";
    }
    if (document.template) {
      const all = this.projectFlow?.promptTemplates ? this.projectFlow.promptTemplates() : [];
      const found = all.find(t => String(t._id || t) === String(document.template?._id || document.template));
      this.template = found || document.template;
    }
  }
  _createRegistration() {
    if (this.busy || !this.project || !this.projectFlow) return;
    this.busy = true;
    this._touch();
    const payload = this._createPayload();
    this._passwordless.createAppRegistration(payload).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe({
      next: response => {
        // stays busy until the next screen shows, so the button keeps its spinner during the follow-up request
        const token = response?.data?.token;
        this._tokenLoadFailed = false;
        this.registration = response?.data?.appRegistration;
        if (this.registration) this.registration.token = token;
        this._kyc.appRegistration = this.registration;
        this._setToken(token);
        if (token) (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__.saveSignUpAppRegistrationToken)(this.projectId, token);
        this._router.navigate(["/verify", this.projectId], {
          queryParams: {
            token
          },
          queryParamsHandling: "merge",
          replaceUrl: true
        });
      },
      error: error => {
        this.busy = false;
        this._fail(error?.error?.message || "verify.errorBody");
      }
    });
  }
  _confirmEmail() {
    if (!this.settings) return;
    this.busy = true;
    this.otpErrorKey = "";
    this._touch();
    const targetEmail = this.activeEmailTarget;
    this._afterSend(this._emailSend$, () => this._kyc.confirmEmailValidation(targetEmail, this.draft.otp)).subscribe({
      next: () => this._completeConfirmedChannel("email"),
      error: error => this._handleConfirmError("email", error)
    });
  }
  _confirmPhone() {
    this.busy = true;
    this.otpErrorKey = "";
    this._touch();
    const countryCode = this.draft.countryCode || this.registration?.countryCode || app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_PHONE_COUNTRY_CODE;
    const phone = this.draft.phone || this.registration?.phone || "";
    this._afterSend(this._phoneSend$, () => this._kyc.confirmPhoneValidation(countryCode, phone, this.draft.otp)).subscribe({
      next: () => this._completeConfirmedChannel("phone"),
      error: error => this._handleConfirmError("phone", error)
    });
  }
  _completeConfirmedChannel(channel) {
    this.draft.otp = "";
    this.otpErrorKey = "";
    this.verifiedNoticeKey = channel === "email" ? "verify.emailVerified" : "verify.phoneVerified";
    this._stopResendCountdown();
    if (channel === "email") {
      if (this.registration) {
        this.registration.emailValidation = {
          ...(this.registration.emailValidation || {}),
          status: "validated"
        };
      }
      if (this.settings && (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.needsPhoneCode)(this.settings, this.registration?.phoneValidation?.status === "validated")) {
        this._sendPhoneCode();
        this._push("phoneCode");
        return;
      }
    } else if (this.registration) {
      this.registration.phoneValidation = {
        ...(this.registration.phoneValidation || {}),
        status: "validated"
      };
    }
    this._syncContact();
  }
  _handleConfirmError(channel, error) {
    const resolution = (0,_verify_otp__WEBPACK_IMPORTED_MODULE_6__.resolveOtpConfirmError)(error);
    if (resolution.continueFlow) {
      this._recoverValidatedChannel(channel);
      return;
    }
    if (resolution.probeValidated) {
      this._recoverValidatedChannel(channel, () => this._showConfirmError(resolution));
      return;
    }
    this._showConfirmError(resolution);
  }
  _showConfirmError(resolution) {
    this.busy = false;
    if (!resolution.keepCode) this.draft.otp = "";
    this.otpErrorKey = resolution.messageKey;
    if (resolution.offerResend) {
      this.resendSecondsLeft = 0;
      this._stopResendCountdown();
    }
    this._touch();
  }
  /**
   * A repeated confirm must not start another signup. If the channel is already
   * verified, continue this registration. Otherwise show the fallback.
   */
  _recoverValidatedChannel(channel, onNotValidated) {
    this._kyc.getAppRegistration({
      populates: ["emailValidation", "phoneValidation"]
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_19__.timeout)(_verify_otp__WEBPACK_IMPORTED_MODULE_6__.OTP_CLIENT_TIMEOUT_MS), (0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null)), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe(response => {
      const reg = response?.data;
      const validated = channel === "email" ? reg?.emailValidation?.status === "validated" : reg?.phoneValidation?.status === "validated";
      if (reg && validated) {
        this.registration = {
          ...this.registration,
          ...reg,
          token: this.registration?.token || reg.token
        };
        this._kyc.appRegistration = this.registration;
        this._completeConfirmedChannel(channel);
        return;
      }
      if (onNotValidated) {
        onNotValidated();
        return;
      }
      this._completeConfirmedChannel(channel);
    });
  }
  _continueExistingRegistration() {
    const settings = this.settings;
    if (!settings || !this.registration?._id) {
      this._createRegistration();
      return;
    }
    const patch = {
      _id: this.registration._id
    };
    let changed = false;
    const email = (this.draft.email || "").trim().toLowerCase();
    const currentEmail = String(this.registration.email || "").trim().toLowerCase();
    if (settings.email && email && email !== currentEmail) {
      patch.email = email;
      patch.replaceEmail = true;
      changed = true;
      if (this.registration.emailValidation) this.registration.emailValidation = {
        status: "pending"
      };
    }
    const phone = (this.draft.phone || "").replace(/\D/g, "");
    const currentPhone = String(this.registration.phone || "").replace(/\D/g, "");
    const countryCode = this.draft.countryCode || app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_PHONE_COUNTRY_CODE;
    const gateway = this._activePhoneGateway();
    const savedGateway = this.registration.phoneGateway || this.registration.phoneValidation?.phoneGateway;
    const gatewayChanged = savedGateway === "sms" || savedGateway === "whatsapp" ? savedGateway !== gateway : false;
    if (settings.phone && phone && (phone !== currentPhone || countryCode !== this.registration.countryCode || gatewayChanged)) {
      patch.countryCode = countryCode;
      patch.phone = phone;
      patch.replacePhone = true;
      patch.phoneGateway = gateway;
      changed = true;
      if (this.registration.phoneValidation) this.registration.phoneValidation = {
        status: "pending"
      };
    }
    if (!changed) {
      this._enterPendingContactCode(false);
      return;
    }
    this.busy = true;
    this._touch();
    this._kyc.updateAppRegistration(patch).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_19__.timeout)(_verify_otp__WEBPACK_IMPORTED_MODULE_6__.OTP_CLIENT_TIMEOUT_MS), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe({
      next: res => {
        if (res?.data) {
          this.registration = {
            ...this.registration,
            ...res.data,
            token: this.registration?.token || res.data.token
          };
          this._kyc.appRegistration = this.registration;
        }
        this._enterPendingContactCode(true);
      },
      error: () => {
        this.busy = false;
        this._fail("verify.errorBody");
      }
    });
  }
  _enterPendingContactCode(forceSend) {
    const settings = this.settings;
    if (!settings) {
      this.busy = false;
      this._touch();
      return;
    }
    if ((0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.needsEmailCode)(settings, this.registration?.emailValidation?.status === "validated")) {
      if (forceSend || !this._emailSend$ || this.resendSecondsLeft <= 0) this._sendEmailCode();
      this._push("emailCode");
      return;
    }
    if ((0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.needsPhoneCode)(settings, this.registration?.phoneValidation?.status === "validated")) {
      this._restoreChosenPhoneGateway();
      if (forceSend || !this._phoneSend$ || this.resendSecondsLeft <= 0) this._sendPhoneCode();
      this._push("phoneCode");
      return;
    }
    this._syncContact();
  }
  _startResendCountdown(seconds = 120) {
    this._stopResendCountdown();
    this.resendSecondsLeft = seconds;
    this._touch();
    this._resendCountdownTimer = setInterval(() => {
      if (this.resendSecondsLeft <= 1) {
        this.resendSecondsLeft = 0;
        this._stopResendCountdown();
        this._touch();
        return;
      }
      this.resendSecondsLeft -= 1;
      this._touch();
    }, 1000);
  }
  _stopResendCountdown() {
    if (this._resendCountdownTimer) {
      clearInterval(this._resendCountdownTimer);
      this._resendCountdownTimer = null;
    }
  }
  _triggerCodeSentFeedback() {
    if (this._feedbackTimer) clearTimeout(this._feedbackTimer);
    this.codeSentFeedback = true;
    this._touch();
    this._feedbackTimer = setTimeout(() => {
      this.codeSentFeedback = false;
      this._touch();
    }, 6000);
  }
  _sendEmailCode(showFeedback = false) {
    this.editingContact = false;
    this.otpErrorKey = "";
    if (showFeedback) {
      this.resendingCode = true;
      this.codeSentFeedback = false;
      this._touch();
    }
    this._startResendCountdown(120);
    this._emailSend$ = this._rememberSend(this._kyc.sendAppRegistationEmailValidation(this.activeEmailTarget), showFeedback);
  }
  _sendPhoneCode(showFeedback = false) {
    const gateway = this._activePhoneGateway();
    this._persistPhoneGateway(gateway);
    this.editingContact = false;
    this.otpErrorKey = "";
    if (showFeedback) {
      this.resendingCode = true;
      this.codeSentFeedback = false;
      this._touch();
    }
    this._startResendCountdown(120);
    this._phoneSend$ = this._rememberSend(this._kyc.sendAppRegistrationPhoneValidation(this.draft.countryCode || this.registration?.countryCode || app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_PHONE_COUNTRY_CODE, this.draft.phone || this.registration?.phone, gateway), showFeedback);
  }
  _rememberSend(send$, showFeedback = false) {
    let failed = false;
    let failure = null;
    const remembered = send$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_19__.timeout)(_verify_otp__WEBPACK_IMPORTED_MODULE_6__.OTP_CLIENT_TIMEOUT_MS), (0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(error => {
      failed = true;
      failure = error;
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null);
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_20__.shareReplay)(1));
    remembered.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe(() => {
      this.resendingCode = false;
      if (failed) {
        const sendError = (0,_verify_otp__WEBPACK_IMPORTED_MODULE_6__.resolveOtpSendError)(failure);
        this.otpErrorKey = sendError.messageKey;
        if (sendError.offerResend) {
          this.resendSecondsLeft = 0;
          this._stopResendCountdown();
        }
        this._touch();
        return;
      }
      if (showFeedback) {
        this._triggerCodeSentFeedback();
      } else {
        this._touch();
      }
    });
    return remembered;
  }
  _afterSend(send$, confirm) {
    return (send$ || (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_21__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_19__.timeout)(_verify_otp__WEBPACK_IMPORTED_MODULE_6__.OTP_CLIENT_TIMEOUT_MS), (0,rxjs__WEBPACK_IMPORTED_MODULE_22__.switchMap)(() => confirm().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_19__.timeout)(_verify_otp__WEBPACK_IMPORTED_MODULE_6__.OTP_CLIENT_TIMEOUT_MS))));
  }
  _syncContact() {
    if (this.settings && !(0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.cameraStepsAhead)(this.settings)) {
      this._skippedDocument = true;
      this._skippedLiveness = true;
      this._finish("COMPLETED_WITHOUT_KYC", "skipKYC");
      return;
    }
    const nextPreCaptureScreen = this.canSkipKyc && !this._choseVerifyNow ? "kycPrompt" : "consent";
    this._kyc.syncAppRegistration("signUpForm", "ONGOING").subscribe({
      next: () => {
        if (this._skippedDocument && this._skippedLiveness && this.canSkipKyc) {
          this._finish("COMPLETED_WITHOUT_KYC", "skipKYC");
        } else if (this._agreed) {
          this._enterAfterAgree();
        } else {
          this._push(nextPreCaptureScreen);
        }
      },
      error: () => this._push(nextPreCaptureScreen)
    });
  }
  _enterAfterAgree() {
    const settings = this.settings;
    if (!settings) return;
    if (!(0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.cameraStepsAhead)(settings) || settings.document === "skip" && settings.liveness === "skip") {
      this._finish("COMPLETED_WITHOUT_KYC", "skipKYC");
      return;
    }
    if (!this.compact && !this.isMobileHandoff) {
      this._enterHandoff();
      return;
    }
    this._enterCapture();
  }
  _enterHandoff() {
    this.handoffPhase = (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.resolveHandoffPhase)({
      currentStep: this.registration?.currentStep === "instructions" ? undefined : this.registration?.currentStep,
      hasBiometric: Boolean(this.registration?.biometricValidation),
      hasDocument: Boolean(this.registration?.documentValidation),
      status: this.registration?.status
    });
    this.showQrOverride = false;
    if (this.screen === "loading" && !this.isRepresentativeKyc && this.settings) {
      this.history = [...((0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(this.settings)[0] ? [(0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.contactScreens)(this.settings)[0]] : []), ...(this.canSkipKyc ? ["kycPrompt"] : []), "consent"];
      this.busy = false;
      this.screen = "handoff";
      this._touch();
    } else {
      this._push("handoff");
    }
    if (this.registration?._id && (!this.registration.currentStep || this.registration.currentStep === "signUpForm" || this.registration.currentStep === "basicInformation")) {
      this._kyc.syncAppRegistration("instructions", "ONGOING").pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null)), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe();
    }
    this._startHandoffPolling();
  }
  _startHandoffPolling() {
    this._stopHandoffPolling();
    if (!this._token) return;
    if (typeof document !== "undefined") {
      document.addEventListener("visibilitychange", this._onVisibilityChange);
    }
    if (typeof window !== "undefined") {
      window.addEventListener("focus", this._onVisibilityChange);
    }
    this._handoffPollTimer = setInterval(() => {
      if (typeof document !== "undefined" && document.visibilityState === "hidden") return;
      this._pollHandoffStatus();
    }, HANDOFF_POLL_INTERVAL_MS);
  }
  _stopHandoffPolling() {
    if (this._handoffPollTimer) {
      clearInterval(this._handoffPollTimer);
      this._handoffPollTimer = null;
    }
    this._handoffPollInFlight = false;
    if (typeof document !== "undefined") {
      document.removeEventListener("visibilitychange", this._onVisibilityChange);
    }
    if (typeof window !== "undefined") {
      window.removeEventListener("focus", this._onVisibilityChange);
    }
  }
  _pollHandoffStatus() {
    if (this.screen !== "handoff" || !this._token || this._handoffPollInFlight) return;
    this._handoffPollInFlight = true;
    this._kyc.getAppRegistration({
      populates: []
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null)), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe(response => {
      this._handoffPollInFlight = false;
      const reg = response?.data;
      if (!reg || this.screen !== "handoff") return;
      const nextPhase = (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.resolveHandoffPhase)({
        currentStep: reg.currentStep === "instructions" ? undefined : reg.currentStep,
        hasBiometric: Boolean(reg.biometricValidation || !this.reverifyMode && reg.zelfKey?.issued),
        hasDocument: Boolean(reg.documentValidation),
        status: reg.status
      });
      if (nextPhase === "completed") {
        this._completeHandoffOnDesktop(reg);
        return;
      }
      if (nextPhase !== this.handoffPhase) {
        this.handoffPhase = nextPhase;
        if (nextPhase !== "qr") {
          this.showQrOverride = false;
        }
        if (this.registration) {
          this.registration.currentStep = reg.currentStep;
          this.registration.status = reg.status;
        }
        this._touch();
      }
    });
  }
  _completeHandoffOnDesktop(lightReg) {
    this._stopHandoffPolling();
    this.handoffPhase = "completed";
    this.busy = true;
    this._touch();
    this._kyc.getAppRegistration({
      populates: FULL_REGISTRATION_POPULATES
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)({
      data: lightReg
    })), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe(fullResponse => {
      const fullReg = fullResponse?.data || lightReg;
      this.registration = fullReg;
      this._kyc.appRegistration = fullReg;
      this._hydrateDocumentMeta(fullReg?.documentValidation);
      if (fullReg?.token) {
        this._showSubmitted(fullReg.token);
        return;
      }
      const terminalStatus = fullReg?.status === "FAILED" || fullReg?.status === "COMPLETED_WITHOUT_KYC" ? fullReg.status : "COMPLETED";
      this._kyc.syncAppRegistration("end", terminalStatus).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null)), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe(syncRes => {
        const finalToken = syncRes?.data?.token || fullReg?.token || this._token;
        this._showSubmitted(finalToken);
      });
    });
  }
  _enterCapture() {
    const settings = this.settings;
    if (!settings) return;
    if (settings.document !== "skip") {
      if (this.registration?._id && this.registration.currentStep !== "document") {
        this._kyc.syncAppRegistration("document", "ONGOING").pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null)), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe();
      }
      this._push("ready");
      return;
    }
    if (settings.liveness !== "skip") {
      if (this.registration?._id && this.registration.currentStep !== "liveness") {
        this._kyc.syncAppRegistration("liveness", "ONGOING").pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null)), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe();
      }
      this._push("selfieIntro");
      return;
    }
    this._finish("COMPLETED_WITHOUT_KYC", "skipKYC");
  }
  _startDocumentCapture(side) {
    this.captureSide = side;
    this.pending = null;
    this._syncDocumentMethod();
    if (this.effectiveDocumentMethod === "upload") {
      this.sheet = null;
      this._push(side);
      return;
    }
    void this._openCamera(side);
  }
  _openCamera(side) {
    var _this3 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.captureSide = side;
      _this3.pending = null;
      if (!_this3.scanAllowed && _this3.uploadAllowed) {
        _this3.documentMethod = "upload";
        _this3.sheet = null;
        _this3._push(side);
        return;
      }
      if (yield cameraAlreadyGranted()) {
        _this3.sheet = null;
        _this3._push(side);
        return;
      }
      _this3.sheet = "camera";
      _this3._touch();
    })();
  }
  _submitFront() {
    void this._postDocument(false);
  }
  _submitBack() {
    void this._postDocument(true);
  }
  _postDocument(back) {
    var _this4 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this4.busy) return;
      if (!_this4.pending) {
        console.warn("submitPhoto called without pending scan");
        return;
      }
      const template = _this4.template || _this4._resolveTemplateFromRegistration();
      const country = _this4.country || _this4.registration?.documentValidation?.country || (_this4.countries?.length ? _this4.countries[0]?.country : "") || "";
      const category = _this4.category || _this4.registration?.documentValidation?.documentCategory || (_this4.settings ? flagCategories(_this4.settings)[0] : "government_id") || "government_id";
      const promptTemplateId = template?._id || template || _this4.registration?.documentValidation?.template;
      const settings = _this4.settings;
      const failures = _this4.registration?.failedDocumentValidations?.length || _this4._documentFailures;
      if (settings && (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.attemptsRemaining)(settings.documentMaxAttempts, failures) <= 0) {
        _this4._lastFailureReason = _this4._lastFailureReason || "document_max_attempts_exceeded";
        _this4._lastFailureStep = "document";
        _this4._finish("FAILED", "end");
        return;
      }
      _this4.busy = true;
      _this4._touch();
      if (!back && !_this4.pending.face && !_this4.frontDocumentFace && _this4.pending.rawImage) {
        try {
          const extractedFace = yield _this4._extractFaceFromRaw(_this4.pending.rawImage);
          if (extractedFace) {
            _this4.pending.face = extractedFace;
            _this4.frontDocumentFace = extractedFace;
          }
        } catch (e) {
          console.warn("Document face extraction skipped:", e);
        }
      }
      // The compare step needs the portrait cropped from the front of the ID. If the crop could not be made, ask for a
      // retake first (same UX as the "no face found in the ID document" error) instead of sending a scan that can only
      // end in manual review or a 404 from /face-recognition/compare/app-registration.
      if ((0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.shouldRetakeForMissingDocumentFace)({
        side: back ? "back" : "front",
        hasFace: Boolean(_this4.pending.face || _this4.frontDocumentFace),
        retakesUsed: _this4._documentFaceRetakes,
        attemptsLeft: (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.attemptsRemaining)(settings?.documentMaxAttempts || 3, failures)
      })) {
        _this4._documentFaceRetakes += 1;
        _this4._failAttempt("document", {
          message: "face_not_found"
        });
        return;
      }
      const base64Image = _this4.pending.base64Image || _this4.pending.rawImage?.replace(/^data:.*;base64,/, "");
      const body = {
        category,
        country,
        force: Boolean(_this4.registration?.documentValidation) || failures > 0 || _this4.reverifyMode,
        inputMethod: _this4.pending.inputMethod || "FILE_UPLOAD"
      };
      if (promptTemplateId) {
        body.promptTemplate = promptTemplateId;
      }
      if (back) {
        body.backImage = base64Image;
        if (_this4.settings?.colombianBarcodeValidation) {
          body.colombianBarcodeValidation = true;
        }
        if (_this4.pending.barcodeReadAttempts) body.barcodeReadAttempts = _this4.pending.barcodeReadAttempts;
      } else {
        _this4.frontDocumentImage = _this4.pending.rawImage || (base64Image ? `data:image/jpeg;base64,${base64Image}` : null);
        if (_this4.pending.face) _this4.frontDocumentFace = _this4.pending.face;
        body.image = base64Image;
        body.documentFace = _this4.pending.face || _this4.frontDocumentFace;
      }
      _this4._kyc.createDocumentValidation(body).subscribe({
        next: response => _this4._afterDocument(response, back),
        error: err => _this4._failAttempt("document", err)
      });
    })();
  }
  _resolveTemplateFromRegistration() {
    const docTemplate = this.registration?.documentValidation?.template;
    if (docTemplate) {
      const all = this.projectFlow?.promptTemplates ? this.projectFlow.promptTemplates() : [];
      const found = all.find(t => String(t._id || t) === String(docTemplate?._id || docTemplate));
      if (found) return found;
      return docTemplate;
    }
    if (this.templates?.length) return this.templates[0];
    const all = this.projectFlow?.promptTemplates ? this.projectFlow.promptTemplates() : [];
    if (all.length) return all[0];
    return null;
  }
  _afterDocument(response, back) {
    this.busy = false;
    const document = response?.data?.documentValidation;
    this.registration = this.registration || {};
    this.registration.documentValidation = document || this.registration.documentValidation;
    if (response?.data?.appRegistration?.informationValidation) {
      this.registration.informationValidation = response.data.appRegistration.informationValidation;
    }
    if (response?.data?.documentFace || response?.data?.appRegistration?.documentFace) {
      this.registration.documentFace = response.data.documentFace || response.data.appRegistration.documentFace;
    } else if (!back && (this.pending?.face || this.frontDocumentFace)) {
      this.registration.documentFace = {
        base64: this.pending?.face || this.frontDocumentFace
      };
    }
    this._kyc.appRegistration = this.registration;
    if (document?.status === "FAILED") {
      this._failAttempt("document");
      return;
    }
    // If the scanned front document does not match the requested document type/country,
    // open OCR Review immediately so the user isn't forced to scan the back of the wrong ID.
    if (!back && this.documentMismatch) {
      this.pending = null;
      this._openOcrReview();
      return;
    }
    const needsBack = (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.documentNeedsBack)(this.category, this.template?.requiresBackSide ?? document?.requiresBackSide);
    if (!back && needsBack) {
      this.pending = null;
      this._push("flip");
      return;
    }
    this.pending = null;
    this._openOcrReview();
  }
  _openOcrReview() {
    this._hydrateOcrDraft();
    this.ocrEditing = false;
    this.nameValidationState = "idle";
    this.manualVerificationRequested = false;
    this._push("ocrReview");
    if (!this.documentMismatch && this.verifyNamesEnabled) {
      this.runNameValidation(true);
    }
  }
  _proceedAfterOcrReview() {
    if (this.settings?.liveness !== "skip") {
      this._kyc.syncAppRegistration("liveness", "ONGOING").pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe(() => {
        this._push("selfieIntro");
      });
      return;
    }
    this._finish("COMPLETED", "end");
  }
  _dispatchPostDocumentChecks() {
    if (this.verifyCriminalHistoryEnabled) {
      this._kyc.dispatchBackgroundChecks().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe();
    }
    if (this.zeroKnowledgeEnabled) {
      this._kyc.createZkProof().pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe();
    }
  }
  _hydrateOcrDraft() {
    const rawOcr = this.registration?.documentValidation?.OCRExtraction || {};
    const doc = this.registration?.documentValidation || {};
    const preferredFields = [{
      key: "firstName",
      labelKey: "verify.ocrFieldFirstName",
      fallbackLabel: "First name"
    }, {
      key: "lastName",
      labelKey: "verify.ocrFieldLastName",
      fallbackLabel: "Last name"
    }, {
      key: "fullName",
      labelKey: "verify.ocrFieldFullName",
      fallbackLabel: "Full name"
    }, {
      key: "documentNumber",
      labelKey: "verify.ocrFieldDocumentNumber",
      fallbackLabel: "Document number"
    }, {
      key: "documentType",
      labelKey: "verify.ocrFieldDocumentType",
      fallbackLabel: "Document type"
    }, {
      key: "dateOfBirth",
      labelKey: "verify.ocrFieldDateOfBirth",
      fallbackLabel: "Date of birth"
    }, {
      key: "expirationDate",
      labelKey: "verify.ocrFieldExpirationDate",
      fallbackLabel: "Expiration date"
    }, {
      key: "expeditionDate",
      labelKey: "verify.ocrFieldExpeditionDate",
      fallbackLabel: "Issue date"
    }, {
      key: "dateOfIssue",
      labelKey: "verify.ocrFieldDateOfIssue",
      fallbackLabel: "Issue date"
    }, {
      key: "nationality",
      labelKey: "verify.ocrFieldNationality",
      fallbackLabel: "Nationality"
    }, {
      key: "country",
      labelKey: "verify.ocrFieldCountry",
      fallbackLabel: "Country"
    }, {
      key: "gender",
      labelKey: "verify.ocrFieldGender",
      fallbackLabel: "Sex / Gender"
    }, {
      key: "sex",
      labelKey: "verify.ocrFieldGender",
      fallbackLabel: "Sex / Gender"
    }, {
      key: "placeOfBirth",
      labelKey: "verify.ocrFieldPlaceOfBirth",
      fallbackLabel: "Place of birth"
    }, {
      key: "expeditionPlace",
      labelKey: "verify.ocrFieldExpeditionPlace",
      fallbackLabel: "Place of issue"
    }, {
      key: "address",
      labelKey: "verify.ocrFieldAddress",
      fallbackLabel: "Address"
    }, {
      key: "MRZ",
      labelKey: "verify.ocrFieldMrz",
      fallbackLabel: "MRZ"
    }];
    const ignoredKeys = new Set(["documentClassification", "barcodeValidation", "raw", "_id", "id", "status", "confidence", "isMatch"]);
    const draft = {};
    const fields = [];
    const seen = new Set();
    for (const item of preferredFields) {
      const val = rawOcr[item.key];
      if (val !== undefined && val !== null && typeof val !== "object" && String(val).trim() !== "") {
        draft[item.key] = String(val).trim();
        fields.push(item);
        seen.add(item.key);
      }
    }
    for (const [key, val] of Object.entries(rawOcr)) {
      if (seen.has(key) || ignoredKeys.has(key)) continue;
      if (val === undefined || val === null || typeof val === "object") continue;
      const str = String(val).trim();
      if (!str) continue;
      draft[key] = str;
      fields.push({
        key,
        labelKey: "",
        fallbackLabel: humanizeOcrKey(key)
      });
      seen.add(key);
    }
    // Ensure core identity fields are always present so the user can review or fill them
    const coreDefaults = [{
      key: "firstName",
      labelKey: "verify.ocrFieldFirstName",
      fallbackLabel: "First name",
      fallbackValue: rawOcr.firstName || ""
    }, {
      key: "lastName",
      labelKey: "verify.ocrFieldLastName",
      fallbackLabel: "Last name",
      fallbackValue: rawOcr.lastName || ""
    }, {
      key: "documentNumber",
      labelKey: "verify.ocrFieldDocumentNumber",
      fallbackLabel: "Document number",
      fallbackValue: rawOcr.documentNumber || doc.documentNumber || ""
    }, {
      key: "documentType",
      labelKey: "verify.ocrFieldDocumentType",
      fallbackLabel: "Document type",
      fallbackValue: rawOcr.documentType || doc.documentType || ""
    }];
    if (fields.length === 0) {
      for (const core of coreDefaults) {
        draft[core.key] = String(core.fallbackValue || "").trim();
        fields.push({
          key: core.key,
          labelKey: core.labelKey,
          fallbackLabel: core.fallbackLabel
        });
      }
    } else {
      for (const core of coreDefaults) {
        if (!seen.has(core.key) && core.fallbackValue) {
          draft[core.key] = String(core.fallbackValue).trim();
          fields.unshift({
            key: core.key,
            labelKey: core.labelKey,
            fallbackLabel: core.fallbackLabel
          });
          seen.add(core.key);
        }
      }
    }
    this.ocrFields = fields;
    this.ocrDraft = {
      ...draft
    };
    this.ocrOriginal = {
      ...draft
    };
  }
  _isFaceModelLoaded() {
    return Boolean(this._demo.useSsdMobilenetv1 && _vladmandic_face_api__WEBPACK_IMPORTED_MODULE_23__.nets.ssdMobilenetv1?.isLoaded || !this._demo.useSsdMobilenetv1 && _vladmandic_face_api__WEBPACK_IMPORTED_MODULE_23__.nets.tinyFaceDetector?.isLoaded);
  }
  _extractFaceFromRaw(rawImage) {
    var _this5 = this;
    return (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        if (!_this5._isFaceModelLoaded()) {
          yield _this5._demo.loadModels().catch(() => {});
        }
        if (!_this5._isFaceModelLoaded()) {
          return undefined;
        }
        const img = yield loadHtmlImage(rawImage);
        const detections = yield _vladmandic_face_api__WEBPACK_IMPORTED_MODULE_23__.detectAllFaces(img, _this5._demo.faceEngine);
        if (!detections?.length) return undefined;
        const found = _this5._demo.findBiggestFace(detections);
        const box = found?.alignedRect?.box || found?.detection?.box || found?.box;
        if (!box) return undefined;
        const canvas = document.createElement("canvas");
        const cropped = _this5._demo.cutFaceIdCard(img, box, canvas);
        return String(cropped || "").replace(/^data:.*;base64,/, "") || undefined;
      } catch (err) {
        console.warn("Could not extract face from document:", err);
        return undefined;
      }
    })();
  }
  _submitSelfie(scan) {
    const settings = this.settings;
    const failures = this.registration?.failedBiometricValidations?.length || this._livenessFailures;
    if (settings && (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.attemptsRemaining)(settings.livenessMaxAttempts, failures) <= 0) {
      this._lastFailureReason = this._lastFailureReason || "liveness_max_attempts_exceeded";
      this._lastFailureStep = "liveness";
      this._finish("FAILED", "end");
      return;
    }
    if (this.settings?.humanAuthn) {
      this._createHumanId(scan);
      return;
    }
    this.busy = true;
    this.selfieImage = scan.rawImage || (scan.face ? `data:image/jpeg;base64,${scan.face}` : scan.base64Image ? `data:image/jpeg;base64,${scan.base64Image}` : null);
    this.selfiePhase = "liveness";
    this._touch();
    this._kyc.createBiometricValidation({
      force: Boolean(this.registration?.biometricValidation) || this.reverifyMode,
      image: scan.face || scan.base64Image,
      os: this._demo.detectOS()
    }).subscribe({
      next: response => {
        this.registration.biometricValidation = response?.data?.biometricValidation;
        this.registration.person = response?.data?.person;
        this.registration.livenessScore = response?.data?.biometricValidation?.livenessScore;
        this._kyc.appRegistration = this.registration;
        if (this.registration.biometricValidation?.status === "failed") {
          this._failAttempt("liveness", {
            failureReason: this.registration.biometricValidation.failedReason
          });
          return;
        }
        if (this.registration.documentValidation) {
          this._compareAndFinish();
          return;
        }
        this._finish(this._score(), "end");
      },
      error: err => this._failAttempt("liveness", err)
    });
  }
  /**
   * HumanAuthn: the selfie goes straight to the HumanID encryption (which also checks liveness).
   * Nothing is stored as a biometric record, and the result is only kept in memory for the final screen.
   */
  _createHumanId(scan) {
    const faceBase64 = scan.face || scan.base64Image || "";
    this.busy = true;
    this.selfiePhase = "liveness";
    this._touch();
    this._kyc.createHumanId({
      faceBase64,
      os: this._demo.detectOS()
    }).subscribe({
      next: response => {
        const data = response?.data || {};
        const outputFormat = this.settings?.humanAuthn?.outputFormat || "string";
        const value = outputFormat === "qrCode" ? data.humanIDQR || data.zelfQR || "" : data.humanID || "";
        if (!value) {
          this._failAttempt("liveness", {
            error: {
              message: "humanId_missing"
            }
          });
          return;
        }
        this.humanId = {
          outputFormat,
          storage: this.settings?.humanAuthn?.storage || "ipfs",
          value,
          ipfsReference: data.ipfs?.IpfsHash || data.ipfs?.cid || data.ipfs?.url || ""
        };
        this.selfieImage = null;
        this._finish("COMPLETED", "end");
      },
      error: err => this._failAttempt("liveness", err)
    });
  }
  _compareAndFinish() {
    this.selfiePhase = "compare";
    this._touch();
    this._kyc.compareFaces().subscribe({
      next: response => {
        this.registration.compareFaceVerification = response?.data?.compareFaceVerification;
        this._kyc.appRegistration = this.registration;
        this._finish(this._score(), "end");
      },
      error: err => {
        const parsed = parseApiError(err);
        this._lastFailureReason = parsed.reason && parsed.reason !== "unknown" ? parsed.reason : "face_compare_failed";
        this._lastFailureStep = "compare";
        this._finish("FAILED", "end");
      }
    });
  }
  _score() {
    const settings = this.settings;
    const compare = this.registration?.compareFaceVerification;
    const effectiveCompareMin = compare?.result?.compare_min_score != null ? (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.calibrateArcFaceCompareThreshold)(compare.result.compare_min_score, _verify_flow__WEBPACK_IMPORTED_MODULE_7__.DEFAULT_ARCFACE_COMPARE_MIN_SCORE) : settings?.compareMinScore || _verify_flow__WEBPACK_IMPORTED_MODULE_7__.DEFAULT_ARCFACE_COMPARE_MIN_SCORE;
    return (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.completionStatus)({
      compareMinScore: effectiveCompareMin,
      comparePassed: compare?.result?.passed,
      compareScore: compare?.result?.score,
      documentSkipped: Boolean(this._skippedDocument || settings?.document === "skip"),
      hasCompare: Boolean(compare),
      livenessMinScore: settings?.livenessMinScore || 0.65,
      livenessScore: this.registration?.biometricValidation?.livenessScore,
      livenessSkipped: Boolean(this._skippedLiveness || settings?.liveness === "skip"),
      livenessStatus: this.registration?.biometricValidation?.status
    });
  }
  _failAttempt(kind, error) {
    this.busy = false;
    this.selfiePhase = "idle";
    this.selfieDone$.next();
    const settings = this.settings;
    const parsed = parseApiError(error);
    if (parsed.reason === "human_id_already_issued") {
      this._showSubmitted(this._token);
      return;
    }
    // Retryable anti-spoofing / face-compare rejections should prompt recapture (up to attemptLimit)
    const isRetryableVerificationFailure = parsed.reason === "document_liveness_failed" || parsed.reason === "face_compare_failed";
    // Unrecoverable identity conflicts or fatal account/billing errors
    if (!isRetryableVerificationFailure && (parsed.kind === "conflict" || parsed.kind === "billing" || parsed.reason.includes("linked_to_another") || parsed.reason.includes("already_set") || parsed.reason.includes("duplicated_person") || parsed.reason === "insufficient_credits" || parsed.reason === "reverify_document_mismatch" || parsed.reason === "existing_document_validation_with_document_number")) {
      this._reportSmartLinkFailure(parsed.reason || "verification_error", kind);
      this.errorTitleKey = parsed.kind === "conflict" ? "errors.conflict" : "verify.errorTitle";
      this.errorKey = parsed.reason.includes(".") ? parsed.reason : `errors.${parsed.reason}`;
      this.screen = "error";
      this._touch();
      return;
    }
    if (kind === "document") this._documentFailures += 1;else this._livenessFailures += 1;
    this._lastFailureReason = parsed.reason && parsed.reason !== "unknown" ? parsed.reason : `${kind}_failed`;
    this._lastFailureStep = kind;
    const remaining = kind === "document" ? (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.attemptsRemaining)(settings?.documentMaxAttempts || 3, this._documentFailures) : (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.attemptsRemaining)(settings?.livenessMaxAttempts || 3, this._livenessFailures);
    if (remaining <= 0) {
      this._finish("FAILED", "end");
      return;
    }
    this.retryAttemptsRemaining = remaining;
    this.retryTarget = kind === "document" ? "front" : "selfie";
    this.captureSide = "front";
    if (kind === "liveness") {
      this.retryTitleKey = "verify.retryTitle";
      this.retryBodyKey = this._mapBiometricReason(parsed.reason);
    } else {
      this.retryTitleKey = "verify.retryTitle";
      this.retryBodyKey = this._mapDocumentReason(parsed.reason);
    }
    this._push("retry");
  }
  _finish(status, step) {
    this.busy = true;
    if (this.selfiePhase !== "idle") this.selfiePhase = "finishing";
    this.sheet = null;
    this._touch();
    if (status === "FAILED") {
      const compare = this.registration?.compareFaceVerification;
      const biometric = this.registration?.biometricValidation;
      const reason = compare?.result?.passed === false ? "face_mismatch" : biometric?.status === "failed" ? biometric?.failedReason || "liveness_failed" : this._lastFailureReason || "verification_failed";
      const failStep = compare?.result?.passed === false ? "compare" : this._lastFailureStep || "verify";
      this._reportSmartLinkFailure(reason, failStep);
    }
    const completeRepIfApplicable = finalToken => {
      const repLookupToken = this._rawToken || finalToken;
      if (this.isRepresentativeKyc && repLookupToken && status !== "FAILED") {
        this._http.post(`${environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.apiUrl}/v2/business-registrations/rep-kyc/${encodeURIComponent(repLookupToken)}/complete`, {
          status
        }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe(() => {
          this._showSubmitted(finalToken);
        });
        return;
      }
      this._showSubmitted(finalToken);
    };
    this._kyc.syncAppRegistration(step, status).subscribe({
      next: response => {
        const token = response?.data?.token || this._token;
        if (this.registration) {
          this.registration.status = response?.data?.appRegistration?.status || status;
          this.registration.currentStep = step;
        }
        this._setToken(token);
        if (status === "FAILED" && this._passwordless.isVerifikProject) {
          this._kyc.submitKycApprovalRequest().subscribe({
            error: () => undefined
          });
        }
        completeRepIfApplicable(token);
      },
      error: () => {
        if (this.registration) {
          this.registration.status = status;
          this.registration.currentStep = step;
        }
        completeRepIfApplicable(this._token);
      }
    });
  }
  _showSubmitted(token) {
    this._stopHandoffPolling();
    this.busy = false;
    this.selfiePhase = "idle";
    this.selfieDone$.next();
    this._setToken(token);
    if (this._documentStepBlocksBridge(token)) {
      this.redirectSeconds = 0;
      this._openPendingDocumentStep();
      return;
    }
    this.history.push(this.screen);
    this.screen = (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.finalScreen)(this.settings);
    if (this._redirectTimer) {
      clearInterval(this._redirectTimer);
      this._redirectTimer = null;
    }
    // The HumanID is shown once: wait for the user to copy it instead of redirecting away.
    if (this.screen === "humanId") {
      this.redirectSeconds = 0;
      this._touch();
      return;
    }
    if (this.registration?.status === "NEEDS_MANUAL_VERIFICATION" && this._smartLink?.hasActiveSession()) {
      const slCode = this._smartLink.getActiveSession()?.shortCode;
      if (slCode) {
        this._smartLink.reportEvent(slCode, {
          type: "IN_PROGRESS",
          step: "manual_review",
          summary: "Verification requires manual review",
          registrationToken: this._token || undefined,
          outcomeType: "kyc"
        }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe();
      }
      this._smartLink.clearActiveSession();
      if (!this.projectFlow?.integrations?.redirectUrl) {
        this.redirectSeconds = 0;
        this._touch();
        return;
      }
    }
    if (this.isMobileHandoff || this.hasReturnTo) {
      this.redirectSeconds = 0;
      this._touch();
      return;
    }
    this.redirectSeconds = 7;
    this._touch();
    this._redirectTimer = setInterval(() => {
      this.redirectSeconds -= 1;
      if (this.redirectSeconds <= 0) {
        clearInterval(this._redirectTimer);
        this._redirectTimer = null;
        this.redirectNow();
      } else {
        this._touch();
      }
    }, 1000);
  }
  _push(screen) {
    if (this.screen === "handoff" && screen !== "handoff") {
      this._stopHandoffPolling();
    }
    if (this.screen !== screen && this.screen !== "loading") this.history.push(this.screen);
    this.screen = screen;
    this.sheet = null;
    this.busy = false;
    this.selfiePhase = "idle";
    if (screen !== "error" && screen !== "retry") {
      this.errorKey = "";
      this.errorTitleKey = "verify.errorTitle";
      this.retryBodyKey = "verify.retryBody";
    }
    this._touch();
  }
  _fail(key, titleKey) {
    this.busy = false;
    this.errorTitleKey = titleKey || "verify.errorTitle";
    this.errorKey = key;
    this.screen = "error";
    this._touch();
  }
  _createPayload() {
    const settings = this.settings;
    const cached = !this._location && localStorage.getItem("appLocation") ? JSON.parse(localStorage.getItem("appLocation") || "null") : this._location;
    const payload = {
      language: this.activeLang,
      location: cached || {
        type: "browser"
      },
      project: this.project?._id,
      projectFlow: this.projectFlow?._id
    };
    if (settings?.fullName && this.draft.fullName) payload.fullName = this.draft.fullName.trim();
    if (settings?.firstName && this.draft.firstName) payload.firstName = this.draft.firstName.trim();
    if (settings?.lastName && this.draft.lastName) payload.lastName = this.draft.lastName.trim();
    if (settings?.email && this.draft.email) payload.email = this.draft.email.trim();
    if (settings?.phone && this.draft.phone) {
      payload.countryCode = this.draft.countryCode || app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_PHONE_COUNTRY_CODE;
      payload.phone = this.draft.phone.replace(/\D/g, "");
      payload.phoneGateway = this._activePhoneGateway();
      this._persistPhoneGateway(payload.phoneGateway);
    }
    if ((settings?.showTerms || settings?.showPrivacy) && this.draft.agreements) payload.agreements = true;
    const extraFields = settings?.additionalFields || [];
    if (extraFields.includes("gender") && this.draft.gender) payload.gender = this.draft.gender.trim();
    if (extraFields.includes("dateOfBirth") && this.draft.dateOfBirth) payload.dateOfBirth = this.draft.dateOfBirth.trim();
    if (extraFields.includes("age") && this.draft.age) payload.age = Number(this.draft.age);
    if (extraFields.includes("address")) {
      if (this.draft.addressLine1) payload.addressLine1 = this.draft.addressLine1.trim();
      if (this.draft.addressLine2) payload.addressLine2 = this.draft.addressLine2.trim();
      if (this.draft.city) payload.city = this.draft.city.trim();
      if (this.draft.state) payload.state = this.draft.state.trim();
    }
    if (extraFields.includes("postalCode") && this.draft.postalCode) payload.postalCode = this.draft.postalCode.trim();
    if (extraFields.includes("country") && this.draft.country) payload.country = this.draft.country.trim();
    const device = this._device;
    if (device) {
      payload.deviceInformation = {
        colorDepth: device.colorDepth,
        deviceMemory: device.deviceMemory,
        devicePixelRatio: device.devicePixelRatio,
        hardwareConcurrency: device.hardwareConcurrency,
        innerHeight: device.innerHeight,
        innerWidth: device.innerWidth,
        isDesktop: device.isDesktop,
        isMobile: device.isMobile,
        isTablet: device.isTablet,
        maxTouchPoints: device.maxTouchPoints,
        operatingSystem: device.operatingSystem,
        outerHeight: device.outerHeight,
        outerWidth: device.outerWidth,
        pixelDepth: device.pixelDepth,
        screenAvailableResolution: device.screenAvailableResolution,
        screenResolution: device.screenResolution,
        touchSupported: device.touchSupported
      };
      payload.browserInformation = {
        browserName: device.browserName,
        browserVersion: device.browserVersion,
        connectionDownlink: device.connectionDownlink,
        connectionEffectiveType: device.connectionEffectiveType,
        connectionRtt: device.connectionRtt,
        cookiesEnabled: device.cookiesEnabled,
        geolocationSupported: device.geolocationSupported,
        javaEnabled: device.javaEnabled,
        language: device.language,
        languages: device.languages,
        onLine: device.onLine,
        onlineStatus: device.onlineStatus,
        prefersDarkMode: device.prefersDarkMode,
        prefersReducedMotion: device.prefersReducedMotion,
        timezoneOffset: device.timezoneOffset,
        userAgent: device.userAgent,
        userAgentData: device.userAgentData
      };
    }
    if (this._smartLink?.getVerifiedContactToken()) {
      payload.smartLinkVerifiedContactToken = this._smartLink.getVerifiedContactToken();
    }
    return payload;
  }
  _loadCountries() {
    const flowNames = (this.projectFlow?.allowedCountries() || []).filter(country => country);
    const projectNames = Array.isArray(this.project?.allowedCountries) ? this.project.allowedCountries.filter(c => c && c.toLowerCase() !== "all") : [];
    const names = flowNames.length ? flowNames : projectNames;
    const options = names.length ? this._countries.findAllowedCountryOptions(names) : this._countries.countries;
    this.countries = options.filter(option => option.country && option.country.toLowerCase() !== "all");
  }
  _syncDocumentMethod() {
    if (!this.scanAllowed && this.uploadAllowed) {
      this.documentMethod = "upload";
    } else if (this.scanAllowed && !this.uploadAllowed) {
      this.documentMethod = "scan";
    }
  }
  _syncCategory() {
    if (this.categories.length === 1) this.category = this.categories[0];
    this._syncTemplate();
  }
  _syncTemplate() {
    if (this.templates.length >= 1) {
      if (this.repContext?.documentType) {
        const targetCode = this.repContext.documentType.trim().toUpperCase();
        const matchedByCode = this.templates.find(t => String(t.documentType?.code || "").toUpperCase() === targetCode);
        if (matchedByCode) {
          this.template = matchedByCode;
          return;
        }
      }
      this.template = this.templates[0];
    } else if (this.country && this.category) {
      this.template = {
        _id: `fallback_${this.category}_${this.country.toLowerCase().replace(/\s+/g, "_")}`,
        name: this.category === "government_id" ? "National Identity Document" : this.category === "passport" ? "Passport" : "Driver's License",
        country: this.country,
        documentCategory: this.category,
        requiresBackSide: this.category === "government_id",
        system: true,
        active: true
      };
    }
  }
  _documentStepBlocksBridge(token) {
    const document = this.registration?.documentValidation;
    return (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.shouldHoldOnboardingBridgeRedirect)({
      currentStep: this.registration?.currentStep,
      documentFailed: document?.status === "FAILED",
      documentStep: this.settings?.document,
      hasDocument: Boolean(document),
      requireKyc: this.requireKyc,
      status: this.registration?.status,
      unfinishedRegistrationToken: (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__.isUnfinishedAppRegistrationToken)(token)
    });
  }
  _openPendingDocumentStep() {
    const target = this.settings?.document && this.settings.document !== "skip" ? "ready" : "consent";
    if (this.screen === target) {
      this._touch();
      return;
    }
    if (this.screen !== "loading") this.history.push(this.screen);
    this.history = this.history.filter(screen => screen !== "submitted" && screen !== "humanId");
    this.screen = target;
    this.sheet = null;
    this.busy = false;
    this.selfiePhase = "idle";
    this._touch();
  }
  _setToken(token) {
    if (!token) return;
    this._token = token;
    localStorage.setItem("accessToken", token);
  }
  _clearStaleRegistrationToken() {
    const previousToken = this._token;
    if (this.projectId) {
      (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__.clearSignUpAppRegistrationToken)(this.projectId);
    }
    (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__.clearAccessTokenIfAppRegistrationSession)();
    try {
      if (previousToken && localStorage.getItem("accessToken") === previousToken) {
        localStorage.removeItem("accessToken");
      }
    } catch {}
    this._token = "";
    this._rawToken = "";
    this._tokenLoadFailed = false;
    this.registration = null;
    this._kyc.appRegistration = null;
    this.isRepresentativeKyc = false;
    this.repContext = null;
    this._key = this.projectFlow ? `${this.projectId}:` : "";
    this._stripTokenFromUrl();
  }
  _stripTokenFromUrl() {
    if (typeof window !== "undefined" && window.history?.replaceState) {
      try {
        const cleanParams = new URLSearchParams(window.location.search);
        const hadToken = cleanParams.has("token");
        const currentState = window.history.state;
        const hasRedeemedToken = Boolean(currentState && typeof currentState === "object" && "kybRedeemedToken" in currentState);
        if (hadToken || hasRedeemedToken) {
          cleanParams.delete("token");
          const nextState = hasRedeemedToken && currentState && typeof currentState === "object" ? {
            ...currentState,
            kybRedeemedToken: undefined
          } : currentState;
          const qs = cleanParams.toString();
          window.history.replaceState(nextState, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash || ""}`);
        }
      } catch {}
    }
    if (this.projectId && this._router?.navigate) {
      try {
        void this._router.navigate(["/verify", this.projectId], {
          queryParams: {
            token: null
          },
          queryParamsHandling: "merge",
          replaceUrl: true
        });
      } catch {}
    }
  }
  _watchLocation() {
    var _this6 = this;
    this._demo.getLocation();
    this._demo.geoLocation$.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_21__.take)(1), (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.takeUntil)(this._destroy$)).subscribe( /*#__PURE__*/function () {
      var _ref = (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* (response) {
        if (!response?.lat) return;
        const location = yield _this6._demo.extractLocationFromLatLng(response.lat, response.lng);
        if (!location) return;
        location.os = _this6._device?.platform;
        location.type = "browser";
        location.countryCode = _this6._countries.findCountryCodeByName(location.country) || _this6.draft.countryCode;
        _this6._location = location;
        if (location.countryCode && !_this6._prefillCountryCode) _this6.draft.countryCode = location.countryCode;
        _this6._touch();
      });
      return function (_x) {
        return _ref.apply(this, arguments);
      };
    }());
  }
  _applyPrefill(prefill) {
    if (!prefill) return;
    const email = (prefill.email || "").trim();
    if (email && !this.draft.email.trim()) {
      this.draft.email = email;
    }
    const rawCountryCode = (prefill.countryCode || "").trim();
    const normalizedCountryCode = rawCountryCode ? rawCountryCode.startsWith("+") ? rawCountryCode : `+${rawCountryCode.replace(/^\+/, "")}` : "";
    if (normalizedCountryCode && !this._prefillCountryCode) {
      this._prefillCountryCode = normalizedCountryCode;
      if (!this.draft.countryCode || this.draft.countryCode === app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_PHONE_COUNTRY_CODE || this.draft.countryCode === this.settings?.countryCode) {
        this.draft.countryCode = normalizedCountryCode;
      }
    }
    let phone = (prefill.phone || "").trim();
    if (phone && !this.draft.phone.trim()) {
      if (!normalizedCountryCode && phone.startsWith("+")) {
        const detected = this._detectDialCode(phone);
        if (detected) {
          this._prefillCountryCode = detected.code;
          this.draft.countryCode = detected.code;
          phone = detected.national;
        }
      } else if (normalizedCountryCode && phone.startsWith(normalizedCountryCode)) {
        phone = phone.slice(normalizedCountryCode.length).trim();
      }
      this.draft.phone = phone;
    }
    const fullName = (prefill.fullName || "").trim();
    if (fullName) {
      if (!this.draft.fullName.trim()) {
        this.draft.fullName = fullName;
      }
      if (!this.draft.firstName.trim() && !this.draft.lastName.trim()) {
        const parts = fullName.split(/\s+/);
        this.draft.firstName = parts[0] || "";
        this.draft.lastName = parts.slice(1).join(" ");
      }
    }
  }
  _detectDialCode(rawPhone) {
    const cleaned = rawPhone.trim();
    if (!cleaned.startsWith("+")) return null;
    const codes = Array.from(new Set(this._countries.countryCodes.map(c => c.code))).sort((a, b) => b.length - a.length);
    const digitsOnly = `+${cleaned.slice(1).replace(/[^\d]/g, "")}`;
    for (const code of codes) {
      if (digitsOnly.startsWith(code) && digitsOnly.length > code.length) {
        const escaped = code.replace("+", "\\+");
        const national = cleaned.replace(new RegExp(`^${escaped}[\\s\\-]*`), "").trim();
        return {
          code,
          national
        };
      }
    }
    return null;
  }
  _reportSmartLinkFailure(reason, step) {
    if (this._reportedTerminalFailure) return;
    const shortCode = this._smartLink?.getActiveSession()?.shortCode;
    if (!shortCode || !this._smartLink) return;
    this._reportedTerminalFailure = true;
    this._smartLink.reportEvent(shortCode, {
      type: "FAILED",
      reason: reason || "verification_failed",
      step: step || "verify"
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_17__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_18__.of)(null))).subscribe();
  }
  _emptyDraft() {
    return {
      addressLine1: "",
      addressLine2: "",
      age: "",
      agreements: false,
      city: "",
      country: "",
      countryCode: app_core_constants_phone_defaults__WEBPACK_IMPORTED_MODULE_3__.DEFAULT_PHONE_COUNTRY_CODE,
      dateOfBirth: "",
      email: "",
      firstName: "",
      fullName: "",
      gender: "",
      lastName: "",
      otp: "",
      phone: "",
      phoneGateway: "sms",
      postalCode: "",
      state: ""
    };
  }
  _applyDefaultLanguage(rawLang) {
    if (this._userSelectedLang || !rawLang) return;
    const normalized = String(rawLang).trim().toLowerCase();
    if (!normalized) return;
    const available = this.languages.map(lang => lang.id);
    const base = normalized.split(/[-_]/)[0];
    const match = available.find(id => id.toLowerCase() === normalized) || available.find(id => id.toLowerCase() === base);
    if (match && this._transloco.getActiveLang() !== match) {
      this._transloco.setActiveLang(match);
    }
  }
  _touch() {
    this.changed.next();
  }
  static #_ = this.ɵfac = function VerifySessionService_Factory(t) {
    return new (t || VerifySessionService)(_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinject"](app_core_services_app_service__WEBPACK_IMPORTED_MODULE_8__.AppService), _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinject"](app_core_auth_auth_service__WEBPACK_IMPORTED_MODULE_9__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinject"](app_core_services_country_service__WEBPACK_IMPORTED_MODULE_10__.CountryService), _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinject"](app_modules_demo_demo_service__WEBPACK_IMPORTED_MODULE_11__.DemoService), _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_25__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinject"](app_modules_auth_kyc_service__WEBPACK_IMPORTED_MODULE_12__.KYCService), _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinject"](app_modules_auth_passwordless_service__WEBPACK_IMPORTED_MODULE_13__.PasswordlessService), _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_26__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_27__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵinject"](_smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_14__.SmartLinkRuntimeService, 8));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_24__["ɵɵdefineInjectable"]({
    token: VerifySessionService,
    factory: VerifySessionService.ɵfac
  });
}

const settingsFromFlow = flow => {
  const settings = flow.onboardingSettings;
  const signUp = settings.signUpForm || {};
  const document = settings.document || {};
  const liveness = settings.liveness || {};
  const steps = settings.steps || {};
  const humanAuthn = flow.type === "humanAuthn" || flow.type === "onboarding" && flow.humanAuthn?.enabled ? flow.humanAuthn : undefined;
  return {
    additionalFields: Array.isArray(signUp.additionalFields) ? signUp.additionalFields : [],
    humanAuthn: humanAuthn ? {
      outputFormat: humanAuthn.outputFormat === "qrCode" ? "qrCode" : "string",
      publicDataKeys: Array.isArray(humanAuthn.publicDataKeys) ? humanAuthn.publicDataKeys : ["fullName", "email", "phone", "documentNumber"],
      storage: flow.storage?.provider || "ipfs"
    } : undefined,
    colombianBarcodeValidation: Boolean(document.colombianBarcodeValidation),
    documentLiveness: Boolean(document.documentLiveness),
    compareMinScore: (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.calibrateArcFaceCompareThreshold)(document.compareMinScore ?? liveness.compareMinScore, _verify_flow__WEBPACK_IMPORTED_MODULE_7__.DEFAULT_ARCFACE_COMPARE_MIN_SCORE),
    countryCode: signUp.countryCode,
    document: steps.document || "skip",
    documentMaxAttempts: document.maxAttempts || 3,
    email: Boolean(signUp.email),
    emailGateway: signUp.emailGateway || "none",
    firstName: Boolean(signUp.firstName),
    fullName: Boolean(signUp.fullName),
    lastName: Boolean(signUp.lastName),
    liveness: steps.liveness || "skip",
    livenessMaxAttempts: liveness.maxAttempts || 3,
    livenessMinScore: liveness.livenessMinScore || 0.65,
    phone: Boolean(signUp.phone),
    phoneGateway: signUp.phoneGateway || "none",
    scanAllowed: document.scanDocumentAllowed !== false,
    showPrivacy: Boolean(signUp.showPrivacyNotice),
    showTerms: Boolean(signUp.showTermsAndConditions),
    uploadAllowed: document.uploadDocumentAllowed !== false,
    useGovernmentId: Boolean(document.useGovernmentID),
    useLicense: Boolean(document.useLicense),
    usePassport: Boolean(document.usePassport)
  };
};
const flagCategories = settings => {
  const categories = [];
  if (settings.usePassport) categories.push("passport");
  if (settings.useLicense) categories.push("license");
  if (settings.useGovernmentId) categories.push("government_id");
  return categories;
};
const categoryAllowed = (category, settings) => {
  if (!settings) return false;
  if (category === "passport") return settings.usePassport;
  if (category === "license") return settings.useLicense;
  if (category === "government_id") return settings.useGovernmentId;
  return false;
};
const resolveToken = (projectId, rawToken) => {
  const query = typeof rawToken === "string" ? rawToken.trim() : "";
  if (query && (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__.isUsableAppRegistrationSessionToken)(query)) return query;
  return (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_4__.readSignUpAppRegistrationToken)(projectId) || "";
};
const tokenHasRequireKyc = token => {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length < 2) return false;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return Boolean(payload?.requireKyc);
  } catch {
    return false;
  }
};
const tokenHasRequireDocument = token => {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length < 2) return false;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return Boolean(payload?.requireDocument);
  } catch {
    return false;
  }
};
const tokenHasReverifyMode = token => {
  if (!token) return false;
  const parts = token.split(".");
  if (parts.length < 2) return false;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    return Boolean(payload?.reverifyMode);
  } catch {
    return false;
  }
};
const cameraAlreadyGranted = /*#__PURE__*/function () {
  var _ref2 = (0,_workspace_web_sdk_backport_155_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
    try {
      const status = yield navigator.permissions?.query({
        name: "camera"
      });
      return status?.state === "granted";
    } catch {
      return false;
    }
  });
  return function cameraAlreadyGranted() {
    return _ref2.apply(this, arguments);
  };
}();
const humanizeOcrKey = key => {
  const spaced = key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]+/g, " ").trim();
  return spaced ? spaced.charAt(0).toUpperCase() + spaced.slice(1) : key;
};
const loadHtmlImage = src => new Promise((resolve, reject) => {
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.onload = () => resolve(img);
  img.onerror = reject;
  img.src = src;
});
const parseApiError = err => {
  if (!err) return {
    reason: "unknown",
    kind: "unknown",
    message: "",
    status: 0
  };
  const status = Number(err.status || err.statusCode || 0);
  const body = err.error || err.body || (typeof err === "object" ? err : {});
  const rawMsg = String(body?.message || body?.error || err.message || "").replace(/^\d{3}:/, "").trim();
  const bodyReason = String(body?.failureReason || "").replace(/^\d{3}:/, "").trim();
  const reason = bodyReason && bodyReason !== "liveness_error" && bodyReason !== "unknown" ? bodyReason : rawMsg || bodyReason || "unknown";
  let kind = String(body?.failureKind || "").trim();
  if (!kind || kind === "unknown") {
    if (status === 409 || reason.includes("linked_to_another") || reason.includes("already_set") || reason.includes("duplicated_person")) {
      kind = "conflict";
    } else if (status === 402 || reason === "insufficient_credits") {
      kind = "billing";
    }
  }
  return {
    reason: reason || "unknown",
    kind: kind || "unknown",
    message: rawMsg,
    status
  };
};

/***/ }),

/***/ 2446:
/*!***************************************************************!*\
  !*** ./src/app/modules/auth/verify/verify-shell.component.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VerifyShellComponent: () => (/* binding */ VerifyShellComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/common */ 60177);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/forms */ 89417);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @ngneat/transloco */ 20464);
/* harmony import */ var qrcode__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! qrcode */ 68314);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! rxjs */ 56977);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! rxjs */ 84572);
/* harmony import */ var app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! app/core/services/app-registration-session.storage */ 31968);
/* harmony import */ var _verify_camera_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./verify-camera.component */ 68027);
/* harmony import */ var _verify_human_id_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./verify-human-id.component */ 5509);
/* harmony import */ var _verify_selfie_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./verify-selfie.component */ 33480);
/* harmony import */ var _verify_select_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./verify-select.component */ 48636);
/* harmony import */ var _verify_session_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./verify-session.service */ 70904);
/* harmony import */ var _verify_flow__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./verify-flow */ 12077);
/* harmony import */ var app_core_classes_project_flow_class__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! app/core/classes/project-flow.class */ 20193);
/* harmony import */ var app_core_validation__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! app/core/validation */ 61102);
/* harmony import */ var _verify_style__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./verify-style */ 29408);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var app_core_services_country_service__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! app/core/services/country.service */ 77414);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/router */ 7901);
/* harmony import */ var _smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../smart-link/smart-link-runtime.service */ 17258);























const _c0 = ["qr"];
const _c1 = ["file"];
function VerifyShellComponent_ng_container_0_button_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_button_2_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r36);
      const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r35.session.openSheet("language"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 28)(3, "path", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "svg", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](7, "path", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", t_r1("verify.languageTitle") + ": " + ctx_r2.languageLabel)("title", ctx_r2.languageLabel);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r2.activeLangShort);
  }
}
function VerifyShellComponent_ng_container_0_header_6_button_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_header_6_button_1_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r42);
      const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r41.session.back());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "path", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", t_r1("verify.back"));
  }
}
function VerifyShellComponent_ng_container_0_header_6_img_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "img", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("load", function VerifyShellComponent_ng_container_0_header_6_img_3_Template_img_load_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r45);
      const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r44.onLogoLoad($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", ctx_r39.session.project == null ? null : ctx_r39.session.project.branding == null ? null : ctx_r39.session.project.branding.logo, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"])("alt", (ctx_r39.session.project == null ? null : ctx_r39.session.project.name) || "")("ngClass", "logo-" + ctx_r39.logoMetrics.shape);
  }
}
function VerifyShellComponent_ng_container_0_header_6_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r40.session.project == null ? null : ctx_r40.session.project.name);
  }
}
function VerifyShellComponent_ng_container_0_header_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "header", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_header_6_button_1_Template, 3, 1, "button", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_header_6_img_3_Template, 1, 3, "img", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_header_6_span_4_Template, 2, 1, "span", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r3.session.history.length > 0 || ctx_r3.session.sheet);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("--logo-h", ctx_r3.logoMetrics.heightPx, "px")("--logo-max-w", ctx_r3.logoMetrics.maxWidthPx, "px");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("data-logo-shape", ctx_r3.logoMetrics.shape);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r3.session.project == null ? null : ctx_r3.session.project.branding == null ? null : ctx_r3.session.project.branding.logo);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r3.showBrandName);
  }
}
function VerifyShellComponent_ng_container_0_div_7_span_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "span");
  }
  if (rf & 2) {
    const i_r48 = ctx.index;
    const ctx_r46 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("filled", i_r48 <= ctx_r46.progressAt);
  }
}
function VerifyShellComponent_ng_container_0_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_div_7_span_1_Template, 1, 2, "span", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r4.segments);
  }
}
function VerifyShellComponent_ng_container_0_div_8_ng_container_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r49 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" \u2022 ", ctx_r49.session.repContext.companyName, " ");
  }
}
function VerifyShellComponent_ng_container_0_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 43)(1, "div", 44)(2, "strong", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, VerifyShellComponent_ng_container_0_div_8_ng_container_6_Template, 2, 1, "ng-container", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "span", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8, " KYC ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r5.session.repContext.fullName, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate2"](" ", ctx_r5.session.repContext.documentType, ": ", ctx_r5.session.repContext.documentNumber, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r5.session.repContext.companyName);
  }
}
function VerifyShellComponent_ng_container_0_p_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.eyebrow"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
}
function VerifyShellComponent_ng_container_0_div_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50)(1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.upgradeTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1((ctx_r8.session.settings == null ? null : ctx_r8.session.settings.humanAuthn) ? "verify.humanIdUpgradeBody" : "verify.upgradeBody"));
  }
}
function VerifyShellComponent_ng_container_0_div_13_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r54 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_13_button_5_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r54);
      const ctx_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r53.session.leaveBlockedCountry());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.continueToProject"), " ");
  }
}
const _c2 = function (a0) {
  return {
    country: a0
  };
};
function VerifyShellComponent_ng_container_0_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50)(1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_13_button_5_Template, 2, 1, "button", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.countryTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.countryBody", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](3, _c2, ctx_r9.session.detectedCountry)));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r9.session.projectFlow == null ? null : ctx_r9.session.projectFlow.integrations == null ? null : ctx_r9.session.projectFlow.integrations.redirectUrl);
  }
}
function VerifyShellComponent_ng_container_0_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r58 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50)(1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_14_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r58);
      const ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r57.session.back());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(ctx_r10.session.errorTitleKey || "verify.errorTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r10.session.resolveErrorText(t_r1));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.back"));
  }
}
function VerifyShellComponent_ng_container_0_form_15_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r75 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 60)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "a", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_form_15_div_3_Template_a_click_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r75);
      const ctx_r74 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r74.goToSignIn($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("signup.auth_question"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("href", ctx_r60.signInHref, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("signup.auth_link"));
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r78 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "input", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_label_4_Template_input_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r78);
      const ctx_r77 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r77.session.draft.fullName = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r61 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.fullName"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r61.session.draft.fullName);
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r81 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "input", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_label_5_Template_input_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r81);
      const ctx_r80 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r80.session.draft.firstName = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r62 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.firstName"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r62.session.draft.firstName);
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r84 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "input", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_label_6_Template_input_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r84);
      const ctx_r83 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r83.session.draft.lastName = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r63 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.lastName"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r63.session.draft.lastName);
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r87 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "input", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_label_7_Template_input_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r87);
      const ctx_r86 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r86.session.draft.email = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r64 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.emailLabel"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r64.session.draft.email);
  }
}
function VerifyShellComponent_ng_container_0_form_15_div_8_option_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "option", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const dial_r90 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("value", dial_r90.code);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](dial_r90.code);
  }
}
function VerifyShellComponent_ng_container_0_form_15_div_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r92 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 66)(1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "div", 67)(4, "select", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_div_8_Template_select_ngModelChange_4_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r92);
      const ctx_r91 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r91.session.draft.countryCode = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_form_15_div_8_option_5_Template, 2, 2, "option", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "input", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_div_8_Template_input_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r92);
      const ctx_r93 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r93.session.draft.phone = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r65 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.phoneLabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r65.session.draft.countryCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r65.dialCodes);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r65.session.draft.phone);
  }
}
function VerifyShellComponent_ng_container_0_form_15_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r96 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 72)(1, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_form_15_div_9_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r96);
      const ctx_r95 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r95.session.setGateway("sms"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_form_15_div_9_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r96);
      const ctx_r97 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r97.session.setGateway("whatsapp"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r66 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("on", ctx_r66.session.draft.phoneGateway === "sms");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.sms"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("on", ctx_r66.session.draft.phoneGateway === "whatsapp");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.whatsapp"), " ");
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r100 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "select", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_label_10_Template_select_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r100);
      const ctx_r99 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r99.session.draft.gender = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "option", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4, "\u2014");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "option", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "option", 77);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "option", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "option", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r67 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.gender"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r67.session.draft.gender);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("signup.gender_male"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("signup.gender_female"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("signup.gender_non_binary"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("signup.gender_prefer_not_to_say"));
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r103 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "input", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_label_11_Template_input_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r103);
      const ctx_r102 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r102.onDateOfBirthChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r68 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.date_of_birth"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r68.session.draft.dateOfBirth);
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r106 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "input", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_label_12_Template_input_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r106);
      const ctx_r105 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r105.session.draft.age = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r69 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.age"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r69.session.draft.age);
  }
}
function VerifyShellComponent_ng_container_0_form_15_ng_container_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r109 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "input", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_ng_container_13_Template_input_ngModelChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r109);
      const ctx_r108 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r108.session.draft.addressLine1 = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "input", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_ng_container_13_Template_input_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r109);
      const ctx_r110 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r110.session.draft.addressLine2 = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "input", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_ng_container_13_Template_input_ngModelChange_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r109);
      const ctx_r111 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r111.session.draft.city = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "input", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_ng_container_13_Template_input_ngModelChange_12_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r109);
      const ctx_r112 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r112.session.draft.state = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r70 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.addressLine1"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r70.session.draft.addressLine1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.addressLine2"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r70.session.draft.addressLine2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.city"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r70.session.draft.city);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.state"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r70.session.draft.state);
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r115 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "input", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_label_14_Template_input_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r115);
      const ctx_r114 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r114.session.draft.postalCode = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r71 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.postalCode"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r71.session.draft.postalCode);
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_15_option_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "option", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const c_r118 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("value", c_r118.country);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](c_r118.country);
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r120 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "select", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_label_15_Template_select_ngModelChange_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r120);
      const ctx_r119 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r119.session.draft.country = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "option", 75);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4, "\u2014");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_form_15_label_15_option_5_Template, 2, 2, "option", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r72 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.country"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r72.session.draft.country);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r72.session.countries);
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_16_a_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "a", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r122 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("href", ctx_r122.session.project == null ? null : ctx_r122.session.project.termsAndConditionsUrl, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.terms"));
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_16_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, " \u00B7 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_16_a_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "a", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r124 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("href", ctx_r124.session.project == null ? null : ctx_r124.session.project.privacyUrl, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.privacy"));
  }
}
function VerifyShellComponent_ng_container_0_form_15_label_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r128 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "label", 88)(1, "input", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_15_label_16_Template_input_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r128);
      const ctx_r127 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r127.session.draft.agreements = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_form_15_label_16_a_4_Template, 2, 2, "a", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_form_15_label_16_span_5_Template, 2, 0, "span", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, VerifyShellComponent_ng_container_0_form_15_label_16_a_6_Template, 2, 2, "a", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r73 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r73.session.draft.agreements);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.agreeTerms"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r73.session.settings == null ? null : ctx_r73.session.settings.showTerms) && (ctx_r73.session.project == null ? null : ctx_r73.session.project.termsAndConditionsUrl));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r73.session.settings == null ? null : ctx_r73.session.settings.showTerms) && (ctx_r73.session.project == null ? null : ctx_r73.session.project.termsAndConditionsUrl) && (ctx_r73.session.settings == null ? null : ctx_r73.session.settings.showPrivacy) && (ctx_r73.session.project == null ? null : ctx_r73.session.project.privacyUrl));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r73.session.settings == null ? null : ctx_r73.session.settings.showPrivacy) && (ctx_r73.session.project == null ? null : ctx_r73.session.project.privacyUrl));
  }
}
function VerifyShellComponent_ng_container_0_form_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r131 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "form", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngSubmit", function VerifyShellComponent_ng_container_0_form_15_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r131);
      const ctx_r130 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r130.session.continueContact());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_form_15_div_3_Template, 5, 3, "div", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_form_15_label_4_Template, 3, 2, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_form_15_label_5_Template, 3, 2, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, VerifyShellComponent_ng_container_0_form_15_label_6_Template, 3, 2, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, VerifyShellComponent_ng_container_0_form_15_label_7_Template, 3, 2, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, VerifyShellComponent_ng_container_0_form_15_div_8_Template, 7, 4, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](9, VerifyShellComponent_ng_container_0_form_15_div_9_Template, 5, 6, "div", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](10, VerifyShellComponent_ng_container_0_form_15_label_10_Template, 13, 6, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](11, VerifyShellComponent_ng_container_0_form_15_label_11_Template, 3, 2, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](12, VerifyShellComponent_ng_container_0_form_15_label_12_Template, 3, 2, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](13, VerifyShellComponent_ng_container_0_form_15_ng_container_13_Template, 13, 8, "ng-container", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](14, VerifyShellComponent_ng_container_0_form_15_label_14_Template, 3, 2, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](15, VerifyShellComponent_ng_container_0_form_15_label_15_Template, 6, 3, "label", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](16, VerifyShellComponent_ng_container_0_form_15_label_16_Template, 7, 5, "label", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](17, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-busy", ctx_r11.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.nameTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.signInHref);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r11.session.settings == null ? null : ctx_r11.session.settings.fullName) && !(ctx_r11.session.settings == null ? null : ctx_r11.session.settings.firstName));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.session.settings == null ? null : ctx_r11.session.settings.firstName);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.session.settings == null ? null : ctx_r11.session.settings.lastName);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.session.settings == null ? null : ctx_r11.session.settings.email);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.session.settings == null ? null : ctx_r11.session.settings.phone);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r11.session.settings == null ? null : ctx_r11.session.settings.phoneGateway) === "both");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.hasAdditionalField("gender"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.hasAdditionalField("dateOfBirth"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.hasAdditionalField("age"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.hasAdditionalField("address"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.hasAdditionalField("postalCode"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r11.hasAdditionalField("country"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r11.session.settings == null ? null : ctx_r11.session.settings.showTerms) || (ctx_r11.session.settings == null ? null : ctx_r11.session.settings.showPrivacy));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("loading", ctx_r11.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", !ctx_r11.canContinue() || ctx_r11.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-busy", ctx_r11.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.continue"), " ");
  }
}
function VerifyShellComponent_ng_container_0_form_16_ng_container_1_input_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r145 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "input", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("input", function VerifyShellComponent_ng_container_0_form_16_ng_container_1_input_18_Template_input_input_0_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r145);
      const i_r143 = restoredCtx.index;
      const ctx_r144 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r144.onOtp($event, i_r143));
    })("keydown", function VerifyShellComponent_ng_container_0_form_16_ng_container_1_input_18_Template_input_keydown_0_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r145);
      const i_r143 = restoredCtx.index;
      const ctx_r146 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r146.onOtpKeydown($event, i_r143));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const i_r143 = ctx.index;
    const ctx_r136 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("name", "otp_" + i_r143)("value", ctx_r136.otpAt(i_r143));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("autocomplete", i_r143 === 0 ? "one-time-code" : "off")("aria-label", "Digit " + (i_r143 + 1))("aria-invalid", ctx_r136.session.otpErrorKey ? "true" : null);
  }
}
function VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 113);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 115)(3, "path", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r137 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(ctx_r137.session.otpErrorKey));
  }
}
const _c3 = function (a0) {
  return {
    target: a0
  };
};
function VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 115)(3, "path", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r138 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.codeSentBanner", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](1, _c3, ctx_r138.session.activeEmailTarget)));
  }
}
function VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "span", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "span", 121);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.sendingCode"));
  }
}
const _c4 = function (a0) {
  return {
    time: a0
  };
};
function VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 122);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 124)(3, "path", 125);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span", 121);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r140 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.resendIn", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](1, _c4, ctx_r140.session.resendTimerFormatted)));
  }
}
function VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r152 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 126)(1, "button", 127);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_23_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r152);
      const ctx_r151 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r151.session.resendCode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "path", 128)(4, "path", 129);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.sendAgain"));
  }
}
const _c5 = function (a0) {
  return {
    email: a0
  };
};
function VerifyShellComponent_ng_container_0_form_16_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r155 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "div", 96)(6, "div", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "svg", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](8, "rect", 99)(9, "path", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "span", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "button", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_form_16_ng_container_1_Template_button_click_12_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r155);
      const ctx_r154 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r154.session.startEditContact());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "svg", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](14, "path", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](17, "div", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("paste", function VerifyShellComponent_ng_container_0_form_16_ng_container_1_Template_div_paste_17_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r155);
      const ctx_r156 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r156.onOtpPaste($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](18, VerifyShellComponent_ng_container_0_form_16_ng_container_1_input_18_Template, 1, 5, "input", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](19, VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_19_Template, 6, 1, "div", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](20, VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_20_Template, 6, 3, "div", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](21, VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_21_Template, 4, 1, "div", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](22, VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_22_Template, 6, 3, "div", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](23, VerifyShellComponent_ng_container_0_form_16_ng_container_1_div_23_Template, 7, 1, "div", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](24, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r133 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.codeTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.codeEmail", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](18, _c5, ctx_r133.session.activeEmailTarget)));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r133.session.activeEmailTarget);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r133.session.busy || ctx_r133.session.resendingCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("login.change_contact"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("has-error", !!ctx_r133.session.otpErrorKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r133.boxes);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r133.session.otpErrorKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r133.session.codeSentFeedback);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r133.session.resendingCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r133.session.resendingCode && ctx_r133.session.resendSecondsLeft > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r133.session.canResendCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("loading", ctx_r133.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", !ctx_r133.canContinue() || ctx_r133.session.busy || ctx_r133.session.resendingCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-busy", ctx_r133.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r133.session.otpErrorKey === "verify.otpRetry" ? t_r1("verify.tryAgain") : t_r1("verify.continue"), " ");
  }
}
function VerifyShellComponent_ng_container_0_form_16_ng_template_2_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 113);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 115)(3, "path", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r158 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(ctx_r158.session.otpErrorKey));
  }
}
function VerifyShellComponent_ng_container_0_form_16_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r161 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "label", 130);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "input", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_16_ng_template_2_Template_input_ngModelChange_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r161);
      const ctx_r160 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r160.session.editEmailDraft = $event);
    })("input", function VerifyShellComponent_ng_container_0_form_16_ng_template_2_Template_input_input_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r161);
      const ctx_r162 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r162.session.clearOtpMessages());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, VerifyShellComponent_ng_container_0_form_16_ng_template_2_div_7_Template, 6, 1, "div", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "button", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_form_16_ng_template_2_Template_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r161);
      const ctx_r163 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r163.session.cancelEditContact());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r135 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("signup.update_email"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("signup.update_email_description"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.emailLabel"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r135.session.editEmailDraft);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r135.session.otpErrorKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("loading", ctx_r135.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", !ctx_r135.session.canSaveEditedContact());
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-busy", ctx_r135.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.update_email_button"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r135.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("cancel"), " ");
  }
}
function VerifyShellComponent_ng_container_0_form_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r166 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "form", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngSubmit", function VerifyShellComponent_ng_container_0_form_16_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r166);
      const ctx_r165 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r165.session.editingContact ? ctx_r165.session.saveEditedContact() : ctx_r165.session.submitCode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_form_16_ng_container_1_Template, 26, 20, "ng-container", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_form_16_ng_template_2_Template, 12, 12, "ng-template", null, 95, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r134 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](3);
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-busy", ctx_r12.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r12.session.editingContact)("ngIfElse", _r134);
  }
}
function VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 115)(3, "path", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r170 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(ctx_r170.session.verifiedNoticeKey));
  }
}
function VerifyShellComponent_ng_container_0_form_17_ng_container_1_input_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r181 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "input", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("input", function VerifyShellComponent_ng_container_0_form_17_ng_container_1_input_19_Template_input_input_0_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r181);
      const i_r179 = restoredCtx.index;
      const ctx_r180 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r180.onOtp($event, i_r179));
    })("keydown", function VerifyShellComponent_ng_container_0_form_17_ng_container_1_input_19_Template_input_keydown_0_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r181);
      const i_r179 = restoredCtx.index;
      const ctx_r182 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r182.onOtpKeydown($event, i_r179));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const i_r179 = ctx.index;
    const ctx_r171 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("name", "phone_otp_" + i_r179)("value", ctx_r171.otpAt(i_r179));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("autocomplete", i_r179 === 0 ? "one-time-code" : "off")("aria-label", "Digit " + (i_r179 + 1))("aria-invalid", ctx_r171.session.otpErrorKey ? "true" : null);
  }
}
function VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 113);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 115)(3, "path", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r172 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(ctx_r172.session.otpErrorKey));
  }
}
function VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 115)(3, "path", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r173 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.codeSentBanner", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](1, _c3, ctx_r173.session.activePhoneTarget)));
  }
}
function VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_22_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "span", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "span", 121);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.sendingCode"));
  }
}
function VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 122);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 124)(3, "path", 125);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span", 121);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r175 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.resendIn", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](1, _c4, ctx_r175.session.resendTimerFormatted)));
  }
}
function VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r188 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 126)(1, "button", 127);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_24_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r188);
      const ctx_r187 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r187.session.resendCode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "path", 128)(4, "path", 129);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.sendAgain"));
  }
}
const _c6 = function (a0) {
  return {
    phone: a0
  };
};
function VerifyShellComponent_ng_container_0_form_17_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r191 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_5_Template, 6, 1, "div", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 96)(7, "div", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "svg", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](9, "rect", 134)(10, "path", 135);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "span", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "button", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_form_17_ng_container_1_Template_button_click_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r191);
      const ctx_r190 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r190.session.startEditContact());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](14, "svg", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](15, "path", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](16, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](18, "div", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("paste", function VerifyShellComponent_ng_container_0_form_17_ng_container_1_Template_div_paste_18_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r191);
      const ctx_r192 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r192.onOtpPaste($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](19, VerifyShellComponent_ng_container_0_form_17_ng_container_1_input_19_Template, 1, 5, "input", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](20, VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_20_Template, 6, 1, "div", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](21, VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_21_Template, 6, 3, "div", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](22, VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_22_Template, 4, 1, "div", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](23, VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_23_Template, 6, 3, "div", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](24, VerifyShellComponent_ng_container_0_form_17_ng_container_1_div_24_Template, 7, 1, "div", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](25, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r167 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.codeTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.codePhone", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](19, _c6, ctx_r167.session.activePhoneTarget)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r167.session.verifiedNoticeKey === "verify.emailVerified");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r167.session.activePhoneTarget);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r167.session.busy || ctx_r167.session.resendingCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("login.change_contact"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("has-error", !!ctx_r167.session.otpErrorKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r167.boxes);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r167.session.otpErrorKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r167.session.codeSentFeedback);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r167.session.resendingCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r167.session.resendingCode && ctx_r167.session.resendSecondsLeft > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r167.session.canResendCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("loading", ctx_r167.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", !ctx_r167.canContinue() || ctx_r167.session.busy || ctx_r167.session.resendingCode);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-busy", ctx_r167.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r167.session.otpErrorKey === "verify.otpRetry" ? t_r1("verify.tryAgain") : t_r1("verify.continue"), " ");
  }
}
function VerifyShellComponent_ng_container_0_form_17_ng_template_2_option_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "option", 71);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const dial_r196 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("value", dial_r196.code);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](dial_r196.code);
  }
}
function VerifyShellComponent_ng_container_0_form_17_ng_template_2_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 113);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 115)(3, "path", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r195 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(ctx_r195.session.otpErrorKey));
  }
}
function VerifyShellComponent_ng_container_0_form_17_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r199 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "div", 67)(5, "select", 136);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_17_ng_template_2_Template_select_ngModelChange_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r199);
      const ctx_r198 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r198.session.editCountryCodeDraft = $event);
    })("change", function VerifyShellComponent_ng_container_0_form_17_ng_template_2_Template_select_change_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r199);
      const ctx_r200 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r200.session.clearOtpMessages());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, VerifyShellComponent_ng_container_0_form_17_ng_template_2_option_6_Template, 2, 2, "option", 69);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "input", 137);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_form_17_ng_template_2_Template_input_ngModelChange_7_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r199);
      const ctx_r201 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r201.session.editPhoneDraft = $event);
    })("input", function VerifyShellComponent_ng_container_0_form_17_ng_template_2_Template_input_input_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r199);
      const ctx_r202 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r202.session.clearOtpMessages());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, VerifyShellComponent_ng_container_0_form_17_ng_template_2_div_8_Template, 6, 1, "div", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "button", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "button", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_form_17_ng_template_2_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r199);
      const ctx_r203 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r203.session.cancelEditContact());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r169 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("signup.update_phone"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("signup.update_phone_description"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r169.session.editCountryCodeDraft);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r169.dialCodes);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r169.session.editPhoneDraft);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r169.session.otpErrorKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("loading", ctx_r169.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", !ctx_r169.session.canSaveEditedContact());
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-busy", ctx_r169.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("signup.update_phone_button"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r169.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("cancel"), " ");
  }
}
function VerifyShellComponent_ng_container_0_form_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r206 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "form", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngSubmit", function VerifyShellComponent_ng_container_0_form_17_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r206);
      const ctx_r205 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r205.session.editingContact ? ctx_r205.session.saveEditedContact() : ctx_r205.session.submitCode());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_form_17_ng_container_1_Template, 27, 21, "ng-container", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_form_17_ng_template_2_Template, 13, 13, "ng-template", null, 133, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r168 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](3);
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-busy", ctx_r13.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r13.session.editingContact)("ngIfElse", _r168);
  }
}
function VerifyShellComponent_ng_container_0_div_18_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 115)(3, "path", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r207 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(ctx_r207.session.verifiedNoticeKey));
  }
}
function VerifyShellComponent_ng_container_0_div_18_li_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "rect", 145)(3, "circle", 146)(4, "path", 147);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "div", 143)(6, "div", 148)(7, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span", 149);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.kycPromptDocTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.optionalBadge"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.kycPromptDocDesc"));
  }
}
function VerifyShellComponent_ng_container_0_div_18_li_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "path", 150)(3, "circle", 151)(4, "path", 152);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "div", 143)(6, "div", 148)(7, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span", 149);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.kycPromptSelfieTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.optionalBadge"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.kycPromptSelfieDesc"));
  }
}
const _c7 = function (a0) {
  return {
    project: a0
  };
};
function VerifyShellComponent_ng_container_0_div_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r214 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 138);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_div_18_div_1_Template, 6, 1, "div", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "span", 139);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "p", 140);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "ul", 141);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](9, VerifyShellComponent_ng_container_0_div_18_li_9_Template, 13, 3, "li", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](10, VerifyShellComponent_ng_container_0_div_18_li_10_Template, 13, 3, "li", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](13, "circle", 28)(14, "path", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "div", 143)(16, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](18, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](20, "button", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_18_Template_button_click_20_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r214);
      const ctx_r213 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r213.session.proceedToConsent());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](22, "button", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_18_Template_button_click_22_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r214);
      const ctx_r215 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r215.session.skipKycForNow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r14.session.verifiedNoticeKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.optionalBadge"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.kycPromptTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.kycPromptBody", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](15, _c7, (ctx_r14.session.project == null ? null : ctx_r14.session.project.name) || "Verifik")), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r14.session.settings == null ? null : ctx_r14.session.settings.document) !== "skip");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r14.session.settings == null ? null : ctx_r14.session.settings.liveness) !== "skip");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.kycPromptLaterTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.kycPromptLaterDesc"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("loading", ctx_r14.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r14.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-busy", ctx_r14.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.kycPromptVerifyNow"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r14.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.kycPromptDoLater"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_19_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "circle", 115)(3, "path", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r217 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(ctx_r217.session.verifiedNoticeKey));
  }
}
function VerifyShellComponent_ng_container_0_div_19_li_5_span_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r227 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "button", 160);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_19_li_5_span_5_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r227);
      const ctx_r226 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r226.session.openSheet("acceptedIds"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"]("", t_r1("verify.consentRow1"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.photoId"), "");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.consentRow1End"));
  }
}
function VerifyShellComponent_ng_container_0_div_19_li_5_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.humanIdConsentRow1"));
  }
}
function VerifyShellComponent_ng_container_0_div_19_li_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "rect", 145)(3, "circle", 146)(4, "path", 147);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_19_li_5_span_5_Template, 5, 3, "span", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, VerifyShellComponent_ng_container_0_div_19_li_5_ng_template_6_Template, 2, 1, "ng-template", null, 159, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r224 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](7);
    const ctx_r218 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r218.session.settings == null ? null : ctx_r218.session.settings.document) !== "skip")("ngIfElse", _r224);
  }
}
function VerifyShellComponent_ng_container_0_div_19_p_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p", 161)(1, "a", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r219 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("href", ctx_r219.session.project == null ? null : ctx_r219.session.project.privacyUrl, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.privacyPolicy"));
  }
}
function VerifyShellComponent_ng_container_0_div_19_button_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r232 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_19_button_22_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r232);
      const ctx_r231 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r231.session.skipKycForNow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r220 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r220.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.kycPromptDoLater"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_19_button_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r235 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 162);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_19_button_23_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r235);
      const ctx_r234 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r234.session.decline());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r221 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r221.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.decline"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r238 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_div_19_div_1_Template, 6, 1, "div", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "ul", 153);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_19_li_5_Template, 8, 2, "li", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](8, "rect", 154)(9, "path", 155);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](14, "path", 150)(15, "circle", 151)(16, "path", 152);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](17, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](19, VerifyShellComponent_ng_container_0_div_19_p_19_Template, 3, 2, "p", 156);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](20, "button", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_19_Template_button_click_20_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r238);
      const ctx_r237 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r237.session.agree());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](22, VerifyShellComponent_ng_container_0_div_19_button_22_Template, 2, 2, "button", 157);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](23, VerifyShellComponent_ng_container_0_div_19_button_23_Template, 2, 2, "button", 158);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r15.session.verifiedNoticeKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1((ctx_r15.session.settings == null ? null : ctx_r15.session.settings.humanAuthn) ? "verify.humanIdConsentTitle" : "verify.consentTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r15.session.settings == null ? null : ctx_r15.session.settings.document) !== "skip" || (ctx_r15.session.settings == null ? null : ctx_r15.session.settings.humanAuthn));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1((ctx_r15.session.settings == null ? null : ctx_r15.session.settings.humanAuthn) ? "verify.humanIdConsentRow2" : "verify.consentRow2", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](13, _c7, ctx_r15.session.project == null ? null : ctx_r15.session.project.name)));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1((ctx_r15.session.settings == null ? null : ctx_r15.session.settings.humanAuthn) ? "verify.humanIdConsentRow3" : "verify.consentRow3"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r15.session.project == null ? null : ctx_r15.session.project.privacyUrl);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("loading", ctx_r15.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r15.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-busy", ctx_r15.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.agree"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r15.session.canSkipKyc);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r15.session.canSkipKyc);
  }
}
function VerifyShellComponent_ng_container_0_div_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r241 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50)(1, "div", 163);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2, "!");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_20_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r241);
      const ctx_r240 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r240.session.backToConsent());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "button", 164);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_20_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r241);
      const ctx_r242 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r242.session.leaveProject());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.declineTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.declineBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.backToConsent"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.goBackToProject", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](4, _c7, ctx_r16.session.project == null ? null : ctx_r16.session.project.name)), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_container_1_button_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r251 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_21_ng_container_1_button_11_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r251);
      const ctx_r250 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r250.session.skipKycForNow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r248 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r248.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.kycPromptDoLater"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_container_1_button_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r254 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_21_ng_container_1_button_15_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r254);
      const ctx_r253 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r253.session.toggleQrOverride(false));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.handoffBackToProgress"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_container_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r257 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](5, "canvas", null, 167);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "div", 168);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](8, "span", 169);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](11, VerifyShellComponent_ng_container_0_div_21_ng_container_1_button_11_Template, 2, 2, "button", 157);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "div", 170)(13, "button", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_21_ng_container_1_Template_button_click_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r257);
      const ctx_r256 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r256.session.openSheet("otherOptions"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](15, VerifyShellComponent_ng_container_0_div_21_ng_container_1_button_15_Template, 2, 1, "button", 172);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r244 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.handoffTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.handoffBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.handoffWaitingPhone"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r244.session.canSkipKyc);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.otherOptions"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r244.session.handoffPhase !== "qr");
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_16_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "span", 189);
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_16__svg_svg_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "path", 182);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 186)(1, "span", 180);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_16_span_2_Template, 1, 0, "span", 187);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_16__svg_svg_3_Template, 2, 0, "svg", 188);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span", 183);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r259 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-active", ctx_r259.session.handoffPhase === "document")("is-done", ctx_r259.session.handoffPhase === "liveness" || ctx_r259.session.handoffPhase === "completed");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r259.session.handoffPhase === "document");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r259.session.handoffPhase !== "document");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.handoffStepDocument"));
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_17_span_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "span", 191);
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_17_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "span", 189);
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_17__svg_svg_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "path", 182);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 186)(1, "span", 180);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_17_span_2_Template, 1, 0, "span", 190);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_17_span_3_Template, 1, 0, "span", 187);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_17__svg_svg_4_Template, 2, 0, "svg", 188);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "span", 183);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r260 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-pending", ctx_r260.session.handoffPhase === "document")("is-active", ctx_r260.session.handoffPhase === "liveness")("is-done", ctx_r260.session.handoffPhase === "completed");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r260.session.handoffPhase === "document");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r260.session.handoffPhase === "liveness");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r260.session.handoffPhase === "completed");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.handoffStepSelfie"));
  }
}
function VerifyShellComponent_ng_container_0_div_21_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r269 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 173);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 174);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "rect", 175)(3, "path", 176);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "span", 177);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "div", 178)(10, "div", 179)(11, "span", 180);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](13, "path", 182);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](14, "span", 183);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](16, VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_16_Template, 6, 7, "div", 184);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](17, VerifyShellComponent_ng_container_0_div_21_ng_template_2_div_17_Template, 7, 10, "div", 185);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](18, "div", 170)(19, "button", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_21_ng_template_2_Template_button_click_19_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r269);
      const ctx_r268 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r268.session.toggleQrOverride(true));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](21, "button", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_21_ng_template_2_Template_button_click_21_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r269);
      const ctx_r270 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r270.session.continueOnDevice());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r246 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.handoffConnectedTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.handoffConnectedBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.handoffStepConnected"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r246.session.settings == null ? null : ctx_r246.session.settings.document) !== "skip");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r246.session.needsLiveness);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.handoffShowQrAgain"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.continueHere"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 165);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_div_21_ng_container_1_Template, 16, 6, "ng-container", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_div_21_ng_template_2_Template, 23, 7, "ng-template", null, 166, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r245 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](3);
    const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r17.session.handoffPhase === "qr" || ctx_r17.session.showQrOverride)("ngIfElse", _r245);
  }
}
function VerifyShellComponent_ng_container_0_div_22_button_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r275 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_22_button_15_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r275);
      const ctx_r274 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r274.session.skipKycForNow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r272 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r272.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.kycPromptDoLater"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_22_button_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r278 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_22_button_16_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r278);
      const ctx_r277 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r277.session.skipDocument());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r273 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r273.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.skip"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r281 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50)(1, "div", 192);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 193);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "rect", 194)(4, "rect", 195)(5, "circle", 196)(6, "path", 197)(7, "path", 198)(8, "rect", 199);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "button", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_22_Template_button_click_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r281);
      const ctx_r280 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r280.session.imReady());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](15, VerifyShellComponent_ng_container_0_div_22_button_15_Template, 2, 2, "button", 157);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](16, VerifyShellComponent_ng_container_0_div_22_button_16_Template, 2, 2, "button", 157);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r18.session.uploadOnlyDocumentMethod ? t_r1("verify.readyTitleUpload") : ctx_r18.session.bothDocumentMethodsAllowed ? t_r1("verify.readyTitleBoth") : t_r1("verify.readyTitle"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r18.session.uploadOnlyDocumentMethod ? t_r1("verify.readyBodyUpload") : ctx_r18.session.bothDocumentMethodsAllowed ? t_r1("verify.readyBodyBoth") : t_r1("verify.readyBody"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r18.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.imReady"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r18.session.canSkipKyc);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r18.session.canSkipDocumentStep);
  }
}
function VerifyShellComponent_ng_container_0_div_23_div_3_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r289 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_23_div_3_button_5_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r289);
      const ctx_r288 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r288.session.selectDocumentMethod("upload"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r287 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("on", ctx_r287.session.effectiveDocumentMethod === "upload");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.uploadTab"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_23_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r292 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 203)(1, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_23_div_3_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r292);
      const ctx_r291 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r291.session.setMode("auto"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_23_div_3_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r292);
      const ctx_r293 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r293.session.setMode("manual"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_23_div_3_button_5_Template, 2, 3, "button", 204);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r283 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("on", ctx_r283.session.effectiveDocumentMethod === "scan" && ctx_r283.session.mode === "auto");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.auto"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("on", ctx_r283.session.effectiveDocumentMethod === "scan" && ctx_r283.session.mode === "manual");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.manual"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r283.session.uploadAllowed);
  }
}
function VerifyShellComponent_ng_container_0_div_23_ng_container_4_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "div", 215);
  }
  if (rf & 2) {
    const o_r300 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    const _r295 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("left", o_r300.left, "%")("top", o_r300.top, "%")("width", o_r300.width, "%")("height", o_r300.height, "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("ok", _r295.outlineOk);
  }
}
function VerifyShellComponent_ng_container_0_div_23_ng_container_4_p_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.autoHelp"));
  }
}
function VerifyShellComponent_ng_container_0_div_23_ng_container_4_button_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r303 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 216);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_23_ng_container_4_button_13_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r303);
      const ctx_r302 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r302.shutter());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", t_r1("verify.manual"));
  }
}
function VerifyShellComponent_ng_container_0_div_23_ng_container_4_button_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r306 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_23_ng_container_4_button_15_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r306);
      const ctx_r305 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r305.pickFile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.uploadPhotoInstead"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_23_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r309 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "verify-camera", 205, 206);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("captured", function VerifyShellComponent_ng_container_0_div_23_ng_container_4_Template_verify_camera_captured_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r309);
      const ctx_r308 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r308.session.onCaptured($event));
    })("permissionDenied", function VerifyShellComponent_ng_container_0_div_23_ng_container_4_Template_verify_camera_permissionDenied_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r309);
      const ctx_r310 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r310.session.openSheet("camera"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "div", 207);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_div_23_ng_container_4_div_4_Template, 1, 10, "div", 208);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "div", 209);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](7, "rect", 210)(8, "circle", 211)(9, "path", 212);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](12, VerifyShellComponent_ng_container_0_div_23_ng_container_4_p_12_Template, 2, 1, "p", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](13, VerifyShellComponent_ng_container_0_div_23_ng_container_4_button_13_Template, 1, 1, "button", 213);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](14, "div", 214);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](15, VerifyShellComponent_ng_container_0_div_23_ng_container_4_button_15_Template, 2, 1, "button", 172);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](16, "button", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_23_ng_container_4_Template_button_click_16_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r309);
      const ctx_r311 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r311.session.openSheet("trouble"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const _r295 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](2);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r284 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("mode", ctx_r284.session.mode)("category", ctx_r284.session.category)("promptTemplate", ctx_r284.session.template);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("--guide-aspect", _r295.aspect);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("ready", _r295.framed);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", _r295.outline);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("ok", _r295.framed)("warn", !_r295.framed && _r295.state !== "starting" && _r295.state !== "searching" && _r295.state !== "manual")("scanning", _r295.state === "searching" || _r295.state === "starting");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(_r295.hintKey));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r284.session.mode === "auto");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r284.session.mode === "manual");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r284.session.uploadAllowed);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.havingTrouble"));
  }
}
function VerifyShellComponent_ng_container_0_div_23_ng_template_5_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r315 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_23_ng_template_5_button_17_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r315);
      const ctx_r314 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r314.session.selectDocumentMethod("scan"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.useCameraInstead"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_23_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r318 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 217);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_23_ng_template_5_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r318);
      const ctx_r317 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r317.pickFile());
    })("dragover", function VerifyShellComponent_ng_container_0_div_23_ng_template_5_Template_div_dragover_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r318);
      const ctx_r319 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r319.onDragOver($event));
    })("dragleave", function VerifyShellComponent_ng_container_0_div_23_ng_template_5_Template_div_dragleave_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r318);
      const ctx_r320 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r320.onDragLeave($event));
    })("drop", function VerifyShellComponent_ng_container_0_div_23_ng_template_5_Template_div_drop_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r318);
      const ctx_r321 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r321.onFileDrop($event));
    })("keydown.enter", function VerifyShellComponent_ng_container_0_div_23_ng_template_5_Template_div_keydown_enter_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r318);
      const ctx_r322 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r322.pickFile());
    })("keydown.space", function VerifyShellComponent_ng_container_0_div_23_ng_template_5_Template_div_keydown_space_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r318);
      const ctx_r323 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      $event.preventDefault();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r323.pickFile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 218);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 219);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "path", 220)(4, "polyline", 221)(5, "line", 222);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "strong", 223);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "span", 224);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "div", 225)(11, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12, "JPG \u00B7 PNG \u00B7 WEBP");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_23_ng_template_5_Template_button_click_15_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r318);
      const ctx_r324 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r324.pickFile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](17, VerifyShellComponent_ng_container_0_div_23_ng_template_5_button_17_Template, 2, 1, "button", 172);
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r286 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("drag-over", ctx_r286.isDraggingFile);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.uploadDropTitleFront"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.uploadDropSub"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.uploadTipClear"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.uploadChooseFile"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r286.session.scanAllowed);
  }
}
function VerifyShellComponent_ng_container_0_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 200)(1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_div_23_div_3_Template, 6, 7, "div", 201);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_div_23_ng_container_4_Template, 18, 19, "ng-container", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_23_ng_template_5_Template, 18, 7, "ng-template", null, 202, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r285 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](6);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.frontTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r19.session.scanAllowed);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r19.session.effectiveDocumentMethod === "scan")("ngIfElse", _r285);
  }
}
function VerifyShellComponent_ng_container_0_div_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r328 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 226)(1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "img", 227);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "button", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_24_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r328);
      const ctx_r327 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r327.session.submitPhoto());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "button", 164);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_24_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r328);
      const ctx_r329 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r329.session.retake());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.reviewTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", ctx_r20.session.pending == null ? null : ctx_r20.session.pending.rawImage, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.reviewBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("loading", ctx_r20.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r20.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-busy", ctx_r20.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.submitPhoto"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.retake"));
  }
}
function VerifyShellComponent_ng_container_0_div_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r332 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50)(1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_25_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r332);
      const ctx_r331 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r331.session.readyForBack());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.flipTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.flipBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.imReady"));
  }
}
function VerifyShellComponent_ng_container_0_div_26_div_3_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r340 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_26_div_3_button_5_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r340);
      const ctx_r339 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r339.session.selectDocumentMethod("upload"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r338 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("on", ctx_r338.session.effectiveDocumentMethod === "upload");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.uploadTab"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_26_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r343 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 203)(1, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_26_div_3_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r343);
      const ctx_r342 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r342.session.setMode("auto"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_26_div_3_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r343);
      const ctx_r344 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r344.session.setMode("manual"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_26_div_3_button_5_Template, 2, 3, "button", 204);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r334 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("on", ctx_r334.session.effectiveDocumentMethod === "scan" && ctx_r334.session.mode === "auto");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.auto"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("on", ctx_r334.session.effectiveDocumentMethod === "scan" && ctx_r334.session.mode === "manual");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.manual"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r334.session.uploadAllowed);
  }
}
function VerifyShellComponent_ng_container_0_div_26_ng_container_4_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "div", 215);
  }
  if (rf & 2) {
    const o_r350 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    const _r346 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("left", o_r350.left, "%")("top", o_r350.top, "%")("width", o_r350.width, "%")("height", o_r350.height, "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("ok", _r346.outlineOk);
  }
}
function VerifyShellComponent_ng_container_0_div_26_ng_container_4_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r352 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 216);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_26_ng_container_4_button_12_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r352);
      const ctx_r351 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r351.shutter());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", t_r1("verify.manual"));
  }
}
function VerifyShellComponent_ng_container_0_div_26_ng_container_4_button_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r355 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_26_ng_container_4_button_14_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r355);
      const ctx_r354 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r354.pickFile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.uploadPhotoInstead"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_26_ng_container_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r358 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "verify-camera", 229, 206);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("captured", function VerifyShellComponent_ng_container_0_div_26_ng_container_4_Template_verify_camera_captured_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r358);
      const ctx_r357 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r357.session.onCaptured($event));
    })("permissionDenied", function VerifyShellComponent_ng_container_0_div_26_ng_container_4_Template_verify_camera_permissionDenied_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r358);
      const ctx_r359 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r359.session.openSheet("camera"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "div", 207);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_div_26_ng_container_4_div_4_Template, 1, 10, "div", 208);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "div", 209);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](7, "rect", 210)(8, "circle", 211)(9, "path", 212);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](12, VerifyShellComponent_ng_container_0_div_26_ng_container_4_button_12_Template, 1, 1, "button", 213);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "div", 214);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](14, VerifyShellComponent_ng_container_0_div_26_ng_container_4_button_14_Template, 2, 1, "button", 172);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "button", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_26_ng_container_4_Template_button_click_15_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r358);
      const ctx_r360 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r360.session.openSheet("trouble"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const _r346 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](2);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r335 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("mode", ctx_r335.session.mode)("category", ctx_r335.session.category)("checkBarcode", true)("promptTemplate", ctx_r335.session.template);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("--guide-aspect", _r346.aspect);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("ready", _r346.framed);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", _r346.outline);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("ok", _r346.framed)("warn", !_r346.framed && _r346.state !== "starting" && _r346.state !== "searching" && _r346.state !== "manual")("scanning", _r346.state === "searching" || _r346.state === "starting");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(_r346.hintKey));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r335.session.mode === "manual");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r335.session.uploadAllowed);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.havingTrouble"));
  }
}
function VerifyShellComponent_ng_container_0_div_26_ng_template_5_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r364 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_26_ng_template_5_button_17_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r364);
      const ctx_r363 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r363.session.selectDocumentMethod("scan"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.useCameraInstead"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_26_ng_template_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r367 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 217);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_26_ng_template_5_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r367);
      const ctx_r366 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r366.pickFile());
    })("dragover", function VerifyShellComponent_ng_container_0_div_26_ng_template_5_Template_div_dragover_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r367);
      const ctx_r368 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r368.onDragOver($event));
    })("dragleave", function VerifyShellComponent_ng_container_0_div_26_ng_template_5_Template_div_dragleave_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r367);
      const ctx_r369 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r369.onDragLeave($event));
    })("drop", function VerifyShellComponent_ng_container_0_div_26_ng_template_5_Template_div_drop_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r367);
      const ctx_r370 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r370.onFileDrop($event));
    })("keydown.enter", function VerifyShellComponent_ng_container_0_div_26_ng_template_5_Template_div_keydown_enter_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r367);
      const ctx_r371 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r371.pickFile());
    })("keydown.space", function VerifyShellComponent_ng_container_0_div_26_ng_template_5_Template_div_keydown_space_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r367);
      const ctx_r372 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      $event.preventDefault();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r372.pickFile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 218);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 219);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "path", 220)(4, "polyline", 221)(5, "line", 222);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "strong", 223);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "span", 224);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "div", 225)(11, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12, "JPG \u00B7 PNG \u00B7 WEBP");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_26_ng_template_5_Template_button_click_15_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r367);
      const ctx_r373 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r373.pickFile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](17, VerifyShellComponent_ng_container_0_div_26_ng_template_5_button_17_Template, 2, 1, "button", 172);
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r337 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("drag-over", ctx_r337.isDraggingFile);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.uploadDropTitleBack"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.uploadDropSub"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.uploadTipClear"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.uploadChooseFile"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r337.session.scanAllowed);
  }
}
function VerifyShellComponent_ng_container_0_div_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 200)(1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_div_26_div_3_Template, 6, 7, "div", 201);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_div_26_ng_container_4_Template, 17, 19, "ng-container", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_26_ng_template_5_Template, 18, 7, "ng-template", null, 228, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r336 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](6);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.backTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r22.session.scanAllowed);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r22.session.effectiveDocumentMethod === "scan")("ngIfElse", _r336);
  }
}
function VerifyShellComponent_ng_container_0_div_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r377 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 226)(1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "img", 227);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "button", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_27_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r377);
      const ctx_r376 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r376.session.submitPhoto());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "button", 164);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_27_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r377);
      const ctx_r378 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r378.session.retake());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.reviewBackTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", ctx_r23.session.pending == null ? null : ctx_r23.session.pending.rawImage, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.reviewBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("loading", ctx_r23.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r23.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-busy", ctx_r23.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.submitPhoto"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.retake"));
  }
}
function VerifyShellComponent_ng_container_0_div_28_div_7_img_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "img", 244);
  }
  if (rf & 2) {
    const docImg_r388 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", docImg_r388, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
  }
}
function VerifyShellComponent_ng_container_0_div_28_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 241);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "img", 242);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_div_28_div_7_img_2_Template, 1, 1, "img", 243);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const docFace_r386 = ctx.ngIf;
    const ctx_r380 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", docFace_r386, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r380.session.submittedDocument);
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_8_img_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](0, "img", 246);
  }
  if (rf & 2) {
    const docImg_r390 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", docImg_r390, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](0, VerifyShellComponent_ng_container_0_div_28_ng_template_8_img_0_Template, 1, 1, "img", 245);
  }
  if (rf & 2) {
    const ctx_r382 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r382.session.submittedDocument);
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_container_17_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 248)(1, "span", 249);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "strong", 250);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r391 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.ocrDetectedDoc"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"]((ctx_r391.session.documentClassification == null ? null : ctx_r391.session.documentClassification.detectedDocumentName) || (ctx_r391.session.documentClassification == null ? null : ctx_r391.session.documentClassification.detectedDocumentType));
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_container_17_p_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p", 253);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r392 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r392.session.documentClassification == null ? null : ctx_r392.session.documentClassification.reason, " ");
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_container_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r395 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 247)(2, "div", 248)(3, "span", 249);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "strong", 250);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, VerifyShellComponent_ng_container_0_div_28_ng_container_17_div_7_Template, 5, 2, "div", 251);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, VerifyShellComponent_ng_container_0_div_28_ng_container_17_p_8_Template, 2, 1, "p", 252);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_28_ng_container_17_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r395);
      const ctx_r394 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r394.session.retakeFromOcrReview());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "button", 164);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_28_ng_container_17_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r395);
      const ctx_r396 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r396.session.changeDocumentTypeFromOcrReview());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r383 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.ocrRequestedDoc"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate2"]("", (ctx_r383.session.template == null ? null : ctx_r383.session.template.title) || (ctx_r383.session.template == null ? null : ctx_r383.session.template.name) || (ctx_r383.session.documentClassification == null ? null : ctx_r383.session.documentClassification.requestedDocumentType), " (", ctx_r383.session.country || (ctx_r383.session.registration == null ? null : ctx_r383.session.registration.documentValidation == null ? null : ctx_r383.session.registration.documentValidation.country), ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r383.session.documentClassification == null ? null : ctx_r383.session.documentClassification.detectedDocumentName) || (ctx_r383.session.documentClassification == null ? null : ctx_r383.session.documentClassification.detectedDocumentType));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r383.session.documentClassification == null ? null : ctx_r383.session.documentClassification.reason);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.retake"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.ocrChangeDocumentType"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_18_button_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r402 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 263);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_28_ng_template_18_button_5_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r402);
      const ctx_r401 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r401.session.resetAllOcrFields());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.ocrResetAll"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r411 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 270)(1, "span", 271);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "button", 272);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_div_4_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r411);
      const field_r404 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
      const ctx_r409 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r409.session.resetOcrField(field_r404.key));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.ocrModifiedBadge"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.ocrResetField"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_input_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r414 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "input", 273);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("ngModelChange", function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_input_5_Template_input_ngModelChange_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r414);
      const field_r404 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
      const ctx_r413 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r413.session.ocrDraft[field_r404.key] = $event);
    })("ngModelChange", function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_input_5_Template_input_ngModelChange_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r414);
      const ctx_r416 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r416.session.changed.next());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const field_r404 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r406 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngModel", ctx_r406.session.ocrDraft[field_r404.key])("name", "ocr_" + field_r404.key);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("name", "ocr_" + field_r404.key);
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_ng_template_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r419 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 274);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_ng_template_6_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r419);
      const ctx_r418 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r418.session.toggleOcrEditing());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "span", 275);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "svg", 276);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "path", 277);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const field_r404 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r408 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r408.session.ocrDraft[field_r404.key] || "\u2014");
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 264)(1, "div", 265)(2, "span", 266);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_div_4_Template, 5, 2, "div", 267);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_input_5_Template, 1, 3, "input", 268);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_ng_template_6_Template, 5, 1, "ng-template", null, 269, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const field_r404 = ctx.$implicit;
    const _r407 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](7);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r399 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-modified", ctx_r399.session.isOcrFieldModified(field_r404.key));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](field_r404.labelKey ? t_r1(field_r404.labelKey) : field_r404.fallbackLabel);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r399.session.isOcrFieldModified(field_r404.key));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r399.session.ocrEditing)("ngIfElse", _r407);
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_10_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 281);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "span", 282);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.ocrValidatingNames"));
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_10_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 281);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "path", 283);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.ocrNamesVerified"));
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_10_div_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r428 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 284)(1, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "button", 285);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_10_div_3_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r428);
      const ctx_r427 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](5);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r427.session.proceedWithManualVerification());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.ocrNamesMismatchBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.ocrProceedManual"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 278);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_10_div_1_Template, 4, 1, "div", 279);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_10_div_2_Template, 5, 1, "div", 279);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_10_div_3_Template, 5, 2, "div", 280);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r400 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngClass", ctx_r400.session.nameValidationState);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r400.session.nameValidationState === "running");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r400.session.nameValidationState === "passed");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r400.session.nameValidationState === "mismatch");
  }
}
function VerifyShellComponent_ng_container_0_div_28_ng_template_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r431 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 254)(1, "div", 255)(2, "span", 256);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "div", 257);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_28_ng_template_18_button_5_Template, 2, 1, "button", 258);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "button", 259);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_28_ng_template_18_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r431);
      const ctx_r430 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r430.session.toggleOcrEditing());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "div", 260);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](9, VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_9_Template, 8, 6, "div", 261);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](10, VerifyShellComponent_ng_container_0_div_28_ng_template_18_div_10_Template, 4, 4, "div", 262);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "button", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_28_ng_template_18_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r431);
      const ctx_r432 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r432.session.confirmOcrReview());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "button", 162);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_28_ng_template_18_Template_button_click_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r431);
      const ctx_r433 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r433.session.retakeFromOcrReview());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r385 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.ocrExtractedTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r385.session.modifiedOcrCount > 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("active", ctx_r385.session.ocrEditing);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r385.session.ocrEditing ? t_r1("verify.ocrDoneEditing") : t_r1("verify.ocrEditFields"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r385.session.ocrFields);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r385.session.verifyNamesEnabled && (ctx_r385.session.nameValidationState === "running" || ctx_r385.session.nameValidationState === "passed" || ctx_r385.session.nameValidationState === "mismatch"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("loading", ctx_r385.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r385.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-busy", ctx_r385.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.ocrConfirmContinue"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r385.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.retake"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 230)(1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p", 231);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "div", 232)(6, "div", 233);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, VerifyShellComponent_ng_container_0_div_28_div_7_Template, 3, 2, "div", 234);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, VerifyShellComponent_ng_container_0_div_28_ng_template_8_Template, 1, 1, "ng-template", null, 235, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "div", 236)(11, "span", 237);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "span", 238);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "span", 239);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](17, VerifyShellComponent_ng_container_0_div_28_ng_container_17_Template, 13, 7, "ng-container", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](18, VerifyShellComponent_ng_container_0_div_28_ng_template_18_Template, 15, 14, "ng-template", null, 240, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r381 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](9);
    const _r384 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](19);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-busy", ctx_r24.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r24.session.documentMismatch ? t_r1("verify.ocrMismatchTitle") : t_r1("verify.ocrReviewTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r24.session.documentMismatch ? t_r1("verify.ocrMismatchBody") : t_r1("verify.ocrReviewBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("is-mismatch", ctx_r24.session.documentMismatch);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r24.session.documentFaceImage)("ngIfElse", _r381);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"]((ctx_r24.session.template == null ? null : ctx_r24.session.template.title) || (ctx_r24.session.template == null ? null : ctx_r24.session.template.name) || (ctx_r24.session.registration == null ? null : ctx_r24.session.registration.documentValidation == null ? null : ctx_r24.session.registration.documentValidation.documentType) || t_r1(ctx_r24.categoryLabel(ctx_r24.session.category)));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r24.session.country || (ctx_r24.session.registration == null ? null : ctx_r24.session.registration.documentValidation == null ? null : ctx_r24.session.registration.documentValidation.country));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("warn", ctx_r24.session.documentMismatch)("ok", !ctx_r24.session.documentMismatch);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r24.session.documentMismatch ? t_r1("verify.ocrStatusMismatch") : t_r1("verify.ocrStatusExtracted"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r24.session.documentMismatch)("ngIfElse", _r384);
  }
}
function VerifyShellComponent_ng_container_0_div_29_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r438 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_29_button_12_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r438);
      const ctx_r437 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r437.session.skipLiveness());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r436 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r436.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r436.session.canSkipKyc && !(ctx_r436.session.registration == null ? null : ctx_r436.session.registration.documentValidation) ? t_r1("verify.kycPromptDoLater") : t_r1("verify.skip"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r441 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50)(1, "div", 286);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 287);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "path", 288)(4, "circle", 289)(5, "path", 290);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "button", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_29_Template_button_click_10_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r441);
      const ctx_r440 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r440.session.continueSelfie());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](12, VerifyShellComponent_ng_container_0_div_29_button_12_Template, 2, 2, "button", 157);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1((ctx_r25.session.settings == null ? null : ctx_r25.session.settings.humanAuthn) ? "verify.humanIdSelfieTitle" : "verify.selfieTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1((ctx_r25.session.settings == null ? null : ctx_r25.session.settings.humanAuthn) ? "verify.humanIdSelfieBody" : "verify.selfieBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r25.session.busy);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.continue"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r25.session.canSkipLivenessStep);
  }
}
function VerifyShellComponent_ng_container_0_div_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r444 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 200)(1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "verify-selfie", 291);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("captured", function VerifyShellComponent_ng_container_0_div_30_Template_verify_selfie_captured_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r444);
      const ctx_r443 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r443.session.onSelfie($event));
    })("permissionDenied", function VerifyShellComponent_ng_container_0_div_30_Template_verify_selfie_permissionDenied_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r444);
      const ctx_r445 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r445.session.openSheet("camera"));
    })("skipped", function VerifyShellComponent_ng_container_0_div_30_Template_verify_selfie_skipped_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r444);
      const ctx_r446 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r446.session.skipLiveness());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1((ctx_r26.session.settings == null ? null : ctx_r26.session.settings.humanAuthn) ? "verify.humanIdSelfieTitle" : "verify.selfieTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("phase", ctx_r26.session.selfiePhase)("isHumanAuthn", !!(ctx_r26.session.settings == null ? null : ctx_r26.session.settings.humanAuthn))("canSkip", ctx_r26.session.canSkipLivenessStep);
  }
}
function VerifyShellComponent_ng_container_0_div_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r449 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 50)(1, "div", 163);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2, "!");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_31_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r449);
      const ctx_r448 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r448.session.tryAgain());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(ctx_r27.session.retryTitleKey || "verify.retryTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r27.session.resolveRetryText(t_r1));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.tryAgain"));
  }
}
const _c8 = function () {
  return [];
};
function VerifyShellComponent_ng_container_0_div_32_verify_human_id_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r457 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "verify-human-id", 296);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("continued", function VerifyShellComponent_ng_container_0_div_32_verify_human_id_1_Template_verify_human_id_continued_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r457);
      const ctx_r456 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r456.session.redirectNow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const humanId_r455 = ctx.ngIf;
    const ctx_r451 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("result", humanId_r455)("publicDataKeys", (ctx_r451.session.settings == null ? null : ctx_r451.session.settings.humanAuthn == null ? null : ctx_r451.session.settings.humanAuthn.publicDataKeys) || _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction0"](4, _c8))("projectName", (ctx_r451.session.project == null ? null : ctx_r451.session.project.name) || "")("showContinue", !!(ctx_r451.session.projectFlow == null ? null : ctx_r451.session.projectFlow.integrations == null ? null : ctx_r451.session.projectFlow.integrations.redirectUrl) || ctx_r451.session.isMobileHandoff);
  }
}
function VerifyShellComponent_ng_container_0_div_32_div_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r459 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 297)(1, "button", 298);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_32_div_2_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r459);
      const ctx_r458 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r458.continueToSignIn());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.continue_to_sign_in"));
  }
}
function VerifyShellComponent_ng_container_0_div_32_ng_template_3_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.humanIdAlreadyIssuedTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.humanIdAlreadyIssuedBody"));
  }
}
function VerifyShellComponent_ng_container_0_div_32_ng_template_3_ng_template_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "h1");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.errorTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.errorBody"));
  }
}
function VerifyShellComponent_ng_container_0_div_32_ng_template_3_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r468 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_32_ng_template_3_button_3_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r468);
      const ctx_r467 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r467.session.redirectNow());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r464 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.submittedContinueBtn", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](1, _c7, ctx_r464.projectName)), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_32_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](0, VerifyShellComponent_ng_container_0_div_32_ng_template_3_ng_container_0_Template, 5, 2, "ng-container", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_div_32_ng_template_3_ng_template_1_Template, 4, 2, "ng-template", null, 299, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_div_32_ng_template_3_button_3_Template, 2, 3, "button", 52);
  }
  if (rf & 2) {
    const _r462 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](2);
    const ctx_r454 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r454.session.registration == null ? null : ctx_r454.session.registration.status) !== "FAILED")("ngIfElse", _r462);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r454.session.projectFlow == null ? null : ctx_r454.session.projectFlow.integrations == null ? null : ctx_r454.session.projectFlow.integrations.redirectUrl);
  }
}
function VerifyShellComponent_ng_container_0_div_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 292);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_div_32_verify_human_id_1_Template, 1, 5, "verify-human-id", 293);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_div_32_div_2_Template, 4, 1, "div", 294);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_div_32_ng_template_3_Template, 4, 3, "ng-template", null, 295, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const _r453 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](4);
    const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r28.session.humanId)("ngIfElse", _r453);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r28.returnTo);
  }
}
function VerifyShellComponent_ng_container_0_div_33_div_1_img_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r491 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "img", 326);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("error", function VerifyShellComponent_ng_container_0_div_33_div_1_img_2_Template_img_error_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r491);
      const ctx_r490 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r490.session.onSubmittedDocError());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const doc_r489 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", doc_r489, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
  }
}
function VerifyShellComponent_ng_container_0_div_33_div_1_ng_template_3_div_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 328);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "rect", 329)(3, "circle", 330)(4, "path", 331);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
}
function VerifyShellComponent_ng_container_0_div_33_div_1_ng_template_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](0, VerifyShellComponent_ng_container_0_div_33_div_1_ng_template_3_div_0_Template, 5, 0, "div", 327);
  }
  if (rf & 2) {
    const ctx_r488 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r488.session.registration == null ? null : ctx_r488.session.registration.documentValidation);
  }
}
function VerifyShellComponent_ng_container_0_div_33_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r494 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 320)(1, "img", 321);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("error", function VerifyShellComponent_ng_container_0_div_33_div_1_Template_img_error_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r494);
      const ctx_r493 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r493.session.onSubmittedSelfieError());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_div_33_div_1_img_2_Template, 1, 1, "img", 322);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_div_33_div_1_ng_template_3_Template, 1, 1, "ng-template", null, 323, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "span", 324);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](7, "path", 325);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const selfie_r485 = ctx.ngIf;
    const _r487 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](4);
    const ctx_r470 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", selfie_r485, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r470.session.submittedDocument)("ngIfElse", _r487);
  }
}
function VerifyShellComponent_ng_container_0_div_33_ng_template_2_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r498 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 333)(1, "img", 334);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("error", function VerifyShellComponent_ng_container_0_div_33_ng_template_2_div_0_Template_img_error_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r498);
      const ctx_r497 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r497.session.onSubmittedDocError());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "span", 324);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "path", 325);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const doc_r496 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("src", doc_r496, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsanitizeUrl"]);
  }
}
function VerifyShellComponent_ng_container_0_div_33_ng_template_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](0, VerifyShellComponent_ng_container_0_div_33_ng_template_2_div_0_Template, 5, 1, "div", 332);
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    const _r473 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](5);
    const ctx_r472 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r472.session.submittedDocument)("ngIfElse", _r473);
  }
}
function VerifyShellComponent_ng_container_0_div_33_ng_template_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 335);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "path", 325);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
}
function VerifyShellComponent_ng_container_0_div_33_p_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p", 306);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r475 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1(ctx_r475.session.verifiedNoticeKey));
  }
}
function VerifyShellComponent_ng_container_0_div_33_p_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "p", 306);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.accountCreated"));
  }
}
function VerifyShellComponent_ng_container_0_div_33_li_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li", 310)(1, "div", 311)(2, "span", 336);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "rect", 329)(5, "path", 337);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 314)(7, "span", 315);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span", 316);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "span", 338);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](13, "path", 182);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r477 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.emailLabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r477.session.activeEmailTarget);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.submittedStatusVerified"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_33_li_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li", 310)(1, "div", 311)(2, "span", 336);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "rect", 339)(5, "path", 340);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 314)(7, "span", 315);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span", 316);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "span", 338);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](13, "path", 182);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r478 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.phoneLabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r478.session.activePhoneTarget);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.submittedStatusVerified"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_33_li_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li", 310)(1, "div", 311)(2, "span", 341);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "circle", 342)(5, "path", 343);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 314)(7, "span", 315);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span", 316);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "span", 344);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.submittedCheckKycDeferred"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.submittedCheckKycDeferredDesc"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.submittedStatusDeferred"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_33_li_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li", 310)(1, "div", 311)(2, "span", 341);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "rect", 345)(5, "circle", 346)(6, "path", 347);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "div", 314)(8, "span", 315);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "span", 316);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "span", 338);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](14, "path", 182);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r480 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.submittedCheckDocument"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"]((ctx_r480.session.template == null ? null : ctx_r480.session.template.title) || (ctx_r480.session.template == null ? null : ctx_r480.session.template.name) || t_r1(ctx_r480.categoryLabel(ctx_r480.session.category)));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.submittedStatusVerified"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_33_li_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li", 310)(1, "div", 311)(2, "span", 348);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "path", 349)(5, "circle", 350);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 314)(7, "span", 315);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span", 316);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "span", 338);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](13, "path", 182);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.submittedCheckLiveness"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.submittedLivenessDesc"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.submittedStatusVerified"), " ");
  }
}
function VerifyShellComponent_ng_container_0_div_33_ng_container_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r507 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 351)(2, "div", 352);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "svg", 174);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "rect", 353)(5, "path", 354);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 355)(7, "strong", 356);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "p", 357);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](11, "button", 358);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_33_ng_container_34_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r507);
      const ctx_r506 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r506.onSubmittedPrimaryAction());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](14, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](15, "path", 359);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r482 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.returnToComputerTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.returnToComputerBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r482.returnTo ? t_r1("verify.continue_to_sign_in") : t_r1("verify.submittedContinueBtn", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](3, _c7, (ctx_r482.session.project == null ? null : ctx_r482.session.project.name) || "Verifik")), " ");
  }
}
const _c9 = function (a0) {
  return {
    seconds: a0
  };
};
function VerifyShellComponent_ng_container_0_div_33_ng_template_35_div_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 361)(1, "p", 362);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "progress", 363);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r509 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.submittedRedirecting", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](3, _c9, ctx_r509.session.redirectSeconds)), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("value", 7 - ctx_r509.session.redirectSeconds);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", t_r1("verify.submittedRedirecting", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](5, _c9, ctx_r509.session.redirectSeconds)));
  }
}
function VerifyShellComponent_ng_container_0_div_33_ng_template_35_Template(rf, ctx) {
  if (rf & 1) {
    const _r512 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "button", 358);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_33_ng_template_35_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r512);
      const ctx_r511 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r511.onSubmittedPrimaryAction());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](4, "path", 359);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_33_ng_template_35_div_5_Template, 4, 7, "div", 360);
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r484 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r484.returnTo ? t_r1("verify.continue_to_sign_in") : t_r1("verify.submittedContinueBtn", _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵpureFunction1"](2, _c7, (ctx_r484.session.project == null ? null : ctx_r484.session.project.name) || "Verifik")), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r484.returnTo && ctx_r484.session.redirectSeconds > 0);
  }
}
function VerifyShellComponent_ng_container_0_div_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 300);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](1, VerifyShellComponent_ng_container_0_div_33_div_1_Template, 8, 3, "div", 301);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_div_33_ng_template_2_Template, 1, 2, "ng-template", null, 302, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_div_33_ng_template_4_Template, 3, 0, "ng-template", null, 303, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 304)(7, "h1", 305);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "p", 306);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](11, VerifyShellComponent_ng_container_0_div_33_p_11_Template, 2, 1, "p", 307);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](12, VerifyShellComponent_ng_container_0_div_33_p_12_Template, 2, 1, "p", 307);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "ul", 308);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](14, VerifyShellComponent_ng_container_0_div_33_li_14_Template, 15, 3, "li", 309);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](15, VerifyShellComponent_ng_container_0_div_33_li_15_Template, 15, 3, "li", 309);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](16, VerifyShellComponent_ng_container_0_div_33_li_16_Template, 13, 3, "li", 309);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](17, VerifyShellComponent_ng_container_0_div_33_li_17_Template, 16, 3, "li", 309);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](18, VerifyShellComponent_ng_container_0_div_33_li_18_Template, 15, 3, "li", 309);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](19, "li", 310)(20, "div", 311)(21, "span", 312);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](22, "svg", 181);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](23, "path", 313);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](24, "div", 314)(25, "span", 315);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](27, "span", 316);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](29, "span", 317);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](30, "svg", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](31, "path", 182);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](33, "div", 318);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](34, VerifyShellComponent_ng_container_0_div_33_ng_container_34_Template, 16, 5, "ng-container", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](35, VerifyShellComponent_ng_container_0_div_33_ng_template_35_Template, 6, 4, "ng-template", null, 319, _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const _r471 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](3);
    const _r483 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵreference"](36);
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r29.session.submittedSelfie)("ngIfElse", _r471);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r29.session.completedWithoutKyc || ctx_r29.session.isContactOnly ? t_r1("verify.submittedSkippedTitle") : t_r1("verify.submittedTitle"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1(ctx_r29.submittedSubtitleKey), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r29.session.verifiedNoticeKey);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r29.session.showAccountCreated);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r29.showSubmittedEmailRow);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r29.showSubmittedPhoneRow);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r29.showDeferredKycRow);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r29.session.registration == null ? null : ctx_r29.session.registration.documentValidation);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", !ctx_r29.session.skippedLiveness && (ctx_r29.session.registration == null ? null : ctx_r29.session.registration.biometricValidation));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.submittedCheckSecurity"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.submittedSecurityDesc"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", t_r1("verify.submittedStatusProtected"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r29.session.isMobileHandoff)("ngIfElse", _r483);
  }
}
function VerifyShellComponent_ng_container_0_div_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 364);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "svg", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](2, "rect", 365)(3, "path", 366);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("login.secured_by"));
  }
}
function VerifyShellComponent_ng_container_0_aside_35_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "aside", 367);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "div", 368);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("background-image", "url(" + ctx_r31.bannerImage + ")")("background-color", ctx_r31.bannerBgColor);
  }
}
function VerifyShellComponent_ng_container_0_div_36_Template(rf, ctx) {
  if (rf & 1) {
    const _r517 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 369);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_36_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r517);
      const ctx_r516 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r516.session.closeSheet());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_2_li_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li")(1, "span", 374);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 219);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "path", 375)(4, "circle", 376)(5, "path", 377)(6, "path", 378);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "span", 379);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span", 380);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "svg", 381);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](11, "path", 382);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.passport"));
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_2_li_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li")(1, "span", 374);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 219);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "rect", 383)(4, "circle", 384)(5, "path", 385)(6, "path", 386);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "span", 379);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span", 380);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "svg", 381);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](11, "path", 382);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.license"));
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_2_li_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li")(1, "span", 374);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](2, "svg", 219);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](3, "rect", 383)(4, "circle", 387)(5, "path", 388)(6, "path", 389);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "span", 379);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span", 380);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "svg", 381);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](11, "path", 382);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.nationalId"));
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div")(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p", 372);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "ul", 373);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, VerifyShellComponent_ng_container_0_div_37_div_2_li_6_Template, 12, 1, "li", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, VerifyShellComponent_ng_container_0_div_37_div_2_li_7_Template, 12, 1, "li", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, VerifyShellComponent_ng_container_0_div_37_div_2_li_8_Template, 12, 1, "li", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r518 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.acceptedTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.acceptedBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r518.session.settings == null ? null : ctx_r518.session.settings.usePassport);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r518.session.settings == null ? null : ctx_r518.session.settings.useLicense);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r518.session.settings == null ? null : ctx_r518.session.settings.useGovernmentId);
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_3_li_4_span_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](1, "\u2713");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_3_li_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r535 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li")(1, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_37_div_3_li_4_Template_button_click_1_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r535);
      const lang_r532 = restoredCtx.$implicit;
      const ctx_r534 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r534.session.selectLanguage(lang_r532.id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_div_37_div_3_li_4_span_3_Template, 2, 0, "span", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const lang_r532 = ctx.$implicit;
    const ctx_r531 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", lang_r532.label, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", lang_r532.id === ctx_r531.session.activeLang);
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div")(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "ul", 390);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_div_37_div_3_li_4_Template, 4, 2, "li", 391);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r519 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.languageTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngForOf", ctx_r519.session.languages);
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r538 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div")(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "ul", 390)(4, "li")(5, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_37_div_4_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r538);
      const ctx_r537 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r537.session.copyLink());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "li")(8, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_37_div_4_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r538);
      const ctx_r539 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r539.session.continueOnDevice());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r520 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.otherOptions"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](ctx_r520.session.copied ? t_r1("verify.copied") : t_r1("verify.copyLink"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.continueHere"));
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_5_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r544 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 66)(1, "span", 392);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "div", 394)(4, "button", 395);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_37_div_5_div_5_Template_button_click_4_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r544);
      const ctx_r543 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r543.session.selectDocumentMethod("scan"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "span", 396);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "svg", 219);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](7, "path", 397)(8, "circle", 398);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "span", 399)(10, "strong", 400);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](12, "small", 401);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](14, "button", 395);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_37_div_5_div_5_Template_button_click_14_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r544);
      const ctx_r545 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r545.session.selectDocumentMethod("upload"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](15, "span", 396);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](16, "svg", 219);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](17, "path", 220)(18, "polyline", 221)(19, "line", 222);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](20, "span", 399)(21, "strong", 400);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](22);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](23, "small", 401);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](24);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r541 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.methodLabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-label", t_r1("verify.methodLabel"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("active", ctx_r541.session.effectiveDocumentMethod === "scan");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-checked", ctx_r541.session.effectiveDocumentMethod === "scan");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.methodScan"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.methodScanHint"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("active", ctx_r541.session.effectiveDocumentMethod === "upload");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("aria-checked", ctx_r541.session.effectiveDocumentMethod === "upload");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.methodUpload"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.methodUploadHint"));
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_5_div_14_Template(rf, ctx) {
  if (rf & 1) {
    const _r548 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 66)(1, "span", 392);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "verify-select", 393);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("valueChange", function VerifyShellComponent_ng_container_0_div_37_div_5_div_14_Template_verify_select_valueChange_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r548);
      const ctx_r547 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r547.session.selectTemplate($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    const ctx_r542 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.template"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ariaLabel", t_r1("verify.template"))("options", ctx_r542.templateOptions)("value", ctx_r542.session.template);
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r551 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div")(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_37_div_5_div_5_Template, 25, 12, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](6, "div", 66)(7, "span", 392);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "verify-select", 393);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("valueChange", function VerifyShellComponent_ng_container_0_div_37_div_5_Template_verify_select_valueChange_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r551);
      const ctx_r550 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r550.session.selectCountry($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](10, "div", 66)(11, "span", 392);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](13, "verify-select", 393);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("valueChange", function VerifyShellComponent_ng_container_0_div_37_div_5_Template_verify_select_valueChange_13_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r551);
      const ctx_r552 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r552.session.selectCategory($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](14, VerifyShellComponent_ng_container_0_div_37_div_5_div_14_Template, 4, 4, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r521 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.documentTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r521.session.uploadOnlyDocumentMethod ? t_r1("verify.documentBodyUpload") : ctx_r521.session.bothDocumentMethodsAllowed ? t_r1("verify.documentBodyBoth") : t_r1("verify.documentBody"), " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r521.session.bothDocumentMethodsAllowed);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.country"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ariaLabel", t_r1("verify.country"))("options", ctx_r521.countryOptions)("value", ctx_r521.session.country);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.category"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ariaLabel", t_r1("verify.category"))("options", ctx_r521.categoryOptions(t_r1))("value", ctx_r521.session.category);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r521.session.templates.length);
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r555 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div")(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](5, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_37_div_6_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r555);
      const ctx_r554 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r554.session.grantCamera());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.cameraTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.cameraBody"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.grantAccess"));
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_7_li_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r559 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "li")(1, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_37_div_7_li_10_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r559);
      const ctx_r558 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](4);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r558.pickFile());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3).$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.selectFile"));
  }
}
function VerifyShellComponent_ng_container_0_div_37_div_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r562 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div")(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "ul", 390)(4, "li")(5, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_37_div_7_Template_button_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r562);
      const ctx_r561 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r561.session.anotherDevice());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](7, "li")(8, "button", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_37_div_7_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r562);
      const ctx_r563 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r563.session.setMode("auto"));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](10, VerifyShellComponent_ng_container_0_div_37_div_7_li_10_Template, 3, 1, "li", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2).$implicit;
    const ctx_r523 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.troubleTitle"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.anotherDevice"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate"](t_r1("verify.captureAuto"));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r523.session.settings == null ? null : ctx_r523.session.settings.uploadAllowed);
  }
}
function VerifyShellComponent_ng_container_0_div_37_Template(rf, ctx) {
  if (rf & 1) {
    const _r566 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](0, "div", 370);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelement"](1, "div", 371);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_div_37_div_2_Template, 9, 5, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](3, VerifyShellComponent_ng_container_0_div_37_div_3_Template, 5, 2, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](4, VerifyShellComponent_ng_container_0_div_37_div_4_Template, 10, 3, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](5, VerifyShellComponent_ng_container_0_div_37_div_5_Template, 15, 12, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, VerifyShellComponent_ng_container_0_div_37_div_6_Template, 7, 3, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, VerifyShellComponent_ng_container_0_div_37_div_7_Template, 11, 4, "div", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](8, "button", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("click", function VerifyShellComponent_ng_container_0_div_37_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r566);
      const ctx_r565 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r565.session.sheet === "document" ? ctx_r565.session.confirmDocument() : ctx_r565.session.closeSheet());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]().$implicit;
    const ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r33.session.sheet === "acceptedIds");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r33.session.sheet === "language");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r33.session.sheet === "otherOptions");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r33.session.sheet === "document");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r33.session.sheet === "camera");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r33.session.sheet === "trouble");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("disabled", ctx_r33.session.sheet === "document" && (!ctx_r33.session.country || !ctx_r33.session.category || ctx_r33.session.templates.length > 0 && !ctx_r33.session.template));
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtextInterpolate1"](" ", ctx_r33.session.sheet === "document" ? t_r1("verify.continue") : t_r1("verify.back"), " ");
  }
}
function VerifyShellComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r569 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](1, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](2, VerifyShellComponent_ng_container_0_button_2_Template, 8, 3, "button", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](3, "div", 3)(4, "div", 4)(5, "section", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](6, VerifyShellComponent_ng_container_0_header_6_Template, 5, 8, "header", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](7, VerifyShellComponent_ng_container_0_div_7_Template, 2, 1, "div", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](8, VerifyShellComponent_ng_container_0_div_8_Template, 9, 4, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](9, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](10, VerifyShellComponent_ng_container_0_p_10_Template, 2, 1, "p", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](11, VerifyShellComponent_ng_container_0_div_11_Template, 2, 0, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](12, VerifyShellComponent_ng_container_0_div_12_Template, 5, 2, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](13, VerifyShellComponent_ng_container_0_div_13_Template, 6, 5, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](14, VerifyShellComponent_ng_container_0_div_14_Template, 7, 3, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](15, VerifyShellComponent_ng_container_0_form_15_Template, 19, 22, "form", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](16, VerifyShellComponent_ng_container_0_form_16_Template, 4, 4, "form", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](17, VerifyShellComponent_ng_container_0_form_17_Template, 4, 4, "form", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](18, VerifyShellComponent_ng_container_0_div_18_Template, 24, 17, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](19, VerifyShellComponent_ng_container_0_div_19_Template, 24, 15, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](20, VerifyShellComponent_ng_container_0_div_20_Template, 11, 6, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](21, VerifyShellComponent_ng_container_0_div_21_Template, 4, 2, "div", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](22, VerifyShellComponent_ng_container_0_div_22_Template, 17, 6, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](23, VerifyShellComponent_ng_container_0_div_23_Template, 7, 4, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](24, VerifyShellComponent_ng_container_0_div_24_Template, 10, 9, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](25, VerifyShellComponent_ng_container_0_div_25_Template, 7, 3, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](26, VerifyShellComponent_ng_container_0_div_26_Template, 7, 4, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](27, VerifyShellComponent_ng_container_0_div_27_Template, 10, 9, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](28, VerifyShellComponent_ng_container_0_div_28_Template, 20, 17, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](29, VerifyShellComponent_ng_container_0_div_29_Template, 13, 5, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](30, VerifyShellComponent_ng_container_0_div_30_Template, 4, 4, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](31, VerifyShellComponent_ng_container_0_div_31_Template, 9, 3, "div", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](32, VerifyShellComponent_ng_container_0_div_32_Template, 5, 3, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](33, VerifyShellComponent_ng_container_0_div_33_Template, 37, 16, "div", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](34, VerifyShellComponent_ng_container_0_div_34_Template, 6, 1, "div", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](35, VerifyShellComponent_ng_container_0_aside_35_Template, 2, 4, "aside", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](36, VerifyShellComponent_ng_container_0_div_36_Template, 1, 0, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](37, VerifyShellComponent_ng_container_0_div_37_Template, 10, 8, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementStart"](38, "input", 24, 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵlistener"]("change", function VerifyShellComponent_ng_container_0_Template_input_change_38_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵrestoreView"](_r569);
      const ctx_r568 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵresetView"](ctx_r568.onFile($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵstyleProp"]("--style-cta", ctx_r0.brandCtaColor)("--style-cta-shadow", ctx_r0.brandCtaShadow)("--accent", ctx_r0.brandAccentColor)("--style-mark", ctx_r0.brandAccentColor)("--style-progress-fill", ctx_r0.brandAccentColor)("--style-focus", ctx_r0.brandAccentColor)("--style-segment-on-text", ctx_r0.brandSegmentOnText)("--style-cta-text", ctx_r0.brandCtaTextColor)("--accent-text", ctx_r0.brandCtaTextColor)("--title", (ctx_r0.session.project == null ? null : ctx_r0.session.project.branding == null ? null : ctx_r0.session.project.branding.titleColor) || null)("--style-ink", (ctx_r0.session.project == null ? null : ctx_r0.session.project.branding == null ? null : ctx_r0.session.project.branding.titleColor) || null)("--body", (ctx_r0.session.project == null ? null : ctx_r0.session.project.branding == null ? null : ctx_r0.session.project.branding.textColor) || null)("--style-body", (ctx_r0.session.project == null ? null : ctx_r0.session.project.branding == null ? null : ctx_r0.session.project.branding.textColor) || null)("--style-page", (ctx_r0.session.project == null ? null : ctx_r0.session.project.branding == null ? null : ctx_r0.session.project.branding.backgroundColor) || null)("--style-page-mobile", (ctx_r0.session.project == null ? null : ctx_r0.session.project.branding == null ? null : ctx_r0.session.project.branding.backgroundColor) || null)("--branding-image-bg", ctx_r0.bannerBgColor);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("compact", ctx_r0.session.compact)("has-banner", ctx_r0.hasBanner);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngClass", "style-" + ctx_r0.styleId);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵattribute"]("data-style", ctx_r0.styleId);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.session.screen !== "loading" && ctx_r0.session.languages.length > 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵclassProp"]("dimmed", ctx_r0.session.sheet);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.session.showHeader);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.session.showHeader);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.session.repContext && ctx_r0.session.screen !== "loading");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitch", ctx_r0.session.screen);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", (ctx_r0.styleId === "c" || ctx_r0.styleId === "d") && ctx_r0.session.screen !== "submitted" && ctx_r0.session.screen !== "humanId");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "loading");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "upgrade");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "countryBlocked");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "error");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "signup");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "emailCode");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "phoneCode");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "kycPrompt");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "consent");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "decline");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "handoff");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "ready");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "front");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "reviewFront");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "flip");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "back");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "reviewBack");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "ocrReview");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "selfieIntro");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "selfie");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "retry");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "humanId");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngSwitchCase", "submitted");
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.showTrustFooter);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.hasBanner);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.session.sheet);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵproperty"]("ngIf", ctx_r0.session.sheet);
  }
}
class VerifyShellComponent {
  constructor(session, _cdr, _countries, _route, _router, _smartLink) {
    this.session = session;
    this._cdr = _cdr;
    this._countries = _countries;
    this._route = _route;
    this._router = _router;
    this._smartLink = _smartLink;
    this.boxes = [0, 1, 2, 3, 4, 5];
    this.isDraggingFile = false;
    this.styleId = "a";
    this.logoMetrics = {
      ..._verify_style__WEBPACK_IMPORTED_MODULE_10__.DEFAULT_VERIFY_LOGO_METRICS
    };
    this.returnTo = null;
    this._destroy$ = new rxjs__WEBPACK_IMPORTED_MODULE_14__.Subject();
    this._preview = null;
    this._qrUrl = "";
    this._qrCanvasEl = null;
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
    this.session.changed.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_15__.takeUntil)(this._destroy$)).subscribe(() => {
      if (this.session.projectFlow?.target === "business" && !this.session.isRepresentativeKyc) {
        this._router.navigate(["/verify-business", this.session.projectId], {
          queryParamsHandling: "preserve",
          replaceUrl: true
        });
        return;
      }
      this._applyStyle();
      this._cdr.detectChanges();
    });
    (0,rxjs__WEBPACK_IMPORTED_MODULE_16__.combineLatest)([this._route.paramMap, this._route.queryParamMap]).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_15__.takeUntil)(this._destroy$)).subscribe(([params, query]) => {
      const parsedEntry = (0,app_core_validation__WEBPACK_IMPORTED_MODULE_9__.parseVerifyEntry)({
        projectId: params.get("projectId") || "",
        token: query.get("token"),
        style: query.get("style"),
        order: query.get("order"),
        reverify: query.get("reverify"),
        smartLink: query.get("smartLink"),
        smartLinkSession: query.get("smartLinkSession"),
        smartLinkToken: query.get("smartLinkToken"),
        t: query.get("t"),
        rep: query.get("rep"),
        handoff: query.get("handoff"),
        requireKyc: query.get("requireKyc"),
        requireDocument: query.get("requireDocument"),
        email: query.get("email"),
        phone: query.get("phone"),
        countryCode: query.get("countryCode"),
        fullName: query.get("fullName"),
        returnTo: query.get("returnTo")
      });
      if (!parsedEntry.success) {
        return;
      }
      const projectId = parsedEntry.data.projectId;
      this._preview = parsedEntry.data.style || null;
      this.session.previewStyle = (0,_verify_style__WEBPACK_IMPORTED_MODULE_10__.parseVerifyStyle)(this._preview);
      this.session.orderOverride = (0,app_core_classes_project_flow_class__WEBPACK_IMPORTED_MODULE_8__.flowOrderFromQuery)(parsedEntry.data.order) || null;
      const redeemedToken = typeof history !== "undefined" ? history.state?.kybRedeemedToken : undefined;
      const queryToken = parsedEntry.data.token;
      const rawToken = (0,app_core_validation__WEBPACK_IMPORTED_MODULE_9__.parseOptionalSdkField)(app_core_validation__WEBPACK_IMPORTED_MODULE_9__.sdkTokenSchema, redeemedToken) || queryToken || undefined;
      const reverifyMode = parsedEntry.data.reverify;
      const smartLinkCode = parsedEntry.data.smartLink;
      const smartLinkToken = parsedEntry.data.smartLinkToken || null;
      if (smartLinkCode) {
        const slParams = new URLSearchParams();
        slParams.set("smartLink", smartLinkCode);
        if (smartLinkToken) slParams.set("smartLinkToken", smartLinkToken);
        this._smartLink?.captureFromUrl(`?${slParams.toString()}`);
      }
      const requireKyc = parsedEntry.data.requireKyc;
      const requireDocument = parsedEntry.data.requireDocument;
      const prefillEmail = parsedEntry.data.email;
      const prefillPhone = parsedEntry.data.phone;
      const prefillCountryCode = parsedEntry.data.countryCode;
      const prefillFullName = parsedEntry.data.fullName;
      const isRepToken = Boolean(rawToken && !(0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_1__.isUsableAppRegistrationSessionToken)(rawToken));
      this.session.isRepresentativeKyc = Boolean(isRepToken || parsedEntry.data.rep || this.session.projectFlow?.target === "business");
      if (parsedEntry.data.handoff) {
        this.session.markMobileHandoff(projectId);
      }
      this.returnTo = this._sanitizeReturnTo(parsedEntry.data.returnTo || null);
      this.session.hasReturnTo = Boolean(this.returnTo);
      this._applyStyle();
      this.session.open(projectId, rawToken, {
        requireKyc,
        requireDocument,
        reverifyMode,
        prefill: {
          email: prefillEmail,
          phone: prefillPhone,
          countryCode: prefillCountryCode,
          fullName: prefillFullName
        }
      });
      if (typeof window !== "undefined" && window.history?.replaceState && (smartLinkToken || reverifyMode && queryToken)) {
        const cleanParams = new URLSearchParams(window.location.search);
        cleanParams.delete("smartLinkToken");
        cleanParams.delete("t");
        if (reverifyMode && queryToken) cleanParams.delete("token");
        const qs = cleanParams.toString();
        window.history.replaceState(window.history.state, "", `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash || ""}`);
      }
    });
  }
  ngAfterViewChecked() {
    if (this.session.screen !== "handoff" || !this.qr?.nativeElement) return;
    if (this._qrUrl === this.session.sessionUrl && this._qrCanvasEl === this.qr.nativeElement) return;
    this._qrUrl = this.session.sessionUrl;
    this._qrCanvasEl = this.qr.nativeElement;
    void qrcode__WEBPACK_IMPORTED_MODULE_0__.toCanvas(this.qr.nativeElement, this.session.sessionUrl, {
      margin: 1,
      width: 220
    });
  }
  ngOnDestroy() {
    this._compactMql?.removeEventListener?.("change", this._onCompactChange);
    this._destroy$.next();
    this._destroy$.complete();
  }
  get segments() {
    if (!this.session.settings) return [];
    if (this.session.isRepresentativeKyc) {
      const repSegments = [];
      if (this.session.settings.document !== "skip") repSegments.push("document");
      if (this.session.settings.liveness !== "skip") repSegments.push("selfie");
      repSegments.push("done");
      return repSegments;
    }
    return (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.progressSegments)((0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.hasContactBlock)(this.session.settings), this.session.settings.document !== "skip", this.session.settings.liveness !== "skip");
  }
  get progressAt() {
    if (!this.session.settings) return 0;
    if (this.session.isRepresentativeKyc) {
      const segs = this.segments;
      if (this.session.screen === "submitted" || this.session.screen === "humanId") return segs.length - 1;
      if (this.session.screen === "selfieIntro" || this.session.screen === "selfie" || this.session.screen === "retry") {
        return Math.max(0, segs.indexOf("selfie"));
      }
      return 0;
    }
    return (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.progressIndex)(this.session.screen, (0,_verify_flow__WEBPACK_IMPORTED_MODULE_7__.hasContactBlock)(this.session.settings), this.session.settings.document !== "skip", this.session.settings.liveness !== "skip");
  }
  get languageLabel() {
    return this.session.languages.find(lang => lang.id === this.session.activeLang)?.label || this.session.activeLang;
  }
  get activeLangShort() {
    return (this.session.activeLang || "en").toUpperCase();
  }
  get showBrandName() {
    const name = this.session.project?.name;
    if (!name) return false;
    if (!this.session.project?.branding?.logo) return true;
    return this.logoMetrics.shape !== "wide" && this.logoMetrics.shape !== "ultrawide";
  }
  get brandCtaColor() {
    return (0,_verify_style__WEBPACK_IMPORTED_MODULE_10__.resolveBrandCta)(this.styleId, this.session.project?.branding?.buttonColor, this.session.project?.branding?.buttonTextColor).background;
  }
  get brandCtaTextColor() {
    return (0,_verify_style__WEBPACK_IMPORTED_MODULE_10__.resolveBrandCta)(this.styleId, this.session.project?.branding?.buttonColor, this.session.project?.branding?.buttonTextColor).text;
  }
  get brandAccentColor() {
    return (0,_verify_style__WEBPACK_IMPORTED_MODULE_10__.resolveBrandAccent)(this.styleId, this.brandCtaColor);
  }
  get brandSegmentOnText() {
    return (0,_verify_style__WEBPACK_IMPORTED_MODULE_10__.resolveSegmentOnText)(this.styleId, this.brandCtaColor);
  }
  get brandCtaShadow() {
    return (0,_verify_style__WEBPACK_IMPORTED_MODULE_10__.resolveBrandCtaShadow)(this.styleId, this.brandCtaColor);
  }
  get showDeferredKycRow() {
    return Boolean(this.session.completedWithoutKyc && !this.session.isContactOnly);
  }
  get submittedSubtitleKey() {
    if (this.session.isContactOnly) {
      return "verify.return_to_signin_hint";
    }
    if (this.session.completedWithoutKyc) {
      return "verify.submittedSkippedSubtitle";
    }
    return "verify.submittedSubtitle";
  }
  get showSubmittedEmailRow() {
    return Boolean(this.session.isContactOnly && this.session.settings?.email && this.session.activeEmailTarget);
  }
  get showSubmittedPhoneRow() {
    return Boolean(this.session.isContactOnly && this.session.settings?.phone && this.session.activePhoneTarget);
  }
  onSubmittedPrimaryAction() {
    if (this.returnTo) {
      this.continueToSignIn();
      return;
    }
    this.session.redirectNow();
  }
  get signInHref() {
    if (this.returnTo) return this.returnTo;
    if (this.session.hasLoginFlow && this.session.projectId) {
      return `/sign-in/${this.session.projectId}`;
    }
    return null;
  }
  get showTrustFooter() {
    const screen = this.session.screen;
    return screen !== "loading" && screen !== "front" && screen !== "back" && screen !== "selfie";
  }
  goToSignIn(event) {
    event?.preventDefault();
    if (!this.signInHref) return;
    this._router.navigateByUrl(this.signInHref);
  }
  get bannerImage() {
    const b = this.session.project?.branding;
    const img = b?.image || b?.rightImage;
    return typeof img === "string" ? img.trim() : "";
  }
  get hasBanner() {
    return this.bannerImage.length > 0;
  }
  get bannerBgColor() {
    const b = this.session.project?.branding;
    return b?.imageBackgroundColor || b?.rightBackgroundColor || "#f9fafb";
  }
  get projectName() {
    const name = this.session.project?.name;
    return typeof name === "string" && name.trim() ? name.trim() : "Verifik";
  }
  onLogoLoad(event) {
    const img = event.target;
    if (!img) return;
    this.logoMetrics = (0,_verify_style__WEBPACK_IMPORTED_MODULE_10__.resolveLogoMetrics)(img.naturalWidth, img.naturalHeight);
    this._cdr.detectChanges();
  }
  get dialCodes() {
    return this._countries.countryCodes;
  }
  get countryOptions() {
    return this.session.countries.map(country => ({
      label: country.country,
      value: country.country
    }));
  }
  categoryOptions(translate) {
    return this.session.categories.map(category => ({
      label: translate(this.categoryLabel(category)),
      value: category
    }));
  }
  get templateOptions() {
    return this.session.templates.map(template => ({
      label: template.name || template.documentCategory,
      value: template
    }));
  }
  categoryLabel(category) {
    if (category === "passport") return "verify.passport";
    if (category === "license") return "verify.license";
    return "verify.nationalId";
  }
  hasAdditionalField(field) {
    return Boolean(this.session.settings?.additionalFields?.includes(field));
  }
  onDateOfBirthChange(value) {
    this.session.draft.dateOfBirth = value;
    if (!value || !this.hasAdditionalField("age")) return;
    const dob = new Date(value);
    if (Number.isNaN(dob.getTime())) return;
    const today = new Date();
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    const d = today.getDate() - dob.getDate();
    if (m < 0 || m === 0 && d < 0) age--;
    if (age >= 0 && age <= 120) {
      this.session.draft.age = String(age);
    }
  }
  canContinue() {
    const draft = this.session.draft;
    if (this.session.screen === "signup") {
      const settings = this.session.settings;
      const named = settings?.firstName || settings?.lastName ? Boolean(draft.firstName.trim() && draft.lastName.trim()) : settings?.fullName ? Boolean(draft.fullName.trim()) : true;
      const emailOk = !settings?.email || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim());
      const phoneOk = !settings?.phone || draft.phone.replace(/\D/g, "").length >= 6 && Boolean(draft.phoneGateway);
      const agreed = !(settings?.showTerms || settings?.showPrivacy) || draft.agreements;
      const genderOk = !this.hasAdditionalField("gender") || Boolean(draft.gender.trim());
      const dobOk = !this.hasAdditionalField("dateOfBirth") || Boolean(draft.dateOfBirth.trim());
      const ageNum = Number(draft.age);
      const ageOk = !this.hasAdditionalField("age") || Boolean(String(draft.age).trim()) && ageNum >= 18 && ageNum <= 120;
      const addressOk = !this.hasAdditionalField("address") || Boolean(draft.addressLine1.trim() && draft.city.trim() && draft.state.trim());
      const postalOk = !this.hasAdditionalField("postalCode") || /^[A-Za-z0-9\s\-]{3,12}$/.test(draft.postalCode.trim());
      const countryOk = !this.hasAdditionalField("country") || Boolean(draft.country.trim());
      return named && emailOk && phoneOk && agreed && genderOk && dobOk && ageOk && addressOk && postalOk && countryOk;
    }
    if (this.session.screen === "emailCode" || this.session.screen === "phoneCode") return draft.otp.replace(/\D/g, "").length === 6;
    return true;
  }
  otpAt(index) {
    return this.session.draft.otp[index] || "";
  }
  onOtp(event, index) {
    this.session.clearOtpMessages();
    const input = event.target;
    const cleaned = input.value.replace(/\D/g, "");
    if (cleaned.length > 1) {
      this.session.draft.otp = cleaned.slice(0, 6);
      input.value = this.session.draft.otp[index] || "";
      return;
    }
    const digit = cleaned.slice(-1);
    const chars = this.session.draft.otp.padEnd(6, " ").split("");
    chars[index] = digit || " ";
    this.session.draft.otp = chars.join("").replace(/\s/g, "").slice(0, 6);
    input.value = digit;
    const next = input.nextElementSibling;
    if (digit && next) next.focus();
  }
  onOtpKeydown(event, index) {
    if (event.key !== "Backspace") return;
    const input = event.target;
    if (!input.value && index > 0) {
      const prev = input.previousElementSibling;
      if (prev) {
        event.preventDefault();
        const chars = this.session.draft.otp.padEnd(6, " ").split("");
        chars[index - 1] = " ";
        this.session.draft.otp = chars.join("").replace(/\s/g, "").slice(0, 6);
        prev.value = "";
        prev.focus();
      }
    }
  }
  onOtpPaste(event) {
    const text = event.clipboardData?.getData("text")?.replace(/\D/g, "").slice(0, 6) || "";
    if (!text) return;
    event.preventDefault();
    this.session.clearOtpMessages();
    this.session.draft.otp = text;
  }
  shutter() {
    this.camera?.shutter();
  }
  _applyStyle() {
    const flow = this.session.projectFlow;
    this.styleId = (0,_verify_style__WEBPACK_IMPORTED_MODULE_10__.resolveVerifyStyle)(this._preview, flow?.verifyStyle, flow?.enrollmentClient);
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
    sheet.href = _verify_style__WEBPACK_IMPORTED_MODULE_10__.VERIFY_FONT_HREF;
    document.head.appendChild(sheet);
  }
  pickFile() {
    this.file?.nativeElement.click();
  }
  onDragOver(event) {
    event.preventDefault();
    event.stopPropagation();
    if (!this.isDraggingFile) this.isDraggingFile = true;
  }
  onDragLeave(event) {
    event.preventDefault();
    event.stopPropagation();
    this.isDraggingFile = false;
  }
  onFileDrop(event) {
    event.preventDefault();
    event.stopPropagation();
    this.isDraggingFile = false;
    const file = event.dataTransfer?.files?.[0];
    if (file) this._readSelectedFile(file);
  }
  onFile(event) {
    const input = event.target;
    const file = input.files?.[0];
    if (!file) return;
    this._readSelectedFile(file, () => {
      input.value = "";
    });
  }
  _readSelectedFile(file, afterRead) {
    const reader = new FileReader();
    reader.onload = () => {
      const raw = String(reader.result || "");
      this.session.useFile({
        base64Image: raw.replace(/^data:.*;base64,/, ""),
        front: this.session.captureSide === "front",
        inputMethod: "FILE_UPLOAD",
        rawImage: raw,
        source: "document"
      });
      afterRead?.();
    };
    reader.readAsDataURL(file);
  }
  _sanitizeReturnTo(url) {
    if (!url) return null;
    try {
      const decoded = decodeURIComponent(url).trim();
      if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(decoded)) return null;
      if (decoded.startsWith("//") || decoded.includes("\\")) return null;
      const safeRegex = /^\/sign-in\/[a-zA-Z0-9_\-]+(\?[a-zA-Z0-9_=&%-]*)?$/;
      return safeRegex.test(decoded) ? decoded : null;
    } catch {
      return null;
    }
  }
  continueToSignIn() {
    if (this.returnTo) {
      this._router.navigateByUrl(this.returnTo);
    }
  }
  static #_ = this.ɵfac = function VerifyShellComponent_Factory(t) {
    return new (t || VerifyShellComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_verify_session_service__WEBPACK_IMPORTED_MODULE_6__.VerifySessionService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_13__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](app_core_services_country_service__WEBPACK_IMPORTED_MODULE_11__.CountryService), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_17__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_17__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdirectiveInject"](_smart_link_smart_link_runtime_service__WEBPACK_IMPORTED_MODULE_12__.SmartLinkRuntimeService, 8));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineComponent"]({
    type: VerifyShellComponent,
    selectors: [["verify-shell"]],
    viewQuery: function VerifyShellComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_c1, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵviewQuery"](_verify_camera_component__WEBPACK_IMPORTED_MODULE_2__.VerifyCameraComponent, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.qr = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.file = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵloadQuery"]()) && (ctx.camera = _t.first);
      }
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵProvidersFeature"]([_verify_session_service__WEBPACK_IMPORTED_MODULE_6__.VerifySessionService]), _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "page", 3, "ngClass"], ["type", "button", "class", "lang-top", 3, "click", 4, "ngIf"], [1, "shell-layout"], [1, "shell-main"], [1, "card"], ["class", "top", 4, "ngIf"], ["class", "progress", 4, "ngIf"], ["class", "rep-context-banner", "style", "\n\t\t\t\t\t\t\tmargin: 0 24px 8px;\n\t\t\t\t\t\t\tpadding: 10px 14px;\n\t\t\t\t\t\t\tborder-radius: 10px;\n\t\t\t\t\t\t\tbackground: rgba(16, 185, 129, 0.08);\n\t\t\t\t\t\t\tborder: 1px solid rgba(16, 185, 129, 0.25);\n\t\t\t\t\t\t\tdisplay: flex;\n\t\t\t\t\t\t\talign-items: center;\n\t\t\t\t\t\t\tjustify-content: space-between;\n\t\t\t\t\t\t\tgap: 12px;\n\t\t\t\t\t\t\tfont-size: 13px;\n\t\t\t\t\t\t", 4, "ngIf"], [1, "body", 3, "ngSwitch"], ["class", "eyebrow", 4, "ngIf"], ["class", "center", 4, "ngSwitchCase"], ["class", "form", 3, "is-busy", "ngSubmit", 4, "ngSwitchCase"], ["class", "center kyc-prompt-view", 4, "ngSwitchCase"], ["class", "center handoff-view", 4, "ngSwitchCase"], ["class", "capture", 4, "ngSwitchCase"], ["class", "form", 4, "ngSwitchCase"], ["class", "form ocr-review", 3, "is-busy", 4, "ngSwitchCase"], ["class", "center human-id-screen", 4, "ngSwitchCase"], ["class", "submitted-screen center", 4, "ngSwitchCase"], ["class", "verify-trust", 4, "ngIf"], ["class", "shell-banner", "aria-hidden", "true", 4, "ngIf"], ["class", "sheet-backdrop", "aria-hidden", "true", 3, "click", 4, "ngIf"], ["class", "sheet", 4, "ngIf"], ["hidden", "", "type", "file", "accept", "image/*", 3, "change"], ["file", ""], ["type", "button", 1, "lang-top", 3, "click"], ["viewBox", "0 0 24 24", "aria-hidden", "true"], ["cx", "12", "cy", "12", "r", "8.5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M3.5 12h17M12 3.5c2.4 2.4 3.6 5.2 3.6 8.5s-1.2 6.1-3.6 8.5c-2.4-2.4-3.6-5.2-3.6-8.5S9.6 5.9 12 3.5Z", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["viewBox", "0 0 16 16", "aria-hidden", "true", 1, "lang-top-caret"], ["d", "M4.5 6.5 8 10l3.5-3.5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "top"], ["type", "button", "class", "back", 3, "click", 4, "ngIf"], [1, "brand"], [3, "src", "alt", "ngClass", "load", 4, "ngIf"], ["class", "brand-name", 4, "ngIf"], ["type", "button", 1, "back", 3, "click"], ["d", "M15 5 8 12l7 7", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], [3, "src", "alt", "ngClass", "load"], [1, "brand-name"], [1, "progress"], [3, "filled", 4, "ngFor", "ngForOf"], [1, "rep-context-banner", 2, "margin", "0 24px 8px", "padding", "10px 14px", "border-radius", "10px", "background", "rgba(16, 185, 129, 0.08)", "border", "1px solid rgba(16, 185, 129, 0.25)", "display", "flex", "align-items", "center", "justify-content", "space-between", "gap", "12px", "font-size", "13px"], [2, "display", "flex", "flex-direction", "column", "gap", "2px", "min-width", "0"], [2, "font-weight", "600", "color", "var(--style-ink, #0f172a)", "white-space", "nowrap", "overflow", "hidden", "text-overflow", "ellipsis"], [2, "font-size", "12px", "color", "var(--style-body, #475569)"], [4, "ngIf"], [2, "font-size", "11px", "font-weight", "600", "text-transform", "uppercase", "letter-spacing", "0.04em", "padding", "3px 8px", "border-radius", "999px", "background", "rgba(16, 185, 129, 0.16)", "color", "#047857", "white-space", "nowrap"], [1, "eyebrow"], [1, "center"], [1, "spinner"], ["type", "button", "class", "primary", 3, "click", 4, "ngIf"], ["type", "button", 1, "primary", 3, "click"], [1, "form", 3, "ngSubmit"], ["class", "signup-signin-link", 4, "ngIf"], ["class", "field", 4, "ngIf"], ["class", "choices", 4, "ngIf"], ["class", "check", 4, "ngIf"], ["type", "submit", 1, "primary", 3, "disabled"], [1, "signup-signin-link"], [3, "href", "click"], ["name", "fullName", "autocomplete", "name", 3, "ngModel", "ngModelChange"], ["name", "firstName", "autocomplete", "given-name", 3, "ngModel", "ngModelChange"], ["name", "lastName", "autocomplete", "family-name", 3, "ngModel", "ngModelChange"], ["name", "email", "type", "email", "autocomplete", "email", 3, "ngModel", "ngModelChange"], [1, "field"], [1, "phone-row"], ["name", "countryCode", 3, "ngModel", "ngModelChange"], [3, "value", 4, "ngFor", "ngForOf"], ["name", "phone", "inputmode", "tel", "autocomplete", "tel", 3, "ngModel", "ngModelChange"], [3, "value"], [1, "choices"], ["type", "button", 3, "click"], ["name", "gender", "autocomplete", "sex", 3, "ngModel", "ngModelChange"], ["value", ""], ["value", "M"], ["value", "F"], ["value", "NB"], ["value", "NA"], ["type", "date", "name", "dateOfBirth", "autocomplete", "bday", 3, "ngModel", "ngModelChange"], ["type", "number", "min", "18", "max", "120", "name", "age", "autocomplete", "bday-year", 3, "ngModel", "ngModelChange"], ["name", "addressLine1", "autocomplete", "address-line1", 3, "ngModel", "ngModelChange"], ["name", "addressLine2", "autocomplete", "address-line2", 3, "ngModel", "ngModelChange"], ["name", "city", "autocomplete", "address-level2", 3, "ngModel", "ngModelChange"], ["name", "state", "autocomplete", "address-level1", 3, "ngModel", "ngModelChange"], ["name", "postalCode", "autocomplete", "postal-code", 3, "ngModel", "ngModelChange"], ["name", "country", "autocomplete", "country", 3, "ngModel", "ngModelChange"], [1, "check"], ["type", "checkbox", "name", "agreements", 3, "ngModel", "ngModelChange"], ["target", "_blank", "rel", "noopener", 3, "href", 4, "ngIf"], ["aria-hidden", "true", 4, "ngIf"], ["target", "_blank", "rel", "noopener", 3, "href"], ["aria-hidden", "true"], [4, "ngIf", "ngIfElse"], ["editEmailTpl", ""], [1, "otp-contact-card"], [1, "otp-contact-info"], ["viewBox", "0 0 20 20", "aria-hidden", "true", 1, "otp-contact-icon"], ["x", "2.5", "y", "4.5", "width", "15", "height", "11", "rx", "2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "m3 5.5 7 5 7-5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "otp-contact-value"], ["type", "button", 1, "otp-change-btn", 3, "disabled", "click"], ["viewBox", "0 0 16 16", "aria-hidden", "true"], ["d", "M11.2 2.3a1.5 1.5 0 0 1 2.1 2.1l-7.6 7.6-2.9.8.8-2.9 7.6-7.6Z", "fill", "none", "stroke", "currentColor", "stroke-width", "1.5", "stroke-linejoin", "round"], [1, "otp", 3, "paste"], ["type", "text", "inputmode", "numeric", "maxlength", "6", 3, "name", "value", "input", "keydown", 4, "ngFor", "ngForOf"], ["class", "otp-feedback-banner is-error", "role", "alert", "aria-live", "assertive", 4, "ngIf"], ["class", "otp-feedback-banner is-success", "role", "status", "aria-live", "polite", 4, "ngIf"], ["class", "otp-resend-row", "role", "status", "aria-live", "polite", 4, "ngIf"], ["class", "otp-resend-row", "role", "status", "aria-live", "off", 4, "ngIf"], ["class", "otp-resend-row", 4, "ngIf"], ["type", "text", "inputmode", "numeric", "maxlength", "6", 3, "name", "value", "input", "keydown"], ["role", "alert", "aria-live", "assertive", 1, "otp-feedback-banner", "is-error"], ["viewBox", "0 0 20 20", "aria-hidden", "true"], ["cx", "10", "cy", "10", "r", "8", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8"], ["d", "M10 6.2v4.4M10 13.6h.01", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round"], ["role", "status", "aria-live", "polite", 1, "otp-feedback-banner", "is-success"], ["d", "m6.5 10.2 2.3 2.3 4.8-4.8", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round"], ["role", "status", "aria-live", "polite", 1, "otp-resend-row"], ["aria-hidden", "true", 1, "otp-mini-spinner"], [1, "otp-timer-text"], ["role", "status", "aria-live", "off", 1, "otp-resend-row"], ["viewBox", "0 0 20 20", "aria-hidden", "true", 1, "otp-clock-icon"], ["cx", "10", "cy", "10", "r", "7.5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M10 6v4.2l2.8 1.8", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "otp-resend-row"], ["type", "button", 1, "otp-resend-btn", 3, "click"], ["d", "M15.5 7.5A6 6 0 1 0 16 11", "fill", "none", "stroke", "currentColor", "stroke-width", "1.7", "stroke-linecap", "round"], ["d", "M16 4v3.8h-3.8", "fill", "none", "stroke", "currentColor", "stroke-width", "1.7", "stroke-linecap", "round", "stroke-linejoin", "round"], ["for", "verify-update-email"], ["id", "verify-update-email", "type", "email", "name", "editEmailDraft", "autocomplete", "email", "autocorrect", "off", "autocapitalize", "none", "spellcheck", "false", "required", "", 3, "ngModel", "ngModelChange", "input"], ["type", "button", 1, "secondary", "kyc-later-btn", 3, "disabled", "click"], ["editPhoneTpl", ""], ["x", "5.5", "y", "2.5", "width", "9", "height", "15", "rx", "2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M8.5 14.5h3", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round"], ["name", "editCountryCode", 3, "ngModel", "ngModelChange", "change"], ["type", "tel", "name", "editPhone", "inputmode", "numeric", "autocomplete", "tel-national", "required", "", 3, "ngModel", "ngModelChange", "input"], [1, "center", "kyc-prompt-view"], [1, "kyc-optional-pill"], [1, "kyc-prompt-desc"], [1, "rows", "consent-rows", "kyc-prompt-rows"], ["d", "M12 7.5v4.8l3.2 2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "kyc-prompt-row-content"], ["type", "button", 1, "primary", 3, "disabled", "click"], ["x", "3", "y", "6", "width", "18", "height", "13", "rx", "2.5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["cx", "12", "cy", "12.5", "r", "3.2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M8.5 6 9.6 4h4.8l1.1 2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], [1, "kyc-prompt-row-head"], [1, "kyc-step-badge"], ["d", "M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round"], ["cx", "12", "cy", "10.5", "r", "2.4", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M7.8 16.5c.7-2 2.2-3 4.2-3s3.5 1 4.2 3", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round"], ["role", "list", 1, "rows", "consent-rows"], ["x", "5", "y", "10.5", "width", "14", "height", "9.5", "rx", "2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["class", "meta", 4, "ngIf"], ["type", "button", "class", "secondary kyc-later-btn", 3, "disabled", "click", 4, "ngIf"], ["type", "button", "class", "secondary", 3, "disabled", "click", 4, "ngIf"], ["humanIdSelfieConsentTpl", ""], ["type", "button", 1, "link", "inline", 3, "click"], [1, "meta"], ["type", "button", 1, "secondary", 3, "disabled", "click"], [1, "icon"], ["type", "button", 1, "secondary", 3, "click"], [1, "center", "handoff-view"], ["handoffConnectedTpl", ""], ["qr", ""], ["role", "status", "aria-live", "polite", 1, "handoff-wait-pill"], ["aria-hidden", "true", 1, "handoff-pulse-dot"], [1, "handoff-actions"], ["type", "button", 1, "link", 3, "click"], ["type", "button", "class", "link", 3, "click", 4, "ngIf"], ["aria-hidden", "true", 1, "handoff-device-badge"], ["viewBox", "0 0 24 24", "fill", "none"], ["x", "7", "y", "2.5", "width", "10", "height", "19", "rx", "2.5", "stroke", "currentColor", "stroke-width", "1.8"], ["d", "M10.5 18.5h3", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round"], [1, "handoff-device-pulse"], ["role", "status", "aria-live", "polite", 1, "handoff-steps-card"], [1, "handoff-step-row", "is-done"], ["aria-hidden", "true", 1, "handoff-step-indicator"], ["viewBox", "0 0 24 24"], ["d", "m5 13 4 4L19 7", "fill", "none", "stroke", "currentColor", "stroke-width", "2.6", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "handoff-step-label"], ["class", "handoff-step-row", 3, "is-active", "is-done", 4, "ngIf"], ["class", "handoff-step-row", 3, "is-pending", "is-active", "is-done", 4, "ngIf"], [1, "handoff-step-row"], ["class", "handoff-step-spinner", 4, "ngIf"], ["viewBox", "0 0 24 24", 4, "ngIf"], [1, "handoff-step-spinner"], ["class", "handoff-step-dot", 4, "ngIf"], [1, "handoff-step-dot"], ["aria-hidden", "true", 1, "id-icon"], ["viewBox", "0 0 120 84", "role", "img", "aria-hidden", "true"], ["x", "2", "y", "2", "width", "116", "height", "80", "rx", "10", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5"], ["x", "14", "y", "20", "width", "34", "height", "42", "rx", "6", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5"], ["cx", "31", "cy", "35", "r", "7", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5"], ["d", "M19 58c1-8 6-12 12-12s11 4 12 12", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round"], ["d", "M60 26h46M60 38h34M60 50h22", "stroke", "currentColor", "stroke-width", "3", "stroke-linecap", "round", "opacity", "0.55"], ["x", "90", "y", "56", "width", "18", "height", "12", "rx", "3", "fill", "var(--style-cta, currentColor)", "stroke", "currentColor", "stroke-width", "2"], [1, "capture"], ["class", "modes", 4, "ngIf"], ["uploadFrontView", ""], [1, "modes"], ["type", "button", 3, "on", "click", 4, "ngIf"], ["side", "front", 3, "mode", "category", "promptTemplate", "captured", "permissionDenied"], ["cam", ""], ["aria-hidden", "true", 1, "guide"], ["class", "outline", "aria-hidden", "true", 3, "ok", "left", "top", "width", "height", 4, "ngIf"], ["role", "status", "aria-live", "polite", 1, "pill"], ["x", "3", "y", "6", "width", "18", "height", "12", "rx", "2.5", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8"], ["cx", "9", "cy", "12", "r", "2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8"], ["d", "M13.5 10.5h4M13.5 13.5h3", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round"], ["type", "button", "class", "shutter", 3, "click", 4, "ngIf"], [1, "capture-foot-links"], ["aria-hidden", "true", 1, "outline"], ["type", "button", 1, "shutter", 3, "click"], ["role", "button", "tabindex", "0", 1, "upload-dropzone", 3, "click", "dragover", "dragleave", "drop", "keydown.enter", "keydown.space"], ["aria-hidden", "true", 1, "upload-drop-icon"], ["viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round"], ["d", "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"], ["points", "17 8 12 3 7 8"], ["x1", "12", "y1", "3", "x2", "12", "y2", "15"], [1, "upload-drop-title"], [1, "upload-drop-sub"], ["aria-hidden", "true", 1, "upload-drop-badges"], [1, "form"], ["alt", "", 1, "preview", 3, "src"], ["uploadBackView", ""], ["side", "back", 3, "mode", "category", "checkBarcode", "promptTemplate", "captured", "permissionDenied"], [1, "form", "ocr-review"], [1, "ocr-lead"], [1, "ocr-summary-card"], [1, "ocr-media-pair"], ["class", "ocr-face-wrap", 4, "ngIf", "ngIfElse"], ["ocrDocThumbOnly", ""], [1, "ocr-summary-meta"], [1, "ocr-doc-title"], [1, "ocr-doc-sub"], [1, "ocr-status-pill"], ["ocrFieldsBlock", ""], [1, "ocr-face-wrap"], ["alt", "", 1, "ocr-face-img", 3, "src"], ["class", "ocr-doc-mini", "alt", "", 3, "src", 4, "ngIf"], ["alt", "", 1, "ocr-doc-mini", 3, "src"], ["class", "ocr-doc-thumb", "alt", "", 3, "src", 4, "ngIf"], ["alt", "", 1, "ocr-doc-thumb", 3, "src"], ["role", "alert", 1, "ocr-mismatch-card"], [1, "ocr-mismatch-row"], [1, "ocr-mismatch-label"], [1, "ocr-mismatch-val"], ["class", "ocr-mismatch-row", 4, "ngIf"], ["class", "ocr-mismatch-reason", 4, "ngIf"], [1, "ocr-mismatch-reason"], [1, "ocr-fields-card"], [1, "ocr-fields-head"], [1, "ocr-fields-title"], [1, "ocr-fields-actions"], ["type", "button", "class", "ocr-text-btn", 3, "click", 4, "ngIf"], ["type", "button", 1, "ocr-edit-toggle", 3, "click"], [1, "ocr-field-list"], ["class", "ocr-field-item", 3, "is-modified", 4, "ngFor", "ngForOf"], ["class", "ocr-validation-card", 3, "ngClass", 4, "ngIf"], ["type", "button", 1, "ocr-text-btn", 3, "click"], [1, "ocr-field-item"], [1, "ocr-field-top"], [1, "ocr-field-label"], ["class", "ocr-field-badges", 4, "ngIf"], ["class", "ocr-input", 3, "ngModel", "name", "ngModelChange", 4, "ngIf", "ngIfElse"], ["ocrReadonlyValue", ""], [1, "ocr-field-badges"], [1, "ocr-mod-pill"], ["type", "button", 1, "ocr-undo-btn", 3, "click"], [1, "ocr-input", 3, "ngModel", "name", "ngModelChange"], ["type", "button", 1, "ocr-value-btn", 3, "click"], [1, "ocr-value-text"], ["viewBox", "0 0 20 20", "aria-hidden", "true", 1, "ocr-edit-icon"], ["d", "M13.586 3.586a2 2 0 1 1 2.828 2.828l-8.5 8.5L4.5 15.5l.586-3.414 8.5-8.5Z", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linejoin", "round"], [1, "ocr-validation-card", 3, "ngClass"], ["class", "ocr-val-row", 4, "ngIf"], ["class", "ocr-val-mismatch", 4, "ngIf"], [1, "ocr-val-row"], ["aria-hidden", "true", 1, "ocr-mini-spinner"], ["d", "m4.5 10.5 3.5 3.5 7.5-7.5", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "ocr-val-mismatch"], ["type", "button", 1, "ocr-manual-btn", 3, "click"], ["aria-hidden", "true", 1, "bust"], ["viewBox", "0 0 84 84", "role", "img", "aria-hidden", "true"], ["d", "M10 28V16a6 6 0 0 1 6-6h12M56 10h12a6 6 0 0 1 6 6v12M74 56v12a6 6 0 0 1-6 6H56M28 74H16a6 6 0 0 1-6-6V56", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round"], ["cx", "42", "cy", "35", "r", "10", "fill", "var(--style-cta, currentColor)", "fill-opacity", "0.35", "stroke", "currentColor", "stroke-width", "2.5"], ["d", "M24 66c2-12 9-18 18-18s16 6 18 18", "fill", "none", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round"], [3, "phase", "isHumanAuthn", "canSkip", "captured", "permissionDenied", "skipped"], [1, "center", "human-id-screen"], [3, "result", "publicDataKeys", "projectName", "showContinue", "continued", 4, "ngIf", "ngIfElse"], ["class", "mt-4 flex justify-center w-full", 4, "ngIf"], ["humanIdFallback", ""], [3, "result", "publicDataKeys", "projectName", "showContinue", "continued"], [1, "mt-4", "flex", "justify-center", "w-full"], ["type", "button", 1, "primary", "w-full", "py-3", "px-6", "rounded-xl", "font-semibold", "flex", "items-center", "justify-center", "gap-2", 3, "click"], ["humanIdFailedTpl", ""], [1, "submitted-screen", "center"], ["class", "submitted-media has-face", 4, "ngIf", "ngIfElse"], ["submittedDocOrIcon", ""], ["submittedCheckIcon", ""], ["role", "status", 1, "submitted-headings"], [1, "submitted-title"], [1, "submitted-subtitle"], ["class", "submitted-subtitle", 4, "ngIf"], ["role", "list", 1, "submitted-card"], ["class", "submitted-row", 4, "ngIf"], [1, "submitted-row"], [1, "submitted-row-left"], ["aria-hidden", "true", 1, "submitted-row-icon", "sec-icon"], ["d", "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "submitted-row-meta"], [1, "submitted-row-label"], [1, "submitted-row-value"], [1, "submitted-row-status", "protected"], [1, "submitted-actions"], ["desktopSubmittedActionsTpl", ""], [1, "submitted-media", "has-face"], ["alt", "Selfie", 1, "submitted-face", 3, "src", "error"], ["class", "submitted-mini-doc", "alt", "ID Document", 3, "src", "error", 4, "ngIf", "ngIfElse"], ["docFallbackBadge", ""], ["aria-hidden", "true", 1, "submitted-badge"], ["d", "m6 12.5 4 4 8-8.5", "fill", "none", "stroke", "currentColor", "stroke-width", "2.6", "stroke-linecap", "round", "stroke-linejoin", "round"], ["alt", "ID Document", 1, "submitted-mini-doc", 3, "src", "error"], ["class", "submitted-mini-doc doc-fallback", "aria-hidden", "true", 4, "ngIf"], ["aria-hidden", "true", 1, "submitted-mini-doc", "doc-fallback"], ["x", "3", "y", "5", "width", "18", "height", "14", "rx", "2.5", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["cx", "8", "cy", "11", "r", "2.2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8"], ["d", "M13 10h5M13 14h3", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["class", "submitted-media has-doc", 4, "ngIf", "ngIfElse"], [1, "submitted-media", "has-doc"], ["alt", "ID Document", 1, "submitted-doc", 3, "src", "error"], ["aria-hidden", "true", 1, "submitted-icon-circle"], ["aria-hidden", "true", 1, "submitted-row-icon"], ["d", "m4 7 8 5.5L20 7", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "submitted-row-status", "verified"], ["x", "6.5", "y", "3", "width", "11", "height", "18", "rx", "2.5", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M10.5 17.5h3", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["aria-hidden", "true", 1, "submitted-row-icon", "doc-icon"], ["cx", "12", "cy", "12", "r", "8.5", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["d", "M12 7.5v4.8l3.2 2", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "submitted-row-status", "deferred"], ["x", "3", "y", "5", "width", "18", "height", "14", "rx", "2", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["cx", "8", "cy", "11", "r", "2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8"], ["d", "M13 10h5M13 14h4", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["aria-hidden", "true", 1, "submitted-row-icon", "bio-icon"], ["d", "M9 3H5a2 2 0 0 0-2 2v4m18 0V5a2 2 0 0 0-2-2h-4M3 15v4a2 2 0 0 0 2 2h4m10 0h4a2 2 0 0 0 2-2v-4", "fill", "none", "stroke", "currentColor", "stroke-width", "2", "stroke-linecap", "round"], ["cx", "12", "cy", "12", "r", "3.5", "fill", "none", "stroke", "currentColor", "stroke-width", "2"], ["role", "status", "aria-live", "polite", 1, "submitted-handback-card"], ["aria-hidden", "true", 1, "submitted-handback-icon"], ["x", "3", "y", "4", "width", "18", "height", "12", "rx", "2", "stroke", "currentColor", "stroke-width", "1.8"], ["d", "M8 20h8M12 16v4", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round"], [1, "submitted-handback-copy"], [1, "submitted-handback-title"], [1, "submitted-handback-body"], ["type", "button", 1, "primary", "submitted-cta", 3, "click"], ["d", "M5 12h14M12 5l7 7-7 7", "fill", "none", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["class", "submitted-redirect-wrap", 4, "ngIf"], [1, "submitted-redirect-wrap"], [1, "submitted-redirect-text"], ["max", "7", 1, "submitted-progress-bar", 3, "value"], [1, "verify-trust"], ["x", "4.5", "y", "9", "width", "11", "height", "8", "rx", "2", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6"], ["d", "M7 9V6.8a3 3 0 0 1 6 0V9", "fill", "none", "stroke", "currentColor", "stroke-width", "1.6", "stroke-linecap", "round"], ["aria-hidden", "true", 1, "shell-banner"], [1, "banner-media"], ["aria-hidden", "true", 1, "sheet-backdrop", 3, "click"], [1, "sheet"], ["aria-hidden", "true", 1, "sheet-handle"], [1, "sheet-desc"], [1, "sheet-rows", "sheet-id-list"], ["aria-hidden", "true", 1, "sheet-id-icon"], ["d", "M4 4.5A2.5 2.5 0 0 1 6.5 2H18a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6.5A2.5 2.5 0 0 1 4 19.5v-15Z"], ["cx", "12.5", "cy", "10", "r", "3"], ["d", "M8 2v20"], ["d", "M11 16h4"], [1, "sheet-id-name"], ["aria-hidden", "true", 1, "sheet-id-check"], ["viewBox", "0 0 20 20", "fill", "none"], ["d", "M4.5 10.5 8 14 15.5 6.5", "stroke", "currentColor", "stroke-width", "2.2", "stroke-linecap", "round", "stroke-linejoin", "round"], ["x", "2.5", "y", "4", "width", "19", "height", "16", "rx", "3"], ["cx", "8", "cy", "11.5", "r", "3"], ["d", "M8 8.8v5.4M5.5 11.5h5"], ["d", "M14 9h4.5M14 12h4.5M14 15h2.5"], ["cx", "8", "cy", "10.5", "r", "2.2"], ["d", "M5.2 16.5c0-1.5 1.2-2.5 2.8-2.5s2.8 1 2.8 2.5"], ["d", "M14 9.5h4.5M14 12.5h4.5M14 15.5h2.5"], [1, "sheet-rows"], [4, "ngFor", "ngForOf"], [1, "field-label"], [3, "ariaLabel", "options", "value", "valueChange"], ["role", "radiogroup", 1, "method-grid"], ["type", "button", "role", "radio", 1, "method-card", 3, "click"], ["aria-hidden", "true", 1, "method-card-icon"], ["d", "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3Z"], ["cx", "12", "cy", "13", "r", "3.5"], [1, "method-card-copy"], [1, "method-card-title"], [1, "method-card-hint"]],
    template: function VerifyShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵtemplate"](0, VerifyShellComponent_ng_container_0_Template, 40, 73, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_18__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_18__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_18__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_18__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_18__.NgSwitch, _angular_common__WEBPACK_IMPORTED_MODULE_18__.NgSwitchCase, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_19__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_19__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_19__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_19__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.CheckboxControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.MinValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.MaxValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_19__.NgForm, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_20__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_20__.TranslocoDirective, _verify_camera_component__WEBPACK_IMPORTED_MODULE_2__.VerifyCameraComponent, _verify_selfie_component__WEBPACK_IMPORTED_MODULE_4__.VerifySelfieComponent, _verify_human_id_component__WEBPACK_IMPORTED_MODULE_3__.VerifyHumanIdComponent, _verify_select_component__WEBPACK_IMPORTED_MODULE_5__.VerifySelectComponent],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  color: var(--title, #0e0f0c);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n}\n\n.page[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 100dvh;\n  background: var(--style-page-mobile, #ffffff);\n  color: var(--body, #454745);\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  padding: var(--style-page-pad, 0);\n  box-sizing: border-box;\n}\n\n.shell-layout[_ngcontent-%COMP%], .shell-main[_ngcontent-%COMP%] {\n  display: contents;\n}\n\n.card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 100%;\n  min-height: 100dvh;\n  background: var(--style-card, #ffffff);\n  padding: 24px 20px 96px;\n  border: var(--style-card-border, 0);\n  border-radius: var(--style-radius-card-mobile, 0);\n  box-shadow: var(--style-card-shadow, none);\n  box-sizing: border-box;\n}\n\n.shell-banner[_ngcontent-%COMP%] {\n  display: none !important;\n}\n\n.dimmed[_ngcontent-%COMP%] {\n  filter: brightness(0.55);\n  pointer-events: none;\n}\n\n.top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-height: 44px;\n  margin-bottom: 14px;\n}\n\n.back[_ngcontent-%COMP%], .link[_ngcontent-%COMP%], .sheet-rows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  color: var(--title);\n  cursor: pointer;\n  padding: 0;\n}\n\n.back[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 36px;\n  height: 36px;\n  border-radius: 10px;\n  flex-shrink: 0;\n  transition: background-color 0.15s ease;\n}\n\n.back[_ngcontent-%COMP%]:hover {\n  background: rgba(127, 127, 127, 0.1);\n}\n\n.back[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n}\n\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n  color: var(--title);\n  font-size: 16px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n\n.brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.brand[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  height: var(--logo-h, 40px);\n  max-height: var(--logo-h, 40px);\n  max-width: var(--logo-max-w, 168px);\n  width: auto;\n  object-fit: contain;\n  object-position: left center;\n  flex-shrink: 0;\n  transition: height 0.15s ease, max-width 0.15s ease;\n}\n\n.brand[_ngcontent-%COMP%]   img.logo-tall[_ngcontent-%COMP%] {\n  height: var(--logo-h, 52px);\n  max-height: var(--logo-h, 52px);\n  max-width: var(--logo-max-w, 120px);\n}\n\n.brand[_ngcontent-%COMP%]   img.logo-square[_ngcontent-%COMP%] {\n  height: var(--logo-h, 48px);\n  max-height: var(--logo-h, 48px);\n  max-width: var(--logo-max-w, 72px);\n}\n\n.brand[_ngcontent-%COMP%]   img.logo-compact[_ngcontent-%COMP%] {\n  height: var(--logo-h, 40px);\n  max-height: var(--logo-h, 40px);\n  max-width: var(--logo-max-w, 168px);\n}\n\n.brand[_ngcontent-%COMP%]   img.logo-wide[_ngcontent-%COMP%] {\n  height: var(--logo-h, 34px);\n  max-height: var(--logo-h, 34px);\n  max-width: var(--logo-max-w, 204px);\n}\n\n.brand[_ngcontent-%COMP%]   img.logo-ultrawide[_ngcontent-%COMP%] {\n  height: var(--logo-h, 30px);\n  max-height: var(--logo-h, 30px);\n  max-width: var(--logo-max-w, 232px);\n}\n\n.progress[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 4px;\n  margin-bottom: 20px;\n}\n\n.progress[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  flex: 1;\n  height: 4px;\n  border-radius: var(--style-radius-progress, 9999px);\n  background: var(--style-line, #e8ebe6);\n}\n\n.progress[_ngcontent-%COMP%]   span.filled[_ngcontent-%COMP%] {\n  background: var(--style-mark, #163300);\n}\n\nh1[_ngcontent-%COMP%], h2[_ngcontent-%COMP%] {\n  color: var(--style-ink, var(--title));\n  font-family: var(--style-display, \"Inter\", sans-serif);\n  font-weight: var(--style-display-weight, 900);\n  letter-spacing: var(--style-display-tracking, -0.04em);\n  line-height: var(--style-display-line, 1.05);\n  text-transform: var(--style-display-transform, none);\n  text-align: var(--style-headline-align, left);\n  margin: 0 0 12px;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-size: var(--style-headline, 36px);\n}\n\nh2[_ngcontent-%COMP%] {\n  font-size: var(--style-h2, 28px);\n}\n\np[_ngcontent-%COMP%], li[_ngcontent-%COMP%] {\n  color: var(--body);\n  font-size: var(--style-body-size, 16px);\n  font-weight: var(--style-body-weight, 400);\n  letter-spacing: var(--style-body-tracking, 0);\n  line-height: 1.4;\n}\n\nlabel[_ngcontent-%COMP%], .field[_ngcontent-%COMP%] {\n  color: var(--body);\n  line-height: 1.45;\n}\n\n.body[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  flex: 1;\n}\n\n.center[_ngcontent-%COMP%], .form[_ngcontent-%COMP%], .capture[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 16px;\n  flex: 1;\n}\n\n.center[_ngcontent-%COMP%] {\n  text-align: center;\n  align-items: center;\n}\n\n.form[_ngcontent-%COMP%] {\n  text-align: left;\n  align-items: stretch;\n}\n\nlabel[_ngcontent-%COMP%], .field[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n  font-family: var(--style-label-font, \"Inter\", sans-serif);\n  font-size: var(--style-label-size, 14px);\n  font-weight: 500;\n  letter-spacing: var(--style-label-tracking, 0);\n  text-transform: var(--style-label-transform, none);\n  color: var(--style-label, var(--body));\n}\n\ninput[_ngcontent-%COMP%], select[_ngcontent-%COMP%] {\n  width: 100%;\n  border: 1px solid var(--style-line, #868685);\n  border-radius: var(--style-radius-input, 10px);\n  padding: 12px;\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 16px;\n  font-weight: 400;\n  letter-spacing: 0;\n  text-transform: none;\n  color: var(--style-ink, var(--title));\n  background: var(--style-input-bg, var(--style-card, #fff));\n}\n\nselect[_ngcontent-%COMP%] {\n  appearance: none !important;\n  cursor: pointer;\n  padding-right: 36px;\n  padding-inline-end: 36px;\n  background-color: var(--style-input-bg, var(--style-card, #fff));\n  background-image: url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E\");\n  background-position: right 12px center;\n  background-repeat: no-repeat;\n  background-size: 15px 15px;\n}\nselect[_ngcontent-%COMP%]::picker-icon {\n  display: none !important;\n}\nselect[_ngcontent-%COMP%]::-ms-expand {\n  display: none;\n}\n\n.style-d[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  background-image: url(\"data:image/svg+xml;charset=UTF-8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 20 20' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 8l4 4 4-4'/%3E%3C/svg%3E\");\n}\n\ninput[_ngcontent-%COMP%]:focus, select[_ngcontent-%COMP%]:focus {\n  outline: none;\n  border-color: var(--style-focus, var(--style-ink, #163300));\n}\n\n.primary[_ngcontent-%COMP%], .secondary[_ngcontent-%COMP%], .shutter[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 48px;\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: var(--style-cta-size, 16px);\n  font-weight: var(--style-cta-weight, 500);\n  cursor: pointer;\n}\n\n.primary[_ngcontent-%COMP%] {\n  border: var(--style-cta-border, 0);\n  border-radius: var(--style-radius-button, 9999px);\n  background: var(--style-cta, #9fe870);\n  color: var(--style-cta-text, #163300);\n  padding: var(--style-cta-pad, 11px 24px);\n  box-shadow: var(--style-cta-shadow, none);\n  transition: filter 0.15s ease, opacity 0.15s ease, transform 0.1s ease;\n}\n\n.primary[_ngcontent-%COMP%]:hover:not(:disabled) {\n  filter: brightness(0.94);\n}\n\n.primary[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--style-focus, var(--style-ink, #0f172a));\n  outline-offset: 2px;\n}\n\n.primary[_ngcontent-%COMP%]:disabled {\n  opacity: 0.42;\n  filter: saturate(0.4);\n  cursor: not-allowed;\n}\n\n\n.primary.loading[_ngcontent-%COMP%], .primary.loading[_ngcontent-%COMP%]:disabled {\n  opacity: 1;\n  filter: none;\n  cursor: progress;\n}\n\n.primary.loading[_ngcontent-%COMP%]::before {\n  content: \"\";\n  display: inline-block;\n  width: 16px;\n  height: 16px;\n  margin-right: 10px;\n  vertical-align: -3px;\n  border-radius: 50%;\n  border: 2px solid currentColor;\n  border-right-color: transparent;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n}\n\n.form.is-busy[_ngcontent-%COMP%]   label[_ngcontent-%COMP%], .form.is-busy[_ngcontent-%COMP%]   .otp[_ngcontent-%COMP%], .form.is-busy[_ngcontent-%COMP%]   .choices[_ngcontent-%COMP%] {\n  opacity: 0.6;\n  pointer-events: none;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .primary.loading[_ngcontent-%COMP%]::before {\n    animation-duration: 2.4s;\n  }\n}\n.secondary[_ngcontent-%COMP%] {\n  background: transparent;\n  color: var(--style-ink, var(--title));\n  border: var(--style-secondary-border, 0);\n  border-radius: var(--style-secondary-radius, 0);\n  -webkit-text-decoration: var(--style-secondary-decoration, underline);\n          text-decoration: var(--style-secondary-decoration, underline);\n}\n\n.link[_ngcontent-%COMP%] {\n  text-decoration: underline;\n  font-size: 15px;\n}\n\n.link.inline[_ngcontent-%COMP%] {\n  display: inline;\n  width: auto;\n}\n\n.meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  align-items: center;\n  gap: 16px;\n}\n\n.phone-row[_ngcontent-%COMP%], .choices[_ngcontent-%COMP%], .modes[_ngcontent-%COMP%], .otp[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n}\n\n.phone-row[_ngcontent-%COMP%]   select[_ngcontent-%COMP%] {\n  max-width: 112px;\n  padding-right: 32px;\n  padding-inline-end: 32px;\n  background-position: right 10px center;\n}\n\n.sheet-rows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex: 1;\n  text-align: left;\n  border-bottom: 1px solid var(--style-line, #eceff4);\n  padding: 14px 0;\n  color: var(--style-ink, var(--title));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  text-transform: none;\n  letter-spacing: 0;\n}\n\n.modes[_ngcontent-%COMP%], .choices[_ngcontent-%COMP%] {\n  background: var(--style-segment, #e8ebe6);\n  border-radius: var(--style-radius-button, 9999px);\n  padding: 4px;\n}\n\n.modes[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .choices[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  flex: 1;\n  border: 0;\n  border-radius: var(--style-radius-button, 9999px);\n  background: transparent;\n  color: var(--style-ink, var(--title));\n  text-align: center;\n  padding: 8px 12px;\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 14px;\n  font-weight: 500;\n  text-transform: none;\n  letter-spacing: 0;\n  cursor: pointer;\n  transition: background-color 0.15s ease, color 0.15s ease;\n}\n\n.modes[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%], .choices[_ngcontent-%COMP%]   button.on[_ngcontent-%COMP%] {\n  background: var(--style-segment-on, #fff);\n  color: var(--style-segment-on-text, #163300);\n  font-weight: 600;\n  box-shadow: none;\n}\n\n.otp[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  text-align: center;\n  font-size: 24px;\n}\n\n.rows[_ngcontent-%COMP%], .sheet-rows[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 0;\n  margin: 0;\n  width: 100%;\n  text-align: left;\n}\n\n.rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%], .sheet-rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 12px 0;\n  border-bottom: 1px solid var(--style-line, #e8ebe6);\n}\n\n.consent-rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 10px 0;\n  border-bottom: 0;\n}\n\n.consent-rows[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  flex: none;\n  margin-top: 1px;\n  color: var(--style-ink, var(--title));\n}\n\n.consent-rows[_ngcontent-%COMP%]   .link.inline[_ngcontent-%COMP%] {\n  display: inline;\n  width: auto;\n  font: inherit;\n}\n\n.kyc-prompt-view[_ngcontent-%COMP%] {\n  gap: 14px;\n}\n\n.kyc-optional-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  align-self: flex-start;\n  padding: 4px 10px;\n  border-radius: 9999px;\n  font-size: 11.5px;\n  font-weight: 700;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  background: rgba(127, 127, 127, 0.12);\n  color: var(--style-ink, var(--title));\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.22));\n}\n\n.kyc-prompt-desc[_ngcontent-%COMP%] {\n  text-align: left;\n  width: 100%;\n  margin: 0;\n  font-size: 14.5px;\n  line-height: 1.5;\n  color: var(--body);\n}\n\n.kyc-prompt-rows[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  margin: 4px 0;\n}\n\n.kyc-prompt-rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 12px 14px;\n  border-radius: var(--style-radius-input, 12px);\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.2));\n  background: var(--style-input-bg, rgba(127, 127, 127, 0.04));\n  align-items: flex-start;\n}\n\n.kyc-prompt-row-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n  flex: 1;\n  min-width: 0;\n}\n.kyc-prompt-row-content[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 14px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n  line-height: 1.3;\n}\n.kyc-prompt-row-content[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 13px;\n  line-height: 1.4;\n  color: var(--body);\n}\n\n.kyc-prompt-row-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.kyc-step-badge[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  padding: 2px 8px;\n  border-radius: 9999px;\n  font-size: 10.5px !important;\n  font-weight: 600;\n  letter-spacing: 0.03em;\n  text-transform: uppercase;\n  background: rgba(127, 127, 127, 0.14);\n  color: var(--style-ink, var(--title)) !important;\n  flex-shrink: 0;\n}\n\n.kyc-later-btn[_ngcontent-%COMP%] {\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.35));\n  border-radius: var(--style-radius-button, 9999px);\n  text-decoration: none;\n  font-weight: 600;\n  padding: 10px 20px;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n.kyc-later-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgba(127, 127, 127, 0.08);\n  border-color: var(--style-ink, var(--title));\n}\n\n.submitted-row-status.deferred[_ngcontent-%COMP%] {\n  background: rgba(127, 127, 127, 0.12);\n  color: var(--style-ink, var(--title));\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.24));\n}\n\n.sheet-backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  background: rgba(0, 0, 0, 0.52);\n  backdrop-filter: blur(2px);\n  -webkit-backdrop-filter: blur(2px);\n  z-index: 4;\n  animation: _ngcontent-%COMP%_sheetFadeIn 0.2s ease-out;\n}\n\n@keyframes _ngcontent-%COMP%_sheetFadeIn {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n.sheet[_ngcontent-%COMP%] {\n  position: fixed;\n  left: 0;\n  right: 0;\n  bottom: 0;\n  background: var(--style-card, #fff);\n  border-radius: var(--style-radius-card, 28px) var(--style-radius-card, 28px) 0 0;\n  padding: 12px 22px 28px;\n  z-index: 5;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n  max-height: 88dvh;\n  overflow: auto;\n  box-shadow: 0 -8px 32px rgba(0, 0, 0, 0.28);\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.16));\n  border-bottom: 0;\n  animation: _ngcontent-%COMP%_sheetSlideUp 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n}\n\n@keyframes _ngcontent-%COMP%_sheetSlideUp {\n  from {\n    transform: translateY(18px);\n    opacity: 0;\n  }\n  to {\n    transform: translateY(0);\n    opacity: 1;\n  }\n}\n.sheet-handle[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 4px;\n  border-radius: 9999px;\n  background: var(--style-line, rgba(127, 127, 127, 0.32));\n  margin: 2px auto 6px;\n  flex-shrink: 0;\n}\n\n.sheet[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  font-size: 22px;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n  margin: 0 0 4px;\n  color: var(--style-ink, var(--title));\n}\n\n.sheet[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .sheet[_ngcontent-%COMP%]   .sheet-desc[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  line-height: 1.45;\n  color: var(--body);\n  margin: 0;\n}\n\n.preview[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  border-radius: 14px;\n  border: 1px solid var(--style-line, rgba(15, 23, 42, 0.12));\n  box-shadow: 0 6px 20px rgba(15, 23, 42, 0.08);\n}\n\n.pill[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  top: 16px;\n  transform: translateX(-50%);\n  background: #111;\n  color: #fff;\n  border-radius: var(--style-radius-button, 9999px);\n  padding: 8px 14px;\n  font-size: 14px;\n}\n\n.shutter[_ngcontent-%COMP%] {\n  width: 68px;\n  height: 68px;\n  min-height: 68px;\n  border-radius: 50%;\n  border: 3px solid var(--style-ink, #0e0f0c);\n  background: transparent;\n  box-shadow: none;\n  align-self: center;\n}\n\n.id-icon[_ngcontent-%COMP%], .bust[_ngcontent-%COMP%], .clock[_ngcontent-%COMP%], .icon[_ngcontent-%COMP%] {\n  width: 72px;\n  height: 72px;\n  border: 2px solid var(--title);\n  border-radius: 12px;\n}\n\n.icon[_ngcontent-%COMP%], .clock[_ngcontent-%COMP%] {\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  font-size: 32px;\n}\n\n.clock[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n}\n\n.submitted-screen[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: space-between;\n  padding: 4px 0 8px;\n  flex: 1;\n}\n.submitted-screen[_ngcontent-%COMP%]   .submitted-headings[_ngcontent-%COMP%] {\n  width: 100%;\n  text-align: center;\n  margin: 6px 0 16px;\n}\n.submitted-screen[_ngcontent-%COMP%]   .submitted-title[_ngcontent-%COMP%] {\n  text-align: center !important;\n  text-wrap: balance;\n  font-size: 26px;\n  line-height: 1.2;\n  font-weight: 700;\n  letter-spacing: -0.025em;\n  margin: 0 0 8px !important;\n  color: var(--style-ink, var(--title));\n}\n.submitted-screen[_ngcontent-%COMP%]   .submitted-subtitle[_ngcontent-%COMP%] {\n  text-align: center;\n  text-wrap: pretty;\n  font-size: 14px;\n  line-height: 1.5;\n  color: var(--style-body, var(--body));\n  margin: 0 auto;\n  max-width: 34ch;\n  opacity: 0.9;\n}\n\n.submitted-media[_ngcontent-%COMP%] {\n  position: relative;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  margin: 4px 0 10px;\n}\n\n.submitted-face[_ngcontent-%COMP%] {\n  width: 96px;\n  height: 96px;\n  border-radius: 50%;\n  object-fit: cover;\n  border: 3px solid var(--style-card, #ffffff);\n  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.25);\n  display: block;\n}\n\n.submitted-mini-doc[_ngcontent-%COMP%] {\n  position: absolute;\n  left: -14px;\n  bottom: 0px;\n  width: 52px;\n  height: 35px;\n  object-fit: cover;\n  border-radius: 7px;\n  border: 2px solid var(--style-card, #ffffff);\n  box-shadow: 0 6px 14px rgba(0, 0, 0, 0.3);\n  background: var(--style-input-bg, #001533);\n}\n.submitted-mini-doc.doc-fallback[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  color: var(--accent, #3b82f6);\n}\n.submitted-mini-doc.doc-fallback[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n}\n\n.submitted-doc[_ngcontent-%COMP%] {\n  width: 176px;\n  max-height: 118px;\n  object-fit: cover;\n  border-radius: 12px;\n  border: 2px solid var(--style-ink, var(--title));\n  box-shadow: 0 8px 22px rgba(15, 23, 42, 0.12);\n  display: block;\n}\n\n.submitted-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -4px;\n  bottom: 0px;\n  width: 30px;\n  height: 30px;\n  border-radius: 50%;\n  background: #16a34a;\n  color: #ffffff;\n  border: 2.5px solid var(--style-card, #ffffff);\n  display: grid;\n  place-items: center;\n  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.45);\n}\n.submitted-badge[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n}\n\n.submitted-icon-circle[_ngcontent-%COMP%] {\n  width: 80px;\n  height: 80px;\n  border-radius: 50%;\n  background: rgba(34, 197, 94, 0.12);\n  color: #22c55e;\n  border: 2px solid rgba(34, 197, 94, 0.35);\n  display: grid;\n  place-items: center;\n  margin-bottom: 6px;\n}\n.submitted-icon-circle[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n}\n\n.submitted-card[_ngcontent-%COMP%] {\n  width: 100%;\n  list-style: none;\n  margin: 2px 0 20px;\n  background: var(--style-segment, rgba(255, 255, 255, 0.04));\n  border: 1px solid var(--style-line, rgba(204, 209, 218, 0.45));\n  border-radius: 16px;\n  padding: 4px 16px;\n  display: flex;\n  flex-direction: column;\n  box-sizing: border-box;\n  container-type: inline-size;\n}\n\n.submitted-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  padding: 12px 0;\n  border-bottom: 1px solid var(--style-line, rgba(204, 209, 218, 0.35));\n}\n.submitted-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n\n.submitted-row-left[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  min-width: 0;\n  flex: 1;\n}\n\n.submitted-row-icon[_ngcontent-%COMP%] {\n  width: 32px;\n  height: 32px;\n  border-radius: 9px;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  background: rgba(127, 127, 127, 0.08);\n  color: var(--style-ink, var(--title));\n}\n.submitted-row-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n}\n\n.submitted-row-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  text-align: left;\n  min-width: 0;\n  flex: 1;\n}\n\n.submitted-row-label[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n  line-height: 1.3;\n}\n\n.submitted-row-value[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--style-body, var(--body));\n  opacity: 0.88;\n  line-height: 1.35;\n  white-space: normal;\n  overflow-wrap: anywhere;\n  text-wrap: pretty;\n}\n\n@container (max-width: 310px) {\n  .submitted-row[_ngcontent-%COMP%] {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 8px;\n  }\n}\n.submitted-row-status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  font-weight: 600;\n  padding: 3px 8px;\n  border-radius: 9999px;\n  flex-shrink: 0;\n}\n.submitted-row-status.verified[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.12);\n  color: #22c55e;\n}\n.submitted-row-status.verified[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n}\n.submitted-row-status.protected[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.12);\n  color: #3b82f6;\n}\n.submitted-row-status.protected[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 12px;\n  height: 12px;\n}\n\n.submitted-actions[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  margin-top: auto;\n}\n\n.submitted-cta[_ngcontent-%COMP%] {\n  width: 100%;\n  min-block-size: 48px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  font-weight: 600;\n}\n.submitted-cta[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  transition: transform 0.2s ease;\n}\n.submitted-cta[_ngcontent-%COMP%]:hover   svg[_ngcontent-%COMP%] {\n  transform: translateX(3px);\n}\n.submitted-cta[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid var(--style-focus, var(--style-cta, #2642ff));\n  outline-offset: 3px;\n}\n\n.submitted-redirect-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 6px;\n  width: 100%;\n}\n\n.submitted-redirect-text[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--style-body, var(--body));\n  opacity: 0.75;\n  margin: 0;\n  text-align: center;\n}\n\n.submitted-progress-bar[_ngcontent-%COMP%] {\n  appearance: none;\n  -webkit-appearance: none;\n  width: 100%;\n  max-width: 220px;\n  height: 4px;\n  border: 0;\n  border-radius: 9999px;\n  overflow: hidden;\n  background: var(--style-line, rgba(127, 127, 127, 0.2));\n}\n.submitted-progress-bar[_ngcontent-%COMP%]::-webkit-progress-bar {\n  background: var(--style-line, rgba(127, 127, 127, 0.2));\n  border-radius: 9999px;\n}\n.submitted-progress-bar[_ngcontent-%COMP%]::-webkit-progress-value {\n  background: var(--style-cta, var(--accent, #2642ff));\n  border-radius: 9999px;\n  -webkit-transition: width 0.3s linear;\n  transition: width 0.3s linear;\n}\n.submitted-progress-bar[_ngcontent-%COMP%]::-moz-progress-bar {\n  background: var(--style-cta, var(--accent, #2642ff));\n  border-radius: 9999px;\n}\n\n.submitted-handback-card[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  align-items: flex-start;\n  gap: 12px;\n  padding: 12px 14px;\n  border-radius: 14px;\n  background: var(--style-segment, rgba(37, 99, 235, 0.06));\n  border: 1px solid var(--style-line, rgba(37, 99, 235, 0.18));\n  text-align: left;\n}\n\n.submitted-handback-icon[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  background: rgba(34, 197, 94, 0.14);\n  color: #16a34a;\n}\n.submitted-handback-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n}\n\n.submitted-handback-copy[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.submitted-handback-title[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 700;\n  color: var(--style-ink, var(--title));\n  line-height: 1.3;\n}\n\n.submitted-handback-body[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: var(--style-body, var(--body));\n  line-height: 1.4;\n  margin: 0 !important;\n  opacity: 0.9;\n}\n\n.handoff-view[_ngcontent-%COMP%] {\n  gap: 14px;\n}\n\n.handoff-wait-pill[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 6px 14px;\n  border-radius: 9999px;\n  background: var(--style-segment, rgba(15, 23, 42, 0.05));\n  border: 1px solid var(--style-line, rgba(15, 23, 42, 0.1));\n  font-size: 12.5px;\n  font-weight: 500;\n  color: var(--style-body, var(--body));\n}\n\n.handoff-pulse-dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: #22c55e;\n  box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.55);\n  animation: _ngcontent-%COMP%_handoffPulse 1.8s infinite;\n  flex-shrink: 0;\n}\n\n@keyframes _ngcontent-%COMP%_handoffPulse {\n  0% {\n    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.55);\n  }\n  70% {\n    box-shadow: 0 0 0 7px rgba(34, 197, 94, 0);\n  }\n  100% {\n    box-shadow: 0 0 0 0 rgba(34, 197, 94, 0);\n  }\n}\n.handoff-device-badge[_ngcontent-%COMP%] {\n  position: relative;\n  width: 68px;\n  height: 68px;\n  border-radius: 20px;\n  background: rgba(34, 197, 94, 0.12);\n  border: 1.5px solid rgba(34, 197, 94, 0.32);\n  color: #16a34a;\n  display: grid;\n  place-items: center;\n  margin: 4px auto 2px;\n}\n.handoff-device-badge[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n}\n\n.handoff-device-pulse[_ngcontent-%COMP%] {\n  position: absolute;\n  top: -3px;\n  right: -3px;\n  width: 13px;\n  height: 13px;\n  border-radius: 50%;\n  background: #22c55e;\n  border: 2.5px solid var(--style-card, #ffffff);\n  animation: _ngcontent-%COMP%_handoffPulse 1.8s infinite;\n}\n\n.handoff-steps-card[_ngcontent-%COMP%] {\n  width: 100%;\n  background: var(--style-segment, rgba(15, 23, 42, 0.04));\n  border: 1px solid var(--style-line, rgba(15, 23, 42, 0.1));\n  border-radius: 16px;\n  padding: 6px 14px;\n  display: flex;\n  flex-direction: column;\n  margin: 4px 0;\n}\n\n.handoff-step-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 11px 0;\n  border-bottom: 1px solid var(--style-line, rgba(15, 23, 42, 0.08));\n  text-align: left;\n  transition: opacity 0.2s ease;\n}\n.handoff-step-row[_ngcontent-%COMP%]:last-child {\n  border-bottom: none;\n}\n.handoff-step-row.is-pending[_ngcontent-%COMP%] {\n  opacity: 0.5;\n}\n\n.handoff-step-indicator[_ngcontent-%COMP%] {\n  width: 24px;\n  height: 24px;\n  border-radius: 50%;\n  display: grid;\n  place-items: center;\n  flex-shrink: 0;\n  background: rgba(148, 163, 184, 0.16);\n  color: var(--style-body, var(--body));\n}\n.handoff-step-indicator[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n}\n\n.handoff-step-row.is-done[_ngcontent-%COMP%]   .handoff-step-indicator[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.16);\n  color: #16a34a;\n}\n\n.handoff-step-row.is-active[_ngcontent-%COMP%]   .handoff-step-indicator[_ngcontent-%COMP%] {\n  background: rgba(59, 130, 246, 0.14);\n  color: var(--accent, #2563eb);\n}\n\n.handoff-step-spinner[_ngcontent-%COMP%] {\n  width: 13px;\n  height: 13px;\n  border-radius: 50%;\n  border: 2px solid currentColor;\n  border-right-color: transparent;\n  animation: _ngcontent-%COMP%_spin 0.75s linear infinite;\n}\n\n.handoff-step-dot[_ngcontent-%COMP%] {\n  width: 7px;\n  height: 7px;\n  border-radius: 50%;\n  background: currentColor;\n  opacity: 0.6;\n}\n\n.handoff-step-label[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 500;\n  color: var(--style-ink, var(--title));\n  line-height: 1.3;\n}\n\n.handoff-step-row.is-active[_ngcontent-%COMP%]   .handoff-step-label[_ngcontent-%COMP%] {\n  font-weight: 600;\n}\n\n.handoff-actions[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  margin-top: 2px;\n}\n\n.liveness-host[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 1;\n  min-height: 420px;\n  overflow: hidden;\n  border-radius: 16px;\n  background: #f3f5f8;\n}\n.liveness-host[_ngcontent-%COMP%]     smart-liveness {\n  position: absolute !important;\n  inset: 0;\n  overflow: hidden;\n  background: #f3f5f8;\n}\n.liveness-host[_ngcontent-%COMP%]     smart-liveness h4.text-2xl {\n  display: none;\n}\n.liveness-host[_ngcontent-%COMP%]     smart-liveness .camera {\n  width: 260px;\n  height: 260px;\n  min-width: 200px;\n  min-height: 200px;\n  max-width: 260px;\n  max-height: 260px;\n}\n\n.check[_ngcontent-%COMP%] {\n  flex-direction: row;\n  align-items: flex-start;\n}\n\n.check[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: auto;\n}\n\n.check[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  margin-left: 6px;\n}\n\n.spinner[_ngcontent-%COMP%] {\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  border: 3px solid #e6e8ee;\n  border-top-color: var(--accent);\n  animation: _ngcontent-%COMP%_spin 0.8s linear infinite;\n}\n\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.page.style-a[_ngcontent-%COMP%] {\n  --style-page: #e8ebe6;\n  --style-page-mobile: #ffffff;\n  --style-page-pad: 0px;\n  --style-card: #ffffff;\n  --style-card-border: 0;\n  --style-card-shadow: none;\n  --style-input-bg: #ffffff;\n  --style-focus: #163300;\n  --style-ink: #0e0f0c;\n  --style-body: #454745;\n  --style-body-size: 16px;\n  --style-body-weight: 400;\n  --style-body-tracking: 0;\n  --style-label: #6a6c6a;\n  --style-line: #868685;\n  --style-cta: #9fe870;\n  --style-cta-text: #163300;\n  --style-cta-pad: 11px 24px;\n  --style-cta-size: 16px;\n  --style-cta-weight: 500;\n  --style-cta-border: 0;\n  --style-cta-shadow: none;\n  --style-mark: #163300;\n  --style-display: \"Inter\", sans-serif;\n  --style-body-font: \"Inter\", sans-serif;\n  --style-label-font: \"Inter\", sans-serif;\n  --style-label-size: 14px;\n  --style-label-tracking: 0;\n  --style-label-transform: none;\n  --style-display-weight: 900;\n  --style-display-tracking: -0.04em;\n  --style-display-transform: none;\n  --style-display-line: 1.05;\n  --style-headline: 36px;\n  --style-headline-align: left;\n  --style-h2: 28px;\n  --style-radius-card: 28px;\n  --style-radius-card-mobile: 0px;\n  --style-radius-button: 9999px;\n  --style-radius-input: 10px;\n  --style-radius-progress: 9999px;\n  --style-secondary-border: 0;\n  --style-secondary-decoration: underline;\n  --style-secondary-radius: 0px;\n  --style-segment: #e8ebe6;\n  --style-segment-on: #ffffff;\n  --style-segment-on-text: #163300;\n  --title: #0e0f0c;\n  --body: #454745;\n  --accent: #163300;\n  --accent-text: #163300;\n}\n\n.page.style-b[_ngcontent-%COMP%] {\n  --style-page: #e5e5e5;\n  --style-page-mobile: #e5e5e5;\n  --style-page-pad: 12px;\n  --style-card: #ffffff;\n  --style-card-border: 0;\n  --style-card-shadow: none;\n  --style-input-bg: #ffffff;\n  --style-ink: #000000;\n  --style-body: #444444;\n  --style-body-size: 16px;\n  --style-body-weight: 400;\n  --style-body-tracking: 0;\n  --style-label: #000000;\n  --style-line: #c6c6c6;\n  --style-cta: #000000;\n  --style-cta-text: #ffffff;\n  --style-cta-pad: 16px 24px;\n  --style-cta-size: 16px;\n  --style-cta-weight: 500;\n  --style-cta-border: 0;\n  --style-cta-shadow: none;\n  --style-mark: #000000;\n  --style-display: \"Barlow Condensed\", \"Arial Narrow\", sans-serif;\n  --style-body-font: \"Inter\", sans-serif;\n  --style-label-font: \"IBM Plex Mono\", ui-monospace, monospace;\n  --style-label-size: 12px;\n  --style-label-tracking: 0.04em;\n  --style-label-transform: uppercase;\n  --style-display-weight: 700;\n  --style-display-tracking: -0.03em;\n  --style-display-transform: uppercase;\n  --style-display-line: 0.9;\n  --style-headline: 36px;\n  --style-headline-align: left;\n  --style-h2: 24px;\n  --style-radius-card: 32px;\n  --style-radius-card-mobile: 24px;\n  --style-radius-button: 8px;\n  --style-radius-input: 8px;\n  --style-radius-progress: 0px;\n  --style-secondary-border: 1.5px solid #444444;\n  --style-secondary-decoration: none;\n  --style-secondary-radius: 4px;\n  --style-segment: transparent;\n  --style-segment-on: #000000;\n  --style-segment-on-text: #ffffff;\n  --style-mint: #d1ffca;\n  --style-spark: #fff100;\n  --title: #000000;\n  --body: #444444;\n  --accent: #000000;\n  --accent-text: #ffffff;\n}\n\n.page.style-c[_ngcontent-%COMP%] {\n  --style-page: #ffffff;\n  --style-page-mobile: #ffffff;\n  --style-page-pad: 0px;\n  --style-card: #fafafa;\n  --style-card-border: 0;\n  --style-card-shadow: none;\n  --style-input-bg: #ffffff;\n  --style-ink: #1e1e1e;\n  --style-body: #666666;\n  --style-body-size: 16px;\n  --style-body-weight: 500;\n  --style-body-tracking: -0.02em;\n  --style-label: #8d8d8d;\n  --style-line: #ccd1da;\n  --style-cta: #0d111b;\n  --style-cta-text: #ffffff;\n  --style-cta-pad: 11px 24px;\n  --style-cta-size: 14px;\n  --style-cta-weight: 500;\n  --style-cta-border: 0;\n  --style-cta-shadow: rgb(36, 38, 40) 0px 0px 0px 1px, rgba(27, 28, 29, 0.48) 0px 1px 2px 0px;\n  --style-mark: #0d111b;\n  --style-display: \"Outfit\", sans-serif;\n  --style-body-font: \"Outfit\", sans-serif;\n  --style-label-font: \"Outfit\", sans-serif;\n  --style-label-size: 14px;\n  --style-label-tracking: 0;\n  --style-label-transform: none;\n  --style-display-weight: 600;\n  --style-display-tracking: -0.03em;\n  --style-display-transform: none;\n  --style-display-line: 1.1;\n  --style-headline: 32px;\n  --style-headline-align: left;\n  --style-h2: 24px;\n  --style-radius-card: 32px;\n  --style-radius-card-mobile: 16px;\n  --style-radius-button: 100px;\n  --style-radius-input: 16px;\n  --style-radius-progress: 100px;\n  --style-secondary-border: 0;\n  --style-secondary-decoration: underline;\n  --style-secondary-radius: 100px;\n  --style-segment: #f7fafc;\n  --style-segment-on: #ffffff;\n  --style-segment-on-text: #1e1e1e;\n  --title: #1e1e1e;\n  --body: #666666;\n  --accent: #0d111b;\n  --accent-text: #ffffff;\n}\n\n.page.style-d[_ngcontent-%COMP%] {\n  --style-page: #000814;\n  --style-page-mobile: #000814;\n  --style-page-pad: 12px;\n  --style-card: #010d1e;\n  --style-card-border: 1px solid #11263b;\n  --style-card-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.05), inset 0 -10px 18px rgba(0, 0, 0, 0.45);\n  --style-input-bg: #001533;\n  --style-ink: #ffffff;\n  --style-body: #ccced0;\n  --style-body-size: 16px;\n  --style-body-weight: 100;\n  --style-body-tracking: 0;\n  --style-label: #ccced0;\n  --style-line: #11263b;\n  --style-cta: #1c6cff;\n  --style-cta-text: #ffffff;\n  --style-cta-pad: 12px 20px;\n  --style-cta-weight: 600;\n  --style-cta-border: 0;\n  --style-cta-shadow: none;\n  --style-mark: #ffffff;\n  --style-display: \"Space Grotesk\", sans-serif;\n  --style-body-font: \"Inter\", sans-serif;\n  --style-label-font: \"Inter\", sans-serif;\n  --style-label-size: 12px;\n  --style-label-tracking: 0.04em;\n  --style-label-transform: uppercase;\n  --style-display-weight: 600;\n  --style-display-tracking: -0.02em;\n  --style-display-transform: none;\n  --style-display-line: 1.05;\n  --style-headline: 36px;\n  --style-headline-align: left;\n  --style-h2: 24px;\n  --style-radius-card: 24px;\n  --style-radius-card-mobile: 24px;\n  --style-radius-button: 16px;\n  --style-radius-input: 16px;\n  --style-radius-progress: 16px;\n  --style-secondary-border: 1px solid #11263b;\n  --style-secondary-decoration: none;\n  --style-secondary-radius: 16px;\n  --style-segment: #001533;\n  --style-segment-on: #11263b;\n  --style-segment-on-text: #ffffff;\n  --title: #ffffff;\n  --body: #ccced0;\n  --accent: #1c6cff;\n  --accent-text: #ffffff;\n}\n\n.page.style-e[_ngcontent-%COMP%] {\n  --style-page: #f6f6fa;\n  --style-page-mobile: #f6f6fa;\n  --style-page-pad: 12px;\n  --style-card: #ffffff;\n  --style-card-border: 0;\n  --style-card-shadow: rgba(36, 36, 41, 0.07) 0px 8px 34px, rgba(37, 36, 41, 0.09) 0px 1px 2px;\n  --style-input-bg: #ffffff;\n  --style-ink: #151581;\n  --style-body: #292824;\n  --style-body-size: 16px;\n  --style-body-weight: 400;\n  --style-body-tracking: 0;\n  --style-label: #a1a1cd;\n  --style-line: #f6f5f4;\n  --style-cta: #ffffff;\n  --style-cta-text: #151581;\n  --style-cta-pad: 12px 24px;\n  --style-cta-weight: 400;\n  --style-cta-border: 1px solid #a1a1cd;\n  --style-cta-shadow: none;\n  --style-mark: #151581;\n  --style-display: \"Inter Tight\", \"Inter\", sans-serif;\n  --style-body-font: \"Inter\", sans-serif;\n  --style-label-font: \"Inter\", sans-serif;\n  --style-label-size: 14px;\n  --style-label-tracking: 0;\n  --style-label-transform: none;\n  --style-display-weight: 400;\n  --style-display-tracking: -0.03em;\n  --style-display-transform: none;\n  --style-display-line: 1.15;\n  --style-headline: 36px;\n  --style-headline-align: center;\n  --style-h2: 24px;\n  --style-radius-card: 40px;\n  --style-radius-card-mobile: 24px;\n  --style-radius-button: 48px;\n  --style-radius-input: 16px;\n  --style-radius-progress: 48px;\n  --style-secondary-border: 1px solid #a1a1cd;\n  --style-secondary-decoration: none;\n  --style-secondary-radius: 48px;\n  --style-segment: #f6f5f4;\n  --style-segment-on: #ffffff;\n  --style-segment-on-text: #151581;\n  --title: #151581;\n  --body: #292824;\n  --accent: #151581;\n  --accent-text: #151581;\n}\n\n.page.style-f[_ngcontent-%COMP%] {\n  --style-page: #f2f2f2;\n  --style-page-mobile: #f2f2f2;\n  --style-page-pad: 16px;\n  --style-card: #ffffff;\n  --style-card-border: 1px solid #000000;\n  --style-card-shadow: 8px 8px 0 0 #000100;\n  --style-input-bg: #ffffff;\n  --style-ink: #000000;\n  --style-body: #6e6e6e;\n  --style-body-size: 16px;\n  --style-body-weight: 400;\n  --style-body-tracking: -0.02em;\n  --style-label: #000000;\n  --style-line: #000000;\n  --style-cta: #adff02;\n  --style-cta-text: #000000;\n  --style-cta-pad: 12px 24px;\n  --style-cta-weight: 700;\n  --style-cta-border: 1px solid #000000;\n  --style-cta-shadow: none;\n  --style-mark: #000000;\n  --style-display: \"Roboto Condensed\", \"Arial Narrow\", sans-serif;\n  --style-body-font: \"Inter\", sans-serif;\n  --style-label-font: \"Inter\", sans-serif;\n  --style-label-size: 14px;\n  --style-label-tracking: -0.02em;\n  --style-label-transform: none;\n  --style-display-weight: 900;\n  --style-display-tracking: -0.033em;\n  --style-display-transform: none;\n  --style-display-line: 0.9;\n  --style-headline: 36px;\n  --style-headline-align: left;\n  --style-h2: 24px;\n  --style-radius-card: 16px;\n  --style-radius-card-mobile: 16px;\n  --style-radius-button: 16px;\n  --style-radius-input: 16px;\n  --style-radius-progress: 16px;\n  --style-secondary-border: 1px solid #000000;\n  --style-secondary-decoration: none;\n  --style-secondary-radius: 16px;\n  --style-segment: #ffffff;\n  --style-segment-on: #e7e3bf;\n  --style-segment-on-text: #000000;\n  --title: #000000;\n  --body: #6e6e6e;\n  --accent: #000000;\n  --accent-text: #000000;\n}\n\n.page.style-b[_ngcontent-%COMP%]   .modes[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .page.style-b[_ngcontent-%COMP%]   .choices[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 1.5px solid #444444;\n  border-radius: 4px;\n}\n\na[_ngcontent-%COMP%], .link[_ngcontent-%COMP%] {\n  color: var(--style-ink, var(--title));\n}\n\n.pill[_ngcontent-%COMP%] {\n  background: var(--style-ink, #0e0f0c);\n  color: var(--style-card, #ffffff);\n}\n\n.eyebrow[_ngcontent-%COMP%] {\n  display: none;\n  margin: 0;\n}\n\n.page.style-c[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%], .page.style-d[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  text-transform: uppercase;\n}\n\n.page.style-c[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] {\n  color: var(--style-mark, var(--style-cta, #0098f2));\n  font-weight: 600;\n  letter-spacing: 0.02em;\n}\n\n.page.style-d[_ngcontent-%COMP%]   .eyebrow[_ngcontent-%COMP%] {\n  color: #ccced0;\n  font-weight: 100;\n  letter-spacing: 0.04em;\n}\n\n.page.style-d[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  position: relative;\n}\n\n.page.style-e[_ngcontent-%COMP%]   .pill[_ngcontent-%COMP%] {\n  background: #ffffff;\n  color: #151581;\n  border: 1px solid #a1a1cd;\n}\n\n.page.style-e[_ngcontent-%COMP%]   .capture[_ngcontent-%COMP%]   .pill[_ngcontent-%COMP%]::after {\n  content: \"\";\n  display: inline-block;\n  width: 8px;\n  height: 8px;\n  margin-left: 8px;\n  border-radius: 50%;\n  vertical-align: middle;\n  background: linear-gradient(90deg, rgba(21, 21, 129, 0.8), rgba(180, 120, 220, 0.8), rgba(255, 160, 200, 0.8));\n}\n\n.page.style-f[_ngcontent-%COMP%]   .modes[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .page.style-f[_ngcontent-%COMP%]   .choices[_ngcontent-%COMP%]   button[_ngcontent-%COMP%], .page.style-f[_ngcontent-%COMP%]   .shutter[_ngcontent-%COMP%], .page.style-f[_ngcontent-%COMP%]   .back[_ngcontent-%COMP%] {\n  border: 1px solid #000000;\n}\n\n.page.style-b[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n  min-height: calc(100dvh - 24px);\n}\n\n@media (min-width: 640px) {\n  .page[_ngcontent-%COMP%] {\n    display: grid;\n    place-content: center;\n    justify-items: center;\n    background: var(--style-page, #e8ebe6);\n    padding: 32px 16px;\n  }\n  .shell-layout[_ngcontent-%COMP%], .shell-main[_ngcontent-%COMP%] {\n    display: contents;\n  }\n  .shell-banner[_ngcontent-%COMP%] {\n    display: none !important;\n  }\n  .card[_ngcontent-%COMP%] {\n    width: 400px;\n    max-width: calc(100vw - 32px);\n    min-height: 620px;\n    padding: 28px 24px 36px;\n    border-radius: var(--style-radius-card, 28px);\n    box-shadow: var(--style-card-shadow, none);\n  }\n  .page.style-b[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n    min-height: 620px;\n  }\n  .sheet[_ngcontent-%COMP%] {\n    left: 50%;\n    right: auto;\n    width: 420px;\n    max-width: calc(100vw - 32px);\n    transform: translateX(-50%);\n    bottom: 24px;\n    border-radius: var(--style-radius-card, 28px);\n    border-bottom: 1px solid var(--style-line, rgba(127, 127, 127, 0.16));\n    box-shadow: 0 16px 48px rgba(0, 0, 0, 0.4);\n    animation: sheetDesktopPop 0.22s cubic-bezier(0.16, 1, 0.3, 1);\n  }\n  @keyframes sheetDesktopPop {\n    from {\n      transform: translate(-50%, 14px);\n      opacity: 0;\n    }\n    to {\n      transform: translate(-50%, 0);\n      opacity: 1;\n    }\n  }\n}\n@media (min-width: 1024px) {\n  .page.has-banner[_ngcontent-%COMP%] {\n    display: block;\n    background: var(--style-page, #e8ebe6);\n    padding: 0;\n  }\n  .page.has-banner[_ngcontent-%COMP%]   .shell-layout[_ngcontent-%COMP%] {\n    display: grid;\n    grid-template-columns: minmax(480px, 1fr) minmax(480px, 1fr);\n    min-height: 100dvh;\n    width: 100%;\n  }\n  .page.has-banner[_ngcontent-%COMP%]   .shell-main[_ngcontent-%COMP%] {\n    display: flex;\n    flex-direction: column;\n    align-items: center;\n    justify-content: center;\n    padding: 40px 32px;\n    min-height: 100dvh;\n    box-sizing: border-box;\n  }\n  .page.has-banner[_ngcontent-%COMP%]   .shell-banner[_ngcontent-%COMP%] {\n    display: block !important;\n    position: sticky;\n    top: 0;\n    height: 100dvh;\n    min-height: 100dvh;\n    overflow: hidden;\n    border-left: 1px solid rgba(127, 127, 127, 0.12);\n  }\n  .page.has-banner[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n    width: 440px;\n    max-width: 100%;\n    min-height: auto;\n    padding: 36px 32px 32px;\n    border-radius: var(--style-radius-card, 28px);\n    box-shadow: var(--style-card-shadow, 0 20px 45px -20px rgba(15, 23, 42, 0.12));\n    margin: auto 0;\n  }\n  .page.has-banner[_ngcontent-%COMP%]   .sheet[_ngcontent-%COMP%] {\n    left: 25%;\n  }\n}\n@media (max-width: 639px) {\n  .top[_ngcontent-%COMP%] {\n    padding-right: 84px;\n  }\n  .page[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%], .page.style-d[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%], .page.style-e[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%], .page.style-f[_ngcontent-%COMP%]   .card[_ngcontent-%COMP%] {\n    min-height: calc(100dvh - 72px);\n  }\n  .primary[_ngcontent-%COMP%], .secondary[_ngcontent-%COMP%] {\n    position: sticky;\n    bottom: 16px;\n    margin-top: auto;\n  }\n}\n\n.page[_ngcontent-%COMP%]   .progress[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  background: var(--style-progress-track, #e2e2e2);\n  transition: background-color 0.3s ease;\n}\n\n.page[_ngcontent-%COMP%]   .progress[_ngcontent-%COMP%]   span.filled[_ngcontent-%COMP%] {\n  background: var(--style-progress-fill, var(--style-ink, #000000));\n}\n\n.page.style-a[_ngcontent-%COMP%] {\n  --style-progress-track: #d6dbd2;\n}\n\n.page.style-b[_ngcontent-%COMP%] {\n  --style-progress-track: #d4d4d4;\n}\n\n.page.style-c[_ngcontent-%COMP%] {\n  --style-progress-track: #e1e5ec;\n}\n\n.page.style-d[_ngcontent-%COMP%] {\n  --style-progress-track: #17314d;\n}\n\n.page.style-e[_ngcontent-%COMP%] {\n  --style-progress-track: #dedcee;\n}\n\n.page.style-f[_ngcontent-%COMP%] {\n  --style-progress-track: #d2d2d2;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .page[_ngcontent-%COMP%]   .progress[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n\n.meta[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--style-ink, var(--title));\n  font-size: 15px;\n  text-decoration: underline;\n  text-decoration-thickness: 1px;\n  text-underline-offset: 3px;\n}\n\n.meta[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration-thickness: 2px;\n}\n\n\n.sheet-rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 0;\n  border-bottom: 1px solid var(--style-line, rgba(127, 127, 127, 0.16));\n}\n\n.sheet-rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child {\n  border-bottom: 0;\n}\n\n\n.sheet-rows[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:not(:has(button)) {\n  display: flex;\n  align-items: center;\n  min-height: 54px;\n  padding: 12px 2px;\n  color: var(--style-ink, var(--title));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 15px;\n}\n\n.sheet-rows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  width: 100%;\n  min-height: 52px;\n  padding: 10px 4px;\n  border: 0;\n  text-align: left;\n  text-decoration: none;\n  color: var(--style-ink, var(--title));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 15px;\n  background: transparent;\n  transition: background-color 0.15s ease;\n}\n\n.sheet-rows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover {\n  background: rgba(127, 127, 127, 0.08);\n}\n\n.sheet-rows[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid currentColor;\n  outline-offset: -2px;\n}\n\n\n.sheet-id-list[_ngcontent-%COMP%] {\n  list-style: none;\n  margin: 8px 0 16px;\n  padding: 0;\n}\n\n.sheet-id-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 14px;\n  min-height: 58px;\n  padding: 12px 2px;\n  border-bottom: 1px solid var(--style-line, rgba(127, 127, 127, 0.16));\n}\n\n.sheet-id-list[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:last-child {\n  border-bottom: 0;\n}\n\n.sheet-id-icon[_ngcontent-%COMP%] {\n  width: 42px;\n  height: 42px;\n  border-radius: 12px;\n  background: rgba(127, 127, 127, 0.1);\n  border: 1px solid rgba(127, 127, 127, 0.14);\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  color: var(--style-ink, var(--title));\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.04);\n}\n\n.sheet-id-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 22px;\n  height: 22px;\n  display: block;\n}\n\n.sheet-id-name[_ngcontent-%COMP%] {\n  flex: 1;\n  font-size: 15.5px;\n  font-weight: 500;\n  letter-spacing: -0.01em;\n  color: var(--style-ink, var(--title));\n}\n\n.sheet-id-check[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 22px;\n  height: 22px;\n  border-radius: 50%;\n  background: rgba(0, 187, 110, 0.14);\n  color: #00bb6e;\n  flex-shrink: 0;\n}\n\n.sheet-id-check[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  display: block;\n}\n\n\n.id-icon[_ngcontent-%COMP%], .bust[_ngcontent-%COMP%] {\n  width: auto;\n  height: auto;\n  border: 0;\n  border-radius: 0;\n  display: grid;\n  place-items: center;\n  margin-bottom: 8px;\n  color: var(--style-ink, var(--title));\n}\n\n.id-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 128px;\n  height: auto;\n}\n\n.bust[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 96px;\n  height: auto;\n}\n\n\n.sheet[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n\n.sheet[_ngcontent-%COMP%]   .field[_ngcontent-%COMP%]:last-child {\n  margin-bottom: 8px;\n}\n\n.sheet[_ngcontent-%COMP%]   .primary[_ngcontent-%COMP%], .sheet[_ngcontent-%COMP%]   .secondary[_ngcontent-%COMP%] {\n  position: static;\n  bottom: auto;\n  margin-top: 8px;\n  flex-shrink: 0;\n}\n\n\n.capture[_ngcontent-%COMP%]   .pill[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  width: max-content;\n  max-width: calc(100% - 24px);\n  padding: 9px 16px;\n  font-size: 14px;\n  line-height: 1.3;\n  text-align: center;\n  z-index: 2;\n}\n\n.capture[_ngcontent-%COMP%]   .pill[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  flex: none;\n}\n\n.capture[_ngcontent-%COMP%]   .guide[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  pointer-events: none;\n  z-index: 1;\n}\n\n.capture[_ngcontent-%COMP%]   .guide[_ngcontent-%COMP%]::before {\n  content: \"\";\n  width: 84%;\n  aspect-ratio: var(--guide-aspect, 1.586)/1;\n  border: 2px dashed rgba(255, 255, 255, 0.92);\n  border-radius: 14px;\n  \n  box-shadow: 0 0 0 999px rgba(0, 0, 0, 0.28);\n}\n\n\n.capture[_ngcontent-%COMP%]   .pill.scanning[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_scan-pulse 1.2s ease-in-out infinite;\n}\n\n.capture[_ngcontent-%COMP%]   .pill.warn[_ngcontent-%COMP%] {\n  background: #8a4b00;\n  color: #fff;\n}\n\n.capture[_ngcontent-%COMP%]   .pill.ok[_ngcontent-%COMP%] {\n  background: #0f7a35;\n  color: #fff;\n}\n\n.capture[_ngcontent-%COMP%]   .guide.ready[_ngcontent-%COMP%]::before {\n  border-style: solid;\n  border-color: #3bf65f;\n}\n\n@keyframes _ngcontent-%COMP%_scan-pulse {\n  0%, 100% {\n    opacity: 1;\n  }\n  50% {\n    opacity: 0.35;\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .capture[_ngcontent-%COMP%]   .pill.scanning[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}\n\n.capture[_ngcontent-%COMP%]   .outline[_ngcontent-%COMP%] {\n  position: absolute;\n  z-index: 1;\n  border: 3px solid #ffb347;\n  border-radius: 12px;\n  pointer-events: none;\n  transition: left 0.15s ease, top 0.15s ease, width 0.15s ease, height 0.15s ease, border-color 0.15s ease;\n}\n\n.capture[_ngcontent-%COMP%]   .outline.ok[_ngcontent-%COMP%] {\n  border-color: #3bf65f;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  .capture[_ngcontent-%COMP%]   .outline[_ngcontent-%COMP%] {\n    transition: none;\n  }\n}\n\n.ocr-review[_ngcontent-%COMP%] {\n  gap: 14px;\n}\n\n.ocr-lead[_ngcontent-%COMP%] {\n  margin: -4px 0 2px;\n  font-size: 14.5px;\n  line-height: 1.45;\n  color: var(--body);\n}\n\n.ocr-summary-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  padding: 12px 14px;\n  border-radius: 16px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.22));\n  background: rgba(127, 127, 127, 0.06);\n}\n\n.ocr-summary-card.is-mismatch[_ngcontent-%COMP%] {\n  border-color: rgba(245, 158, 11, 0.45);\n  background: rgba(245, 158, 11, 0.08);\n}\n\n.ocr-media-pair[_ngcontent-%COMP%] {\n  position: relative;\n  flex-shrink: 0;\n}\n\n.ocr-face-wrap[_ngcontent-%COMP%] {\n  position: relative;\n  width: 54px;\n  height: 54px;\n}\n\n.ocr-face-img[_ngcontent-%COMP%] {\n  width: 54px;\n  height: 54px;\n  border-radius: 50%;\n  object-fit: cover;\n  border: 2px solid var(--style-ink, var(--title));\n  display: block;\n}\n\n.ocr-doc-mini[_ngcontent-%COMP%] {\n  position: absolute;\n  right: -6px;\n  bottom: -4px;\n  width: 30px;\n  height: 20px;\n  object-fit: cover;\n  border-radius: 4px;\n  border: 1.5px solid var(--style-card, #fff);\n  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);\n}\n\n.ocr-doc-thumb[_ngcontent-%COMP%] {\n  width: 64px;\n  height: 42px;\n  object-fit: cover;\n  border-radius: 8px;\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.25));\n  display: block;\n}\n\n.ocr-summary-meta[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  flex: 1;\n  min-width: 0;\n}\n\n.ocr-doc-title[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.ocr-doc-sub[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: var(--body);\n}\n\n.ocr-status-pill[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 600;\n  padding: 4px 10px;\n  border-radius: 9999px;\n  flex-shrink: 0;\n}\n\n.ocr-status-pill.ok[_ngcontent-%COMP%] {\n  background: rgba(34, 197, 94, 0.16);\n  color: #22c55e;\n}\n\n.ocr-status-pill.warn[_ngcontent-%COMP%] {\n  background: rgba(245, 158, 11, 0.18);\n  color: #f59e0b;\n}\n\n.ocr-mismatch-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n  padding: 14px 16px;\n  border-radius: 16px;\n  border: 1px solid rgba(245, 158, 11, 0.4);\n  background: rgba(245, 158, 11, 0.08);\n}\n\n.ocr-mismatch-row[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n}\n\n.ocr-mismatch-label[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  text-transform: uppercase;\n  letter-spacing: 0.04em;\n  color: var(--body);\n}\n\n.ocr-mismatch-val[_ngcontent-%COMP%] {\n  font-size: 14.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n}\n\n.ocr-mismatch-reason[_ngcontent-%COMP%] {\n  margin: 4px 0 0;\n  padding-top: 8px;\n  border-top: 1px solid rgba(245, 158, 11, 0.22);\n  font-size: 13.5px;\n  line-height: 1.45;\n  color: var(--style-ink, var(--title));\n}\n\n.ocr-fields-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  border-radius: 16px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.22));\n  background: rgba(127, 127, 127, 0.04);\n  overflow: hidden;\n}\n\n.ocr-fields-head[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  padding: 12px 14px;\n  border-bottom: 1px solid var(--style-line, rgba(127, 127, 127, 0.18));\n}\n\n.ocr-fields-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  text-transform: uppercase;\n  color: var(--body);\n}\n\n.ocr-fields-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n}\n\n.ocr-text-btn[_ngcontent-%COMP%], .ocr-undo-btn[_ngcontent-%COMP%] {\n  background: none;\n  border: 0;\n  padding: 0;\n  font-size: 12.5px;\n  font-weight: 500;\n  color: var(--body);\n  text-decoration: underline;\n  cursor: pointer;\n}\n\n.ocr-edit-toggle[_ngcontent-%COMP%] {\n  background: rgba(127, 127, 127, 0.14);\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.24));\n  border-radius: 9999px;\n  padding: 4px 12px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n  cursor: pointer;\n  transition: background-color 0.15s ease;\n}\n\n.ocr-edit-toggle.active[_ngcontent-%COMP%] {\n  background: var(--style-cta, #1c6cff);\n  color: var(--style-cta-text, #ffffff);\n  border-color: transparent;\n}\n\n.ocr-field-list[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  max-height: 290px;\n  overflow-y: auto;\n  padding: 4px 14px;\n}\n\n.ocr-field-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  padding: 10px 0;\n  border-bottom: 1px solid var(--style-line, rgba(127, 127, 127, 0.14));\n}\n\n.ocr-field-item[_ngcontent-%COMP%]:last-child {\n  border-bottom: 0;\n}\n\n.ocr-field-top[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n}\n\n.ocr-field-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  font-weight: 500;\n  color: var(--body);\n}\n\n.ocr-field-badges[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.ocr-mod-pill[_ngcontent-%COMP%] {\n  font-size: 11px;\n  font-weight: 600;\n  padding: 2px 8px;\n  border-radius: 9999px;\n  background: rgba(59, 130, 246, 0.18);\n  color: #60a5fa;\n}\n\n.ocr-value-btn[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  width: 100%;\n  background: none;\n  border: 0;\n  padding: 2px 0;\n  text-align: left;\n  color: var(--style-ink, var(--title));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 15px;\n  font-weight: 500;\n  cursor: pointer;\n}\n\n.ocr-value-text[_ngcontent-%COMP%] {\n  flex: 1;\n  word-break: break-word;\n}\n\n.ocr-edit-icon[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  opacity: 0.45;\n  flex-shrink: 0;\n}\n\n.ocr-value-btn[_ngcontent-%COMP%]:hover   .ocr-edit-icon[_ngcontent-%COMP%] {\n  opacity: 0.9;\n}\n\n.ocr-input[_ngcontent-%COMP%] {\n  padding: 9px 11px;\n  font-size: 14.5px;\n  border-radius: 10px;\n}\n\n.ocr-validation-card[_ngcontent-%COMP%] {\n  padding: 11px 14px;\n  border-radius: 14px;\n  font-size: 13.5px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.22));\n  background: rgba(127, 127, 127, 0.06);\n}\n\n.ocr-validation-card.passed[_ngcontent-%COMP%] {\n  border-color: rgba(34, 197, 94, 0.35);\n  background: rgba(34, 197, 94, 0.1);\n  color: #22c55e;\n}\n\n.ocr-validation-card.mismatch[_ngcontent-%COMP%] {\n  border-color: rgba(245, 158, 11, 0.45);\n  background: rgba(245, 158, 11, 0.1);\n}\n\n.ocr-val-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  font-weight: 500;\n}\n\n.ocr-val-row[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n}\n\n.ocr-mini-spinner[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  border-radius: 50%;\n  border: 2px solid currentColor;\n  border-right-color: transparent;\n  animation: _ngcontent-%COMP%_spin 0.7s linear infinite;\n  flex-shrink: 0;\n}\n\n.ocr-val-mismatch[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.ocr-val-mismatch[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  font-size: 13.5px;\n  color: var(--style-ink, var(--title));\n}\n\n.ocr-manual-btn[_ngcontent-%COMP%] {\n  align-self: flex-start;\n  background: none;\n  border: 1px solid var(--style-ink, var(--title));\n  border-radius: 9999px;\n  padding: 6px 12px;\n  font-size: 12.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n  cursor: pointer;\n}\n\n\n.method-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px;\n}\n\n.method-card[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 10px;\n  padding: 12px 13px;\n  border-radius: var(--style-radius-input, 14px);\n  border: 1.5px solid var(--style-line, rgba(127, 127, 127, 0.25));\n  background: var(--style-input-bg, rgba(127, 127, 127, 0.05));\n  color: var(--style-ink, var(--title));\n  text-align: left;\n  cursor: pointer;\n  transition: border-color 0.15s ease, background-color 0.15s ease, transform 0.1s ease;\n}\n\n.method-card[_ngcontent-%COMP%]:hover {\n  border-color: var(--style-ink, var(--title));\n}\n\n.method-card[_ngcontent-%COMP%]:active {\n  transform: scale(0.985);\n}\n\n.method-card.active[_ngcontent-%COMP%] {\n  border-color: var(--style-cta, var(--style-ink, #1c6cff));\n  background: rgba(127, 127, 127, 0.11);\n  box-shadow: 0 0 0 1px var(--style-cta, var(--style-ink, #1c6cff));\n}\n\n.method-card-icon[_ngcontent-%COMP%] {\n  width: 34px;\n  height: 34px;\n  border-radius: 10px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(127, 127, 127, 0.12);\n  color: var(--style-ink, var(--title));\n}\n\n.method-card.active[_ngcontent-%COMP%]   .method-card-icon[_ngcontent-%COMP%] {\n  background: var(--style-cta, #1c6cff);\n  color: var(--style-cta-text, #ffffff);\n}\n\n.method-card-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n}\n\n.method-card-copy[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 2px;\n  min-width: 0;\n}\n\n.method-card-title[_ngcontent-%COMP%] {\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 14px;\n  font-weight: 600;\n  line-height: 1.25;\n  color: var(--style-ink, var(--title));\n}\n\n.method-card-hint[_ngcontent-%COMP%] {\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 12px;\n  line-height: 1.3;\n  color: var(--body);\n}\n\n\n.capture-foot-links[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: center;\n  gap: 12px 20px;\n  margin-top: 2px;\n}\n\n\n.upload-dropzone[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  text-align: center;\n  gap: 10px;\n  min-height: 250px;\n  padding: 28px 20px;\n  border-radius: var(--style-radius-card, 20px);\n  border: 2px dashed var(--style-line, rgba(127, 127, 127, 0.35));\n  background: var(--style-input-bg, rgba(127, 127, 127, 0.05));\n  cursor: pointer;\n  transition: border-color 0.18s ease, background-color 0.18s ease, transform 0.12s ease;\n}\n\n.upload-dropzone[_ngcontent-%COMP%]:hover, .upload-dropzone[_ngcontent-%COMP%]:focus-visible, .upload-dropzone.drag-over[_ngcontent-%COMP%] {\n  border-color: var(--style-cta, var(--style-ink, #1c6cff));\n  background: rgba(127, 127, 127, 0.1);\n  outline: none;\n}\n\n.upload-dropzone[_ngcontent-%COMP%]:active {\n  transform: scale(0.99);\n}\n\n.upload-drop-icon[_ngcontent-%COMP%] {\n  width: 56px;\n  height: 56px;\n  border-radius: 16px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  background: rgba(127, 127, 127, 0.14);\n  color: var(--style-ink, var(--title));\n  margin-bottom: 4px;\n}\n\n.upload-drop-icon[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 26px;\n  height: 26px;\n}\n\n.upload-drop-title[_ngcontent-%COMP%] {\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 16.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n}\n\n.upload-drop-sub[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  line-height: 1.45;\n  max-width: 260px;\n  color: var(--body);\n}\n\n.upload-drop-badges[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  justify-content: center;\n  gap: 6px;\n  margin-top: 6px;\n}\n\n.upload-drop-badges[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 11.5px;\n  font-weight: 500;\n  padding: 4px 10px;\n  border-radius: 9999px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.24));\n  background: rgba(127, 127, 127, 0.08);\n  color: var(--body);\n}\n\n\n.banner-media[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  height: 100%;\n  min-height: 100dvh;\n  background-size: cover;\n  background-position: center;\n  background-repeat: no-repeat;\n  overflow: hidden;\n}\n\n.banner-media[_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  inset: 0;\n  pointer-events: none;\n  background: linear-gradient(180deg, rgba(15, 23, 42, 0) 35%, rgba(15, 23, 42, 0.25) 75%, rgba(15, 23, 42, 0.55) 100%);\n}\n\n.signup-signin-link[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  gap: 5px;\n  margin: -6px 0 6px;\n  font-size: 14.5px;\n  line-height: 1.4;\n  color: var(--style-body, var(--body));\n  justify-content: flex-start;\n}\n.signup-signin-link[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: var(--style-mark, var(--style-cta, var(--style-ink))) !important;\n  font-weight: 600;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n  cursor: pointer;\n}\n.signup-signin-link[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  opacity: 0.85;\n}\n\n.page.style-e[_ngcontent-%COMP%]   .signup-signin-link[_ngcontent-%COMP%] {\n  justify-content: center;\n}\n\n.verify-trust[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  margin-top: 24px;\n  padding-top: 4px;\n  color: var(--style-label, #8d8d8d);\n  font-size: 12px;\n  font-weight: 500;\n}\n.verify-trust[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  flex-shrink: 0;\n}\n\n\n.lang-top[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  position: absolute;\n  top: calc(var(--style-page-pad, 0px) + 26px);\n  right: calc(var(--style-page-pad, 0px) + 18px);\n  z-index: 20;\n  height: 36px;\n  padding: 0 12px;\n  border: 1px solid rgba(15, 23, 42, 0.18);\n  border-radius: 9999px;\n  background: rgba(255, 255, 255, 0.96);\n  color: #0f172a;\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 13px;\n  font-weight: 600;\n  letter-spacing: 0.02em;\n  cursor: pointer;\n  box-shadow: 0 4px 14px rgba(15, 23, 42, 0.14);\n  transition: transform 0.15s ease, box-shadow 0.15s ease;\n}\n.lang-top[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1px);\n  box-shadow: 0 6px 18px rgba(15, 23, 42, 0.18);\n}\n.lang-top[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid var(--style-focus, #1d4ed8);\n  outline-offset: 2px;\n}\n.lang-top[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  flex-shrink: 0;\n}\n.lang-top[_ngcontent-%COMP%]   .lang-top-caret[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  opacity: 0.8;\n}\n\n.page.style-f[_ngcontent-%COMP%]   .lang-top[_ngcontent-%COMP%] {\n  border: 1.5px solid #000000;\n  background: #ffffff;\n  color: #000000;\n  box-shadow: 2px 2px 0 0 #000000;\n}\n\n@media (min-width: 640px) {\n  .lang-top[_ngcontent-%COMP%] {\n    position: fixed;\n    top: 20px;\n    right: 20px;\n    height: 40px;\n    padding: 0 14px;\n  }\n}\n@media (min-width: 1024px) {\n  .lang-top[_ngcontent-%COMP%] {\n    top: 32px;\n    right: 32px;\n  }\n}\n\n.otp-contact-card[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  width: 100%;\n  padding: 10px 12px;\n  border-radius: 12px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.24));\n  background: var(--style-input-bg, rgba(127, 127, 127, 0.05));\n}\n\n.otp-contact-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  min-width: 0;\n  flex: 1;\n}\n\n.otp-contact-icon[_ngcontent-%COMP%] {\n  width: 18px;\n  height: 18px;\n  flex-shrink: 0;\n  color: var(--body);\n}\n\n.otp-contact-value[_ngcontent-%COMP%] {\n  font-size: 13.5px;\n  font-weight: 600;\n  color: var(--style-ink, var(--title));\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n}\n\n.otp-change-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 5px;\n  padding: 5px 10px;\n  border-radius: 8px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.28));\n  background: var(--style-card, #ffffff);\n  color: var(--style-ink, var(--title));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 12px;\n  font-weight: 600;\n  cursor: pointer;\n  flex-shrink: 0;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n\n.otp-change-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 13px;\n  height: 13px;\n}\n\n.otp-change-btn[_ngcontent-%COMP%]:hover:not(:disabled) {\n  background: rgba(127, 127, 127, 0.1);\n  border-color: var(--style-ink, var(--title));\n}\n\n.otp-change-btn[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n\n.otp.has-error[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  border-color: #dc2626;\n  background: rgba(239, 68, 68, 0.04);\n}\n\n.otp-feedback-banner[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  width: 100%;\n  padding: 10px 12px;\n  border-radius: 10px;\n  font-size: 12.5px;\n  font-weight: 500;\n  line-height: 1.4;\n}\n\n.otp-feedback-banner[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 17px;\n  height: 17px;\n  flex-shrink: 0;\n}\n\n.otp-feedback-banner.is-error[_ngcontent-%COMP%] {\n  background: rgba(239, 68, 68, 0.08);\n  border: 1px solid rgba(239, 68, 68, 0.25);\n  color: #b91c1c;\n}\n\n.otp-feedback-banner.is-success[_ngcontent-%COMP%] {\n  background: rgba(16, 185, 129, 0.1);\n  border: 1px solid rgba(16, 185, 129, 0.28);\n  color: #047857;\n}\n\n.otp-resend-row[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  min-height: 32px;\n  width: 100%;\n}\n\n.otp-clock-icon[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n  color: var(--body);\n  opacity: 0.8;\n}\n\n.otp-timer-text[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: var(--body);\n  font-variant-numeric: tabular-nums;\n}\n\n.otp-resend-btn[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  padding: 7px 14px;\n  border-radius: 999px;\n  border: 1px solid var(--style-line, rgba(127, 127, 127, 0.3));\n  background: var(--style-input-bg, rgba(127, 127, 127, 0.06));\n  color: var(--style-ink, var(--title));\n  font-family: var(--style-body-font, \"Inter\", sans-serif);\n  font-size: 13px;\n  font-weight: 600;\n  cursor: pointer;\n  transition: background-color 0.15s ease, border-color 0.15s ease;\n}\n\n.otp-resend-btn[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 15px;\n  height: 15px;\n}\n\n.otp-resend-btn[_ngcontent-%COMP%]:hover {\n  background: rgba(127, 127, 127, 0.12);\n  border-color: var(--style-ink, var(--title));\n}\n\n.otp-mini-spinner[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  border-radius: 999px;\n  border: 2px solid rgba(127, 127, 127, 0.25);\n  border-top-color: var(--style-ink, var(--title));\n  animation: verify-spin 0.7s linear infinite;\n}"]
  });
}


/***/ }),

/***/ 89158:
/*!******************************************************!*\
  !*** ./src/app/modules/auth/verify/verify.routes.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _verify_shell_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./verify-shell.component */ 2446);

/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ([{
  path: ":projectId",
  component: _verify_shell_component__WEBPACK_IMPORTED_MODULE_0__.VerifyShellComponent
}]);

/***/ })

}]);