import { Paper, PaperDifference, PaperFact, PaperProblem, PaperScreen } from "../papers-flow";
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

export interface PapersTourStep extends Omit<CompanyTourStep, "screen"> {
	paper: PaperScreen;
	problem?: PaperProblem;
	/** How many of the papers are already in. */
	sent: number;
}

export type TourStep = CompanyTourStep | PapersTourStep;

const ASKED: (keyof CompanyDraft)[] = ["country", "taxNumber"];
const KNOWN: (keyof CompanyDraft)[] = [...ASKED, "name", "foundedOn", "address", "city", "representative"];

const ALL = Object.keys(TOUR_COMPANY) as (keyof CompanyDraft)[];
const IN_PAPERS = { has: ALL, registry: "found" as const, sent: 0 };

export const TOUR_STEPS: TourStep[] = [
	{ has: [], name: "Start", registry: null, screen: "start" },
	{ has: [], name: "Country", registry: null, screen: "country" },
	{ has: ASKED, name: "Tax number", registry: null, screen: "taxNumber" },
	{ has: ASKED, name: "Looking it up", registry: null, screen: "lookup" },
	{ has: KNOWN, name: "Is this your company?", registry: "found", screen: "found" },
	{ has: KNOWN, name: "Correct the data", registry: "found", screen: "fix" },
	{ has: ALL, name: "How to reach it", registry: "found", screen: "contact" },
	{ ...IN_PAPERS, name: "Its papers", paper: "papers" },
	{ ...IN_PAPERS, name: "Add a paper", paper: "add" },
	{ ...IN_PAPERS, name: "Photos of its pages", paper: "pages" },
	{ ...IN_PAPERS, name: "Sending it", paper: "sending" },
	{ ...IN_PAPERS, name: "What it says", paper: "says", sent: 1 },
	{ ...IN_PAPERS, name: "Two answers", paper: "differs", sent: 1 },
	{ ...IN_PAPERS, name: "The papers are in", paper: "papers", sent: 2 },
	{ has: ASKED, name: "Company not found", registry: "notFound", screen: "notFound" },
	{ has: ASKED, name: "The registry doesn't answer", registry: "noAnswer", screen: "noAnswer" },
	{
		has: ["name", "entityType", "foundedOn", "address", "city", ...ASKED],
		name: "Fill it in by hand",
		registry: "noAnswer",
		screen: "byHand",
	},
	{ ...IN_PAPERS, name: "A paper that can't be opened", paper: "problem", problem: "broken" },
	{ ...IN_PAPERS, name: "The connection drops", paper: "problem", problem: "offline" },
	{ ...IN_PAPERS, name: "A paper they don't have", paper: "without" },
];

const TOUR_PAPERS: Paper[] = [
	{
		category: "business_document",
		code: "ACTA_CONST_MX",
		isNeeded: true,
		kind: "deed",
		name: "Acta Constitutiva",
		nameKey: "",
		reason: "",
		state: "missing",
	},
	{
		category: "tax_document",
		code: "CSF_SAT_MX",
		isNeeded: true,
		kind: "tax",
		name: "Constancia de Situación Fiscal (RFC)",
		nameKey: "",
		reason: "",
		state: "missing",
	},
	{
		category: "proof_of_address",
		code: "COMP_DOM_MX",
		isNeeded: false,
		kind: "address",
		name: "Comprobante de Domicilio Fiscal",
		nameKey: "",
		reason: "",
		state: "missing",
	},
];

export const TOUR_FACTS: PaperFact[] = [
	{ key: "company.name", value: "Tostadora Luna Clara Café" },
	{ key: "company.papers.says.number", value: "SAMPLE-1208" },
	{ key: "company.byHand.founded", value: "14/03/2019" },
	{ key: "company.representedBy", value: "Valeria Montes Ruiz" },
];

export const TOUR_DIFFERENCES: PaperDifference[] = [{ answer: "Tostadora Luna Clara", field: "name", paper: "Tostadora Luna Clara Café" }];

const drawnPage = (rows: number) =>
	`data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><path fill="#b9b2a6" d="M0 0h300v400H0z"/><path fill="#fff" d="M28 26l246 8-8 342-246-8z"/><path stroke="#26313f" stroke-width="10" d="M54 74l130 4"/><path stroke="#cdd2df" stroke-width="8" d="${Array.from({ length: rows }, (_row, index) => `M52 ${112 + index * 24}l190 6`).join("")}"/></svg>`,
	)}`;

/** Drawn pages, so the tour never asks for the camera. */
export const TOUR_PAGES = [10, 7].map((rows) => ({ bytes: new Uint8Array(), height: 400, url: drawnPage(rows), width: 300 }));

export const tourPapers = (at: number): Paper[] => {
	const step = TOUR_STEPS[at];
	const sent = "sent" in step ? step.sent : 0;

	return TOUR_PAPERS.map((paper, index) => ({ ...paper, state: index < sent ? "sent" : "missing" }));
};

export const tourDraft = (at: number): CompanyDraft => {
	const draft = emptyCompany();

	for (const field of TOUR_STEPS[at].has) draft[field] = TOUR_COMPANY[field];

	return draft;
};

export const tourRegistry = (at: number): RegistryAnswer => TOUR_STEPS[at].registry;
