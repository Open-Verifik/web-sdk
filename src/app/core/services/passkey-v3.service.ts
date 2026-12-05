import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import type {
	AuthenticationResponseJSON,
	PublicKeyCredentialCreationOptionsJSON,
	PublicKeyCredentialRequestOptionsJSON,
	RegistrationResponseJSON,
} from "@simplewebauthn/browser";
import { environment } from "environments/environment";
import { firstValueFrom } from "rxjs";

export interface PasskeyAuthOptionsPayload {
	projectId: string;
	projectFlowId?: string;
	email?: string;
	phone?: string;
	countryCode?: string;
}

export interface PasskeyOptionsResponse<T> {
	data: {
		challengeId: string;
		options: T;
	};
}

export interface PasskeyVerifyAuthResponse {
	data: {
		verified: boolean;
		token: string;
		appLogin?: any;
		authUser?: {
			_id: string;
			email?: string;
			phone?: string;
			fullName?: string;
		};
	};
}

export interface PasskeyCredentialSummary {
	_id: string;
	credentialId: string;
	deviceName?: string;
	deviceType?: string;
	backedUp?: boolean;
	lastUsedAt?: string | null;
	status: "active" | "revoked";
	createdAt?: string;
}

@Injectable({
	providedIn: "root",
})
export class PasskeyV3Service {
	private _baseUrl = `${environment.apiUrl}/v3/passkeys`;

	constructor(private _http: HttpClient) {}

	private _authHeaders(token: string): HttpHeaders {
		return new HttpHeaders({
			Authorization: `Bearer ${token}`,
		});
	}

	getAuthenticationOptions(
		payload: PasskeyAuthOptionsPayload
	): Promise<PasskeyOptionsResponse<PublicKeyCredentialRequestOptionsJSON>> {
		return firstValueFrom(
			this._http.post<PasskeyOptionsResponse<PublicKeyCredentialRequestOptionsJSON>>(
				`${this._baseUrl}/authenticate/options`,
				payload
			)
		);
	}

	verifyAuthentication(payload: {
		challengeId: string;
		projectId: string;
		credential: AuthenticationResponseJSON;
	}): Promise<PasskeyVerifyAuthResponse> {
		return firstValueFrom(
			this._http.post<PasskeyVerifyAuthResponse>(
				`${this._baseUrl}/authenticate/verify`,
				payload
			)
		);
	}

	getRegistrationOptions(
		token: string,
		deviceName?: string
	): Promise<PasskeyOptionsResponse<PublicKeyCredentialCreationOptionsJSON>> {
		return firstValueFrom(
			this._http.post<PasskeyOptionsResponse<PublicKeyCredentialCreationOptionsJSON>>(
				`${this._baseUrl}/register/options`,
				deviceName ? { deviceName } : {},
				{ headers: this._authHeaders(token) }
			)
		);
	}

	verifyRegistration(
		token: string,
		payload: {
			challengeId: string;
			credential: RegistrationResponseJSON;
			deviceName?: string;
		}
	): Promise<{ data: { registered: boolean; passkey: PasskeyCredentialSummary } }> {
		return firstValueFrom(
			this._http.post<{ data: { registered: boolean; passkey: PasskeyCredentialSummary } }>(
				`${this._baseUrl}/register/verify`,
				payload,
				{ headers: this._authHeaders(token) }
			)
		);
	}

	listMyPasskeys(
		token: string
	): Promise<{ data: PasskeyCredentialSummary[]; total: number }> {
		return firstValueFrom(
			this._http.get<{ data: PasskeyCredentialSummary[]; total: number }>(
				`${this._baseUrl}`,
				{ headers: this._authHeaders(token) }
			)
		);
	}

	revokePasskey(token: string, id: string): Promise<{ data: PasskeyCredentialSummary }> {
		return firstValueFrom(
			this._http.delete<{ data: PasskeyCredentialSummary }>(
				`${this._baseUrl}/${id}`,
				{ headers: this._authHeaders(token) }
			)
		);
	}
}
