import { SealState } from "./company-flow";
import { CorporateDocument, DocumentSlotFromApi, MissingDocumentNote, RequestedDocument } from "../verify-business/verify-business.types";

export type PaperKind = "deed" | "tax" | "address" | "bank" | "other";
export type PaperScreen = "papers" | "add" | "pages" | "sending" | "says" | "differs" | "problem" | "without";
export type PaperProblem = "big" | "kind" | "broken" | "offline" | "failed" | "unread" | PaperConcern["kind"];
/** `sent`: it arrived, and a person still has to look at it. Only the reviewer approves a paper. `asked`: the reviewer wants it now. */
export type PaperState = "asked" | "missing" | "explained" | "sent" | "approved" | "rejected";

export interface Paper {
	category: string;
	/** The engine's code for this paper. */
	code: string;
	/** What it says differently from the person's answers, until they say which one is right. */
	differences?: PaperDifference[];
	/** The file that the server has now. */
	documentId?: string;
	isNeeded: boolean;
	kind: PaperKind;
	/** The paper's official name. The client or the country gives it, so it is not translated. */
	name: string;
	/** For a paper without an official name of its own, the text that names it. */
	nameKey: string;
	/** Why the reviewer turned it down or asks for it, in the reviewer's words. */
	reason: string;
	state: PaperState;
}

/** Why a person will look at a paper that could be read: it isn't the one we asked for, or it's from long ago. */
export interface PaperConcern {
	/** The day on a certificate that is too old. */
	issuedOn: string;
	kind: "oldPaper" | "otherPaper";
}

/** What the engine read in a paper. `key` is also its text's name. */
export interface PaperFact {
	key: string;
	value: string;
}

/** Where a paper and the person's answer don't say the same. */
export interface PaperDifference {
	answer: string;
	field: "name" | "taxNumber";
	paper: string;
}

export type PaperAction =
	| { do: "add"; code: string }
	| { do: "answer"; keeps: "answer" | "paper" }
	| { do: "back" | "next" | "other" | "retry" | "without" }
	| { do: "explain"; reason: string }
	| { do: "pages" }
	| { do: "problem"; problem: PaperProblem }
	| { do: "send"; file: File };

/** The server takes 12 MB in all, and a file grows by a third on its way there. */
export const MAX_PAPER_MB = 8;

export const MISSING_REASONS = [
	{
		key: "verifyBusiness.reasonHeldByLegalFinance",
		value: "held_by_legal_finance",
	},
	{
		key: "verifyBusiness.reasonPendingGov",
		value: "pending_government_issuance",
	},
	{ key: "verifyBusiness.reasonOther", value: "other" },
];

const KINDS: Record<string, PaperKind> = {
	bank_document: "bank",
	business_document: "deed",
	bylaws: "deed",
	proof_of_address: "address",
	tax_document: "tax",
};

/** Papers that the engine only names in one language. */
const NAME_KEYS: Record<string, string> = {
	BANK_LETTER_WORLD: "verifyBusiness.slotBankTitle",
	CERT_INC_WORLD: "verifyBusiness.slotBusinessWorldTitle",
	SIGNATORY_POA: "verifyBusiness.slotPoaTitle",
	TAX_CERT_WORLD: "verifyBusiness.slotTaxWorldTitle",
};

/** For when the engine can't say which papers it needs: the two that every company has. */
const EVERY_COMPANY: DocumentSlotFromApi[] = [
	{
		category: "business_document",
		documentType: "CERT_INC_WORLD",
		required: true,
	},
	{ category: "tax_document", documentType: "TAX_CERT_WORLD", required: true },
];

const same = (one: unknown, other: unknown): boolean => String(one || "").toLowerCase() === String(other || "").toLowerCase();

const stateOf = (document: CorporateDocument | undefined, isExplained: boolean): PaperState => {
	if (!document) return isExplained ? "explained" : "missing";

	const status = String(document.status || "").toUpperCase();

	if (status === "REJECTED") return "rejected";

	return ["APPROVED", "VALIDATED", "VERIFIED"].includes(status) ? "approved" : "sent";
};

