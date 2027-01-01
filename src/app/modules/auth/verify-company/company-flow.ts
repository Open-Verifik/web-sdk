export type CompanyScreen =
	| "start"
	| "country"
	| "taxNumber"
	| "lookup"
	| "found"
	| "fix"
	| "notFound"
	| "noAnswer"
	| "byHand"
	| "contact"
	| "opening"
	| "cannotOpen"
	| "linkOver"
	| "unavailable";

export type CompanyAction = "back" | "byHand" | "fix" | "next" | "notMine" | "retry";

export type SealKey = "company" | "papers" | "owners" | "you";
/** `waiting`: the check started, but its source has not answered. It is never shown as passed. */
export type SealState = "empty" | "waiting" | "done";

/** The papers inside the file: the registry's record, the documents, the owners. */
export type FileSheet = "record" | "papers" | "owners";

/** What the official registry said. `null`: nobody asked it yet. */
export type RegistryAnswer = "found" | "notFound" | "noAnswer" | null;

export interface CompanyDraft {
	address: string;
	city: string;
	country: string;
	email: string;
	/** The engine's code for the kind of company, such as `SAS`. */
	entityType: string;
	/** `yyyy-mm-dd` */
	foundedOn: string;
	name: string;
	phone: string;
	representative: string;
	taxNumber: string;
	website: string;
}

export const emptyCompany = (): CompanyDraft => ({
	address: "",
	city: "",
	country: "",
	email: "",
	entityType: "",
	foundedOn: "",
	name: "",
	phone: "",
	representative: "",
	taxNumber: "",
	website: "",
});

export const SEAL_KEYS: SealKey[] = ["company", "papers", "owners", "you"];

/** The countries drawn as big choices. The rest come from the list below them. */
export const MAIN_COUNTRIES = ["MX", "CO", "BR", "CL", "PE", "US"];
export const OTHER_COUNTRIES = ["PA", "CR", "ES", "CA"];
/** The engine's code for a country without its own rules. */
export const ANY_COUNTRY = "WORLD";

/** What each country calls its tax number. Proper names: they are not translated. */
export const TAX_NUMBER_NAMES: Record<string, string> = {
	BR: "CNPJ",
	CA: "BN",
	CL: "RUT",
	CO: "NIT",
	CR: "Cédula jurídica",
	ES: "NIF",
	MX: "RFC",
	PA: "RUC",
	PE: "RUC",
	US: "EIN",
};

/** Where the person goes from each screen. `registry` only matters while looking the company up. */
export const nextCompanyScreen = (
	screen: CompanyScreen,
	action: CompanyAction,
	registry: RegistryAnswer = null,
	canLookUp = true,
): CompanyScreen => {
	if (action === "byHand") return "byHand";
	if (action === "fix") return "fix";
	if (action === "notMine") return "taxNumber";
	if (action === "retry") return "lookup";

	if (action === "back") {
		switch (screen) {
			case "taxNumber":
				return "country";
			case "lookup":
			case "found":
			case "notFound":
			case "noAnswer":
				return "taxNumber";
			case "fix":
				return "found";
			case "byHand":
				return registry === "noAnswer" || registry === "notFound" ? registry : "taxNumber";
			case "contact":
				return registry === "found" ? "found" : "byHand";
			default:
				return "start";
		}
	}

	switch (screen) {
		case "start":
			return "country";
		case "country":
			return "taxNumber";
		case "taxNumber":
			return canLookUp ? "lookup" : "byHand";
		case "lookup":
			return registry || "noAnswer";
		default:
			return "contact";
	}
};

/** The company's seal lands only when the registry knows the company. */
export const companySeal = (registry: RegistryAnswer): SealState => {
	if (registry === "found") return "done";

	return registry === "noAnswer" ? "waiting" : "empty";
};

/** The name on the file, in two lines at most. */
export const nameLines = (name: string, size = 17): string[] => {
	const lines: string[] = [];

	for (const word of name.trim().split(/\s+/).filter(Boolean)) {
		const last = lines[lines.length - 1];

		if (last !== undefined && `${last} ${word}`.length <= size) lines[lines.length - 1] = `${last} ${word}`;
		else lines.push(word);
	}

	const shown = lines.slice(0, 2).map((line) => (line.length > size ? `${line.slice(0, size - 1)}…` : line));

	if (lines.length > 2 && !shown[1].endsWith("…")) shown[1] = `${shown[1].slice(0, size - 1)}…`;

	return shown;
};

export type CompanyField = keyof CompanyDraft;

const NEEDED: Partial<Record<CompanyScreen, CompanyField[]>> = {
	byHand: ["name", "entityType", "foundedOn", "address", "city"],
	contact: ["email", "phone"],
	fix: ["name", "address", "representative"],
	taxNumber: ["taxNumber"],
};

/** The fields that still need the person, in the order they are on the screen. */
export const missingFields = (screen: CompanyScreen, draft: CompanyDraft): CompanyField[] =>
	(NEEDED[screen] || []).filter((field) => {
		const value = draft[field].trim();

		if (field === "email") return !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
		if (field === "phone") return value.replace(/\D/g, "").length < 7;
		if (field === "taxNumber") return value.length < 4;

		if (field === "foundedOn") return !/^\d{4}-\d{2}-\d{2}$/.test(value) || value > new Date().toISOString().slice(0, 10);
		if (field === "entityType") return !value;

		return value.length < 2;
	});
