import { CommonModule } from "@angular/common";
import { ChangeDetectorRef, Component, Input, OnDestroy, OnInit } from "@angular/core";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { TranslocoModule } from "@ngneat/transloco";
import { Subject, takeUntil } from "rxjs";

import { LinkedProjectMeta } from "app/core/models/smart-enroll-project.model";

import type { AuthSignInComponent, SignInEvent } from "../sign-in/sign-in.component";
import { V4ArtComponent } from "../verify-v4/v4-art.component";
import { DoorCodeComponent } from "./door-code.component";
import { doorProblem } from "./door-error";
import { DOOR_ICONS, DoorIcon } from "./door-icons";
import { DoorWay, forgetPerson, holdContact, isGreetingOn, keepDoorForLink, rememberWay, rememberedWay } from "./door-memory";
import { DoorMfaComponent } from "./door-mfa.component";
import { DoorLayout, DoorPageComponent } from "./door-page.component";
import { DoorBrand, doorBrand } from "./door-palette";
import { DoorWindow } from "./door.component";

type DoorStep = "back" | "break" | "closed" | "code" | "contact" | "down" | "failed" | "first" | "open" | "passkey" | "passkeyFailed" | "sent";
type DoorScreen = DoorStep | "mfa" | "offer" | "signUp";

interface DoorTile {
	icon: DoorIcon;
	subKey: string;
	titleKey: string;
	way: DoorWay;
}

const WINDOWS: Partial<Record<DoorScreen, DoorWindow>> = {
	break: "break",
	closed: "no",
	code: "mail",
	contact: "mail",
	down: "down",
	offer: "key",
	passkey: "key",
	passkeyFailed: "key",
	sent: "mail",
};

/**
 * Today's sign-in, one question per screen. The sign-in component keeps every request, timer and redirect;
 * this one only decides which screen to show.
 */
@Component({
	selector: "door-sign-in",
	standalone: true,
	imports: [CommonModule, DoorCodeComponent, DoorMfaComponent, DoorPageComponent, FormsModule, ReactiveFormsModule, TranslocoModule, V4ArtComponent],
	templateUrl: "./door-sign-in.component.html",
})
export class DoorSignInComponent implements OnInit, OnDestroy {
	@Input({ required: true }) signIn!: AuthSignInComponent;

	brand: DoorBrand = doorBrand();
	hasFailed = false;
	icons = DOOR_ICONS;
	step: DoorStep = "first";
	way: DoorWay = "code";

	private _destroy$ = new Subject<void>();

	constructor(private _cdr: ChangeDetectorRef) {}

	ngOnInit(): void {
		this.signIn.events$.pipe(takeUntil(this._destroy$)).subscribe((event) => this._follow(event));

		if (!this.signIn.project) {
			this.step = "down";
			return;
		}

		this.brand = doorBrand(this.signIn.project);
		if (!this._isGreetingOn) this._clearPerson();
		this._usePhoneIfOnlyPhoneIsKnown();
		this.goHome();
		this._comeBackFromFace();
	}

	ngOnDestroy(): void {
		this._destroy$.next();
		this._destroy$.complete();
	}

	get projectId(): string {
		return this.signIn.project?._id || "";
	}

	get screen(): DoorScreen {
		if (this.step === "open" || this.step === "down") return this.step;
		if (this.signIn.showMfaStep) return "mfa";
		if (this.signIn.showPasskeyEnrollStep) return "offer";
		if (this.signIn.showSignUpPicker) return "signUp";

		return this.step;
	}

	get layout(): DoorLayout {
		if (this.screen === "first" || this.screen === "signUp") return "choose";

		return this.screen === "code" || this.screen === "contact" ? "type" : "rest";
	}

	get window(): DoorWindow {
		const icon = WINDOWS[this.screen] || "glass";

		if (this.screen === "contact" && this.way === "face") return "face";

		return icon === "mail" && !this.isEmail ? "phone" : icon;
	}

	get isEmail(): boolean {
		return this.signIn.typeLogin === "email";
	}

	/** A link only goes to an email. */
	get canSwitchContact(): boolean {
		const login = this.signIn.projectFlow?.loginSettings;

		return Boolean(this.way !== "link" && login?.phone && this.signIn.hasEmailChannel && (this.way !== "code" || login.email));
	}

