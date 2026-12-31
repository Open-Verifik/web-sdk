import { CommonModule } from "@angular/common";
import { Component, ElementRef, EventEmitter, inject, Input, OnChanges, Output, SimpleChanges } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { DEFAULT_BUSINESS_FLOW_POLICY } from "../verify-business/verify-business-session.service";
import { BusinessFlowPolicy, CompanyRepresentative } from "../verify-business/verify-business.types";
import { ICONS } from "./company-art";
import { CompanyDraft, companySeal, emptyCompany, FileSheet, RegistryAnswer, SealKey, SealState } from "./company-flow";
import { CompanyShellComponent } from "./company-shell.component";
import { nameOfCountry } from "./company-words";
import { OwnerRingComponent } from "./owner-ring.component";
import {
	Contact,
	emptyPerson,
	freeShare,
	hasToVerify,
	idTypesOf,
	idWordOf,
	initialsOf,
	isChecked,
	isContact,
	missingInPerson,
	nameOf,
	OWNER_SHARE,
	OwnersAction,
	OwnersScreen,
	ownersSeal,
	PersonDraft,
	PersonField,
	PersonKind,
	readShare,
	shareOf,
	saysOtherShare,
	signerOf,
	stateOfPerson,
} from "./owners-flow";

const PHONE_EXAMPLES: Record<string, string> = {
	BR: "+55 11 90000 0000",
	CA: "+1 000 000 0000",
	CL: "+56 9 0000 0000",
	CO: "+57 300 000 0000",
	CR: "+506 0000 0000",
	ES: "+34 600 000 000",
	MX: "+52 55 0000 0000",
	PA: "+507 6000 0000",
	PE: "+51 900 000 000",
	US: "+1 000 000 0000",
};

/** The owners step: who signs, who owns what, and who has verified. It draws and asks; the parent decides. */
@Component({
	selector: "owners-page",
	standalone: true,
	imports: [CommonModule, CompanyShellComponent, FormsModule, OwnerRingComponent, TranslocoModule],
	styleUrls: ["./company-body.scss", "./owners-page.component.scss"],
	templateUrl: "./owners-page.component.html",
})
export class OwnersPageComponent implements OnChanges {
	@Input() busy = false;
	@Input() backgroundStyle: string | null = null;
	@Input() color: string | null = null;
	@Input() draft: CompanyDraft = emptyCompany();
	@Input() error = "";
	/** The people whose link didn't leave. */
	@Input() failed: string[] = [];
	@Input() id = "";
	/** The people whose link is being sent. */
	@Input() inviting: string[] = [];
	/** The file was sent, so only who has verified can still change. */
	@Input() isSent = false;
	@Input() kind: PersonKind = "owner";
	/** Whoever is filling this in, among the people. */
	@Input() me = "";
	/** That person can verify now. */
	@Input() canVerify = false;
	@Input() papers: SealState = "empty";
	@Input() people: CompanyRepresentative[] = [];
	@Input() person: PersonDraft = emptyPerson();
	@Input() policy: BusinessFlowPolicy = DEFAULT_BUSINESS_FLOW_POLICY;
	@Input() picture = "";
	@Input() project = "";
	@Input() registry: RegistryAnswer = null;
	@Input() reminded = "";
	@Input() screen: OwnersScreen = "sign";
	@Input() textColor: string | null = null;
	@Output() acted = new EventEmitter<OwnersAction>();

	answers: PersonDraft = emptyPerson();
	contacts: Contact[] = [];
	isRemoving = false;
	isTried = false;

	readonly icons = ICONS;
	readonly idWordOf = idWordOf;
	readonly initialsOf = initialsOf;
	readonly isContact = isContact;
	readonly nameOf = nameOf;
	readonly ownerShare = OWNER_SHARE;
	readonly saysOtherShare = saysOtherShare;
	readonly stateOf = stateOfPerson;

	private readonly _host: HTMLElement = inject(ElementRef).nativeElement;
	private readonly _transloco = inject(TranslocoService);

	get asksShare(): boolean {
		return this.policy.collectOwnershipPercentage !== false;
	}

	get country(): string {
		return nameOfCountry(this.draft.country, this._transloco.getActiveLang());
	}

	get free(): number {
		return freeShare(this.people, this.id);
	}

	get idTypes(): string[] {
		const types = idTypesOf(this.draft.country);

		// Someone added on today's pages can have another type.
		return types.includes(this.answers.documentType) ? types : [...types, this.answers.documentType];
	}

	get missing(): PersonField[] {
		return this.isTried ? missingInPerson(this.answers, this.asksShare, this.free) : [];
	}

	get mine(): CompanyRepresentative | null {
		return this.people.find(({ _id }) => _id === this.me) || null;
	}

