import { FormControl, FormGroup, Validators } from "@angular/forms";
import { Subject } from "rxjs";

import type { AuthSignInComponent } from "../../sign-in/sign-in.component";
import { TourChapter, TourStop } from "../../tour/tour";
import { PORTRAIT } from "../../verify-v4/v4-art.data";
import type { FacePose } from "./door-tour-face.component";

/** An invented app and an invented person, so every way in can be seen without an account, a camera or a passkey. */

export const TOUR_APP = "Aurora Workspaces";

const EMAIL = "valeria@example.com";
const OTHER = { "door.other": "first" };
/** The page changes between the two by itself. */
const CONTACTS = { "door.use_email": "", "door.use_phone": "" };
const FACE_LINKS = { "door.face_no_camera": "noCamera", "door.turn_skip": "checkingFace" };

/** Which of the real pages draws a stop, and what it knows by then. */
export interface DoorStop extends TourStop {
	page: "both" | "face" | "link" | "mfa" | "signIn";
	pose?: FacePose;
	set: Record<string, unknown>;
	/** What the sign-in behind the page would say. */
	signIn?: Record<string, unknown>;
}

const LOGIN = { allowPasskeys: true, email: true, magicLink: true, phone: true, phoneGateway: "both" };
const COMBINED = { loginSettings: { combinedSignIn: "passkey_and_humanid", combinedSignInFirstPasskey: true } };
const PHONE = { typeLogin: "phone" };
const FACE_FLOW = { project: { name: TOUR_APP }, projectFlow: { loginSettings: LOGIN } };
const BOTH_FACE = { ...FACE_FLOW, projectFlow: COMBINED };
const NEW_LOCK = { issuer: TOUR_APP, mode: "enroll", secret: "SAMPLE KEY2 3456 7ABC" };

