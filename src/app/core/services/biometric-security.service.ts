import { Injectable } from "@angular/core";
import {
	WebAuthnAbortService,
	browserSupportsWebAuthn,
	browserSupportsWebAuthnAutofill,
	startAuthentication,
	startRegistration,
	type AuthenticationResponseJSON,
	type PublicKeyCredentialCreationOptionsJSON,
	type PublicKeyCredentialRequestOptionsJSON,
	type RegistrationResponseJSON,
} from "@simplewebauthn/browser";

@Injectable({
	providedIn: "root",
})
export class BiometricSecurityService {
	/**
	 * Checks whether the current browser supports WebAuthn / FIDO2 passkeys.
	 */
	async isPasskeySupported(): Promise<boolean> {
		return browserSupportsWebAuthn();
	}

	/**
	 * Checks whether browser Conditional UI (passkey autofill) is supported.
	 */
	async isConditionalUiSupported(): Promise<boolean> {
		if (!browserSupportsWebAuthn()) return false;
		try {
			return await browserSupportsWebAuthnAutofill();
		} catch {
			return false;
		}
	}

	/**
	 * Creates a new FIDO2 credential using server-issued registration options.
	 */
	async startRegistration(
		optionsJSON: PublicKeyCredentialCreationOptionsJSON
	): Promise<RegistrationResponseJSON> {
		return startRegistration({ optionsJSON });
	}

	/**
	 * Authenticates with a FIDO2 credential using server-issued authentication options.
	 */
	async startAuthentication(
		optionsJSON: PublicKeyCredentialRequestOptionsJSON,
		useBrowserAutofill = false
	): Promise<AuthenticationResponseJSON> {
		return startAuthentication({ optionsJSON, useBrowserAutofill });
	}

	/**
	 * Cancels any pending background Conditional UI or WebAuthn ceremony.
	 */
	cancelPendingCeremony(): void {
		WebAuthnAbortService.cancelCeremony();
	}
}
