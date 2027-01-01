import {
	canonicalQualityReason,
	consumedLivenessAttempts,
	isLivenessQualityReason,
	livenessQualityTranslationKey,
	parseLivenessFailure,
} from "./liveness-failure";

describe("liveness quality failures", () => {
	it("maps face_close_to_border and the provider token to the same guidance key", () => {
		expect(canonicalQualityReason("face_close_to_border")).toBe("face_close_to_border");
		expect(canonicalQualityReason("ERR_LIVENESS_FACE_CLOSE_TO_BORDER")).toBe("face_close_to_border");
		expect(canonicalQualityReason("409:liveness_quality@ERR_LIVENESS_FACE_CLOSE_TO_BORDER")).toBe("face_close_to_border");
		expect(livenessQualityTranslationKey("face_close_to_border")).toBe("liveness.face_close_to_border");
	});

	it("treats every backend quality reason as a free retry", () => {
		for (const reason of [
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
		]) {
			expect(isLivenessQualityReason(reason)).toBeTrue();
		}

		expect(isLivenessQualityReason("liveness_failed")).toBeFalse();
		expect(isLivenessQualityReason("liveness_score_not_acceptable")).toBeFalse();
	});

	it("prefers failureReason when the API rewrites the sign-up sentence", () => {
		const parsed = parseLivenessFailure({
			status: 409,
			error: {
				code: "Conflict",
				failureKind: "quality",
				failureReason: "face_close_to_border",
				message: "The face is not in the center",
				remainingAttempts: 3,
			},
		});

		expect(parsed.quality).toBeTrue();
		expect(parsed.kind).toBe("quality");
		expect(parsed.reason).toBe("face_close_to_border");
		expect(parsed.remainingAttempts).toBe(3);
	});

	it("does not treat a scored liveness reject as a quality retry", () => {
		const parsed = parseLivenessFailure({
			status: 409,
			error: {
				failureKind: "score",
				failureReason: "liveness_failed",
				message: "liveness_failed@0.41",
				remainingAttempts: 2,
			},
		});

		expect(parsed.quality).toBeFalse();
		expect(parsed.reason).toBe("liveness_failed");
		expect(parsed.remainingAttempts).toBe(2);
	});

	it("does not count quality records against the attempt limit", () => {
		expect(
			consumedLivenessAttempts([
				{ failedReason: "face_close_to_border" },
				{ failedReason: "no_face_detected" },
				{ failedReason: "liveness_failed" },
			])
		).toBe(1);
		expect(consumedLivenessAttempts(["id-1", "id-2"])).toBe(2);
	});
});
