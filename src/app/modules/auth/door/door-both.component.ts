import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, Input, OnDestroy, OnInit } from "@angular/core";
import { ReactiveFormsModule } from "@angular/forms";
import { TranslocoModule } from "@ngneat/transloco";

import type { AuthSignInComponent } from "../sign-in/sign-in.component";
import { CombinedSignInService, allowsFirstPasskey } from "./combined-sign-in.service";
import { doorProblem } from "./door-error";
import { DOOR_ICONS } from "./door-icons";
import { dropHeldContact, forgetPerson, holdContact, isGreetingOn, keepHeldContact, rememberWay, rememberedWay } from "./door-memory";
import { DoorLayout, DoorPageComponent } from "./door-page.component";
import { DoorBrand, doorBrand } from "./door-palette";
import { DoorWindow } from "./door.component";

type BothScreen = "break" | "contact" | "down" | "failed" | "home" | "late" | "loading" | "offer" | "open" | "passkey";

const WINDOWS: Partial<Record<BothScreen, DoorWindow>> = { break: "break", contact: "face", down: "down", offer: "key", passkey: "key" };

/**
 * The sign-in of a project that asks for a passkey and a live HumanID together. The passkey is here, and the
 * face is on the HumanID page. A person with no passkey yet does the face first and comes back here to save one.
 */
