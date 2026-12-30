import { Injectable } from "@angular/core";

import { LoginSettings } from "app/core/models/smart-enroll-project.model";
import { BiometricSecurityService } from "app/core/services/biometric-security.service";
import { PasskeyV3Service } from "app/core/services/passkey-v3.service";

type Settings = { loginSettings?: Partial<LoginSettings> } | null | undefined;

/** `save`: a passkey can be saved now. `face`: the person looks at the camera first. */
export type PasskeyOffer = "face" | "save" | null;

/** Once a person got in another way, offers to save a passkey for the next time. */
@Injectable({ providedIn: "root" })
export class PasskeyOfferService {
	/** A sign-in that already ended well, kept in memory while the person goes to the face page. */
	private _signedIn: { projectId: string; token: string } | null = null;

	constructor(private _device: BiometricSecurityService, private _passkeys: PasskeyV3Service) {}

	/** Nothing is offered to a person who already has a passkey, or when we can't tell. */
	async find(flow: Settings, token: string): Promise<PasskeyOffer> {
		if (!flow?.loginSettings?.allowPasskeys || !token || !(await this._device.isPasskeySupported())) return null;

		try {
			const { data, registration } = await this._passkeys.listMyPasskeys(token);

			if (data?.length) return null;
			if (registration === "open") return "save";

			return registration === "face" ? "face" : null;
		} catch {
			return null;
		}
	}

	async save(token: string): Promise<void> {
		this._device.cancelPendingCeremony();

		const { challengeId, options } = (await this._passkeys.getRegistrationOptions(token)).data;
		const credential = await this._device.startRegistration(options);

		await this._passkeys.verifyRegistration(token, { challengeId, credential });
	}

	/** The person can still say "not now" on the face page and get in with what they already did. */
	keepSignedIn(projectId: string, token: string): void {
		this._signedIn = { projectId, token };
	}

	isKept(projectId: string): boolean {
		return this._signedIn?.projectId === projectId;
	}

	takeSignedIn(projectId: string): string | null {
		const token = this.isKept(projectId) ? this._signedIn!.token : null;

		this.forgetSignedIn();

		return token;
	}

	forgetSignedIn(): void {
		this._signedIn = null;
	}
}
