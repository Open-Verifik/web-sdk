import { ProjectFlow } from "app/core/classes/project-flow.class";
import { TourChapter, TourStop } from "../../tour/tour";
import { VerifyV4Component } from "../verify-v4.component";
import { PORTRAIT, TEXT_BARS, TEXT_LINES, WAVES } from "../v4-art.data";

/** An invented project and an invented person, so every page can be seen without an account, a camera or a real ID. */

/** The pages in the order a person sees them, and then the ones that only some people see. */
const STOPS = [
	{ id: "signup", name: "Sign up" },
	{ id: "emailCode", name: "Email code", goes: { "login.change_contact": "editEmail" } },
	{ id: "phoneCode", name: "Phone code", goes: { cancel: "", "login.change_contact": "" } },
	{ id: "consent", name: "What comes next", goes: { "v4.consentDocLink": "acceptedIds", "verify.decline": "declined" } },
	{ id: "handoff", name: "Go on with the phone", only: "computer", goes: { "v4.handoffHere": "pick", "verify.copyLink": "following" } },
	{
		id: "following",
		name: "The computer follows along",
		like: "handoff",
		only: "computer",
		goes: { "v4.handoffHere": "pick", "verify.handoffShowQrAgain": "handoff" },
	},
	{ id: "pick", name: "Which ID", goes: { ".v4-id[data-kind=passport]": "passport", "verify.uploadPhotoInstead": "upload" } },
	{ id: "front", name: "Front of the ID", goes: { "verify.havingTrouble": "trouble", "verify.uploadPhotoInstead": "upload" } },
	{ id: "flip", name: "Turn it over" },
	{ id: "back", name: "Back of the ID", goes: { "verify.havingTrouble": "trouble", "verify.uploadPhotoInstead": "upload" } },
	{ id: "checking", name: "Reading the ID" },
	{ id: "ocrReview", name: "Is this right?", goes: { "v4.ocrFix": "fixData", "verify.retake": "front" } },
	{ id: "selfieIntro", name: "Your face" },
	{ id: "selfie", name: "Turn your head" },
	{ id: "submitted", name: "Done" },
	{ id: "acceptedIds", name: "Which IDs work", like: "consent", goes: { "verify.back": "consent" } },
	{ id: "languages", name: "In their own language", like: "signup" },
	{ id: "editEmail", name: "The email was wrong", like: "emailCode", next: "emailCode", goes: { cancel: "emailCode" } },
	{ id: "wrongCode", name: "The code was wrong", like: "emailCode", next: "phoneCode", goes: { "login.change_contact": "editEmail" } },
	{
		id: "passport",
		name: "A passport, one photo only",
		like: "front",
		next: "checking",
		goes: { "verify.havingTrouble": "trouble", "verify.uploadPhotoInstead": "upload" },
	},
	{ id: "upload", name: "Upload it instead", like: "front", next: "byHand", goes: { "verify.useCameraInstead": "front" } },
	{ id: "byHand", name: "Check the photo", like: "front", next: "checking", goes: { "verify.retake": "front" } },
	{ id: "sameSide", name: "The front twice", like: "back", next: "back", goes: { "verify.submitPhoto": "checking" } },
	{
		id: "trouble",
		name: "Trouble with the camera",
		like: "front",
		goes: { "verify.anotherDevice": "handoff", "verify.back": "front", "verify.selectFile": "upload" },
	},
	{ id: "cameraBlocked", name: "The camera is blocked", like: "front", next: "front", goes: { "verify.back": "front" } },
	{ id: "fixData", name: "Correct what was read", like: "ocrReview", next: "selfieIntro", goes: { "verify.ocrDoneEditing": "ocrReview", "verify.retake": "front" } },
	{ id: "otherId", name: "It was another ID", like: "ocrReview", next: "front", goes: { "verify.ocrChangeDocumentType": "pick" } },
	{
		id: "namesDiffer",
		name: "The official record differs",
		like: "ocrReview",
		next: "selfieIntro",
		goes: { "v4.ocrFix": "fixData", "verify.ocrProceedManual": "received", "verify.retake": "front" },
	},
	{ id: "unreadable", name: "The ID can't be read", like: "front", next: "front" },
	{ id: "screenPhoto", name: "A photo of a screen", like: "front", next: "front" },
	{ id: "alreadyUsed", name: "The ID is already registered", like: "front", next: "front" },
	{ id: "dimFace", name: "The face was too dark", like: "selfieIntro", next: "selfie" },
	{ id: "noTries", name: "No tries left", like: "submitted" },
	{ id: "declined", name: "They don't agree", like: "consent", next: "consent", goes: { ".v4-link": "signup" } },
	{ id: "nowOrLater", name: "Now or later", like: "consent", next: "consent", goes: { "verify.kycPromptDoLater": "later" } },
	{ id: "later", name: "They left the ID for later", like: "submitted" },
	{ id: "received", name: "Somebody has to look at it", like: "submitted" },
	{ id: "humanId", name: "They leave with a HumanID", like: "submitted", goes: { ".human-id-download": "received", ".human-id-continue": "signup" } },
	{ id: "otherCountry", name: "Not in this country", like: "signup" },
	{ id: "offline", name: "The connection drops", like: "signup", next: "signup" },
] as const;