@Component({
	selector: "door-both",
	standalone: true,
	imports: [CommonModule, DoorPageComponent, ReactiveFormsModule, TranslocoModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	templateUrl: "./door-both.component.html",
})
export class DoorBothComponent implements OnInit, OnDestroy {
	@Input({ required: true }) signIn!: AuthSignInComponent;

	brand: DoorBrand = doorBrand();
	hasFailed = false;
	icons = DOOR_ICONS;
	isBusy = false;
	screen: BothScreen = "loading";

	/** Goes up when the person leaves the device's prompt, so its late answer is ignored. */
	private _attempt = 0;

	constructor(private _cdr: ChangeDetectorRef, private _combined: CombinedSignInService) {}

	ngOnInit(): void {
		this.brand = doorBrand(this.signIn.project);
		if (!this._isGreetingOn) this._clearPerson();

		// This browser may know the person by the contact the form is not showing.
		if (!this.isContactValid && this.signIn.signInForm?.value[this.isEmail ? "phone" : "email"]) this.switchContact();

		if (!this._combined.isAt("firstPasskey", this.projectId)) {
			this.goHome();
			return;
		}

		// After the first paint, so a screen reader announces it: the person comes from another page.
		setTimeout(() => this._show("offer"));
	}

	ngOnDestroy(): void {
		this._attempt += 1;
	}

	get projectId(): string {
		return this.signIn.project?._id || "";
	}

	get layout(): DoorLayout {
		return this.screen === "contact" ? "type" : "rest";
	}

	get window(): DoorWindow {
		return WINDOWS[this.screen] || "glass";
	}

	/** Checks already passed, out of two. */
	get done(): number {
		if (this.screen === "open") return 2;

		return this.screen === "offer" ? 1 : 0;
	}

	get isReturning(): boolean {
		return rememberedWay(this.projectId) === "passkey";
	}

	get isEmail(): boolean {
		return this.signIn.typeLogin === "email";
	}

	get isContactValid(): boolean {
		return Boolean(this.signIn.signInForm?.get(this.isEmail ? "email" : "phone")?.valid);
	}

	get showsContactHelp(): boolean {
		return Boolean(this.signIn.signInForm?.get(this.isEmail ? "email" : "phone")?.touched) && !this.isContactValid;
	}

	get canSaveFirstPasskey(): boolean {
		return allowsFirstPasskey(this.signIn.projectFlow);
	}

	goHome(): void {
		this._combined.clear();
		this._show("home");
	}

	async openDoor(): Promise<void> {
		const attempt = (this._attempt += 1);

		this._show("passkey");

		try {
			await this._combined.confirmPasskey(this.projectId, this.signIn.projectFlow?._id, this.isReturning ? this._contact : {});

			if (attempt === this._attempt) this._combined.openFacePage(this.projectId);
		} catch (error) {
			if (attempt === this._attempt) this._fail(error);
		}
	}

	/** Closes the device's prompt. */
	stop(): void {
		this._attempt += 1;
		this.signIn.cancelPasskey();
		this._show("failed");
	}

	/** Someone else is at this device: nothing of the last person stays on the screen. */
	forget(): void {
		this._clearPerson();
		this.goHome();
	}

	startWithHumanId(): void {
		// The person keeps their HumanID, so the next page asks for it instead of a contact.
		if (this.signIn.humanIdSourceProject?.humanAuthn?.storageProvider === "none") {
			this._combined.startWithHumanId(this.projectId);
			this._combined.openFacePage(this.projectId);
			return;
		}

		// The settings for codes don't matter here. Email is asked first, unless this browser knows a phone.
		if (!this.isEmail && !this.isContactValid) this.switchContact();

		this._show("contact");
	}

	switchContact(): void {
		this.signIn.selectLogin({ index: this.isEmail ? 1 : 0 });
	}

	sendContact(event: Event): void {
		event.preventDefault();

		if (!this.isContactValid) {
			this.signIn.signInForm.markAllAsTouched();
			return;
		}

		const { countryCode, email, phone } = this.signIn.signInForm.value;

		holdContact(this.projectId, this.isEmail ? { email } : { countryCode, phone });
		this._combined.startWithHumanId(this.projectId, this.isEmail ? email : `${countryCode}${phone}`);
		this._combined.openFacePage(this.projectId);
	}

	async savePasskey(): Promise<void> {
		if (this.isBusy) return;

		this.hasFailed = false;
		this.isBusy = true;

		try {
			const token = await this._combined.saveFirstPasskey();

			this._rememberPerson();
			this._show("open");
			this.signIn.successLogin(token);
		} catch (error) {
			// The device's prompt can be closed by mistake. The server still waits for the passkey.
			if ((error as { status?: number })?.status === undefined) this.hasFailed = true;
			else this._fail(error);
		} finally {
			this.isBusy = false;
			this._cdr.markForCheck();
		}
	}

	startAgain(): void {
		if (this.screen === "down") window.location.reload();
		else this.goHome();
	}

	private get _isGreetingOn(): boolean {
		return isGreetingOn(this.signIn.projectFlow?.loginSettings);
	}

	private _clearPerson(): void {
		forgetPerson(this.projectId);
		this.signIn.signInForm?.patchValue({ email: "", phone: "" });
	}

	private _rememberPerson(): void {
		if (!this._isGreetingOn) {
			dropHeldContact(this.projectId);
			return;
		}

		keepHeldContact(this.projectId);
		rememberWay(this.projectId, "passkey");
	}

	private get _contact(): { email?: string; phone?: string } {
		if (!this.isContactValid) return {};

		const { countryCode, email, phone } = this.signIn.signInForm.value;

		return this.isEmail ? { email } : { phone: `${countryCode}${phone}` };
	}

	private _fail(error: any): void {
		this._show(bothProblem(error));
	}

	private _show(screen: BothScreen): void {
		this.hasFailed = false;
		this.screen = screen;
		this._cdr.markForCheck();
	}
}

/** Which check failed is never told. Only a sign-in that took too long says so. */
export const bothProblem = (error: any): "break" | "down" | "failed" | "late" => {
	const message = error?.error?.message || error?.error?.code || error?.message;

	if (message === "sign_in_expired") return "late";
	if (error?.status === 429) return "break";
	if (error?.status === 0 || error?.status >= 500) return "down";

	const problem = doorProblem(message);

	return problem === "closed" ? "failed" : problem;
};
