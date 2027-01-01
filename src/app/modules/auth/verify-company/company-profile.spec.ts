import { CompanyProfile } from "../verify-business/verify-business.types";
import { emptyCompany } from "./company-flow";
import {
	acceptedCountries,
	canAskWith,
	countryCode,
	draftFrom,
	draftFromRegistry,
	entityTypeOf,
	profileFrom,
	taxNumberParts,
} from "./company-profile";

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

		expect(draft).toEqual({
			...emptyCompany(),
			country: "MX",
			entityType: "SAS",
			foundedOn: "2019-03-14",
			name: "Luna",
			taxNumber: "TLC1",
		});
	});

	it("keeps what these pages don't ask for, and drops the check digit of another number", () => {
		const before = saved({ checkDigit: "4", commercialName: "La Luna", taxId: "900123456" });
		const draft = { ...emptyCompany(), country: "CO", name: " Luna ", taxNumber: "900123456" };

		expect(profileFrom(draft, before)).toEqual(
			jasmine.objectContaining({ checkDigit: "4", commercialName: "La Luna", legalName: "Luna" }),
		);
		expect(profileFrom({ ...draft, taxNumber: "901999888" }, before).checkDigit).toBe("");
	});

	it("reads which countries the project accepts", () => {
		expect(acceptedCountries(["Colombia", "Mexico", "Colombia"], ["Peru"])).toEqual(["CO", "MX"]);
		expect(acceptedCountries([], ["Peru"])).toEqual(["PE"]);
		expect(acceptedCountries()).toEqual([]);
	});

	it("takes the check digit apart only when it is one", () => {
		expect(taxNumberParts("900.123.456-8", "CO")).toEqual({ checkDigit: "8", taxId: "900123456" });
		expect(taxNumberParts("9001234568", "CO")).toEqual({ checkDigit: "8", taxId: "900123456" });
		expect(taxNumberParts("1020304050", "CO")).toEqual({ checkDigit: "", taxId: "1020304050" });
		expect(taxNumberParts("155-1-2020 DV 45", "PA")).toEqual({ checkDigit: "45", taxId: "155-1-2020" });
		expect(taxNumberParts("12.345.678/0001-95", "BR")).toEqual({ checkDigit: "", taxId: "12.345.678/0001-95" });
	});

	it("doesn't ask Panama's registry without the check digit it needs", () => {
		expect(canAskWith("155-1-2020", "PA")).toBeFalse();
		expect(canAskWith("155-1-2020 DV 45", "PA")).toBeTrue();
		expect(canAskWith("900123456", "CO")).toBeTrue();
	});

	it("reads the kind of company, and never guesses it", () => {
		expect(entityTypeOf("CO", "SOCIEDAD POR ACCIONES SIMPLIFICADA")).toBe("SAS");
		expect(entityTypeOf("CO", "Sociedad Anónima")).toBe("SA");
		expect(entityTypeOf("CO", "", "LUNA CLARA S.A.S.")).toBe("SAS");
		expect(entityTypeOf("PE", "SOCIEDAD ANONIMA CERRADA")).toBe("SAC");
		expect(entityTypeOf("CO", "Something else", "Luna")).toBe("OTRO");
	});

	it("fills in the registry's answer and keeps how to reach the person", () => {
		const draft = { ...emptyCompany(), address: "old", country: "CO", email: "hola@luna.example", taxNumber: "900123456" };

		expect(draftFromRegistry(draft, { name: "LUNA SAS", representatives: ["Ana Ejemplo"] })).toEqual({
			...draft,
			address: "",
			entityType: "SAS",
			name: "LUNA SAS",
			representative: "Ana Ejemplo",
		});
	});
});
