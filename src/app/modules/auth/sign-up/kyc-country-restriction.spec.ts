import { shouldBlockCountry } from "./kyc-country-restriction";

describe("shouldBlockCountry", () => {
	it("skips the rule when every country is allowed", () => {
		expect(shouldBlockCountry(["All"], { country: "Brazil", available: true })).toBe(false);
	});

	it("allows a country that is on the project list", () => {
		expect(shouldBlockCountry(["Colombia", "Peru"], { country: "colombia", available: true })).toBe(false);
	});

	it("blocks a country that is not on the project list", () => {
		expect(shouldBlockCountry(["Colombia"], { country: "Brazil", available: true })).toBe(true);
	});

	it("allows sign-up when the lookup fails", () => {
		expect(shouldBlockCountry(["Colombia"], { available: false })).toBe(false);
		expect(shouldBlockCountry(["Colombia"], null)).toBe(false);
	});

	it("allows The Netherlands when the list has Netherlands", () => {
		expect(shouldBlockCountry(["Colombia", "Netherlands"], { country: "The Netherlands", countryCode: "NL", available: true })).toBe(false);
		expect(shouldBlockCountry(["Netherlands"], { country: "The Netherlands", available: true })).toBe(false);
		expect(shouldBlockCountry(["Netherlands"], { country: "Netherlands", countryCode: "NL", available: true })).toBe(false);
	});

	it("matches on the ISO code when the detected name differs", () => {
		expect(shouldBlockCountry(["United Kingdom"], { country: "UK", countryCode: "GB", available: true })).toBe(false);
		expect(shouldBlockCountry(["Turkey"], { country: "Türkiye", countryCode: "TR", available: true })).toBe(false);
		expect(shouldBlockCountry(["Russia"], { country: "Russian Federation", countryCode: "RU", available: true })).toBe(false);
	});

	it("still blocks a country that is not on the list", () => {
		expect(shouldBlockCountry(["Colombia", "Netherlands"], { country: "Germany", countryCode: "DE", available: true })).toBe(true);
		expect(shouldBlockCountry(["Netherlands"], { country: "The Netherlands Antilles", available: true })).toBe(true);
	});
});
