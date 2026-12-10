import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { firstValueFrom } from "rxjs";

export type MfaAction = "challenge" | "enroll" | "optional_enroll";

export interface MfaJwtClaim {
	mfaPending: boolean;
	mfaAction: MfaAction | null;
	mfaPolicy: "off" | "optional" | "required";
}

export interface MfaEnrollResponse {
	data: {
		factorId: string;
		secret: string;
		otpauthUri: string;
		issuer: string;
		accountName: string;
	};
}

export interface MfaConfirmResponse {
	data: {
		enrolled: boolean;
		mfaVerified: boolean;
		token: string;
		amr: string[];
		acr: string;
		recoveryCodes: string[];
		recoveryCodesRemaining: number;
	};
}

export interface MfaVerifyResponse {
	data: {
		verified: boolean;
		usedRecoveryCode: boolean;
		recoveryCodesRemaining: number;
		token: string;
		amr: string[];
		acr: string;
	};
}

export interface MfaStatusResponse {
	data: {
		mfaPolicy: "off" | "optional" | "required";
		mfaEnabled: boolean;
		mfaVerifiedInSession: boolean;
		requiresEnrollment: boolean;
		requiresChallenge: boolean;
		canOptionalEnroll: boolean;
		recoveryCodesRemaining: number;
		enrolledAt: string | null;
		lastUsedAt: string | null;
	};
}

export interface MfaRegenerateRecoveryCodesResponse {
	data: {
		recoveryCodes: string[];
		recoveryCodesRemaining: number;
	};
}

export interface MfaDisableResponse {
	data: {
		disabled: boolean;
	};
}

@Injectable({
	providedIn: "root",
})
export class MfaV3Service {
	private _baseUrl = `${environment.apiUrl}/v3/auth/mfa`;

	constructor(private _http: HttpClient) {}

	extractMfaClaim(token: string): MfaJwtClaim {
		const fallback: MfaJwtClaim = { mfaPending: false, mfaAction: null, mfaPolicy: "off" };
		if (!token || typeof token !== "string") return fallback;
		try {
			const parts = token.split(".");
			if (parts.length !== 3) return fallback;
			const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
			const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
			const payload = JSON.parse(atob(padded));
			const action = payload?.mfaAction;
			return {
				mfaPending: Boolean(payload?.mfaPending),
				mfaAction:
					action === "challenge" || action === "enroll" || action === "optional_enroll"
						? action
						: null,
				mfaPolicy:
					payload?.mfaPolicy === "required" || payload?.mfaPolicy === "optional"
						? payload.mfaPolicy
						: "off",
			};
		} catch {
			return fallback;
		}
	}

	private _headers(token: string): HttpHeaders {
		return new HttpHeaders({
			Authorization: `Bearer ${token}`,
		});
	}

	enrollTotp(token: string): Promise<MfaEnrollResponse> {
		return firstValueFrom(
			this._http.post<MfaEnrollResponse>(`${this._baseUrl}/totp/enroll`, {}, { headers: this._headers(token) })
		);
	}

	confirmTotp(token: string, code: string): Promise<MfaConfirmResponse> {
		return firstValueFrom(
			this._http.post<MfaConfirmResponse>(
				`${this._baseUrl}/totp/confirm`,
				{ code },
				{ headers: this._headers(token) }
			)
		);
	}

	verifyTotp(token: string, code: string): Promise<MfaVerifyResponse> {
		return firstValueFrom(
			this._http.post<MfaVerifyResponse>(
				`${this._baseUrl}/totp/verify`,
				{ code },
				{ headers: this._headers(token) }
			)
		);
	}

	getStatus(token: string): Promise<MfaStatusResponse> {
		return firstValueFrom(
			this._http.get<MfaStatusResponse>(`${this._baseUrl}/status`, {
				headers: this._headers(token),
			})
		);
	}

	regenerateRecoveryCodes(token: string, code: string): Promise<MfaRegenerateRecoveryCodesResponse> {
		return firstValueFrom(
			this._http.post<MfaRegenerateRecoveryCodesResponse>(
				`${this._baseUrl}/recovery-codes/regenerate`,
				{ code },
				{ headers: this._headers(token) }
			)
		);
	}

	disableTotp(token: string, code: string): Promise<MfaDisableResponse> {
		return firstValueFrom(
			this._http.post<MfaDisableResponse>(
				`${this._baseUrl}/totp/disable`,
				{ code },
				{ headers: this._headers(token) }
			)
		);
	}
}
