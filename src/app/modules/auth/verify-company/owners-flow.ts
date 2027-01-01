import { BusinessFlowPolicy, CompanyRepresentative } from "../verify-business/verify-business.types";
import { SealState } from "./company-flow";

export type OwnersScreen = "sign" | "person" | "owners" | "links" | "live";

/** `me`: whoever is filling this in. `signer`: the legal representative, when it's someone else. */
export type PersonKind = "me" | "owner" | "signer";

export type PersonState = "declined" | "done" | "failed" | "invited" | "review" | "started" | "waiting";

export interface PersonDraft {
	documentNumber: string;
	documentType: string;
	firstName: string;
	lastName: string;
	/** As the person wrote it. */
	share: string;
}

export interface Contact {
	by: "email" | "phone";
	id: string;
	to: string;
}

export type OwnersAction =
	| { do: "add" | "back" | "change" | "iSign" | "later" | "next" | "otherSigns" | "remove" | "verifyMe" }
	| { do: "contact" | "edit" | "remind"; id: string }
	| { do: "save"; person: PersonDraft }
	| { do: "send"; contacts: Contact[] };

/** From this share up, the law sees an owner who has to be known. The engine uses the same number. */
export const OWNER_SHARE = 25;

export const ID_TYPES = ["ID", "PASSPORT"];
/** In Colombia the engine tells a citizen's card from a foreigner's. There, "ID" is one from another country. */
export const COLOMBIAN_ID_TYPES = ["CC", "CE", "PASSPORT", "ID"];

export const idTypesOf = (country: string): string[] => (country === "CO" ? COLOMBIAN_ID_TYPES : ID_TYPES);

/** The words for each kind of ID, under "company.owners.id". */
export const idWordOf = (type: string, country: string): string => (country === "CO" && type === "ID" ? "ABROAD" : type);

export const emptyPerson = (country = ""): PersonDraft => ({
	documentNumber: "",
	documentType: idTypesOf(country)[0],
	firstName: "",
	lastName: "",
	share: "",
});

/** A full name in its two halves, to start from. The person corrects it if the halves are wrong. */
export const personNamed = (name: string, country: string): PersonDraft => {
	const words = name.trim().split(/\s+/).filter(Boolean);
	const half = Math.max(1, Math.floor(words.length / 2));

	return { ...emptyPerson(country), firstName: words.slice(0, half).join(" "), lastName: words.slice(half).join(" ") };
};

export const draftOf = (person: CompanyRepresentative): PersonDraft => ({
	documentNumber: person.documentNumber,
	documentType: person.documentType,
	firstName: person.firstName,
	lastName: person.lastName,
	share: String(person.ownershipPercentage || 0),
});

/** What can be part of a share: digits and one decimal mark. */
const onlyShare = (text: string): string => {
	const [whole, ...decimals] = text.normalize("NFKC").replace(/[^\d.,]/g, "").split(/(?=[.,])/);

	return (whole || "") + decimals.map((part, index) => (index ? part.slice(1) : part)).join("");
};

/** Takes out of the box what isn't part of a share, and leaves the cursor where the person was writing. */
export const readShare = (box: HTMLInputElement): string => {
	const clean = onlyShare(box.value);

	if (clean !== box.value) {
		const cursor = onlyShare(box.value.slice(0, box.selectionStart ?? box.value.length)).length;

		box.value = clean;
		box.setSelectionRange(cursor, cursor);
	}

	return clean;
};

/** The number in what the person wrote: "33,3 %" is 33.3. Not a number: `null`. */
export const shareOf = (text: string): number | null => {
	const clean = text.trim().replace(/\s*%$/, "").replace(",", ".");

	return /^\d{1,3}(\.\d+)?$/.test(clean) && Number(clean) <= 100 ? Number(clean) : null;
};

