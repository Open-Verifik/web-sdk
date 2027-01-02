import { Backdrop, BACKDROPS, backdropPalette, toHex, toTone } from "../backdrop/backdrop";
import { v4Palette } from "../verify-v4/v4-palette";
import type { VerifyView } from "./verify-shell.component";
import { contrastRatio, parseHexRgb, VERIFY_STYLE_COLOR_DEFAULTS, VerifyStyleId } from "./verify-style";

/** What a project can have beside its steps: the look's own drawing, its plain color, its picture, or a gradient. */
export type VerifyBackground = "scene" | "plain" | "picture" | Exclude<Backdrop, "solid">;

/** What is drawn on the background at each step. */
export type VerifyHero = "access" | "key" | "link" | "welcome" | "mail" | "message" | "consent" | "phone" | "ids" | "card" | "flip" | "reading" | "read" | "face" | "blurred" | "done" | "seal";

/**
 * Every project saved before this has "solid", which nobody chose for these pages. So that means nothing is chosen: the
 * project's picture if it has one, and if not the look's own drawing.
 */
export const verifyBackgroundOf = (saved: string | null | undefined, hasPicture: boolean): VerifyBackground => {
	if (saved === "scene" || saved === "plain") return saved;

	const gradient = BACKDROPS.find((backdrop) => backdrop === saved && backdrop !== "solid");

	return (gradient as VerifyBackground | undefined) || (hasPicture ? "picture" : "scene");
};

/**
 * The Classic sign-in has no gradients to choose: one that is saved there was chosen for the door. Drawn here, it would
 * cover every look with the same colors, so the look's own drawing or the project's picture stays.
 */
export const signInBackgroundOf = (saved: string | null | undefined, hasPicture: boolean): VerifyBackground =>
	verifyBackgroundOf(saved === "scene" || saved === "plain" ? saved : null, hasPicture);

const OWN: Record<VerifyStyleId, string[]> = {
	//  stage, text on it, two shades of the drawing, a line in it, what stands out, and the text on that
	a: ["#163300", "#ffffff", "#254a0b", "#254a0b", "#254a0b", "#9fe870", "#163300"],
	b: ["#000000", "#ffffff", "#262626", "#262626", "#262626", "#ffffff", "#000000"],
	c: ["#d9dde3", "#1e1e1e", "#e4e7ec", "#eef0f3", "#fbfbfb", "#0d111b", "#ffffff"],
	d: ["#030a18", "#ffffff", "#1f4a8f", "#122b56", "#1c6cff", "#5b9bff", "#030a18"],
	e: ["#dcdcf3", "#151581", "#eaeaf9", "#dcdcf3", "#a5a5dc", "#151581", "#ffffff"],
	f: ["#adff02", "#000000", "#000000", "#000000", "#000000", "#000000", "#adff02"],
};

/** The same drawing in the project's own color, when it isn't the one the look comes with. */
const inColor = (look: VerifyStyleId, color: string): string[] => {
	const [lightness, strength, hue] = toTone(color);
	const isSameAsLook = color.toLowerCase() === VERIFY_STYLE_COLOR_DEFAULTS[look].buttonColor;

	// Black, white and gray say nothing about how to color a drawing. Editorial and Paper have no color on purpose.
	if (isSameAsLook || strength < 0.03 || look === "b" || look === "c") return OWN[look];

	if (look === "a") {
		const ring = toHex([0.37, Math.min(strength, 0.1), hue]);

		return [toHex([0.29, Math.min(strength, 0.09), hue]), "#ffffff", ring, ring, ring, toHex([0.86, Math.min(strength, 0.17), hue]), toHex([0.24, Math.min(strength, 0.08), hue])];
	}
	if (look === "d") {
		return [
			toHex([0.15, Math.min(strength, 0.035), hue]),
			"#ffffff",
			toHex([0.42, Math.min(strength, 0.12), hue]),
			toHex([0.29, Math.min(strength, 0.08), hue]),
			toHex([0.6, strength, hue]),
			toHex([0.72, Math.min(strength, 0.15), hue]),
			toHex([0.15, 0.03, hue]),
		];
	}
	if (look === "e") {
		const ink = toHex([0.31, Math.min(strength, 0.16), hue]);
		const ground = toHex([0.91, Math.min(strength, 0.035), hue]);

		return [ground, ink, toHex([0.95, Math.min(strength, 0.02), hue]), ground, toHex([0.76, Math.min(strength, 0.08), hue]), ink, "#ffffff"];
	}

	const paint = toHex([Math.max(0.84, lightness), Math.max(strength, 0.14), hue]);

	return [paint, "#000000", "#000000", "#000000", "#000000", "#000000", paint];
};

