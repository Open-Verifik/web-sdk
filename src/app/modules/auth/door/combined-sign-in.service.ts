import { Injectable } from "@angular/core";
import { Router } from "@angular/router";

import { LoginSettings } from "app/core/models/smart-enroll-project.model";
import { BiometricSecurityService } from "app/core/services/biometric-security.service";
import { PasskeyV3Service } from "app/core/services/passkey-v3.service";
import type { HumanIdLoginPayload } from "../passwordless.service";

type Settings = { loginSettings?: Partial<LoginSettings> } | null | undefined;

/** What the page keeps between the two checks. It lives in memory only, so a closed or reloaded page starts again. */
interface CombinedVisit {
	binding: string;
	identifier?: string;
	/** Given by the server after the first check. It only works for the second one. */
	token?: string;
	projectId: string;
	/** What the person does next. */
	next: "face" | "firstPasskey";
}

export const isCombinedSignIn = (flow: Settings): boolean => flow?.loginSettings?.combinedSignIn === "passkey_and_humanid";

export const allowsFirstPasskey = (flow: Settings): boolean => isCombinedSignIn(flow) && flow?.loginSettings?.combinedSignInFirstPasskey === true;

const toHex = (bytes: Uint8Array): string => Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");

const sha256 = async (text: string): Promise<string> => toHex(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text))));

/**
 * Passkey and live HumanID in one sign-in. The two checks are on two pages, and this carries the sign-in from one
 * to the other. The person starts with the passkey, or with the HumanID when they have no passkey yet.
 */
@Injectable({ providedIn: "root" })
export class CombinedSignInService {
	private _visit: CombinedVisit | null = null;

	constructor(private _device: BiometricSecurityService, private _passkeys: PasskeyV3Service, private _router: Router) {}

	/** Whether this page can go on with the given step, or the sign-in has to start again. */
	isAt(next: CombinedVisit["next"], projectId: string): boolean {
		return this._visit?.projectId === projectId && this._visit.next === next;
	}

	get hasUsedPasskey(): boolean {
		return this._visit?.next === "face" && Boolean(this._visit.token);
	}

	clear(): void {
		this._visit = null;
	}

	/** First check with the passkey. No session yet: the server answers with a token for the face check. */
	async confirmPasskey(projectId: string, projectFlowId: string | undefined, contact: { email?: string; phone?: string } = {}): Promise<void> {
		this.clear();
		this._device.cancelPendingCeremony();

		const { challengeId, options } = (await this._passkeys.getAuthenticationOptions({ projectId, projectFlowId, ...contact })).data;
		const credential = await this._device.startAuthentication(options, false);
		const binding = this._newBinding();
		const { nextStep, token } = (await this._passkeys.verifyAuthentication({ bindingHash: await sha256(binding), challengeId, credential, projectId })).data;

		if (nextStep !== "human_id") throw new Error("sign_in_failed");

		this._visit = { binding, next: "face", projectId, token };
	}

	/** A person with no passkey yet starts with their HumanID. */
	startWithHumanId(projectId: string, identifier?: string): void {
		this._visit = { binding: this._newBinding(), identifier, next: "face", projectId };
	}

	/** What the HumanID request carries besides the face. */
	async faceFields(): Promise<Partial<HumanIdLoginPayload>> {
		if (!this._visit) return {};

		const { binding, identifier, token } = this._visit;

		return token ? { binding, passkeyToken: token } : { bindingHash: await sha256(binding), identifier };
	}

	/** The HumanID was right and the person has no passkey yet: the server waits for a new one. */
	waitForFirstPasskey(token: string): void {
		if (this._visit) this._visit = { ...this._visit, next: "firstPasskey", token };
	}

	/** Saves the first passkey on this device and returns the session. */
	async saveFirstPasskey(): Promise<string> {
		const { binding, token = "" } = this._visit!;
		const { challengeId, options } = (await this._passkeys.getFirstPasskeyOptions({ binding, humanIdToken: token })).data;
		const credential = await this._device.startRegistration(options);
		const session = await this._passkeys.verifyFirstPasskey({ binding, challengeId, credential, humanIdToken: token });

		this.clear();

		return session.data.token;
	}

	/** The address keeps what the app sent, such as its OpenID request. */
	openFacePage(projectId: string): void {
		void this._router.navigate(["/sign-in", projectId, "human-id"], { queryParamsHandling: "preserve" });
	}

	openSignIn(projectId: string): void {
		void this._router.navigate(["/sign-in", projectId], { queryParamsHandling: "preserve" });
	}

	private _newBinding(): string {
		return toHex(crypto.getRandomValues(new Uint8Array(32)));
	}
}
