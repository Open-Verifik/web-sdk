import { calculateCheckDigit, COUNTRY_JURISDICTIONS } from "../verify-business/verify-business-flow";
import { CompanyProfile, RegistryCompany } from "../verify-business/verify-business.types";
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
	const { checkDigit, taxId } = taxNumberParts(draft.taxNumber, draft.country);

	return {
		...company,
		address: { ...company.address, city: draft.city.trim(), country: draft.country, street: draft.address.trim() },
		// A new number needs a new check digit. The service works it out.
		checkDigit: checkDigit || (taxId === company.taxId ? company.checkDigit : ""),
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

/** The number and its check digit, when the person wrote both. Some registries ask for them apart. */
export const taxNumberParts = (number: string, country: string): { checkDigit: string; taxId: string } => {
	const text = number.trim();

	if (country === "CO") {
		const [base, digit = ""] = text.split("-").map((part) => part.replace(/\D/g, ""));

		if (base && digit) return { checkDigit: digit, taxId: base };
		// A person's own number can have ten digits too, so the last one has to be the right check digit.
		if (/^[89]\d{9}$/.test(base) && calculateCheckDigit(base.slice(0, 9)) === base[9])
			return { checkDigit: base[9], taxId: base.slice(0, 9) };
	}

	if (country === "PA") {
		const [, base, digit] = text.match(/^(.+?)\s*D\.?\s*V\.?\s*(\d{1,2})$/i) || [];

		if (base) return { checkDigit: digit, taxId: base };
	}

	return { checkDigit: "", taxId: text };
};

/** Panama's registry only answers with the check digit. */
export const canAskWith = (number: string, country: string): boolean => country !== "PA" || !!taxNumberParts(number, country).checkDigit;

const plain = (text: string): string =>
	text
		.normalize("NFD")
		.replace(/[\u0300-\u036f.]/g, "")
		.replace(/[^a-z0-9]+/gi, " ")
		.trim()
		.toLowerCase();

/** The engine's code for the kind of company the registry names. An unknown kind is "other", never a guess. */
export const entityTypeOf = (country: string, legalForm: string, name = ""): string => {
	const types = COUNTRY_JURISDICTIONS.find((place) => place.code === country)?.entityTypes || [];
	const written = [legalForm, name].map((text) => ` ${plain(text)} `);

	for (const text of written) {
		const [best] = types
			.map(({ label, value }) => ({
				size: Math.max(
					0,
					...[value.replace(/_/g, " "), ...label.split(/ - |[()]/)]
						.map(plain)
						.filter((part) => part && text.includes(` ${part} `))
						.map((part) => part.length),
				),
				value,
			}))
			.sort((one, other) => other.size - one.size);

		if (best?.size) return best.value;
	}

	return types.find(({ value }) => /^(OTRO|OTHER|OUTRO)/.test(value))?.value || "";
};

/** What the registry says, over what the person already wrote. */
export const draftFromRegistry = (draft: CompanyDraft, found: RegistryCompany): CompanyDraft => ({
	...draft,
	address: found.address || "",
	city: found.city || "",
	entityType: entityTypeOf(draft.country, found.legalForm || "", found.name),
	foundedOn: found.foundedOn || "",
	name: found.name,
	representative: found.representatives?.[0] || "",
});

/** The countries a project accepts, as codes. Empty: it accepts them all. */
export const acceptedCountries = (fromDocuments: unknown[] = [], fromProject: unknown[] = []): string[] => {
	const names = fromDocuments.length ? fromDocuments : fromProject;

	return [...new Set(names.map((name) => countryCode(String(name || ""))).filter(Boolean))];
};
