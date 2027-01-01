import { BusinessFlowPolicy, CompanyRepresentative } from "../verify-business/verify-business.types";
import {
	Contact,
	draftOf,
	emptyPerson,
	hasToVerify,
	needsLink,
	OwnersAction,
	OwnersScreen,
	ownersSeal,
	PersonDraft,
	PersonKind,
	personNamed,
	saysOtherShare,
	shareOf,
} from "./owners-flow";

/** What the owners need from the engine. */
export interface OwnersEngine {
	/** The company's own email and phone. */
	contact(): Pick<CompanyRepresentative, "email" | "phone">;
	country(): string;
	/** Follows who has verified, or stops. */
	follow(isOn: boolean): void;
	/** Whoever fills this in, among the people. The engine doesn't know, so the browser remembers. */
	me: string;
	people(): CompanyRepresentative[];
	policy(): BusinessFlowPolicy;
	/** The legal representative that the registry names. */
	registryName(): string;
	remove(person: CompanyRepresentative): Promise<boolean>;
	/** The person as the server has them, or nothing if they weren't saved. */
	save(person: CompanyRepresentative): Promise<CompanyRepresentative | null>;
	/** Whether the link really left. */
	send(person: CompanyRepresentative, by: Contact["by"]): Promise<boolean>;
}

/** Long enough to see that everyone has verified. */
export const LAST_SEAL_MS = 2600;

/** Where the person is in the owners step, and what each action does. It knows nothing about how things look. */
export class OwnersSession {
	draft: PersonDraft = emptyPerson();
	/** The people whose link didn't leave. */
	failed: string[] = [];
	id = "";
	/** The people whose link is being sent. */
	inviting: string[] = [];
	isBusy = false;
	kind: PersonKind = "owner";
	/** The person whose link was just sent again. */
	reminded = "";
	screen: OwnersScreen = "sign";

	/** Whether someone was still missing the last time. `null`: nobody has looked yet. */
	private _isWaiting: boolean | null = null;
	private _leaving: ReturnType<typeof setTimeout> | null = null;
	/** How each link last left, so it goes the same way again. */
	private readonly _sentBy: Record<string, Contact["by"]> = {};

	constructor(
		private readonly _engine: OwnersEngine,
		private readonly _leave: (to: "back" | "next") => void,
	) {}

	/** The people who still need a link. Whoever fills this in verifies here, without one. */
	get toInvite(): CompanyRepresentative[] {
		return this._engine
			.people()
			.filter((person) => person._id !== this._engine.me && hasToVerify(person, this._engine.policy()) && needsLink(person));
	}

	open(): void {
		const people = this._engine.people();

		if (!people.length) this._askWhoSigns();
		else if (people.some((person) => hasToVerify(person, this._engine.policy()) && (person.inviteSentAt || !needsLink(person))))
			this._show("live");
		else this._show("owners");
	}

	/** Looks again each time the engine has news. With the last person verified, the next step opens by itself. */
	watch(): void {
		const people = this._engine.people();
		const isWaiting = this._someoneIsMissing();
		const isLast = this._isWaiting === true && isWaiting === false;

		this._isWaiting = isWaiting;
		// Someone gave another share, so there is still something to read here.
		if (!isLast || this.isBusy || people.some((person) => saysOtherShare(person) !== null)) return;

		this.stop();
		this._leaving = setTimeout(() => {
			if (this.screen === "live" && !this.isBusy) this._next();
		}, LAST_SEAL_MS);
	}

	/** Whoever does something meanwhile stays where they are. */
	stop(): void {
		if (this._leaving) clearTimeout(this._leaving);
		this._leaving = null;
	}

	async act(action: OwnersAction): Promise<void> {
		this.stop();
		if (this.isBusy) return;

		this.failed = [];
		this.reminded = "";

		switch (action.do) {
			case "add":
				return this._ask("owner", emptyPerson(this._engine.country()));
			case "back":
				return this._back();
			case "change":
				return this._show("owners");
			case "contact":
				return this._invite([action.id]);
			case "edit":
				return this._edit(action.id);
			case "iSign":
				return this._ask("me", personNamed(this._engine.registryName(), this._engine.country()));
			case "later":
				return this._show("live");
			case "next":
				return this._next();
			case "otherSigns":
				return this._ask("signer", personNamed(this._engine.registryName(), this._engine.country()));
			case "remind":
				return this._work(() => this._remind(action.id));
			case "remove":
				return this._work(() => this._remove());
			case "save":
				this.draft = action.person;
				return this._work(() => this._save(action.person));
			case "send":
				return this._work(() => this._send(action.contacts));
		}
	}

