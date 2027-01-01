import { SealKey, SealState, FileSheet } from "./company-flow";

/** What a person sees around their ID and their face. The camera and the reading of the ID are SmartEnroll's. */
export type PersonScreen =
	| "start"
	| "share"
	| "otherShare"
	| "stranger"
	| "told"
	| "you"
	| "declined"
	| "passed"
	| "received"
	| "failed"
	| "expired"
	| "renewed"
	| "replaced"
	| "linkOver"
	| "cannotOpen";

/** Why someone can't be the person the company wrote down. The company only learns that they said no. */
export type Denial = "fraud" | "not_owner" | "wrong_person";

export type PersonAction =
	| { do: "agree" | "another" | "back" | "decline" | "ids" | "next" | "otherShare" | "renew" | "retry" | "return" | "stranger" }
	| { answer: Denial; do: "deny" }
	| { do: "share"; share: number };

/** What the company's own page hands over, so the same file is beside this step too. */
export interface CompanyBefore {
	language: string;
	representative: string;
	seals: Partial<Record<SealKey, SealState>>;
	sheets: FileSheet[];
	token: string;
}

export interface PersonAnswer {
	answer: string;
	companyShare?: number;
	statedShare?: number;
}

/** What the server says about a link that no longer works. */
export interface DeadLink {
	canRenew: boolean;
	channel?: "email" | "phone";
	expiredAt?: string;
	/** The link was the company's own, not a person's. */
	isCompanys?: boolean;
	projectId: string;
	sentTo?: string;
}

/** A share is asked once. If the company writes another one, it's asked again. */
export const asksShare = (share: number, ownAnswer?: PersonAnswer | null): boolean =>
	share > 0 && !(["confirmed", "different_share"].includes(ownAnswer?.answer || "") && ownAnswer?.companyShare === share);

export interface PersonState {
	/** They agreed on this device, or began on it before. */
	hasBegun: boolean;
	intro: PersonScreen | null;
	isMe: boolean;
	/** This phone took over from a computer, where the person already agreed. */
	isPhoneOfComputer: boolean;
	problem: "connection" | "link" | null;
	/** Where the shared engine is. */
	screen: string;
	status?: string;
	/** The ID ran out of tries. */
	wasRefused: boolean;
}

/** The page to draw, or `null` when the step belongs to the camera. */
export const personScreen = (state: PersonState): PersonScreen | null => {
	const { hasBegun, intro, isMe, isPhoneOfComputer, problem, screen, status, wasRefused } = state;

	if (screen === "loading" || screen === "upgrade" || screen === "countryBlocked") return null;
	if (screen === "error" && problem) return problem === "link" ? "linkOver" : "cannotOpen";
	if (intro === "told") return "told";
	if (screen === "submitted" || screen === "humanId") {
		if (wasRefused || status === "FAILED") return "failed";

		return status === "COMPLETED" ? "passed" : "received";
	}
	// Nobody reaches the camera without having agreed.
	if (screen === "consent" || screen === "kycPrompt" || screen === "decline") return intro || (isMe || hasBegun ? "you" : "start");
	if (isPhoneOfComputer || hasBegun) return null;

	return intro || (isMe ? "you" : "start");
};
