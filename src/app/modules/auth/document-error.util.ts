/** Longest wait for a document check. The server gives up on its own after about 90 seconds. */
export const DOCUMENT_CHECK_TIMEOUT_MS = 120 * 1000;

export interface DocumentError {
	/** Name of the entry under `document_errors` in the language files. */
	name: string;
	titleKey: string;
	bodyKey: string;
	/** False when the failure is ours or the network's, so the person keeps the attempt. */
	usesAttempt: boolean;
}

/** Why the server did not accept the photo as an original document. */
const REJECTION_REASONS = new Set(["screen_photo", "printed_copy", "portrait_altered", "image_edited"]);

const NAMES_BY_CODE: Record<string, string> = {
	could_not_compress_image: "not_accepted",
	document_check_unavailable: "unavailable",
	document_liveness_failed: "not_original",
	document_number_is_not_extracted: "unreadable",
	document_sides_mismatch: "sides_mismatch",
	error_extracting_document_information: "unreadable",
	existing_document_validation_with_document_number: "already_used",
	face_not_found: "face_not_found",
	failed_to_read: "unreadable",
	failed_to_read_document: "unreadable",
	reverify_document_mismatch: "different_document",
};

const NAMES_NOT_COUNTED = new Set(["file_too_big", "no_connection", "unavailable"]);

const errorCode = (error: any): string =>
	String(error?.error?.message || error?.message || "")
		.replace(/^\d{3}:/, "")
		.trim();

const errorName = (error: any): string => {
	const status = Number(error?.status);
	const code = errorCode(error);

	if (code === "document_liveness_failed") {
		const reason = error?.error?.details?.reason;

		return REJECTION_REASONS.has(reason) ? reason : NAMES_BY_CODE[code];
	}

	if (NAMES_BY_CODE[code]) return NAMES_BY_CODE[code];
	if (error?.name === "TimeoutError" || status === 408 || status === 429 || status >= 500) return "unavailable";
	if (status === 413) return "file_too_big";
	// Angular reports a request that got no answer with status 0.
	if (error?.status === 0) return "no_connection";

	return "not_accepted";
};

/**
 * Turn a failed document request into the texts to show and whether it uses up an attempt.
 */
export const describeDocumentError = (error: any): DocumentError => {
	const name = errorName(error);

	return {
		name,
		titleKey: `document_errors.${name}.title`,
		bodyKey: `document_errors.${name}.body`,
		usesAttempt: !NAMES_NOT_COUNTED.has(name),
	};
};
