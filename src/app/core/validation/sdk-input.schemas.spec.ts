import {
	parseOptionalSdkField,
	parseSdkInput,
	parseSessionEntry,
	parseVerifyEntry,
	sanitizeEmbedQuery,
	sanitizeParentOrigin,
	sdkEmbedConfigSchema,
	sdkParentOriginSchema,
	sdkProjectIdSchema,
	sdkSessionEntrySchema,
	sdkShortCodeSchema,
	sdkTokenSchema,
	sdkVerifyEntrySchema,
} from "./sdk-input.schemas";

describe("SDK zod input schemas", () => {
	describe("sdkTokenSchema", () => {
		it("accepts JWT and session token shapes used by existing callers", () => {
			expect(sdkTokenSchema.safeParse("vks_live_123").success).toBeTrue();
			expect(sdkTokenSchema.safeParse("jwt_user_token").success).toBeTrue();
			expect(
				sdkTokenSchema.safeParse("eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.e30.signature").success
			).toBeTrue();
		});

		it("rejects empty, oversized, and malformed tokens", () => {
			expect(sdkTokenSchema.safeParse("").success).toBeFalse();
			expect(sdkTokenSchema.safeParse("   ").success).toBeFalse();
			expect(sdkTokenSchema.safeParse("token with spaces").success).toBeFalse();
			expect(sdkTokenSchema.safeParse("<script>alert(1)</script>").success).toBeFalse();
			expect(sdkTokenSchema.safeParse("a".repeat(8193)).success).toBeFalse();
		});
	});

	describe("sdkProjectIdSchema", () => {
		it("accepts Mongo-style project ids", () => {
			expect(sdkProjectIdSchema.safeParse("6266193db77ccc8111730c90").success).toBeTrue();
		});

		it("rejects malformed project ids", () => {
			expect(sdkProjectIdSchema.safeParse("").success).toBeFalse();
			expect(sdkProjectIdSchema.safeParse("../etc/passwd").success).toBeFalse();
			expect(sdkProjectIdSchema.safeParse("id with spaces").success).toBeFalse();
		});
	});

	describe("sdkParentOriginSchema", () => {
		it("accepts https origins and local http origins", () => {
			expect(sdkParentOriginSchema.parse("https://app.customer.com/path")).toBe("https://app.customer.com");
			expect(sdkParentOriginSchema.parse("http://localhost:4200")).toBe("http://localhost:4200");
		});

		it("rejects unsafe origins", () => {
			expect(sdkParentOriginSchema.safeParse("javascript:alert(1)").success).toBeFalse();
			expect(sdkParentOriginSchema.safeParse("http://evil.example").success).toBeFalse();
			expect(sanitizeParentOrigin("javascript:alert(1)")).toBeNull();
		});
	});

	describe("sdkEmbedConfigSchema", () => {
		it("accepts a valid embed configuration", () => {
			const result = sdkEmbedConfigSchema.safeParse({
				embedded: true,
				mode: "modal",
				sessionToken: "vks_live_123",
				sessionId: "sess_1",
				parentOrigin: "https://app.customer.com",
				vendorData: "user_9",
				locale: "es",
			});

			expect(result.success).toBeTrue();
			if (result.success) {
				expect(result.data.parentOrigin).toBe("https://app.customer.com");
				expect(result.data.mode).toBe("modal");
			}
		});

		it("fails cleanly for malformed embed configuration", () => {
			const result = parseSdkInput(sdkEmbedConfigSchema, {
				embedded: "yes",
				mode: "popup",
				sessionToken: "bad token",
			});

			expect(result.success).toBeFalse();
			expect("error" in result && result.error).toBeTruthy();
		});
	});

	describe("sanitizeEmbedQuery", () => {
		it("keeps valid public embed query values", () => {
			const sanitized = sanitizeEmbedQuery({
				embed: "modal",
				sessionToken: "vks_live_123",
				parentOrigin: "https://app.customer.com",
				locale: "en",
			});

			expect(sanitized.embed).toBe("modal");
			expect(sanitized.sessionToken).toBe("vks_live_123");
			expect(sanitized.parentOrigin).toBe("https://app.customer.com");
			expect(sanitized.locale).toBe("en");
		});

		it("drops malformed optional query values without throwing", () => {
			const sanitized = sanitizeEmbedQuery({
				embed: "modal",
				sessionToken: "<script>",
				parentOrigin: "javascript:alert(1)",
				locale: "not a locale",
				vendorData: "ok",
			});

			expect(sanitized.embed).toBe("modal");
			expect(sanitized.sessionToken).toBeUndefined();
			expect(sanitized.parentOrigin).toBeNull();
			expect(sanitized.locale).toBeUndefined();
			expect(sanitized.vendorData).toBe("ok");
		});
	});

	describe("sdkSessionEntrySchema", () => {
		it("accepts a valid session bootstrap payload", () => {
			const result = parseSessionEntry({
				sessionToken: "vks_live_123",
				embed: "inline",
				parentOrigin: "https://app.customer.com",
				locale: "fr",
				style: "b",
			});

			expect(result.success).toBeTrue();
			if (result.success) {
				expect(result.data.sessionToken).toBe("vks_live_123");
				expect(result.data.parentOrigin).toBe("https://app.customer.com");
				expect(result.data.locale).toBe("fr");
			}
		});

		it("fails cleanly when the session token is missing or malformed", () => {
			expect(sdkSessionEntrySchema.safeParse({}).success).toBeFalse();
			expect(parseSessionEntry({ sessionToken: "bad token" }).success).toBeFalse();
		});
	});

	describe("sdkVerifyEntrySchema", () => {
		it("accepts a valid verify entry payload", () => {
			const result = parseVerifyEntry({
				projectId: "6266193db77ccc8111730c90",
				token: "vks_live_123",
				style: "A",
				order: "b",
				reverify: "1",
				email: "user@example.com",
				returnTo: "/sign-in/6266193db77ccc8111730c90",
			});

			expect(result.success).toBeTrue();
			if (result.success) {
				expect(result.data.projectId).toBe("6266193db77ccc8111730c90");
				expect(result.data.token).toBe("vks_live_123");
				expect(result.data.style).toBe("a");
				expect(result.data.reverify).toBeTrue();
				expect(result.data.email).toBe("user@example.com");
				expect(result.data.returnTo).toBe("/sign-in/6266193db77ccc8111730c90");
			}
		});

		it("fails cleanly when the project id is malformed", () => {
			const result = parseVerifyEntry({ projectId: "../bad" });
			expect(sdkVerifyEntrySchema.safeParse({ projectId: "../bad" }).success).toBeFalse();
			expect(result.success).toBeFalse();
		});

		it("drops malformed optional verify query values for valid project ids", () => {
			const result = parseVerifyEntry({
				projectId: "6266193db77ccc8111730c90",
				token: "bad token",
				email: "not-an-email",
				returnTo: "https://evil.example",
			});

			expect(result.success).toBeTrue();
			if (result.success) {
				expect(result.data.token).toBeUndefined();
				expect(result.data.email).toBe("");
				expect(result.data.returnTo).toBeUndefined();
			}
		});
	});

	describe("sdkShortCodeSchema", () => {
		it("accepts 16-character short codes", () => {
			expect(sdkShortCodeSchema.safeParse("AbCdEfGhIjKlMnOp").success).toBeTrue();
		});

		it("rejects malformed short codes", () => {
			expect(sdkShortCodeSchema.safeParse("short").success).toBeFalse();
			expect(sdkShortCodeSchema.safeParse("AbCdEfGhIjKlMnO!").success).toBeFalse();
		});
	});

	it("parseOptionalSdkField returns undefined for invalid optional values", () => {
		expect(parseOptionalSdkField(sdkTokenSchema, "ok_token")).toBe("ok_token");
		expect(parseOptionalSdkField(sdkTokenSchema, "nope!")).toBeUndefined();
	});
});