/** "SHAREHOLDER_LIST" reads as "Shareholder list". A name that somebody wrote stays as it is. */
const readable = (name: string): string =>
	/^([A-Z0-9]+|[a-z0-9]+)(_[A-Za-z0-9]+)*$/.test(name)
		? name.charAt(0).toUpperCase() + name.slice(1).toLowerCase().replace(/_/g, " ")
		: name;

/** What the reviewer asked for and hasn't arrived. A paper that was asked for without a type is any of its category. */
const isAskedFor = (paper: Pick<Paper, "category" | "code">, { category, documentType }: RequestedDocument): boolean =>
	same(documentType, paper.code) || (!documentType && same(category, paper.category));

const withRequests = (papers: Paper[], requests: RequestedDocument[], documents: CorporateDocument[]): Paper[] => {
	const open = requests.filter(({ fulfilledAt }) => !fulfilledAt);
	const isOther = (request: RequestedDocument): boolean => !papers.some((paper) => isAskedFor(paper, request));
	const codeOf = ({ category, documentType }: RequestedDocument): string => documentType || category || "other";
	const others = open.filter(isOther);
	// One that already arrived stays on the list, so the person sees that we have it.
	const arrived = requests.filter(
		(request, index) =>
			request.fulfilledAt &&
			isOther(request) &&
			!others.some((one) => codeOf(one) === codeOf(request)) &&
			requests.findIndex((one) => one.fulfilledAt && codeOf(one) === codeOf(request)) === index,
	);

	return [
		...papers.map((paper): Paper => {
			const request = open.find((one) => isAskedFor(paper, one));

			return request ? { ...paper, isNeeded: true, reason: request.reason || paper.reason, state: "asked" } : paper;
		}),
		...[...others, ...arrived].map((request): Paper => {
			const { category, documentType, fulfilledAt, reason } = request;
			const code = codeOf(request);
			const document = documents.filter((one) => same(one.documentType || one.category, code)).pop();

			return {
				category: category || "other",
				code,
				isNeeded: true,
				kind: KINDS[category || ""] || "other",
				name: readable(documentType || category || ""),
				nameKey: "",
				reason: (fulfilledAt ? document?.rejectionReason : reason) || "",
				state: !fulfilledAt ? "asked" : document ? stateOf(document, false) : "sent",
			};
		}),
	];
};

/** The papers a company has to send, the needed ones first, with what the server already has of each one. */
export const papersFrom = (
	slots: DocumentSlotFromApi[],
	documents: CorporateDocument[],
	notes: MissingDocumentNote[] = [],
	requests: RequestedDocument[] = [],
): Paper[] => {
	const current = documents.filter((document) => !document.supersededAt);

	const own = (slots.length ? slots : EVERY_COMPANY)
		// The power of attorney belongs to the person who signs, not to the company's papers.
		.filter((slot) => slot?.category && !slot.conditional)
		.map((slot): Paper => {
			const code = slot.documentType || slot.category;
			const sent = current.filter((document) =>
				document.documentType ? same(document.documentType, code) : document.category === slot.category,
			);
			const document = sent[sent.length - 1];

			return {
				category: slot.category,
				code,
				documentId: document?._id || "",
				isNeeded: slot.required,
				kind: KINDS[slot.category] || "other",
				name: slot.title || "",
				nameKey: NAME_KEYS[code] || "",
				reason: document?.rejectionReason || "",
				state: stateOf(
					document,
					notes.some((note) => same(note.documentType || note.category, note.documentType ? code : slot.category)),
				),
			};
		});

	const papers = withRequests(own, requests, current);

	return [...papers.filter((paper) => paper.isNeeded), ...papers.filter((paper) => !paper.isNeeded)];
};

/** The questions that a paper left open: somebody closed the page before saying which answer is right. */
export const withQuestions = (
	papers: Paper[],
	documents: CorporateDocument[],
	draft: { name: string; taxNumber: string },
	isAnswered: (documentId: string) => boolean,
): Paper[] =>
	papers.map((paper): Paper => {
		if (paper.state !== "sent" || !paper.documentId || isAnswered(paper.documentId)) return paper;

		const document = documents.find(({ _id }) => _id === paper.documentId) || null;
		const differences = differencesFrom(document)
			.map((one) => ({ ...one, answer: draft[one.field].trim() || one.answer }))
			.filter((one) => (one.field === "name" ? !same(one.answer, one.paper) : !isSameNumber(one.answer, one.paper)));

		return differences.length ? { ...paper, differences } : paper;
	});

