import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import type { PublicKeyCredentialRequestOptionsJSON } from "@simplewebauthn/browser";
import { environment } from "environments/environment";
import { firstValueFrom } from "rxjs";

export type StepUpMethod = "passkey" | "totp" | "face_liveness" | "human_id" | "kyc";

export type StepUpSelfActionType =
	| "account.sessions.revoke_all"
	| "account.passkey.register"
	| "account.passkey.delete";

export interface StepUpSelfChallengeResponse {
	data: {
		challengeId: string;
		actionType: StepUpSelfActionType | string;
		allowedMethods?: StepUpMethod[];
		challengeUrl?: string;
		sandbox?: boolean;
		expiresAt?: string;
	};
}

export interface StepUpAvailableForUser {
	totp: boolean;
	passkey: boolean;
	face_liveness?: boolean;
	human_id?: boolean;
	kyc?: boolean;
}

export interface StepUpInspectResponse {
	data: {
		challengeId: string;
		status: string;
		projectId: string;
		projectFlowId?: string | null;
		projectName: string;
		branding: {
			logo?: string;
			buttonColor?: string;
			buttonTextColor?: string;
			backgroundColor?: string;
		};
		actionType: string;
		actionHash: string;
		allowedMethods: StepUpMethod[];
		returnUrl?: string;
		availableForUser: StepUpAvailableForUser;
		sandbox?: boolean;
		expiresAt: string;
	};
}

export interface StepUpCompleteResponse {
	data: {
		completed: boolean;
		challengeId: string;
		verifiedMethod: StepUpMethod | string;
		actionType: string;
		actionHash: string;
		amr: string[];
		acr: string;
		proofToken: string;
		sandbox?: boolean;
		returnUrl?: string;
		expiresAt: string;
	};
}

export interface StepUpPasskeyOptionsResponse {
	data: {
		challengeId: string;
		options: PublicKeyCredentialRequestOptionsJSON;
	};
}

export interface StepUpHumanIdCompletePayload {
	image?: string;
	humanIdToken?: string;
	qrImageBase64?: string;
	biometricValidationId?: string;
	os?: "DESKTOP" | "IOS" | "ANDROID";
}

export interface StepUpKycCompletePayload {
	appRegistrationId?: string;
	documentValidationId?: string;
	documentNumber?: string;
}

@Injectable({
	providedIn: "root",
})
export class StepUpV3Service {
	private _baseUrl = `${environment.apiUrl}/v3/auth/step-up`;
	private _passkeysBaseUrl = `${environment.apiUrl}/v3/passkeys`;

	constructor(private _http: HttpClient) {}

	private _headers(token: string): HttpHeaders {
		return new HttpHeaders({
			Authorization: `Bearer ${token}`,
		});
	}

	private _completeChallenge(
		challengeId: string,
		body: Record<string, unknown>,
		token: string
	): Promise<StepUpCompleteResponse> {
		return firstValueFrom(
			this._http.post<StepUpCompleteResponse>(
				`${this._baseUrl}/${encodeURIComponent(challengeId)}/complete`,
				body,
				{ headers: this._headers(token) }
			)
		);
	}

	inspectChallenge(challengeId: string, token: string): Promise<StepUpInspectResponse> {
		return firstValueFrom(
			this._http.get<StepUpInspectResponse>(`${this._baseUrl}/${encodeURIComponent(challengeId)}/inspect`, {
				headers: this._headers(token),
			})
		);
	}

	createSelfChallenge(
		actionType: StepUpSelfActionType,
		token?: string
	): Promise<StepUpSelfChallengeResponse> {
		const resolvedToken = (token || "").trim();
		const options = resolvedToken ? { headers: this._headers(resolvedToken) } : {};
		return firstValueFrom(
			this._http.post<StepUpSelfChallengeResponse>(
				`${this._baseUrl}/self`,
				{ action_type: actionType },
				options
			)
		);
	}

	getPasskeyOptions(
		payload: { projectId: string; projectFlowId?: string },
		token: string
	): Promise<StepUpPasskeyOptionsResponse> {
		return firstValueFrom(
			this._http.post<StepUpPasskeyOptionsResponse>(
				`${this._passkeysBaseUrl}/authenticate/options`,
				payload,
				{ headers: this._headers(token) }
			)
		);
	}

	completeWithTotp(challengeId: string, code: string, token: string): Promise<StepUpCompleteResponse> {
		return this._completeChallenge(challengeId, { method: "totp", code }, token);
	}

	completeWithPasskey(
		challengeId: string,
		passkeyChallengeId: string,
		credential: unknown,
		token: string
	): Promise<StepUpCompleteResponse> {
		return this._completeChallenge(challengeId, { method: "passkey", passkeyChallengeId, credential }, token);
	}

	completeWithFaceLiveness(challengeId: string, image: string, token: string): Promise<StepUpCompleteResponse> {
		return this._completeChallenge(challengeId, { method: "face_liveness", image }, token);
	}

	completeWithHumanId(
		challengeId: string,
		payload: StepUpHumanIdCompletePayload,
		token: string
	): Promise<StepUpCompleteResponse> {
		const body: Record<string, unknown> = { method: "human_id" };
		if (payload.image) body.image = payload.image;
		if (payload.humanIdToken) body.humanIdToken = payload.humanIdToken;
		if (payload.qrImageBase64) body.qrImageBase64 = payload.qrImageBase64;
		if (payload.biometricValidationId) body.biometricValidationId = payload.biometricValidationId;
		if (payload.os) body.os = payload.os;
		return this._completeChallenge(challengeId, body, token);
	}

	completeWithKyc(
		challengeId: string,
		payload: StepUpKycCompletePayload,
		token: string
	): Promise<StepUpCompleteResponse> {
		const body: Record<string, unknown> = { method: "kyc" };
		if (payload.appRegistrationId) body.appRegistrationId = payload.appRegistrationId;
		if (payload.documentValidationId) body.documentValidationId = payload.documentValidationId;
		if (payload.documentNumber) body.documentNumber = payload.documentNumber;
		return this._completeChallenge(challengeId, body, token);
	}
}
