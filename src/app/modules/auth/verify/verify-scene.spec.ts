import { contrastRatio, VERIFY_STYLE_COLOR_DEFAULTS, VerifyStyleId } from "./verify-style";
import { heroOf, scenePalette, signInBackgroundOf, verifyBackgroundOf } from "./verify-scene";

const LOOKS: VerifyStyleId[] = ["a", "b", "c", "d", "e", "f"];

describe("the background beside the steps", () => {
	it("always has one, also for a project that never chose", () => {
		expect(verifyBackgroundOf(null, false)).toBe("scene");
		expect(verifyBackgroundOf("solid", false)).toBe("scene");
		expect(verifyBackgroundOf("something-new", false)).toBe("scene");
	});

	it("keeps the picture a project already has", () => {
		expect(verifyBackgroundOf("solid", true)).toBe("picture");
		expect(verifyBackgroundOf("picture", true)).toBe("picture");
		expect(verifyBackgroundOf("picture", false)).toBe("scene");
	});

	it("draws what the project chose, with or without a picture", () => {
		for (const choice of ["scene", "plain", "frost", "night", "crystal", "aurora", "silk"]) {
			expect(verifyBackgroundOf(choice, false)).toBe(choice as any);
			expect(verifyBackgroundOf(choice, true)).toBe(choice as any);
		}
	});

	it("does not paint a look with the color another look left saved", () => {
		for (const { backgroundColor } of Object.values(VERIFY_STYLE_COLOR_DEFAULTS)) {
			expect(scenePalette("scene", "f", null, null, backgroundColor)).toEqual(scenePalette("scene", "f", null, null, ""));
		}
	});

	it("keeps the look's own drawing on the sign-in page when the door has a gradient", () => {
		for (const gradient of ["frost", "night", "crystal", "aurora", "silk"]) {
			expect(signInBackgroundOf(gradient, false)).toBe("scene");
			expect(signInBackgroundOf(gradient, true)).toBe("picture");
		}

		expect(signInBackgroundOf("solid", false)).toBe("scene");
		expect(signInBackgroundOf("plain", true)).toBe("plain");
	});

	it("uses the look's own colors until the project has another button color", () => {
		expect(scenePalette("scene", "a")["--sc-stage"]).toBe("#163300");
		expect(scenePalette("scene", "a", VERIFY_STYLE_COLOR_DEFAULTS.a.buttonColor)["--sc-stage"]).toBe("#163300");
		expect(scenePalette("scene", "a", "#111111")["--sc-stage"]).toBe("#163300");
		expect(scenePalette("scene", "a", "#2642ff")["--sc-stage"]).not.toBe("#163300");
	});

	it("can be read in every look and color", () => {
		for (const look of LOOKS) {
			for (const color of ["", "#2642ff", "#e0246e", "#0d9488", "#ffd23f", "#7c3aed", "#dc2626", "#000000", "#ffffff"]) {
				const scene = scenePalette("scene", look, color);
				const plain = scenePalette("plain", look, color);

				expect(contrastRatio(scene["--sc-on"], scene["--sc-stage"]) ?? 0).withContext(`${look} ${color}`).toBeGreaterThanOrEqual(4.5);
				expect(contrastRatio(scene["--sc-on-hot"], scene["--sc-hot"]) ?? 0).withContext(`${look} ${color} badge`).toBeGreaterThanOrEqual(4.5);
				expect(contrastRatio(plain["--sc-on"], plain["--sc-stage"]) ?? 0).withContext(`plain ${color}`).toBeGreaterThanOrEqual(4.5);
			}
		}
	});

	it("draws something for each step a person goes through", () => {
		for (const view of ["signup", "emailCode", "phoneCode", "consent", "handoff", "pick", "flip", "checking", "ocrReview", "selfieIntro", "submitted"] as const) {
			expect(heroOf(view)).not.toBeNull();
		}
		expect(heroOf("error")).toBeNull();
	});

	describe("on a page with a color for its background", () => {
		const PALE = ["#fafafa", "#f8fafc", "#f0f9ff", "#eff6ff", "#eef2ff", "#faf5ff", "#fdf4ff", "#fdf2f8", "#fff1f2", "#fff7ed", "#f0fdf4"];
		const GRADIENTS = ["frost", "night", "crystal", "aurora", "silk"] as const;

		it("leaves the button out of it", () => {
			for (const look of LOOKS) {
				for (const background of ["scene", "plain", ...GRADIENTS] as const) {
					for (const ground of ["", "#eff6ff"]) {
						expect(scenePalette(background, look, "#1d4ed8", "#ffffff", ground)).toEqual(scenePalette(background, look, "#dc2626", "#000000", ground));
					}
				}
			}
		});

		it("paints the artwork with that color", () => {
			for (const look of LOOKS) {
				expect(scenePalette("scene", look, null, null, "#eff6ff")["--sc-stage"]).toBe("#eff6ff");
				expect(scenePalette("plain", look, null, null, "#eff6ff")["--sc-stage"]).toBe("#eff6ff");
			}
		});

		it("makes another gradient of each color", () => {
			for (const background of GRADIENTS) {
				const own = scenePalette(background, "a", null, null, "")["--bd-2"];
				const blue = scenePalette(background, "a", null, null, "#eff6ff")["--bd-2"];
				const pink = scenePalette(background, "a", null, null, "#fdf2f8")["--bd-2"];

				expect(new Set([own, blue, pink]).size).withContext(background).toBe(3);
			}
		});

		it("keeps the look's own artwork until a color is chosen", () => {
			for (const look of LOOKS) {
				for (const ground of ["", null, "#ffffff", "#FFF", "nonsense", VERIFY_STYLE_COLOR_DEFAULTS[look].backgroundColor]) {
					expect(scenePalette("scene", look, "#1d4ed8", null, ground)).withContext(`${look} ${ground}`).toEqual(scenePalette("scene", look));
				}
			}
		});

		it("can be read on every color", () => {
			for (const color of [...PALE, "#9fe870", "#808080", "#767676", "#2642ff", "#ffd23f", "#dc2626", "#0f172a", "#000000"]) {
				for (const background of ["scene", "plain", ...GRADIENTS] as const) {
					const colors = scenePalette(background, "a", null, null, color);
					const stage = colors["--sc-stage"].startsWith("#") ? colors["--sc-stage"] : `#${colors["--bd-1"].split(" ").map((channel) => (+channel).toString(16).padStart(2, "0")).join("")}`;

					expect(contrastRatio(colors["--sc-on"], stage) ?? 0).withContext(`${background} ${color}`).toBeGreaterThanOrEqual(4.5);
					expect(contrastRatio(colors["--sc-on-hot"], colors["--sc-hot"]) ?? 0).withContext(`${background} ${color} badge`).toBeGreaterThanOrEqual(4.5);
				}
			}
		});
	});
});
