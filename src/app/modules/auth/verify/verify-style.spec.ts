import {
	contrastRatio,
	isPaleMutedCta,
	parseVerifyStyle,
	resolveAccessibleTextColor,
	resolveBrandAccent,
	resolveBrandCta,
	resolveBrandCtaShadow,
	resolveSegmentOnText,
	resolveVerifyStyle,
	VERIFY_STYLE_COLOR_DEFAULTS,
	VERIFY_STYLES,
	VerifyStyleId,
	WCAG_AA_MIN_CONTRAST,
} from "./verify-style";
import { ProjectFlow, verifyStyleFrom, VERIFY_STYLE_IDS } from "../../../core/classes/project-flow.class";
import { Project } from "../../../core/classes/project.class";

describe("verify-style", () => {
	it("parses only a through f", () => {
		expect(parseVerifyStyle("a")).toBe("a");
		expect(parseVerifyStyle(" F ")).toBe("f");
		expect(parseVerifyStyle(null)).toBeNull();
		expect(parseVerifyStyle("")).toBeNull();
		expect(parseVerifyStyle("g")).toBeNull();
	});

	it("lets the query preview override a saved style", () => {
		expect(resolveVerifyStyle("c", "b", "v2")).toBe("c");
		expect(resolveVerifyStyle("f", undefined, "legacy")).toBe("f");
	});

	it("uses the saved style for v2 and falls back to a without inventing one", () => {
		expect(resolveVerifyStyle(null, "d", "v2")).toBe("d");
		expect(resolveVerifyStyle(null, null, "v2")).toBe("a");
		expect(resolveVerifyStyle(undefined, "d", "legacy")).toBe("a");
		expect(resolveVerifyStyle(undefined, "d", undefined)).toBe("a");
	});

	it("maps all 6 styles (a through f) and defaults invalid or omitted values to a", () => {
		const styles: Array<"a" | "b" | "c" | "d" | "e" | "f"> = ["a", "b", "c", "d", "e", "f"];
		for (const style of styles) {
			expect(resolveVerifyStyle(null, style, "v2")).toBe(style);
			expect(resolveVerifyStyle(undefined, style, "v2")).toBe(style);
		}

		// Invalid values default to 'a'
		expect(resolveVerifyStyle(null, "g", "v2")).toBe("a");
		expect(resolveVerifyStyle(null, "unknown", "v2")).toBe("a");
		expect(resolveVerifyStyle(null, "", "v2")).toBe("a");
		expect(resolveVerifyStyle(null, 123, "v2")).toBe("a");
		expect(resolveVerifyStyle(null, null, "v2")).toBe("a");
		expect(resolveVerifyStyle(null, undefined, "v2")).toBe("a");

		// Non-v2 enrollment clients always default to 'a' unless preview is provided
		for (const style of styles) {
			expect(resolveVerifyStyle(null, style, "legacy")).toBe("a");
			expect(resolveVerifyStyle(null, style, undefined)).toBe("a");
			expect(resolveVerifyStyle(style, style, "legacy")).toBe(style);
		}
	});

	it("defensively resolves verifyStyleFrom from nested onboardingSettings and root object", () => {
		expect(VERIFY_STYLE_IDS).toEqual(["a", "b", "c", "d", "e", "f"]);

		// Nested in onboardingSettings
		expect(verifyStyleFrom({ onboardingSettings: { verifyStyle: "a" } })).toBe("a");
		expect(verifyStyleFrom({ onboardingSettings: { verifyStyle: " B " } })).toBe("b");

		// Root level
		expect(verifyStyleFrom({ verifyStyle: "c" })).toBe("c");
		expect(verifyStyleFrom({ verifyStyle: " F " })).toBe("f");

		// Nested priority over root
		expect(verifyStyleFrom({ onboardingSettings: { verifyStyle: "d" }, verifyStyle: "e" })).toBe("d");

		// Fallback to root when nested is invalid or empty
		expect(verifyStyleFrom({ onboardingSettings: { verifyStyle: "invalid" }, verifyStyle: "e" })).toBe("e");
		expect(verifyStyleFrom({ onboardingSettings: { verifyStyle: "" }, verifyStyle: "b" })).toBe("b");

		// Invalid or omitted values return undefined
		expect(verifyStyleFrom({})).toBe(undefined);
		expect(verifyStyleFrom(null)).toBe(undefined);
		expect(verifyStyleFrom(undefined)).toBe(undefined);
		expect(verifyStyleFrom({ verifyStyle: "z" })).toBe(undefined);
		expect(verifyStyleFrom({ onboardingSettings: { verifyStyle: "xyz" } })).toBe(undefined);
	});

	it("exposes verifyStyle on ProjectFlow.onboardingSettings getter", () => {
		// Nested onboardingSettings verifyStyle
		const flowNested = new ProjectFlow({
			client: "test-client",
			target: "personal",
			type: "onboarding",
			version: 3,
			onboardingSettings: {
				enrollmentClient: "v2",
				verifyStyle: "c",
			},
		} as any);

		expect(flowNested.verifyStyle).toBe("c");
		expect(flowNested.onboardingSettings.verifyStyle).toBe("c");
		expect(flowNested.onboardingSettings.enrollmentClient).toBe("v2");
		expect(resolveVerifyStyle(null, flowNested.onboardingSettings.verifyStyle, flowNested.enrollmentClient)).toBe("c");

		// Root level verifyStyle
		const flowRoot = new ProjectFlow({
			client: "test-client",
			target: "personal",
			type: "onboarding",
			version: 3,
			enrollmentClient: "v2",
			verifyStyle: "e",
		} as any);

		expect(flowRoot.verifyStyle).toBe("e");
		expect(flowRoot.onboardingSettings.verifyStyle).toBe("e");
		expect(resolveVerifyStyle(null, flowRoot.onboardingSettings.verifyStyle, flowRoot.enrollmentClient)).toBe("e");

		// Unset verifyStyle
		const flowDefault = new ProjectFlow({
			client: "test-client",
			target: "personal",
			type: "onboarding",
			version: 3,
			onboardingSettings: {
				enrollmentClient: "v2",
			},
		} as any);

		expect(flowDefault.verifyStyle).toBe(undefined);
		expect(flowDefault.onboardingSettings.verifyStyle).toBe(undefined);
		expect(resolveVerifyStyle(null, flowDefault.onboardingSettings.verifyStyle, flowDefault.enrollmentClient)).toBe("a");
	});

	it("keeps card headlines inside 32–40px", () => {
		expect(Object.keys(VERIFY_STYLES)).toEqual(["a", "b", "c", "d", "e", "f"]);
		for (const style of Object.values(VERIFY_STYLES)) {
			const size = Number.parseInt(style.variables["--style-headline"], 10);

			expect(size).toBeGreaterThanOrEqual(32);
			expect(size).toBeLessThanOrEqual(40);
		}
		expect(VERIFY_STYLES.a.variables["--style-display-weight"]).toBe("900");
		expect(VERIFY_STYLES.b.variables["--style-display-transform"]).toBe("uppercase");
		expect(VERIFY_STYLES.c.variables["--style-headline"]).toBe("32px");
		expect(VERIFY_STYLES.f.variables["--style-cta"]).toBe("#adff02");
	});

	it("keeps style accents, segment tab text, and CTA shadows isolated across styles A-F", () => {
		// Light/neon CTA colors must NOT bleed into text/secondary buttons on light cards
		expect(resolveBrandAccent("a", VERIFY_STYLE_COLOR_DEFAULTS.a.buttonColor)).toBeNull();
		expect(resolveBrandAccent("e", VERIFY_STYLE_COLOR_DEFAULTS.e.buttonColor)).toBeNull();
		expect(resolveBrandAccent("f", VERIFY_STYLE_COLOR_DEFAULTS.f.buttonColor)).toBeNull();

		// High-contrast custom accent is allowed
		expect(resolveBrandAccent("a", "#163300")).toBe("#163300");
		expect(resolveBrandAccent("c", "#000000")).toBe("#000000");
		expect(resolveBrandAccent("d", "#1c6cff")).toBe("#1c6cff");

		// Dark active tabs (B, D) and curated styles (A, E, F) preserve native --style-segment-on-text
		expect(resolveSegmentOnText("b", "#000000")).toBeNull();
		expect(resolveSegmentOnText("d", "#1c6cff")).toBeNull();
		expect(resolveSegmentOnText("a", "#000000")).toBeNull();
		expect(resolveSegmentOnText("e", "#151581")).toBeNull();
		expect(resolveSegmentOnText("f", "#000000")).toBeNull();
		// Only Style C overrides active tab text for high-contrast custom accents
		expect(resolveSegmentOnText("c", "#000000")).toBe("#000000");

		// Custom CTA shadow is scoped to Style C non-default buttons
		expect(resolveBrandCtaShadow("c", "#0d111b")).toBeNull();
		expect(resolveBrandCtaShadow("c", "#2642ff")).not.toBeNull();
		expect(resolveBrandCtaShadow("a", "#163300")).toBeNull();
		expect(resolveBrandCtaShadow("b", "#000000")).toBeNull();
		expect(resolveBrandCtaShadow("d", "#1c6cff")).toBeNull();
		expect(resolveBrandCtaShadow("f", "#000000")).toBeNull();
	});

	it("ensures every style default CTA meets WCAG AA contrast (>= 4.5:1)", () => {
		const styleIds: VerifyStyleId[] = ["a", "b", "c", "d", "e", "f"];
		for (const id of styleIds) {
			const vars = VERIFY_STYLES[id].variables;
			const ratio = contrastRatio(vars["--style-cta-text"], vars["--style-cta"]);
			expect(ratio).not.toBeNull();
			expect(ratio!).toBeGreaterThanOrEqual(WCAG_AA_MIN_CONTRAST);
		}
	});

	it("rejects legacy pale #B2BDD3 and washed-out grey CTAs so active buttons never look disabled", () => {
		expect(isPaleMutedCta("a", "#B2BDD3")).toBeTrue();
		expect(isPaleMutedCta("d", "#b2bdd3")).toBeTrue();
		expect(isPaleMutedCta("a", "#cbd5e1")).toBeTrue();
		expect(isPaleMutedCta("a", "#e5e7eb")).toBeTrue();
		expect(isPaleMutedCta("a", "#ffffff")).toBeTrue();

		// Vibrant saturated fills and Style E bordered white CTA are preserved
		expect(isPaleMutedCta("a", "#9fe870")).toBeFalse();
		expect(isPaleMutedCta("f", "#adff02")).toBeFalse();
		expect(isPaleMutedCta("e", "#ffffff")).toBeFalse();
		expect(isPaleMutedCta("a", "#3f3f46")).toBeFalse();

		// Pale CTAs fall back to style defaults (null) rather than rendering low-contrast pale pills
		expect(resolveBrandCta("a", "#B2BDD3", "#FFFFFF")).toEqual({ background: null, text: null });
		expect(resolveBrandCta("a", "#cbd5e1", "#ffffff")).toEqual({ background: null, text: null });
		expect(resolveBrandCta("a", undefined, undefined)).toEqual({ background: null, text: null });
	});

	it("always resolves a WCAG AA (>= 4.5:1) CTA text color for any custom button background", () => {
		const cases: Array<[VerifyStyleId, string, string | undefined]> = [
			["a", "#9fe870", "#ffffff"], // white on lime fails -> picks readable dark text
			["a", "#facc15", "#ffffff"], // white on yellow fails -> picks dark text
			["a", "#38bdf8", "#ffffff"], // white on sky blue fails -> picks dark text
			["c", "#ff0055", "#ffffff"], // white on magenta fails -> picks dark text
			["a", "#808080", "#ffffff"], // mid-grey boundary -> picks black/white >= 4.5:1
			["b", "#111111", "#222222"], // dark on dark fails -> picks white
			["d", "#1c6cff", "#ffffff"], // valid blue + white preserved
			["e", "#ffffff", "#151581"], // Style E bordered white + indigo preserved
			["a", "#3f3f46", "#ffffff"], // dark zinc + white preserved
		];

		for (const [styleId, bg, fg] of cases) {
			const resolved = resolveBrandCta(styleId, bg, fg);
			expect(resolved.background).toBe(bg);
			expect(resolved.text).not.toBeNull();
			const ratio = contrastRatio(resolved.text, resolved.background);
			expect(ratio).not.toBeNull();
			expect(ratio!).toBeGreaterThanOrEqual(WCAG_AA_MIN_CONTRAST);
		}

		// Accessible text resolver guarantees >= 4.5:1 for mid-luminance colors too
		const midColor = "#767676";
		const midText = resolveAccessibleTextColor(midColor, "#888888");
		expect(contrastRatio(midText, midColor)!).toBeGreaterThanOrEqual(WCAG_AA_MIN_CONTRAST);
	});

	it("sanitizes legacy pale #B2BDD3 and low-contrast buttonTextColor in Project branding migration", () => {
		const legacyPale = new Project({
			_id: "proj-1",
			name: "Legacy",
			client: "c1",
			currentStep: 1,
			lastStep: 3,
			status: "active",
			target: "personal",
			branding: {
				backgroundColor: "#01236D",
				buttonColor: "#B2BDD3",
				buttonTextColor: "#FFFFFF",
			},
			dataProtection: {},
		} as any);

		expect(legacyPale.branding.buttonColor?.toLowerCase()).not.toBe("#b2bdd3");
		expect(contrastRatio(legacyPale.branding.buttonTextColor, legacyPale.branding.buttonColor)!).toBeGreaterThanOrEqual(
			WCAG_AA_MIN_CONTRAST
		);

		const lightBtnNoText = new Project({
			_id: "proj-2",
			name: "LightBtn",
			client: "c1",
			currentStep: 1,
			lastStep: 3,
			status: "active",
			target: "personal",
			branding: {
				backgroundColor: "#ffffff",
				buttonColor: "#9fe870",
			},
			dataProtection: {},
		} as any);

		expect(lightBtnNoText.branding.buttonColor).toBe("#9fe870");
		expect(contrastRatio(lightBtnNoText.branding.buttonTextColor, lightBtnNoText.branding.buttonColor)!).toBeGreaterThanOrEqual(
			WCAG_AA_MIN_CONTRAST
		);
	});
});

