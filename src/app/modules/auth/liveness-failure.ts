/** Canonical capture-quality reasons from the liveness API. These are free retries. */
export const LIVENESS_QUALITY_REASONS = new Set([
	"face_close_to_border",
	"face_not_centered",
	"face_occluded",
	"face_rotation_too_large",
	"face_too_close",
	"face_too_far",
	"image_too_large",
	"multiple_faces_detected",
	"no_face_detected",
	"poor_lighting",
]);

const QUALITY_REASON_BY_TOKEN: Record<string, string> = {
	ERR_LIVENESS_FACE_CLOSE_TO_BORDER: "face_close_to_border",
	ERR_LIVENESS_FACE_TOO_SMALL: "face_too_far",
	ERR_MULTIPLE_FACES_DETECTED: "multiple_faces_detected",
	ERR_NO_FACE_DETECTED: "no_face_detected",
	ERR_PAYLOAD_IS_TOO_LARGE: "image_too_large",
	face_close_to_border: "face_close_to_border",
	face_is_occluded: "face_occluded",
	face_not_centered: "face_not_centered",
	face_not_in_center: "face_not_centered",
	face_not_visible: "no_face_detected",
	face_occluded: "face_occluded",
	face_rotation_angle_too_large: "face_rotation_too_large",
	face_rotation_too_large: "face_rotation_too_large",
	face_too_close: "face_too_close",
	face_too_far: "face_too_far",
	image_too_large: "image_too_large",
	multiple_faces_detected: "multiple_faces_detected",
	no_face_detected: "no_face_detected",
	poor_lighting: "poor_lighting",
	"face is not in the center": "face_not_centered",
	"face is occluded": "face_occluded",
	"face not visible": "no_face_detected",
	"face rotation angle is too large": "face_rotation_too_large",
	"face too close": "face_too_close",
	"face too far": "face_too_far",
	"image is too large": "image_too_large",
	"image is too large. please capture the photo again.": "image_too_large",
	"multiple faces detected": "multiple_faces_detected",
	"no face detected": "no_face_detected",
	"payload is too large": "image_too_large",
	"poor lighting": "poor_lighting",
	"the face is not in the center": "face_not_centered",
	"the face is occluded": "face_occluded",
	"the face rotation angle is too large": "face_rotation_too_large",
	"the image has more than one face": "multiple_faces_detected",
};

export interface ParsedLivenessFailure {
	kind: string;
	message: string;
	quality: boolean;
	reason: string;
	remainingAttempts: number | null;
	status: number;
}

const stripStatusPrefix = (value: string): string => value.replace(/^\d{3}:/, "").trim();

const asRecord = (value: unknown): Record<string, unknown> =>
	value && typeof value === "object" ? (value as Record<string, unknown>) : {};

/** Maps a provider token, API sentence, or canonical reason onto a stable quality reason. */
export const canonicalQualityReason = (raw: string | null | undefined): string | null => {
	const trimmed = stripStatusPrefix(String(raw || "").trim());
	if (!trimmed) return null;

	if (QUALITY_REASON_BY_TOKEN[trimmed]) return QUALITY_REASON_BY_TOKEN[trimmed];
	if (LIVENESS_QUALITY_REASONS.has(trimmed)) return trimmed;

	const [head, ...rest] = trimmed.split("@");
	const detail = rest.join("@").trim();
	if (head === "liveness_quality" && detail) {
		return canonicalQualityReason(detail) || (LIVENESS_QUALITY_REASONS.has(detail) ? detail : null);
	}

	const normalized = trimmed.toLowerCase().replace(/^the\s+/, "").replace(/[.!]+$/, "");
	if (QUALITY_REASON_BY_TOKEN[normalized]) return QUALITY_REASON_BY_TOKEN[normalized];
	if (QUALITY_REASON_BY_TOKEN[`the ${normalized}`]) return QUALITY_REASON_BY_TOKEN[`the ${normalized}`];

	return null;
};

export const isLivenessQualityReason = (reason: string | null | undefined): boolean =>
	Boolean(canonicalQualityReason(reason) || LIVENESS_QUALITY_REASONS.has(String(reason || "").trim()));

export const livenessQualityTranslationKey = (reason: string | null | undefined): string | null => {
	const canonical = canonicalQualityReason(reason);
	return canonical ? `liveness.${canonical}` : null;
};

export const livenessQualityMessageCode = (reason: string | null | undefined): string | null => canonicalQualityReason(reason);

const readRemainingAttempts = (body: Record<string, unknown>): number | null => {
	if (body.remainingAttempts == null || body.remainingAttempts === "") return null;
	const remaining = Number(body.remainingAttempts);
	return Number.isFinite(remaining) ? remaining : null;
};

/** Reads the biometric error body, preferring failureReason over the rewritten sign-up sentence. */
export const parseLivenessFailure = (err: unknown): ParsedLivenessFailure => {
	if (!err) {
		return { kind: "unknown", message: "", quality: false, reason: "unknown", remainingAttempts: null, status: 0 };
	}

	const source = asRecord(err);
	const body = asRecord(source.error || source.body || source);
	const status = Number(source.status || source.statusCode || body.status || 0);
	const message = stripStatusPrefix(String(body.message || body.error || source.message || "").trim());
	const failureReason = stripStatusPrefix(String(body.failureReason || source.failureReason || "").trim());
	const qualityFromReason = canonicalQualityReason(failureReason);
	const qualityFromMessage = canonicalQualityReason(message);
	const declaredKind = String(body.failureKind || source.failureKind || "").trim();
	const quality = declaredKind === "quality" || Boolean(qualityFromReason) || Boolean(qualityFromMessage && declaredKind !== "score");

	let reason = failureReason && failureReason !== "liveness_error" && failureReason !== "unknown" ? failureReason : message || failureReason || "unknown";
	if (quality) reason = qualityFromReason || qualityFromMessage || reason;

	let kind = declaredKind;
	if (quality) kind = "quality";
	else if (!kind || kind === "unknown") {
		if (status === 409 || reason.includes("linked_to_another") || reason.includes("already_set") || reason.includes("duplicated_person")) {
			kind = "conflict";
		} else if (status === 402 || reason === "insufficient_credits") {
			kind = "billing";
		} else {
			kind = "unknown";
		}
	}

	return {
		kind,
		message,
		quality,
		reason: reason || "unknown",
		remainingAttempts: readRemainingAttempts(body),
		status,
	};
};

/** Counts failed captures that consume the project's attempt limit. Quality rejects stay in the audit list. */
export const consumedLivenessAttempts = (failedValidations: unknown, fallbackCount = 0): number => {
	if (!Array.isArray(failedValidations) || failedValidations.length === 0) return Math.max(0, fallbackCount || 0);

	const records = failedValidations.filter((entry) => entry && typeof entry === "object") as Array<{ failedReason?: string }>;
	if (records.length !== failedValidations.length) return failedValidations.length;

	return records.filter((record) => !isLivenessQualityReason(record.failedReason)).length;
};
