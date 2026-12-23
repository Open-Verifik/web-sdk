export interface PhoneLengthIssue {
	messageKey: "verify.phoneLength" | "verify.phoneLengthRange";
	params: { code: string; count: number; max: number; typed: number };
	/** The number is already longer than the country allows, so more typing cannot fix it. */
	tooLong: boolean;
}

export const phoneDigits = (phone: unknown): string => String(phone ?? "").replace(/\D/g, "");

/** Compares the typed number with the digits its country code needs. Returns null when the length is right. */
export const phoneLengthIssue = (countryCode: string, phone: unknown, [min, max]: number[]): PhoneLengthIssue | null => {
	const typed = phoneDigits(phone).length;

	if (typed >= min && typed <= max) return null;

	return {
		messageKey: min === max ? "verify.phoneLength" : "verify.phoneLengthRange",
		params: { code: countryCode, count: min, max, typed },
		tooLong: typed > max,
	};
};
