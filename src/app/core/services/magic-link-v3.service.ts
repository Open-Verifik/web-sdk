import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { firstValueFrom } from "rxjs";

export interface MagicLinkSendRequest {
	project: string;
	projectFlow?: string;
	email: string;
	language?: string;
	oidcRequestId?: string | null;
}

export interface MagicLinkSendResponse {
	data: {
		sent: boolean;
		emailMasked: string;
		expiresAt: string;
		expiresInSeconds: number;
		cooldownSeconds: number;
		sameBrowserRequired: boolean;
		sandbox?: boolean;
	};
}

export interface MagicLinkInspectResponse {
	data: {
		valid: boolean;
		emailMasked: string;
		sameBrowser: boolean;
		requiresConfirmation: boolean;
		projectId: string;
		projectName: string;
		branding: {
			logo?: string;
			backgroundColor?: string;
			buttonColor?: string;
			buttonTextColor?: string;
			titleColor?: string;
			textColor?: string;
		};
		signInDesign?: "classic" | "door" | null;
		verifyStyle?: string | null;
		expiresAt: string;
		oidcRequestId?: string | null;
	};
}

export interface MagicLinkVerifyResponse {
	data: {
		verified: boolean;
		token: string;
		appLogin: any;
		authUser?: {
			_id: string;
			email?: string;
			emailVerified?: boolean;
			fullName?: string;
		} | null;
		authSession?: {
			_id: string;
			expiresAt: string;
		} | null;
		oidcRequestId?: string | null;
		stepUpRequired: boolean;
		projectId: string;
		redirectUrl?: string;
	};
}

@Injectable({
	providedIn: "root",
})
export class MagicLinkV3Service {
	private _baseUrl = `${environment.apiUrl}/v3/auth/magic-link`;

	constructor(private _http: HttpClient) {}

	send(payload: MagicLinkSendRequest): Promise<MagicLinkSendResponse> {
		return firstValueFrom(
			this._http.post<MagicLinkSendResponse>(`${this._baseUrl}/send`, payload, {
				withCredentials: true,
			})
		);
	}

	inspect(token: string): Promise<MagicLinkInspectResponse> {
		return firstValueFrom(
			this._http.post<MagicLinkInspectResponse>(
				`${this._baseUrl}/inspect`,
				{ token },
				{ withCredentials: true }
			)
		);
	}

	verify(token: string, confirmed = false): Promise<MagicLinkVerifyResponse> {
		return firstValueFrom(
			this._http.post<MagicLinkVerifyResponse>(
				`${this._baseUrl}/verify`,
				{ token, confirmed },
				{ withCredentials: true }
			)
		);
	}
}
