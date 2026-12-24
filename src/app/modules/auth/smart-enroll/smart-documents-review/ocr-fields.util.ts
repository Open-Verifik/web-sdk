/** Results and notes of our own checks, saved next to what was read from the document. */
const INTERNAL_KEYS = new Set(["barcodeValidation", "confidence", "confidenceScore", "documentClassification", "error", "raw"]);

const readableValue = (value: unknown): string => {
	if (Array.isArray(value)) return value.map(readableValue).filter(Boolean).join(", ");
	if (value === null || value === undefined || value === false || typeof value === "object") return "";

	return String(value).trim();
};

/**
 * The fields a person can read back from their document. Leaves out our internal results,
 * empty values and any object, which would show as "[object Object]".
 */
export const readableOcrFields = (extraction: Record<string, unknown>): Array<{ key: string; value: string }> =>
	Object.keys(extraction)
		.filter((key) => !INTERNAL_KEYS.has(key) && !key.startsWith("_"))
		.map((key) => {
			const value = readableValue(extraction[key]);

			// Demo projects add a random ending to the number to keep it unique.
			return { key, value: key === "documentNumber" ? value.split("|")[0] : value };
		})
		.filter(({ value }) => value !== "");