export const DOOR_STOPS: DoorStop[] = [
	{
		goes: {
			"door.new_here": "register",
			"door.way_code": "codeContact",
			"door.way_face": "faceContact",
			"door.way_link": "linkContact",
			"door.way_passkey": "passkey",
		},
		id: "first",
		name: "Pick a way in",
		page: "signIn",
		set: { step: "first" },
	},
	{ goes: { ...OTHER, ...CONTACTS }, id: "faceContact", name: "Who is it?", page: "signIn", set: { step: "contact", way: "face" } },
	{ goes: FACE_LINKS, id: "face", name: "Look at the camera", page: "face", pose: "center", set: { ...FACE_FLOW, step: "selfie" } },
	{ goes: FACE_LINKS, id: "turnLeft", name: "Turn to one side", page: "face", pose: "left", set: { ...FACE_FLOW, step: "selfie" } },
	{ goes: FACE_LINKS, id: "turnRight", name: "And to the other", page: "face", pose: "right", set: { ...FACE_FLOW, step: "selfie" } },
	{ id: "checkingFace", name: "Checking it's them", page: "face", set: { ...FACE_FLOW, step: "submitting" } },
	{ id: "open", name: "The door opens", page: "face", set: { ...FACE_FLOW, step: "success" } },
	{
		goes: { ...OTHER, "door.not_you": "first" },
		id: "backFace",
		name: "Back another day, one tap",
		next: "face",
		page: "signIn",
		set: { step: "back", way: "face" },
	},
	{ goes: OTHER, id: "passkey", name: "With a passkey", next: "open", page: "signIn", set: { step: "passkey", way: "passkey" } },
	{ goes: { ...OTHER, "door.try_again": "passkey" }, id: "passkeyFailed", name: "The passkey didn't work", page: "signIn", set: { step: "passkeyFailed", way: "passkey" } },
	{
		goes: { ...OTHER, "door.use_phone": "codePhone" },
		id: "codeContact",
		name: "A code by email",
		next: "code",
		page: "signIn",
		set: { step: "contact", way: "code" },
	},
	{
		goes: { ...OTHER, "door.use_email": "codeContact" },
		id: "codePhone",
		name: "By SMS or WhatsApp",
		page: "signIn",
		set: { step: "contact", way: "code" },
		signIn: PHONE,
	},
	{ goes: OTHER, id: "code", name: "Type the code", next: "offer", page: "signIn", set: { step: "code", way: "code" }, signIn: { code: "4821" } },
	{
		goes: { ...OTHER, "door.resend": "code" },
		id: "wrongCode",
		name: "The code was wrong",
		next: "offer",
		page: "signIn",
		set: { hasFailed: true, step: "code", way: "code" },
		signIn: { activeSendOtp: true },
	},
	{
		goes: { "door.offer_later": "open" },
		id: "offer",
		name: "Faster next time",
		next: "open",
		page: "signIn",
		set: { way: "code" },
		signIn: { showPasskeyEnrollStep: true },
	},
	{
		goes: { "door.offer_later": "open" },
		id: "offerFace",
		name: "Faster next time, with a selfie first",
		next: "face",
		page: "signIn",
		set: { way: "code" },
		signIn: { passkeyNeedsFace: true, showPasskeyEnrollStep: true },
	},
	{ goes: OTHER, id: "linkContact", name: "A link by email", page: "signIn", set: { step: "contact", way: "link" } },
	{ goes: { ...OTHER, "door.resend": "linkSent" }, id: "linkSent", name: "The link is on its way", page: "signIn", set: { step: "sent", way: "link" } },
	{
		goes: { "door.link_confirm_no": "linkRefused", "door.link_confirm_yes": "open" },
		id: "linkConfirm",
		name: "Opened in another browser",
		page: "link",
		set: { inspectData: { emailMasked: "v•••••a@example.com" }, state: "confirm" },
	},
	{ id: "linkRefused", name: "It wasn't them", page: "link", set: { isRefused: true, state: "confirm" } },
	{ id: "linkOld", name: "A link that was used", next: "linkContact", page: "link", set: { projectId: "tour", state: "error" } },
	{ goes: { "door.mfa_copy_key": "mfaKey" }, id: "mfaSetup", name: "Add a second lock", next: "mfaConfirm", page: "mfa", set: NEW_LOCK },
	{ id: "mfaKey", name: "Add it by hand", page: "mfa", set: { ...NEW_LOCK, isKeyShown: true } },
	{ goes: { "door.mfa_back_key": "mfaKey" }, id: "mfaConfirm", name: "Try the new lock", page: "mfa", set: { ...NEW_LOCK, codeInput: "4821", isConfirming: true } },
	{
		goes: { "door.mfa_saved": "open" },
		id: "mfaSave",
		name: "Codes in case of loss",
		page: "mfa",
		set: {
			...NEW_LOCK,
			recoveryCodes: ["SAMP-LE01", "SAMP-LE02", "SAMP-LE03", "SAMP-LE04", "SAMP-LE05", "SAMP-LE06", "SAMP-LE07", "SAMP-LE08"],
		},
	},
	{
		goes: { "door.mfa_use_recovery": "mfaRecovery" },
		id: "mfaCode",
		name: "The second lock",
		next: "open",
		page: "mfa",
		set: { codeInput: "48", mode: "challenge" },
	},
	{
		goes: { "door.mfa_use_app": "mfaCode" },
		id: "mfaRecovery",
		name: "They lost their phone",
		next: "open",
		page: "mfa",
		set: { codeInput: "SAMP-LE03", mode: "challenge", useRecoveryCode: true },
	},
	{
		goes: { ...OTHER, "door.human_id_paste": "humanIdPaste" },
		id: "humanIdScan",
		name: "Show a HumanID",
		next: "face",
		page: "face",
		set: { ...FACE_FLOW, step: "input" },
	},
	{
		goes: { "door.human_id_scan": "humanIdScan" },
		id: "humanIdPaste",
		name: "Or paste it",
		next: "face",
		page: "face",
		set: { ...FACE_FLOW, inputMode: "text_paste", isTextValid: true, pastedHumanId: "SAMPLE-HUMANID-OF-AN-INVENTED-PERSON", step: "input" },
	},
	{ goes: { "door.both_no_passkey": "bothFirst" }, id: "both", name: "Passkey and face together", page: "both", set: { screen: "home" } },
	{ goes: { "door.both_not_working": "bothFailed" }, id: "bothPasskey", name: "First the passkey", page: "both", set: { screen: "passkey" } },
	{
		goes: { "door.face_no_camera": "noCamera" },
		id: "bothFace",
		name: "One of two, now the face",
		page: "face",
		pose: "center",
		set: { ...BOTH_FACE, checks: 1, step: "selfie" },
	},
	{ id: "bothOpen", name: "Both checks passed", page: "face", set: { ...BOTH_FACE, checks: 2, step: "success" } },
	{
		goes: { "door.back": "both", ...CONTACTS },
		id: "bothFirst",
		name: "They have no passkey yet",
		next: "bothFace",
		page: "both",
		set: { screen: "contact" },
	},
	{ goes: { "door.both_cancel": "both" }, id: "bothSave", name: "Save one to finish", next: "bothOpen", page: "both", set: { screen: "offer" } },
	{ id: "bothLate", name: "It took too long", next: "both", page: "both", set: { screen: "late" } },
	{ goes: { "door.both_no_passkey": "bothFirst" }, id: "bothFailed", name: "One of them didn't pass", next: "both", page: "both", set: { screen: "failed" } },
	{
		goes: { "door.back": "first" },
		id: "register",
		name: "New here",
		page: "signIn",
		set: { step: "first" },
		signIn: { showSignUpPicker: true },
	},
	{ goes: FACE_LINKS, id: "turnStuck", name: "The turn didn't work", next: "turnLeft", page: "face", pose: "stuck", set: { ...FACE_FLOW, step: "selfie" } },
	{
		goes: { "door.camera_retry": "face", "door.use_code": "codeContact", "door.use_link": "linkContact", "door.use_passkey": "passkey" },
		id: "noCamera",
		name: "No camera",
		page: "face",
		set: { ...FACE_FLOW, errorMessageKey: "human_id_login.camera_permission_denied", step: "error" },
	},
	{ goes: OTHER, id: "faceFailed", name: "The face didn't match", next: "face", page: "face", set: { ...FACE_FLOW, rawErrorMessage: "failed", step: "error" } },
	{ goes: OTHER, id: "tooMany", name: "Too many tries", next: "first", page: "signIn", set: { step: "break" } },
	{ goes: { "door.not_you": "first" }, id: "closed", name: "They can't come in", page: "signIn", set: { step: "closed" } },
	{ id: "down", name: "The sign-in is down", next: "first", page: "signIn", set: { step: "down" } },
];

