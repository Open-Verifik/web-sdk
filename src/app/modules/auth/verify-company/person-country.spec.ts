import { of, Subject } from "rxjs";

import { CountryService } from "app/core/services/country.service";
import { VerifySessionService } from "app/modules/auth/verify/verify-session.service";

describe("where a person opens their link", () => {
	const openFrom = (country: string, entryPath: string) => {
		const session = Object.create(VerifySessionService.prototype);

		Object.assign(session, {
			_destroy$: new Subject<void>(),
			_loadRegistrationOrStart: jasmine.createSpy("start"),
			_passwordless: { requestIpLocation: () => of({ data: { country } }) },
			_touch: () => undefined,
			entryPath,
			screen: "loading",
		});
		session._checkCountry({ data: { allowedCountries: ["Colombia"] } });

		return { screen: session.screen, started: session._loadRegistrationOrStart.calls.count() };
	};

	it("lets an owner of a Colombian company verify from Canada", () => {
		expect(openFrom("Canada", "company/person")).toEqual({ screen: "loading", started: 1 });
	});

	it("keeps the project's country rule on every other page", () => {
		expect(openFrom("Canada", "verify")).toEqual({ screen: "countryBlocked", started: 0 });
		expect(openFrom("Colombia", "verify")).toEqual({ screen: "loading", started: 1 });
	});
});

describe("which country an ID can be from", () => {
	const colombian = { _id: "65f000000000000000000001", country: "Colombia", documentCategory: "government_id" };
	const open = (entryPath: string, flowCountries = ["Colombia"]) => {
		const session = Object.create(VerifySessionService.prototype);

		Object.assign(session, {
			_countries: new CountryService(),
			_touch: () => undefined,
			category: "",
			country: "",
			entryPath,
			project: { allowedCountries: ["Colombia"] },
			projectFlow: {
				allowedCountries: () => flowCountries,
				documentCategories: (country: string) => (country === "Colombia" ? ["government_id"] : []),
				promptTemplates: (country = "", category = "") =>
					(!country || country === "Colombia") && (!category || category === "government_id") ? [colombian] : [],
			},
		});
		Object.defineProperty(session, "settings", { value: { useGovernmentId: true, useLicense: false, usePassport: true } });
		session._loadCountries();

		return session;
	};

	it("is any for a company's owner, also when the project is only for Colombia", () => {
		const names = open("company/person").countries.map(({ country }: { country: string }) => country);

		expect(names.length).toBeGreaterThan(190);
		expect(names).toContain("Canada");
		expect(names).toContain("Colombia");
		expect(names).not.toContain("All");
	});

	it("stays the project's on every other page", () => {
		["verify", "v4"].forEach((path) => expect(open(path).countries.map(({ country }: { country: string }) => country)).toEqual(["Colombia"]));
	});

	it("offers the kinds of ID and never another country's template", () => {
		const session = open("company/person");

		session.selectCountry("Canada");
		expect(session.categories).toEqual(["passport", "government_id"]);

		session.selectCategory("government_id");
		expect(session.template.country).toBe("Canada");
		expect(session.template.requiresBackSide).toBeUndefined();

		session.template = null;
		expect(session._resolveTemplateFromRegistration()).toBeNull();
	});

	it("keeps the template of a country that has one", () => {
		const session = open("company/person");

		session.selectCountry("Colombia");
		expect(session.template).toBe(colombian);
	});
});