/**
 * The background color a sign-in page chose for its artwork, or null. White is what every project starts with, and each
 * look comes with a color of its own, so neither is a choice.
 */
const chosenGround = (ground?: string | null): string | null => {
	const color = (ground || "").trim().toLowerCase();
	const isOwn = Object.values(VERIFY_STYLE_COLOR_DEFAULTS).some((own) => own.backgroundColor === color);

	return !parseHexRgb(color) || isOwn || /^#?(fff|ffffff)$/.test(color) ? null : color;
};

/** The drawing on that color: its lines are a shade of it, and what stands out is a deep or a light one. */
const onGround = (color: string): string[] => {
	const [lightness, strength, hue] = toTone(color);
	const isDark = (contrastRatio("#ffffff", color) ?? 0) >= 4.5;
	const shade = (by: number) => toHex([lightness + (isDark ? by : -by), Math.max(strength, Math.min(strength * 4, 0.05)), hue]);
	const deep = toHex([0.24, Math.min(strength * 4, 0.09), hue]);
	const light = toHex([0.9, Math.min(strength, 0.1), hue]);

	return isDark ? [color, "#ffffff", shade(0.14), shade(0.08), shade(0.2), light, deep] : [color, "#0c0a08", shade(0.08), shade(0.05), shade(0.12), deep, "#ffffff"];
};

/** A gradient needs a color to work with, and a pale one has hardly any. It keeps the hue. */
const gradientOf = (color: string): string => {
	const [lightness, strength, hue] = toTone(color);

	return toHex([Math.min(lightness, 0.8), lightness > 0.9 && strength > 0.004 ? Math.max(strength, 0.12) : strength, hue]);
};

/**
 * All the colors of the stage, for each background. They come from the button's color, except where the page has a color for
 * the background: with a `ground`, even an empty one, the button doesn't count.
 */
export const scenePalette = (
	background: VerifyBackground,
	look: VerifyStyleId,
	button?: string | null,
	buttonText?: string | null,
	ground?: string | null,
): Record<string, string> => {
	const named = ([stage, on, one, two, line, hot, onHot]: string[]) => ({
		"--sc-hot": hot,
		"--sc-line": line,
		"--sc-on": on,
		"--sc-on-hot": onHot,
		"--sc-one": one,
		"--sc-stage": stage,
		"--sc-two": two,
	});

	if (ground !== undefined && background !== "picture") {
		const chosen = chosenGround(ground);

		if (chosen && background === "scene") return named(onGround(chosen));
		if (chosen && background === "plain") {
			const [field, on] = onGround(chosen);

			return named([field, on, "", "", "", on, field]);
		}

		button = chosen ? gradientOf(chosen) : VERIFY_STYLE_COLOR_DEFAULTS[look].buttonColor;
		buttonText = chosen ? null : VERIFY_STYLE_COLOR_DEFAULTS[look].buttonTextColor;
	}

	if (background === "scene") return named(inColor(look, button || VERIFY_STYLE_COLOR_DEFAULTS[look].buttonColor));
	if (background === "picture") return named(["#14161a", "#ffffff", "", "", "", "#ffffff", "#14161a"]);

	const palette = v4Palette(button, buttonText);
	const field = palette["--field"];

	if (background === "plain") return named([field, palette["--on-field"], "", "", "", palette["--on-field"], field]);

	const colors = backdropPalette(background, palette);

	return { ...colors, ...named([`rgb(${colors["--bd-1"]})`, colors["--on"], "", "", "", colors["--btn"], colors["--btn-text"]]), "--field": field };
};

const HEROES: Partial<Record<VerifyView, VerifyHero>> = {
	signup: "welcome",
	emailCode: "mail",
	phoneCode: "message",
	kycPrompt: "consent",
	consent: "consent",
	decline: "consent",
	handoff: "phone",
	pick: "ids",
	front: "card",
	back: "card",
	reviewFront: "card",
	reviewBack: "card",
	flip: "flip",
	checking: "reading",
	ocrReview: "read",
	selfieIntro: "face",
	selfie: "face",
	humanId: "seal",
	submitted: "done",
};

/** Pages with nothing to show, such as an error, have the background alone. */
export const heroOf = (view: VerifyView): VerifyHero | null => HEROES[view] || null;
