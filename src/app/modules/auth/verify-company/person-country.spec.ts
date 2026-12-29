import { of, Subject } from "rxjs";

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
