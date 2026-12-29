import { CommonModule } from "@angular/common";
import { Component, Input } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { TranslocoModule } from "@ngneat/transloco";

import { AuthMfaStepComponent } from "../mfa-step/mfa-step.component";
import { DoorCodeComponent } from "./door-code.component";
import { doorProblem } from "./door-error";
import { DoorPageComponent } from "./door-page.component";
import { DoorBrand, doorBrand } from "./door-palette";

type MfaScreen = "break" | "code" | "confirm" | "failed" | "loading" | "recovery" | "save" | "setup";

const COMPUTER = "(min-width: 900px)";

/** The second lock: same requests as the regular step, one question per screen. */
@Component({
	selector: "door-mfa",
	standalone: true,
	imports: [CommonModule, DoorCodeComponent, DoorPageComponent, FormsModule, TranslocoModule],
	templateUrl: "./door-mfa.component.html",
})
export class DoorMfaComponent extends AuthMfaStepComponent {
	@Input() brand: DoorBrand = doorBrand();

	readonly isComputer = window.matchMedia(COMPUTER).matches;

	isConfirming = false;
	isKeyShown = false;

	get screen(): MfaScreen {
		if (this.loading) return "loading";
		if (this.errorKey && doorProblem(this.errorKey) === "break") return "break";
		if (this.isRecoveryDisplayMode) return "save";
		if (this.isEnrollMode) {
			if (!this.secret) return "failed";

			return this.isConfirming ? "confirm" : "setup";
		}

		return this.useRecoveryCode ? "recovery" : "code";
	}

	get isTyping(): boolean {
		return ["code", "confirm", "recovery"].includes(this.screen);
	}

	/** Six digits are a full answer, so nobody has to press a button too. */
	async onCode(code: string): Promise<void> {
		this.codeInput = code;

		if (code.length === 6) await this.send();
	}

	async send(): Promise<void> {
		await this.submit();

		if (this.errorKey) this.codeInput = "";
	}

	showKey(): void {
		this.isKeyShown = true;
		void this.copySecret();
	}

	confirm(isConfirming: boolean): void {
		this.isConfirming = isConfirming;
		this.codeInput = "";
		this.errorKey = null;
	}

	startAgain(): void {
		window.location.reload();
	}
}
