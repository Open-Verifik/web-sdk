import { Paper, PaperConcern, PaperDifference, PaperFact, PaperProblem, PaperScreen } from "../papers-flow";
import { CompanyRepresentative } from "../../verify-business/verify-business.types";
import { emptyPerson, OwnersScreen, PersonDraft, PersonKind, personNamed } from "../owners-flow";
import { CompanyDraft, CompanyScreen, emptyCompany, RegistryAnswer } from "../company-flow";
import { EndingScreen } from "../ending-flow";
import { PersonScreen } from "../person-flow";
import { TOUR_BACKDROPS, TourChapter, TourStop } from "../../tour/tour";
import { TourStep as CameraStep } from "../../verify-v4/tour/v4-tour.data";

/** An invented company, so every page can be shown without a real one. */
const TOUR_COMPANY: CompanyDraft = {
	address: "Av. Roble 120",
	city: "Bogotá",
	country: "CO",
	email: "hola@lunaclara.example",
	entityType: "SAS",
	foundedOn: "2019-03-14",
	name: "Tostadora Luna Clara",
	phone: "+57 601 555 0130",
	representative: "Maria Montes Ruiz",
	taxNumber: "900000000-0",
	website: "lunaclara.example",
};

/** The street is what a project has until it picks something else. */
export const COMPANY_BACKDROPS = [{ id: "scene", name: "Street" }, ...TOUR_BACKDROPS.map((option) => (option.id === "solid" ? { ...option, id: "plain" } : option))];

export const TOUR_PROJECT = "Aurora Workspaces";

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

export interface OwnersTourStep extends Omit<CompanyTourStep, "screen"> {
	/** Two of them answered from their link. */
	answers?: boolean;
	/** How far each person has got. */
	kyc: ("COMPLETED" | "FAILED" | "INVITED" | "NOT_INVITED" | "STARTED")[];
	kind?: PersonKind;
	owners: OwnersScreen;
}

/** A person's own ID and face. `camera` is a page of SmartEnroll. */
export interface PersonTourStep extends Omit<CompanyTourStep, "screen"> {
	camera?: CameraStep;
	/** Whoever fills the company in. Everyone else opened a link. */
	isMe?: boolean;
	isOnlyLink?: boolean;
	/** The link was the company's own. */
	isCompanys?: boolean;
	person: PersonScreen | null;
}

/** The end of the file, and leaving it to come back. */
export interface EndingTourStep extends Omit<CompanyTourStep, "screen"> {
	ending: EndingScreen;
	kyc: OwnersTourStep["kyc"];
}

export type TourStep = CompanyTourStep | EndingTourStep | OwnersTourStep | PapersTourStep | PersonTourStep;

const ASKED: (keyof CompanyDraft)[] = ["country", "taxNumber"];
const KNOWN: (keyof CompanyDraft)[] = [...ASKED, "name", "foundedOn", "address", "city", "representative"];

