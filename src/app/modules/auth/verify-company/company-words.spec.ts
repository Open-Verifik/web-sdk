import { longDate } from "./company-words";

describe("the words of the company's page", () => {
	it("writes a date the way people do, in their language", () => {
		expect(longDate("2019-03-14", "en")).toBe("March 14, 2019");
		expect(longDate("2019-03-14", "es")).toBe("14 de marzo de 2019");
	});

	it("leaves what isn't a date as it came", () => {
		for (const text of ["", "900000001", "2019-13-40", "14/03/2019"]) expect(longDate(text, "en")).toBe(text);
	});
});
