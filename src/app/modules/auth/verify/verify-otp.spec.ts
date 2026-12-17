import { resolveOtpConfirmError, resolveOtpSendError } from "./verify-otp";

describe("verify OTP errors", () => {
	it("maps a wrong code", () => {
		expect(resolveOtpConfirmError({ status: 403, error: { message: "403:otp_does_not_match" } }).messageKey).toBe("verify.otpWrong");
	});

	it("maps an expired phone code to a resend", () => {
		const result = resolveOtpConfirmError({ status: 412, error: { message: "412:phoneValidation_has_expired" } });
		expect(result.messageKey).toBe("verify.otpExpired");
		expect(result.offerResend).toBeTrue();
		expect(result.continueFlow).toBeFalse();
	});

	it("maps too many attempts without treating it as a wrong code", () => {
		const result = resolveOtpConfirmError({ status: 429, error: { message: "429:Too many requests. Try again later." } });
		expect(result.messageKey).toBe("verify.otpLocked");
		expect(result.offerResend).toBeFalse();
	});

	it("continues when the phone is already verified", () => {
		const result = resolveOtpConfirmError({ status: 409, error: { message: "409:phone_validation_already_validated" } });
		expect(result.continueFlow).toBeTrue();
	});

	it("probes email 404 before telling the user there is no code", () => {
		const result = resolveOtpConfirmError({ status: 404, error: { message: "404:email_validation_not_found" } });
		expect(result.messageKey).toBe("verify.otpMissing");
		expect(result.probeValidated).toBeTrue();
		expect(result.offerResend).toBeTrue();
	});

	it("keeps the code when the network or server fails", () => {
		const timeout = resolveOtpConfirmError({ name: "TimeoutError", message: "Timeout has occurred" });
		const server = resolveOtpConfirmError({ status: 500, error: { message: "Internal error" } });
		const offline = resolveOtpConfirmError({ status: 0, message: "Http failure response" });
		expect(timeout.keepCode).toBeTrue();
		expect(server.messageKey).toBe("verify.otpRetry");
		expect(offline.keepCode).toBeTrue();
	});

	it("does not describe a geo refusal as a wrong code", () => {
		const result = resolveOtpConfirmError({ status: 403, error: { message: "403:Forbidden" } });
		expect(result.messageKey).toBe("verify.otpUnavailable");
		expect(result.continueFlow).toBeFalse();
		expect(result.offerResend).toBeFalse();
	});

	it("surfaces a failed first send and allows another request", () => {
		const result = resolveOtpSendError({ status: 500, error: { message: "mail failed" } });
		expect(result.messageKey).toBe("verify.otpSendFailed");
		expect(result.offerResend).toBeTrue();
	});
});
