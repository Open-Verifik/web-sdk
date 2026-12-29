import { DEFAULT_BUSINESS_FLOW_POLICY } from "../verify-business/verify-business-session.service";
import { FileContent, outcomeOf, partsOf, pendingPeople } from "./ending-flow";
import { nextPaper, Paper, papersFrom } from "./papers-flow";

const paper = (code: string, state: Paper["state"], isNeeded = true): Paper => ({
	category: "other",
	code,
	isNeeded,
	kind: "other",
	name: code,
	nameKey: "",
	reason: "",
	state,
});
const person = (_id: string, kycStatus: string, more = {}): any => ({
	_id,
	firstName: _id,
	kycStatus,
	lastName: "",
	ownershipPercentage: 50,
	role: "beneficial_owner",
	...more,
});
const file = (more: Partial<FileContent> = {}): FileContent => ({
	company: { name: "Luna", state: "done" },
	me: "Ana",
	nameOfPaper: ({ name }) => name,
	needsPeople: false,
	papers: [paper("Deed", "sent")],
	people: [person("Ana", "COMPLETED"), person("Diego", "INVITED")],
	policy: DEFAULT_BUSINESS_FLOW_POLICY,
	project: "Aurora",
	...more,
});
const part = (key: string, more: Partial<FileContent> = {}) => partsOf(file(more)).find((one) => one.key === key);

describe("the end of the file", () => {
	it("only calls a final answer final", () => {
		expect(outcomeOf("COMPLETED", true)).toBe("approved");
		expect(outcomeOf("COMPLETED_WITHOUT_REPRESENTATIVES", true)).toBe("approved");
		expect(outcomeOf("FAILED", true)).toBe("declined");
		expect(outcomeOf("CHANGES_REQUESTED", true)).toBe("changes");
		for (const status of ["PENDING_REPRESENTATIVES", "SUBMITTED_PARTIAL", "NEEDS_MANUAL_VERIFICATION", "SOMETHING_NEW"])
			expect(outcomeOf(status, true)).toBe("inReview");
		expect(outcomeOf("ONGOING", false)).toBe("open");
	});

	it("lets the owners finish later, unless the project wants them first", () => {
		const policy = { ...DEFAULT_BUSINESS_FLOW_POLICY, enableProgressiveTiers: true, tier1RequiresRepresentativeKyc: true };

		expect(partsOf(file()).some(({ isMissing }) => isMissing)).toBeFalse();
		expect(part("owners")?.line).toEqual({ key: "company.end.part.later", params: jasmine.objectContaining({ count: 1, total: 2 }) });
		expect(part("owners", { policy })?.isMissing).toBeFalse();
		expect(part("owners", { people: [person("Ana", "INVITED")], policy })?.isMissing).toBeTrue();
		expect(part("owners", { needsPeople: true, people: [] })?.isMissing).toBeTrue();
	});

	it("names the papers that hold the sending back", () => {
		const papers = [paper("Deed", "sent"), paper("Tax", "rejected"), paper("Extra", "missing", false)];

		expect(part("papers", { papers })).toEqual(
			jasmine.objectContaining({ isMissing: true, line: { key: "company.end.part.missing", params: { names: "Tax" } } }),
		);
		expect(part("papers", { papers: [paper("Deed", "explained")] })?.isMissing).toBeFalse();
	});

	it("only shows a person of their own when it knows who fills this in", () => {
		expect(part("you")?.line.text).toBe("Ana");
		expect(part("you", { me: "" })).toBeUndefined();
	});

	it("says who still has to verify", () => {
		const people = [person("Ana", "COMPLETED"), person("Diego", "INVITED"), person("Eva", "NEEDS_MANUAL_VERIFICATION")];

		expect(pendingPeople([...people, person("Luz", "INVITED", { ownershipPercentage: 1 })], DEFAULT_BUSINESS_FLOW_POLICY)).toEqual([
			"Diego",
		]);
	});
});

describe("papers the reviewer asks for", () => {
	const slots: any[] = [{ category: "business_document", documentType: "DEED", required: true, title: "Deed" }];
	const sent: any[] = [{ category: "business_document", documentType: "DEED", status: "PENDING" }];
	const ask = (documentType: string, fulfilledAt?: string) => [{ category: "other", documentType, fulfilledAt, reason: "A newer one" }];

	it("asks again for one it already has, and for one it never asked before", () => {
		expect(papersFrom(slots, sent, [], ask("deed"))).toEqual([jasmine.objectContaining({ reason: "A newer one", state: "asked" })]);

		const papers = papersFrom(slots, sent, [], ask("SHAREHOLDER_LIST"));

		expect(nextPaper(papers)).toEqual(jasmine.objectContaining({ code: "SHAREHOLDER_LIST", isNeeded: true, name: "Shareholder list" }));
	});

	it("stops asking once it arrived", () => {
		expect(nextPaper(papersFrom(slots, sent, [], ask("SHAREHOLDER_LIST", "2026-12-28")))).toBeNull();
	});
});