const ALL = Object.keys(TOUR_COMPANY) as (keyof CompanyDraft)[];
const IN_OWNERS = { has: ALL, registry: "found" as const };
const NEW = "NOT_INVITED" as const;
const MINE = { has: ALL, isMe: true, registry: "found" as const };
const THEIRS = { has: ALL, registry: "found" as const };
const ENDING = { has: ALL, kyc: ["COMPLETED", "COMPLETED", "INVITED"] as OwnersTourStep["kyc"], registry: "found" as const };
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
	{ ...IN_OWNERS, kyc: [], name: "Who signs", owners: "sign" },
	{ ...IN_OWNERS, kind: "me", kyc: [], name: "Whoever signs", owners: "person" },
	{ ...IN_OWNERS, kind: "owner", kyc: [NEW, NEW], name: "Add an owner", owners: "person" },
	{ ...IN_OWNERS, kyc: [NEW, NEW, NEW], name: "The owners", owners: "owners" },
	{ ...IN_OWNERS, kyc: [NEW, NEW, NEW], name: "A link for each owner", owners: "links" },
	{ ...IN_OWNERS, kyc: [NEW, "INVITED", "STARTED"], name: "Who has verified", owners: "live" },
	{ ...MINE, name: "Your own ID and face", person: "you" },
	{ ...MINE, camera: "handoff", name: "On a computer, go on with the phone", person: null },
	{ ...MINE, camera: "front", name: "Photo of the ID", person: null },
	{ ...MINE, camera: "selfie", name: "The face", person: null },
	{ ...MINE, name: "Your seal lands", person: "passed" },
	{ ...IN_OWNERS, kyc: ["COMPLETED", "INVITED", "STARTED"], name: "One of three verified", owners: "live" },
	{ ...THEIRS, name: "An owner opens their link", person: "start" },
	{ ...THEIRS, name: "Their share", person: "share" },
	{ ...THEIRS, name: "Their ID and face", person: "you" },
	{ ...THEIRS, name: "The owner is done", person: "passed" },
	{ ...ENDING, ending: "review", name: "Check it and send it" },
	{ ...ENDING, ending: "inReview", name: "In review" },
	{ ...ENDING, ending: "approved", kyc: ["COMPLETED", "COMPLETED", "COMPLETED"], name: "Approved" },
	{ has: ASKED, name: "Company not found", registry: "notFound", screen: "notFound" },
	{ has: ASKED, name: "The registry doesn't answer", registry: "noAnswer", screen: "noAnswer" },
	{
		has: ["name", "entityType", "foundedOn", "address", "city", ...ASKED],
		name: "Fill it in by hand",
		registry: "noAnswer",
		screen: "byHand",
	},
	{ ...IN_PAPERS, name: "A paper that can't be opened", paper: "problem", problem: "broken" },
	{ ...IN_PAPERS, name: "A paper that can't be read", paper: "problem", problem: "unread" },
	{ ...IN_PAPERS, name: "It isn't the paper we asked for", paper: "problem", problem: "otherPaper" },
	{ ...IN_PAPERS, name: "A certificate that is too old", paper: "problem", problem: "oldPaper" },
	{ ...IN_PAPERS, name: "The connection drops", paper: "problem", problem: "offline" },
	{ ...IN_PAPERS, name: "A paper they don't have", paper: "without" },
	{ ...IN_OWNERS, kyc: ["COMPLETED", "COMPLETED", "FAILED"], name: "An owner couldn't verify", owners: "live" },
	{ ...IN_OWNERS, answers: true, kyc: ["COMPLETED", "INVITED", "STARTED"], name: "An owner says something else", owners: "live" },
	{ ...THEIRS, name: "The owner has another share", person: "otherShare" },
	{ ...THEIRS, name: "The owner doesn't know the company", person: "stranger" },
	{ ...THEIRS, name: "The owner said no", person: "told" },
	{ ...THEIRS, name: "They don't want to show their ID", person: "declined" },
	{ ...THEIRS, name: "Somebody has to look at it", person: "received" },
	{ ...THEIRS, name: "The owner couldn't verify", person: "failed" },
	{ ...THEIRS, isOnlyLink: true, name: "The link expired", person: "expired" },
	{ ...THEIRS, isOnlyLink: true, name: "A new link is on its way", person: "renewed" },
	{ ...THEIRS, isOnlyLink: true, name: "An older link", person: "replaced" },
	{ ...ENDING, ending: "changes", name: "One paper is missing" },
	{ ...ENDING, ending: "declined", name: "Not approved" },
	{ ...ENDING, ending: "later", kyc: ["COMPLETED", "INVITED", "STARTED"], name: "Leave it for later" },
	{ ...ENDING, ending: "saved", kyc: ["COMPLETED", "INVITED", "STARTED"], name: "The company's link is on its way" },
	{ ...ENDING, ending: "welcome", kyc: ["COMPLETED", "INVITED", "STARTED"], name: "Back on another day" },
	{ ...THEIRS, isCompanys: true, isOnlyLink: true, name: "The company's link expired", person: "expired" },
];

/** Each page goes by its name. */
export const COMPANY_STOPS: TourStop[] = TOUR_STEPS.map((step) => ({
	id: step.name,
	name: step.name,
	only: "camera" in step && step.camera === "handoff" ? "computer" : undefined,
}));

/** From one page to another, both included. */
const between = (first: string, last: string): string[] => {
	const names = TOUR_STEPS.map(({ name }) => name);

	return names.slice(names.indexOf(first), names.indexOf(last) + 1);
};

export const COMPANY_CHAPTERS: TourChapter[] = [
	{ id: "whole", name: "The whole check", stops: between("Start", "Approved") },
	{
		id: "company",
		name: "The company",
		stops: [...between("Start", "How to reach it"), "Fill it in by hand"],
	},
	{ id: "papers", name: "Its papers", stops: between("Its papers", "The papers are in") },
	{ id: "owners", name: "The owners", stops: between("Who signs", "Who has verified") },
	{ id: "me", name: "Your own ID and face", stops: between("Your own ID and face", "One of three verified") },
	{ id: "owner", name: "What an owner sees", stops: between("An owner opens their link", "The owner is done") },
	{
		id: "answer",
		name: "The review",
		stops: [...between("Check it and send it", "Approved"), "One paper is missing", "Not approved"],
	},
	{ id: "later", name: "Leave and come back", stops: between("Leave it for later", "Back on another day") },
	{
		id: "wrong",
		name: "When something goes wrong",
		stops: [
			"Company not found",
			"The registry doesn't answer",
			...between("A paper that can't be opened", "An older link"),
			"The company's link expired",
		],
	},
];

const person = (firstName: string, lastName: string, share: number, email: string, phone = ""): CompanyRepresentative => ({
	_id: firstName,
	documentNumber: `SAMPLE-${share}`,
	documentType: "CC",
	email,
	firstName,
	isUBO: true,
	lastName,
	ownershipPercentage: share,
	phone,
	role: "beneficial_owner",
});

const TOUR_PEOPLE: CompanyRepresentative[] = [
	{ ...person("Maria", "Montes Ruiz", 47, "hola@lunaclara.example"), role: "legal_representative" },
	person("Inés", "Cerro Alto", 28, "", "+57 300 555 0160"),
	person("Diego", "Salas Prieto", 25, "diego@example.com"),
];

