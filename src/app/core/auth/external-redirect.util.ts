/** Schemes that run code or read local data in the Access origin instead of leaving it. */
const BLOCKED_REDIRECT_PROTOCOLS = new Set([
	"javascript:",
	"data:",
	"vbscript:",
	"blob:",
	"file:",
	"filesystem:",
	"view-source:",
	"about:",
]);

/**
 * A project's redirect URL may be a web address or an app link (`myapp://done`).
 * It must be absolute, and it must not use a scheme that would execute in this page.
 */
export function isAllowedExternalRedirectUrl(targetUrl: string | null | undefined): boolean {
	const trimmed = typeof targetUrl === "string" ? targetUrl.trim() : "";
	if (!trimmed) return false;

	try {
		return !BLOCKED_REDIRECT_PROTOCOLS.has(new URL(trimmed).protocol.toLowerCase());
	} catch {
		return false;
	}
}
