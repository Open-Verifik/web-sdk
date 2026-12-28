import { contrastRatio } from "../verify/verify-style";
import { V4_DEFAULT_FIELD, v4Palette } from "./v4-palette";

describe("v4Palette", () => {
	it("keeps the project's own color for the field", () => {
		expect(v4Palette("#0b5d3b", "#ffffff")["--field"]).toBe("#0b5d3b");
	});

	it("uses the default color when the project has none, or one that disappears on white", () => {
		expect(v4Palette(null)["--field"]).toBe(V4_DEFAULT_FIELD);
		expect(v4Palette("not a color")["--field"]).toBe(V4_DEFAULT_FIELD);
		expect(v4Palette("#ffffff", "#151581")["--field"]).toBe(V4_DEFAULT_FIELD);
	});

	it("shows the strap on a black field", () => {
		expect(contrastRatio(v4Palette("#000000")["--field-deep"], "#000000")).toBeGreaterThan(1.3);
	});

	it("keeps text readable on light, dark and middling colors", () => {
		for (const color of ["#9fe870", "#adff02", "#000000", "#1c6cff", "#ff7a00", "#808080", null]) {
			const palette = v4Palette(color, "#ffffff");

			expect(contrastRatio(palette["--on-field"], palette["--field"])).toBeGreaterThanOrEqual(4.5);
			expect(contrastRatio(palette["--accent"], "#ffffff")).toBeGreaterThanOrEqual(4.5);
			expect(contrastRatio(palette["--accent"], palette["--accent-soft"])).toBeGreaterThanOrEqual(4.5);
		}
	});
});
