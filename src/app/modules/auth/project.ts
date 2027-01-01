export interface AppRegistration {
	_id: string;
	biometricValidation?: BiometricValidation;
	client: string;
	compareFaceVerification?: FaceVerification;
	countryCode: string;
	cryptoValidation: any;
	currentStep: string;
	documentFace?: Face;
	documentValidation?: DocumentValidation;
	email: string;
	emailValidation: any;
	failedBiometricValidations?: Array<any>;
	failedDocumentValidations?: Array<any>;
	forceUpload?: boolean;
	formSubmittion: any;
	informationValidation?: InformationValidation;
	MATiD: any;
	person?: any;
	phone: string;
	phoneValidation: any;
	project: any;
	projectFlow: any;
	signature: any;
	status: string;
	face: Face;
	token?: string;
	/** The person came back after skipping KYC and has to finish it. */
	requireKyc?: boolean;
	zelfKey?: any;
}

export interface Face {
	_id?: string;
	appRegistration?: string;
	base64?: string;
	category?: string;
	client?: string;
	createdAt?: string;
	expirationStartedAt?: string;
	person?: string;
	project?: string;
	projectFlow?: string;
	status?: string;
	updatedAt?: string;
}

export interface FaceVerification {
	client: string;
	type: "compare" | "compareLive";
	search_mode: "FAST" | "ACCURATE";
	os: string;
	liveness_min_score: number;
	gallery: string;
	probe: string;
	result: any;
	comparedAt: string;
	status: "success" | "failed";
}

export interface InformationValidation {
	_id: string;
	address: string;
	age: string;
	appRegistration: string;
	city: string;
	client: string;
	country: string;
	criminalData?: any;
	dateOfBirth: string;
	documentNumber: string;
	documentType: string;
	extraParams: any;
	firstName: string;
	gender: string;
	lastName: string;
	name?: string;
	notes: string;
	postalCode: string;
	project: string;
	projectFlow: string;
	status: string;
	type: string;
	validationMethod: string;
}

export class InformationValidationModel implements InformationValidation {
	_id: string;
	address: string;
	age: string;
	appRegistration: string;
	city: string;
	client: string;
	country: string;
	criminalData?: any;
	dateOfBirth: string;
	documentNumber: string;
	documentType: string;
	extraParams: any;
	firstName: string;
	gender: string;
	lastName: string;
	name?: string;
	notes: string;
	postalCode: string;
	project: string;
	projectFlow: string;
	status: string;
	type: string;
	validationMethod: string;

	constructor(data: any = {}) {
		if (!data && !data._id) {
			return;
		}

		this._id = data._id;
		this.address = data.address;
		this.age = data.age;
		this.appRegistration = data.appRegistration;
		this.city = data.city;
		this.client = data.client;
		this.country = data.country;
		this.criminalData = data.criminalData;
		this.dateOfBirth = data.dateOfBirth;
		this.documentNumber = data.documentNumber;
		this.documentType = data.documentType;
		this.extraParams = data.extraParams;
		this.firstName = data.firstName;
		this.gender = data.gender;
		this.lastName = data.lastName;
		this.name = data.name;
		this.notes = data.notes;
		this.postalCode = data.postalCode;
		this.project = data.project;
		this.projectFlow = data.projectFlow;
		this.status = data.status;
		this.type = data.type;
		this.validationMethod = data.validationMethod;
	}
}

export class AppRegistrationModel implements AppRegistration {
	_id: string;
	client: string;
	project: any;
	projectFlow: any;
	status: string;
	email: string;
	phone: string;
	countryCode: string;
	currentStep: string;
	MATiD: any;
	face: Face;
	informationValidation: InformationValidation | null;
	InformationValidation: InformationValidation;
	emailValidation: any;
	phoneValidation: any;
	biometricValidation: BiometricValidation;
	documentValidation: DocumentValidation;
	cryptoValidation: any;
	formSubmittion: any;
	signature: any;

	constructor(data: any) {
		this._id = data._id;
		this.client = data.client;
		this.project = data.project;
		this.projectFlow = data.projectFlow;
		this.status = data.status;
		this.email = data.email;
		this.phone = data.phone;
		this.countryCode = data.countryCode;
		this.currentStep = data.currentStep;
		this.MATiD = data.MATiD;
		this.informationValidation = data.informationValidation;
		this.InformationValidation =
			data.informationValidation && data.informationValidation._id ? new InformationValidationModel(data.informationValidation) : null;
		this.emailValidation = data.emailValidation;
		this.phoneValidation = data.phoneValidation;
		this.documentValidation = data.documentValidation;
		this.biometricValidation = data.biometricValidation;
		this.cryptoValidation = data.cryptoValidation;
		this.formSubmittion = data.formSubmittion;
		this.signature = data.signature;
	}
}

