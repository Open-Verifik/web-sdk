import { environment } from "environments/environment";
import { contrastRatio, parseHexRgb, WCAG_AA_MIN_CONTRAST } from "../verify/verify-style";
import { Backdrop, backdropOf, backdropPalette } from "../backdrop/backdrop";
import { V4_DEFAULT_FIELD } from "../verify-v4/v4-palette";

type Rgb = [number, number, number];

const INK = "#0c0a08";
const WHITE = "#ffffff";

/** Below this the white door can't be told apart from the page. */
const MIN_FIELD_CONTRAST = 1.25;

const toHex = (color: Rgb): string => `#${color.map((channel) => Math.round(channel).toString(16).padStart(2, "0")).join("")}`;

const mix = (color: Rgb, target: number, amount: number): Rgb =>
	color.map((channel) => channel + (target - channel) * amount) as Rgb;

const ratio = (a: string, b: string): number => contrastRatio(a, b) ?? 0;

const readableOn = (background: string): string => (ratio(WHITE, background) >= WCAG_AA_MIN_CONTRAST ? WHITE : INK);

const darkenUntilReadable = (color: Rgb): string => {
	for (let amount = 0; amount < 1; amount += 0.04) {
		const candidate = toHex(mix(color, 0, amount));

		if (ratio(candidate, WHITE) >= WCAG_AA_MIN_CONTRAST) return candidate;
	}

	return INK;
};

/** On a phone the text is on a sheet in front of the door. It is a shade of the page that the text can be read on. */
const solidSheet = (field: Rgb, on: string): string => {
	if (on !== WHITE) return toHex(mix(field, 255, 0.5));

	const lighter = toHex(mix(field, 255, 0.12));

	return ratio(WHITE, lighter) >= WCAG_AA_MIN_CONTRAST ? lighter : toHex(mix(field, 0, 0.14));
};

/** Over a backdrop the same sheet is glass. */
const glassSheet = (backdrop: Backdrop, on: string): string => {
	if (on !== WHITE) return "rgb(255 255 255 / 0.5)";

	return backdrop === "night" ? "rgb(255 255 255 / 0.12)" : "rgb(0 0 0 / 0.24)";
};

/** Everything the door pages need, worked out from the project's button color. */
export const doorPalette = (buttonColor?: string | null): Record<string, string> => {
	const saved = parseHexRgb(buttonColor);
	const isUsable = saved && ratio(toHex(saved), WHITE) >= MIN_FIELD_CONTRAST;
	const rgb = (isUsable ? saved : parseHexRgb(V4_DEFAULT_FIELD)) as Rgb;
	const field = toHex(rgb);
	const isNearBlack = ratio(field, "#000000") < 1.5;
	// The door frame has to show on black too, so there it is lighter.
	const deep = toHex(isNearBlack ? mix(rgb, 255, 0.24) : mix(rgb, 0, 0.26));
	const on = readableOn(field);

	return {
		"--field": field,
		"--on": on,
		"--deep": deep,
		"--on-deep": readableOn(deep),
		"--accent": darkenUntilReadable(rgb),
		"--btn": on,
		"--btn-text": on === WHITE ? INK : WHITE,
		"--sheet": solidSheet(rgb, on),
	};
};

export interface DoorBrand {
	app: string;
	backdrop: Backdrop;
	logo: string;
	palette: Record<string, string>;
}

interface BrandSource {
	_id?: string;
	branding?: { backgroundStyle?: string | null; buttonColor?: string; logo?: string; logoOnWhite?: string | null } | null;
	name?: string;
}

/** Verifik's dashboard opens this door too. Its project is named and colored for other pages, so here it dresses as Verifik. */
const VERIFIK_PROJECTS = [environment.verifikProject, environment.sandboxProject];

const asVerifik = (project: BrandSource): BrandSource => ({
	branding: { backgroundStyle: project.branding?.backgroundStyle || "silk", buttonColor: V4_DEFAULT_FIELD },
	name: "Verifik",
});

/** What the door shows about the app. Without a project the sign stays blank. */
export const doorBrand = (source?: BrandSource | null): DoorBrand => {
	const project = source?._id && VERIFIK_PROJECTS.includes(source._id) ? asVerifik(source) : source;
	const backdrop = backdropOf(project?.branding?.backgroundStyle);
	const palette = doorPalette(project?.branding?.buttonColor);
	const glass = backdropPalette(backdrop, palette);

	if (backdrop !== "solid") glass["--sheet"] = glassSheet(backdrop, glass["--on"]);

	return {
		app: project?.name?.trim() || "",
		backdrop,
		logo: project?.branding?.logoOnWhite || project?.branding?.logo || "",
		palette: { ...palette, ...glass },
	};
};
