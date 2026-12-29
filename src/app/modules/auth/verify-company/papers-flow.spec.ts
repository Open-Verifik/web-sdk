import { documentSlotFromApi } from "../verify-business/verify-business-flow";
import { differencesFrom, factsFrom, hasQuestion, nextPaper, papersFrom, papersSeal, splitName, withQuestions } from "./papers-flow";

const SLOTS = [
	{ category: "proof_of_address", code: "COMP_DOM_MX", name: "Comprobante", required: "optional" },
	{ category: "business_document", code: "ACTA_CONST_MX", name: "Acta", required: "mandatory" },
	{ category: "tax_document", code: "CSF_SAT_MX", name: "Constancia", required: "mandatory" },
	{ category: "other", code: "SIGNATORY_POA", conditional: true, name: "Poder", required: "optional" },
].map(documentSlotFromApi);

const sent = (documentType: string, status = "PENDING", more = {}): any => ({ category: "x", documentType, status, ...more });

describe("papers", () => {
	it("asks for the needed ones first and leaves the signer's power of attorney out", () => {
		const papers = papersFrom(SLOTS, []);

		expect(papers.map((paper) => [paper.code, paper.isNeeded, paper.state])).toEqual([
			["ACTA_CONST_MX", true, "missing"],
			["CSF_SAT_MX", true, "missing"],
			["COMP_DOM_MX", false, "missing"],
		]);
		expect(nextPaper(papers)?.code).toBe("ACTA_CONST_MX");
	});

	it("still asks for two papers when the engine can't say which", () => {
		expect(papersFrom([], []).map((paper) => paper.code)).toEqual(["CERT_INC_WORLD", "TAX_CERT_WORLD"]);
	});

	it("never shows a sent paper as approved", () => {
		const papers = papersFrom(SLOTS, [sent("ACTA_CONST_MX"), sent("CSF_SAT_MX", "NEEDS_MANUAL_REVIEW")]);

		expect(papers.slice(0, 2).map((paper) => paper.state)).toEqual(["sent", "sent"]);
		expect(nextPaper(papers)).toBeNull();
		expect(papersSeal(papers)).toBe("waiting");
	});

	it("gives the seal only when the reviewer approved every needed paper", () => {
		expect(papersSeal(papersFrom(SLOTS, [sent("ACTA_CONST_MX", "APPROVED")]))).toBe("empty");
		expect(papersSeal(papersFrom(SLOTS, [sent("ACTA_CONST_MX", "APPROVED"), sent("CSF_SAT_MX")]))).toBe("waiting");
		expect(papersSeal(papersFrom(SLOTS, [sent("ACTA_CONST_MX", "APPROVED"), sent("CSF_SAT_MX", "APPROVED")]))).toBe("done");
	});

	it("asks again for a rejected paper, with the reason, and forgets the ones it replaced", () => {
		const old = sent("ACTA_CONST_MX", "PENDING", { supersededAt: "2026-01-01" });
		const [deed] = papersFrom(SLOTS, [old, sent("ACTA_CONST_MX", "REJECTED", { rejectionReason: "Page 2 is missing" })]);

		expect([deed.state, deed.reason]).toEqual(["rejected", "Page 2 is missing"]);
		expect(papersFrom(SLOTS, [old])[0].state).toBe("missing");
	});

	it("goes on without a paper that the person explained", () => {
		const note = { category: "business_document", documentType: "ACTA_CONST_MX", note: "", reason: "other" };

		expect(nextPaper(papersFrom(SLOTS, [], [note]))?.code).toBe("CSF_SAT_MX");
	});

	it("wants at least one paper when none is marked as needed", () => {
		const slots = SLOTS.slice(0, 1);

		expect(nextPaper(papersFrom(slots, []))?.code).toBe("COMP_DOM_MX");
		expect(nextPaper(papersFrom(slots, [sent("COMP_DOM_MX")]))).toBeNull();
	});

	it("shows only what was read", () => {
		expect(factsFrom(sent("X", "PENDING", { ocrData: { extraction: {} } }))).toEqual([]);
		expect(
			factsFrom(sent("X", "PENDING", { ocrData: { extraction: { legalName: "Luna", standingStatus: "ok", taxId: " " } } })),
		).toEqual([{ key: "company.name", value: "Luna" }]);
	});

	it("doesn't call a check digit a difference", () => {
		const read = (declared: string, extracted: string) =>
			differencesFrom(sent("X", "PENDING", { ocrData: { discrepancies: [{ declared, extracted, field: "taxId" }] } })).length;

		expect(read("900123456", "900.123.456-8")).toBe(0);
		expect(read("900123456", "900999999-1")).toBe(1);
	});

	it("keeps what an official name says in brackets apart", () => {
		expect(splitName("Registro Único Tributario (RUT)")).toEqual({ detail: "RUT", title: "Registro Único Tributario" });
		expect(splitName("Acta")).toEqual({ detail: "", title: "Acta" });
	});

	it("keeps a paper that was asked for on the list once it arrives", () => {
		const asked = { category: "proof_of_address", documentType: "Proof of address", reason: "A recent bill" };
		const document = { category: "proof_of_address", documentType: "Proof of address", status: "PENDING" };
		const last = (requests: object[], documents: object[]) => papersFrom([], documents as any, [], requests as any).filter(({ code }) => code === "Proof of address");

		expect(last([asked], [])).toEqual([jasmine.objectContaining({ reason: "A recent bill", state: "asked" })]);
		expect(last([{ ...asked, fulfilledAt: "2026-12-29" }], [document])).toEqual([jasmine.objectContaining({ reason: "", state: "sent" })]);
		expect(last([{ ...asked, fulfilledAt: "2026-12-29" }, asked], [document])).toEqual([jasmine.objectContaining({ state: "asked" })]);
	});

	it("keeps the question of a paper until somebody answers it or the company says the same", () => {
		const document: any = {
			_id: "d1",
			category: "business_document",
			documentType: "CAMCOM_CO",
			ocrData: { discrepancies: [{ declared: "Luna", extracted: "LUNA CLARA", field: "legalName" }] },
			status: "NEEDS_MANUAL_REVIEW",
		};
		const [paper] = papersFrom([{ category: "business_document", documentType: "CAMCOM_CO", required: true } as any], [document]);
		const open = (name: string, answered = "") =>
			hasQuestion(withQuestions([paper], [document], { name, taxNumber: "" }, (id) => id === answered)[0]);

		expect([open("Luna"), open("Luna Clara"), open("Luna", "d1")]).toEqual([true, false, false]);
	});

	it("calls the date of the bylaws the paper's own date", () => {
		const keyOf = (documentType: string) => factsFrom({ documentType, ocrData: { extraction: { incorporationDate: "2020-01-02" } } } as any)[0].key;

		expect([keyOf("ESTATUTOS_CO"), keyOf("CAMCOM_CO")]).toEqual(["company.papers.says.issued", "company.byHand.founded"]);
	});
});
