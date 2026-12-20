"use strict";
(self["webpackChunkfuse"] = self["webpackChunkfuse"] || []).push([["default-src_app_core_services_app_service_ts"],{

/***/ 69915:
/*!**********************************************!*\
  !*** ./src/app/core/services/app.service.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppService: () => (/* binding */ AppService)
/* harmony export */ });
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 84412);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 17705);


class AppService {
  constructor() {
    this.originalTheme = null;
    this._geoLocation = new rxjs__WEBPACK_IMPORTED_MODULE_0__.BehaviorSubject(null);
    /**
     * Handle successful geolocation
     */
    this.showPosition = position => {
      if (!this._geoLocation || !position?.coords) return;
      const lat = position.coords.latitude;
      const lng = position.coords.longitude;
      localStorage.setItem("lat", lat.toString());
      localStorage.setItem("lng", lng.toString());
      this._geoLocation.next({
        lat,
        lng
      });
    };
    /**
     * Handle geolocation error
     */
    this.showGeolocationError = error => {
      console.error("Geolocation error:", error);
      localStorage.setItem("locationError", error.message);
    };
  }
  /**
   * Get geolocation observable
   */
  get geoLocation$() {
    return this._geoLocation.asObservable();
  }
  /**
   * Update CSS variables for the custom theme
   */
  _updateCustomThemeVariables(branding) {
    const root = document.documentElement;
    // Generate color palette from buttonColor
    const primaryColor = branding.buttonColor || "#4f46e5";
    const accentColor = branding.titleColor || "#ff4081";
    const warnColor = "#f44336";
    // Generate primary color variants
    const primaryPalette = this.generateColorPalette(primaryColor);
    const accentPalette = this.generateColorPalette(accentColor);
    const warnPalette = this.generateColorPalette(warnColor);
    // Update primary color variables
    Object.keys(primaryPalette).forEach(key => {
      if (key !== "contrast") {
        root.style.setProperty(`--custom-verifik-primary-${key}`, primaryPalette[key]);
        if (primaryPalette.contrast && primaryPalette.contrast[key]) {
          root.style.setProperty(`--custom-verifik-primary-contrast-${key}`, primaryPalette.contrast[key]);
        }
      }
    });
    // Update accent color variables
    Object.keys(accentPalette).forEach(key => {
      if (key !== "contrast") {
        root.style.setProperty(`--custom-verifik-accent-${key}`, accentPalette[key]);
        if (accentPalette.contrast && accentPalette.contrast[key]) {
          root.style.setProperty(`--custom-verifik-accent-contrast-${key}`, accentPalette.contrast[key]);
        }
      }
    });
    // Update warn color variables
    Object.keys(warnPalette).forEach(key => {
      if (key !== "contrast") {
        root.style.setProperty(`--custom-verifik-warn-${key}`, warnPalette[key]);
        if (warnPalette.contrast && warnPalette.contrast[key]) {
          root.style.setProperty(`--custom-verifik-warn-contrast-${key}`, warnPalette.contrast[key]);
        }
      }
    });
    // Update main color variables
    root.style.setProperty("--custom-verifik-primary", primaryColor);
    root.style.setProperty("--custom-verifik-accent", accentColor);
    root.style.setProperty("--custom-verifik-warn", warnColor);
    // Update contrast variables
    root.style.setProperty("--custom-verifik-primary-contrast", primaryPalette.contrast?.DEFAULT || "#FFFFFF");
    root.style.setProperty("--custom-verifik-accent-contrast", accentPalette.contrast?.DEFAULT || "#FFFFFF");
    root.style.setProperty("--custom-verifik-warn-contrast", warnPalette.contrast?.DEFAULT || "#FFFFFF");
    root.style.setProperty("--custom-verifik-background", branding.backgroundColor || "#FFFFFF");
    root.style.setProperty("--custom-theme-background-color", branding.backgroundColor || "#FFFFFF");
    root.style.setProperty("--custom-verifik-text-color", branding.textColor || "#181818");
    root.style.setProperty("--custom-verifik-title-color", branding.titleColor || "#181818");
    root.style.setProperty("--custom-verifik-button-color", branding.buttonColor || "#181818");
    root.style.setProperty("--custom-verifik-button-text-color", branding.buttonTextColor || "#FFFFFF");
  }
  /**
   * Generate a color palette from a base color
   */
  generateColorPalette(baseColor) {
    const hex = this.ensureHexFormat(baseColor);
    const variants = this.generateColorVariants(hex);
    const contrast = this.generateContrastColors(variants);
    return {
      50: variants[50],
      100: variants[100],
      200: variants[200],
      300: variants[300],
      400: variants[400],
      500: variants[500],
      600: variants[600],
      700: variants[700],
      800: variants[800],
      900: variants[900],
      950: variants[950],
      DEFAULT: baseColor,
      contrast: {
        50: contrast[50],
        100: contrast[100],
        200: contrast[200],
        300: contrast[300],
        400: contrast[400],
        500: contrast[500],
        600: contrast[600],
        700: contrast[700],
        800: contrast[800],
        900: contrast[900],
        950: contrast[950],
        DEFAULT: contrast.DEFAULT
      }
    };
  }
  /**
   * Generate color variants for a palette
   */
  generateColorVariants(baseColor) {
    const rgb = this.hexToRgb(baseColor);
    if (!rgb) return {};
    return {
      50: this.adjustBrightness(baseColor, 0.95),
      100: this.adjustBrightness(baseColor, 0.9),
      200: this.adjustBrightness(baseColor, 0.8),
      300: this.adjustBrightness(baseColor, 0.7),
      400: this.adjustBrightness(baseColor, 0.6),
      500: baseColor,
      600: this.adjustBrightness(baseColor, 0.4),
      700: this.adjustBrightness(baseColor, 0.3),
      800: this.adjustBrightness(baseColor, 0.2),
      900: this.adjustBrightness(baseColor, 0.1),
      950: this.adjustBrightness(baseColor, 0.05)
    };
  }
  /**
   * Generate contrast colors for accessibility
   */
  generateContrastColors(variants) {
    const contrast = {};
    Object.keys(variants).forEach(key => {
      const color = variants[key];
      contrast[key] = this.getContrastColor(color);
    });
    return contrast;
  }
  _switchToCustomTheme() {
    // Remove existing theme classes
    document.body.classList.remove("theme-default", "theme-brand", "theme-teal", "theme-rose", "theme-purple", "theme-amber");
    // Add custom theme class
    document.body.classList.add("theme-custom");
  }
  _switchToTheme(themeName) {
    document.body.classList.remove("theme-default", "theme-brand", "theme-teal", "theme-rose", "theme-purple", "theme-amber", "theme-custom");
    document.body.classList.add(themeName);
  }
  _getCurrentTheme() {
    const themeClasses = ["theme-default", "theme-brand", "theme-teal", "theme-rose", "theme-purple", "theme-amber", "theme-custom"];
    for (const themeClass of themeClasses) {
      if (!document.body.classList.contains(themeClass)) continue;
      return themeClass;
    }
    return "theme-default";
  }
  applyDynamicTheming(project) {
    if (!project?.branding) {
      this.resetTheming();
      return;
    }
    if (!this.originalTheme) this.originalTheme = this._getCurrentTheme();
    this._updateCustomThemeVariables(project.branding);
    this._switchToCustomTheme();
  }
  resetTheming() {
    if (!this.originalTheme) return;
    this._switchToTheme(this.originalTheme);
    this.originalTheme = null;
  }
  getDeviceDetails(options = {
    requestGeolocation: true
  }) {
    // Get platform and browser information using modern detection
    const platformInfo = this._detectPlatformAndBrowser();
    // Get User-Agent Client Hints if available
    const userAgentData = this._getUserAgentClientHints();
    // Get network information if available
    const networkInfo = this._getNetworkInformation();
    // Get media preferences
    const mediaPreferences = this._getMediaPreferences();
    const details = {
      // Browser information
      userAgent: navigator.userAgent,
      language: navigator.language,
      languages: navigator.languages ? Array.from(navigator.languages) : [navigator.language],
      onLine: navigator.onLine,
      onlineStatus: navigator.onLine ? "Online" : "Offline",
      cookiesEnabled: navigator.cookieEnabled,
      javaEnabled: typeof navigator.javaEnabled === "function" ? navigator.javaEnabled() : false,
      // Screen and display
      screenResolution: `${screen.width} x ${screen.height}`,
      screenAvailableResolution: `${screen.availWidth} x ${screen.availHeight}`,
      colorDepth: screen.colorDepth,
      pixelDepth: screen.pixelDepth,
      devicePixelRatio: window.devicePixelRatio || 1,
      // Window dimensions
      innerWidth: window.innerWidth,
      innerHeight: window.innerHeight,
      outerWidth: window.outerWidth,
      outerHeight: window.outerHeight,
      // Hardware capabilities
      touchSupported: "ontouchstart" in window || navigator.maxTouchPoints > 0,
      maxTouchPoints: navigator.maxTouchPoints || 0,
      hardwareConcurrency: navigator.hardwareConcurrency || 1,
      deviceMemory: navigator.deviceMemory,
      // Network and connectivity
      geolocationSupported: "geolocation" in navigator,
      connectionEffectiveType: networkInfo.effectiveType,
      connectionDownlink: networkInfo.downlink,
      connectionRtt: networkInfo.rtt,
      // Platform detection
      operatingSystem: platformInfo.os,
      browserName: platformInfo.browser,
      browserVersion: platformInfo.version,
      isMobile: platformInfo.isMobile,
      isTablet: platformInfo.isTablet,
      isDesktop: platformInfo.isDesktop,
      // Privacy and preferences
      timezoneOffset: new Date().getTimezoneOffset(),
      prefersDarkMode: mediaPreferences.prefersDarkMode,
      prefersReducedMotion: mediaPreferences.prefersReducedMotion,
      // User-Agent Client Hints (when available)
      userAgentData: userAgentData
    };
    if (options.requestGeolocation !== false) {
      this.getLocation();
    }
    return details;
  }
  getLocation() {
    localStorage.removeItem("locationError");
    const lat = localStorage.getItem("lat");
    const lng = localStorage.getItem("lng");
    if (lat && lng) this._geoLocation.next({
      lat,
      lng
    });
    if (navigator.geolocation) {
      const isEdge = navigator.userAgent?.includes("Edg") || navigator.userAgent?.includes("Edge");
      if (isEdge) {
        // MicrosoftEdge bug: https://answers.microsoft.com/en-us/microsoftedge/forum/all/microsoft-edge-for-mac-is-not-able-to-get/7e27322b-7125-4f5f-90e0-3a9416d67cfe
        // Cannot retrieve location from Microsoft Edge browser on MacOS
        return;
      }
      navigator.geolocation.getCurrentPosition(this.showPosition, this.showGeolocationError);
    } else {
      console.info("Geolocation is not supported by this browser.");
    }
  }
  /**
   * Get User-Agent Client Hints data if available
   */
  _getUserAgentClientHints() {
    if ("userAgentData" in navigator) {
      const uaData = navigator.userAgentData;
      return {
        brands: uaData.brands || [],
        mobile: uaData.mobile || false,
        platform: uaData.platform || "Unknown"
      };
    }
    return undefined;
  }
  /**
   * Get network information if available
   */
  _getNetworkInformation() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection) {
      return {
        effectiveType: connection.effectiveType,
        downlink: connection.downlink,
        rtt: connection.rtt
      };
    }
    return {
      effectiveType: undefined,
      downlink: undefined,
      rtt: undefined
    };
  }
  /**
   * Get media preferences using modern CSS media queries
   */
  _getMediaPreferences() {
    return {
      prefersDarkMode: window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches,
      prefersReducedMotion: window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    };
  }
  /**
   * Detect platform and browser using modern user agent parsing
   */
  _detectPlatformAndBrowser() {
    const userAgent = navigator.userAgent.toLowerCase();
    // Operating System Detection
    let os = "Unknown";
    if (userAgent.includes("windows nt")) {
      os = "Windows";
    } else if (userAgent.includes("mac os x")) {
      os = "macOS";
    } else if (userAgent.includes("linux")) {
      os = "Linux";
    } else if (userAgent.includes("android")) {
      os = "Android";
    } else if (userAgent.includes("iphone") || userAgent.includes("ipad") || userAgent.includes("ipod")) {
      os = "iOS";
    }
    // Browser Detection
    let browser = "Unknown";
    let version = "Unknown";
    if (userAgent.includes("firefox/")) {
      browser = "Firefox";
      const match = userAgent.match(/firefox\/(\d+\.\d+)/);
      version = match ? match[1] : "Unknown";
    } else if (userAgent.includes("chrome/") && !userAgent.includes("edg/")) {
      browser = "Chrome";
      const match = userAgent.match(/chrome\/(\d+\.\d+)/);
      version = match ? match[1] : "Unknown";
    } else if (userAgent.includes("edg/")) {
      browser = "Edge";
      const match = userAgent.match(/edg\/(\d+\.\d+)/);
      version = match ? match[1] : "Unknown";
    } else if (userAgent.includes("safari/") && !userAgent.includes("chrome/")) {
      browser = "Safari";
      const match = userAgent.match(/version\/(\d+\.\d+)/);
      version = match ? match[1] : "Unknown";
    }
    // Device Type Detection
    const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
    const isTablet = /ipad|android(?!.*mobile)|tablet/i.test(userAgent);
    const isDesktop = !isMobile && !isTablet;
    return {
      os,
      browser,
      version,
      isMobile,
      isTablet,
      isDesktop
    };
  }
  // Utility methods
  ensureHexFormat(color) {
    if (color.startsWith("#")) return color;
    if (color.startsWith("rgb")) return this.rgbToHex(...this.parseRgb(color));
    return `#${color}`;
  }
  hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  }
  rgbToHex(r, g, b) {
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  }
  parseRgb(rgb) {
    const match = rgb.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (match) return [parseInt(match[1]), parseInt(match[2]), parseInt(match[3])];
    return [0, 0, 0];
  }
  getContrastColor(hexColor) {
    const rgb = this.hexToRgb(hexColor);
    if (!rgb) return "#000000";
    const {
      r,
      g,
      b
    } = rgb;
    const brightness = (r * 299 + g * 587 + b * 114) / 1000;
    return brightness > 128 ? "#000000" : "#ffffff";
  }
  adjustBrightness(hex, factor) {
    const rgb = this.hexToRgb(hex);
    if (!rgb) return hex;
    const {
      r,
      g,
      b
    } = rgb;
    const newR = Math.round(r + (255 - r) * factor);
    const newG = Math.round(g + (255 - g) * factor);
    const newB = Math.round(b + (255 - b) * factor);
    return this.rgbToHex(newR, newG, newB);
  }
  static #_ = this.ɵfac = function AppService_Factory(t) {
    return new (t || AppService)();
  };
  static #_2 = this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
    token: AppService,
    factory: AppService.ɵfac,
    providedIn: "root"
  });
}


/***/ })

}]);