export type TourStep = (typeof STOPS)[number]["id"];

export interface V4Stop extends TourStop {
	id: TourStep;
	/** The page this one starts from. */
	like?: TourStep;
}

export const V4_STOPS: V4Stop[] = STOPS.map((stop) => ({ ...stop }) as V4Stop);

/** The pages of a part. A name that isn't a page doesn't compile. */
const pages = (...ids: TourStep[]): TourStep[] => ids;

export const V4_CHAPTERS: TourChapter[] = [
	{
		id: "whole",
		name: "The whole sign-up",
		stops: STOPS.slice(0, STOPS.findIndex(({ id }) => id === "submitted") + 1).map(({ id }) => id),
		sub: "From the first page to the last seal",
	},
	{
		id: "contact",
		name: "Email and phone",
		stops: pages("signup", "languages", "emailCode", "editEmail", "wrongCode", "phoneCode"),
		sub: "The codes, the languages and a wrong address",
	},
	{
		id: "document",
		name: "The ID",
		stops: pages("consent", "acceptedIds", "pick", "front", "flip", "back", "checking", "ocrReview", "fixData", "passport", "upload", "byHand"),
		sub: "With the camera or a file, and what was read",
	},
	{
		id: "choices",
		name: "What the company can choose",
		stops: pages("nowOrLater", "later", "humanId"),
		sub: "Leave the ID for later, or give a HumanID",
	},
	{
		id: "wrong",
		name: "When something goes wrong",
		stops: pages(
			"trouble",
			"cameraBlocked",
			"sameSide",
			"otherId",
			"unreadable",
			"screenPhoto",
			"alreadyUsed",
			"namesDiffer",
			"dimFace",
			"noTries",
			"received",
			"declined",
			"otherCountry",
			"offline"
		),
		sub: "A blocked camera, a bad photo, no tries left",
	},
];

export const TOUR_PROJECT = { name: "Aurora Workspaces" };

const document = (category: string) => ({
	active: true,
	documentCategory: category,
	documentTemplates: [{ promptTemplate: { _id: `tour-${category}`, country: "Mexico", documentCategory: category } }],
});

export const tourFlow = (more: Record<string, unknown> = {}): ProjectFlow =>
	new ProjectFlow({
		_id: "tour",
		client: "tour",
		documents: {
			attemptLimit: 3,
			documentTypes: [
				{ configurations: ["license", "government_id", "passport"].map(document), country: "Mexico" },
				{ configurations: ["license", "government_id", "passport"].map(document), country: "Colombia" },
			],
			verificationMethods: ["scan", "upload"],
		},
		integrations: {},
		liveness: { attemptLimit: 3, minScore: 0.65 },
		project: "tour",
		signUpForm: {
			email: true,
			emailGateway: "mailgun",
			fullNameStyle: "together",
			phone: true,
			phoneGateway: "both",
			showPrivacyNotice: true,
			showTermsAndConditions: true,
		},
		status: "active",
		steps: { document: "mandatory", liveness: "mandatory" },
		target: "personal",
		type: "onboarding",
		...more,
	} as unknown as ConstructorParameters<typeof ProjectFlow>[0]);

export const TOUR_PERSON = {
	agreements: true,
	countryCode: "+52",
	email: "valeria@example.com",
	fullName: "Valeria Montes Ruiz",
	phone: "5550102030",
	phoneGateway: "whatsapp",
};

export const TOUR_ID: Record<string, string> = {
	fullName: "VALERIA MONTES RUIZ",
	documentNumber: "SAMPLE-00000",
	dateOfBirth: "1991-03-14",
	expirationDate: "2030-06-02",
};

