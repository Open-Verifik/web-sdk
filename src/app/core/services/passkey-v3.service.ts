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
		/** The passkey is one of two checks: the token is only for the next one. */
		nextStep?: "human_id";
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

export interface PasskeyListResponse {
	data: PasskeyCredentialSummary[];
	total: number;
	rpId?: string;
	userId?: string;
	credentials?: PasskeyCredentialSummary[];
	/** Whether this person can save a passkey now, after a live face, or only with another proof. */
	registration?: "face" | "open" | "step_up" | null;
}

export interface PasskeyCredentialsListPayload {
	rpId: string;
	userId: string;
	credentials: PasskeyCredentialSummary[];
	total: number;
	hasVerifiedBiometric?: boolean;
}

@Injectable({
	providedIn: "root",
})
export class PasskeyV3Service {
	private _baseUrl = `${environment.apiUrl}/v3/passkeys`;

	constructor(private _http: HttpClient) {}

	private _authHeaders(token: string, stepUpProof?: string): HttpHeaders {
		const headers: Record<string, string> = {
			Authorization: `Bearer ${token}`,
		};
		const trimmedProof = (stepUpProof || "").trim();
		if (trimmedProof) {
			headers["x-step-up-proof"] = trimmedProof;
		}
		return new HttpHeaders(headers);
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
		bindingHash?: string;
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

	/** First passkey of a person who just passed the HumanID check of a combined sign-in. */
	getFirstPasskeyOptions(payload: {
		binding: string;
		humanIdToken: string;
	}): Promise<PasskeyOptionsResponse<PublicKeyCredentialCreationOptionsJSON>> {
		return firstValueFrom(
			this._http.post<PasskeyOptionsResponse<PublicKeyCredentialCreationOptionsJSON>>(`${this._baseUrl}/first/options`, payload)
		);
	}

	verifyFirstPasskey(payload: {
		binding: string;
		challengeId: string;
		credential: RegistrationResponseJSON;
		humanIdToken: string;
	}): Promise<PasskeyVerifyAuthResponse> {
		return firstValueFrom(this._http.post<PasskeyVerifyAuthResponse>(`${this._baseUrl}/first/verify`, payload));
	}

	getRegistrationOptions(
		token: string,
		deviceName?: string,
		stepUpProof?: string
	): Promise<PasskeyOptionsResponse<PublicKeyCredentialCreationOptionsJSON>> {
		const trimmedProof = (stepUpProof || "").trim();
		const body: Record<string, string> = {};
		if (deviceName) body.deviceName = deviceName;
		if (trimmedProof) body.stepUpProof = trimmedProof;
		return firstValueFrom(
			this._http.post<PasskeyOptionsResponse<PublicKeyCredentialCreationOptionsJSON>>(
				`${this._baseUrl}/register/options`,
				body,
				{ headers: this._authHeaders(token, trimmedProof) }
			)
		);
	}

	verifyRegistration(
		token: string,
		payload: {
			challengeId: string;
			credential: RegistrationResponseJSON;
			deviceName?: string;
			stepUpProof?: string;
		},
		stepUpProof?: string
	): Promise<{ data: { registered: boolean; passkey: PasskeyCredentialSummary } }> {
		const trimmedProof = (stepUpProof || payload?.stepUpProof || "").trim();
		const body = {
			...payload,
			...(trimmedProof ? { stepUpProof: trimmedProof } : {}),
		};
		return firstValueFrom(
			this._http.post<{ data: { registered: boolean; passkey: PasskeyCredentialSummary } }>(
				`${this._baseUrl}/register/verify`,
				body,
				{ headers: this._authHeaders(token, trimmedProof) }
			)
		);
	}

	listMyPasskeys(
		token: string
	): Promise<PasskeyListResponse> {
		return firstValueFrom(
			this._http.get<PasskeyListResponse>(`${this._baseUrl}`, { headers: this._authHeaders(token) })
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
		const rawBiometric = res?.hasVerifiedBiometric ?? nested?.hasVerifiedBiometric;
		return {
			rpId,
			userId,
			credentials,
			total: typeof res?.total === "number" ? res.total : credentials.length,
			...(rawBiometric !== undefined ? { hasVerifiedBiometric: Boolean(rawBiometric) } : {}),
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

	revokePasskey(token: string, id: string, stepUpProof?: string): Promise<{ data: PasskeyCredentialSummary }> {
		const trimmedProof = (stepUpProof || "").trim();
		const options: { headers: HttpHeaders; body?: { stepUpProof: string } } = {
			headers: this._authHeaders(token, trimmedProof),
		};
		if (trimmedProof) {
			options.body = { stepUpProof: trimmedProof };
		}
		return firstValueFrom(
			this._http.delete<{ data: PasskeyCredentialSummary }>(
				`${this._baseUrl}/${encodeURIComponent(id)}`,
				options
			)
		);
	}
}
