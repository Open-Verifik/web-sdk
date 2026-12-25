/** Client-side cap for OTP send and confirm. The HTTP wrapper's `timeout` header does not abort the request. */
export const OTP_CLIENT_TIMEOUT_MS = 30_000;

export interface OtpConfirmResolution {
	messageKey: string;
	/** Show the existing resend control immediately. */
	offerResend: boolean;
	/** Leave the typed code in place so the primary button retries the same confirm. */
	keepCode: boolean;
	/** Server says this channel is already verified: continue the current registration. */
	continueFlow: boolean;
	/** 404 can mean "already verified" for email. Check the registration before showing an error. */
	probeValidated: boolean;
}

export interface OtpSendResolution {
	messageKey: string;
	offerResend: boolean;
}

const WRONG: OtpConfirmResolution = {
	messageKey: "verify.otpWrong",
	offerResend: false,
	keepCode: false,
	continueFlow: false,
	probeValidated: false,
};

const EXPIRED: OtpConfirmResolution = {
	messageKey: "verify.otpExpired",
	offerResend: true,
	keepCode: false,
	continueFlow: false,
	probeValidated: false,
};

const MISSING: OtpConfirmResolution = {
	messageKey: "verify.otpMissing",
	offerResend: true,
	keepCode: false,
	continueFlow: false,
	probeValidated: true,
};

const LOCKED: OtpConfirmResolution = {
	messageKey: "verify.otpLocked",
	offerResend: false,
	keepCode: false,
	continueFlow: false,
	probeValidated: false,
};

const ALREADY: OtpConfirmResolution = {
	messageKey: "",
	offerResend: false,
	keepCode: false,
	continueFlow: true,
	probeValidated: false,
};

const RETRY: OtpConfirmResolution = {
	messageKey: "verify.otpRetry",
	offerResend: false,
	keepCode: true,
	continueFlow: false,
	probeValidated: false,
};

const BLOCKED: OtpConfirmResolution = {
	messageKey: "verify.otpUnavailable",
	offerResend: false,
	keepCode: false,
	continueFlow: false,
	probeValidated: false,
};

interface ErrorParts {
	status: number;
	token: string;
}

const errorParts = (error: unknown): ErrorParts => {
	const err = error as {
		name?: string;
		status?: number;
		statusCode?: number;
		message?: string;
		error?: { message?: string; code?: string; status?: number };
	};
	const status = Number(err?.status ?? err?.statusCode ?? err?.error?.status ?? 0) || 0;
	const raw = err?.error?.message ?? err?.message ?? err?.error?.code ?? "";
	const text = String(raw || "");
	const colon = text.match(/^(\d{3}):\s*(.+)$/);
	const token = (colon ? colon[2] : text).trim().toLowerCase();
	const parsedStatus = colon ? Number(colon[1]) : status;

	if (err?.name === "TimeoutError") {
		return { status: 0, token: "timeout" };
	}

	return { status: parsedStatus || status, token };
};

const includesAny = (token: string, parts: string[]): boolean => parts.some((part) => token.includes(part));

/**
 * Map a confirm failure onto the existing OTP banner.
 * Lockout and geo refusals stay refusals: they do not unlock a resend or continue the signup.
 */
export const resolveOtpConfirmError = (error: unknown): OtpConfirmResolution => {
	const { status, token } = errorParts(error);

	if (includesAny(token, ["already_validated", "already validated"])) return ALREADY;

	if (includesAny(token, ["otp_does_not_match", "otp does not match", "invalid_otp", "invalid otp"])) return WRONG;

	if (
		status === 412 ||
		includesAny(token, ["expired", "emailvalidation_has_expired", "phonevalidation_has_expired"])
	) {
		return EXPIRED;
	}

	if (includesAny(token, ["otp_max_attempts", "too many requests", "rate_limit_exceeded", "too many incorrect"])) {
		return LOCKED;
	}

	if (status === 429) return LOCKED;

	if (token === "forbidden" || token === "access forbidden") return BLOCKED;

	if (includesAny(token, ["not_found", "validation_not_found"]) || status === 404) return MISSING;

	if (includesAny(token, ["otp_send_failed", "send_failed"])) return { ...MISSING, probeValidated: false };

	if (status === 403) return WRONG;

	if (status >= 500 || status === 0 || token === "timeout" || token.includes("network") || token.includes("http failure")) {
		return RETRY;
	}

	return RETRY;
};

const SEND_FAILURE_KEYS: Record<string, string> = {
	invalid_phone: "verify.otpSendInvalidPhone",
	sms_not_available: "verify.otpSendSmsUnavailable",
	recipient_opted_out: "verify.otpSendOptedOut",
};

/** The API answers 200 with status "failed" when the provider refused the message. Returns null when the code went out. */
export const resolveOtpSendResult = (response: unknown): OtpSendResolution | null => {
	const data = (response as { data?: { status?: string; failureReason?: string } } | null)?.data;

	if (data?.status !== "failed") return null;

	return { messageKey: SEND_FAILURE_KEYS[data.failureReason || ""] || "verify.otpSendFailed", offerResend: true };
};

/** First send and resend failures. The resend control is enabled so the user is not stuck on a countdown. */
export const resolveOtpSendError = (error: unknown): OtpSendResolution => {
	const { status, token } = errorParts(error);

	if (includesAny(token, ["otp_max_attempts", "too many requests", "rate_limit_exceeded"]) || (status === 429 && !token.includes("cooldown") && !token.includes("recently"))) {
		return { messageKey: "verify.otpLocked", offerResend: true };
	}

	if (includesAny(token, ["invalid_phone_length", "not_a_valid_phone"])) {
		return { messageKey: "verify.otpSendInvalidPhone", offerResend: true };
	}

	if (token.includes("error_sending_whatsapp_message")) {
		return { messageKey: "verify.otpSendWhatsappFailed", offerResend: true };
	}

	if (token.includes("cooldown") || token.includes("recently_sent") || token.includes("otp_resend_cooldown")) {
		return { messageKey: "verify.otpSendFailed", offerResend: true };
	}

	return { messageKey: "verify.otpSendFailed", offerResend: true };
};