	get gateway(): string {
		return this.signIn.projectFlow?.loginSettings?.phoneGateway || "sms";
	}

	get isContactValid(): boolean {
		return this.isEmail ? Boolean(this.signIn.signInForm?.get("email")?.valid) : Boolean(this.signIn.signInForm?.get("phone")?.valid);
	}

	get isSending(): boolean {
		return Boolean(this.signIn.sendingOTP || this.signIn.sendingMagicLink);
	}

	get code(): string {
		return this.signIn.signInForm?.get(this._codeField)?.value || "";
	}

	get hasOtherWays(): boolean {
		return this.tiles.length > 1;
	}

	/** Only the ways this project turned on, and that this browser can do. */
	get tiles(): DoorTile[] {
		const login = this.signIn.projectFlow?.loginSettings;
		const tiles: DoorTile[] = [];

		if (this.signIn.showBiometricButton) {
			tiles.push({
				icon: "face",
				subKey: this._asksForHumanId ? "door.way_face_id_sub" : "door.way_face_sub",
				titleKey: "door.way_face",
				way: "face",
			});
		}
		if (this._isPasskeyPossible) tiles.push({ icon: "key", subKey: "door.way_passkey_sub", titleKey: "door.way_passkey", way: "passkey" });
		if (login?.email || login?.phone) {
			const subKey = login.email && login.phone ? "door.way_code_sub" : login.email ? "door.by_email" : "door.by_phone";

			tiles.push({ icon: login.email ? "mail" : "phone", subKey, titleKey: "door.way_code", way: "code" });
		}
		if (this.signIn.canOfferMagicLink) tiles.push({ icon: "link", subKey: "door.by_email", titleKey: "door.way_link", way: "link" });

		return tiles;
	}

	/** The list is worked out again on every check. Without this its buttons would be replaced, and the keyboard would lose its place. */
	tileWay(_index: number, tile: DoorTile): DoorWay {
		return tile.way;
	}

	goHome(): void {
		const known = this._isGreetingOn ? rememberedWay(this.projectId) : null;

		if (known && this._isOn(known)) {
			this._fitContact(known);

			if (known === "passkey" || this.isContactValid) {
				this.way = known;
				this._show("back");
				return;
			}
		}

		this.choose();
	}

	/** The list of ways, or straight to the only one there is. */
	choose(): void {
		if (this.step === "passkey") this.signIn.cancelPasskey();

		const [only, ...others] = this.tiles;

		if (only && !others.length && (only.way === "code" || only.way === "link")) this.pick(only.way);
		else this._show("first");
	}

	pick(way: DoorWay): void {
		this.way = way;

		if (way === "passkey") {
			this.openWithPasskey();
			return;
		}
		if (way === "face" && this._asksForHumanId) {
			this.signIn.onBiometricActionClick();
			return;
		}

		this._fitContact(way);
		if (way === "code" || way === "link") this._forgetSentCode();

		this._show("contact");
	}

	switchContact(): void {
		this.signIn.selectLogin({ index: this.isEmail ? 1 : 0 });
		this._show("contact");
	}

	/** Uses the contact in the form with the way the person picked. */
	send(event: Event, gateway = this.gateway === "whatsapp" ? "whatsapp" : "sms"): void {
		event.preventDefault();
		this.hasFailed = false;

		if (this.isSending) return;
		if (!this.isContactValid) {
			this.signIn.signInForm.markAllAsTouched();
			return;
		}

		if (this.way === "face") {
			this._openFacePage();
			return;
		}
		if (this.way === "link") {
			void this.signIn.sendMagicLink(event);
			return;
		}

		this.signIn.signInForm.get(this._codeField)?.reset();
		void this.signIn.sendOTP(event, gateway);
	}

	openWithPasskey(): void {
		this.way = "passkey";
		this._show("passkey");
		void this.signIn.signInWithPasskey();
	}

	typeCode(code: string): void {
		if (code) this.hasFailed = false;
		// The sign-in component sends the code by itself once it has six digits.
		this.signIn.signInForm.get(this._codeField)?.setValue(code);
	}

	/** Someone else is at this device: nothing of the last person stays on the screen. */
	forget(): void {
		this._clearPerson();
		this.choose();
	}

	signUp(event: Event): void {
		this.signIn.onSignUpClick(event);
	}