export interface DocumentScan {
	documentType: DocumentType;
	pro: any;
	prompt: Prompt;
	studio: Studio;
}

export interface DocumentType {
	age: number;
	category: string;
	country: string;
	documentType: string;
	gender: string;
	nationality: string;
	ocrRaw: string;
	prompt: string;
}

export interface Prompt {
	__v: number;
	_id: string;
	age: string;
	client: any;
	country: string;
	createdAt: string;
	documentCategory: string;
	documentNumber: string;
	documentType: string;
	firstNameMatchPercentage: number;
	fullNameMatchPercentage: number;
	gender: string;
	imageValidated: boolean;
	inputMethod: string;
	lastNameMatchPercentage: number;
	namesMatch: boolean;
	nationality: string;
	OCRExtraction: OCRExtraction;
	scoreValidated: boolean;
	status: string;
	type: string;
	updatedAt: string;
	url: string;
	validationMethod: string;
}

export interface OCRExtraction {
	additionalNotes?: string;
	address?: string;
	age?: number;
	code?: string;
	country?: string;
	dateOfBirth?: string;
	dateOfIssue?: string;
	documentNumber?: string;
	documentType?: string;
	emergencyContact?: string;
	expirationDate?: string;
	eyeColor?: string;
	firstName?: string;
	fullName?: string;
	gender?: string;
	height?: string;
	issuingAuthority?: string;
	issuingCountry?: string;
	lastName?: string;
	nationality?: string;
	organDonor?: string;
	personalNo?: string;
	photo?: string;
	signature?: string;
	state?: string;
}

export interface Studio {
	_id: string;
	documentType: string;
	error: boolean;
	message: string;
}

export interface DocumentValidation {
	_id: string;
	backUrl?: string;
	createdAt: string;
	zelfKey?: any;
	deleted: boolean;
	documentCategory: "ID" | "Passport" | "IDv2" | "ForeignerID" | "DriverLicense" | "Unknown";
	documentNumber: string;
	documentType: string;
	firstNameMatchPercentage?: number;
	fullNameMatchPercentage?: number;
	imageValidated: boolean;
	inputMethod: "" | "CAMERA" | "FILE_UPLOAD" | "NOT_SET";
	infoValidationSupported: boolean;
	infoValidationSupportedReason?: string;
	lastNameMatchPercentage?: number;
	MATiD: string;
	namesMatch: boolean;
	OCRExtraction: any;
	requires2FA: boolean;
	requiresBackSide: boolean;
	scoreValidated: boolean;
	status: string;
	type: string;
	updatedAt: string;
	url?: string;
	hasFrontImage?: boolean;
	hasBackImage?: boolean;
	isPurged?: boolean;
	retention?: {
		mode?: string;
		purgeAfter?: string | Date;
		holdUntil?: string | Date;
		webhookDeliveredAt?: string | Date;
		purgedAt?: string | Date;
		purgeReason?: string;
		purgeAttempts?: number;
	};
	validationMethod: string;
	criminalData?: any;
}

export interface BiometricValidation {
	_id: string;
	client: string;
	createdAt: string;
	livenessScore: number;
	livenessSession: string;
	project: any;
	projectFlow: any;
	requires2FA: boolean;
	status: string;
	type: string;
	updatedAt: string;
	url: string;
}

export type ImageScan = {
	barcodeReadAttempts?: number;
	base64Image: string;
	face?: string;
	/** The face found on the document is too big to be its printed photo. */
	faceTooBig?: boolean;
	force?: boolean;
	front?: boolean;
	rawImage?: string;
	inputMethod: "CAMERA" | "FILE_UPLOAD";
	source?: "document" | "face";
};

export type CriminalValidation = {
	world_api_interpol: {
		cards: [];
		person: {
			firstName: string;
			lastName: string;
			fullName: string;
		};
		totalCards: number;
	};
	world_api_dea: {
		foundInDEA: boolean;
	};
	world_api_europol: {
		foundInEuropol: boolean;
	};
	requestedAt: string;
	foundKeys: [];
};
