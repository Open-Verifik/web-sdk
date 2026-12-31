import { BusinessFlowPolicy, CompanyRepresentative } from "../verify-business/verify-business.types";
import { emptyPerson, PersonDraft } from "./owners-flow";
import { LAST_SEAL_MS, OwnersEngine, OwnersSession } from "./owners-session";

describe("owners step", () => {
	let engine: OwnersEngine;
	let following: boolean;
	let left: string[];
	let people: CompanyRepresentative[];
	let policy: Partial<BusinessFlowPolicy>;
	let saves: boolean;
	let send: jasmine.Spy;
	let step: OwnersSession;

	const draft = (firstName: string, share: string): PersonDraft => ({
		...emptyPerson(),
		documentNumber: `N-${firstName}`,
		firstName,
		lastName: "Luna",
		share,
	});
	const add = async (how: "add" | "iSign" | "otherSigns", name: string, share: string) => {
		await step.act({ do: how });
		await step.act({ do: "save", person: draft(name, share) });
	};

	beforeEach(() => {
		following = false;
		left = [];
		people = [];
		policy = { allowSelfAsRepresentative: true, requireRepresentativeKyc: true };
		saves = true;
		send = jasmine.createSpy().and.resolveTo(true);
		engine = {
			contact: () => ({ email: "hola@luna.example", phone: "" }),
			country: () => "MX",
			follow: (isOn) => (following = isOn),
			me: "",
			people: () => people,
			policy: () => policy as BusinessFlowPolicy,
			registryName: () => "Valeria Montes",
			remove: async (person) => {
				people = people.filter((one) => one !== person);
				return true;
			},
			save: async (person) => {
				if (!saves) return null;

				const saved = { ...person, _id: person._id || person.firstName, isUBO: person.ownershipPercentage >= 25 };

				people = [...people.filter(({ _id }) => _id !== saved._id), saved];
				return saved;
			},
			send,
		};
		step = new OwnersSession(engine, (to) => left.push(to));
		step.open();
	});

	it("starts with the registry's name and remembers who is filling this in", async () => {
		expect(step.screen).toBe("sign");
		await step.act({ do: "iSign" });
		expect([step.screen, step.draft.firstName, step.draft.lastName]).toEqual(["person", "Valeria", "Montes"]);
		await step.act({ do: "save", person: draft("Valeria", "60") });
		expect([step.screen, engine.me, people[0].role, people[0].email]).toEqual([
			"owners",
			"Valeria",
			"legal_representative",
			"hola@luna.example",
		]);
		expect(people[0].isPrimaryRepresentative).toBe(true);
	});

	it("asks for the signer when nobody can sign for themselves", () => {
		policy.allowSelfAsRepresentative = false;
		step.open();
		expect([step.screen, step.kind]).toEqual(["person", "signer"]);
	});

	it("keeps what the person wrote when it wasn't saved", async () => {
		saves = false;
		await add("iSign", "Valeria", "60");
		expect([step.screen, step.draft.share, engine.me]).toEqual(["person", "60", ""]);
	});

	it("sends a link only to the others who have to verify", async () => {
		await add("iSign", "Valeria", "50");
		await add("add", "Diego", "25");
		await add("add", "Mar", "5");
		await step.act({ do: "next" });
		expect([step.screen, step.inviting]).toEqual(["links", ["Diego"]] as any);

		await step.act({ contacts: [{ by: "phone", id: "Diego", to: "+52 55 5010 4060" }], do: "send" });
		expect(send).toHaveBeenCalledOnceWith(jasmine.objectContaining({ _id: "Diego", phone: "+525550104060" }), "phone");
		expect([step.screen, following]).toEqual(["live", true] as any);

		await step.act({ do: "remind", id: "Diego" });
		expect([send.calls.count(), send.calls.mostRecent().args[1], step.reminded]).toEqual([2, "phone", "Diego"]);
	});

	it("says whose link didn't leave, and stays there", async () => {
		await add("otherSigns", "Ana", "50");
		await add("add", "Diego", "25");
		await step.act({ do: "next" });
		send.and.callFake(async (person: CompanyRepresentative) => person._id === "Diego");
		await step.act({
			contacts: ["Ana", "Diego"].map((id) => ({ by: "email" as const, id, to: `${id}@luna.example` })),
			do: "send",
		});
		expect([step.screen, step.failed]).toEqual(["links", ["Ana"]] as any);
	});

	it("takes someone out, and asks again when nobody is left", async () => {
		await add("iSign", "Valeria", "60");
		await step.act({ do: "edit", id: "Valeria" });
		expect(step.kind).toBe("me");
		await step.act({ do: "remove" });
		expect([step.screen, people.length, engine.me]).toEqual(["sign", 0, ""]);
	});

	it("keeps the role and the place of whoever is edited", async () => {
		await add("iSign", "Valeria", "60");
		people = [
			{ ...people[0], isPrimaryRepresentative: false },
			{ ...people[0], _id: "D", role: "director" },
		];
		await step.act({ do: "edit", id: "D" });
		await step.act({ do: "save", person: draft("Diego", "10") });
		expect(people.map(({ role }) => role)).toEqual(["legal_representative", "director"]);
	});

	it("goes straight on when the client doesn't ask for checks", async () => {
		policy.requireRepresentativeKyc = false;
		await add("iSign", "Valeria", "60");
		await step.act({ do: "next" });
		expect(left).toEqual(["next"]);
	});

	it("comes back to who has verified, and stops following when it leaves", async () => {
		await add("otherSigns", "Ana", "50");
		people = [{ ...people[0], inviteSentAt: "2026-12-29", kycStatus: "INVITED" }];
		step.open();
		expect([step.screen, following]).toEqual(["live", true] as any);
		await step.act({ do: "next" });
		expect([left, following]).toEqual([["next"], false] as any);
	});

	describe("once the last person verifies", () => {
		const verify = (...done: string[]) => {
			people = people.map((person) => ({ ...person, kycStatus: done.includes(person._id || "") ? "COMPLETED" : "INVITED" }) as CompanyRepresentative);
			step.watch();
		};

		beforeEach(async () => {
			await add("iSign", "Valeria", "60");
			await add("add", "Bruno", "40");
			await step.act({ do: "later" });
			jasmine.clock().install();
			verify("Valeria");
		});
		afterEach(() => jasmine.clock().uninstall());

		it("opens the next step by itself, once", () => {
			verify("Valeria", "Bruno");
			expect(left).toEqual([]);
			jasmine.clock().tick(LAST_SEAL_MS);
			verify("Valeria", "Bruno");
			jasmine.clock().tick(LAST_SEAL_MS);
			expect(left).toEqual(["next"]);
		});

		it("stays where someone is doing something, or has something to read", () => {
			verify("Valeria", "Bruno");
			void step.act({ do: "change" });
			jasmine.clock().tick(LAST_SEAL_MS);
			expect([left, step.screen]).toEqual([[], "owners"]);

			void step.act({ do: "later" });
			verify("Valeria");
			people = people.map((person) => ({ ...person, ownAnswer: { answer: "different_share", companyShare: 40, statedShare: 10 } }));
			verify("Valeria", "Bruno");
			jasmine.clock().tick(LAST_SEAL_MS);
			expect(left).toEqual([]);
		});

		it("opens the next step when everyone verifies before the first news", () => {
			void step.act({ do: "change" });
			void step.act({ do: "later" });
			verify("Valeria", "Bruno");
			jasmine.clock().tick(LAST_SEAL_MS);
			expect(left).toEqual(["next"]);
		});

		it("doesn't leave when everyone had verified before", () => {
			step.stop();
			void step.act({ do: "change" });
			step.watch();
			verify("Valeria", "Bruno");
			void step.act({ do: "later" });
			step.watch();
			jasmine.clock().tick(LAST_SEAL_MS);
			expect(left).toEqual([]);
		});
	});
});