export const hasQuestion = (paper: Paper): boolean => !!paper.differences?.length;

export const isPendingPaper = (paper: Paper): boolean => ["asked", "missing", "rejected"].includes(paper.state);

/** The paper to ask for next. With nothing marked as needed, the engine still wants one. */
export const nextPaper = (papers: Paper[]): Paper | null => {
	const needed = papers.filter((paper) => paper.isNeeded);

	if (needed.length) return needed.find(isPendingPaper) || null;

	return papers.every(isPendingPaper) ? papers[0] || null : null;
};

/** Nobody has approved the papers when the person sends them, so the seal waits for the reviewer. */
export const papersSeal = (papers: Paper[]): SealState => {
	const needed = papers.filter((paper) => paper.isNeeded);
	const counted = needed.length ? needed : papers.filter((paper) => !isPendingPaper(paper));

	if (!counted.length || nextPaper(papers)) return "empty";

	return counted.every((paper) => paper.state === "approved") ? "done" : "waiting";
};

/** The official name, and what it says in brackets apart. */
export const splitName = (name: string): { detail: string; title: string } => {
	const [, title, detail] = name.match(/^(.+?)\s*\(([^()]+)\)\s*$/) || [];

	return title ? { detail, title } : { detail: "", title: name };
};

/** What we show of a reading, in order. The rest stays for the reviewer. */
const FACTS: Record<string, string> = {
	legalName: "company.name",
	taxId: "company.taxNumber",
	registrationNumber: "company.papers.says.number",
	incorporationDate: "company.byHand.founded",
	issuanceDate: "company.papers.says.issued",
	registeredAddress: "company.address",
	city: "company.byHand.city",
	legalRepresentativeName: "company.representedBy",
	bankName: "company.papers.looks.bank",
	accountNumber: "company.papers.looks.account",
};

export const factsFrom = (document: CorporateDocument | null): PaperFact[] => {
	const read = document?.ocrData?.["extraction"] || {};

	return Object.keys(FACTS)
		.map((name) => ({
			// On the bylaws this is the date of the paper itself.
			key: name === "incorporationDate" && /^ESTATUTOS/i.test(document?.documentType || "") ? FACTS["issuanceDate"] : FACTS[name],
			value: String(read[name] ?? "").trim(),
		}))
		.filter((fact) => fact.value);
};

/** The reader looked at it and found nothing. When nobody read it, the company has nothing to fix. */
export const isUnread = (document: CorporateDocument | null): boolean =>
	document?.ocrData?.["ocrSource"] === "gemini" && !document.ocrData["fields"]?.length && !factsFrom(document).length;

export const concernFrom = (document: CorporateDocument | null): PaperConcern | null => {
	const found: { issuedOn?: unknown; kind?: string }[] = document?.ocrData?.["concerns"] || [];

	for (const { issuedOn, kind } of found) {
		if (kind === "oldPaper" || kind === "otherPaper") return { issuedOn: String(issuedOn || ""), kind };
	}

	return null;
};

const digits = (value: string): string => value.replace(/\D/g, "");

/** A tax number with its check digit is the same number. */
const isSameNumber = (answer: string, paper: string): boolean => {
	const [one, other] = [digits(answer), digits(paper)];

	return one === other || (other.length === one.length + 1 && other.startsWith(one));
};

export const differencesFrom = (document: CorporateDocument | null): PaperDifference[] => {
	// What another kind of paper says is no reason to change the company's answers.
	if (concernFrom(document)?.kind === "otherPaper") return [];

	const found: { declared?: unknown; extracted?: unknown; field?: string }[] = document?.ocrData?.["discrepancies"] || [];

	return found.flatMap(({ declared, extracted, field }): PaperDifference[] => {
		const [answer, paper] = [String(declared || "").trim(), String(extracted || "").trim()];

		if (!answer || !paper) return [];
		if (field === "legalName") return [{ answer, field: "name", paper }];

		return field === "taxId" && !isSameNumber(answer, paper) ? [{ answer, field: "taxNumber", paper }] : [];
	});
};
