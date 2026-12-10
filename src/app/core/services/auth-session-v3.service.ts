import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { firstValueFrom } from "rxjs";

export interface AuthSessionDeviceInfo {
	browser?: string;
	os?: string;
	device?: string;
}

export interface AuthSessionRecord {
	_id: string;
	jti?: string;
	status: "active" | "revoked" | "expired";
	amr?: string[];
	acr?: string;
	ipAddress?: string;
	userAgent?: string;
	deviceInfo?: AuthSessionDeviceInfo;
	lastActivityAt?: string;
	expiresAt?: string;
	createdAt?: string;
	revokedAt?: string | null;
	revokedReason?: string;
	isCurrent?: boolean;
}

export interface AuthSessionListResponse {
	data: AuthSessionRecord[];
	total: number;
	limit: number;
	page: number;
	pages: number;
}

export interface AuthSessionRevokeAllPayload {
	authUser?: string;
	project?: string;
	excludeSessionId?: string;
	reason?: string;
}

@Injectable({
	providedIn: "root",
})
export class AuthSessionV3Service {
	private _baseUrl = `${environment.apiUrl}/v3/auth/sessions`;

	constructor(private _http: HttpClient) {}

	private _headers(token: string): HttpHeaders {
		return new HttpHeaders({
			Authorization: `Bearer ${token}`,
		});
	}

	listSessions(
		token: string,
		params: { status?: "active" | "revoked" | "expired" | "all"; page?: number; limit?: number; authUser?: string } = {}
	): Promise<AuthSessionListResponse> {
		let httpParams = new HttpParams();
		if (params.status) httpParams = httpParams.set("status", params.status);
		if (params.page) httpParams = httpParams.set("page", String(params.page));
		if (params.limit) httpParams = httpParams.set("limit", String(params.limit));
		if (params.authUser) httpParams = httpParams.set("authUser", params.authUser);

		return firstValueFrom(
			this._http.get<AuthSessionListResponse>(this._baseUrl, {
				headers: this._headers(token),
				params: httpParams,
			})
		);
	}

	revokeSession(token: string, sessionId: string, reason = "user_revoked"): Promise<{ data: AuthSessionRecord }> {
		return firstValueFrom(
			this._http.post<{ data: AuthSessionRecord }>(
				`${this._baseUrl}/${encodeURIComponent(sessionId)}/revoke`,
				{ reason },
				{ headers: this._headers(token) }
			)
		);
	}

	revokeAllSessions(
		token: string,
		payload: AuthSessionRevokeAllPayload
	): Promise<{ data: { revokedCount: number } }> {
		return firstValueFrom(
			this._http.post<{ data: { revokedCount: number } }>(
				`${this._baseUrl}/revoke-all`,
				payload,
				{ headers: this._headers(token) }
			)
		);
	}
}
