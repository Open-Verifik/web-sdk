import { CompanyDraft, CompanyScreen, emptyCompany, RegistryAnswer } from "../company-flow";

/** An invented company, so every page can be shown without a real one. */
const TOUR_COMPANY: CompanyDraft = {
	address: "Av. Roble 120",
	city: "Ciudad de México",
	country: "MX",
	email: "hola@lunaclara.example",
	entityType: "SA_DE_CV",
	foundedOn: "2019-03-14",
	name: "Tostadora Luna Clara",
	phone: "+52 55 5010 2030",
	representative: "Valeria Montes Ruiz",
	taxNumber: "TLC000000AB1",
	website: "lunaclara.example",
};

export const TOUR_PROJECT = "Aurora Workspaces";

export const TOUR_COLORS = [
	{ color: "#2642ff", name: "Blue" },
	{ color: "#0d6b62", name: "Green" },
	{ color: "#ffb800", name: "Yellow" },
	{ color: "#1a1919", name: "Black" },
];

export interface CompanyTourStep {
	/** What the person has filled in by then. */
	has: (keyof CompanyDraft)[];
	name: string;
	registry: RegistryAnswer;
	screen: CompanyScreen;
}

const ASKED: (keyof CompanyDraft)[] = ["country", "taxNumber"];
const KNOWN: (keyof CompanyDraft)[] = [...ASKED, "name", "foundedOn", "address", "city", "representative"];

export const TOUR_STEPS: CompanyTourStep[] = [
	{ has: [], name: "Start", registry: null, screen: "start" },
	{ has: [], name: "Country", registry: null, screen: "country" },
	{ has: ASKED, name: "Tax number", registry: null, screen: "taxNumber" },
	{ has: ASKED, name: "Looking it up", registry: null, screen: "lookup" },
	{ has: KNOWN, name: "Is this your company?", registry: "found", screen: "found" },
	{ has: KNOWN, name: "Correct the data", registry: "found", screen: "fix" },
	{ has: Object.keys(TOUR_COMPANY) as (keyof CompanyDraft)[], name: "How to reach it", registry: "found", screen: "contact" },
	{ has: ASKED, name: "Company not found", registry: "notFound", screen: "notFound" },
	{ has: ASKED, name: "The registry doesn't answer", registry: "noAnswer", screen: "noAnswer" },
	{ has: ["name", "entityType", "foundedOn", "address", "city", ...ASKED], name: "Fill it in by hand", registry: "noAnswer", screen: "byHand" },
];

export const tourDraft = (at: number): CompanyDraft => {
	const draft = emptyCompany();

	for (const field of TOUR_STEPS[at].has) draft[field] = TOUR_COMPANY[field];

	return draft;
};

export const tourRegistry = (at: number): RegistryAnswer => TOUR_STEPS[at].registry;
