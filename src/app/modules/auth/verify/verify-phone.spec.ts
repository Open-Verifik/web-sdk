import { phoneLengthIssue } from "./verify-phone";

describe("verify phone length", () => {
	it("accepts a number with the digits its country needs, however it is typed", () => {
		expect(phoneLengthIssue("+1", "(305) 555-0123", [10, 10])).toBeNull();
		expect(phoneLengthIssue("+58", "04141234567", [10, 11])).toBeNull();
	});

	it("explains a +1 number that is too long", () => {
		const issue = phoneLengthIssue("+1", "573001234567", [10, 10]);
		expect(issue?.messageKey).toBe("verify.phoneLength");
		expect(issue?.params).toEqual({ code: "+1", count: 10, max: 10, typed: 12 });
		expect(issue?.tooLong).toBeTrue();
	});

	it("does not call an unfinished number too long", () => {
		expect(phoneLengthIssue("+57", "300", [10, 10])?.tooLong).toBeFalse();
	});

	it("uses the range message when a country allows several lengths", () => {
		expect(phoneLengthIssue("+55", "119", [10, 11])?.messageKey).toBe("verify.phoneLengthRange");
	});
});
