export type DoorProblem = "break" | "closed" | "down" | "failed";

const TOO_MANY = new Set([
	"RATE_LIMIT_EXCEEDED",
	"magic_link_cooldown",
	"mfa_locked_out",
	"otp_max_attempts_exceeded",
	"otp_resend_cooldown",
]);

const OURS = new Set(["insufficient_credits", "projectFlow_not_found", "project_not_found"]);

/** Four outcomes are enough to help the person. Everything else reads the same. */
export const doorProblem = (error: unknown): DoorProblem => {
	const code = (typeof error === "string" ? error : "").replace(/^\d{3}:/, "").replace(/^login\./, "").trim();

	if (TOO_MANY.has(code)) return "break";
	if (code === "sign_in_not_available") return "closed";
	if (OURS.has(code) || code.startsWith("Http failure")) return "down";

	return "failed";
};
