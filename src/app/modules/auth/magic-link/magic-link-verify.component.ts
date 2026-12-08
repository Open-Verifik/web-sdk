import { CommonModule } from "@angular/common";
import { ChangeDetectorRef, Component, OnInit, ViewEncapsulation } from "@angular/core";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { FuseSplashScreenService } from "@fuse/services/splash-screen";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";

import { AuthService } from "app/core/auth/auth.service";
import { MagicLinkInspectResponse, MagicLinkV3Service, MagicLinkVerifyResponse } from "app/core/services/magic-link-v3.service";
import { MfaAction, MfaV3Service } from "app/core/services/mfa-v3.service";
import { OidcV3Service } from "app/core/services/oidc-v3.service";
import { AuthMfaStepComponent } from "../mfa-step/mfa-step.component";
import { environment } from "environments/environment";

type VerifyState = "loading" | "confirm" | "verifying" | "mfa" | "success" | "error";

@Component({
	selector: "auth-magic-link-verify",
	standalone: true,
	encapsulation: ViewEncapsulation.None,
	templateUrl: "./magic-link-verify.component.html",
	styleUrls: ["./magic-link-verify.component.scss"],
	imports: [CommonModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, RouterLink, TranslocoModule, AuthMfaStepComponent],
})
export class MagicLinkVerifyComponent implements OnInit {
	state: VerifyState = "loading";
	token: string = "";
	projectId: string = "";
	oidcRequestId: string | null = null;
	inspectData: MagicLinkInspectResponse["data"] | null = null;
	verifiedEmail: string = "";
	willRedirect: boolean = true;
	errorKey: string = "login.magic_link_invalid";
	mfaMode: MfaAction = "challenge";
	mfaToken: string = "";
	private _verifiedData: MagicLinkVerifyResponse["data"] | null = null;

	constructor(
		private _route: ActivatedRoute,
		private _router: Router,
		private _magicLinkService: MagicLinkV3Service,
		private _mfaV3Service: MfaV3Service,
		private _oidcV3Service: OidcV3Service,
		private _authService: AuthService,
		private _splashScreenService: FuseSplashScreenService,
		private _translocoService: TranslocoService,
		private _cdr: ChangeDetectorRef
	) {}

	async ngOnInit(): Promise<void> {
		this._splashScreenService.hide();

		const params = this._route.snapshot.queryParamMap;
		this.token = (params.get("token") || "").trim();
		this.projectId = (params.get("project") || "").trim();
		this.oidcRequestId = (params.get("oidc_request") || "").trim() || null;

		if (!this.token) {
			this._setError("magic_link_invalid");
			return;
		}

		try {
			const res = await this._magicLinkService.inspect(this.token);
			this.inspectData = res.data;
			if (!this.projectId && res.data.projectId) {
				this.projectId = res.data.projectId;
			}
			if (!this.oidcRequestId && res.data.oidcRequestId) {
				this.oidcRequestId = res.data.oidcRequestId;
			}

			if (res.data.requiresConfirmation) {
				this.state = "confirm";
				this._cdr.markForCheck();
				return;
			}

			await this.confirmAndSignIn(false);
		} catch (err: any) {
			this._setError(this._extractErrorCode(err));
		}
	}

	async confirmAndSignIn(confirmed = true): Promise<void> {
		if (!this.token || this.state === "verifying") return;
		this.state = "verifying";
		this._cdr.markForCheck();

		try {
			const res = await this._magicLinkService.verify(this.token, confirmed);
			const data = res.data;
			this._verifiedData = data;
			this.verifiedEmail = data.authUser?.email || this.inspectData?.emailMasked || "";

			const claim = this._mfaV3Service.extractMfaClaim(data.token);
			if ((claim.mfaPending && claim.mfaAction) || claim.mfaAction === "optional_enroll") {
				this.mfaToken = data.token;
				this.mfaMode = claim.mfaAction;
				this.state = "mfa";
				this._cdr.markForCheck();
				return;
			}

			await this._finalizeLogin(data.token);
		} catch (err: any) {
			const code = this._extractErrorCode(err);
			if (code === "magic_link_confirmation_required") {
				this.state = "confirm";
				this._cdr.markForCheck();
				return;
			}
			this._setError(code);
		}
	}

	async onMfaCompleted(finalToken: string): Promise<void> {
		try {
			await this._finalizeLogin(finalToken);
		} catch (err: any) {
			this._setError(this._extractErrorCode(err));
		}
	}

	private async _finalizeLogin(finalToken: string): Promise<void> {
		const data = this._verifiedData;
		const finalProjectId = data?.projectId || this.projectId;
		const finalOidcRequestId = data?.oidcRequestId || this.oidcRequestId;

		this.state = "success";
		this._cdr.markForCheck();

		if (finalOidcRequestId) {
			const oidcRes = await this._oidcV3Service.completeAuthorization(finalToken, finalOidcRequestId);
			if (oidcRes?.data?.redirectTo) {
				window.location.href = oidcRes.data.redirectTo;
				return;
			}
			throw new Error("missing_oidc_redirect");
		}

		const isVerifikPlatformProject =
			finalProjectId === environment.verifikProject || finalProjectId === environment.sandboxProject;
		const redirectUrl = (data?.redirectUrl || "").trim();

		if (!isVerifikPlatformProject && !redirectUrl) {
			this.willRedirect = false;
			this._cdr.markForCheck();
			return;
		}

		const minimalFlow = {
			integrations: {
				redirectUrl,
			},
		} as any;

		this._authService.handleRedirect(minimalFlow, finalProjectId, finalToken, "login");
	}

	backToSignIn(): void {
		if (this.projectId) {
			void this._router.navigate(["/sign-in", this.projectId], {
				queryParams: this.oidcRequestId ? { oidc_request: this.oidcRequestId } : undefined,
			});
			return;
		}
		void this._router.navigate(["/"]);
	}

	get buttonColor(): string {
		return this.inspectData?.branding?.buttonColor || "#2563eb";
	}

	get buttonTextColor(): string {
		return this.inspectData?.branding?.buttonTextColor || "#ffffff";
	}

	get backgroundColor(): string {
		return this.inspectData?.branding?.backgroundColor || "#f8fafc";
	}

	get titleColor(): string {
		return this.inspectData?.branding?.titleColor || "#0f172a";
	}

	get textColor(): string {
		return this.inspectData?.branding?.textColor || "#475569";
	}

	private _extractErrorCode(err: any): string {
		const raw = err?.error?.message || err?.error?.code || err?.message || "";
		if (typeof raw === "string") {
			const clean = raw.replace(/^\d{3}:/, "").trim();
			if (clean) return clean;
		}
		return "magic_link_invalid";
	}

	private _setError(code: string): void {
		const loginKey = `login.${code}`;
		this.errorKey = this._translocoService.translate(loginKey) !== loginKey ? loginKey : "login.magic_link_invalid";
		this.state = "error";
		this._cdr.markForCheck();
	}
}
