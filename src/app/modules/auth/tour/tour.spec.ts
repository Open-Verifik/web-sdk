import { fakeAsync, TestBed, tick } from "@angular/core/testing";

import * as en from "../../../../assets/i18n/en.json";
import { DOOR_CHAPTERS, DOOR_STOPS } from "../door/tour/door-tour.data";
import { COMPANY_CHAPTERS, COMPANY_STOPS } from "../verify-company/tour/company-tour.data";
import { V4_CHAPTERS, V4_STOPS } from "../verify-v4/tour/v4-tour.data";
import { TourFrameComponent } from "./tour-frame.component";
import { placeOf, stopNear, stopsFor, TourChapter, TourStop } from "./tour";

const textOf = (key: string): unknown => key.split(".").reduce((node: any, part) => node?.[part], en);

describe("Product tours", () => {
	const tours: Record<string, TourStop[]> = { SmartAccess: DOOR_STOPS, SmartBusiness: COMPANY_STOPS, SmartEnroll: V4_STOPS };
	const chapters: Record<string, TourChapter[]> = { SmartAccess: DOOR_CHAPTERS, SmartBusiness: COMPANY_CHAPTERS, SmartEnroll: V4_CHAPTERS };

	Object.entries(tours).forEach(([name, stops]) => {
		const ids = stops.map(({ id }) => id);

		it(`${name}: every button leads to a stop that exists`, () => {
			const places = stops.flatMap(({ goes, next }) => [...Object.values(goes || {}), next || ids[0]]).filter(Boolean);

			expect(places.filter((id) => !ids.includes(id))).toEqual([]);
			expect(new Set(ids).size).toBe(ids.length);
		});

		it(`${name}: every page is in a flow, and every flow has only real pages`, () => {
			const inFlows = chapters[name].flatMap((chapter) => chapter.stops);

			expect(ids.filter((id) => !inFlows.includes(id))).toEqual([]);
			expect(inFlows.filter((id) => !ids.includes(id))).toEqual([]);
			chapters[name].forEach((chapter) => expect(new Set(chapter.stops).size).toBe(chapter.stops.length));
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

	it("goes through a flow with the bar, and to another flow with the page's own buttons", () => {
		const tour = TestBed.configureTestingModule({ imports: [TourFrameComponent] }).createComponent(TourFrameComponent).componentInstance;

		Object.assign(tour, { chapters: DOOR_CHAPTERS, path: "about:blank", stops: DOOR_STOPS, title: "SmartAccess" });
		tour.ngOnInit();
		expect(tour.chapter.id).toBe("all");
		expect(tour.shown.length).toBe(DOOR_STOPS.length);

		tour.pick(DOOR_CHAPTERS[1]);
		tour.step(1);
		expect(tour.at).toBe("passkey");

		tour.move("codeContact");
		expect(tour.chapter.id).toBe("code");

		tour.move("open");
		expect(tour.chapter.id).toBe("code");

		tour.step(1);
		expect(tour.chapter.id).toBe("code");
		expect(tour.at).toBe("first");
	});

	it("loads the page again when it doesn't say it drew the stop, and only then", fakeAsync(() => {
		const tour = TestBed.configureTestingModule({ imports: [TourFrameComponent] }).createComponent(TourFrameComponent).componentInstance;
		const replace = jasmine.createSpy("replace");
		const contentWindow = { dispatchEvent: () => true, location: { replace } };

		Object.assign(tour, { chapters: DOOR_CHAPTERS, frame: { nativeElement: { contentWindow } }, path: "/tour", stops: DOOR_STOPS });
		tour.ngOnInit();
		tour.onMessage({ type: "tour-ready" });
		tour.onMessage({ at: "first", type: "tour-shown" });
		tour.onLoad();
		tick(20000);
		expect(replace).not.toHaveBeenCalled();

		tour.step(1);
		tour.step(1);
		tour.onMessage({ at: "faceContact", type: "tour-shown" });
		tick(3000);
		expect(replace).toHaveBeenCalledTimes(1);

		// It gives up in the end, instead of loading for ever.
		for (let i = 0; i < 5; i++) {
			tour.onLoad();
			tick(9000);
		}
		expect(replace).toHaveBeenCalledTimes(2);
		tour.ngOnDestroy();
	}));
});
