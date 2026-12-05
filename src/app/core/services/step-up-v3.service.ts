import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { firstValueFrom } from "rxjs";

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
		allowedMethods: string[];
		returnUrl?: string;
		availableForUser: {
			totp: boolean;
			passkey: boolean;
		};
		expiresAt: string;
	};
}

export interface StepUpCompleteResponse {
	data: {
		completed: boolean;
		challengeId: string;
		verifiedMethod: string;
		actionType: string;
		actionHash: string;
		amr: string[];
		acr: string;
		proofToken: string;
		returnUrl?: string;
		expiresAt: string;
	};
}

@Injectable({
	providedIn: "root",
})
export class StepUpV3Service {
	private _baseUrl = `${environment.apiUrl}/v3/auth/step-up`;

	constructor(private _http: HttpClient) {}

	private _headers(token: string): HttpHeaders {
		return new HttpHeaders({
			Authorization: `Bearer ${token}`,
		});
	}

	inspectChallenge(challengeId: string, token: string): Promise<StepUpInspectResponse> {
		return firstValueFrom(
			this._http.get<StepUpInspectResponse>(`${this._baseUrl}/${encodeURIComponent(challengeId)}/inspect`, {
				headers: this._headers(token),
			})
		);
	}

	completeWithTotp(challengeId: string, code: string, token: string): Promise<StepUpCompleteResponse> {
		return firstValueFrom(
			this._http.post<StepUpCompleteResponse>(
				`${this._baseUrl}/${encodeURIComponent(challengeId)}/complete`,
				{ method: "totp", code },
				{ headers: this._headers(token) }
			)
		);
	}

	completeWithPasskey(
		challengeId: string,
		passkeyChallengeId: string,
		credential: unknown,
		token: string
	): Promise<StepUpCompleteResponse> {
		return firstValueFrom(
			this._http.post<StepUpCompleteResponse>(
				`${this._baseUrl}/${encodeURIComponent(challengeId)}/complete`,
				{ method: "passkey", passkeyChallengeId, credential },
				{ headers: this._headers(token) }
			)
		);
	}
}
