import { COUNTRY_JURISDICTIONS } from "../verify-business/verify-business-flow";
import { CompanyProfile } from "../verify-business/verify-business.types";
import { CompanyDraft, emptyCompany } from "./company-flow";

const same = (one: string | undefined, other: string): boolean => (one || "").trim().toLowerCase() === other;

/** The engine names a country by its code or by its name. The pages only know its code. */
export const countryCode = (country?: string): string => {
	const wanted = (country || "").trim().toLowerCase();

	if (!wanted) return "";

	return COUNTRY_JURISDICTIONS.find((place) => [place.code, place.name, place.countryKey].some((name) => same(name, wanted)))?.code || "";
};

/** What the server already knows. A new file comes with the engine's own defaults, which are not the person's answers. */
export const draftFrom = (company: CompanyProfile): CompanyDraft => {
	const draft = { ...emptyCompany(), email: company.email || "", phone: company.phone || "" };

	if (!company.legalName && !company.taxId) return draft;

	return {
		...draft,
		address: company.address?.street || "",
		city: company.address?.city || "",
		country: countryCode(company.country),
		entityType: company.entityType || "",
		foundedOn: company.incorporationDate || "",
		name: company.legalName || "",
		taxNumber: company.taxId || "",
		website: company.website || "",
	};
};

/** The person's answers over what the server had, so nothing that these pages don't ask for is lost. */
export const profileFrom = (draft: CompanyDraft, company: CompanyProfile): CompanyProfile => {
	const taxId = draft.taxNumber.trim();

	return {
		...company,
		address: { ...company.address, city: draft.city.trim(), country: draft.country, street: draft.address.trim() },
		// A new number needs a new check digit. The service works it out.
		checkDigit: taxId === company.taxId ? company.checkDigit : "",
		country: draft.country,
		email: draft.email.trim(),
		entityType: draft.entityType,
		incorporationDate: draft.foundedOn,
		legalName: draft.name.trim(),
		phone: draft.phone.trim(),
		taxId,
		website: draft.website.trim(),
	};
};

/** Colombia prints the check digit after the number, and the service keeps them apart. */
export const withoutCheckDigit = (number: string, country: string): string => {
	const digits = number.replace(/\D/g, "");

	return country === "CO" && digits.length === 10 ? digits.slice(0, 9) : number;
};

/** The countries a project accepts, as codes. Empty: it accepts them all. */
export const acceptedCountries = (fromDocuments: unknown[] = [], fromProject: unknown[] = []): string[] => {
	const names = fromDocuments.length ? fromDocuments : fromProject;

	return [...new Set(names.map((name) => countryCode(String(name || ""))).filter(Boolean))];
};