	private _askWhoSigns(): void {
		if (this._engine.policy().allowSelfAsRepresentative === false)
			this._ask("signer", personNamed(this._engine.registryName(), this._engine.country()));
		else this._show("sign");
	}

	private _ask(kind: PersonKind, draft: PersonDraft): void {
		this.draft = draft;
		this.id = "";
		this.kind = kind;
		this._show("person");
	}

	private _back(): void {
		if (this.screen === "person" && this._engine.people().length) this._show("owners");
		else if (this.screen === "person" && this._engine.policy().allowSelfAsRepresentative !== false) this._show("sign");
		else if (this.screen === "links" || this.screen === "live") this._show("owners");
		else {
			this._engine.follow(false);
			this._leave("back");
		}
	}

	private _edit(id: string): void {
		const person = this._engine.people().find(({ _id }) => _id === id);

		if (!person) return;

		this._ask(id === this._engine.me ? "me" : person.role === "legal_representative" ? "signer" : "owner", draftOf(person));
		this.id = id;
	}

	private _invite(ids: string[]): void {
		this.inviting = ids;
		this._show("links");
	}

	private _next(): void {
		if (this.screen === "live") {
			this._engine.follow(false);
			this._leave("next");
		} else if (this.toInvite.length) this._invite(this.toInvite.map(({ _id }) => _id || ""));
		else if (this._engine.people().some((person) => hasToVerify(person, this._engine.policy()))) this._show("live");
		else this._leave("next");
	}

	private async _save(draft: PersonDraft): Promise<void> {
		const { me } = this._engine;
		const before = this._engine.people().find(({ _id }) => _id === this.id);
		const signs = this.kind !== "owner";
		const contact = this.kind === "me" ? this._engine.contact() : { email: "", phone: "" };
		const saved = await this._engine.save({
			...contact,
			...before,
			documentNumber: draft.documentNumber.trim(),
			documentType: draft.documentType,
			firstName: draft.firstName.trim(),
			// An owner who already had another role keeps it.
			role: signs ? "legal_representative" : before?.role || "beneficial_owner",
			isPrimaryRepresentative: before ? before.isPrimaryRepresentative : signs,
			isUBO: false,
			lastName: draft.lastName.trim(),
			ownershipPercentage: shareOf(draft.share) || 0,
		});

		if (!saved) return;
		if (this.kind === "me" && saved._id !== me) this._engine.me = saved._id || "";

		this._show("owners");
	}

	private async _remove(): Promise<void> {
		const person = this._engine.people().find(({ _id }) => _id === this.id);

		if (!person || !(await this._engine.remove(person))) return;
		if (person._id === this._engine.me) this._engine.me = "";

		if (this._engine.people().length) this._show("owners");
		else this._askWhoSigns();
	}

	/** Every link is tried, so one wrong address doesn't hold the others back. */
	private async _send(contacts: Contact[]): Promise<void> {
		const failed: string[] = [];

		for (const { by, id, to } of contacts) {
			const person = this._engine.people().find(({ _id }) => _id === id);

			if (!person) continue;

			const written = by === "email" ? to.trim() : to.replace(/[\s().-]/g, "");
			const saved = person[by] === written ? person : await this._engine.save({ ...person, [by]: written });

			if (!saved || !(await this._engine.send(saved, by))) failed.push(id);
			else this._sentBy[id] = by;
		}

		this.failed = failed;
		if (!failed.length) this._show("live");
	}

	private async _remind(id: string): Promise<void> {
		const person = this._engine.people().find(({ _id }) => _id === id);

		if (!person) return;
		if (!person.email && !person.phone) return this._invite([id]);

		const by = this._sentBy[id] || (person.email ? "email" : "phone");
		const isSent = await this._engine.send(person, by);

		if (isSent) this.reminded = id;
		else this.failed = [id];
	}

	private _show(screen: OwnersScreen): void {
		this.screen = screen;
		// Everyone may verify before the first news arrives.
		this._isWaiting = this._someoneIsMissing();
		this._engine.follow(screen === "live");
	}

	private _someoneIsMissing(): boolean | null {
		return this.screen === "live" ? ownersSeal(this._engine.people(), this._engine.policy()) !== "done" : null;
	}

	private async _work(work: () => Promise<void>): Promise<void> {
		this.isBusy = true;

		try {
			await work();
		} finally {
			this.isBusy = false;
		}
	}
}
