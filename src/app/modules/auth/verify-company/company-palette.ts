import { contrastRatio, parseHexRgb, resolveAccessibleTextColor } from "../verify/verify-style";

/** Verifik's own blue, for a project without a usable color. */
export const COMPANY_DEFAULT_FIELD = "#2642ff";

/** Below this a color can't be told apart from the white page beside it. */
const MIN_FIELD_CONTRAST = 1.25;

/** The project's color fills the background. Text on it is always readable, whatever the project saved. */
export const companyPalette = (color?: string | null, textColor?: string | null): Record<string, string> => {
	const isUsable = !!parseHexRgb(color) && (contrastRatio(color, "#ffffff") ?? 0) >= MIN_FIELD_CONTRAST;
	const field = isUsable ? (color as string) : COMPANY_DEFAULT_FIELD;

	return {
		"--field": field,
		"--on-field": resolveAccessibleTextColor(field, isUsable ? textColor : "#ffffff", "#ffffff"),
	};
};
