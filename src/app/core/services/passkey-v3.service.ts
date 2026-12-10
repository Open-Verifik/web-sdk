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
	id?: string;
	credentialId: string;
	deviceName?: string;
	nickname?: string;
	deviceType?: string;
	backedUp?: boolean;
	aaguid?: string;
	rpId?: string;
	registeredAt?: string;
	lastUsedAt?: string | null;
	status: "active" | "revoked";
	createdAt?: string;
}

export interface PasskeyCredentialsListPayload {
	rpId: string;
	userId: string;
	credentials: PasskeyCredentialSummary[];
	total: number;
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
	): Promise<{ data: PasskeyCredentialSummary[]; total: number; rpId?: string; userId?: string; credentials?: PasskeyCredentialSummary[] }> {
		return firstValueFrom(
			this._http.get<{
				data: PasskeyCredentialSummary[];
				total: number;
				rpId?: string;
				userId?: string;
				credentials?: PasskeyCredentialSummary[];
			}>(`${this._baseUrl}`, { headers: this._authHeaders(token) })
		);
	}

	async listCredentials(token: string): Promise<PasskeyCredentialsListPayload> {
		const res: any = await firstValueFrom(
			this._http.get<any>(`${this._baseUrl}`, {
				headers: this._authHeaders(token),
			})
		);
		const nested = res?.data && !Array.isArray(res.data) ? res.data : null;
		const credentials: PasskeyCredentialSummary[] = Array.isArray(res?.credentials)
			? res.credentials
			: Array.isArray(nested?.credentials)
				? nested.credentials
				: Array.isArray(res?.data)
					? res.data
					: [];
		const rpId = String(res?.rpId || nested?.rpId || credentials[0]?.rpId || "").trim();
		const userId = String(res?.userId || nested?.userId || "").trim();
		return {
			rpId,
			userId,
			credentials,
			total: typeof res?.total === "number" ? res.total : credentials.length,
		};
	}

	renamePasskey(
		token: string,
		id: string,
		nickname: string
	): Promise<{ data: PasskeyCredentialSummary }> {
		return firstValueFrom(
			this._http.patch<{ data: PasskeyCredentialSummary }>(
				`${environment.apiUrl}/v3/auth/passkeys/${encodeURIComponent(id)}`,
				{ deviceName: nickname, nickname },
				{ headers: this._authHeaders(token) }
			)
		);
	}

	revokePasskey(token: string, id: string): Promise<{ data: PasskeyCredentialSummary }> {
		return firstValueFrom(
			this._http.delete<{ data: PasskeyCredentialSummary }>(
				`${this._baseUrl}/${encodeURIComponent(id)}`,
				{ headers: this._authHeaders(token) }
			)
		);
	}
}
