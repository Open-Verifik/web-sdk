import { contrastRatio, parseHexRgb, resolveAccessibleTextColor, WCAG_AA_MIN_CONTRAST } from "../verify/verify-style";

/** Verifik's own blue, for a project without a usable color. */
export const V4_DEFAULT_FIELD = "#2642ff";

/** Below this a color can't be told apart from the white page beside it. */
const MIN_FIELD_CONTRAST = 1.25;

type Rgb = [number, number, number];

const BLACK: Rgb = [0, 0, 0];
const WHITE: Rgb = [255, 255, 255];

const toHex = (color: Rgb): string => `#${color.map((channel) => Math.round(channel).toString(16).padStart(2, "0")).join("")}`;

const mix = (color: Rgb, other: Rgb, amount: number): Rgb =>
	color.map((channel, index) => channel + (other[index] - channel) * amount) as Rgb;

const darkenUntilReadable = (color: Rgb, background: string): string => {
	for (let step = 0; step < 100; step += 2) {
		const candidate = toHex(mix(color, BLACK, step / 100));

		if ((contrastRatio(candidate, background) ?? 0) >= WCAG_AA_MIN_CONTRAST) return candidate;
	}

	return "#000000";
};

/**
 * Everything the v4 pages need, worked out from the project's button color: the color itself for the big field and the
 * buttons, and a darker shade of it where it has to be read on white.
 */
export const v4Palette = (buttonColor?: string | null, buttonTextColor?: string | null): Record<string, string> => {
	const saved = parseHexRgb(buttonColor);
	const isVisible = saved && (contrastRatio(toHex(saved), "#ffffff") ?? 0) >= MIN_FIELD_CONTRAST;
	const rgb = (isVisible ? saved : parseHexRgb(V4_DEFAULT_FIELD)) as Rgb;
	const field = toHex(rgb);
	const isNearBlack = (contrastRatio(field, "#000000") ?? 21) < 1.5;
	const soft = toHex(mix(WHITE, rgb, 0.11));

	return {
		"--field": field,
		"--on-field": resolveAccessibleTextColor(field, isVisible ? buttonTextColor : "#ffffff", "#ffffff"),
		// The strap and the shadow have to show on black too, so there they are lighter.
		"--field-deep": toHex(isNearBlack ? mix(rgb, WHITE, 0.2) : mix(rgb, BLACK, 0.24)),
		"--accent": darkenUntilReadable(rgb, soft),
		"--accent-soft": soft,
	};
};
