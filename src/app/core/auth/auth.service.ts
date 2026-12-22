import { HttpClient } from "@angular/common/http";
import { Injectable, Optional } from "@angular/core";
import { AuthUtils } from "app/core/auth/auth.utils";
import { UserService } from "app/core/user/user.service";
import { environment } from "environments/environment";
import { catchError, Observable, of, switchMap, throwError } from "rxjs";
import { ProjectFlow } from "../classes/project-flow.class";
import { redirectForCurrentHost } from "./panel-url";
import { VerifikEmbedBridgeService } from "app/core/embed/verifik-embed-bridge.service";
import { SmartLinkRuntimeService } from "app/modules/auth/smart-link/smart-link-runtime.service";
import { clearAllSignUpAppRegistrationTokens, clearSignUpFlowPersistedSession } from "app/core/services/app-registration-session.storage";

@Injectable({ providedIn: "root" })
export class AuthService {
	private _authenticated: boolean = false;

	constructor(
		private _httpClient: HttpClient,
		private _userService: UserService,
		@Optional() private _smartLinkRuntime?: SmartLinkRuntimeService,
		@Optional() private _embedBridge?: VerifikEmbedBridgeService
	) {}

	set accessToken(token: string) {
		localStorage.setItem("accessToken", token);
	}

	get accessToken(): string {
		return localStorage.getItem("accessToken") ?? "";
	}

	get baseAppUrl(): string {
		const origin = window.location.origin;

		if (origin.includes("staging-access.verifik.co")) {
			return `${environment.stagingUrl}`;
		} else if (origin.includes("sandbox-auth.verifik.co") || origin.includes("sandbox-access.verifik.co")) {
			return `${environment.sandboxUrl}`;
		} else {
			return `${environment.appUrl}`;
		}
	}

	handleRedirect(
		projectFlow: ProjectFlow,
		projectId: string,
		token: string,
		type: "login" | "onboarding" = "login",
		demoMode: boolean = false,
		options?: { clearPersistedSession?: boolean }
	): void {
		const shouldClear = type === "onboarding" && Boolean(options?.clearPersistedSession);

		if (!demoMode && this._smartLinkRuntime?.hasActiveSession()) {
			const isHumanAuthn = (projectFlow as any)?.type === "humanAuthn" || (projectFlow as any)?.type === "humanId";
			const outcomeType = type === "login" ? "access" : isHumanAuthn ? "human_id" : "kyc";
			void this._smartLinkRuntime.finalizeAndHandoff({ outcomeType, token }).then((ok) => {
				if (ok && shouldClear) {
					clearSignUpFlowPersistedSession(projectId);
				}
			});
			return;
		}

		if (this._embedBridge?.isEmbedded) {
			this._embedBridge.emit("verifik:completed", {
				projectId,
				projectFlowId: (projectFlow as any)?._id || null,
				flowType: type,
				status: "Approved",
				token,
				demoMode,
			});
			if (shouldClear) {
				clearSignUpFlowPersistedSession(projectId);
			}
			return;
		}

		const verifikProject =
			window.location.hostname.includes("localhost") ||
			window.location.hostname.includes("access.app") ||
			window.location.hostname.includes("staging-access.verifik.co") ||
			window.location.hostname.includes("sandbox-auth.verifik.co") ||
			window.location.hostname.includes("sandbox-access.verifik.co")
				? environment.sandboxProject
				: environment.verifikProject;

		// Only redirect to smart-enroll-preview if demoMode is true AND it's not a main project
		const isMainProject = projectId === verifikProject || projectId === environment.verifikProject || projectId === environment.sandboxProject;

		const buildBridgeHref = (targetBridgeUrl: string): string => {
			const base = `${targetBridgeUrl}?type=${type}&token=${token}`;
			if (!shouldClear || !projectId) return base;
			return `${base}&projectId=${encodeURIComponent(projectId)}&accessOrigin=${encodeURIComponent(window.location.origin)}`;
		};

		const redirectExternal = (targetUrl: string): boolean => {
			try {
				const parsed = new URL(targetUrl);
				if (parsed.protocol !== "https:" && parsed.protocol !== "http:") return false;
			} catch {
				return false;
			}
			if (shouldClear) {
				clearSignUpFlowPersistedSession(projectId);
			}
			window.location.href = `${targetUrl}?type=${type}&token=${token}`;
			return true;
		};

		if (demoMode && !isMainProject) {
			const redirectUrl = `${this.baseAppUrl}/smart-enroll-preview`;
			redirectExternal(redirectUrl);
			return;
		}

		const integrationsRedirect = redirectForCurrentHost((projectFlow.integrations?.redirectUrl ?? "").trim());
		const smartAgentBridge = this._resolveSmartAgentBridgeUrl();

		if (projectId !== verifikProject) {
			if (smartAgentBridge && this._shouldUseSmartAgentBridge(integrationsRedirect)) {
				// Keep token until /bridge confirms project-login + session succeeded.
				window.location.href = buildBridgeHref(smartAgentBridge);
				return;
			}

			if (integrationsRedirect) {
				redirectExternal(integrationsRedirect);
				return;
			}
		}

		const bridgeUrl = smartAgentBridge || environment.smartAgentBridgeUrl || `${this.baseAppUrl}/bridge`;

		if (bridgeUrl) {
			// Keep token until /bridge confirms project-login + session succeeded.
			window.location.href = buildBridgeHref(bridgeUrl);
			return;
		}

		if (integrationsRedirect) {
			redirectExternal(integrationsRedirect);
		}
	}

