import { DoorLayout, DoorPageComponent } from "./door-page.component";
import { contrastRatio } from "../verify/verify-style";
import { doorProblem } from "./door-error";
import { environment } from "environments/environment";

import { ringPath, turnRingPath } from "./door-icons";
import { forgetPerson, holdContact, isDoorOn, isDoorOnForLink, isGreetingOn, keepDesign, keepDoorForLink, keepHeldContact, knownDesign, rememberWay, rememberedWay } from "./door-memory";
import { doorBrand, doorPalette } from "./door-palette";

declare const require: (path: string) => { door: Record<string, string> };

describe("door", () => {
	beforeEach(() => {
		localStorage.clear();
		sessionStorage.clear();
	});

	afterAll(() => {
		localStorage.clear();
		sessionStorage.clear();
	});

	describe("style", () => {
		it("is off unless the address asks for it", () => {
			expect(isDoorOn(null)).toBeFalse();
			expect(isDoorOn("a")).toBeFalse();
			expect(isDoorOn("door")).toBeTrue();
		});

		it("stays on in this tab until another style is asked for", () => {
			isDoorOn("door");
			expect(isDoorOn(null)).toBeTrue();
			expect(isDoorOn("b")).toBeFalse();
			expect(isDoorOn(null)).toBeFalse();
		});

		it("follows the project, and the address wins over it", () => {
			expect(isDoorOn(null, "door")).toBeTrue();
			expect(isDoorOn(null, "classic")).toBeFalse();
			expect(isDoorOn("a", "door")).toBeFalse();
			expect(isDoorOn(null, "door")).toBeFalse();
			expect(isDoorOn("door", "classic")).toBeTrue();
		});

		it("keeps the design of each project for the next page", () => {
			keepDesign("one", "door");
			expect(knownDesign("one")).toBe("door");
			expect(knownDesign("two")).toBeNull();

			keepDesign("one", undefined);
			expect(knownDesign("one")).toBeNull();
		});

		it("reaches the tab of an emailed link once", () => {
			keepDoorForLink();
			expect(isDoorOnForLink(null)).toBeTrue();
			sessionStorage.clear();
			expect(isDoorOnForLink(null)).toBeFalse();
		});
	});

	describe("memory", () => {
		it("remembers the way in for each project and forgets the person", () => {
			rememberWay("one", "face");
			localStorage.setItem("defaultEmail", "ana@example.com");

			expect(rememberedWay("one")).toBe("face");
			expect(rememberedWay("two")).toBeNull();

			forgetPerson("one");
			expect(rememberedWay("one")).toBeNull();
			expect(localStorage.getItem("defaultEmail")).toBeNull();
		});

		it("greets people unless the project says no", () => {
			expect(isGreetingOn(undefined)).toBeTrue();
			expect(isGreetingOn({})).toBeTrue();
			expect(isGreetingOn({ rememberLastSignIn: false })).toBeFalse();
		});

		it("keeps a contact only after the person is in", () => {
			holdContact("one", { email: "ana@example.com" });
			expect(localStorage.getItem("defaultEmail")).toBeNull();

			keepHeldContact("one");
			expect(localStorage.getItem("defaultEmail")).toBe("ana@example.com");
		});
	});

	describe("problems", () => {
		it("gives one answer for everything that isn't a pause or an outage", () => {
			for (const code of ["user_not_found", "otp_does_not_match", "403:anything", "", undefined]) expect(doorProblem(code)).toBe("failed");
		});

		it("sends the person to the company when signing in isn't available", () => {
			expect(doorProblem("403:sign_in_not_available")).toBe("closed");
		});

		it("tells a pause and an outage apart", () => {
			expect(doorProblem("429:otp_max_attempts_exceeded")).toBe("break");
			expect(doorProblem("Http failure response for x: 0 Unknown Error")).toBe("down");
		});
	});

	describe("palette", () => {
		it("keeps the text readable on any brand color", () => {
			for (const color of ["#2642ff", "#ffd23f", "#000000", "#0d6b62", "#808080", "#ff0000", "#ffffff", "nonsense", null]) {
				const palette = doorPalette(color);
				const pairs = [["--on", "--field"], ["--on", "--sheet"], ["--on-deep", "--deep"], ["--btn-text", "--btn"]];

				for (const [text, background] of pairs) {
					expect(contrastRatio(palette[text], palette[background])).withContext(`${color} ${text}`).toBeGreaterThanOrEqual(4.5);
				}
				expect(contrastRatio(palette["--accent"], "#ffffff")).withContext(`${color} accent`).toBeGreaterThanOrEqual(4.5);
			}
		});

		it("prefers the logo made for white backgrounds", () => {
			expect(doorBrand({ branding: { logo: "a.svg", logoOnWhite: "b.svg" }, name: " Portal " })).toEqual(jasmine.objectContaining({ app: "Portal", logo: "b.svg" }));
			expect(doorBrand(null).app).toBe("");
		});

		it("dresses Verifik's own project as Verifik, whatever background its sign-up has", () => {
			const project = { _id: environment.verifikProject, branding: { buttonColor: "#000000", logo: "a.jpeg" }, name: "Verifik Client App" };

			expect(doorBrand(project)).toEqual(jasmine.objectContaining({ app: "Verifik", backdrop: "silk", logo: "" }));
			expect(doorBrand({ ...project, branding: { backgroundStyle: "frost" } }).backdrop).toBe("silk");
			expect(doorBrand({ ...project, _id: "another" }).app).toBe("Verifik Client App");
		});
	});

	it("has every text in every language", () => {
		// The files are read by the bundler, so the shared TypeScript settings stay as they are.
		const texts = (lang: string): Record<string, string> => require(`../../../../assets/i18n/${lang}.json`).door;
		const names = Object.keys(texts("en")).sort();
		const values = (text: string) => (text.match(/{{\s*\w+\s*}}/g) || []).sort();

		for (const lang of ["br", "cn", "es", "fr", "in", "it", "kr", "ph", "ru"]) {
			expect(Object.keys(texts(lang)).sort()).withContext(lang).toEqual(names);

			for (const name of names) {
				expect(texts(lang)[name]).withContext(`${lang} ${name}`).toBeTruthy();
				expect(values(texts(lang)[name])).withContext(`${lang} ${name}`).toEqual(values(texts("en")[name]));
			}
		}
	});
});

describe("the door while someone types", () => {
	const page = (layout: DoorLayout): DoorPageComponent => {
		const door: DoorPageComponent = Object.create(DoorPageComponent.prototype);

		return Object.assign(door, { isTyping: false, layout });
	};

	it("gets small once a field is used, and not for a button", () => {
		const door = page("type");

		door.onFocus(document.createElement("button"));
		expect(door.isTyping).toBeFalse();

		door.onFocus(document.createElement("input"));
		expect(door.isTyping).toBeTrue();
	});

	it("keeps its size on the other screens", () => {
		const door = page("rest");

		door.onFocus(document.createElement("input"));
		expect(door.isTyping).toBeFalse();
	});
});

describe("the ring of a head turn", () => {
	const ticks = (path: string): number => path.split("M").length - 1;

	it("fills each side on its own and is whole at the end", () => {
		expect(turnRingPath(0, 0)).toBe("");
		expect(ticks(turnRingPath(1, 0)) + ticks(turnRingPath(0, 1))).toBe(ticks(ringPath()));
		expect(turnRingPath(1, 1)).toBe(ringPath());
	});

	it("starts at the middle of the side the person turns to", () => {
		const [x] = turnRingPath(0.1, 0).slice(1).split(" ").map(Number);

		expect(x).toBeLessThan(30);
	});
});
