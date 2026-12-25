import { isValidUnpaddedBase64Url, normalizeAaguid, resolvePasskeyProvider } from "./aaguid-registry";

describe("aaguid-registry", () => {
	it("resolves known AAGUIDs including compact 32-hex format", () => {
		expect(resolvePasskeyProvider("fbfc3007-154e-4ecc-8c0b-6e020557d7bd").name).toBe("iCloud Keychain");
		expect(resolvePasskeyProvider("FBFC3007154E4ECC8C0B6E020557D7BD").name).toBe("iCloud Keychain");
		expect(resolvePasskeyProvider("ea9b8d66-4d01-1d21-3ce4-b6b48cb575d4").name).toBe("Google Password Manager");
		expect(resolvePasskeyProvider("bada5566-a7aa-401f-bd96-45619a55120d").name).toBe("1Password");
	});

	it("handles zero AAGUID and unknown/empty AAGUIDs with a safe fallback", () => {
		const zero = resolvePasskeyProvider("00000000-0000-0000-0000-000000000000");
		expect(zero.name).toBe("Platform Authenticator");
		expect(zero.icon).toBe("generic");
		expect(zero.aaguid).toBe("00000000-0000-0000-0000-000000000000");

		expect(resolvePasskeyProvider("").name).toBe("Platform Authenticator");
		expect(resolvePasskeyProvider(null).name).toBe("Platform Authenticator");
		expect(resolvePasskeyProvider("11111111-2222-3333-4444-555555555555").name).toBe("Passkey Provider");
		expect(normalizeAaguid("invalid")).toBe("00000000-0000-0000-0000-000000000000");
	});

	it("validates unpadded Base64URL strings strictly", () => {
		expect(isValidUnpaddedBase64Url("abcDEF123_-")).toBeTrue();
		expect(isValidUnpaddedBase64Url("abcDEF123==")).toBeFalse();
		expect(isValidUnpaddedBase64Url("abc+def/123")).toBeFalse();
		expect(isValidUnpaddedBase64Url("")).toBeFalse();
		expect(isValidUnpaddedBase64Url(null)).toBeFalse();
	});
});
