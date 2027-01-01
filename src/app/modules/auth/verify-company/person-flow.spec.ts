import { asksShare, personScreen, PersonState } from "./person-flow";

const state = (changes: Partial<PersonState>): PersonState => ({
	hasBegun: false,
	intro: null,
	isMe: false,
	isPhoneOfComputer: false,
	problem: null,
	screen: "ready",
	wasRefused: false,
	...changes,
});

describe("The pages around a person's ID and face", () => {
	it("never opens the camera before the person agreed", () => {
		// The engine starts these people at the camera.
		expect(personScreen(state({}))).toBe("start");
		expect(personScreen(state({ isMe: true }))).toBe("you");
		expect(personScreen(state({ intro: "share" }))).toBe("share");
		expect(personScreen(state({ hasBegun: true }))).toBeNull();
	});

	it("asks again when the person goes back from the camera to the agreement", () => {
		expect(personScreen(state({ hasBegun: true, screen: "consent" }))).toBe("you");
	});

	it("goes straight to the camera on the phone of whoever agreed on a computer", () => {
		expect(personScreen(state({ isPhoneOfComputer: true }))).toBeNull();
	});

	it("only calls it passed when the check passed", () => {
		const end = (changes: Partial<PersonState>) => personScreen(state({ hasBegun: true, screen: "submitted", ...changes }));

		expect(end({ status: "COMPLETED" })).toBe("passed");
		expect(end({ status: "NEEDS_MANUAL_VERIFICATION" })).toBe("received");
		expect(end({})).toBe("received");
		expect(end({ status: "FAILED" })).toBe("failed");
		expect(end({ status: "COMPLETED", wasRefused: true })).toBe("failed");
	});

	it("tells a dead link from a lost connection", () => {
		expect(personScreen(state({ problem: "link", screen: "error" }))).toBe("linkOver");
		expect(personScreen(state({ problem: "connection", screen: "error" }))).toBe("cannotOpen");
	});

	it("asks about the share once for each share the company writes", () => {
		expect(asksShare(0)).toBeFalse();
		expect(asksShare(25)).toBeTrue();
		expect(asksShare(25, { answer: "confirmed", companyShare: 25 })).toBeFalse();
		expect(asksShare(30, { answer: "confirmed", companyShare: 25 })).toBeTrue();
		expect(asksShare(25, { answer: "declined", companyShare: 25 })).toBeTrue();
	});
});
