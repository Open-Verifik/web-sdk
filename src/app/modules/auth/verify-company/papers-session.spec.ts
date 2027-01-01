import { Paper } from "./papers-flow";
import { PapersEngine, PapersSession } from "./papers-session";

const paper = (code: string, state: Paper["state"] = "missing"): Paper => ({
	category: "business_document",
	code,
	isNeeded: true,
	kind: "deed",
	name: code,
	nameKey: "",
	reason: "",
	state,
});
const difference = (field: "name" | "taxNumber", declared: string, extracted: string) => ({
	declared,
	extracted,
	field: field === "name" ? "legalName" : "taxId",
});
const FILE = new File(["x"], "deed.pdf");

describe("papers step", () => {
	let engine: jasmine.SpyObj<PapersEngine>;
	let isOnline: boolean;
	let left: string[];
	let step: PapersSession;

	const send = async (ocrData: any = {}) => {
		engine.send.and.resolveTo({ ocrData } as any);
		await step.act({ do: "next" });
		await step.act({ do: "send", file: FILE });
	};

	beforeEach(() => {
		isOnline = true;
		left = [];
		engine = jasmine.createSpyObj<PapersEngine>("engine", ["answered", "correct", "explain", "papers", "send"]);
		engine.papers.and.returnValue([paper("A"), paper("B")]);
		engine.correct.and.resolveTo(true);
		engine.explain.and.resolveTo(true);
		step = new PapersSession(
			engine,
			(to) => left.push(to),
			() => isOnline,
		);
	});

	it("opens the first paper that is missing, and leaves when none is", async () => {
		await step.act({ do: "next" });
		expect([step.screen, step.paper?.code]).toEqual(["add", "A"]);

		await step.act({ do: "back" });
		engine.papers.and.returnValue([paper("A", "sent"), paper("B", "sent")]);
		await step.act({ do: "next" });
		expect(left).toEqual(["next"]);
	});

	it("doesn't ask about a reading that nobody made", async () => {
		await send();
		expect([step.screen, step.paper?.code]).toEqual(["add", "B"]);
	});

	it("opens the next paper that is needed by itself, and the list when none is left", async () => {
		await send({ extraction: { legalName: "Luna" } });
		expect(step.screen).toBe("says");
		await step.act({ do: "next" });
		expect([step.screen, step.paper?.code]).toEqual(["add", "B"]);

		engine.papers.and.returnValue([paper("A", "sent"), paper("B")]);
		engine.send.and.resolveTo({} as any);
		await step.act({ do: "send", file: FILE });
		expect(step.screen).toBe("papers");
	});

	it("doesn't push a paper that isn't needed", async () => {
		engine.papers.and.returnValue([{ ...paper("A"), isNeeded: false }, { ...paper("B"), isNeeded: false }]);
		await send();
		expect(step.screen).toBe("papers");
	});

	it("asks for a better copy only when the reader found nothing, and lets them keep it", async () => {
		await send({ fields: [], ocrSource: "gemini" });
		expect([step.screen, step.problem]).toEqual(["problem", "unread"]);
		await step.act({ do: "next" });
		expect([step.screen, step.paper?.code]).toEqual(["add", "B"]);

		engine.papers.and.returnValue([paper("A")]);
		await send({ fields: [], ocrSource: "none" });
		expect(step.screen).toBe("papers");
	});

	it("says when it's another kind of paper, and never corrects the company with it", async () => {
		await send({
			concerns: [{ kind: "otherPaper", shown: "SALES_DOCUMENT" }],
			discrepancies: [difference("name", "Luna", "Luna Clara")],
			extraction: { legalName: "Luna Clara" },
		});
		expect([step.screen, step.problem, step.differences.length]).toEqual(["problem", "otherPaper", 0]);

		await step.act({ do: "other" });
		expect(step.screen).toBe("add");
		await step.act({ do: "send", file: FILE });
		await step.act({ do: "next" });
		expect([step.screen, step.paper?.code]).toEqual(["add", "B"]);
	});

	it("says when a certificate is old, and still confirms what it says", async () => {
		await send({ concerns: [{ issuedOn: "2019-03-14", kind: "oldPaper", maxDays: 90 }], extraction: { legalName: "Luna" } });
		expect([step.screen, step.problem, step.concern?.issuedOn]).toEqual(["problem", "oldPaper", "2019-03-14"]);

		await step.act({ do: "next" });
		expect(step.screen).toBe("says");
	});

	it("asks what was left open before anything else, and only once", async () => {
		const open = { ...paper("B", "sent"), differences: [{ answer: "Luna", field: "name" as const, paper: "Luna Clara" }] };

		engine.papers.and.returnValue([paper("A"), open]);
		await step.act({ do: "next" });
		expect([step.screen, step.paper?.code]).toEqual(["differs", "B"]);
		await step.act({ do: "back" });
		expect(step.screen).toBe("papers");
		await step.act({ code: "B", do: "add" });
		await step.act({ do: "answer", keeps: "answer" });
		expect(engine.answered).toHaveBeenCalledOnceWith(open);
		expect([step.screen, step.paper?.code]).toEqual(["add", "A"]);
	});

	it("asks which one is right and saves once, only what the paper corrects", async () => {
		await send({
			discrepancies: [difference("name", "Luna", "Luna Clara"), difference("taxNumber", "900123456", "900999999")],
			extraction: { legalName: "Luna Clara" },
		});
		expect(step.screen).toBe("says");

		await step.act({ do: "next" });
		await step.act({ do: "answer", keeps: "paper" });
		expect(engine.correct).not.toHaveBeenCalled();
		expect(step.screen).toBe("differs");

		await step.act({ do: "answer", keeps: "answer" });
		expect(engine.correct).toHaveBeenCalledOnceWith([jasmine.objectContaining({ field: "name", paper: "Luna Clara" })]);
		expect([step.screen, step.paper?.code]).toEqual(["add", "B"]);
	});

	it("stays on the question when the correction isn't saved", async () => {
		await send({ discrepancies: [difference("name", "Luna", "Luna Clara")] });
		engine.correct.and.resolveTo(false);
		await step.act({ do: "answer", keeps: "paper" });

		expect([step.screen, step.differences.length]).toEqual(["differs", 1]);
	});

	it("keeps the file when it doesn't arrive, and sends it again", async () => {
		engine.send.and.resolveTo(null);
		await step.act({ do: "next" });
		await step.act({ do: "send", file: FILE });
		expect([step.screen, step.problem]).toEqual(["problem", "failed"]);

		engine.send.and.resolveTo({} as any);
		await step.act({ do: "retry" });
		expect(engine.send.calls.mostRecent().args[1]).toBe(FILE);
		expect([step.screen, step.paper?.code]).toEqual(["add", "B"]);
	});

	it("doesn't send anything without a connection", async () => {
		isOnline = false;
		await step.act({ do: "next" });
		await step.act({ do: "send", file: FILE });

		expect([step.screen, step.problem]).toEqual(["problem", "offline"]);
		expect(engine.send).not.toHaveBeenCalled();
	});

	it("sends a paper once, even if the person presses twice", async () => {
		await step.act({ do: "next" });
		engine.send.and.returnValue(new Promise(() => undefined));
		void step.act({ do: "send", file: FILE });
		void step.act({ do: "send", file: FILE });

		expect(engine.send).toHaveBeenCalledTimes(1);
	});
});
