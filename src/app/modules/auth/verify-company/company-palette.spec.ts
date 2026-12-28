import { contrastRatio } from "../verify/verify-style";
import { COMPANY_DEFAULT_FIELD, companyPalette } from "./company-palette";

describe("companyPalette", () => {
	it("keeps the project's own color", () => {
		expect(companyPalette("#0d6b62")["--field"]).toBe("#0d6b62");
	});

	it("uses the default without a color, or with one that disappears on white", () => {
		for (const color of [null, "", "not a color", "#ffffff"]) expect(companyPalette(color)["--field"]).toBe(COMPANY_DEFAULT_FIELD);
	});

	it("keeps the text readable on any color", () => {
		for (const color of ["#ffb800", "#1a1919", "#e5007e", "#808080", "#9fe870", null]) {
			const palette = companyPalette(color, "#ffffff");

			expect(contrastRatio(palette["--on-field"], palette["--field"])).toBeGreaterThanOrEqual(4.5);
		}
	});
});
