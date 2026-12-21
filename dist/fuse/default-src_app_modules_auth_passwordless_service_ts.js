"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["default-src_app_modules_auth_passwordless_service_ts"],{

/***/ 20193:
/*!****************************************************!*\
  !*** ./src/app/core/classes/project-flow.class.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ProjectFlow: () => (/* binding */ ProjectFlow),
/* harmony export */   VERIFY_STYLE_IDS: () => (/* binding */ VERIFY_STYLE_IDS),
/* harmony export */   enrollmentClientFrom: () => (/* binding */ enrollmentClientFrom),
/* harmony export */   flowOrderFrom: () => (/* binding */ flowOrderFrom),
/* harmony export */   flowOrderFromQuery: () => (/* binding */ flowOrderFromQuery),
/* harmony export */   verifyStyleFrom: () => (/* binding */ verifyStyleFrom)
/* harmony export */ });
/* harmony import */ var _modules_auth_verify_verify_flow__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../modules/auth/verify/verify-flow */ 12077);

class ProjectFlow {
  constructor(data) {
    this._id = data._id;
    this.client = data.client;
    this.createdAt = data.createdAt;
    this.project = data.project;
    this.status = data.status;
    this.target = this._determineTarget(data);
    this.type = data.type;
    this.updatedAt = data.updatedAt;
    this.version = data.version || 3;
    this.enrollmentClient = enrollmentClientFrom(data);
    this.verifyStyle = verifyStyleFrom(data);
    this.flowOrder = flowOrderFrom(data);
    this._migrateFromV3(data);
  }
  get documentScanAllowed() {
    return this._isDocumentVerificationMethodAllowed("scan");
  }
  get documentUploadAllowed() {
    return this._isDocumentVerificationMethodAllowed("upload");
  }
  get isBusiness() {
    return this.target === "business";
  }
  get isPersonal() {
    return this.target === "personal";
  }
  get onboardingSettings() {
    const documents = this.documents;
    const liveness = this.liveness;
    const signUpForm = this.signUpForm;
    const steps = this.steps;
    if (this.isBusiness) {
      const repPolicy = this.representativesPolicy || this.rawOnboardingSettings?.legalRepresentatives || {};
      const requireDocumentScan = repPolicy.requireDocumentScan ?? repPolicy.requireDocument ?? true;
      const requireLiveness = repPolicy.requireLiveness ?? true;
      const rawCompareMin = repPolicy.compareMinScore ?? this.representatives?.liveness?.compareMinScore ?? liveness?.compareMinScore;
      const compareMinScore = (0,_modules_auth_verify_verify_flow__WEBPACK_IMPORTED_MODULE_0__.calibrateArcFaceCompareThreshold)(rawCompareMin, _modules_auth_verify_verify_flow__WEBPACK_IMPORTED_MODULE_0__.DEFAULT_ARCFACE_COMPARE_MIN_SCORE);
      const rawLivenessMin = repPolicy.livenessMinScore ?? this.representatives?.liveness?.minScore ?? liveness?.minScore ?? 0.65;
      const livenessMinScore = Number(rawLivenessMin) > 1 ? Number(rawLivenessMin) / 100 : Number(rawLivenessMin) || 0.65;
      return {
        basicInformation: {
          address: false,
          age: false,
          dateOfBirth: false,
          gender: false,
          postalCode: false
        },
        document: {
          colombianBarcodeValidation: false,
          compareMinScore,
          documentLiveness: false,
          maxAttempts: this.representatives?.documents?.attemptLimit || documents?.attemptLimit || 3,
          scanDocumentAllowed: true,
          uploadDocumentAllowed: true,
          useGovernmentID: true,
          useLicense: true,
          usePassport: true,
          verifyCriminalHistory: Boolean(this.representatives?.documents?.criminalHistoryVerification),
          verifyNames: Boolean(this.representatives?.documents?.informationVerification)
        },
        liveness: {
          livenessMinScore,
          maxAttempts: this.representatives?.liveness?.attemptLimit || liveness?.attemptLimit || 3,
          searchMinScore: this.representatives?.liveness?.searchMinScore || liveness?.searchMinScore || 0.85,
          searchMode: this.representatives?.liveness?.searchMode || liveness?.searchMode || "FAST"
        },
        enrollmentClient: this.enrollmentClient,
        verifyStyle: this.verifyStyle,
        flowOrder: "consent_first",
        signUpForm: {
          additionalFields: [],
          allowAdditionalFields: false,
          countryCode: signUpForm?.countryCode,
          email: false,
          emailGateway: "none",
          fullName: false,
          firstName: false,
          lastName: false,
          phone: false,
          phoneGateway: "none",
          showPrivacyNotice: false,
          showTermsAndConditions: false
        },
        steps: {
          basicInformation: "skip",
          document: requireDocumentScan ? "mandatory" : "skip",
          form: "skip",
          liveness: requireLiveness ? "mandatory" : "skip",
          signUpForm: "skip"
        }
      };
    }
    return {
      basicInformation: {
        address: false,
        age: false,
        dateOfBirth: false,
        gender: false,
        postalCode: false
      },
      document: {
        colombianBarcodeValidation: documents?.colombianBarcodeValidation || false,
        documentLiveness: Boolean(documents?.documentLiveness),
        // Mirror backend resolveCompareMinScoreFromProjectFlow:
        // v3 reads liveness.compareMinScore first, then onboardingSettings.document.compareMinScore,
        // calibrating legacy OpenCV thresholds (>0.75..0.95) to native ArcFace (0.65..0.75, default 0.70).
        compareMinScore: (0,_modules_auth_verify_verify_flow__WEBPACK_IMPORTED_MODULE_0__.calibrateArcFaceCompareThreshold)(liveness?.compareMinScore ?? documents?.compareMinScore, _modules_auth_verify_verify_flow__WEBPACK_IMPORTED_MODULE_0__.DEFAULT_ARCFACE_COMPARE_MIN_SCORE),
        maxAttempts: documents?.attemptLimit || 3,
        scanDocumentAllowed: this.documentScanAllowed,
        uploadDocumentAllowed: this.documentUploadAllowed,
        useGovernmentID: this._hasDocumentType("government_id"),
        useLicense: this._hasDocumentType("license"),
        usePassport: this._hasDocumentType("passport"),
        verifyCriminalHistory: documents?.criminalHistoryVerification || false,
        verifyNames: documents?.informationVerification || false
      },
      liveness: {
        livenessMinScore: liveness?.minScore || 0.65,
        maxAttempts: liveness?.attemptLimit || 3,
        searchMinScore: liveness?.searchMinScore || 0.81,
        searchMode: liveness?.searchMode || "FAST"
      },
      enrollmentClient: this.enrollmentClient,
      verifyStyle: this.verifyStyle,
      flowOrder: this.flowOrder,
      signUpForm: {
        additionalFields: signUpForm?.allowAdditionalFields && Array.isArray(signUpForm?.additionalFields) ? signUpForm.additionalFields : [],
        allowAdditionalFields: Boolean(signUpForm?.allowAdditionalFields),
        countryCode: signUpForm?.countryCode,
        email: signUpForm?.email || false,
        emailGateway: signUpForm?.emailGateway || "none",
        fullName: signUpForm?.fullNameStyle === "together",
        firstName: signUpForm?.fullNameStyle === "separate",
        lastName: signUpForm?.fullNameStyle === "separate",
        phone: signUpForm?.phone || false,
        phoneGateway: signUpForm?.phoneGateway || "sms",
        showPrivacyNotice: signUpForm?.showPrivacyNotice || false,
        showTermsAndConditions: signUpForm?.showTermsAndConditions || false
      },
      steps: {
        basicInformation: "skip",
        document: steps?.document || "skip",
        form: "skip",
        liveness: steps?.liveness || "skip",
        signUpForm: "mandatory"
      }
    };
  }
  _determineTarget(data) {
    if ("target" in data && data.target) return data.target;
    return "personal";
  }
  _filterPromptTemplates(category, country = "") {
    const documents = this.documents;
    return documents.documentTypes.reduce((acc, docType) => {
      if (country && docType.country !== country) return acc;
      return acc.concat(docType.configurations.filter(config => config.documentCategory === category && config.active).reduce((acc, config) => acc.concat(config.documentTemplates.map(template => template.promptTemplate)), []));
    }, []);
  }
  _hasDocumentType(category, country = "") {
    const documents = this.documents;
    if (!documents?.documentTypes) return false;
    return documents.documentTypes.some(docType => (!country || docType.country === country) && docType.configurations.some(config => config.documentCategory === category && config.active));
  }
  _isDocumentVerificationMethodAllowed(method) {
    const documents = this.documents;
    const methods = documents?.verificationMethods;
    if (!methods?.length) return true;
    return methods.includes(method);
  }
  _migrateFromV3(data) {
    this.business = data.business;
    this.documents = data.documents || data.representatives?.documents;
    this.integrations = data.integrations;
    this.liveness = data.liveness || data.representatives?.liveness;
    this.representatives = data.representatives;
    this.representativesPolicy = data.representativesPolicy;
    this.rawOnboardingSettings = data.onboardingSettings;
    this.signUpForm = data.signUpForm;
    this.steps = data.steps;
    this.loginSettings = data.loginSettings;
    this.linkedProjectsMeta = data.linkedProjectsMeta || [];
    this.security = data.security;
    const isLegacyHumanAuthn = data.type === "humanAuthn";
    const isUnifiedHumanAuthn = data.type === "onboarding" && Boolean(data.humanAuthn?.enabled);
    if (isLegacyHumanAuthn || isUnifiedHumanAuthn) {
      this._applyHumanAuthn(data, isLegacyHumanAuthn);
    }
  }
  /**
   * Applies HumanID settings for both legacy `type: "humanAuthn"` and unified SmartEnroll
   * `type: "onboarding"` flows with `humanAuthn.enabled = true`. Legacy flows keep fixed
   * mandatory liveness defaults; unified flows preserve their configured liveness thresholds.
   */
  _applyHumanAuthn(data, isLegacy = true) {
    const humanAuthn = data.humanAuthn || {};
    const defaultPublicKeys = ["fullName", "email", "phone", "documentNumber"];
    this.humanAuthn = {
      enabled: true,
      compareMinScore: humanAuthn.compareMinScore != null ? (0,_modules_auth_verify_verify_flow__WEBPACK_IMPORTED_MODULE_0__.calibrateArcFaceCompareThreshold)(humanAuthn.compareMinScore, _modules_auth_verify_verify_flow__WEBPACK_IMPORTED_MODULE_0__.DEFAULT_ARCFACE_COMPARE_MIN_SCORE) : _modules_auth_verify_verify_flow__WEBPACK_IMPORTED_MODULE_0__.DEFAULT_ARCFACE_COMPARE_MIN_SCORE,
      livenessAtCreation: humanAuthn.livenessAtCreation !== false,
      mode: humanAuthn.mode === "active_user" ? "active_user" : "standard",
      outputFormat: humanAuthn.outputFormat === "qrCode" ? "qrCode" : "string",
      publicDataKeys: Array.isArray(humanAuthn.publicDataKeys) ? humanAuthn.publicDataKeys : defaultPublicKeys,
      tolerance: humanAuthn.tolerance
    };
    this.storage = {
      provider: data.storage?.provider || "ipfs"
    };
    if (isLegacy) {
      this.steps = {
        ...this.steps,
        liveness: "mandatory"
      };
      this.liveness = {
        ...(this.liveness || {}),
        attemptLimit: 3,
        minScore: 0.65
      };
    } else {
      const currentSteps = this.steps || {};
      this.steps = {
        ...currentSteps,
        liveness: currentSteps.liveness && currentSteps.liveness !== "skip" ? currentSteps.liveness : "mandatory"
      };
      this.liveness = {
        attemptLimit: 3,
        minScore: 0.65,
        ...(this.liveness || {})
      };
    }
  }
  allowedCountries() {
    return this.documents?.documentTypes.map(docType => docType.country) || [];
  }
  documentCategories(country = "") {
    const documents = this.documents;
    return documents.documentTypes.reduce((acc, docType) => {
      const categoriesWithTemplates = docType.configurations.filter(config => config.active && config.documentTemplates.length > 0).map(config => config.documentCategory);
      if (docType.country === country) return acc.concat(categoriesWithTemplates);
      return acc;
    }, []);
  }
  documentGovernmentIDAllowed(country = "") {
    return this._hasDocumentType("government_id", country);
  }
  documentPassportAllowed(country = "") {
    return this._hasDocumentType("passport", country);
  }
  documentLicenseAllowed(country = "") {
    return this._hasDocumentType("license", country);
  }
  promptTemplates(country = "", category = "") {
    return this._filterPromptTemplates(category, country);
  }
  toJSON() {
    const base = {
      _id: this._id,
      client: this.client,
      createdAt: this.createdAt,
      integrations: this.integrations,
      liveness: this.liveness,
      project: this.project,
      signUpForm: this.signUpForm,
      status: this.status,
      target: this.target,
      type: this.type,
      updatedAt: this.updatedAt,
      version: this.version
    };
    if (this.type === "login") {
      return {
        ...base,
        loginSettings: this.loginSettings,
        security: this.security,
        linkedProjectsMeta: this.linkedProjectsMeta
      };
    }
    if (this.isPersonal) {
      return {
        ...base,
        documents: this.documents,
        steps: this.steps
      };
    } else {
      return {
        ...base,
        business: this.business,
        representatives: this.representatives,
        documents: this.documents,
        steps: this.steps
      };
    }
  }
}
const enrollmentClientFrom = data => {
  const nested = data?.onboardingSettings?.enrollmentClient;
  if (nested === "v2") return "v2";
  const root = data?.enrollmentClient;
  if (root === "v2") return "v2";
  if (data?.type === "humanAuthn") return "v2";
  if (verifyStyleFrom(data)) return "v2";
  if (nested === "legacy" || root === "legacy") return "legacy";
  return undefined;
};
const VERIFY_STYLE_IDS = ["a", "b", "c", "d", "e", "f"];
const verifyStyleFrom = data => {
  const nested = String(data?.onboardingSettings?.verifyStyle ?? "").trim().toLowerCase();
  if (VERIFY_STYLE_IDS.includes(nested)) {
    return nested;
  }
  const legacyStyle = String(data?.onboardingSettings?.style ?? "").trim().toLowerCase().replace(/^style_/, "");
  if (VERIFY_STYLE_IDS.includes(legacyStyle)) {
    return legacyStyle;
  }
  const root = String(data?.verifyStyle ?? "").trim().toLowerCase();
  if (VERIFY_STYLE_IDS.includes(root)) {
    return root;
  }
  return undefined;
};
/** A = contact first (V1 order), B = consent first (Stripe Identity order). */
const flowOrderFrom = data => {
  const value = data?.onboardingSettings?.flowOrder ?? data?.flowOrder;
  return value === "contact_first" || value === "consent_first" ? value : undefined;
};
/** `?order=a` or `?order=b` lets testers compare both orders without touching the saved project. */
const flowOrderFromQuery = value => {
  const key = String(value || "").trim().toLowerCase();
  if (key === "a" || key === "contact_first") return "contact_first";
  if (key === "b" || key === "consent_first") return "consent_first";
  return undefined;
};

