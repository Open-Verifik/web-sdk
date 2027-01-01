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
import { isAllowedExternalRedirectUrl } from "./external-redirect.util";

export { isAllowedExternalRedirectUrl };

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

	/**
	 * Hands the finished session over: to the embedding page, the smart link, the project's own address
	 * or Verifik's dashboard. Returns false when there is nowhere to send the person, so the caller keeps them here.
	 */
	handleRedirect(
		projectFlow: ProjectFlow,
		projectId: string,
		token: string,
		type: "login" | "onboarding" = "login",
		demoMode: boolean = false,
		options?: { clearPersistedSession?: boolean; opensVerifik?: boolean }
	): boolean {
		const shouldClear = type === "onboarding" && Boolean(options?.clearPersistedSession);

		if (!demoMode && this._smartLinkRuntime?.hasActiveSession()) {
			const isHumanAuthn =
				(projectFlow as any)?.type === "humanAuthn" ||
				(projectFlow as any)?.type === "humanId" ||
				((projectFlow as any)?.type === "onboarding" && Boolean((projectFlow as any)?.humanAuthn?.enabled));
			const outcomeType = type === "login" ? "access" : isHumanAuthn ? "human_id" : "kyc";
			void this._smartLinkRuntime.finalizeAndHandoff({ outcomeType, token }).then((ok) => {
				if (ok && shouldClear) {
					clearSignUpFlowPersistedSession(projectId);
				}
			});
			return true;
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
			return true;
		}

		const hostname = window.location.hostname.toLowerCase();
		// access.app is an exact local-dev host only. Substring matches such as
		// access.app.evil.com must not select the sandbox project in any build.
		const verifikProject =
			selectsLocalDevSandboxProject(hostname, environment.production) ||
			hostname.includes("staging-access.verifik.co") ||
			hostname.includes("sandbox-auth.verifik.co") ||
			hostname.includes("sandbox-access.verifik.co")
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
			if (!isAllowedExternalRedirectUrl(targetUrl)) return false;
			if (shouldClear) {
				clearSignUpFlowPersistedSession(projectId);
			}
			window.location.href = `${targetUrl}?type=${type}&token=${token}`;
			return true;
		};

		if (demoMode && !isMainProject) {
			const redirectUrl = `${this.baseAppUrl}/smart-enroll-preview`;
			redirectExternal(redirectUrl);
			return true;
		}

		const integrationsRedirect = redirectForCurrentHost((projectFlow.integrations?.redirectUrl ?? "").trim());
		const smartAgentBridge = this._resolveSmartAgentBridgeUrl();

		// The dashboard only takes sign-ins of Verifik's own projects. Without the flag (older API) nothing changes.
		if (type === "login" && options?.opensVerifik === false && !isMainProject && !integrationsRedirect) return false;

		if (projectId !== verifikProject) {
			if (smartAgentBridge && this._shouldUseSmartAgentBridge(integrationsRedirect)) {
				// Keep token until /bridge confirms project-login + session succeeded.
				window.location.href = buildBridgeHref(smartAgentBridge);
				return true;
			}

			if (integrationsRedirect) {
				redirectExternal(integrationsRedirect);
				return true;
			}
		}

		const bridgeUrl =
			smartAgentBridge ||
			allowBridgeUrl(environment.smartAgentBridgeUrl, environment.production) ||
			allowBridgeUrl(`${this.baseAppUrl}/bridge`, environment.production);

		if (bridgeUrl) {
			// Keep token until /bridge confirms project-login + session succeeded.
			window.location.href = buildBridgeHref(bridgeUrl);
			return true;
		}

		if (integrationsRedirect) {
			redirectExternal(integrationsRedirect);
		}

		return true;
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
		const hostname = window.location.hostname.toLowerCase();

		if (hostname.includes("sandbox-auth.verifik.co") || hostname.includes("sandbox-access.verifik.co")) {
			return "https://sandbox.verifik.co/bridge";
		}

		if (hostname.includes("staging-access.verifik.co")) {
			return "https://staging.verifik.co/bridge";
		}

		const cameFrom = bridgeOfDashboardTheyLeft(hostname, document.referrer);

		if (cameFrom) return cameFrom;

		const fromEnv = allowBridgeUrl(environment.smartAgentBridgeUrl, environment.production);

		if (fromEnv) return fromEnv;

		return resolveEmptySmartAgentBridge(hostname, environment.production);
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

const PROD_SMART_AGENT_BRIDGE = "https://ai.verifik.co/bridge";
const LOCAL_DEV_SMART_AGENT_BRIDGE = "https://verifik.app/bridge";

function normalizeHostname(hostname: string): string {
	return hostname.trim().toLowerCase().replace(/\.$/, "");
}

/** verifik.app / access.app and their subdomains. Unregistered local Docker hosts. */
export function isLocalDevAppHostname(hostname: string): boolean {
	const host = normalizeHostname(hostname);

	return host === "verifik.app" || host.endsWith(".verifik.app") || host === "access.app" || host.endsWith(".access.app");
}

export function isExactAccessAppHost(hostname: string): boolean {
	return normalizeHostname(hostname) === "access.app";
}

export function isLocalhostHost(hostname: string): boolean {
	const host = normalizeHostname(hostname);

	return host === "localhost" || host.endsWith(".localhost");
}

export function bridgeUrlUsesLocalDevAppHost(bridgeUrl: string): boolean {
	try {
		return isLocalDevAppHostname(new URL(bridgeUrl, "https://invalid.local").hostname);
	} catch {
		return false;
	}
}

/**
 * Production and staging builds set environment.production. Those builds must not
 * navigate to verifik.app or access.app, even if an env value still names them.
 */
export function allowBridgeUrl(bridgeUrl: string | undefined, production: boolean): string {
	const trimmed = typeof bridgeUrl === "string" ? bridgeUrl.trim() : "";

	if (!trimmed) return "";
	if (production === true && bridgeUrlUsesLocalDevAppHost(trimmed)) return "";

	return trimmed;
}

/** Sandbox project for localhost and, in the dev build only, the exact host access.app. */
export function selectsLocalDevSandboxProject(hostname: string, production: boolean): boolean {
	return isLocalhostHost(hostname) || (production !== true && isExactAccessAppHost(hostname));
}

/**
 * The dashboard answers on app.verifik.co and ai.verifik.co, and a session belongs to one address.
 * Someone who pressed Log in on app.verifik.co goes back there. Everyone else gets the default.
 */
export function bridgeOfDashboardTheyLeft(hostname: string, referrer: string): string {
	if (normalizeHostname(hostname) !== "access.verifik.co") return "";

	try {
		return new URL(referrer).origin === "https://app.verifik.co" ? "https://app.verifik.co/bridge" : "";
	} catch {
		return "";
	}
}

/** Fallback used only when smartAgentBridgeUrl is empty. */
export function resolveEmptySmartAgentBridge(hostname: string, production: boolean): string {
	const host = normalizeHostname(hostname);

	if (host === "access.verifik.co") return PROD_SMART_AGENT_BRIDGE;

	if (production !== true && (host === "access.app" || host === "localhost" || host === "127.0.0.1")) {
		return LOCAL_DEV_SMART_AGENT_BRIDGE;
	}

	return "";
}
