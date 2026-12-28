import { CompanyProfile } from "../verify-business/verify-business.types";
import { emptyCompany } from "./company-flow";
import { acceptedCountries, countryCode, draftFrom, profileFrom } from "./company-profile";

const saved = (over: Partial<CompanyProfile> = {}): CompanyProfile => ({
	address: { city: "", country: "CO", postalCode: "", state: "", street: "" },
	checkDigit: "",
	commercialName: "",
	country: "CO",
	email: "",
	entityType: "SAS",
	legalName: "",
	phone: "",
	taxId: "",
	...over,
});

describe("company profile", () => {
	it("knows a country by its code or its name", () => {
		expect(countryCode("Colombia")).toBe("CO");
		expect(countryCode("méxico")).toBe("MX");
		expect(countryCode("Mexico")).toBe("MX");
		expect(countryCode("br")).toBe("BR");
		expect(countryCode("Atlantis")).toBe("");
	});

	it("doesn't take the engine's defaults for the person's answers", () => {
		const draft = draftFrom(saved({ email: "hola@luna.example" }));

		expect(draft.country).toBe("");
		expect(draft.entityType).toBe("");
		expect(draft.email).toBe("hola@luna.example");
	});

	it("brings back what was saved", () => {
		const draft = draftFrom(saved({ country: "Mexico", incorporationDate: "2019-03-14", legalName: "Luna", taxId: "TLC1" }));

		expect(draft).toEqual({ ...emptyCompany(), country: "MX", entityType: "SAS", foundedOn: "2019-03-14", name: "Luna", taxNumber: "TLC1" });
	});

	it("keeps what these pages don't ask for, and drops the check digit of another number", () => {
		const before = saved({ checkDigit: "4", commercialName: "La Luna", taxId: "900123456" });
		const draft = { ...emptyCompany(), country: "CO", name: " Luna ", taxNumber: "900123456" };

		expect(profileFrom(draft, before)).toEqual(jasmine.objectContaining({ checkDigit: "4", commercialName: "La Luna", legalName: "Luna" }));
		expect(profileFrom({ ...draft, taxNumber: "901999888" }, before).checkDigit).toBe("");
	});

	it("reads which countries the project accepts", () => {
		expect(acceptedCountries(["Colombia", "Mexico", "Colombia"], ["Peru"])).toEqual(["CO", "MX"]);
		expect(acceptedCountries([], ["Peru"])).toEqual(["PE"]);
		expect(acceptedCountries()).toEqual([]);
	});
});
