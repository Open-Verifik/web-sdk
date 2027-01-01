import { companySeal, emptyCompany, missingFields, nameLines, nextCompanyScreen } from "./company-flow";

describe("company step", () => {
	it("follows what the registry answered", () => {
		expect(nextCompanyScreen("lookup", "next", "found")).toBe("found");
		expect(nextCompanyScreen("lookup", "next", "notFound")).toBe("notFound");
		expect(nextCompanyScreen("lookup", "next", "noAnswer")).toBe("noAnswer");
	});

	it("treats a missing answer as no answer, never as found or not found", () => {
		expect(nextCompanyScreen("lookup", "next", null)).toBe("noAnswer");
	});

	it("gives the seal only to a company the registry knows", () => {
		expect(companySeal("found")).toBe("done");
		expect(companySeal("noAnswer")).toBe("waiting");
		expect(companySeal("notFound")).toBe("empty");
		expect(companySeal(null)).toBe("empty");
	});

	it("goes back to where the person came from", () => {
		expect(nextCompanyScreen("byHand", "back", "noAnswer")).toBe("noAnswer");
		expect(nextCompanyScreen("byHand", "back", "notFound")).toBe("notFound");
		expect(nextCompanyScreen("contact", "back", "found")).toBe("found");
		expect(nextCompanyScreen("contact", "back", "notFound")).toBe("byHand");
	});

	it("never leaves the person without a way on", () => {
		expect(nextCompanyScreen("notFound", "byHand")).toBe("byHand");
		expect(nextCompanyScreen("noAnswer", "retry")).toBe("lookup");
		expect(nextCompanyScreen("byHand", "next", "noAnswer")).toBe("contact");
	});

	it("goes straight to the form while there is no registry to ask", () => {
		expect(nextCompanyScreen("taxNumber", "next", null, false)).toBe("byHand");
		expect(nextCompanyScreen("byHand", "back", null)).toBe("taxNumber");
		expect(nextCompanyScreen("contact", "back", null)).toBe("byHand");
	});

	it("doesn't accept a founding date in the future", () => {
		const draft = { ...emptyCompany(), address: "Calle 1", city: "Cali", entityType: "SAS", name: "Luna", foundedOn: "2019-03-14" };

		expect(missingFields("byHand", draft)).toEqual([]);
		expect(missingFields("byHand", { ...draft, foundedOn: "2999-01-01" })).toEqual(["foundedOn"]);
	});

	it("names the fields that are missing or wrong", () => {
		const draft = { ...emptyCompany(), email: "hola@", phone: "12" };

		expect(missingFields("contact", draft)).toEqual(["email", "phone"]);
		expect(missingFields("contact", { ...draft, email: "hola@luna.example", phone: "+52 55 5010 2030" })).toEqual([]);
		expect(missingFields("taxNumber", draft)).toEqual(["taxNumber"]);
	});

	it("fits any name on two lines", () => {
		expect(nameLines("Tostadora Luna Clara")).toEqual(["Tostadora Luna", "Clara"]);
		expect(nameLines("")).toEqual([]);

		const long = nameLines("Comercializadora Internacional de Alimentos del Pacífico Sur");

		expect(long.length).toBe(2);
		expect(long.every((line) => line.length <= 17)).toBeTrue();
		expect(long[1].endsWith("…")).toBeTrue();
	});
});
