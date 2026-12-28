import { ProjectFlow } from "app/core/classes/project-flow.class";
import { PORTRAIT } from "../v4-art.data";

/** An invented project and an invented person, so every page can be seen without an account, a camera or a real ID. */

export const TOUR_STEPS = [
	"signup",
	"emailCode",
	"phoneCode",
	"consent",
	"handoff",
	"pick",
	"front",
	"flip",
	"back",
	"checking",
	"ocrReview",
	"selfieIntro",
	"selfie",
	"submitted",
] as const;

export type TourStep = (typeof TOUR_STEPS)[number];

/** The page that offers the phone is only for people on a computer. */
export const tourSteps = (isPhone: boolean): TourStep[] => TOUR_STEPS.filter((step) => !isPhone || step !== "handoff");

export const TOUR_COLORS = [
	{ color: "#2642ff", name: "Blue" },
	{ color: "#0b6e4f", name: "Green" },
	{ color: "#ffb52e", name: "Amber" },
	{ color: "#16141a", name: "Black" },
];

export const TOUR_PROJECT = { name: "Aurora Workspaces" };

const document = (category: string) => ({
	active: true,
	documentCategory: category,
	documentTemplates: [{ promptTemplate: { _id: `tour-${category}`, country: "Mexico", documentCategory: category } }],
});

export const tourFlow = (): ProjectFlow =>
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
