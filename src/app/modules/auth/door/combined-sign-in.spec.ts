import { ChangeDetectorRef } from "@angular/core";
import { FormControl, FormGroup, Validators } from "@angular/forms";

import { CombinedSignInService, allowsFirstPasskey, isCombinedSignIn } from "./combined-sign-in.service";
import { DoorBothComponent, bothProblem } from "./door-both.component";
import { rememberWay, rememberedWay } from "./door-memory";

const combined = { loginSettings: { combinedSignIn: "passkey_and_humanid" as const } };
const withFirst = { loginSettings: { ...combined.loginSettings, combinedSignInFirstPasskey: true } };

describe("Combined sign-in", () => {
	let device: any;
	let passkeys: any;
	let router: any;
	let service: CombinedSignInService;

	beforeEach(() => {
		localStorage.clear();
		sessionStorage.clear();
		device = {
			cancelPendingCeremony: jasmine.createSpy(),
			startAuthentication: jasmine.createSpy().and.resolveTo({ id: "k" }),
			startRegistration: jasmine.createSpy().and.resolveTo({ id: "new" }),
		};
		passkeys = {
			getAuthenticationOptions: jasmine.createSpy().and.resolveTo({ data: { challengeId: "c", options: {} } }),
			getFirstPasskeyOptions: jasmine.createSpy().and.resolveTo({ data: { challengeId: "f", options: {} } }),
			verifyAuthentication: jasmine.createSpy().and.resolveTo({ data: { nextStep: "human_id", token: "limited" } }),
			verifyFirstPasskey: jasmine.createSpy().and.resolveTo({ data: { token: "session" } }),
		};
		router = { navigate: jasmine.createSpy() };
		service = new CombinedSignInService(device, passkeys, router);
	});

	it("is only on when the project says so", () => {
		expect(isCombinedSignIn(combined)).toBeTrue();
		expect(isCombinedSignIn({ loginSettings: { combinedSignIn: "off" } })).toBeFalse();
		expect(isCombinedSignIn(null)).toBeFalse();
		expect(allowsFirstPasskey(combined)).toBeFalse();
		expect(allowsFirstPasskey(withFirst)).toBeTrue();
	});

	it("sends the hash first and the secret with the face, and a new secret each time", async () => {
		await service.confirmPasskey("p1", "f1");

		const { bindingHash } = passkeys.verifyAuthentication.calls.mostRecent().args[0];
		const face = await service.faceFields();
		const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(face.binding)));

		expect(bindingHash).toBe(Array.from(digest, (byte) => byte.toString(16).padStart(2, "0")).join(""));
		expect(face.passkeyToken).toBe("limited");
		expect(service.isAt("face", "p1")).toBeTrue();
		expect(service.isAt("face", "p2")).toBeFalse();

		await service.confirmPasskey("p1", "f1");
		expect((await service.faceFields()).binding).not.toBe(face.binding);
	});

	it("does not go on when the server answers with something else than the next check", async () => {
		passkeys.verifyAuthentication.and.resolveTo({ data: { token: "x" } });

		await expectAsync(service.confirmPasskey("p1", "f1")).toBeRejected();
		expect(service.isAt("face", "p1")).toBeFalse();
	});

	it("saves the first passkey after the HumanID and forgets the visit", async () => {
		service.startWithHumanId("p1", "ana@example.com");

		const face = await service.faceFields();

		expect(face).toEqual({ bindingHash: jasmine.stringMatching(/^[a-f0-9]{64}$/), identifier: "ana@example.com" });
		service.waitForFirstPasskey("after-face");
		expect(await service.saveFirstPasskey()).toBe("session");
		expect(passkeys.verifyFirstPasskey.calls.mostRecent().args[0].humanIdToken).toBe("after-face");
		expect(service.isAt("firstPasskey", "p1")).toBeFalse();
	});

	it("reads every refusal the same, and tells only a late sign-in, a pause and an outage apart", () => {
		const refused = (status: number, message: string) => bothProblem({ error: { message }, status });

		expect(["sign_in_failed", "biometric_validation_failed", "auth_user_blocked", "combined_sign_in_required"].map((message) => refused(401, message))).toEqual(
			Array(4).fill("failed")
		);
		expect(bothProblem(new Error("The operation was cancelled"))).toBe("failed");
		expect(refused(401, "sign_in_expired")).toBe("late");
		expect(refused(429, "x")).toBe("break");
		expect(refused(503, "x")).toBe("down");
		expect(bothProblem({ message: "Http failure", status: 0 })).toBe("down");
	});

	describe("DoorBothComponent", () => {
		let signIn: any;

		const open = (flow: object = combined, more: object = {}): DoorBothComponent => {
			signIn = {
				cancelPasskey: jasmine.createSpy(),
				project: { _id: "p1", name: "Member portal" },
				projectFlow: { _id: "f1", ...flow },
				selectLogin: jasmine.createSpy(),
				signInForm: new FormGroup({
					countryCode: new FormControl("+57"),
					email: new FormControl(localStorage.getItem("defaultEmail") || "", [Validators.required, Validators.email]),
					phone: new FormControl(""),
				}),
				successLogin: jasmine.createSpy(),
				typeLogin: "email",
				...more,
			};

			const door = new DoorBothComponent({ markForCheck: () => undefined } as unknown as ChangeDetectorRef, service);

			door.signIn = signIn;
			door.ngOnInit();

			return door;
		};

		it("goes from the passkey to the face page, keeping the address", async () => {
			const door = open();

			await door.openDoor();
			expect(router.navigate).toHaveBeenCalledOnceWith(["/sign-in", "p1", "human-id"], { queryParamsHandling: "preserve" });
			expect(signIn.successLogin).not.toHaveBeenCalled();
		});

		it("asks for the passkey of the person it shows, and of nobody else", async () => {
			localStorage.setItem("defaultEmail", "ana@example.com");
			await open().openDoor();
			expect(passkeys.getAuthenticationOptions.calls.mostRecent().args[0].email).toBeUndefined();

			rememberWay("p1", "passkey");
			await open().openDoor();
			expect(passkeys.getAuthenticationOptions.calls.mostRecent().args[0].email).toBe("ana@example.com");
		});

		it("ignores the device's answer once the person left the prompt", async () => {
			const door = open();
			const pending = door.openDoor();

			door.stop();
			await pending;
			expect(door.screen).toBe("failed");
			expect(router.navigate).not.toHaveBeenCalled();
		});

		it("only offers to save a first passkey when the project allows it", () => {
			expect(open().canSaveFirstPasskey).toBeFalse();
			expect(open(withFirst).canSaveFirstPasskey).toBeTrue();
		});

		it("skips the contact when the person keeps their HumanID", () => {
			const door = open(withFirst, { humanIdSourceProject: { humanAuthn: { storageProvider: "none" } } });

			door.startWithHumanId();
			expect(router.navigate).toHaveBeenCalled();
		});

		it("needs a whole contact before the face", () => {
			const door = open(withFirst);

			door.startWithHumanId();
			expect(door.screen).toBe("contact");
			door.sendContact(new Event("submit"));
			expect(router.navigate).not.toHaveBeenCalled();
			signIn.signInForm.patchValue({ email: "ana@example.com" });
			door.sendContact(new Event("submit"));
			expect(router.navigate).toHaveBeenCalled();
		});

		it("signs in once the first passkey is saved, and lets the person repeat a closed prompt", async () => {
			service.startWithHumanId("p1", "ana@example.com");
			service.waitForFirstPasskey("after-face");

			const door = open(withFirst);

			await new Promise((resolve) => setTimeout(resolve));
			expect(door.screen).toBe("offer");
			expect(door.done).toBe(1);

			device.startRegistration.and.rejectWith(new Error("NotAllowedError"));
			await door.savePasskey();
			expect(door.screen).toBe("offer");
			expect(door.hasFailed).toBeTrue();

			device.startRegistration.and.resolveTo({ id: "new" });
			await door.savePasskey();
			expect(door.screen).toBe("open");
			expect(signIn.successLogin).toHaveBeenCalledOnceWith("session");
			expect(rememberedWay("p1")).toBe("passkey");
		});
	});
});