const TOUR_ANSWERS: CompanyRepresentative["ownAnswer"][] = [
	null,
	{ answer: "declined" },
	{ answer: "different_share", companyShare: 25, statedShare: 20 },
];

/** The owner whose link the tour opens. */
export const TOUR_OWNER = { name: "Diego Salas Prieto", sentTo: "d•••@example.com", share: 25 };

/** The company's own address, as its pages show it once the link left. */
export const TOUR_COMPANY_SENT_TO = "h•••@lunaclara.example";

export const TOUR_DECIDED = "2026-12-28T17:20:00Z";
export const TOUR_SENT = "2026-12-28T15:04:00Z";
export const TOUR_OPEN_UNTIL = "2027-01-04T12:00:00Z";

export const TOUR_EXPIRED = "2026-12-20T12:00:00Z";

export const TOUR_ME = "Maria";

export const tourPeople = (at: number): CompanyRepresentative[] => {
	const step = TOUR_STEPS[at];

	if (!("kyc" in step)) return [];

	return step.kyc.map((kycStatus, index) => ({
		...TOUR_PEOPLE[index],
		kycStatus,
		ownAnswer: "answers" in step && step.answers ? TOUR_ANSWERS[index] : null,
	}));
};

export const tourPerson = (at: number): PersonDraft => {
	const step = TOUR_STEPS[at];

	if (!("kind" in step)) return emptyPerson("CO");
	if (step.kind === "me") return { ...personNamed(TOUR_COMPANY.representative, "CO"), documentNumber: "SAMPLE-47", share: "47" };

	return { ...emptyPerson("CO"), documentNumber: "SAMPLE-25", firstName: "Diego", lastName: "Salas Prieto", share: "25" };
};

const TOUR_REASON = "One from the last 3 months, please";

const TOUR_PAPERS: Paper[] = [
	{
		category: "business_document",
		code: "CAMCOM_CO",
		isNeeded: true,
		kind: "deed",
		name: "Certificado de Existencia y Representación Legal (Cámara de Comercio)",
		nameKey: "",
		reason: "",
		state: "missing",
	},
	{
		category: "tax_document",
		code: "RUT_CO",
		isNeeded: true,
		kind: "tax",
		name: "Registro Único Tributario (RUT)",
		nameKey: "",
		reason: "",
		state: "missing",
	},
	{
		category: "proof_of_address",
		code: "DOMICILIO_CO",
		isNeeded: false,
		kind: "address",
		name: "Comprobante de Domicilio Fiscal / Recibo de Servicios Públicos",
		nameKey: "",
		reason: "",
		state: "missing",
	},
];

export const TOUR_FACTS: PaperFact[] = [
	{ key: "company.name", value: "Tostadora Luna Clara Café" },
	{ key: "company.papers.says.number", value: "SAMPLE-1208" },
	{ key: "company.byHand.founded", value: "14/03/2019" },
	{ key: "company.representedBy", value: "Maria Montes Ruiz" },
];

export const TOUR_CONCERN: PaperConcern = { issuedOn: "2019-03-14", kind: "oldPaper" };

export const TOUR_DIFFERENCES: PaperDifference[] = [{ answer: "Tostadora Luna Clara", field: "name", paper: "Tostadora Luna Clara Café" }];

const drawnPage = (rows: number) =>
	`data:image/svg+xml,${encodeURIComponent(
		`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400"><path fill="#b9b2a6" d="M0 0h300v400H0z"/><path fill="#fff" d="M28 26l246 8-8 342-246-8z"/><path stroke="#26313f" stroke-width="10" d="M54 74l130 4"/><path stroke="#cdd2df" stroke-width="8" d="${Array.from({ length: rows }, (_row, index) => `M52 ${112 + index * 24}l190 6`).join("")}"/></svg>`,
	)}`;

/** Drawn pages, so the tour never asks for the camera. */
export const TOUR_PAGES = [10, 7].map((rows) => ({ bytes: new Uint8Array(), height: 400, url: drawnPage(rows), width: 300 }));

export const tourPapers = (at: number): Paper[] => {
	const step = TOUR_STEPS[at];
	const sent = "sent" in step ? step.sent : "owners" in step || "person" in step || "ending" in step ? 2 : 0;

	const papers = TOUR_PAPERS.map((paper, index): Paper => ({ ...paper, state: index < sent ? "sent" : "missing" }));

	// The words are the reviewer's own, so they are not translated.
	return "ending" in step && step.ending === "changes"
		? papers.map((paper) => (paper.kind === "address" ? { ...paper, isNeeded: true, reason: TOUR_REASON, state: "asked" } : paper))
		: papers;
};

export const tourDraft = (at: number): CompanyDraft => {
	const draft = emptyCompany();

	for (const field of TOUR_STEPS[at].has) draft[field] = TOUR_COMPANY[field];

	return draft;
};

export const tourRegistry = (at: number): RegistryAnswer => TOUR_STEPS[at].registry;
