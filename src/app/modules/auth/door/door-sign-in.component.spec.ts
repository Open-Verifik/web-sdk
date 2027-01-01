import { ChangeDetectorRef } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";
import { Subject } from "rxjs";

import type { AuthSignInComponent, SignInEvent } from "../sign-in/sign-in.component";
import { rememberWay, rememberedWay } from "./door-memory";
import { DoorSignInComponent } from "./door-sign-in.component";

describe("DoorSignInComponent", () => {
	const events$ = new Subject<SignInEvent>();
	let signIn: any;

	const open = (login: Record<string, unknown> = {}, more: Record<string, unknown> = {}): DoorSignInComponent => {
		signIn = {
			...jasmine.createSpyObj("signIn", [
				"buttonSendOtp",
				"cancelPasskey",
				"changeContact",
				"onBiometricActionClick",
				"resetMagicLinkState",
				"selectLogin",
				"sendMagicLink",
				"sendOTP",
				"signInWithPasskey",
			]),
			canOfferMagicLink: true,
			canOfferPasskey: true,
			events$,
			hasEmailChannel: true,
			project: { _id: "p1", name: "Member portal" },
			projectFlow: { loginSettings: { email: true, phone: false, ...login } },
			showBiometricButton: true,
			signInForm: new FormGroup({
				countryCode: new FormControl("+57"),
				email: new FormControl(localStorage.getItem("defaultEmail") || "", [Validators.required, Validators.email]),
				emailOTP: new FormControl(""),
				phone: new FormControl(""),
				phoneOTP: new FormControl(""),
			}),
			typeLogin: "email",
			...more,
		};

		const door = new DoorSignInComponent({ markForCheck: () => undefined } as unknown as ChangeDetectorRef);

		door.signIn = signIn as AuthSignInComponent;
		door.ngOnInit();

		return door;
	};

	const ways = (door: DoorSignInComponent) => door.tiles.map((tile) => tile.way);

	beforeEach(() => {
		localStorage.clear();
		sessionStorage.clear();
		window.history.replaceState(null, "");
	});

	afterAll(() => localStorage.clear());

	it("only offers the ways the project turned on", () => {
		expect(ways(open())).toEqual(["face", "passkey", "code", "link"]);
		expect(ways(open({ email: false }, { canOfferMagicLink: false, showBiometricButton: false }))).toEqual(["passkey"]);
	});

	it("keeps the same buttons when the list is worked out again", () => {
		const door = open();

		expect(door.tiles[0]).not.toBe(door.tiles[0]);
		expect(door.tileWay(0, door.tiles[0])).toBe(door.tileWay(0, door.tiles[0]));
	});

	it("skips the list when a code is the only way", () => {
		expect(open({}, { canOfferMagicLink: false, canOfferPasskey: false, showBiometricButton: false }).screen).toBe("contact");
	});

	it("gives a returning person their last way in", () => {
		localStorage.setItem("defaultEmail", "ana@example.com");
		rememberWay("p1", "code");

		const door = open();

		expect(door.screen).toBe("back");
		door.send(new Event("click"));
		expect(signIn.sendOTP).toHaveBeenCalledTimes(1);
	});

	it("doesn't offer a remembered way that was turned off", () => {
		localStorage.setItem("defaultEmail", "ana@example.com");
		rememberWay("p1", "face");

		expect(open({}, { showBiometricButton: false }).screen).toBe("first");
	});

	it("greets nobody and keeps nothing when the project turned that off", () => {
		localStorage.setItem("defaultEmail", "ana@example.com");
		rememberWay("p1", "code");

		const door = open({ rememberLastSignIn: false });

		expect(door.screen).toBe("first");
		expect(signIn.signInForm.value.email).toBe("");
		expect(localStorage.getItem("defaultEmail")).toBeNull();

		door.pick("code");
		localStorage.setItem("defaultEmail", "ana@example.com");
		events$.next({ type: "signedIn" });
		expect(localStorage.getItem("defaultEmail")).toBeNull();
		expect(rememberedWay("p1")).toBeNull();
	});

	it("closes the door after the code when signing in isn't available", () => {
		const door = open();

		door.pick("code");
		events$.next({ type: "sent" });
		events$.next({ error: "sign_in_not_available", type: "failed" });
		expect(door.screen).toBe("closed");

		door.forget();
		expect(door.screen).toBe("first");
	});

	it("doesn't send anything without a valid contact", () => {
		const door = open();

		door.pick("code");
		door.send(new Event("submit"));
		expect(signIn.sendOTP).not.toHaveBeenCalled();
	});

	it("follows a code from sending it to a wrong try and the open door", () => {
		const door = open();

		door.pick("code");
		events$.next({ type: "sent" });
		expect(door.screen).toBe("code");
		expect(signIn.buttonSendOtp).toHaveBeenCalled();

		events$.next({ error: "otp_does_not_match", type: "failed" });
		expect(door.screen).toBe("code");
		expect(door.hasFailed).toBeTrue();

		events$.next({ type: "signedIn" });
		expect(door.screen).toBe("open");
		expect(rememberedWay("p1")).toBe("code");
	});

	it("ignores a passkey prompt the person already left", () => {
		const door = open();

		door.pick("passkey");
		door.choose();
		expect(signIn.cancelPasskey).toHaveBeenCalled();

		events$.next({ error: "passkey_auth_cancelled", type: "failed" });
		expect(door.screen).toBe("first");
	});

	it("shows the outage screen when the project can't be loaded", () => {
		expect(open({}, { project: null }).screen).toBe("down");
	});
});