/** What the others leave free, without the noise of decimals. */
export const freeShare = (people: CompanyRepresentative[], exceptId = ""): number => {
	const taken = people.filter(({ _id }) => _id !== exceptId).reduce((sum, person) => sum + (Number(person.ownershipPercentage) || 0), 0);

	return Math.max(0, Math.round((100 - taken) * 100) / 100);
};

export type PersonField = keyof PersonDraft;

/** The fields that still need the person, in the order they are on the screen. */
export const missingInPerson = (draft: PersonDraft, asksShare: boolean, free: number): PersonField[] => {
	const missing = (["firstName", "lastName", "documentNumber"] as PersonField[]).filter(
		(field) => draft[field].trim().length < (field === "documentNumber" ? 4 : 1),
	);
	const share = shareOf(draft.share);

	return asksShare && (share === null || share > free) ? [...missing, "share"] : missing;
};

export const nameOf = (person: Pick<CompanyRepresentative, "firstName" | "lastName">): string =>
	`${person.firstName} ${person.lastName}`.trim();

export const initialsOf = (person: Pick<CompanyRepresentative, "firstName" | "lastName">): string =>
	`${[...person.firstName][0] || ""}${[...person.lastName][0] || ""}`.toUpperCase();

/** Who has to show their ID: whoever signs, and whoever owns enough. */
export const hasToVerify = (person: CompanyRepresentative, policy: Pick<BusinessFlowPolicy, "requireRepresentativeKyc">): boolean =>
	policy.requireRepresentativeKyc !== false &&
	(person.role === "legal_representative" || person.isUBO || person.ownershipPercentage >= OWNER_SHARE);

/** The engine and today's pages name the same states differently. An unknown one is never shown as passed. */
export const stateOfPerson = (person: CompanyRepresentative): PersonState => {
	if (person.kycStatus !== "COMPLETED") {
		if (person.ownAnswer?.answer === "declined") return "declined";
		if (person.hasFailedCheck) return "failed";
	}

	switch (String(person.kycStatus || "")) {
		case "COMPLETED":
			return "done";
		case "FAILED":
			return "failed";
		case "NEEDS_MANUAL_VERIFICATION":
			return "review";
		case "IN_PROGRESS":
		case "STARTED":
			return "started";
		case "INVITED":
			return "invited";
		default:
			return "waiting";
	}
};

/** Someone already checked keeps their name and ID: the check was made on them. */
export const isChecked = (person: CompanyRepresentative): boolean => ["done", "review"].includes(stateOfPerson(person));

/** A link that can still be used needs no other. */
export const needsLink = (person: CompanyRepresentative): boolean => ["failed", "waiting"].includes(stateOfPerson(person));

/** They own another share than the one the company wrote, and the company hasn't changed it since. */
export const saysOtherShare = (person: CompanyRepresentative): number | null => {
	const { answer, companyShare, statedShare } = person.ownAnswer || {};

	return answer === "different_share" && companyShare === person.ownershipPercentage ? (statedShare ?? null) : null;
};

/** The name of who signs for the company, once it's in the file. */
export const signerOf = (people: CompanyRepresentative[]): string => {
	const person = people.find(({ role }) => role === "legal_representative");

	return person ? nameOf(person) : "";
};

/** The owners' seal lands when everyone who has to verify has done it. */
export const ownersSeal = (people: CompanyRepresentative[], policy: Pick<BusinessFlowPolicy, "requireRepresentativeKyc">): SealState => {
	const needed = people.filter((person) => hasToVerify(person, policy));

	if (needed.length && needed.every((person) => stateOfPerson(person) === "done")) return "done";

	return needed.some((person) => !["declined", "failed", "waiting"].includes(stateOfPerson(person))) ? "waiting" : "empty";
};

/** A text message needs the country's code, or it can reach a stranger in another country. */
export const isContact = ({ by, to }: Pick<Contact, "by" | "to">): boolean =>
	by === "email" ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to.trim()) : /^\+\d{8,15}$/.test(to.replace(/[\s().-]/g, ""));