/***/ }),

/***/ 32768:
/*!***********************************************!*\
  !*** ./src/app/core/classes/project.class.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Project: () => (/* binding */ Project)
/* harmony export */ });
/* harmony import */ var _project_flow_class__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./project-flow.class */ 20193);
/* harmony import */ var app_modules_auth_verify_verify_style__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! app/modules/auth/verify/verify-style */ 29408);


const LEGACY_PALE_BUTTON_COLORS = new Set(["#b2bdd3"]);
class Project {
  constructor(data) {
    this._id = data._id;
    this.allowedCountries = data.allowedCountries;
    this.assignedCollection = data.assignedCollection;
    this.branding = this._migrateBranding(data.branding);
    this.client = data.client;
    this.collectionCode = data.collectionCode;
    this.contactEmail = data.contactEmail;
    this.createdAt = data.createdAt;
    this.currentStep = data.currentStep;
    this.dataProtection = data.dataProtection;
    this.demoMode = data.demoMode;
    this.identifier = data.identifier;
    this.lastStep = data.lastStep;
    this.name = data.name;
    this.privacyUrl = data.privacyUrl;
    this.projectMembers = data.projectMembers;
    this.status = data.status;
    this.target = data.target;
    this.termsAndConditionsUrl = data.termsAndConditionsUrl;
    this.updatedAt = data.updatedAt;
    if ("projectFlows" in data && Array.isArray(data.projectFlows)) {
      this.projectFlows = data.projectFlows.filter(flow => Boolean(flow) && typeof flow === "object").map(flow => new _project_flow_class__WEBPACK_IMPORTED_MODULE_0__.ProjectFlow(flow));
    } else if ("projectFlow" in data && data.projectFlow && typeof data.projectFlow === "object") {
      this.projectFlows = [new _project_flow_class__WEBPACK_IMPORTED_MODULE_0__.ProjectFlow(data.projectFlow)];
    } else {
      this.projectFlows = [];
    }
  }
  getOnboardingProjectFlow() {
    if (!this.projectFlows || !this.projectFlows.length) return undefined;
    const onboardingFlow = this.projectFlows.find(flow => flow.type === "onboarding" || flow.type === "humanAuthn");
    if (onboardingFlow) return onboardingFlow;
    return this.projectFlows[0];
  }
  getLoginProjectFlow() {
    if (!this.projectFlows || !this.projectFlows.length) return undefined;
    const loginFlow = this.projectFlows.find(flow => flow.type === "login");
    if (loginFlow) return loginFlow;
    return this.projectFlows[0];
  }
  getProjectFlowByTarget(target) {
    return this.projectFlows?.find(flow => flow.target === target);
  }
  toJSON() {
    return {
      _id: this._id,
      allowedCountries: this.allowedCountries,
      assignedCollection: this.assignedCollection,
      branding: this.branding,
      client: this.client,
      collectionCode: this.collectionCode,
      contactEmail: this.contactEmail,
      createdAt: this.createdAt,
      currentStep: this.currentStep,
      dataProtection: this.dataProtection,
      demoMode: this.demoMode,
      identifier: this.identifier,
      lastStep: this.lastStep,
      name: this.name,
      privacyUrl: this.privacyUrl,
      projectFlows: this.projectFlows?.map(flow => flow.toJSON()),
      projectMembers: this.projectMembers,
      status: this.status,
      target: this.target,
      termsAndConditionsUrl: this.termsAndConditionsUrl,
      updatedAt: this.updatedAt
    };
  }
  _migrateBranding(branding) {
    const defaultBranding = {
      backgroundColor: "#ffffff",
      buttonColor: "#3f3f46",
      buttonTextColor: "#ffffff",
      image: "",
      imageBackgroundColor: "#ffffff",
      logo: "",
      textColor: "#3f3f46",
      titleColor: "#3f3f46"
    };
    if (!branding || typeof branding !== "object") {
      return defaultBranding;
    }
    if ("backgroundColor" in branding) {
      const buttonColor = this._sanitizeButtonColor(branding.buttonColor, defaultBranding.buttonColor);
      const buttonTextColor = this._sanitizeButtonTextColor(buttonColor, branding.buttonTextColor, defaultBranding.buttonTextColor);
      return {
        backgroundColor: branding.backgroundColor || defaultBranding.backgroundColor,
        buttonColor,
        buttonTextColor,
        image: branding.image || defaultBranding.image,
        imageBackgroundColor: branding.imageBackgroundColor || defaultBranding.imageBackgroundColor,
        logo: branding.logo || defaultBranding.logo,
        textColor: branding.textColor || defaultBranding.textColor,
        titleColor: branding.titleColor || defaultBranding.titleColor
      };
    }
    const legacyBranding = branding;
    const buttonColor = this._sanitizeButtonColor(legacyBranding.buttonColor, defaultBranding.buttonColor);
    const buttonTextColor = this._sanitizeButtonTextColor(buttonColor, legacyBranding.buttonTxtColor, defaultBranding.buttonTextColor);
    return {
      backgroundColor: legacyBranding.bgColor || defaultBranding.backgroundColor,
      buttonColor,
      buttonTextColor,
      image: legacyBranding.rightImage || defaultBranding.image,
      imageBackgroundColor: legacyBranding.rightBackgroundColor || defaultBranding.imageBackgroundColor,
      logo: legacyBranding.logo || defaultBranding.logo,
      textColor: legacyBranding.txtColor || defaultBranding.textColor,
      titleColor: legacyBranding.titleColor || defaultBranding.titleColor
    };
  }
  _sanitizeButtonColor(rawColor, fallback) {
    const trimmed = String(rawColor ?? "").trim();
    if (!trimmed || LEGACY_PALE_BUTTON_COLORS.has(trimmed.toLowerCase())) {
      return fallback;
    }
    return trimmed;
  }
  _sanitizeButtonTextColor(buttonColor, rawTextColor, fallback) {
    const trimmed = String(rawTextColor ?? "").trim();
    if (!(0,app_modules_auth_verify_verify_style__WEBPACK_IMPORTED_MODULE_1__.parseHexRgb)(buttonColor)) {
      return trimmed || fallback;
    }
    return (0,app_modules_auth_verify_verify_style__WEBPACK_IMPORTED_MODULE_1__.resolveAccessibleTextColor)(buttonColor, trimmed || null, fallback);
  }
}

