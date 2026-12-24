import { TimeoutError } from "rxjs";

import { describeDocumentError } from "./document-error.util";

const rejected = (reason?: string) => ({
	status: 409,
	error: { code: "Conflict", message: "document_liveness_failed", ...(reason ? { details: { reason } } : {}) },
});

const CASES: Array<[string, any, string, boolean]> = [
	["a photo of a screen", rejected("screen_photo"), "screen_photo", true],
	["a printed copy", rejected("printed_copy"), "printed_copy", true],
	["a changed portrait", rejected("portrait_altered"), "portrait_altered", true],
	["an edited image", rejected("image_edited"), "image_edited", true],
	["a rejection without a reason", rejected(), "not_original", true],
	["a rejection with a reason we do not know", rejected("other"), "not_original", true],
	["an unreadable document", { status: 409, error: { message: "failed_to_read" } }, "unreadable", true],
	["a code with its status in front", { status: 409, error: { message: "409:failed_to_read" } }, "unreadable", true],
	["a document without a face photo", { message: "face_not_found" }, "face_not_found", true],
	["a document from another registration", { status: 409, error: { message: "existing_document_validation_with_document_number" } }, "already_used", true],
	["another document in a new check", { status: 409, error: { message: "reverify_document_mismatch" } }, "different_document", true],
	["a front and back from two documents", { status: 409, error: { message: "document_sides_mismatch" } }, "sides_mismatch", true],
	["a check that is down", { status: 503, error: { message: "document_check_unavailable" } }, "unavailable", false],
	["a server failure", { status: 500, error: { message: "x is not a function" } }, "unavailable", false],
	["a proxy that gave up", { status: 524, error: "<html></html>" }, "unavailable", false],
	["our own time limit", new TimeoutError(), "unavailable", false],
	["no connection", { status: 0, message: "Http failure response: 0 Unknown Error" }, "no_connection", false],
	["a file the server finds too big", { status: 413, error: null }, "file_too_big", false],
	["any other answer", { status: 400, error: { message: "image_is_required" } }, "not_accepted", true],
	["no error at all", undefined, "not_accepted", true],
];

describe("describeDocumentError", () => {
	for (const [title, error, name, usesAttempt] of CASES) {
		it(`explains ${title}`, () => {
			const result = describeDocumentError(error);

			expect(result.name).toBe(name);
			expect(result.usesAttempt).toBe(usesAttempt);
		});
	}
});
