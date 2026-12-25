import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { environment } from "environments/environment";
import { firstValueFrom } from "rxjs";

export interface OidcCompleteAuthResponse {
	data: {
		code: string;
		state: string;
		redirectTo: string;
	};
}

@Injectable({
	providedIn: "root",
})
export class OidcV3Service {
	private _baseUrl = `${environment.apiUrl}/v3/oauth2`;

	constructor(private _http: HttpClient) {}

	completeAuthorization(token: string, oidcRequestId: string): Promise<OidcCompleteAuthResponse> {
		const headers = new HttpHeaders({
			Authorization: `Bearer ${token}`,
		});

		return firstValueFrom(
			this._http.post<OidcCompleteAuthResponse>(
				`${this._baseUrl}/authorize/complete`,
				{ oidcRequestId },
				{ headers }
			)
		);
	}
}
