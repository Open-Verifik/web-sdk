/**
 * Pure validation & extraction helpers for HumanID / ZelfProof payloads,
 * matching biometrics-javascript-sdk HumanIdLoginComponent conventions.
 */
export function validateHumanIdFormat(raw: string): boolean {
	const trimmed = (raw || "").trim();
	if (!trimmed) return false;

	if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
		try {
			const parsed = JSON.parse(trimmed);
			const hasData =
				parsed.data &&
				(typeof parsed.data === "string"
					? parsed.data.trim().length > 0
					: typeof parsed.data === "object"
					? Object.keys(parsed.data).length > 0
					: false);
			return Boolean(parsed.humanId || parsed.zelfProof || parsed.proof || hasData);
		} catch {
			return false;
		}
	}

	if (/^[A-Za-z0-9+/=_-]+$/.test(trimmed) && trimmed.length >= 32) {
		return true;
	}

	if (trimmed.startsWith("data:image/")) {
		return true;
	}

	return false;
}

export function extractHumanIdToken(raw: string): string {
	const trimmed = (raw || "").trim();
	if (trimmed.startsWith("{") && trimmed.endsWith("}")) {
		try {
			const parsed = JSON.parse(trimmed);
			if (parsed.data !== undefined && parsed.data !== null) {
				if (typeof parsed.data === "string") {
					const innerTrimmed = parsed.data.trim();
					if (innerTrimmed.startsWith("{") && innerTrimmed.endsWith("}")) {
						try {
							const innerParsed = JSON.parse(innerTrimmed);
							const inner =
								innerParsed.zelfProof ||
								innerParsed.proof ||
								innerParsed.humanId ||
								innerParsed.data;
							if (inner && typeof inner === "string") {
								return inner.trim();
							}
						} catch {
							// Fall through to raw innerTrimmed
						}
					}
					return innerTrimmed;
				}
				if (typeof parsed.data === "object") {
					const inner = parsed.data.zelfProof || parsed.data.proof || parsed.data.humanId;
					if (inner && typeof inner === "string") {
						return inner.trim();
					}
					return JSON.stringify(parsed.data);
				}
			}
			if (parsed.zelfProof && typeof parsed.zelfProof === "string") {
				return parsed.zelfProof.trim();
			}
			if (parsed.proof && typeof parsed.proof === "string") {
				return parsed.proof.trim();
			}
			if (parsed.humanId && typeof parsed.humanId === "string") {
				return parsed.humanId.trim();
			}
		} catch {
			return trimmed;
		}
	}
	return trimmed;
}

export function detectHumanIdOs(): "DESKTOP" | "IOS" | "ANDROID" {
	if (typeof navigator === "undefined") return "DESKTOP";
	const ua = navigator.userAgent || "";
	if (/iPad|iPhone|iPod/i.test(ua)) return "IOS";
	if (/Android/i.test(ua)) return "ANDROID";
	return "DESKTOP";
}

export function isJwtShape(value: string): boolean {
	return /^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test((value || "").trim());
}
