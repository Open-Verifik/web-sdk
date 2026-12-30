import { CompanyRepresentative } from "../verify-business/verify-business.types";
import {
	emptyPerson,
	freeShare,
	hasToVerify,
	idTypesOf,
	initialsOf,
	isContact,
	missingInPerson,
	needsLink,
	ownersSeal,
	personNamed,
	readShare,
	saysOtherShare,
	shareOf,
	stateOfPerson,
} from "./owners-flow";

const NEEDED = { requireRepresentativeKyc: true };
const person = (share: number, more: Partial<CompanyRepresentative> = {}): CompanyRepresentative => ({
	_id: `p${share}`,
	documentNumber: "1234",
	documentType: "ID",
	email: "",
	firstName: "Inés",
	isUBO: share >= 25,
	lastName: "Cerro",
	ownershipPercentage: share,
	phone: "",
	role: "beneficial_owner",
	...more,
});

describe("owners flow", () => {
	it("asks for a check from whoever signs and whoever has 25% or more", () => {
		expect([24, 25].map((share) => hasToVerify(person(share), NEEDED))).toEqual([false, true]);
		expect(hasToVerify(person(0, { role: "legal_representative" }), NEEDED)).toBe(true);
		expect(hasToVerify(person(80), { requireRepresentativeKyc: false })).toBe(false);
	});

	it("reads a share as people write it, and nothing else", () => {
		expect(["25", "33,3 %", "0", "100"].map(shareOf)).toEqual([25, 33.3, 0, 100]);
		expect(["", "101", "-5", "a third"].map(shareOf)).toEqual([null, null, null, null]);
	});

	it("only lets a number into the share box", () => {
		const typed = (text: string, cursor = text.length) => {
			const box = document.createElement("input");

			box.value = text;
			box.setSelectionRange(cursor, cursor);

			return [readShare(box), box.value, box.selectionStart];
		};

		expect(typed("dijidj")).toEqual(["", "", 0]);
		expect(typed("33,3 %")).toEqual(["33,3", "33,3", 4]);
		expect(typed("2x5", 2)).toEqual(["25", "25", 1]);
		expect(typed("1.2.5")).toEqual(["1.25", "1.25", 4]);
		expect(typed("２５")).toEqual(["25", "25", 2]);
		expect(typed(".5")[0]).toBe(".5");
	});

	it("knows how much is still free, without the person being edited", () => {
		const people = [person(33.3), person(33.4)];

		expect([freeShare(people), freeShare(people, "p33.3"), freeShare([])]).toEqual([33.3, 66.6, 100]);
	});

	it("says which answers are missing, in order", () => {
		const draft = { ...emptyPerson(), firstName: "Inés", share: "60" };

		expect(missingInPerson(draft, true, 50)).toEqual(["lastName", "documentNumber", "share"]);
		expect(missingInPerson({ ...draft, documentNumber: "1234", lastName: "Cerro" }, false, 50)).toEqual([]);
	});

	it("never shows an unknown state as verified", () => {
		const states = ["COMPLETED", "FAILED", "NEEDS_MANUAL_VERIFICATION", "STARTED", "INVITED", "PENDING", "NEW_ONE", undefined];

		expect(states.map((kycStatus) => stateOfPerson(person(25, { kycStatus: kycStatus as any })))).toEqual([
			"done",
			"failed",
			"review",
			"started",
			"invited",
			"waiting",
			"waiting",
			"waiting",
		]);
		expect(needsLink(person(25, { kycStatus: "STARTED" }))).toBe(false);
	});

	it("gives the owners their seal only when all of them have verified", () => {
		const done = person(50, { kycStatus: "COMPLETED" });

		expect(ownersSeal([], NEEDED)).toBe("empty");
		expect(ownersSeal([done, person(25)], NEEDED)).toBe("waiting");
		expect(ownersSeal([done, person(10)], NEEDED)).toBe("done");
		expect(ownersSeal([done], { requireRepresentativeKyc: false })).toBe("empty");
	});

	it("only sends a text to a number with its country", () => {
		expect(["+52 55 5010 4060", "55 5010 4060", "+52"].map((to) => isContact({ by: "phone", to }))).toEqual([true, false, false]);
		expect(["ana@luna.example", "ana@luna"].map((to) => isContact({ by: "email", to }))).toEqual([true, false]);
	});

	it("splits the registry's name and offers the country's IDs", () => {
		const { firstName, lastName } = personNamed("Valeria Montes Ruiz", "MX");

		expect([firstName, lastName, personNamed("Ana", "MX").firstName, personNamed("", "MX").firstName]).toEqual([
			"Valeria",
			"Montes Ruiz",
			"Ana",
			"",
		]);
		expect([idTypesOf("CO")[0], idTypesOf("MX")[0], initialsOf(person(1))]).toEqual(["CC", "ID", "IC"]);
	});

	it("shows who said no and whose check failed, unless they have verified since", () => {
		const said = { ownAnswer: { answer: "declined" } };

		expect(
			[said, { hasFailedCheck: true, kycStatus: "STARTED" as const }, { ...said, kycStatus: "COMPLETED" as const }].map((more) =>
				stateOfPerson(person(25, more)),
			),
		).toEqual(["declined", "failed", "done"]);
	});

	it("tells the company about another share until it writes a new one", () => {
		const ownAnswer = { answer: "different_share", companyShare: 25, statedShare: 0 };

		expect([25, 20].map((share) => saysOtherShare(person(share, { ownAnswer })))).toEqual([0, null]);
	});
});
