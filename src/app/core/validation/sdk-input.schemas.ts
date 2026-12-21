import { z } from "zod";

const CONTROL_CHARS = /[\u0000-\u001F\u007F]/;
const SAFE_TOKEN = /^[A-Za-z0-9._~+/=-]+$/;
const SAFE_ID = /^[A-Za-z0-9._-]+$/;

const noControlChars = (value: string): boolean => !CONTROL_CHARS.test(value);

const optionalTrimmed = z
	.union([z.string(), z.null(), z.undefined()])
	.transform((value) => {
		if (value == null) return undefined;
		const trimmed = value.trim();
		return trimmed ? trimmed : undefined;
	});

export const sdkTokenSchema = z
	.string()
	.trim()
	.min(1, "Token is required")
	.max(8192, "Token is too long")
	.regex(SAFE_TOKEN, "Token contains unsupported characters");

export const sdkProjectIdSchema = z
	.string()
	.trim()
	.min(1, "Project id is required")
	.max(128, "Project id is too long")
	.regex(SAFE_ID, "Project id contains unsupported characters");

export const sdkSessionIdSchema = z
	.string()
	.trim()
	.min(1, "Session id is required")
	.max(256, "Session id is too long")
	.regex(/^[^\s<>"'`]+$/, "Session id contains unsupported characters");

export const sdkSmartLinkCodeSchema = z
	.string()
	.trim()
	.min(1, "Smart link code is required")
	.max(128, "Smart link code is too long")
	.regex(SAFE_ID, "Smart link code contains unsupported characters");

export const sdkShortCodeSchema = z
	.string()
	.trim()
	.regex(/^[0-9A-Za-z]{16}$/, "Short code must be 16 alphanumeric characters");

export const sdkLocaleSchema = z
	.string()
	.trim()
	.regex(/^[A-Za-z]{2}(?:-[A-Za-z]{2})?$/, "Locale must be a language or language-region code");

export const sdkVendorDataSchema = z
	.string()
	.trim()
	.min(1)
	.max(2048, "Vendor data is too long")
	.refine(noControlChars, "Vendor data contains invalid characters");

export const sdkParentOriginSchema = z
	.string()
	.trim()
	.min(1)
	.superRefine((value, ctx) => {
		try {
			const parsed = new URL(value);
			const isLocal =
				parsed.hostname === "localhost" ||
				parsed.hostname === "127.0.0.1" ||
				parsed.hostname.endsWith(".localhost");
			if (parsed.protocol === "https:" || (parsed.protocol === "http:" && isLocal)) {
				return;
			}
		} catch {
			// Fall through to the invalid-origin issue below.
		}
		ctx.addIssue({
			code: z.ZodIssueCode.custom,
			message: "Parent origin must be an https URL, or http on localhost",
		});
	})
	.transform((value) => new URL(value).origin);

export const sdkEmbedModeSchema = z.enum(["modal", "inline", "webview", "redirect"]);

export const sdkEmbedFlagSchema = z
	.string()
	.trim()
	.toLowerCase()
	.pipe(z.enum(["1", "true", "modal", "inline", "webview", "0", "false", "redirect"]));

export const sdkStyleSchema = z
	.string()
	.trim()
	.toLowerCase()
	.regex(/^[a-z]$/, "Style must be a single letter id");

export const sdkOrderSchema = z
	.string()
	.trim()
	.toLowerCase()
	.pipe(z.enum(["a", "b", "contact_first", "consent_first"]));

export const sdkFlagSchema = z
	.string()
	.trim()
	.toLowerCase()
	.pipe(z.enum(["1", "true", "0", "false"]));

export const sdkEmailSchema = z.string().trim().email("Email is invalid").max(320);

export const sdkPhoneSchema = z
	.string()
	.trim()
	.regex(/^[+0-9().\-\s]{3,32}$/, "Phone number is invalid");

export const sdkCountryCodeSchema = z
	.string()
	.trim()
	.regex(/^(\+?[0-9]{1,4}|[A-Za-z]{2})$/, "Country code is invalid");

export const sdkFullNameSchema = z
	.string()
	.trim()
	.min(1)
	.max(200, "Full name is too long")
	.refine(noControlChars, "Full name contains invalid characters");

export const sdkReturnToSchema = z
	.string()
	.trim()
	.regex(/^\/sign-in\/[a-zA-Z0-9_\-]+(\?[a-zA-Z0-9_=&%-]*)?$/, "Return path is invalid");

export const sdkEmbedQuerySchema = z
	.object({
		embed: optionalTrimmed,
		mode: optionalTrimmed,
		sessionToken: optionalTrimmed,
		sessionId: optionalTrimmed,
		parentOrigin: optionalTrimmed,
		vendorData: optionalTrimmed,
		locale: optionalTrimmed,
	})
	.passthrough();

export const sdkEmbedConfigSchema = z.object({
	embedded: z.boolean(),
	mode: sdkEmbedModeSchema,
	sessionToken: sdkTokenSchema.nullable().optional(),
	sessionId: sdkSessionIdSchema.nullable().optional(),
	parentOrigin: sdkParentOriginSchema.nullable().optional(),
	vendorData: sdkVendorDataSchema.nullable().optional(),
	locale: sdkLocaleSchema.nullable().optional(),
});

export const sdkSessionEntrySchema = z.object({
	sessionToken: sdkTokenSchema,
	embed: optionalTrimmed,
	mode: optionalTrimmed,
	parentOrigin: optionalTrimmed,
	locale: optionalTrimmed,
	style: optionalTrimmed,
});

export const sdkVerifyEntrySchema = z.object({
	projectId: sdkProjectIdSchema,
	token: optionalTrimmed,
	style: optionalTrimmed,
	order: optionalTrimmed,
	reverify: optionalTrimmed,
	smartLink: optionalTrimmed,
	smartLinkSession: optionalTrimmed,
	smartLinkToken: optionalTrimmed,
	t: optionalTrimmed,
	rep: optionalTrimmed,
	handoff: optionalTrimmed,
	requireKyc: optionalTrimmed,
	requireDocument: optionalTrimmed,
	email: optionalTrimmed,
	phone: optionalTrimmed,
	countryCode: optionalTrimmed,
	fullName: optionalTrimmed,
	returnTo: optionalTrimmed,
});

export type SdkEmbedConfig = z.infer<typeof sdkEmbedConfigSchema>;
export type SdkSessionEntryInput = z.infer<typeof sdkSessionEntrySchema>;
export type SdkVerifyEntryInput = z.infer<typeof sdkVerifyEntrySchema>;

export type SdkParseSuccess<T> = { success: true; data: T };
export type SdkParseFailure = { success: false; error: string };
export type SdkParseResult<T> = SdkParseSuccess<T> | SdkParseFailure;

const firstIssue = (error: z.ZodError): string => error.issues[0]?.message || "Invalid input";

export const parseSdkInput = <S extends z.ZodTypeAny>(schema: S, value: unknown): SdkParseResult<z.output<S>> => {
	const result = schema.safeParse(value);
	if (result.success) {
		return { success: true, data: result.data };
	}
	return { success: false, error: firstIssue(result.error) };
};

export const parseOptionalSdkField = <T>(schema: z.ZodType<T>, value: unknown): T | undefined => {
	if (value == null) return undefined;
	if (typeof value === "string" && !value.trim()) return undefined;
	const result = schema.safeParse(value);
	return result.success ? result.data : undefined;
};

export const isTruthySdkFlag = (value: unknown): boolean => {
	const parsed = parseOptionalSdkField(sdkFlagSchema, value);
	return parsed === "1" || parsed === "true";
};

export const sanitizeParentOrigin = (value: unknown): string | null => {
	return parseOptionalSdkField(sdkParentOriginSchema, value) ?? null;
};

export const readSearchParams = (search: string): Record<string, string> => {
	const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
	const record: Record<string, string> = {};
	params.forEach((value, key) => {
		record[key] = value;
	});
	return record;
};

export interface SanitizedEmbedQuery {
	embed?: string;
	mode?: string;
	sessionToken?: string;
	sessionId?: string;
	parentOrigin: string | null;
	vendorData?: string;
	locale?: string;
}

export const sanitizeEmbedQuery = (input: unknown): SanitizedEmbedQuery => {
	const raw = sdkEmbedQuerySchema.safeParse(input);
	const query = raw.success ? raw.data : {};
	return {
		embed: parseOptionalSdkField(z.string().trim().max(32), query.embed),
		mode: parseOptionalSdkField(z.string().trim().max(32), query.mode),
		sessionToken: parseOptionalSdkField(sdkTokenSchema, query.sessionToken),
		sessionId: parseOptionalSdkField(sdkSessionIdSchema, query.sessionId),
		parentOrigin: sanitizeParentOrigin(query.parentOrigin),
		vendorData: parseOptionalSdkField(sdkVendorDataSchema, query.vendorData),
		locale: parseOptionalSdkField(sdkLocaleSchema, query.locale),
	};
};

export interface SanitizedVerifyEntry {
	projectId: string;
	token?: string;
	style?: string;
	order?: string;
	reverify: boolean;
	smartLink?: string;
	smartLinkToken?: string;
	rep: boolean;
	handoff: boolean;
	requireKyc: boolean;
	requireDocument: boolean;
	email: string;
	phone: string;
	countryCode: string;
	fullName: string;
	returnTo?: string;
}

export const parseVerifyEntry = (input: unknown): SdkParseResult<SanitizedVerifyEntry> => {
	const parsed = sdkVerifyEntrySchema.safeParse(input);
	if (!parsed.success) {
		return { success: false, error: firstIssue(parsed.error) };
	}

	const data = parsed.data;
	if (!data.projectId) {
		return { success: false, error: "Project id is required" };
	}
	const smartLink = parseOptionalSdkField(sdkSmartLinkCodeSchema, data.smartLink || data.smartLinkSession);
	const smartLinkToken = parseOptionalSdkField(sdkTokenSchema, data.smartLinkToken || (smartLink ? data.t : undefined));

	return {
		success: true,
		data: {
			projectId: data.projectId as string,
			token: parseOptionalSdkField(sdkTokenSchema, data.token),
			style: parseOptionalSdkField(sdkStyleSchema, data.style),
			order: parseOptionalSdkField(sdkOrderSchema, data.order),
			reverify: isTruthySdkFlag(data.reverify),
			smartLink,
			smartLinkToken,
			rep: isTruthySdkFlag(data.rep),
			handoff: isTruthySdkFlag(data.handoff),
			requireKyc: isTruthySdkFlag(data.requireKyc),
			requireDocument: isTruthySdkFlag(data.requireDocument),
			email: parseOptionalSdkField(sdkEmailSchema, data.email) || "",
			phone: parseOptionalSdkField(sdkPhoneSchema, data.phone) || "",
			countryCode: parseOptionalSdkField(sdkCountryCodeSchema, data.countryCode) || "",
			fullName: parseOptionalSdkField(sdkFullNameSchema, data.fullName) || "",
			returnTo: parseOptionalSdkField(sdkReturnToSchema, data.returnTo),
		},
	};
};

export const parseSessionEntry = (input: unknown): SdkParseResult<{
	sessionToken: string;
	embed?: string;
	mode?: string;
	parentOrigin: string | null;
	locale?: string;
	style?: string;
}> => {
	const parsed = sdkSessionEntrySchema.safeParse(input);
	if (!parsed.success) {
		return { success: false, error: firstIssue(parsed.error) };
	}

	if (!parsed.data.sessionToken) {
		return { success: false, error: "Token is required" };
	}

	return {
		success: true,
		data: {
			sessionToken: parsed.data.sessionToken,
			embed: parsed.data.embed,
			mode: parsed.data.mode,
			parentOrigin: sanitizeParentOrigin(parsed.data.parentOrigin),
			locale: parseOptionalSdkField(sdkLocaleSchema, parsed.data.locale),
			style: parseOptionalSdkField(sdkStyleSchema, parsed.data.style),
		},
	};
};
