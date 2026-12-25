export interface PasskeyProviderInfo {
	name: string;
	icon: "apple" | "google" | "microsoft" | "1password" | "bitwarden" | "dashlane" | "keeper" | "proton" | "yubikey" | "samsung" | "generic";
	aaguid: string;
}

const ZERO_AAGUID = "00000000-0000-0000-0000-000000000000";

/**
 * Curated FIDO Alliance MDS / community AAGUID registry for common consumer passkey providers.
 * References: https://github.com/passkeydeveloper/passkey-authenticator-aaguids
 */
const AAGUID_MAP: Record<string, Omit<PasskeyProviderInfo, "aaguid">> = {
	"fbfc3007-154e-4ecc-8c0b-6e020557d7bd": { name: "iCloud Keychain", icon: "apple" },
	"dd4ec289-e01d-41c9-bb89-70fa845d4bf2": { name: "iCloud Keychain (Managed)", icon: "apple" },
	"adce0002-35bc-c60a-648b-0b25f1f05503": { name: "Chrome on macOS", icon: "google" },
	"ea9b8d66-4d01-1d21-3ce4-b6b48cb575d4": { name: "Google Password Manager", icon: "google" },
	"b5397666-4885-aa6b-cebf-e52262a439a2": { name: "Google Password Manager", icon: "google" },
	"08987058-cadc-4b81-b6e1-30de50dcbe96": { name: "Windows Hello", icon: "microsoft" },
	"9ddd1817-af5a-4672-a2b9-3e3dd95000a9": { name: "Windows Hello", icon: "microsoft" },
	"6028b017-b1d4-4c02-b4b3-afcdafc96bb2": { name: "Windows Hello (Hardware)", icon: "microsoft" },
	"bada5566-a7aa-401f-bd96-45619a55120d": { name: "1Password", icon: "1password" },
	"d548826e-79b4-db40-a3d8-11116f7e8349": { name: "Bitwarden", icon: "bitwarden" },
	"531126d6-e717-415c-9320-3d9aa6981239": { name: "Dashlane", icon: "dashlane" },
	"0ea242b4-43c4-4a1b-8b17-dd6d0b6baec6": { name: "Keeper", icon: "keeper" },
	"d5d6b7c8-03f3-4a93-b7c1-76468d68b7a8": { name: "Proton Pass", icon: "proton" },
	"53414d53-554e-4700-0000-000000000000": { name: "Samsung Pass", icon: "samsung" },
	"2fc0579f-8113-47ea-b116-bb5a8db9202a": { name: "YubiKey 5 Series", icon: "yubikey" },
	"cb69481e-8ff7-4039-93ec-0a2729a154a8": { name: "YubiKey 5 Series (FIPS)", icon: "yubikey" },
	"73bb0cd4-e502-49b8-9c6f-b59445bf720b": { name: "YubiKey 5 NFC", icon: "yubikey" },
	"ee882879-721c-4913-9775-3dfcce97072a": { name: "YubiKey Bio", icon: "yubikey" },
	"fa2b99dc-9e39-4257-8f92-4a30d23c4118": { name: "YubiKey 5Ci", icon: "yubikey" },
};

const COMPACT_UUID_RE = /^[0-9a-f]{32}$/;
const HYPHENATED_UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const UNPADDED_BASE64URL_RE = /^[A-Za-z0-9_-]+$/;

export function normalizeAaguid(raw?: string | null): string {
	if (!raw || typeof raw !== "string") return ZERO_AAGUID;
	const cleaned = raw.trim().toLowerCase();
	if (HYPHENATED_UUID_RE.test(cleaned)) return cleaned;
	if (COMPACT_UUID_RE.test(cleaned)) {
		return `${cleaned.slice(0, 8)}-${cleaned.slice(8, 12)}-${cleaned.slice(12, 16)}-${cleaned.slice(16, 20)}-${cleaned.slice(20)}`;
	}
	return ZERO_AAGUID;
}

export function resolvePasskeyProvider(aaguid?: string | null): PasskeyProviderInfo {
	const normalized = normalizeAaguid(aaguid);
	if (normalized === ZERO_AAGUID) {
		return {
			name: "Platform Authenticator",
			icon: "generic",
			aaguid: ZERO_AAGUID,
		};
	}
	const entry = AAGUID_MAP[normalized];
	if (entry) {
		return {
			...entry,
			aaguid: normalized,
		};
	}
	return {
		name: "Passkey Provider",
		icon: "generic",
		aaguid: normalized,
	};
}

export function isValidUnpaddedBase64Url(value: unknown): value is string {
	return typeof value === "string" && value.length > 0 && UNPADDED_BASE64URL_RE.test(value);
}
