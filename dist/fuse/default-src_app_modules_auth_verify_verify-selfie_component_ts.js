"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["default-src_app_modules_auth_verify_verify-selfie_component_ts"],{

/***/ 33730:
/*!****************************************************!*\
  !*** ./src/app/modules/auth/verify/verify-scan.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BACK_MIN_CONTRAST: () => (/* binding */ BACK_MIN_CONTRAST),
/* harmony export */   EDGE_CANDIDATE_RATIO: () => (/* binding */ EDGE_CANDIDATE_RATIO),
/* harmony export */   EDGE_MIN: () => (/* binding */ EDGE_MIN),
/* harmony export */   EDGE_SEARCH: () => (/* binding */ EDGE_SEARCH),
/* harmony export */   EDGE_STRENGTH: () => (/* binding */ EDGE_STRENGTH),
/* harmony export */   FACE_MAX_RATIO: () => (/* binding */ FACE_MAX_RATIO),
/* harmony export */   FACE_MIN_RATIO: () => (/* binding */ FACE_MIN_RATIO),
/* harmony export */   GUIDE_WIDTH_RATIO: () => (/* binding */ GUIDE_WIDTH_RATIO),
/* harmony export */   HINT_KEYS: () => (/* binding */ HINT_KEYS),
/* harmony export */   ID_ASPECT: () => (/* binding */ ID_ASPECT),
/* harmony export */   MIN_CONTRAST: () => (/* binding */ MIN_CONTRAST),
/* harmony export */   MIN_SHARPNESS: () => (/* binding */ MIN_SHARPNESS),
/* harmony export */   MISSES_BEFORE_HELP: () => (/* binding */ MISSES_BEFORE_HELP),
/* harmony export */   OVAL_HEIGHT_RATIO: () => (/* binding */ OVAL_HEIGHT_RATIO),
/* harmony export */   OVAL_WIDTH_RATIO: () => (/* binding */ OVAL_WIDTH_RATIO),
/* harmony export */   PASSPORT_ASPECT: () => (/* binding */ PASSPORT_ASPECT),
/* harmony export */   SHAPE_ASPECT_TOLERANCE: () => (/* binding */ SHAPE_ASPECT_TOLERANCE),
/* harmony export */   SHAPE_MAX_COVERAGE: () => (/* binding */ SHAPE_MAX_COVERAGE),
/* harmony export */   SHAPE_MIN_COVERAGE: () => (/* binding */ SHAPE_MIN_COVERAGE),
/* harmony export */   WELL_ASPECT: () => (/* binding */ WELL_ASPECT),
/* harmony export */   aspectFor: () => (/* binding */ aspectFor),
/* harmony export */   biggest: () => (/* binding */ biggest),
/* harmony export */   boxInside: () => (/* binding */ boxInside),
/* harmony export */   centerOf: () => (/* binding */ centerOf),
/* harmony export */   contains: () => (/* binding */ contains),
/* harmony export */   findDocumentEdges: () => (/* binding */ findDocumentEdges),
/* harmony export */   guideRect: () => (/* binding */ guideRect),
/* harmony export */   judgeBack: () => (/* binding */ judgeBack),
/* harmony export */   judgeFront: () => (/* binding */ judgeFront),
/* harmony export */   judgeSelfie: () => (/* binding */ judgeSelfie),
/* harmony export */   judgeShape: () => (/* binding */ judgeShape),
/* harmony export */   laplacianVariance: () => (/* binding */ laplacianVariance),
/* harmony export */   luminanceVariance: () => (/* binding */ luminanceVariance),
/* harmony export */   ovalRect: () => (/* binding */ ovalRect),
/* harmony export */   visibleRect: () => (/* binding */ visibleRect)
/* harmony export */ });
/**
 * Auto-capture decisions for the ID camera. Everything here is pure (numbers in, verdict out) so it can be tested
 * without a camera. The camera component feeds it video pixels and shows the verdict to the person.
 */