/***/ }),

/***/ 31968:
/*!*******************************************************************!*\
  !*** ./src/app/core/services/app-registration-session.storage.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   canSkipKyc: () => (/* binding */ canSkipKyc),
/* harmony export */   clearAccessTokenIfAppRegistrationSession: () => (/* binding */ clearAccessTokenIfAppRegistrationSession),
/* harmony export */   clearAllSignUpAppRegistrationTokens: () => (/* binding */ clearAllSignUpAppRegistrationTokens),
/* harmony export */   clearSignUpAppRegistrationToken: () => (/* binding */ clearSignUpAppRegistrationToken),
/* harmony export */   clearSignUpFlowPersistedSession: () => (/* binding */ clearSignUpFlowPersistedSession),
/* harmony export */   isAppRegistrationSessionJwt: () => (/* binding */ isAppRegistrationSessionJwt),
/* harmony export */   isSkipKycCompletedSyncResponse: () => (/* binding */ isSkipKycCompletedSyncResponse),
/* harmony export */   isUnfinishedAppRegistrationToken: () => (/* binding */ isUnfinishedAppRegistrationToken),
/* harmony export */   isUsableAppRegistrationSessionToken: () => (/* binding */ isUsableAppRegistrationSessionToken),
/* harmony export */   onHttpForbiddenClearAppRegistrationSession: () => (/* binding */ onHttpForbiddenClearAppRegistrationSession),
/* harmony export */   readSignUpAppRegistrationToken: () => (/* binding */ readSignUpAppRegistrationToken),
/* harmony export */   saveSignUpAppRegistrationToken: () => (/* binding */ saveSignUpAppRegistrationToken),
/* harmony export */   shouldClearAppRegistrationSessionOnHttpForbidden: () => (/* binding */ shouldClearAppRegistrationSessionOnHttpForbidden)
/* harmony export */ });
/* harmony import */ var app_core_auth_auth_utils__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! app/core/auth/auth.utils */ 48410);

const KEY_PREFIX = "verifik.signUpAppRegistrationToken.";
const APP_REGISTRATION_INITIATED_ACCESS_TYPE = "app_registration_initiated";
const APP_REGISTRATION_CREATED_ACCESS_TYPE = "app_registration_created";
const APP_REGISTRATION_ACCESS_TYPES = new Set([APP_REGISTRATION_INITIATED_ACCESS_TYPE, APP_REGISTRATION_CREATED_ACCESS_TYPE]);
const SKIP_KYC_MANDATORY_STEPS = ["basicInformation", "document", "form", "liveness"];
/**
 * Matches verifik-backend skipKYC/canSkipIt.
 * Optional document/liveness steps do not block skip; only a mandatory step in this list does.
 */
const canSkipKyc = steps => {
  if (!steps) {
    return false;
  }
  return !SKIP_KYC_MANDATORY_STEPS.some(step => steps[step] === "mandatory");
};
/**
 * True when a sync response finalized skip KYC (COMPLETED_WITHOUT_KYC or an end-type token).
 */
const isSkipKycCompletedSyncResponse = data => {
  if (!data) {
    return false;
  }
  if (data.status === "COMPLETED_WITHOUT_KYC" || data.accessType === APP_REGISTRATION_CREATED_ACCESS_TYPE) {
    return true;
  }
  if (!data.token?.trim() || !isAppRegistrationSessionJwt(data.token)) {
    return false;
  }
  try {
    const decoded = app_core_auth_auth_utils__WEBPACK_IMPORTED_MODULE_0__.AuthUtils.decodeToken(data.token);
    return decoded?.accessType === APP_REGISTRATION_CREATED_ACCESS_TYPE;
  } catch {
    return false;
  }
};
const storageKey = projectId => `${KEY_PREFIX}${projectId}`;
/**
 * Returns true when the JWT is an app-registration session token (sign-up / KYC flow).
 */
const isAppRegistrationSessionJwt = token => {
  if (!token?.trim()) {
    return false;
  }
  try {
    const decoded = app_core_auth_auth_utils__WEBPACK_IMPORTED_MODULE_0__.AuthUtils.decodeToken(token);
    return typeof decoded?.accessType === "string" && APP_REGISTRATION_ACCESS_TYPES.has(decoded.accessType);
  } catch {
    return false;
  }
};
/**
 * True when the token is an app-registration JWT and not past expiry (supports `exp` or `expiresAt`).
 */
const isUsableAppRegistrationSessionToken = token => {
  if (!token?.trim() || !isAppRegistrationSessionJwt(token)) {
    return false;
  }
  return !app_core_auth_auth_utils__WEBPACK_IMPORTED_MODULE_0__.AuthUtils.isJwtExpired(token);
};
/**
 * In-progress signup JWT (`app_registration_initiated`). project-login cannot exchange it
 * until the registration is finalized (`app_registration_created`).
 */
const isUnfinishedAppRegistrationToken = token => {
  if (!token?.trim() || !isAppRegistrationSessionJwt(token)) {
    return false;
  }
  try {
    return app_core_auth_auth_utils__WEBPACK_IMPORTED_MODULE_0__.AuthUtils.decodeToken(token)?.accessType === APP_REGISTRATION_INITIATED_ACCESS_TYPE;
  } catch {
    return false;
  }
};
const saveSignUpAppRegistrationToken = (projectId, token) => {
  if (!projectId || !token?.trim()) {
    return;
  }
  localStorage.setItem(storageKey(projectId), token.trim());
};
/**
 * Returns stored token for the project if present, valid type, and not expired; otherwise removes stale storage.
 */
const readSignUpAppRegistrationToken = projectId => {
  if (!projectId) {
    return null;
  }
  const key = storageKey(projectId);
  const raw = localStorage.getItem(key);
  if (!raw?.trim()) {
    return null;
  }
  if (!isUsableAppRegistrationSessionToken(raw)) {
    localStorage.removeItem(key);
    return null;
  }
  return raw.trim();
};
const clearSignUpAppRegistrationToken = projectId => {
  if (!projectId) {
    return;
  }
  localStorage.removeItem(storageKey(projectId));
};
const clearAllSignUpAppRegistrationTokens = () => {
  let removed = false;
  for (let i = localStorage.length - 1; i >= 0; i--) {
    const k = localStorage.key(i);
    if (k?.startsWith(KEY_PREFIX)) {
      localStorage.removeItem(k);
      removed = true;
    }
  }
  return removed;
};
/**
 * Removes `accessToken` only when it is an app-registration session JWT.
 */
const clearAccessTokenIfAppRegistrationSession = () => {
  const token = localStorage.getItem("accessToken");
  if (!isAppRegistrationSessionJwt(token)) {
    return false;
  }
  localStorage.removeItem("accessToken");
  return true;
};
/**
 * Clears persisted sign-up session data after HTTP 403; runs enroll localStorage reset when anything was cleared.
 */
const SESSION_TERMINATING_FORBIDDEN_MESSAGES = new Set(["access_denied", "expired_token", "Access forbidden"]);
/**
 * Returns true when a 403 response indicates the app-registration session is invalid and should be cleared.
 * Permission denials (e.g. insufficient_permissions) must not wipe the onboarding token.
 */
