import * as en from "../../../../assets/i18n/en.json";
import { DOOR_STOPS } from "../door/tour/door-tour.data";
import { V4_STOPS } from "../verify-v4/tour/v4-tour.data";
import { placeOf, stopNear, stopsFor, TourStop } from "./tour";

const textOf = (key: string): unknown => key.split(".").reduce((node: any, part) => node?.[part], en);

describe("Product tours", () => {
	const tours: Record<string, TourStop[]> = { SmartAccess: DOOR_STOPS, SmartEnroll: V4_STOPS };

	Object.entries(tours).forEach(([name, stops]) => {
		const ids = stops.map(({ id }) => id);

		it(`${name}: every button leads to a stop that exists`, () => {
			const places = stops.flatMap(({ goes, next }) => [...Object.values(goes || {}), next || ids[0]]).filter(Boolean);

			expect(places.filter((id) => !ids.includes(id))).toEqual([]);
			expect(new Set(ids).size).toBe(ids.length);
		});

		it(`${name}: every button is named by a text that exists`, () => {
			const keys = stops.flatMap(({ goes }) => Object.keys(goes || {})).filter((key) => !key.startsWith("."));

			expect(keys.filter((key) => typeof textOf(key) !== "string")).toEqual([]);
		});
	});

	it("keeps pages for a computer out of the phone tour, and goes on from the next one", () => {
		expect(stopsFor(V4_STOPS, true).some(({ id }) => id === "handoff")).toBeFalse();
		expect(stopNear(V4_STOPS, "handoff", true)).toBe("pick");
		expect(stopNear(V4_STOPS, "handoff", false)).toBe("handoff");
	});

	it("finds where a button leads by its text, and by its title in a list", () => {
		const stop: TourStop = { goes: { ".special": "a", way: "b" }, id: "x", name: "" };
		const button = document.createElement("button");
		const translate = (key: string) => (key === "way" ? "Mi cara" : key);

		button.innerHTML = "<b>Mi cara</b><small>Una selfie</small>";
		expect(placeOf(button, stop, translate)).toBe("b");

		button.textContent = "Otra";
		expect(placeOf(button, stop, translate)).toBeNull();

		button.className = "special";
		expect(placeOf(button, stop, translate)).toBe("a");
	});
});