/** Same ratio as a bank card / ID-1 document. */
const ID_ASPECT = 1.586;
/** The data page of a passport (ID-3, 125 x 88 mm). */
const PASSPORT_ASPECT = 125 / 88;
/** Width over height of the document the person picked, so the frame and the shape check match what they hold. */
const aspectFor = category => String(category || "").toLowerCase() === "passport" ? PASSPORT_ASPECT : ID_ASPECT;
/** The camera well is 3:4 and the video is cropped to fill it (object-fit: cover). */
const WELL_ASPECT = 3 / 4;
/** The on-screen guide is 84% of the well width. */
const GUIDE_WIDTH_RATIO = 0.84;
/** The ID photo is small next to the card; a face bigger than this share of the guide is a person, not an ID. */
const FACE_MAX_RATIO = 0.62;
const FACE_MIN_RATIO = 0.16;
const MIN_CONTRAST = 200;
const MIN_SHARPNESS = 15;
const BACK_MIN_CONTRAST = 350;
const HINT_KEYS = {
  starting: "verify.scanSearching",
  searching: "verify.scanSearching",
  noFace: "verify.scanFillFrame",
  notFace: "verify.scanNotFace",
  closer: "verify.scanCloser",
  farther: "verify.scanFarther",
  center: "verify.scanCenter",
  light: "verify.scanLight",
  blurry: "verify.scanBlurry",
  flat: "verify.scanFlat",
  edges: "verify.scanEdges",
  back: "verify.scanBackShow",
  steady: "verify.scanSteady",
  manual: "verify.moveId"
};
const verdict = (state, ready = false, hintKey) => ({
  hintKey: hintKey || HINT_KEYS[state],
  ready,
  state
});
/** The part of the video the person actually sees inside the 3:4 well. */
const visibleRect = (videoWidth, videoHeight) => {
  if (videoWidth / videoHeight > WELL_ASPECT) {
    const width = videoHeight * WELL_ASPECT;
    return {
      x: (videoWidth - width) / 2,
      y: 0,
      width,
      height: videoHeight
    };
  }
  const height = videoWidth / WELL_ASPECT;
  return {
    x: 0,
    y: (videoHeight - height) / 2,
    width: videoWidth,
    height
  };
};
/** Where the dashed ID frame sits, in video pixels. */
const guideRect = (videoWidth, videoHeight, aspect = ID_ASPECT) => {
  const visible = visibleRect(videoWidth, videoHeight);
  const width = visible.width * GUIDE_WIDTH_RATIO;
  const height = width / aspect;
  return {
    x: visible.x + (visible.width - width) / 2,
    y: visible.y + (visible.height - height) / 2,
    width,
    height
  };
};
const centerOf = box => ({
  x: box.x + box.width / 2,
  y: box.y + box.height / 2
});
const contains = (outer, point, margin = 0) => point.x >= outer.x - outer.width * margin && point.x <= outer.x + outer.width * (1 + margin) && point.y >= outer.y - outer.height * margin && point.y <= outer.y + outer.height * (1 + margin);
/** True when all four sides of `inner` sit inside `outer` (negative `margin` requires an inset from the border). */
const boxInside = (outer, inner, margin = 0) => inner.x >= outer.x - outer.width * margin && inner.y >= outer.y - outer.height * margin && inner.x + inner.width <= outer.x + outer.width * (1 + margin) && inner.y + inner.height <= outer.y + outer.height * (1 + margin);
const biggest = boxes => boxes.reduce((best, box) => !best || box.width * box.height > best.width * best.height ? box : best, undefined);
/** After this many empty frames (about 4 seconds) we stop saying "looking" and explain what is missing. */
const MISSES_BEFORE_HELP = 11;
const judgeFront = ({
  aspect = ID_ASPECT,
  cardRect,
  faces,
  guide,
  missesInARow,
  region,
  shape
}) => {
  const outline = shape ? judgeShape(shape, aspect) : null;
  // A card outline that is clearly wrong beats everything else: it tells the person exactly how to move.
  if (outline?.found && !outline.ok && outline.state) return verdict(outline.state);
  // Without the face model we can only say "something with detail is in the frame".
  if (faces === null) {
    if (region.contrast < MIN_CONTRAST) return verdict("light");
    if (region.sharpness < MIN_SHARPNESS) return verdict("blurry");
    return outline && !outline.found ? {
      ...verdict("edges"),
      weak: true
    } : verdict("steady", true);
  }
  if (faces === undefined || !faces.length) return verdict(missesInARow >= MISSES_BEFORE_HELP ? "noFace" : "searching");
  const insideGuide = faces.filter(face => contains(guide, centerOf(face), 0.05));
  const largestInGuide = biggest(insideGuide);
  if (!largestInGuide) return verdict("center");
  if (largestInGuide.height / guide.height > FACE_MAX_RATIO) return verdict("notFace");
  // All four sides of the ID portrait must sit inside the card boundary (not clipped at the edge or peeking behind the card).
  const cardBounds = cardRect || guide;
  const fullyVisible = insideGuide.filter(face => boxInside(cardBounds, face, -0.01));
  const face = biggest(fullyVisible);
  if (!face) return verdict("center");
  const ratio = face.height / guide.height;
  if (ratio > FACE_MAX_RATIO) return verdict("notFace");
  if (ratio < FACE_MIN_RATIO) return verdict("closer");
  if (region.contrast < MIN_CONTRAST) return verdict("light");
  if (region.sharpness < MIN_SHARPNESS) return verdict("blurry");
  // Face and image quality are fine but the card outline was not found (busy background, glare on an edge).
  if (outline && !outline.found) return {
    ...verdict("edges"),
    weak: true
  };
  return verdict("steady", true);
};
const judgeBack = (region, shape, aspect = ID_ASPECT) => {
  const outline = shape ? judgeShape(shape, aspect) : null;
  // The back of the document does not have a face photo, but it MUST have the document's
  // physical card outline detected inside the guide. Never auto-capture on an empty frame or face.
  if (!outline || !outline.found) return verdict("back");
  if (!outline.ok && outline.state) return verdict(outline.state);
  if (region.contrast < BACK_MIN_CONTRAST) return verdict("back");
  if (region.sharpness < MIN_SHARPNESS) return verdict("blurry");
  return verdict("steady", true);
};
/** Variance of the Laplacian over a luminance grid: low means blurry. */
const laplacianVariance = (luminance, width, height) => {
  let sum = 0;
  let sumSq = 0;
  let count = 0;
  for (let y = 1; y < height - 1; y += 1) {
    for (let x = 1; x < width - 1; x += 1) {
      const i = y * width + x;
      const value = 4 * luminance[i] - luminance[i - 1] - luminance[i + 1] - luminance[i - width] - luminance[i + width];
      sum += value;
      sumSq += value * value;
      count += 1;
    }
  }
  if (!count) return 0;
  const mean = sum / count;
  return sumSq / count - mean * mean;
};
const luminanceVariance = luminance => {
  let sum = 0;
  let sumSq = 0;
  for (let i = 0; i < luminance.length; i += 1) {
    sum += luminance[i];
    sumSq += luminance[i] * luminance[i];
  }
  if (!luminance.length) return 0;
  const mean = sum / luminance.length;
  return sumSq / luminance.length - mean * mean;
};
const EMPTY_SHAPE = {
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
/** How far from the guide edge we look for the card edge, as a share of the guide size. */
const EDGE_SEARCH = 0.3;
/** An edge counts when its line is this many times stronger than the typical line in the frame. */
const EDGE_STRENGTH = 2.4;
/** ...and at least this strong in absolute terms, so a flat wall is not mistaken for a card. */
const EDGE_MIN = 5;
/** A line counts as a possible edge from this share of the strongest line on its side; faint real borders stay in. */
const EDGE_CANDIDATE_RATIO = 0.2;
/** Wide enough for edge noise and a slight tilt, narrow enough to tell a passport page from an ID card. */
const SHAPE_ASPECT_TOLERANCE = 0.14;
const SHAPE_MIN_COVERAGE = 0.62;
const SHAPE_MAX_COVERAGE = 1.18;
const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
const median = values => {
  const sorted = Array.from(values).sort((a, b) => a - b);
  return sorted.length ? sorted[Math.floor(sorted.length / 2)] : 0;
};
/**
 * Finds the four straight edges of a card near the guide.
 *
 * It only looks at how strongly each column (vertical edges) and each row (horizontal edges) changes brightness along
 * the middle of the guide. A card border is one long line, so it stands out from print, faces and patterns that only
 * produce short edges. It works on a small grayscale grid (about 256 x 160), so one pass costs well under a
 * millisecond, and it needs no extra library or model.
 */
const findDocumentEdges = (luminance, width, height, guide, expectedAspect = ID_ASPECT) => {
  if (width < 16 || height < 16) return EMPTY_SHAPE;
  const columns = new Float32Array(width);
  const rows = new Float32Array(height);
  const yFrom = clamp(Math.round(guide.y + guide.height * 0.2), 2, height - 3);
  const yTo = clamp(Math.round(guide.y + guide.height * 0.8), yFrom + 1, height - 3);
  const xFrom = clamp(Math.round(guide.x + guide.width * 0.2), 2, width - 3);
  const xTo = clamp(Math.round(guide.x + guide.width * 0.8), xFrom + 1, width - 3);
  for (let y = yFrom; y <= yTo; y += 1) {
    for (let x = 2; x < width - 2; x += 1) columns[x] += Math.abs(luminance[y * width + x + 2] - luminance[y * width + x - 2]);
  }
  for (let x = xFrom; x <= xTo; x += 1) {
    for (let y = 2; y < height - 2; y += 1) rows[y] += Math.abs(luminance[(y + 2) * width + x] - luminance[(y - 2) * width + x]);
  }
  const columnScale = 1 / (yTo - yFrom + 1);
  const rowScale = 1 / (xTo - xFrom + 1);
  for (let x = 0; x < width; x += 1) columns[x] *= columnScale;
  for (let y = 0; y < height; y += 1) rows[y] *= rowScale;
  const typicalColumn = median(columns);
  const typicalRow = median(rows);
  /**
   * Up to three strong, separate edge lines near `center`. A card often has printed bands near its border, so the
   * strongest line is not always the card edge; the caller picks the set that makes the right card shape.
   */
  const candidates = (profile, typical, center, radius) => {
    const from = clamp(Math.round(center - radius), 3, profile.length - 4);
    const to = clamp(Math.round(center + radius), from, profile.length - 4);
    const smooth = i => (profile[i - 1] + profile[i] + profile[i + 1]) / 3;
    const found = [];
    let strongest = 0;
    for (let i = from; i <= to; i += 1) strongest = Math.max(strongest, smooth(i));
    const floor = Math.max(typical * EDGE_STRENGTH, EDGE_MIN);
    if (strongest < floor) return found;
    for (let i = from; i <= to; i += 1) {
      const value = smooth(i);
      if (value < floor || value < strongest * EDGE_CANDIDATE_RATIO || value < smooth(i - 1) || value < smooth(i + 1)) continue;
      // Sub-pixel position: fit a parabola through the peak and its neighbours.
      const before = smooth(i - 1);
      const after = smooth(i + 1);
      const curve = before - 2 * value + after;
      const position = curve < 0 ? i + clamp(0.5 * (before - after) / curve, -0.5, 0.5) : i;
      found.push({
        position,
        strength: value / strongest
      });
    }
    return found.sort((a, b) => b.strength - a.strength).slice(0, 4);
  };
  const radiusX = guide.width * EDGE_SEARCH;
  const radiusY = guide.height * EDGE_SEARCH;
  const lefts = candidates(columns, typicalColumn, guide.x, radiusX);
  const rights = candidates(columns, typicalColumn, guide.x + guide.width, radiusX);
  const tops = candidates(rows, typicalRow, guide.y, radiusY);
  const bottoms = candidates(rows, typicalRow, guide.y + guide.height, radiusY);
  // At least three of the four edges must be real; the fourth may be inferred below.
  if ([lefts, rights, tops, bottoms].filter(list => list.length > 0).length < 3) return EMPTY_SHAPE;
  /** An edge we could not see (print or glare hid it) is inferred from the other three and the expected shape. */
  const INFERRED_STRENGTH = 0.25;
  const INFERRED_PENALTY = 0.02;
  const INFERRED_SIGNAL = 1.8;
  const withinWindow = (value, center, radius) => value >= center - radius && value <= center + radius;
  /** A guessed edge must at least show a faint step in the image there; empty table or wall does not count. */
  const hasSignal = (profile, typical, position) => {
    const center = Math.round(position);
    if (center < 3 || center > profile.length - 4) return false;
    let peak = 0;
    for (let i = center - 2; i <= center + 2; i += 1) peak = Math.max(peak, (profile[i - 1] + profile[i] + profile[i + 1]) / 3);
    return peak >= Math.max(typical * INFERRED_SIGNAL, EDGE_MIN * 0.6);
  };
  let best = null;
  // Lines printed inside the card (text rows, the photo frame) are strong edges too. The card border is the outermost
  // strong line on each side, so every step inward from it costs, as a share of the guide size.
  const outerLeft = lefts.length ? Math.min(...lefts.map(edge => edge.position)) : 0;
  const outerRight = rights.length ? Math.max(...rights.map(edge => edge.position)) : 0;
  const outerTop = tops.length ? Math.min(...tops.map(edge => edge.position)) : 0;
  const outerBottom = bottoms.length ? Math.max(...bottoms.map(edge => edge.position)) : 0;
  const consider = (left, right, top, bottom, strength, inferred) => {
    const cardWidth = right - left;
    const cardHeight = bottom - top;
    if (cardWidth < guide.width * 0.3 || cardHeight < guide.height * 0.3) return;
    const aspectError = Math.abs(cardWidth / cardHeight / expectedAspect - 1);
    const inward = (lefts.length ? Math.max(0, left - outerLeft) / guide.width : 0) + (rights.length ? Math.max(0, outerRight - right) / guide.width : 0) + (tops.length ? Math.max(0, top - outerTop) / guide.height : 0) + (bottoms.length ? Math.max(0, outerBottom - bottom) / guide.height : 0);
    // The right shape matters most; stronger lines break ties; a guessed edge costs a little so real ones win.
    const score = aspectError - 0.03 * strength + (inferred ? INFERRED_PENALTY : 0) + inward;
    if (!best || score < best.score) best = {
      left,
      right,
      top,
      bottom,
      score
    };
  };
  const lefts_ = [...lefts, null];
  const rights_ = [...rights, null];
  const tops_ = [...tops, null];
  const bottoms_ = [...bottoms, null];
  for (const left of lefts_) {
    for (const right of rights_) {
      for (const top of tops_) {
        for (const bottom of bottoms_) {
          const missing = [left, right, top, bottom].filter(edge => edge === null).length;
          if (missing > 1) continue;
          let l = left?.position ?? 0;
          let r = right?.position ?? 0;
          let t = top?.position ?? 0;
          let bt = bottom?.position ?? 0;
          if (!left) l = r - (bt - t) * expectedAspect;else if (!right) r = l + (bt - t) * expectedAspect;else if (!top) t = bt - (r - l) / expectedAspect;else if (!bottom) bt = t + (r - l) / expectedAspect;
          // A guessed edge may only move outward, past the real lines we found on that side. Hidden borders sit
          // outside a printed band; a guess inside the card would cut through a card whose edges are all visible.
          if (!left && (!withinWindow(l, guide.x, radiusX) || lefts.length && l > Math.min(...lefts.map(edge => edge.position)) + 1)) continue;
          if (!right && (!withinWindow(r, guide.x + guide.width, radiusX) || rights.length && r < Math.max(...rights.map(edge => edge.position)) - 1)) continue;
          if (!top && (!withinWindow(t, guide.y, radiusY) || tops.length && t > Math.min(...tops.map(edge => edge.position)) + 1)) continue;
          if (!bottom && (!withinWindow(bt, guide.y + guide.height, radiusY) || bottoms.length && bt < Math.max(...bottoms.map(edge => edge.position)) - 1)) continue;
          if (!left && !hasSignal(columns, typicalColumn, l)) continue;
          if (!right && !hasSignal(columns, typicalColumn, r)) continue;
          if (!top && !hasSignal(rows, typicalRow, t)) continue;
          if (!bottom && !hasSignal(rows, typicalRow, bt)) continue;
          const strength = ((left?.strength ?? INFERRED_STRENGTH) + (right?.strength ?? INFERRED_STRENGTH) + (top?.strength ?? INFERRED_STRENGTH) + (bottom?.strength ?? INFERRED_STRENGTH)) / 4;
          consider(l, r, t, bt, strength, missing === 1);
        }
      }
    }
  }
  const chosen = best;
  if (!chosen) return EMPTY_SHAPE;
  const rect = {
    x: chosen.left,
    y: chosen.top,
    width: chosen.right - chosen.left,
    height: chosen.bottom - chosen.top
  };
  return {
    found: true,
    rect,
    aspect: rect.width / rect.height,
    coverage: rect.width / guide.width,
    offsetX: (rect.x + rect.width / 2 - (guide.x + guide.width / 2)) / guide.width,
    offsetY: (rect.y + rect.height / 2 - (guide.y + guide.height / 2)) / guide.height
  };
};
/** Turns the found outline into one instruction: closer, farther, center or flat (tilted). */
const judgeShape = (shape, expectedAspect) => {
  if (!shape.found) return {
    found: false,
    ok: false,
    state: null
  };
  if (shape.coverage < SHAPE_MIN_COVERAGE) return {
    found: true,
    ok: false,
    state: "closer"
  };
  if (shape.coverage > SHAPE_MAX_COVERAGE) return {
    found: true,
    ok: false,
    state: "farther"
  };
  if (Math.abs(shape.offsetX) > 0.15 || Math.abs(shape.offsetY) > 0.2) return {
    found: true,
    ok: false,
    state: "center"
  };
  if (Math.abs(shape.aspect / expectedAspect - 1) > SHAPE_ASPECT_TOLERANCE) return {
    found: true,
    ok: false,
    state: "flat"
  };
  return {
    found: true,
    ok: true,
    state: null
  };
};
const OVAL_WIDTH_RATIO = 0.62;
const OVAL_HEIGHT_RATIO = 0.72;
/** Where the selfie oval sits inside the visible 3:4 well, in video pixels. */
const ovalRect = (videoWidth, videoHeight) => {
  const visible = visibleRect(videoWidth, videoHeight);
  const width = visible.width * OVAL_WIDTH_RATIO;
  const height = visible.height * OVAL_HEIGHT_RATIO;
  return {
    x: visible.x + (visible.width - width) / 2,
    y: visible.y + (visible.height - height) / 2,
    width,
    height
  };
};
/** Evaluates whether the person's face is centered, sized and facing straight inside the selfie oval. */
const judgeSelfie = ({
  angle,
  contrast,
  faces,
  oval
}) => {
  if (!faces || !faces.length) return verdict("searching", false, "verify.selfieCenter");
  const face = biggest(faces);
  if (!face) return verdict("searching", false, "verify.selfieCenter");
  const heightRatio = face.height / oval.height;
  const widthRatio = face.width / oval.width;
  if (heightRatio < 0.35 && widthRatio < 0.42) return verdict("closer", false, "verify.selfieCloser");
  if (heightRatio > 0.92 || widthRatio > 0.98) return verdict("farther", false, "verify.selfieFarther");
  const faceCenter = centerOf(face);
  const ovalCenter = centerOf(oval);
  const offsetX = Math.abs(faceCenter.x - ovalCenter.x) / oval.width;
  const offsetY = Math.abs(faceCenter.y - ovalCenter.y) / oval.height;
  if (offsetX > 0.18 || offsetY > 0.2 || !boxInside(oval, face, 0.06)) return verdict("center", false, "verify.selfieCenter");
  if (angle) {
    const roll = Math.abs(angle.roll || 0);
    const pitch = Math.abs(angle.pitch || 0);
    const yaw = Math.abs(angle.yaw || 0);
    if (roll > 25 || pitch > 28 || yaw > 45) return verdict("flat", false, "verify.selfieStraight");
  }
  if (contrast !== undefined && contrast < 100) return verdict("light", false, "verify.scanLight");
  return verdict("steady", true, "verify.selfieSteady");
};

/***/ }),