const shouldClearAppRegistrationSessionOnHttpForbidden = error => {
  if (!error || typeof error !== "object") {
    return false;
  }
  const body = error.error;
  if (!body || typeof body !== "object") {
    return false;
  }
  const message = body.message;
  if (typeof message !== "string" || message === "insufficient_permissions") {
    return false;
  }
  return SESSION_TERMINATING_FORBIDDEN_MESSAGES.has(message);
};
const onHttpForbiddenClearAppRegistrationSession = unsetEnrollStorage => {
  const clearedKeys = clearAllSignUpAppRegistrationTokens();
  const clearedAccess = clearAccessTokenIfAppRegistrationSession();
  if (clearedKeys || clearedAccess) {
    unsetEnrollStorage();
  }
};
/**
 * Clears project-scoped sign-up token and app-registration accessToken when leaving the flow (e.g. final redirect).
 */
const clearSignUpFlowPersistedSession = projectId => {
  clearSignUpAppRegistrationToken(projectId);
  clearAccessTokenIfAppRegistrationSession();
};

/***/ }),

/***/ 1598:
/*!******************************************************!*\
  !*** ./src/app/modules/auth/passwordless.service.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   PasswordlessService: () => (/* binding */ PasswordlessService)
/* harmony export */ });
/* harmony import */ var environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! environments/environment */ 45312);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 88141);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 7673);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 19724);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! rxjs */ 96354);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! rxjs */ 25558);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! rxjs */ 18810);
/* harmony import */ var app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! app/core/classes/project.class */ 32768);
/* harmony import */ var app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! app/core/services/anti-bot-challenge.service */ 7668);
/* harmony import */ var app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! app/core/services/app-registration-session.storage */ 31968);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _demo_http_wrapper_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../demo/http-wrapper.service */ 13543);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ngneat/transloco */ 20464);