	signUpKindKey(project: LinkedProjectMeta): string {
		if (project.flowType === "humanAuthn") return "login.registration_human_authn";

		return project.target === "business" ? "login.registration_business" : "login.registration_smart_enroll";
	}

	startAgain(): void {
		if (this.step === "down") window.location.reload();
		else this.goHome();
	}

	private get _isPasskeyPossible(): boolean {
		return this.signIn.canOfferPasskey && typeof window.PublicKeyCredential === "function";
	}

	private get _isGreetingOn(): boolean {
		return isGreetingOn(this.signIn.projectFlow?.loginSettings);
	}

	private get _codeField(): string {
		return this.isEmail ? "emailOTP" : "phoneOTP";
	}

	/** The person keeps their HumanID, so the next page asks for it instead of a contact. */
	private get _asksForHumanId(): boolean {
		return this.signIn.humanIdSourceProject?.humanAuthn?.storageProvider === "none";
	}

	private _follow(event: SignInEvent): void {
		if (event.type === "failed") {
			this._fail(event.error);
		} else if (event.type === "signedIn") {
			this._keepWay();
			this._show("open");
		} else if (event.type === "sent") {
			if (!this._isGreetingOn) forgetPerson(this.projectId);
			if (this.way === "link") keepDoorForLink();
			// The next code can be asked for later, and the page says when from the first second.
			else this.signIn.buttonSendOtp();
			this._show(this.way === "link" ? "sent" : "code");
		} else {
			this.way = "passkey";
			setTimeout(() => this.signIn.onPasskeySuccessContinue());
		}

		this._cdr.markForCheck();
	}

	private _fail(error: string): void {
		// The person already moved on from the device's prompt.
		if (error.startsWith("passkey_") && error !== "passkey_setup_failed" && this.step !== "passkey") return;

		const problem = doorProblem(error);

		if (problem !== "failed") {
			this._show(problem);
			return;
		}

		if (this.step === "passkey") {
			this._show("passkeyFailed");
		} else if (this.step === "code" || this.step === "contact" || this.signIn.showPasskeyEnrollStep) {
			this.hasFailed = true;
			this.signIn.signInForm.get(this._codeField)?.reset();
		} else {
			this._show("failed");
		}
	}

	private _clearPerson(): void {
		forgetPerson(this.projectId);
		this.signIn.signInForm.patchValue({ email: "", phone: "" });
	}

	private _keepWay(): void {
		if (this._isGreetingOn) rememberWay(this.projectId, this.way);
		else forgetPerson(this.projectId);
	}

	private _show(step: DoorStep): void {
		this.hasFailed = false;
		this.step = step;
	}

	private _isOn(way: DoorWay): boolean {
		return this.tiles.some((tile) => tile.way === way);
	}

	/** A link needs an email, and a code needs whichever of the two this project sends codes to. */
	private _fitContact(way: DoorWay): void {
		const login = this.signIn.projectFlow?.loginSettings;

		if (way === "link" || (way === "code" && !login?.phone)) this._useContact("email");
		else if (way === "code" && !login?.email) this._useContact("phone");
	}

	private _useContact(contact: "email" | "phone"): void {
		if (this.signIn.typeLogin !== contact) this.signIn.selectLogin({ index: contact === "phone" ? 1 : 0 });
	}

	private _forgetSentCode(): void {
		this.signIn.changeContact();
		this.signIn.resetMagicLinkState();
	}

	private _openFacePage(): void {
		const { countryCode, email, phone } = this.signIn.signInForm.value;

		holdContact(this.projectId, this.isEmail ? { email } : { countryCode, phone });
		this.signIn.onBiometricActionClick();
	}

	private _usePhoneIfOnlyPhoneIsKnown(): void {
		const isPhoneOn = this.signIn.projectFlow?.loginSettings?.phone;

		if (isPhoneOn && !localStorage.getItem("defaultEmail") && localStorage.getItem("defaultPhone")) this._useContact("phone");
	}

	/** On the face page the person can ask for another way. That choice arrives with the navigation. */
	private _comeBackFromFace(): void {
		const way = window.history.state?.doorWay as DoorWay | "choose" | undefined;

		if (way === "choose") this.choose();
		else if (way === "passkey" && this._isPasskeyPossible) {
			// The device only answers to a tap made on this page.
			this.way = way;
			this._show("back");
		} else if (way && this._isOn(way)) this.pick(way);
	}
}