/***/ 84122:
/*!****************************************************************!*\
  !*** ./src/app/modules/auth/verify/verify-selfie.component.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   VerifySelfieComponent: () => (/* binding */ VerifySelfieComponent)
/* harmony export */ });
/* harmony import */ var _Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../../Users/user1/verifik/biometrics-javascript-sdk/node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 49000);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 75203);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 34587);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ngneat/transloco */ 76106);
/* harmony import */ var _vladmandic_face_api__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @vladmandic/face-api */ 80362);
/* harmony import */ var _verify_scan__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./verify-scan */ 33730);
/* harmony import */ var app_modules_demo_demo_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! app/modules/demo/demo.service */ 66344);










const _c0 = ["video"];
const _c1 = ["still"];
function VerifySelfieComponent_ng_container_0_img_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "img", 17);
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("src", ctx_r3.capturedPreview, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"]);
  }
}
function VerifySelfieComponent_ng_container_0_div_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "svg", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "path", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
}
function VerifySelfieComponent_ng_container_0_div_17_div_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2).$implicit;
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("active", ctx_r8.phase === "compare")("done", ctx_r8.phase === "finishing");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](t_r1("verify.selfieStepCompare"));
  }
}
function VerifySelfieComponent_ng_container_0_div_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 21)(1, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](2, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](5, VerifySelfieComponent_ng_container_0_div_17_div_5_Template, 4, 5, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](7, "span", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("active", ctx_r6.phase === "liveness" || ctx_r6.phase === "idle")("done", ctx_r6.phase === "compare" || ctx_r6.phase === "finishing");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](t_r1("verify.selfieStepLiveness"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx_r6.isHumanAuthn);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("active", ctx_r6.phase === "finishing" || ctx_r6.isHumanAuthn && ctx_r6.phase === "compare");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](t_r1(ctx_r6.isHumanAuthn ? "verify.humanIdSelfieStepFinish" : "verify.selfieStepFinish"));
  }
}
function VerifySelfieComponent_ng_container_0_button_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "button", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function VerifySelfieComponent_ng_container_0_button_18_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r12);
      const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r11.skipped.emit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const t_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", t_r1("verify.skip"), " ");
  }
}
function VerifySelfieComponent_ng_container_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 1)(2, "div", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "video", 3, 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](5, VerifySelfieComponent_ng_container_0_img_5_Template, 1, 1, "img", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](6, "canvas", 6, 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "div", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "svg", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](10, "ellipse", 10)(11, "path", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](12, VerifySelfieComponent_ng_container_0_div_12_Template, 3, 0, "div", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](14, "span", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](17, VerifySelfieComponent_ng_container_0_div_17_Template, 10, 9, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](18, VerifySelfieComponent_ng_container_0_button_18_Template, 2, 1, "button", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const t_r1 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("captured", !!ctx_r0.capturedPreview);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("hidden", !!ctx_r0.capturedPreview);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.capturedPreview);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("ok", ctx_r0.framed || !!ctx_r0.capturedPreview)("warn", !ctx_r0.framed && !ctx_r0.capturedPreview && ctx_r0.state !== "starting" && ctx_r0.state !== "searching");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("opacity", ctx_r0.progress > 0 ? 1 : 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("stroke-dashoffset", 100 - ctx_r0.progress * 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.capturedPreview);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("ok", ctx_r0.framed || !!ctx_r0.capturedPreview)("warn", !ctx_r0.framed && !ctx_r0.capturedPreview && ctx_r0.state !== "starting" && ctx_r0.state !== "searching");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](t_r1(ctx_r0.capturedPreview ? ctx_r0.phaseKey : ctx_r0.hintKey));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.capturedPreview);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r0.canSkip && !ctx_r0.capturedPreview);
  }
}
const STEADY_FRAMES_REQUIRED = 3;
class VerifySelfieComponent {
  constructor(_cdr, _demo) {
    this._cdr = _cdr;
    this._demo = _demo;
    this.canSkip = false;
    this.isHumanAuthn = false;
    this.phase = "idle";
    this.captured = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
    this.permissionDenied = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
    this.skipped = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
    this.cameraReady = false;
    this.capturedPreview = null;
    this.framed = false;
    this.hintKey = "verify.selfieCenter";
    this.progress = 0;
    this.state = "starting";
    this._alive = true;
    this._avgMs = 110;
    this._capturing = false;
    this._crop = null;
    this._detecting = false;
    this._hits = 0;
    this._stream = null;
    this._timer = null;
  }
  ngOnInit() {
    void this._start();
  }
  ngOnDestroy() {
    this._alive = false;
    this._stop();
  }
  get phaseKey() {
    if (this.phase === "compare") return this.isHumanAuthn ? "verify.humanIdSelfieStepFinish" : "verify.selfieStepCompare";
    if (this.phase === "finishing") return this.isHumanAuthn ? "verify.humanIdSelfieStepFinish" : "verify.selfieStepFinish";
    return "verify.selfieStepLiveness";
  }
  _start() {
    var _this = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        yield _this._demo.loadModels();
      } catch {
        // Continue so camera still opens.
      }
      try {
        _this._stream = yield navigator.mediaDevices.getUserMedia({
          audio: false,
          video: {
            facingMode: "user",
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
      video.onloadedmetadata = () => {
        _this.cameraReady = true;
        _this._cdr.markForCheck();
      };
      yield video.play().catch(() => undefined);
      _this.cameraReady = true;
      _this._cdr.markForCheck();
      _this._loop();
    })();
  }
  _loop() {
    var _this2 = this;
    if (!this._alive || this._capturing) return;
    const delay = Math.min(650, Math.max(240, this._avgMs * 1.8));
    this._timer = setTimeout( /*#__PURE__*/(0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const started = performance.now();
      if (!document.hidden) yield _this2._watch();
      _this2._avgMs = _this2._avgMs * 0.7 + (performance.now() - started) * 0.3;
      _this2._loop();
    }), delay);
  }
  _watch() {
    var _this3 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (!_this3._alive || _this3._capturing || _this3._detecting) return;
      _this3._detecting = true;
      try {
        const result = yield _this3._judge();
        if (!_this3._alive || _this3._capturing) return;
        _this3.state = result.state;
        _this3.hintKey = result.hintKey;
        _this3.framed = result.ready;
        _this3._hits = result.ready ? _this3._hits + 1 : 0;
        _this3.progress = Math.min(1, _this3._hits / STEADY_FRAMES_REQUIRED);
        _this3._cdr.markForCheck();
        if (_this3._hits >= STEADY_FRAMES_REQUIRED) _this3._finishCapture();
      } finally {
        _this3._detecting = false;
      }
    })();
  }
  _judge() {
    var _this4 = this;
    return (0,_Users_user1_verifik_biometrics_javascript_sdk_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const canvas = _this4._drawStill();
      if (!canvas) return {
        state: "starting",
        hintKey: "verify.selfieCenter",
        ready: false
      };
      const visible = (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.visibleRect)(canvas.width, canvas.height);
      const oval = (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.ovalRect)(canvas.width, canvas.height);
      const scale = 416 / visible.width;
      const crop = _this4._crop || (_this4._crop = document.createElement("canvas"));
      crop.width = 416;
      crop.height = Math.max(1, Math.round(visible.height * scale));
      const ctx = crop.getContext("2d", {
        willReadFrequently: true
      });
      if (!ctx) return {
        state: "starting",
        hintKey: "verify.selfieCenter",
        ready: false
      };
      ctx.drawImage(canvas, visible.x, visible.y, visible.width, visible.height, 0, 0, crop.width, crop.height);
      const {
        data
      } = ctx.getImageData(0, 0, crop.width, crop.height);
      const lum = new Float32Array(crop.width * crop.height);
      for (let i = 0; i < lum.length; i += 1) {
        const p = i * 4;
        lum[i] = data[p] * 0.3 + data[p + 1] * 0.59 + data[p + 2] * 0.11;
      }
      const contrast = (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.luminanceVariance)(lum);
      try {
        const detections = yield _vladmandic_face_api__WEBPACK_IMPORTED_MODULE_4__.detectAllFaces(crop, _this4._demo.faceEngine).withFaceLandmarks(!_this4._demo.useSsdMobilenetv1);
        if (!detections.length) return (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.judgeSelfie)({
          contrast,
          faces: [],
          oval
        });
        const best = _this4._demo.findBiggestFace(detections);
        const rawBox = best?.detection?.box || best?.alignedRect?.box || best?.box;
        if (!rawBox) return (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.judgeSelfie)({
          contrast,
          faces: [],
          oval
        });
        const faceInVideo = {
          x: visible.x + rawBox.x / scale,
          y: visible.y + rawBox.y / scale,
          width: rawBox.width / scale,
          height: rawBox.height / scale
        };
        return (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.judgeSelfie)({
          angle: best?.angle || null,
          contrast,
          faces: [faceInVideo],
          oval
        });
      } catch {
        return (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.judgeSelfie)({
          contrast,
          faces: [],
          oval
        });
      }
    })();
  }
  _finishCapture() {
    const canvas = this._drawStill();
    if (!canvas) return;
    this._capturing = true;
    this._alive = false;
    this._stop();
    const visible = (0,_verify_scan__WEBPACK_IMPORTED_MODULE_1__.visibleRect)(canvas.width, canvas.height);
    const size = Math.min(canvas.width, canvas.height);
    const sx = Math.round((canvas.width - size) / 2);
    const sy = Math.round((canvas.height - size) / 2);
    const outSize = Math.min(720, Math.max(480, size));
    const rawCanvas = document.createElement("canvas");
    rawCanvas.width = outSize;
    rawCanvas.height = outSize;
    rawCanvas.getContext("2d")?.drawImage(canvas, sx, sy, size, size, 0, 0, outSize, outSize);
    const previewH = Math.min(720, Math.max(320, Math.round(visible.height)));
    const previewW = Math.max(240, Math.round(previewH * (visible.width / visible.height)));
    const mirrorCanvas = document.createElement("canvas");
    mirrorCanvas.width = previewW;
    mirrorCanvas.height = previewH;
    const mCtx = mirrorCanvas.getContext("2d");
    if (mCtx) {
      mCtx.translate(previewW, 0);
      mCtx.scale(-1, 1);
      mCtx.drawImage(canvas, visible.x, visible.y, visible.width, visible.height, 0, 0, previewW, previewH);
    }
    const rawDataUrl = rawCanvas.toDataURL("image/jpeg", 0.92);
    const base64 = rawDataUrl.replace(/^data:.*;base64,/, "");
    this.capturedPreview = mirrorCanvas.toDataURL("image/jpeg", 0.9);
    this.framed = true;
    this.progress = 1;
    this.hintKey = "verify.selfieCaptured";
    this._cdr.markForCheck();
    this.captured.emit({
      base64Image: base64,
      face: base64,
      front: true,
      inputMethod: "CAMERA",
      rawImage: rawDataUrl,
      source: "face"
    });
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
  _stop() {
    if (this._timer) clearTimeout(this._timer);
    this._timer = null;
    this._stream?.getTracks().forEach(track => track.stop());
    this._stream = null;
  }
  static #_ = this.ɵfac = function VerifySelfieComponent_Factory(t) {
    return new (t || VerifySelfieComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_3__.ChangeDetectorRef), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](app_modules_demo_demo_service__WEBPACK_IMPORTED_MODULE_2__.DemoService));
  };
  static #_2 = this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
    type: VerifySelfieComponent,
    selectors: [["verify-selfie"]],
    viewQuery: function VerifySelfieComponent_Query(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_c0, 5);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_c1, 5);
      }
      if (rf & 2) {
        let _t;
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.videoRef = _t.first);
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.stillRef = _t.first);
      }
    },
    inputs: {
      canSkip: "canSkip",
      isHumanAuthn: "isHumanAuthn",
      phase: "phase"
    },
    outputs: {
      captured: "captured",
      permissionDenied: "permissionDenied",
      skipped: "skipped"
    },
    standalone: true,
    features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵStandaloneFeature"]],
    decls: 1,
    vars: 0,
    consts: [[4, "transloco"], [1, "selfie-wrap"], [1, "selfie-well"], ["autoplay", "", "playsinline", "", "muted", ""], ["video", ""], ["class", "captured-img", "alt", "", 3, "src", 4, "ngIf"], ["hidden", ""], ["still", ""], ["aria-hidden", "true", 1, "oval-mask"], ["viewBox", "0 0 200 260", "fill", "none", 1, "oval-svg"], ["cx", "100", "cy", "130", "rx", "100", "ry", "130", "stroke-width", "4.5", 1, "oval-track"], ["d", "M 100 0 A 100 130 0 1 1 100 260 A 100 130 0 1 1 100 0", "stroke-width", "5.5", "pathLength", "100", "stroke-dasharray", "100", 1, "oval-progress"], ["class", "oval-badge", 4, "ngIf"], ["role", "status", "aria-live", "polite", 1, "selfie-pill"], ["aria-hidden", "true", 1, "dot"], ["class", "verify-progress", "role", "status", "aria-live", "polite", 4, "ngIf"], ["type", "button", "class", "skip-link", 3, "click", 4, "ngIf"], ["alt", "", 1, "captured-img", 3, "src"], [1, "oval-badge"], ["viewBox", "0 0 24 24", "aria-hidden", "true"], ["d", "m6 12.5 4 4 8-8.5", "fill", "none", "stroke", "currentColor", "stroke-width", "2.6", "stroke-linecap", "round", "stroke-linejoin", "round"], ["role", "status", "aria-live", "polite", 1, "verify-progress"], [1, "step"], ["aria-hidden", "true", 1, "step-icon"], ["class", "step", 3, "active", "done", 4, "ngIf"], ["type", "button", 1, "skip-link", 3, "click"]],
    template: function VerifySelfieComponent_Template(rf, ctx) {
      if (rf & 1) {
        _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, VerifySelfieComponent_ng_container_0_Template, 19, 20, "ng-container", 0);
      }
    },
    dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_6__.TranslocoModule, _ngneat_transloco__WEBPACK_IMPORTED_MODULE_6__.TranslocoDirective],
    styles: ["[_nghost-%COMP%] {\n  display: block;\n  width: 100%;\n}\n\n.selfie-wrap[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 14px;\n  width: 100%;\n}\n\n.selfie-well[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  aspect-ratio: 3/4;\n  background: #0e1116;\n  border-radius: 16px;\n  overflow: hidden;\n}\n\nvideo[_ngcontent-%COMP%], .captured-img[_ngcontent-%COMP%] {\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  display: block;\n}\n\nvideo[_ngcontent-%COMP%] {\n  transform: scaleX(-1);\n}\n\nvideo.hidden[_ngcontent-%COMP%] {\n  display: none;\n}\n\n.oval-mask[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  top: 53%;\n  width: 66%;\n  aspect-ratio: 200/260;\n  transform: translate(-50%, -50%);\n  border-radius: 50%;\n  box-shadow: 0 0 0 999px rgba(10, 14, 20, 0.52);\n  pointer-events: none;\n  transition: box-shadow 0.25s ease;\n}\n\n.oval-mask.ok[_ngcontent-%COMP%] {\n  box-shadow: 0 0 0 999px rgba(10, 14, 20, 0.62), inset 0 0 28px rgba(34, 197, 94, 0.18);\n}\n\n.oval-svg[_ngcontent-%COMP%] {\n  position: absolute;\n  inset: 0;\n  width: 100%;\n  height: 100%;\n  overflow: visible;\n}\n\n.oval-track[_ngcontent-%COMP%] {\n  stroke: rgba(255, 255, 255, 0.82);\n  stroke-dasharray: 6 5;\n  transition: stroke 0.2s ease;\n}\n\n.oval-mask.warn[_ngcontent-%COMP%]   .oval-track[_ngcontent-%COMP%] {\n  stroke: #f59e0b;\n  stroke-dasharray: none;\n}\n\n.oval-mask.ok[_ngcontent-%COMP%]   .oval-track[_ngcontent-%COMP%] {\n  stroke: rgba(34, 197, 94, 0.45);\n  stroke-dasharray: none;\n}\n\n.oval-progress[_ngcontent-%COMP%] {\n  stroke: #22c55e;\n  stroke-linecap: round;\n  transition: stroke-dashoffset 0.22s ease, opacity 0.2s ease;\n  filter: drop-shadow(0 0 8px rgba(34, 197, 94, 0.55));\n}\n\n.oval-badge[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  bottom: -16px;\n  transform: translateX(-50%);\n  width: 36px;\n  height: 36px;\n  border-radius: 50%;\n  background: #22c55e;\n  color: #fff;\n  display: grid;\n  place-items: center;\n  box-shadow: 0 4px 12px rgba(22, 163, 74, 0.45);\n}\n\n.oval-badge[_ngcontent-%COMP%]   svg[_ngcontent-%COMP%] {\n  width: 20px;\n  height: 20px;\n}\n\n.selfie-pill[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 50%;\n  top: 14px;\n  transform: translateX(-50%);\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  max-width: calc(100% - 24px);\n  white-space: nowrap;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  background: rgba(17, 17, 17, 0.88);\n  color: #fff;\n  border-radius: 9999px;\n  padding: 8px 14px;\n  font-size: 13.5px;\n  font-weight: 500;\n  line-height: 1.25;\n  -webkit-backdrop-filter: blur(6px);\n          backdrop-filter: blur(6px);\n  transition: background-color 0.18s ease, transform 0.18s ease;\n}\n\n.selfie-pill[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  width: 8px;\n  height: 8px;\n  border-radius: 50%;\n  background: rgba(255, 255, 255, 0.75);\n  flex: none;\n}\n\n.selfie-pill.warn[_ngcontent-%COMP%] {\n  background: rgba(24, 24, 27, 0.92);\n}\n\n.selfie-pill.warn[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  background: #f59e0b;\n}\n\n.selfie-pill.ok[_ngcontent-%COMP%] {\n  background: #15803d;\n}\n\n.selfie-pill.ok[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%] {\n  background: #bbf7d0;\n}\n\n.verify-progress[_ngcontent-%COMP%] {\n  width: 100%;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  padding: 12px 14px;\n  border-radius: 12px;\n  background: rgba(15, 23, 42, 0.04);\n  border: 1px solid var(--style-line, rgba(15, 23, 42, 0.1));\n}\n\n.step[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  font-size: 13.5px;\n  color: var(--body, #64748b);\n  opacity: 0.55;\n  transition: opacity 0.2s ease, color 0.2s ease;\n}\n\n.step.active[_ngcontent-%COMP%], .step.done[_ngcontent-%COMP%] {\n  opacity: 1;\n  color: var(--style-ink, #0f172a);\n  font-weight: 500;\n}\n\n.step-icon[_ngcontent-%COMP%] {\n  width: 16px;\n  height: 16px;\n  border-radius: 50%;\n  border: 2px solid currentColor;\n  flex: none;\n  position: relative;\n}\n\n.step.active[_ngcontent-%COMP%]   .step-icon[_ngcontent-%COMP%] {\n  border-color: #22c55e;\n  border-top-color: transparent;\n  animation: _ngcontent-%COMP%_selfie-spin 0.75s linear infinite;\n}\n\n.step.done[_ngcontent-%COMP%]   .step-icon[_ngcontent-%COMP%] {\n  background: #22c55e;\n  border-color: #22c55e;\n}\n\n.step.done[_ngcontent-%COMP%]   .step-icon[_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  left: 4px;\n  top: 1px;\n  width: 4px;\n  height: 8px;\n  border: solid #fff;\n  border-width: 0 2px 2px 0;\n  transform: rotate(45deg);\n}\n\n@keyframes _ngcontent-%COMP%_selfie-spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n.skip-link[_ngcontent-%COMP%] {\n  border: 0;\n  background: transparent;\n  color: var(--style-ink, #0f172a);\n  text-decoration: underline;\n  font-size: 14px;\n  padding: 6px 12px;\n  cursor: pointer;\n}"]
  });
}


/***/ })

}]);