const FACE = ["face", "turnLeft", "turnRight", "checkingFace", "open"];

export const DOOR_CHAPTERS: TourChapter[] = [
	{ id: "face", name: "Face", stops: ["first", "faceContact", ...FACE, "backFace"], sub: "A selfie and a turn of the head" },
	{ id: "passkey", name: "Passkey", stops: ["first", "passkey", "open"], sub: "The fingerprint, face or PIN of the device" },
	{
		id: "code",
		name: "Code",
		stops: ["first", "codeContact", "codePhone", "code", "offer", "offerFace", "open"],
		sub: "By email, SMS or WhatsApp",
	},
	{ id: "link", name: "Link", stops: ["first", "linkContact", "linkSent", "linkConfirm", "open"], sub: "One tap in the email" },
	{ id: "humanId", name: "HumanID", stops: ["humanIdScan", "humanIdPaste", ...FACE], sub: "Their own QR code, and then the face" },
	{
		id: "both",
		name: "Passkey and face together",
		stops: ["both", "bothPasskey", "bothFace", "bothOpen", "bothFirst", "bothSave"],
		sub: "Two checks for the places that need more",
	},
	{
		id: "secondLock",
		name: "A second lock",
		stops: ["mfaSetup", "mfaKey", "mfaConfirm", "mfaSave", "mfaCode", "mfaRecovery"],
		sub: "Codes from an authenticator app",
	},
	{ id: "register", name: "Someone new", stops: ["register"], sub: "Where to create an account" },
	{
		id: "wrong",
		name: "When something goes wrong",
		stops: [
			"passkeyFailed",
			"wrongCode",
			"linkRefused",
			"linkOld",
			"turnStuck",
			"noCamera",
			"faceFailed",
			"bothLate",
			"bothFailed",
			"tooMany",
			"closed",
			"down",
		],
		sub: "No camera, a wrong code, too many tries",
	},
];

const nothing = (): void => undefined;

/** Stands in for the sign-in of a project. It answers what the pages ask and never sends anything. */
export const tourSignIn = (stop: DoorStop): AuthSignInComponent => {
	const { code = "", ...more } = stop.signIn || {};

	const signIn = {
		activeOtpCountdownFormatted: "0:42",
		canOfferMagicLink: true,
		canOfferPasskey: true,
		dialCodes: [{ code: "+52" }, { code: "+57" }, { code: "+1" }],
		events$: new Subject(),
		hasEmailChannel: true,
		magicLinkCooldown: 42,
		maskedDestination: "v•••••a@example.com",
		onCountryCodeChange: nothing,
		onLanguageChange: nothing,
		project: { _id: "tour", name: TOUR_APP },
		projectFlow: stop.page === "both" ? COMBINED : { loginSettings: LOGIN },
		showBiometricButton: true,
		showSignUpLink: true,
		signInForm: new FormGroup({
			countryCode: new FormControl("+52"),
			email: new FormControl(EMAIL, [Validators.required, Validators.email]),
			emailOTP: new FormControl(code),
			phone: new FormControl("5550102030", [Validators.required]),
			phoneOTP: new FormControl(""),
		}),
		signUpProjects: [
			{ _id: "people", flowType: "onboarding", name: TOUR_APP, target: "personal" },
			{ _id: "companies", flowType: "onboarding", name: `${TOUR_APP} Business`, target: "business" },
		],
		typeLogin: "email",
		selectLogin: ({ index }: { index: number }) => (signIn.typeLogin = index ? "phone" : "email"),
		...more,
	};

	return signIn as unknown as AuthSignInComponent;
};

export const FACE_ART = `data:image/svg+xml,${encodeURIComponent(
	`<svg xmlns="http://www.w3.org/2000/svg" width="480" height="480" viewBox="0 0 240 240"><rect width="240" height="240" fill="#cfd9e6"/>${PORTRAIT}</svg>`
)}`;