	forgotPassword(email: string): Observable<any> {
		return this._httpClient.post("api/auth/forgot-password", email);
	}

	resetPassword(password: string): Observable<any> {
		return this._httpClient.post("api/auth/reset-password", password);
	}

	signIn(credentials: { email: string; password: string }): Observable<any> {
		if (this._authenticated) return throwError("User is already logged in.");

		return this._httpClient.post("api/auth/sign-in", credentials).pipe(
			switchMap((response: any) => {
				this.accessToken = response.accessToken;

				this._authenticated = true;
				this._userService.user = response.user;

				return of(response);
			})
		);
	}

	signInUsingToken(): Observable<any> {
		return this._httpClient
			.post("api/auth/sign-in-with-token", {
				accessToken: this.accessToken,
			})
			.pipe(
				catchError(() => of(false)),
				switchMap((response: any) => {
					const nextToken = typeof response?.accessToken === "string" ? response.accessToken.trim() : "";

					if (!response || !this._isJwtShape(nextToken)) {
						return of(false);
					}

					this.accessToken = nextToken;
					this._authenticated = true;
					this._userService.user = response.user;

					return of(true);
				})
			);
	}

	signOut(): Observable<any> {
		localStorage.removeItem("accessToken");
		clearAllSignUpAppRegistrationTokens();

		this._authenticated = false;

		return of(true);
	}

	signUp(user: { name: string; email: string; password: string; company: string }): Observable<any> {
		return this._httpClient.post("api/auth/sign-up", user);
	}

	unlockSession(credentials: { email: string; password: string }): Observable<any> {
		return this._httpClient.post("api/auth/unlock-session", credentials);
	}

	/**
	 * Check the authentication status
	 */
	check(): Observable<boolean> {
		const token = (this.accessToken ?? "").trim();

		if (this._isDiscardedAccessToken(token) || (token && !this._isJwtShape(token))) {
			this._clearAccessToken();
			return of(false);
		}

		if (this._authenticated) return of(true);

		if (!token || AuthUtils.isJwtExpired(token)) return of(false);

		return of(false);
	}

	projectLogin(expiresIn: number, jwt: string): Observable<any> {
		return this._httpClient.post(
			`${environment.apiUrl}/v2/auth/project-login`,
			{
				expiresIn,
			},
			{
				headers: {
					Authorization: `Bearer ${jwt}`,
				},
			}
		);
	}

	registerAppPasskey(password: string, jwt: string): Observable<any> {
		return this._httpClient.post(
			`${environment.apiUrl}/v2/app-registrations/register-passkey`,
			{
				password,
			},
			{
				headers: {
					Authorization: `Bearer ${jwt}`,
				},
			}
		);
	}

	loginAppPasskey(projectId: string, identifier: string, password: string): Observable<any> {
		const isEmail = identifier.includes("@");

		return this._httpClient.post(`${environment.apiUrl}/v2/app-registrations/login-passkey`, {
			password,
			email: isEmail ? identifier : undefined,
			phone: !isEmail ? identifier : undefined,
			projectId: projectId, // Backend might expect this in body if not in token?
		});
	}

	private _clearAccessToken(): void {
		localStorage.removeItem("accessToken");
		this._authenticated = false;
	}

	private _isDiscardedAccessToken(token: string): boolean {
		if (!token) return true;

		const normalized = token.trim().toLowerCase();

		return normalized === "null" || normalized === "undefined" || normalized === "token_here";
	}

	private _isJwtShape(token: string): boolean {
		const parts = token.split(".");

		return parts.length === 3 && parts.every((part) => part.length > 0);
	}

	private _resolveSmartAgentBridgeUrl(): string {
		const hostname = window.location.hostname;

		if (hostname.includes("sandbox-auth.verifik.co") || hostname.includes("sandbox-access.verifik.co")) {
			return "https://sandbox.verifik.co/bridge";
		}

		if (hostname.includes("staging-access.verifik.co")) {
			return "https://staging.verifik.co/bridge";
		}

		const fromEnv =
			typeof environment.smartAgentBridgeUrl === "string" ? environment.smartAgentBridgeUrl.trim() : "";

		if (fromEnv) return fromEnv;

		if (hostname.includes("access.verifik.co") || hostname.includes("access.app")) {
			return "https://verifik.app/bridge";
		}

		if (hostname === "localhost" || hostname === "127.0.0.1") {
			return "https://verifik.app/bridge";
		}

		return "";
	}

	/** Legacy Smart Access handoff pointed at client-panel /sign-in; use Smart-Agent /bridge instead. */
	private _shouldUseSmartAgentBridge(integrationsRedirect: string): boolean {
		if (!integrationsRedirect) return false;

		try {
			const url = new URL(integrationsRedirect);
			const path = url.pathname.replace(/\/+$/, "") || "/";
			const isVerifikPanelHost = /^(staging\.verifik\.co|testing\.verifik\.co|app\.verifik\.co|sandbox\.verifik\.co)$/i.test(url.hostname);

			return isVerifikPanelHost && path === "/sign-in";
		} catch {
			return /\/sign-in\/?(\?.*)?$/i.test(integrationsRedirect);
		}
	}
}
