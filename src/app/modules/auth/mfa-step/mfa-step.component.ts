import { CommonModule } from "@angular/common";
import { ChangeDetectorRef, Component, EventEmitter, Input, OnInit, Output, ViewEncapsulation } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatIconModule } from "@angular/material/icon";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { TranslocoModule, TranslocoService } from "@ngneat/transloco";
import QRCode from "qrcode";

import { MfaAction, MfaV3Service } from "app/core/services/mfa-v3.service";

@Component({
	selector: "auth-mfa-step",
	standalone: true,
	encapsulation: ViewEncapsulation.None,
	templateUrl: "./mfa-step.component.html",
	styleUrls: ["./mfa-step.component.scss"],
	imports: [CommonModule, FormsModule, MatButtonModule, MatIconModule, MatProgressSpinnerModule, TranslocoModule],
})
export class AuthMfaStepComponent implements OnInit {
	@Input({ required: true }) token: string = "";
	@Input({ required: true }) mode: MfaAction = "challenge";
	@Input() buttonColor: string = "#2563eb";
	@Input() buttonTextColor: string = "#ffffff";
	@Input() titleColor: string = "#0f172a";
	@Input() textColor: string = "#64748b";

	/** The page shows one of the sign-in looks (A to F), so this step takes its shapes and colours. */
	@Input() inLook: boolean = false;

	@Output() completed = new EventEmitter<string>();

	loading: boolean = false;
	submitting: boolean = false;
	errorKey: string | null = null;

	// Enroll state
	qrDataUrl: string = "";
	secret: string = "";
	issuer: string = "";
	otpauthUri: string = "";
	secretCopied: boolean = false;

	// Recovery codes shown once after enrollment confirmation
	recoveryCodes: string[] = [];
	upgradedToken: string = "";
	codesCopied: boolean = false;

	// Challenge / Confirm input
	codeInput: string = "";
	useRecoveryCode: boolean = false;
	readonly boxes = [0, 1, 2, 3, 4, 5];

	constructor(
		private _mfaService: MfaV3Service,
		private _transloco: TranslocoService,
		private _cdr: ChangeDetectorRef
	) {}

	async ngOnInit(): Promise<void> {
		if (this.mode === "enroll" || this.mode === "optional_enroll") {
			await this._startEnrollment();
		}
	}

	get isEnrollMode(): boolean {
		return (this.mode === "enroll" || this.mode === "optional_enroll") && this.recoveryCodes.length === 0;
	}

	get isRecoveryDisplayMode(): boolean {
		return this.recoveryCodes.length > 0;
	}

	get isChallengeMode(): boolean {
		return this.mode === "challenge";
	}

	get canSubmitCode(): boolean {
		if (this.submitting || this.loading) return false;
		const clean = this.codeInput.trim();
		if (this.isChallengeMode && this.useRecoveryCode) {
			return clean.replace(/[^A-Za-z0-9]/g, "").length === 8;
		}
		return /^\d{6}$/.test(clean.replace(/[\s-]+/g, ""));
	}

	private async _startEnrollment(): Promise<void> {
		this.loading = true;
		this.errorKey = null;
		this._cdr.markForCheck();

		try {
			const res = await this._mfaService.enrollTotp(this.token);
			this.secret = res.data.secret;
			this.issuer = res.data.issuer;
			this.otpauthUri = res.data.otpauthUri;
			if (typeof (QRCode as any).toDataURL === "function") {
				this.qrDataUrl = await (QRCode as any).toDataURL(res.data.otpauthUri, {
					width: 200,
					margin: 1,
					color: { dark: "#0f172a", light: "#ffffff" },
				});
			} else if (typeof document !== "undefined" && typeof QRCode.toCanvas === "function") {
				const canvas = document.createElement("canvas");
				await QRCode.toCanvas(canvas, res.data.otpauthUri, { width: 200, margin: 1 });
				this.qrDataUrl = canvas.toDataURL("image/png");
			}
		} catch (err: any) {
			this.errorKey = this._resolveErrorKey(err);
		} finally {
			this.loading = false;
			this._cdr.markForCheck();
		}
	}

	async submit(): Promise<void> {
		if (!this.canSubmitCode) return;
		this.submitting = true;
		this.errorKey = null;
		this._cdr.markForCheck();

		try {
			if (this.isEnrollMode) {
				const res = await this._mfaService.confirmTotp(this.token, this.codeInput.trim());
				this.upgradedToken = res.data.token;
				this.recoveryCodes = res.data.recoveryCodes || [];
				this.codeInput = "";
				if (!this.recoveryCodes.length) {
					this.completed.emit(this.upgradedToken);
				}
			} else {
				const res = await this._mfaService.verifyTotp(this.token, this.codeInput.trim());
				this.completed.emit(res.data.token);
			}
		} catch (err: any) {
			this.errorKey = this._resolveErrorKey(err);
		} finally {
			this.submitting = false;
			this._cdr.markForCheck();
		}
	}

	typeCode(field: HTMLInputElement): void {
		this.codeInput = field.value.replace(/\D/g, "").slice(0, 6);
		field.value = this.codeInput;
	}

	toggleRecoveryInput(): void {
		this.useRecoveryCode = !this.useRecoveryCode;
		this.codeInput = "";
		this.errorKey = null;
		this._cdr.markForCheck();
	}

	skipOptionalEnrollment(): void {
		if (this.mode !== "optional_enroll") return;
		this.completed.emit(this.token);
	}

	finishAfterRecoveryCodes(): void {
		this.completed.emit(this.upgradedToken || this.token);
	}

	async copySecret(): Promise<void> {
		if (!this.secret || typeof navigator === "undefined" || !navigator.clipboard) return;
		await navigator.clipboard.writeText(this.secret);
		this.secretCopied = true;
		this._cdr.markForCheck();
		setTimeout(() => {
			this.secretCopied = false;
			this._cdr.markForCheck();
		}, 2000);
	}

	async copyRecoveryCodes(): Promise<void> {
		if (!this.recoveryCodes.length || typeof navigator === "undefined" || !navigator.clipboard) return;
		await navigator.clipboard.writeText(this.recoveryCodes.join("\n"));
		this.codesCopied = true;
		this._cdr.markForCheck();
		setTimeout(() => {
			this.codesCopied = false;
			this._cdr.markForCheck();
		}, 2000);
	}

	downloadRecoveryCodes(): void {
		if (!this.recoveryCodes.length || typeof document === "undefined") return;
		const content = [
			`${this.issuer || "Verifik"} — MFA Recovery Codes`,
			"Each code can only be used once. Store them in a safe place.",
			"",
			...this.recoveryCodes,
			"",
		].join("\n");
		const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
		const url = URL.createObjectURL(blob);
		const a = document.createElement("a");
		a.href = url;
		a.download = "verifik-mfa-recovery-codes.txt";
		a.click();
		URL.revokeObjectURL(url);
	}

	private _resolveErrorKey(err: any): string {
		const raw = err?.error?.message || err?.error?.code || err?.message || "";
		const clean = typeof raw === "string" ? raw.replace(/^\d{3}:/, "").trim() : "";
		if (clean) {
			const candidate = `login.${clean}`;
			if (this._transloco.translate(candidate) !== candidate) {
				return candidate;
			}
		}
		return "login.invalid_totp_code";
	}
}
