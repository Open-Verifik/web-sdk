import { CorporateDocument } from "../verify-business/verify-business.types";
import {
	concernFrom,
	differencesFrom,
	factsFrom,
	hasQuestion,
	isUnread,
	nextPaper,
	Paper,
	PaperAction,
	PaperConcern,
	PaperDifference,
	PaperFact,
	PaperProblem,
	PaperScreen,
} from "./papers-flow";

/** What the papers need from the engine. */
export interface PapersEngine {
	/** The person said which answer is right, so nobody asks again. */
	answered(paper: Paper): void;
	/** Saves the company with what the paper says. */
	correct(changes: Pick<PaperDifference, "field" | "paper">[]): Promise<boolean>;
	explain(paper: Paper, reason: string): Promise<boolean>;
	papers(): Paper[];
	/** The paper as the server has it, or nothing if it didn't arrive. */
	send(paper: Paper, file: File): Promise<CorporateDocument | null>;
}

/** Where the person is in the papers step, and what each action does. It knows nothing about how things look. */
export class PapersSession {
	code = "";
	concern: PaperConcern | null = null;
	differences: PaperDifference[] = [];
	facts: PaperFact[] = [];
	problem: PaperProblem | null = null;
	screen: PaperScreen = "papers";

	private _changes: PaperDifference[] = [];
	private _file: File | null = null;

	constructor(
		private readonly _engine: PapersEngine,
		private readonly _leave: (to: "back" | "next") => void,
		private readonly _isOnline: () => boolean = () => navigator.onLine,
	) {}

	get paper(): Paper | null {
		return this._engine.papers().find((paper) => paper.code === this.code) || null;
	}

	async act(action: PaperAction): Promise<void> {
		switch (action.do) {
			case "add":
				this.code = action.code;
				this.screen = "add";
				if (this.paper && hasQuestion(this.paper)) this._ask(this.paper);
				return;
			case "answer":
				return this._answer(action.keeps);
			case "back":
				return this._back();
			case "explain":
				if (this.paper && (await this._engine.explain(this.paper, action.reason))) this._goOn();
				return;
			case "next":
				return this._next();
			case "other":
				this.screen = "add";
				return;
			case "pages":
				this.screen = "pages";
				return;
			case "problem":
				this._file = null;
				this._show(action.problem);
				return;
			case "retry":
				return this._send();
			case "send":
				this._file = action.file;
				return this._send();
			case "without":
				this.screen = "without";
		}
	}

	private _back(): void {
		if (this.screen === "sending") return;
		if (this.screen === "papers") this._leave("back");
		else if (this.screen === "differs") this.screen = this.facts.length ? "says" : "papers";
		else this.screen = this.screen === "add" || this.screen === "says" ? "papers" : "add";
	}

	private _next(): void {
		if (this.screen === "says") {
			this._changes = [];
			if (this.differences.length) this.screen = "differs";
			else this._goOn();
			return;
		}

		// They keep a paper with a problem, and the reviewer looks at it. An old certificate still has data to confirm.
		if (this.screen === "problem") return this.problem === "oldPaper" ? this._confirm() : this._goOn();

		const next = this._engine.papers().find(hasQuestion) || nextPaper(this._engine.papers());

		if (next) void this.act({ code: next.code, do: "add" });
		else this._leave("next");
	}

	private async _send(): Promise<void> {
		const { paper } = this;

		if (!paper || !this._file || this.screen === "sending") return;
		if (!this._isOnline()) return this._show("offline");

		this.screen = "sending";

		const sent = await this._engine.send(paper, this._file).catch(() => null);

		if (!sent) return this._show(this._isOnline() ? "failed" : "offline");

		this._changes = [];
		this._file = null;
		this.concern = concernFrom(sent);
		this.differences = differencesFrom(sent);
		this.facts = factsFrom(sent);

		// A paper that nobody read is never shown as read.
		if (this.concern) this._show(this.concern.kind);
		else if (isUnread(sent)) this._show("unread");
		else this._confirm();
	}

	private _confirm(): void {
		if (this.facts.length) this.screen = "says";
		else if (this.differences.length) this.screen = "differs";
		else this._goOn();
	}

	/** This paper is in. The next one that is needed opens by itself, and with none left the list shows them all. */
	private _goOn(): void {
		const next = nextPaper(this._engine.papers().map((paper) => (paper.code === this.code && paper.state === "missing" ? { ...paper, state: "sent" } : paper)));

		this.screen = "papers";
		if (next) void this.act({ code: next.code, do: "add" });
	}

	/** One difference at a time. What the paper corrects is saved once, at the end. */
	private async _answer(keeps: "answer" | "paper"): Promise<void> {
		const [difference, ...rest] = this.differences;

		if (!difference) return;

		const changes = keeps === "paper" ? [...this._changes, difference] : this._changes;

		if (!rest.length && changes.length && !(await this._engine.correct(changes))) return;

		this._changes = rest.length ? changes : [];
		this.differences = rest;
		if (rest.length) return;

		if (this.paper) this._engine.answered(this.paper);
		this._goOn();
	}

	private _ask(paper: Paper): void {
		this._changes = [];
		this.differences = paper.differences || [];
		this.facts = [];
		this.screen = "differs";
	}

	private _show(problem: PaperProblem): void {
		this.problem = problem;
		this.screen = "problem";
	}
}