	/** Whoever fills this in still has to verify, and can do it now. */
	get isMyTurn(): boolean {
		return !!this.mine && this.canVerify && !this.mine.isOutOfTries && hasToVerify(this.mine, this.policy) && !isChecked(this.mine);
	}

	get needed(): CompanyRepresentative[] {
		return this.people.filter((person) => this.mustVerify(person));
	}

	get doneCount(): number {
		return this.needed.filter((person) => stateOfPerson(person) === "done").length;
	}

	get others(): CompanyRepresentative[] {
		return this.needed.filter((person) => person._id !== this.me && !isChecked(person));
	}

	get seals(): Partial<Record<SealKey, SealState>> {
		return {
			company: companySeal(this.registry),
			owners: ownersSeal(this.people, this.policy),
			papers: this.papers,
			you: this.mine ? ownersSeal([this.mine], this.policy) : "empty",
		};
	}

	get sheets(): FileSheet[] {
		return [
			...(this.registry === "found" ? (["record"] as const) : []),
			...(this.papers !== "empty" ? (["papers"] as const) : []),
			...(this.people.length ? (["owners"] as const) : []),
		];
	}

	/** Whether the person on the screen has been checked already. */
	get isLocked(): boolean {
		const person = this.personOf(this.id);

		return !!person && isChecked(person);
	}

	/** How a phone is written where the company is. */
	get phoneExample(): string {
		return PHONE_EXAMPLES[this.draft.country] || "+00 000 000 0000";
	}

	/** The registry's name for who signs, or the one the file already has. */
	get signer(): string {
		return signerOf(this.people) || this.draft.representative;
	}

	ngOnChanges(changes: SimpleChanges): void {
		if (changes.person) this.answers = { ...this.person };
		if (changes.screen || changes.id) this.isTried = this.isRemoving = false;
		if ((changes.inviting || changes.screen) && this.screen === "links") this._readContacts();
		// The links that left don't leave twice.
		if (changes.failed && this.failed.length && this.screen === "links") {
			this.contacts = this.contacts.filter(({ id }) => this.failed.includes(id));
			this._focus('[aria-invalid="true"]');
		}
		if (changes.screen && !changes.screen.firstChange) this._focus("h1");
	}

	mustVerify(person: CompanyRepresentative): boolean {
		return hasToVerify(person, this.policy);
	}

	/** What the tree says under each name. */
	lineOf(person: CompanyRepresentative): string {
		if (!this.mustVerify(person)) return person._id === this.me ? "you" : "noNeed";
		if (stateOfPerson(person) !== "waiting") return stateOfPerson(person);
		if (person._id === this.me) return "you";

		return this.screen === "live" ? "waiting" : "hasTo";
	}

	personOf(id: string): CompanyRepresentative | undefined {
		return this.people.find(({ _id }) => _id === id);
	}

	idOf(_index: number, person: CompanyRepresentative): string {
		return person._id || person.documentNumber;
	}

	remove(): void {
		if (this.isRemoving) this.acted.emit({ do: "remove" });
		this.isRemoving = true;
	}

	switchTo(contact: Contact, by: Contact["by"]): void {
		contact.by = by;
		contact.to = this.personOf(contact.id)?.[by] || "";
	}

	isWrong(contact: Contact): boolean {
		return this.failed.includes(contact.id) || (this.isTried && !isContact(contact));
	}

	writeShare(event: Event): void {
		this.answers.share = readShare(event.target as HTMLInputElement);
	}

	submit(): void {
		if (this.busy) return;

		if (this.screen === "person") {
			this.isTried = true;
			if (this.missing.length) this._focus('[aria-invalid="true"]');
			else this.acted.emit({ do: "save", person: { ...this.answers, share: this.asksShare ? this.answers.share : "0" } });
		} else if (this.screen === "links") {
			this.isTried = true;
			if (this.contacts.every(isContact)) this.acted.emit({ do: "send", contacts: this.contacts });
			else this._focus('[aria-invalid="true"]');
		} else this.acted.emit({ do: "next" });
	}

	/** With 25% or more, the person has to verify too. */
	get isOwner(): boolean {
		return this.policy.requireRepresentativeKyc !== false && (shareOf(this.answers.share) || 0) >= OWNER_SHARE;
	}

	private _readContacts(): void {
		this.contacts = this.people
			.filter((person) => this.inviting.includes(person._id || ""))
			.map((person) => ({
				by: !person.email && person.phone ? "phone" : "email",
				id: person._id || "",
				to: person.email || person.phone || "",
			}));
	}

	/** A screen reader and the keyboard start each screen at its question. */
	private _focus(selector: string): void {
		setTimeout(() => this._host.querySelector<HTMLElement>(selector)?.focus());
	}
}