export const TOUR_FACE = `data:image/svg+xml,${encodeURIComponent(
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="22 12 200 240"><rect x="22" y="12" width="200" height="240" fill="#cfd9e6"/>${PORTRAIT}</svg>`
)}`;

/** A photo of a drawn license, for the pages that show what the camera took. */
const TOUR_PHOTO = `data:image/svg+xml,${encodeURIComponent(
	`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><rect width="400" height="260" fill="#34363f"/><svg x="30" y="23" width="340" height="214" viewBox="0 0 340 214"><rect width="340" height="214" rx="14" fill="#eaf3f1"/><path d="${WAVES}" fill="none" stroke="#c3deda"/><path d="M14 0H326a14 14 0 0 1 14 14V40H0V14A14 14 0 0 1 14 0Z" fill="#0d6b62"/><text x="16" y="25" fill="#fff" font-family="sans-serif" font-size="14" font-weight="800" letter-spacing="1">MEXICO</text><svg x="16" y="54" width="96" height="118" viewBox="22 12 200 240"><rect x="22" y="12" width="200" height="240" fill="#cfd9e6"/>${PORTRAIT}</svg><path d="${TEXT_BARS}" stroke="#5c6876" stroke-linecap="round" stroke-opacity=".45" stroke-width="4"/><path d="${TEXT_LINES}" stroke="#26313f" stroke-linecap="round" stroke-opacity=".82" stroke-width="8"/></svg></svg>`
)}`;

type Session = VerifyV4Component["session"];

const OPTIONAL = { steps: { document: "optional", liveness: "optional" } };

const failed = (name: string) => ({ bodyKey: `document_errors.${name}.body`, name, titleKey: `document_errors.${name}.title`, usesAttempt: true });

const tryAgain = (session: Session, titleKey: string, bodyKey: string, target: Session["retryTarget"] = "front"): void => {
	session.screen = "retry";
	session.retryTarget = target;
	session.retryTitleKey = titleKey;
	session.retryBodyKey = bodyKey;
};

const photo = (): Session["pending"] => ({ base64Image: "", inputMethod: "CAMERA", rawImage: TOUR_PHOTO });

/** What each page has that the one it starts from doesn't. */
export const TOUR_SCENES: Partial<Record<TourStep, (page: VerifyV4Component, qr: string) => void>> = {
	acceptedIds: ({ session }) => (session.sheet = "acceptedIds"),
	alreadyUsed: ({ session }) => tryAgain(session, "document_errors.already_used.title", "document_errors.already_used.body"),
	byHand: ({ session }) => {
		session.screen = "reviewFront";
		session.pending = photo();
	},
	cameraBlocked: ({ session }) => {
		session.errorKey = "verify.cameraBody";
		session.sheet = "camera";
	},
	declined: ({ session }) => (session.screen = "decline"),
	dimFace: ({ session }) => tryAgain(session, "verify.retryTitle", "liveness.poor_lighting", "selfie"),
	editEmail: ({ session }) => {
		session.editEmailDraft = TOUR_PERSON.email;
		session.editingContact = true;
	},
	fixData: ({ session }) => {
		session.ocrDraft["fullName"] = "VALERIA MONTES RUÍZ";
		session.ocrEditing = true;
	},
	following: ({ session }) => (session.handoffPhase = "document"),
	humanId: ({ session }, value) => {
		session.humanId = { ipfsReference: "", outputFormat: "qrCode", storage: "none", value };
		session.projectFlow = tourFlow({ humanAuthn: { enabled: true, outputFormat: "qrCode" }, integrations: { redirectUrl: "https://example.com" } });
		session.screen = "humanId";
	},
	languages: ({ session }) => (session.sheet = "language"),
	later: ({ session }) => {
		session.projectFlow = tourFlow(OPTIONAL);
		session.registration = { ...session.registration, biometricValidation: undefined, documentFace: undefined, documentValidation: undefined, status: "COMPLETED_WITHOUT_KYC" };
	},
	namesDiffer: ({ session }) => {
		session.nameValidationState = "mismatch";
		session.projectFlow = tourFlow({ documents: { ...tourFlow().documents, informationVerification: true } });
	},
	noTries: ({ session }) => {
		session.finalDocumentError = failed("unreadable");
		session.registration = { ...session.registration, biometricValidation: undefined, documentFace: undefined, documentValidation: undefined, status: "FAILED" };
	},
	nowOrLater: ({ session }) => {
		session.projectFlow = tourFlow(OPTIONAL);
		session.screen = "kycPrompt";
	},
	offline: ({ session }) => {
		session.errorKey = "document_errors.no_connection.body";
		session.errorTitleKey = "document_errors.no_connection.title";
		session.screen = "error";
	},
	otherCountry: ({ session }) => {
		session.detectedCountry = "Chile";
		session.screen = "countryBlocked";
	},
	otherId: ({ session }) => {
		session.registration.documentValidation = {
			OCRExtraction: { documentClassification: { detectedDocumentName: "INE", isMatch: false } },
			_id: "tour",
			country: "Mexico",
		};
	},
	passport: ({ session }) => (session.category = "passport"),
	received: ({ session }) => (session.registration.status = "NEEDS_MANUAL_VERIFICATION"),
	sameSide: (page) => {
		page.isSameSideTwice = true;
		page.session.pending = photo();
		page.session.screen = "reviewBack";
	},
	screenPhoto: ({ session }) => tryAgain(session, "document_errors.screen_photo.title", "document_errors.screen_photo.body"),
	trouble: ({ session }) => (session.sheet = "trouble"),
	unreadable: ({ session }) => tryAgain(session, "document_errors.unreadable.title", "document_errors.unreadable.body"),
	upload: ({ session }) => (session.documentMethod = "upload"),
	wrongCode: ({ session }) => {
		session.draft.otp = "482913";
		session.otpErrorKey = "verify.otpWrong";
	},
};
