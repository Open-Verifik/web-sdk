import { TestBed } from "@angular/core/testing";

import { doorBrand, doorPalette } from "../door/door-palette";
import { companyPalette } from "../verify-company/company-palette";
import { contrastRatio } from "../verify/verify-style";
import { v4Palette } from "../verify-v4/v4-palette";
import { BACKDROPS, backdropOf, backdropPalette, backdropTones, toTone } from "./backdrop";
import { PageBackdropComponent } from "./page-backdrop.component";

const BRANDS = ["#2642ff", "#0b6e4f", "#ffb52e", "#16141a", "#e11d48", "#7c3aed", "#00b8d9", "#f97316", "#8a8a8a", "#fde047", "#9fe870", "#000000"];

describe("Backdrops", () => {
	it("keeps the plain color for a project that never chose, or has something unknown saved", () => {
		for (const saved of [undefined, null, "", "glow", "SILK"]) expect(backdropOf(saved)).toBe("solid");

		const palette = doorPalette("#0b6e4f");

		expect(backdropPalette("solid", palette)).toEqual({});
		expect(doorBrand({ branding: { buttonColor: "#0b6e4f" } }).palette).toEqual(palette);
	});

	it("keeps the text readable on every tone it can stand on", () => {
		// Frost and night write on glass over their lights, which only the drawn page can tell.
		for (const backdrop of ["crystal", "silk"] as const) {
			for (const brand of BRANDS) {
				const text = backdropPalette(backdrop, v4Palette(brand))["--on-field"];

				for (const tone of backdropTones(backdrop, brand)) {
					expect(contrastRatio(text, tone)).withContext(`${backdrop} ${brand} ${tone}`).toBeGreaterThanOrEqual(4.5);
				}
			}
		}
	});

	it("keeps the buttons in the brand color, with a text that can be read", () => {
		for (const backdrop of BACKDROPS.slice(1)) {
			for (const brand of BRANDS) {
				for (const page of [v4Palette(brand), companyPalette(brand)]) {
					const palette = { ...page, ...backdropPalette(backdrop, page) };

					expect(palette["--button"]).toBe(page["--field"]);
					expect(contrastRatio(palette["--on-button"], palette["--button"])).withContext(`${backdrop} ${brand}`).toBeGreaterThanOrEqual(4.5);
				}
			}
		}
	});

	it("measures a color as others do", () => {
		const [light, chroma, hue] = toTone("#2642ff");

		expect(light).toBeCloseTo(0.489, 1);
		expect(chroma).toBeGreaterThan(0.25);
		expect(hue).toBeGreaterThan(255);
		expect(hue).toBeLessThan(275);
	});

	it("draws the painted ones, and leaves the others to the styles", async () => {
		for (const [backdrop, isPainted] of [["silk", true], ["aurora", true], ["crystal", true], ["frost", false], ["night", false]] as const) {
			const fixture = TestBed.createComponent(PageBackdropComponent);

			Object.assign(fixture.componentInstance, { backdrop, color: "#2642ff" });
			fixture.detectChanges();

			const canvas: HTMLCanvasElement | null = fixture.nativeElement.querySelector("canvas");

			expect(!!canvas).toBe(isPainted);
			if (canvas) {
				await new Promise((done) => setTimeout(done, 400));
				expect(canvas.getContext("2d")?.getImageData(5, canvas.height - 5, 1, 1).data[3]).toBe(255);
			}
			fixture.destroy();
		}
	});
});
