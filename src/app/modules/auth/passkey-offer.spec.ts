import { PasskeyOfferService } from "./passkey-offer.service";

describe("PasskeyOfferService", () => {
	const flow = { loginSettings: { allowPasskeys: true } };
	let device: any;
	let offer: PasskeyOfferService;
	let passkeys: any;

	beforeEach(() => {
		device = {
			cancelPendingCeremony: jasmine.createSpy("cancel"),
			isPasskeySupported: jasmine.createSpy("supported").and.resolveTo(true),
			startRegistration: jasmine.createSpy("register").and.resolveTo({ id: "new" }),
		};
		passkeys = {
			getRegistrationOptions: jasmine.createSpy("options").and.resolveTo({ data: { challengeId: "c", options: {} } }),
			listMyPasskeys: jasmine.createSpy("list").and.resolveTo({ data: [], registration: "open" }),
			verifyRegistration: jasmine.createSpy("verify").and.resolveTo({ data: { registered: true } }),
		};
		offer = new PasskeyOfferService(device, passkeys);
	});

	it("follows what the server says this person can do", async () => {
		for (const [registration, expected] of [["open", "save"], [undefined, null], ["face", "face"], ["step_up", null], [null, null]]) {
			passkeys.listMyPasskeys.and.resolveTo({ data: [], registration });
			expect(await offer.find(flow, "t")).toBe(expected as any);
		}
	});

	it("offers nothing with a passkey already saved, without an answer, or where passkeys don't work", async () => {
		passkeys.listMyPasskeys.and.resolveTo({ data: [{}], registration: "open" });
		expect(await offer.find(flow, "t")).toBeNull();

		passkeys.listMyPasskeys.and.rejectWith(new Error("down"));
		expect(await offer.find(flow, "t")).toBeNull();

		passkeys.listMyPasskeys.calls.reset();
		expect(await offer.find({ loginSettings: { allowPasskeys: false } }, "t")).toBeNull();
		device.isPasskeySupported.and.resolveTo(false);
		expect(await offer.find(flow, "t")).toBeNull();
		expect(passkeys.listMyPasskeys).not.toHaveBeenCalled();
	});

	it("saves the passkey with the session of the person", async () => {
		await offer.save("t");

		expect(passkeys.verifyRegistration).toHaveBeenCalledWith("t", { challengeId: "c", credential: { id: "new" } });
	});

	it("gives a kept sign-in back once, and only to its own project", () => {
		offer.keepSignedIn("p1", "t");
		expect(offer.isKept("p2")).toBeFalse();
		expect(offer.isKept("p1")).toBeTrue();
		expect(offer.takeSignedIn("p1")).toBe("t");
		expect(offer.takeSignedIn("p1")).toBeNull();

		offer.keepSignedIn("p1", "t");
		expect(offer.takeSignedIn("p2")).toBeNull();
		expect(offer.isKept("p1")).toBeFalse();
	});
});
