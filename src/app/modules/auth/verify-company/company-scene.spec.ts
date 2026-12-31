import { contrastRatio } from "../verify/verify-style";
import { companyPalette } from "./company-palette";
import { companyBackgroundOf, panesOf, pictureOf, streetColors } from "./company-scene";

describe("what is around the company's file", () => {
	it("is always something, and the project's choice wins", () => {
		expect([null, "solid", "anything"].map((saved) => companyBackgroundOf(saved))).toEqual(["scene", "scene", "scene"]);
		expect(companyBackgroundOf("solid", "https://a.example/b.png")).toBe("picture");
		expect(["scene", "plain", "silk"].map((saved) => companyBackgroundOf(saved, "https://a.example/b.png"))).toEqual(["scene", "plain", "silk"]);
	});

	it("draws the street while the project's picture is missing", () => {
		expect(companyBackgroundOf("picture", pictureOf({ image: " " }))).toBe("scene");
		expect(pictureOf({ rightImage: "https://a.example/b.png" })).toBe("https://a.example/b.png");
	});

	it("can be read on every shade, whatever the project's color", () => {
		for (const color of ["#2642ff", "#0b6e4f", "#ffb52e", "#16141a", "#000000", "#9fe870", "#767676", "#e11d48", "#fde047", "#0891b2", "nothing"]) {
			const palette = companyPalette(color);
			const text = palette["--on-field"];

			for (const shade of Object.values(streetColors(palette["--field"], text))) {
				expect(contrastRatio(shade, text) ?? 0).withContext(`${color} ${shade}`).toBeGreaterThanOrEqual(4.5);
			}
		}
	});

	it("gives every part of the check its own windows", () => {
		const parts = panesOf(0, 0, 4, 13).map(({ part }) => part);

		expect([0, 1, 2, 3].every((part) => parts.filter((one) => one === part).length > 5)).toBeTrue();
	});
});