class PasswordlessService {
  constructor(_httpWrapper, _translocoService, _antiBotChallengeService) {
    this._httpWrapper = _httpWrapper;
    this._translocoService = _translocoService;
    this._antiBotChallengeService = _antiBotChallengeService;
    this._isVerifikProject = false;
    this.baseUrl = environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.apiUrl;
    this.flow = "onboarding";
  }
  get currentProjectFlow() {
    return this.flow === "onboarding" ? this.currentProject?.getOnboardingProjectFlow() : this.currentProject?.getLoginProjectFlow();
  }
  get currentProject() {
    return this._currentProject;
  }
  set currentProject(project) {
    this._currentProject = project;
    this._isVerifikProject = Boolean(this._currentProject._id === environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.verifikProject || this._currentProject._id === environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.sandboxProject);
  }
  get isVerifikProject() {
    return this._isVerifikProject;
  }
  requestProject(projectId, type = "onboarding") {
    return this._httpWrapper.sendRequest("get", `${this.baseUrl}/v2/projects/kyc`, {
      id: projectId,
      type
    }).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {
      this.currentProject = new app_core_classes_project_class__WEBPACK_IMPORTED_MODULE_1__.Project({
        ...response.data,
        type
      });
    }));
  }
  sendEmailValidation(email, location) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/email-validations`, {
      email,
      project: this.currentProject._id,
      projectFlow: this.currentProjectFlow?._id,
      type: "login",
      validationMethod: "verificationCode",
      language: this._translocoService.getActiveLang(),
      location
    });
  }
  sendPhoneValidation(countryCode, phone, phoneGateway, location) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/phone-validations`, {
      countryCode,
      language: this._translocoService.getActiveLang(),
      location,
      phone,
      phoneGateway,
      project: this.currentProject._id,
      projectFlow: this.currentProjectFlow?._id,
      type: "login",
      validationMethod: "verificationCode"
    });
  }
  confirmPhoneValidation(countryCode, phone, otp, authenticatorOTP, location) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/phone-validations/validate`, {
      authenticatorOTP,
      countryCode,
      location,
      otp,
      phone,
      projectFlow: this.currentProjectFlow?._id,
      type: "login"
    });
  }
  confirmEmailValidation(email, otp, authenticatorOTP, location) {
    return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/email-validations/validate`, {
      email,
      location,
      otp,
      projectFlow: this.currentProjectFlow?._id,
      type: "login"
    });
  }
  getProject() {
    return this.currentProject;
  }
  _pickAntiBotHeaders(source) {
    if (!source || typeof source !== "object") return {};
    const picked = {};
    for (const headerName of app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_2__.AntiBotChallengeService.HEADER_NAMES) {
      const val = source[headerName];
      if (typeof val === "string" && val.length > 0) {
        picked[headerName] = val;
      }
    }
    return picked;
  }
  _resolveAntiBotHeaders(projectId, explicitHeaders) {
    const pickedExplicit = this._pickAntiBotHeaders(explicitHeaders);
    if (pickedExplicit["X-Bot-Ticket"] && pickedExplicit["X-Bot-Proof"]) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(pickedExplicit);
    }
    const resolvedProjectId = projectId || this.currentProject?._id;
    if (resolvedProjectId && typeof sessionStorage !== "undefined") {
      const storageKey = app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_2__.AntiBotChallengeService.getStorageKey(resolvedProjectId);
      try {
        const raw = sessionStorage.getItem(storageKey);
        if (raw) {
          const storedHeaders = app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_2__.AntiBotChallengeService.extractValidHeaders(JSON.parse(raw));
          if (storedHeaders) {
            sessionStorage.removeItem(storageKey);
            return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)({
              ...storedHeaders,
              ...pickedExplicit
            });
          }
        }
      } catch {
        // Ignore storage access or malformed JSON errors and fall back gracefully
      }
    }
    if (resolvedProjectId && this._antiBotChallengeService?.prepareVerificationHeaders) {
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.from)(this._antiBotChallengeService.prepareVerificationHeaders(resolvedProjectId)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.map)(generated => ({
        ...this._pickAntiBotHeaders(generated),
        ...pickedExplicit
      })), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(pickedExplicit)));
    }
    return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)(pickedExplicit);
  }
  createLivenessSession(data, antiBotHeaders) {
    const appLoginToken = localStorage.getItem("accessToken");
    const location = localStorage.getItem("loginLocation");
    if (location) data.location = JSON.parse(location);
    let url = `${this.baseUrl}/v2/biometric-validations`;
    if (appLoginToken) url += `/app-login`;
    const projectId = data?.projectId || data?.project || this.currentProject?._id;
    return this._resolveAntiBotHeaders(projectId, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(resolvedAntiBotHeaders => {
      const headers = {
        ...resolvedAntiBotHeaders
      };
      if (appLoginToken) {
        headers["Authorization"] = `Bearer ${appLoginToken}`;
      }
      const options = Object.keys(headers).length ? {
        headers
      } : {};
      return this._httpWrapper.sendRequest("post", url, {
        ...data,
        projectFlow: this.currentProjectFlow?._id,
        project: this.currentProject?._id
      }, options);
    }));
  }
  requestIpLocation() {
    return this._httpWrapper.sendRequest("get", `${this.baseUrl}/v2/projects/kyc/ip-location`);
  }
  validateBiometrics(data, antiBotHeaders) {
    const location = localStorage.getItem("loginLocation");
    if (location) data.location = JSON.parse(location);
    const projectId = data?.projectId || data?.project || this.currentProject?._id;
    return this._resolveAntiBotHeaders(projectId, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(headers => {
      const options = Object.keys(headers).length ? {
        headers
      } : {};
      return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/biometric-validations/validate`, data, options);
    }));
  }
  _isAntiBotTicketRejected(error) {
    const status = error?.status || error?.statusCode;
    const errCode = error?.error?.error || error?.error?.code || error?.code || "";
    if (status === 409 && errCode === "REPLAY_DETECTED") return true;
    if (status === 401 && (errCode === "INVALID_CHALLENGE_TICKET" || errCode === "INVALID_PROOF_OF_WORK" || errCode === "MISSING_ANTI_BOT_CHALLENGE")) {
      return true;
    }
    return false;
  }
  _sendWithAntiBotRetry(url, data, projectId, antiBotHeaders) {
    const postOnce = headers => {
      const options = Object.keys(headers).length ? {
        headers
      } : {};
      return this._httpWrapper.sendRequest("post", url, data, options);
    };
    return this._resolveAntiBotHeaders(projectId, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(headers => postOnce(headers).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(error => {
      const svc = this._antiBotChallengeService;
      // 1. VM / software WebGL 428 FALLBACK_CHALLENGE -> solve Turnstile + fresh PoW ticket and retry once
      if (projectId && svc?.isFallbackRequired?.(error)) {
        const fallbackData = svc.extractFallbackData?.(error);
        if (fallbackData?.turnstileSiteKey && svc.handleTurnstileFallback && svc.prepareVerificationHeaders) {
          return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.from)(Promise.all([svc.handleTurnstileFallback(fallbackData.turnstileSiteKey), svc.prepareVerificationHeaders(projectId)])).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(([turnstileToken, freshHeaders]) => postOnce({
            ...this._pickAntiBotHeaders(freshHeaders),
            "X-Turnstile-Token": turnstileToken
          })));
        }
      }
      // 2. Stale/replayed nonce (409) or pod-hop ticket mismatch (401) -> mint a fresh ticket and retry once
      if (projectId && this._isAntiBotTicketRejected(error) && svc?.prepareVerificationHeaders) {
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.from)(svc.prepareVerificationHeaders(projectId)).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_8__.map)(fresh => this._pickAntiBotHeaders(fresh)), (0,rxjs__WEBPACK_IMPORTED_MODULE_9__.catchError)(() => (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.of)({})), (0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(freshHeaders => postOnce(freshHeaders)));
      }
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_11__.throwError)(() => error);
    }))));
  }
  createAppRegistration(data, antiBotHeaders) {
    const projectId = data?.projectId || data?.project || this.currentProject?._id;
    return this._sendWithAntiBotRetry(`${this.baseUrl}/v2/app-registrations`, data, projectId, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.tap)(response => {
      const token = response?.data?.token;
      const savedProjectId = data?.project ?? this.currentProject?._id;
      if (token && savedProjectId) {
        (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_3__.saveSignUpAppRegistrationToken)(savedProjectId, token);
      }
    }));
  }
  humanIdLogin(payload, antiBotHeaders) {
    const location = localStorage.getItem("loginLocation");
    if (location && !payload.location) {
      try {
        payload.location = JSON.parse(location);
      } catch {}
    }
    return this._resolveAntiBotHeaders(payload.projectId, antiBotHeaders).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_10__.switchMap)(headers => {
      const options = Object.keys(headers).length ? {
        headers
      } : {};
      return this._httpWrapper.sendRequest("post", `${this.baseUrl}/v2/app-logins/human-id`, payload, options);
    }));
  }
  static #_ = this.ɵfac = function PasswordlessService_Factory(t) {
    return new (t || PasswordlessService)(_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_demo_http_wrapper_service__WEBPACK_IMPORTED_MODULE_4__.HttpWrapperService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_13__.TranslocoService), _angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵinject"](app_core_services_anti_bot_challenge_service__WEBPACK_IMPORTED_MODULE_2__.AntiBotChallengeService, 8));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_12__["ɵɵdefineInjectable"]({
    token: PasswordlessService,
    factory: PasswordlessService.ɵfac,
    providedIn: "root"
  });
}


/***/ }),

/***/ 95279:
/*!*******************************************************************!*\
  !*** ./src/app/modules/auth/smart-enroll/smart-enroll.service.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DOCUMENT_RESCAN_REQUIRED_I18N_KEY: () => (/* binding */ DOCUMENT_RESCAN_REQUIRED_I18N_KEY),
/* harmony export */   SmartEnrollService: () => (/* binding */ SmartEnrollService),
/* harmony export */   documentRequiresBackSide: () => (/* binding */ documentRequiresBackSide),
/* harmony export */   hasSide: () => (/* binding */ hasSide),
/* harmony export */   isBackSideMissing: () => (/* binding */ isBackSideMissing),
/* harmony export */   isDocumentPurged: () => (/* binding */ isDocumentPurged),
/* harmony export */   resumeDocumentSide: () => (/* binding */ resumeDocumentSide)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 18530);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _ngneat_transloco__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ngneat/transloco */ 20464);



/**
 * Client copy when a stored document image was removed and must be captured again.
 * Wording stays source-agnostic: no storage vendor, engine, or provider names.
 */
const DOCUMENT_RESCAN_REQUIRED_I18N_KEY = "errors.document.rescan_required";
const URL_HIDDEN_RETENTION_MODES = new Set(["none", "ephemeral"]);
/**
 * True when the validation was purged and its images are no longer available.
 * `isPurged` is the enrollee-view flag. `retention.purgedAt` covers responses that
 * stamp the purge but omit the flag.
 */
function isDocumentPurged(dv) {
  if (!dv) return false;
  return dv.isPurged === true || hasPurgeStamp(dv.retention?.purgedAt);
}
/**
 * Whether `side` is already captured.
 *
 * The enrollee flags are authoritative and do not depend on `url` / `backUrl`:
 * - `true` means the image is stored
 * - `false` means it is not, so a two-sided document still needs that side
 * - a purged record has neither side
 *
 * When a flag is omitted, a non-empty address still counts (older `store` responses).
 * When the address is also omitted because retention hides URLs (`none`, `ephemeral`,
 * or `hasFrontImage` with a stripped front address), the missing flag is treated as
 * captured. That stops a reload from sending the enrollee back to a side they already
 * scanned. An explicit `false` still asks for the side.
 */
function hasSide(dv, side) {
  if (!dv || isDocumentPurged(dv)) return false;
  const flag = side === "front" ? dv.hasFrontImage : dv.hasBackImage;
  if (flag === true) return true;
  if (flag === false) return false;
  const address = side === "front" ? dv.url : dv.backUrl;
  if (hasImageAddress(address)) return true;
  if (urlsAreHidden(dv)) return true;
  return false;
}
/**
 * The document type needs a reverse image.
 * A stored back image counts when `requiresBackSide` was not copied onto the record.
 * An omitted `hasBackImage` does not: hidden URLs must not turn a passport into a two-sided scan.
 */
function documentRequiresBackSide(dv, promptRequiresBack) {
  if (promptRequiresBack) return true;
  if (!dv) return false;
  if (dv.requiresBackSide) return true;
  if (dv.hasBackImage === true) return true;
  return hasImageAddress(dv.backUrl);
}
/**
 * True when this two-sided document does not yet have its reverse image.
 * A purged record is a full re-scan, not a back-side-only gap.
 */
function isBackSideMissing(dv) {
  if (!dv?.requiresBackSide || isDocumentPurged(dv)) return false;
  return !hasSide(dv, "back");
}
/**
 * Side to open when a scanner or uploader resumes a saved validation.
 * A purged document and a missing front both start on the front. The back opens
 * only when the front is already captured and the back is still required.
 */
function resumeDocumentSide(dv, backRequired) {
  if (!backRequired || isDocumentPurged(dv)) return "front";
  if (hasSide(dv, "front") && !hasSide(dv, "back")) return "back";
  return "front";
}
function hasImageAddress(url) {
  return typeof url === "string" && url.trim().length > 0;
}
function hasPurgeStamp(value) {
  if (value == null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  return true;
}
function urlsAreHidden(dv) {
  const mode = (dv.retention?.mode || "").toLowerCase();
  if (URL_HIDDEN_RETENTION_MODES.has(mode)) return true;
  return dv.hasFrontImage === true && !hasImageAddress(dv.url);
}
class SmartEnrollService {
  constructor(translocoService) {
    this.translocoService = translocoService;
    this._enrollSettings$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    this._insufficientCredits$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    this._skipChanged$ = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    this._enrollSettings = {
      country: localStorage.getItem("country"),
      currentStep: "",
      documentCategory: localStorage.getItem("documentCategory"),
      documentMethod: localStorage.getItem("documentMethod"),
      promptTemplate: JSON.parse(localStorage.getItem("promptTemplate") || "null")
    };
    this.enrollSettings$ = this._enrollSettings$.asObservable();
    this.skipChanged$ = this._skipChanged$.asObservable();
    this.store = {
      document: {
        attempts: 0,
        limit: 3,
        remaining: 3
      },
      biometric: {
        attempts: 0,
        compareMinScore: 0.7,
        compareScore: 0,
        limit: 3,
        livenessMinScore: 0.64,
        livenessScore: 0,
        remaining: 3
      }
    };
  }
  get currentStepIndex() {
    return this.availableSteps.indexOf(this.enrollSettings.currentStep);
  }
  set enrollSettings(updatedSettings) {
    this._enrollSettings = {
      ...updatedSettings
    };
    this._enrollSettings$.next(this._enrollSettings);
  }
  get enrollSettings() {
    return {
      ...this._enrollSettings
    };
  }
  get insufficientCredits$() {
    return this._insufficientCredits$.asObservable();
  }
  errorTranslation(message = "errors.something_went_wrong") {
    if (message === "errors.something_went_wrong") return this.translocoService.translate(message);
    const translation = this.translocoService.translate(message);
    if (translation === message) return this.translocoService.translate("errors.something_went_wrong");
    return translation;
  }
  evaluateDocumentContours(boundsParameters, contours) {
    const BOUNDS = boundsParameters.document;
    const shapeWidth = Math.floor(contours.bottomRightCorner.x - contours.bottomLeftCorner.x);
    const shapeHeight = Math.floor(contours.bottomLeftCorner.y - contours.topLeftCorner.y);
    const correctResolution = shapeHeight > BOUNDS.res.HEIGHT_LOW && shapeHeight < BOUNDS.res.HEIGHT_HIGH && shapeWidth > BOUNDS.res.WIDTH_LOW && shapeWidth < BOUNDS.res.WIDTH_HIGH;
    const centerPoint = {
      x: Math.floor((contours.bottomRightCorner.x + contours.bottomLeftCorner.x + contours.topLeftCorner.x + contours.topRightCorner.x) / 4),
      y: Math.floor((contours.bottomRightCorner.y + contours.bottomLeftCorner.y + contours.topLeftCorner.y + contours.topRightCorner.y) / 4)
    };
    const fallsInBounds = centerPoint.x > BOUNDS.bounds.X_LOW && centerPoint.x < BOUNDS.bounds.X_HIGH && centerPoint.y > BOUNDS.bounds.Y_LOW && centerPoint.y < BOUNDS.bounds.Y_HIGH;
    const detection = {
      ...centerPoint,
      height: shapeHeight,
      width: shapeWidth,
      contours
    };
    const isValid = correctResolution && fallsInBounds;
    const bounds = {
      x: !fallsInBounds && centerPoint.x > BOUNDS.bounds.X_HIGH ? "left" : !fallsInBounds && centerPoint.x < BOUNDS.bounds.X_LOW ? "right" : "",
      y: !fallsInBounds && centerPoint.y > BOUNDS.bounds.Y_HIGH ? "up" : !fallsInBounds && centerPoint.y < BOUNDS.bounds.Y_LOW ? "down" : ""
    };
    const resolution = {
      height: !correctResolution && shapeHeight > BOUNDS.res.HEIGHT_HIGH ? "back" : !correctResolution && shapeHeight < BOUNDS.res.HEIGHT_LOW ? "forward" : "",
      width: !correctResolution && shapeWidth > BOUNDS.res.WIDTH_HIGH ? "back" : !correctResolution && shapeWidth < BOUNDS.res.WIDTH_LOW ? "forward" : ""
    };
    return {
      bounds,
      detection,
      isValid,
      resolution
    };
  }
  evaluateFaceDetection(boundsParameters, face, source) {
    const BOUNDS = boundsParameters.face;
    let correctAngle = true;
    const box = face?.alignedRect?.box || face.box;
    const correctResolution = box.height > BOUNDS.res.HEIGHT_LOW && box.height < BOUNDS.res.HEIGHT_HIGH && box.width > BOUNDS.res.WIDTH_LOW && box.width < BOUNDS.res.WIDTH_HIGH;
    const fallsInBounds = box.x > BOUNDS.bounds.X_LOW && box.x < BOUNDS.bounds.X_HIGH && box.y > BOUNDS.bounds.Y_LOW && box.y < BOUNDS.bounds.Y_HIGH;
    if (source === "face") {
      correctAngle = face.angle.pitch > BOUNDS.angle.PITCH_LOW && face.angle.pitch < BOUNDS.angle.PITCH_HIGH && face.angle.roll > BOUNDS.angle.ROLL_LOW && face.angle.roll < BOUNDS.angle.ROLL_HIGH && face.angle.yaw > BOUNDS.angle.YAW_LOW && face.angle.yaw < BOUNDS.angle.YAW_HIGH;
    }
    const isValid = correctResolution && fallsInBounds && correctAngle;
    const resolution = {
      width: !correctResolution && box.width > BOUNDS.res.WIDTH_HIGH ? "back" : !correctResolution && box.width < BOUNDS.res.WIDTH_LOW ? "forward" : "",
      height: !correctResolution && box.height > BOUNDS.res.HEIGHT_HIGH ? "back" : !correctResolution && box.height < BOUNDS.res.HEIGHT_LOW ? "forward" : ""
    };
    const bounds = {
      x: !fallsInBounds && box.x > BOUNDS.bounds.X_HIGH ? "right" : !fallsInBounds && box.x < BOUNDS.bounds.X_LOW ? "left" : "",
      y: !fallsInBounds && box.y > BOUNDS.bounds.Y_HIGH ? "up" : !fallsInBounds && box.y < BOUNDS.bounds.Y_LOW ? "down" : ""
    };
    let angle;
    if (source === "face") {
      angle = {
        pitch: !correctAngle && face.angle.pitch > BOUNDS.angle.PITCH_HIGH ? "down" : !correctAngle && face.angle.pitch < BOUNDS.angle.PITCH_LOW ? "up" : "",
        roll: !correctAngle && face.angle.roll > BOUNDS.angle.ROLL_HIGH ? "left" : !correctAngle && face.angle.roll < BOUNDS.angle.ROLL_LOW ? "right" : "",
        yaw: !correctAngle && face.angle.yaw > BOUNDS.angle.YAW_HIGH ? "left" : !correctAngle && face.angle.yaw < BOUNDS.angle.YAW_LOW ? "right" : ""
      };
    } else {
      angle = {
        pitch: "",
        roll: "",
        yaw: ""
      };
    }
    return {
      angle,
      bounds,
      isValid,
      resolution
    };
  }
  goToNextStep() {
    const currentStepIndex = this.currentStepIndex;
    const nextStep = this.availableSteps[currentStepIndex + 1] || "result";
    this.setCurrentStep(nextStep);
  }
  goToPreviousStep() {
    const currentStepIndex = this.currentStepIndex;
    const previousStep = this.availableSteps[currentStepIndex - 1] || "document";
    this.setCurrentStep(previousStep);
    if (currentStepIndex - 1 === -1) this.setDocumentMethod("");
  }
  insufficientCreditsTrigger() {
    this._insufficientCredits$.next();
  }
  /**
   * The document step can be left behind. A purged image or a two-sided document
   * that is still missing its reverse side keeps the enrollee on document review.
   */
  isDocumentValidAndComplete(projectFlow, appRegistration) {
    if (projectFlow.onboardingSettings?.steps?.document === "skip") return true;
    const docValidation = appRegistration?.documentValidation;
    if (isDocumentPurged(docValidation)) return false;
    if (!docValidation && projectFlow.onboardingSettings.steps.document === "mandatory") return false;
    if (!docValidation && !this.wasSkippedDocument()) return false;
    if (isBackSideMissing(docValidation)) return false;
    if (projectFlow.onboardingSettings.document.verifyNames && docValidation?.infoValidationSupported && docValidation?.imageValidated && !docValidation?.namesMatch) return false;
    return true;
  }
  setAvailableSteps(steps) {
    this.availableSteps = steps;
  }
  skipToStep(step) {
    this.setCurrentStep(step);
  }
  setAttempts(step, remaining, limit) {
    this.store[step].attempts = limit - remaining | 0;
    this.store[step].limit = limit;
    this.store[step].remaining = remaining;
  }
  setCompareScore(score) {
    this.store.biometric.compareScore = score;
  }
  setCurrentStep(step) {
    this.enrollSettings = {
      ...this._enrollSettings,
      currentStep: step
    };
  }
  setCountry(country) {
    localStorage.setItem("country", country || "");
    this.enrollSettings = {
      ...this._enrollSettings,
      country
    };
  }
  setPromptTemplate(promptTemplate) {
    localStorage.setItem("promptTemplate", JSON.stringify(promptTemplate || null));
    this.enrollSettings = {
      ...this._enrollSettings,
      promptTemplate
    };
  }
  setDocumentMethod(documentMethod) {
    localStorage.setItem("documentMethod", documentMethod || "");
    this.enrollSettings = {
      ...this._enrollSettings,
      documentMethod
    };
  }
  setDocumentCategory(documentCategory) {
    localStorage.setItem("documentCategory", documentCategory || "");
    this.enrollSettings = {
      ...this._enrollSettings,
      documentCategory
    };
  }
  setDocumentMethodFromInputMethod(inputMethod) {
    let documentMethod = localStorage.getItem("documentMethod") || "";
    if (inputMethod === "CAMERA") documentMethod = "scan";
    if (inputMethod === "FILE_UPLOAD") documentMethod = "upload";
    this.setDocumentMethod(documentMethod);
  }
  setSkippedBiometric(status) {
    localStorage.setItem("skippedBiometric", `${+status}`);
    this._skipChanged$.next();
  }
  setSkippedDocument(status) {
    localStorage.setItem("skippedDocument", `${+status}`);
    this._skipChanged$.next();
  }
  setLivenessScore(score) {
    this.store.biometric.livenessScore = score;
  }
  subtractAttempt(step) {
    this.store[step].attempts++;
    this.store[step].remaining--;
  }
  unsetLocalStorage() {
    localStorage.removeItem("country");
    localStorage.removeItem("documentCategory");
    localStorage.removeItem("documentMethod");
    localStorage.removeItem("promptTemplate");
    localStorage.removeItem("skippedBiometric");
    localStorage.removeItem("skippedDocument");
  }
  wasSkippedDocument() {
    return !!+(localStorage.getItem("skippedDocument") || false);
  }
  wasSkippedBiometric() {
    return !!+(localStorage.getItem("skippedBiometric") || false);
  }
  static #_ = this.ɵfac = function SmartEnrollService_Factory(t) {
    return new (t || SmartEnrollService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_ngneat_transloco__WEBPACK_IMPORTED_MODULE_2__.TranslocoService));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
    token: SmartEnrollService,
    factory: SmartEnrollService.ɵfac,
    providedIn: "root"
  });
}


/***/ }),

/***/ 12077:
/*!****************************************************!*\
  !*** ./src/app/modules/auth/verify/verify-flow.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEFAULT_ARCFACE_COMPARE_MIN_SCORE: () => (/* binding */ DEFAULT_ARCFACE_COMPARE_MIN_SCORE),
/* harmony export */   MAX_DOCUMENT_FACE_RETAKES: () => (/* binding */ MAX_DOCUMENT_FACE_RETAKES),
/* harmony export */   attemptsRemaining: () => (/* binding */ attemptsRemaining),
/* harmony export */   calibrateArcFaceCompareThreshold: () => (/* binding */ calibrateArcFaceCompareThreshold),
/* harmony export */   cameraStepsAhead: () => (/* binding */ cameraStepsAhead),
/* harmony export */   canSkipIdentity: () => (/* binding */ canSkipIdentity),
/* harmony export */   completionStatus: () => (/* binding */ completionStatus),
/* harmony export */   contactScreens: () => (/* binding */ contactScreens),
/* harmony export */   documentNeedsBack: () => (/* binding */ documentNeedsBack),
/* harmony export */   documentStepStillPending: () => (/* binding */ documentStepStillPending),
/* harmony export */   enrollmentClientFrom: () => (/* binding */ enrollmentClientFrom),
/* harmony export */   finalScreen: () => (/* binding */ finalScreen),
/* harmony export */   hasContactBlock: () => (/* binding */ hasContactBlock),
/* harmony export */   isContactOnlyFlow: () => (/* binding */ isContactOnlyFlow),
/* harmony export */   isTerminalStatus: () => (/* binding */ isTerminalStatus),
/* harmony export */   needsEmailCode: () => (/* binding */ needsEmailCode),
/* harmony export */   needsPhoneCode: () => (/* binding */ needsPhoneCode),
/* harmony export */   nextAfterCapture: () => (/* binding */ nextAfterCapture),
/* harmony export */   progressIndex: () => (/* binding */ progressIndex),
/* harmony export */   progressSegments: () => (/* binding */ progressSegments),
/* harmony export */   resolveHandoffPhase: () => (/* binding */ resolveHandoffPhase),
/* harmony export */   resumeScreen: () => (/* binding */ resumeScreen),
/* harmony export */   shouldHoldOnboardingBridgeRedirect: () => (/* binding */ shouldHoldOnboardingBridgeRedirect),
/* harmony export */   shouldRetakeForMissingDocumentFace: () => (/* binding */ shouldRetakeForMissingDocumentFace)
/* harmony export */ });
const TERMINAL = new Set(["COMPLETED", "FAILED", "COMPLETED_WITHOUT_KYC", "NEEDS_MANUAL_VERIFICATION", "EXPIRED"]);
const IN_PROGRESS_STEPS = new Set(["signUpForm", "instructions", "document", "liveness"]);
const DEFAULT_ARCFACE_COMPARE_MIN_SCORE = 0.7;
/**
 * Calibrate legacy OpenCV thresholds (> 0.75..0.95) into native ArcFace cosine thresholds (0.65..0.75).
 * Matches `verifik-backend/Repositories/OpenCV/helpers/compare-threshold.helper.js`.
 */
const calibrateArcFaceCompareThreshold = (value, fallback = DEFAULT_ARCFACE_COMPARE_MIN_SCORE) => {
  if (value === undefined || value === null || value === "") return fallback;
  const num = Number(value);
  if (!Number.isFinite(num) || num <= 0) return fallback;
  const numeric = num > 1 && num <= 100 ? num / 100 : num;
  if (numeric <= 0.75) {
    return Math.max(0.6, Math.min(0.75, numeric));
  }
  if (numeric <= 0.85) {
    const mapped = 0.65 + (Math.max(0.8, numeric) - 0.8) / 0.05 * 0.05;
    return Math.max(0.65, Math.min(0.7, Number(mapped.toFixed(4))));
  }
  if (numeric <= 0.95) {
    const mapped = 0.7 + (numeric - 0.85) / 0.1 * 0.05;
    return Math.max(0.7, Math.min(0.75, Number(mapped.toFixed(4))));
  }
  return Math.min(0.95, numeric);
};
/** Document or liveness capture stored on the registration (documentValidation / biometricValidation). */
const hasKycEvidence = evidence => Boolean(evidence?.hasDocument || evidence?.hasBiometric);
const enrollmentClientFrom = value => value === "v2" ? "v2" : "legacy";
/** V1 and the setup preview collect name, email, phone and terms on a single sign-up screen, so v2 does the same. */
const contactScreens = settings => settings.fullName || settings.firstName || settings.lastName || settings.email || settings.phone || settings.showTerms || settings.showPrivacy || Boolean(settings.additionalFields?.length) ? ["signup"] : [];
const hasContactBlock = settings => contactScreens(settings).length > 0;
const needsEmailCode = (settings, validated) => Boolean(settings.email && settings.emailGateway && settings.emailGateway !== "none" && !validated);
const needsPhoneCode = (settings, validated) => Boolean(settings.phone && settings.phoneGateway && settings.phoneGateway !== "none" && !validated);
const cameraStepsAhead = settings => settings.document !== "skip" || settings.liveness !== "skip";
const isContactOnlyFlow = settings => Boolean(settings && settings.document === "skip" && settings.liveness === "skip");
const canSkipIdentity = settings => Boolean(settings && settings.document !== "mandatory" && settings.liveness !== "mandatory" && (settings.document === "optional" || settings.liveness === "optional"));
const documentNeedsBack = (category, requiresBackSide) => {
  if (typeof requiresBackSide === "boolean") return requiresBackSide;
  return category === "government_id" || category === "license" || category === "id" || category === "driving_license";
};
const attemptsRemaining = (maxAttempts, failedCount) => Math.max(0, (maxAttempts || 3) - (failedCount || 0));
/**
 * The face compare needs the portrait printed on the front of the ID. The API refuses the compare (404
 * face_or_faceDocument_not_found) when the front scan arrives without it, and the registration ends in manual review
 * or FAILED. When the crop could not be produced, ask for one retake before sending the scan without it.
 */
const MAX_DOCUMENT_FACE_RETAKES = 1;
const shouldRetakeForMissingDocumentFace = input => {
  if (input.side !== "front" || input.hasFace) return false;
  // Never turn a missing crop into a failed verification: the last allowed attempt is always sent.
  if (input.attemptsLeft <= 1) return false;
  return input.retakesUsed < MAX_DOCUMENT_FACE_RETAKES;
};
const isTerminalStatus = (status, currentStep, evidence) => {
  if (currentStep === "skipKYC") return true;
  // resumeKYC can report "end" for optional document and liveness steps that were never
  // captured. That step is finished only when the registration holds KYC evidence.
  if (currentStep === "end" && hasKycEvidence(evidence)) return true;
  if (status === "NEEDS_MANUAL_VERIFICATION" && currentStep && IN_PROGRESS_STEPS.has(currentStep)) {
    return false;
  }
  return TERMINAL.has(status || "");
};
/**
 * Resumed KYC (`requireKyc`) reopens an in-progress signup on the document step.
 * An earlier liveness pass is not enough to finish that step.
 */
const resumeNeedsDocument = input => Boolean(input.requireKyc) && input.documentStep !== "skip" && (input.currentStep === "document" || !input.hasDocument || Boolean(input.documentFailed));
const resumeScreen = input => {
  const evidence = {
    hasBiometric: input.hasBiometric,
    hasDocument: input.hasDocument
  };
  const documentStillRequired = resumeNeedsDocument(input);
  // currentStep "end" plus a stored biometric is terminal. Drop that evidence while the
  // resumed registration still owes a document, so liveness alone cannot skip it.
  const evidenceForTerminal = documentStillRequired ? {
    hasBiometric: false,
    hasDocument: false
  } : evidence;
  if (isTerminalStatus(input.status, input.currentStep, evidenceForTerminal) || input.hasBiometric && !documentStillRequired) {
    return "submitted";
  }
  if (input.emailNeeded) return "emailCode";
  if (input.phoneNeeded) return "phoneCode";
  if (input.documentStep === "skip" && input.livenessStep === "skip") return "submitted";
  if (input.documentFailed) return "retry";
  if (input.hasDocument && input.documentMismatch) return "ocrReview";
  if (input.hasDocument && input.needsBack && !input.hasBack) return "flip";
  if (!input.requireKyc && !input.handoff && !input.hasDocument && !input.hasBiometric && canSkipIdentity({
    document: input.documentStep,
    liveness: input.livenessStep
  })) {
    return "kycPrompt";
  }
  const startedCapture = input.currentStep === "instructions" || input.currentStep === "document" || input.currentStep === "liveness" || Boolean(input.handoff) || input.hasDocument;
  if (startedCapture && input.documentStep !== "skip" && !input.hasDocument) return "ready";
  if (input.hasDocument && input.currentStep === "document") return "ocrReview";
  if (input.hasDocument && input.livenessStep !== "skip") return "selfieIntro";
  if (startedCapture && input.documentStep === "skip" && input.livenessStep !== "skip") return "selfieIntro";
  if (input.hasDocument && input.livenessStep === "skip") return "submitted";
  return "consent";
};
const FINISHED_REGISTRATION_STATUSES = new Set(["COMPLETED", "FAILED", "COMPLETED_WITHOUT_KYC", "EXPIRED"]);
/**
 * True while a resumed KYC still owes a document. The in-progress registration JWT must
 * not be sent to the smart-agent bridge: project-login answers 404 AppRegistration_not_found.
 */
const documentStepStillPending = input => {
  if (!input.requireKyc) return false;
  if (!input.documentStep || input.documentStep === "skip") return false;
  if (FINISHED_REGISTRATION_STATUSES.has(input.status || "")) return false;
  if (input.status === "NEEDS_MANUAL_VERIFICATION" && input.currentStep !== "document") return false;
  if (input.documentFailed) return true;
  if (input.currentStep === "document") return true;
  return !input.hasDocument;
};
const shouldHoldOnboardingBridgeRedirect = input => input.unfinishedRegistrationToken && documentStepStillPending(input);
const resolveHandoffPhase = input => {
  if (isTerminalStatus(input.status, input.currentStep, {
    hasBiometric: Boolean(input.hasBiometric),
    hasDocument: Boolean(input.hasDocument)
  }) || input.hasBiometric) {
    return "completed";
  }
  if (input.currentStep === "liveness" || input.hasDocument) {
    return "liveness";
  }
  if (input.currentStep === "document") {
    return "document";
  }
  return "qr";
};
const completionStatus = input => {
  if (input.documentSkipped && input.livenessSkipped) return "COMPLETED_WITHOUT_KYC";
  if (input.hasCompare) {
    if (input.comparePassed === false) return "FAILED";
    if (input.comparePassed == null && (input.compareScore || 0) < input.compareMinScore) return "FAILED";
  }
  if (!input.livenessSkipped) {
    if (input.livenessStatus === "failed") return "FAILED";
    if (input.livenessStatus !== "validated" && (input.livenessScore || 0) < input.livenessMinScore) return "FAILED";
  }
  return "COMPLETED";
};
const progressSegments = (hasContact, hasDocument = true, hasLiveness = true) => {
  if (!hasDocument && !hasLiveness) {
    return hasContact ? ["contact", "verify", "done"] : ["done"];
  }
  const segments = [];
  if (hasContact) segments.push("contact");
  segments.push("consent");
  if (hasDocument) segments.push("document");
  if (hasLiveness) segments.push("selfie");
  segments.push("done");
  return segments;
};
const CONTACT_SCREENS = new Set(["signup", "name", "email", "phone", "agreements", "emailCode", "phoneCode"]);
const OTP_SCREENS = new Set(["emailCode", "phoneCode"]);
const CONSENT_SCREENS = new Set(["kycPrompt", "consent", "decline"]);
const DOCUMENT_SCREENS = new Set(["handoff", "ready", "front", "reviewFront", "flip", "back", "reviewBack", "ocrReview"]);
const SELFIE_SCREENS = new Set(["selfieIntro", "selfie", "retry"]);
const progressIndex = (screen, hasContact, hasDocument = true, hasLiveness = true) => {
  const segments = progressSegments(hasContact, hasDocument, hasLiveness);
  if (screen === "submitted" || screen === "humanId") return segments.length - 1;
  if (OTP_SCREENS.has(screen) && segments.includes("verify")) return segments.indexOf("verify");
  if (CONTACT_SCREENS.has(screen)) return Math.max(0, segments.indexOf("contact"));
  if (CONSENT_SCREENS.has(screen)) return segments.indexOf("consent");
  if (DOCUMENT_SCREENS.has(screen)) {
    const docIdx = segments.indexOf("document");
    return docIdx >= 0 ? docIdx : Math.max(0, segments.indexOf("selfie"));
  }
  if (SELFIE_SCREENS.has(screen)) return segments.indexOf("selfie");
  return 0;
};
/** Screen that closes the journey: the HumanID for HumanAuthn projects, the summary otherwise. */
const finalScreen = settings => settings?.humanAuthn ? "humanId" : "submitted";
const nextAfterCapture = (settings, skippedDocument) => {
  if (settings.liveness !== "skip" && !skippedDocument) return "selfieIntro";
  if (settings.liveness !== "skip") return "selfieIntro";
  return finalScreen(settings);
};

/***/ }),

/***/ 13543:
/*!******************************************************!*\
  !*** ./src/app/modules/demo/http-wrapper.service.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   HttpWrapperService: () => (/* binding */ HttpWrapperService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/common/http */ 21626);
/* harmony import */ var app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! app/core/services/app-registration-session.storage */ 31968);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 62087);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 12498);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 99437);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 18810);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 70980);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 17705);
/* harmony import */ var _auth_smart_enroll_smart_enroll_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../auth/smart-enroll/smart-enroll.service */ 95279);






class HttpWrapperService {
  get progress() {
    return !!this.tail.length;
  }
  constructor(_http, _smartEnrollService) {
    this._http = _http;
    this._smartEnrollService = _smartEnrollService;
    this.tail = [];
  }
  /**
   * send request
   * @param method - to determinate which function we will be using
   * @param url - url that we will requesting information
   * @param params - params that can go into the body or the query string param
   * @param options - headers or some other sort of params
   */
  // tslint:disable-next-line:typedef
  sendRequest(method, url, params = {}, options = {}) {
    method = method.toLocaleLowerCase();
    const authToken = localStorage.getItem("accessToken");
    const baseHeaders = {
      timeout: 20
    };
    if (authToken) {
      baseHeaders["Authorization"] = `Bearer ${authToken}`;
    }
    const {
      headers: optionHeaders,
      clientTimeoutMs,
      ...restOptions
    } = options || {};
    let headers = baseHeaders;
    if (optionHeaders instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpHeaders) {
      let merged = optionHeaders;
      for (const [key, value] of Object.entries(baseHeaders)) {
        if (!merged.has(key)) {
          merged = merged.set(key, String(value));
        }
      }
      headers = merged;
    } else if (optionHeaders && typeof optionHeaders === "object") {
      const merged = {
        ...baseHeaders
      };
      for (const [key, value] of Object.entries(optionHeaders)) {
        if (value !== undefined && value !== null && value !== "") {
          merged[key] = value;
        }
      }
      headers = merged;
    }
    const bounded = source => {
      const ms = Number(clientTimeoutMs);
      return Number.isFinite(ms) && ms > 0 ? source.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_3__.timeout)(ms)) : source;
    };
    switch (method) {
      case "get":
        return this.request(bounded(this._http.get(url, {
          params,
          headers,
          ...restOptions
        })));
      case "post":
        return this.request(bounded(this._http.post(url, params, {
          headers,
          ...restOptions
        })));
      case "put":
        return this.request(bounded(this._http.put(url, params, {
          headers,
          ...restOptions
        })));
      case "delete":
        return this.request(bounded(this._http.delete(url, {
          headers,
          ...restOptions
        })));
      default:
        throw "method not provided";
    }
  }
  request(a) {
    this.tail.push(a);
    return a.pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_4__.retry)(0), (0,rxjs__WEBPACK_IMPORTED_MODULE_5__.catchError)(error => {
      if (error instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpErrorResponse && error.status === 403 && (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_0__.shouldClearAppRegistrationSessionOnHttpForbidden)(error)) {
        (0,app_core_services_app_registration_session_storage__WEBPACK_IMPORTED_MODULE_0__.onHttpForbiddenClearAppRegistrationSession)(() => this._smartEnrollService.unsetLocalStorage());
      }
      return (0,rxjs__WEBPACK_IMPORTED_MODULE_6__.throwError)(() => error);
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.finalize)(() => {
      const index = this.tail.indexOf(a);
      this.tail.splice(index, 1);
    }));
  }
  static #_ = this.ɵfac = function HttpWrapperService_Factory(t) {
    return new (t || HttpWrapperService)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_2__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵinject"](_auth_smart_enroll_smart_enroll_service__WEBPACK_IMPORTED_MODULE_1__.SmartEnrollService));
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineInjectable"]({
    token: HttpWrapperService,
    factory: HttpWrapperService.ɵfac,
    providedIn: "root"
  });
}


/***/ }),

/***/ 62087:
/*!******************************************************************!*\
  !*** ./node_modules/rxjs/dist/esm/internal/operators/timeout.js ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TimeoutError: () => (/* binding */ TimeoutError),
/* harmony export */   timeout: () => (/* binding */ timeout)
/* harmony export */ });
/* harmony import */ var _scheduler_async__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../scheduler/async */ 43236);
/* harmony import */ var _util_isDate__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../util/isDate */ 28211);
/* harmony import */ var _util_lift__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../util/lift */ 39974);
/* harmony import */ var _observable_innerFrom__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../observable/innerFrom */ 58750);
/* harmony import */ var _util_createErrorClass__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../util/createErrorClass */ 81853);
/* harmony import */ var _OperatorSubscriber__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./OperatorSubscriber */ 54360);
/* harmony import */ var _util_executeSchedule__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../util/executeSchedule */ 45225);







const TimeoutError = (0,_util_createErrorClass__WEBPACK_IMPORTED_MODULE_0__.createErrorClass)(_super => function TimeoutErrorImpl(info = null) {
  _super(this);
  this.message = 'Timeout has occurred';
  this.name = 'TimeoutError';
  this.info = info;
});
function timeout(config, schedulerArg) {
  const {
    first,
    each,
    with: _with = timeoutErrorFactory,
    scheduler = schedulerArg !== null && schedulerArg !== void 0 ? schedulerArg : _scheduler_async__WEBPACK_IMPORTED_MODULE_1__.asyncScheduler,
    meta = null
  } = (0,_util_isDate__WEBPACK_IMPORTED_MODULE_2__.isValidDate)(config) ? {
    first: config
  } : typeof config === 'number' ? {
    each: config
  } : config;
  if (first == null && each == null) {
    throw new TypeError('No timeout provided.');
  }
  return (0,_util_lift__WEBPACK_IMPORTED_MODULE_3__.operate)((source, subscriber) => {
    let originalSourceSubscription;
    let timerSubscription;
    let lastValue = null;
    let seen = 0;
    const startTimer = delay => {
      timerSubscription = (0,_util_executeSchedule__WEBPACK_IMPORTED_MODULE_4__.executeSchedule)(subscriber, scheduler, () => {
        try {
          originalSourceSubscription.unsubscribe();
          (0,_observable_innerFrom__WEBPACK_IMPORTED_MODULE_5__.innerFrom)(_with({
            meta,
            lastValue,
            seen
          })).subscribe(subscriber);
        } catch (err) {
          subscriber.error(err);
        }
      }, delay);
    };
    originalSourceSubscription = source.subscribe((0,_OperatorSubscriber__WEBPACK_IMPORTED_MODULE_6__.createOperatorSubscriber)(subscriber, value => {
      timerSubscription === null || timerSubscription === void 0 ? void 0 : timerSubscription.unsubscribe();
      seen++;
      subscriber.next(lastValue = value);
      each > 0 && startTimer(each);
    }, undefined, undefined, () => {
      if (!(timerSubscription === null || timerSubscription === void 0 ? void 0 : timerSubscription.closed)) {
        timerSubscription === null || timerSubscription === void 0 ? void 0 : timerSubscription.unsubscribe();
      }
      lastValue = null;
    }));
    !seen && startTimer(first != null ? typeof first === 'number' ? first : +first - scheduler.now() : each);
  });
}
function timeoutErrorFactory(info) {
  throw new TimeoutError(info);
}
//# sourceMappingURL=timeout.js.map

/***/ })

}]);