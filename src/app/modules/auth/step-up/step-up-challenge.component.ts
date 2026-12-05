import { CommonModule } from "@angular/common";
import { Component, OnInit } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute } from "@angular/router";
import { startAuthentication } from "@simplewebauthn/browser";
import { PasskeyV3Service } from "app/core/services/passkey-v3.service";
import { StepUpInspectResponse, StepUpV3Service } from "app/core/services/step-up-v3.service";

@Component({
	selector: "auth-step-up-challenge",
	standalone: true,
	imports: [CommonModule, FormsModule],
	styles: [":host { display: flex; width: 100%; min-height: 100vh; }"],
	template: `
		<div class="w-full flex-1 min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">
			<div class="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
				<div class="mb-5 text-center">
					<img
						*ngIf="challenge?.branding?.logo"
						[src]="challenge?.branding?.logo"
						alt="Logo"
						class="mx-auto mb-3 h-10 object-contain"
					/>
					<h1 class="text-lg font-semibold text-slate-900">Additional Verification Required</h1>
					<p class="mt-1 text-xs text-slate-500" *ngIf="challenge">
						Confirm <span class="font-mono font-semibold text-slate-700">{{ challenge.actionType }}</span>
						<span *ngIf="challenge.projectName"> for {{ challenge.projectName }}</span>
					</p>
				</div>

				<div *ngIf="loading" class="py-8 text-center text-sm text-slate-500">Loading security challenge...</div>

				<div *ngIf="!loading && errorMessage" class="mb-4 rounded-xl bg-rose-50 px-3 py-2 text-xs text-rose-700">
					{{ errorMessage }}
				</div>

				<div *ngIf="!loading && completedProof" class="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-center">
					<p class="text-sm font-semibold text-emerald-900">Verification Confirmed</p>
					<p class="mt-1 text-xs text-emerald-700">
						Your action is authorized with an AAL2 cryptographic proof. You may return to the application.
					</p>
				</div>

				<div *ngIf="!loading && challenge && !completedProof" class="space-y-4">
					<div
						*ngIf="!canUsePasskey && !canUseTotp"
						class="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800"
					>
						No eligible verification factor is enrolled on your account for this action.
					</div>
					<button
						*ngIf="canUsePasskey"
						type="button"
						[disabled]="submitting"
						(click)="verifyWithPasskey()"
						class="w-full rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-medium text-white hover:bg-slate-800 disabled:opacity-50"
					>
						{{ submitting ? "Verifying..." : "Verify with Passkey" }}
					</button>

					<form *ngIf="canUseTotp" (ngSubmit)="verifyWithTotp()" class="space-y-3">
						<div>
							<label class="block text-xs font-medium text-slate-700 mb-1">
								Authenticator 6-digit code or recovery code
							</label>
							<input
								type="text"
								name="code"
								[(ngModel)]="totpCode"
								autocomplete="one-time-code"
								placeholder="123456"
								class="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-center font-mono text-base tracking-widest focus:border-blue-500 focus:outline-none"
							/>
						</div>
						<button
							type="submit"
							[disabled]="submitting || !totpCode.trim()"
							class="w-full rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
							[style.backgroundColor]="challenge.branding?.buttonColor || '#2563eb'"
							[style.color]="challenge.branding?.buttonTextColor || '#ffffff'"
						>
							{{ submitting ? "Verifying..." : "Confirm Verification" }}
						</button>
					</form>
				</div>
			</div>
		</div>
	`,
})
export class StepUpChallengeComponent implements OnInit {
	challengeId = "";
	sessionToken = "";
	returnUrl = "";
	loading = true;
	submitting = false;
	errorMessage = "";
	totpCode = "";
	completedProof = "";
	challenge: StepUpInspectResponse["data"] | null = null;

	constructor(
		private _route: ActivatedRoute,
		private _stepUpService: StepUpV3Service,
		private _passkeysService: PasskeyV3Service
	) {}

	get canUseTotp(): boolean {
		if (!this.challenge?.allowedMethods?.includes("totp")) return false;
		return this.challenge.availableForUser ? Boolean(this.challenge.availableForUser.totp) : true;
	}

	get canUsePasskey(): boolean {
		if (!this.challenge?.allowedMethods?.includes("passkey")) return false;
		return this.challenge.availableForUser ? Boolean(this.challenge.availableForUser.passkey) : true;
	}

	async ngOnInit(): Promise<void> {
		this.challengeId = this._route.snapshot.paramMap.get("challengeId") || "";
		const query = this._route.snapshot.queryParamMap;
		this.sessionToken = query.get("token") || localStorage.getItem("accessToken") || "";
		if (typeof window !== "undefined" && query.has("token") && window.history?.replaceState) {
			const cleanUrl = new URL(window.location.href);
			cleanUrl.searchParams.delete("token");
			window.history.replaceState({}, document.title, cleanUrl.pathname + cleanUrl.search + cleanUrl.hash);
		}

		if (!this.challengeId) {
			this.errorMessage = "Missing step-up challenge identifier.";
			this.loading = false;
			return;
		}
		if (!this.sessionToken) {
			this.errorMessage = "Sign in to complete this security verification.";
			this.loading = false;
			return;
		}

		try {
			const res = await this._stepUpService.inspectChallenge(this.challengeId, this.sessionToken);
			this.challenge = res.data;
			this.returnUrl = res.data.returnUrl || "";
		} catch (err: any) {
			this.errorMessage = err?.error?.message || "This verification challenge is invalid or expired.";
		} finally {
			this.loading = false;
		}
	}

	async verifyWithTotp(): Promise<void> {
		if (!this.totpCode.trim() || this.submitting) return;
		this.submitting = true;
		this.errorMessage = "";
		try {
			const res = await this._stepUpService.completeWithTotp(
				this.challengeId,
				this.totpCode.trim(),
				this.sessionToken
			);
			this._handleCompleted(res.data.proofToken, res.data.returnUrl);
		} catch (err: any) {
			this.errorMessage = err?.error?.message || "Invalid verification code. Please try again.";
		} finally {
			this.submitting = false;
		}
	}

	async verifyWithPasskey(): Promise<void> {
		if (!this.challenge || this.submitting) return;
		this.submitting = true;
		this.errorMessage = "";
		try {
			const optRes = await this._passkeysService.getAuthenticationOptions({
				projectId: this.challenge.projectId,
				projectFlowId: this.challenge.projectFlowId || undefined,
			});
			const assertion = await startAuthentication({ optionsJSON: optRes.data.options as any });
			const res = await this._stepUpService.completeWithPasskey(
				this.challengeId,
				optRes.data.challengeId,
				assertion,
				this.sessionToken
			);
			this._handleCompleted(res.data.proofToken, res.data.returnUrl);
		} catch (err: any) {
			this.errorMessage = err?.error?.message || err?.message || "Passkey verification failed.";
		} finally {
			this.submitting = false;
		}
	}

	private _handleCompleted(proofToken: string, serverReturnUrl?: string): void {
		this.completedProof = proofToken;
		const redirectTarget = serverReturnUrl || this.returnUrl;
		if (redirectTarget && typeof window !== "undefined") {
			try {
				const target = new URL(redirectTarget);
				if (target.protocol === "https:" || target.hostname === "localhost" || target.hostname === "127.0.0.1") {
					target.searchParams.set("step_up_proof", proofToken);
					target.searchParams.set("challenge_id", this.challengeId);
					window.location.href = target.toString();
				}
			} catch {
				// Ignore invalid returnUrl
			}
		}
	}
}
