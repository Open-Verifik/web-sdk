import { BusinessFlowPolicy, CompanyRepresentative } from "../verify-business/verify-business.types";
import { SealKey, SealState } from "./company-flow";
import { hasToVerify, nameOf, ownersSeal, stateOfPerson } from "./owners-flow";
import { isPendingPaper, nextPaper, Paper, papersSeal } from "./papers-flow";

/** What closes the company's file, and what lets the person leave it and come back. */
export type EndingScreen = "review" | "inReview" | "approved" | "declined" | "changes" | "later" | "saved" | "welcome";

export type EndingAction =
	{ do: "another" | "fix" | "goOn" | "later" | "leave" | "link" | "send" | "stay" | "who" } | { do: "open"; part: SealKey };

/** What the server decided. `open`: the person hasn't sent it yet. */
export type Outcome = "open" | "inReview" | "approved" | "declined" | "changes";

/** Only a final answer is shown as one. Any status we don't know is still in review. */
export const outcomeOf = (status: string, isSent: boolean): Outcome => {
	switch (status.toUpperCase()) {
		case "COMPLETED":
		case "COMPLETED_WITHOUT_REPRESENTATIVES":
			return "approved";
		case "FAILED":
			return "declined";
		case "CHANGES_REQUESTED":
			return "changes";
		default:
			return isSent || status.toUpperCase() === "NEEDS_MANUAL_VERIFICATION" ? "inReview" : "open";
	}
};

/** One line of the file: what it has, and whether it holds the sending back. */
export interface FilePart {
	isMissing: boolean;
	key: SealKey;
	/** A text's name and what goes in it, or the words themselves. */
	line: { key?: string; params?: Record<string, unknown>; text?: string };
	state: SealState;
}

export interface FileContent {
	company: { name: string; state: SealState };
	/** Whoever fills this in, among the people. */
	me: string;
	/** The engine wants more people than there are. */
	needsPeople: boolean;
	nameOfPaper: (paper: Paper) => string;
	papers: Paper[];
	people: CompanyRepresentative[];
	policy: BusinessFlowPolicy;
	project: string;
}

/** How many people must have verified before the file can be sent. Most projects let the owners finish later. */
export const verifiedFirst = (policy: BusinessFlowPolicy): number =>
	policy.enableProgressiveTiers === true && policy.tier1RequiresRepresentativeKyc === true
		? Math.max(1, policy.minVerifiedRepresentatives || 1)
		: 0;

const papersPart = ({ nameOfPaper, papers }: FileContent): FilePart => {
	const isMissing = !!nextPaper(papers);
	const needed = papers.filter((paper) => isPendingPaper(paper) && (paper.isNeeded || papers.every(isPendingPaper)));
	const here = papers.filter((paper) => paper.state === "sent" || paper.state === "approved");
	const names = (isMissing ? needed : here).map(nameOfPaper).join(", ");

	return {
		isMissing,
		key: "papers",
		line: isMissing
			? { key: "company.end.part.missing", params: { names } }
			: names
				? { text: names }
				: { key: "company.papers.explained" },
		state: papersSeal(papers),
	};
};

const ownersPart = ({ needsPeople, people, policy, project }: FileContent): FilePart => {
	const needed = people.filter((person) => hasToVerify(person, policy));
	const count = needed.filter((person) => stateOfPerson(person) === "done").length;
	const first = verifiedFirst(policy);
	const isMissing = needsPeople || people.filter((person) => stateOfPerson(person) === "done").length < first;
	const params = { count, needed: first, project, total: needed.length };

	return {
		isMissing,
		key: "owners",
		line: needsPeople
			? { key: "company.end.part.nobody" }
			: isMissing
				? { key: "company.end.part.first", params }
				: !needed.length
					? { text: people.map(nameOf).join(", ") }
					: { key: count < needed.length ? "company.end.part.later" : "company.owners.live.title", params },
		state: ownersSeal(people, policy),
	};
};

/** The file's parts, as the person checks them before sending it or when they come back. */
export const partsOf = (content: FileContent): FilePart[] => {
	const { company, me, people, policy } = content;
	const mine = people.find(({ _id }) => _id === me);

	return [
		{ isMissing: !company.name, key: "company", line: { text: company.name }, state: company.state },
		papersPart(content),
		ownersPart(content),
		...(mine ? [{ isMissing: false, key: "you" as const, line: { text: nameOf(mine) }, state: ownersSeal([mine], policy) }] : []),
	];
};

/** The people whose identity is still pending, by name. */
export const pendingPeople = (people: CompanyRepresentative[], policy: BusinessFlowPolicy): string[] =>
	people.filter((person) => hasToVerify(person, policy) && !["done", "review"].includes(stateOfPerson(person))).map(nameOf);
