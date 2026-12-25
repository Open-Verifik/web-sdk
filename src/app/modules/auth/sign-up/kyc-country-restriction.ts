export interface KycIpLocation {
	available?: boolean;
	country?: string | null;
	countryCode?: string | null;
}

/**
 * ISO 3166-1 alpha-2 codes for the English country names a project can list in allowedCountries
 * (same fixed list the API validates against). The geo-gate compares codes first, so a detected
 * "The Netherlands" / NL matches an allowed "Netherlands".
 */
const COUNTRY_CODES: Record<string, string> = {
	"Afghanistan": "AF",
	"Albania": "AL",
	"Algeria": "DZ",
	"Andorra": "AD",
	"Angola": "AO",
	"Antigua and Barbuda": "AG",
	"Argentina": "AR",
	"Armenia": "AM",
	"Australia": "AU",
	"Austria": "AT",
	"Azerbaijan": "AZ",
	"Bahamas": "BS",
	"Bahrain": "BH",
	"Bangladesh": "BD",
	"Barbados": "BB",
	"Belarus": "BY",
	"Belgium": "BE",
	"Belize": "BZ",
	"Benin": "BJ",
	"Bhutan": "BT",
	"Bolivia": "BO",
	"Bosnia and Herzegovina": "BA",
	"Botswana": "BW",
	"Brazil": "BR",
	"Brunei": "BN",
	"Bulgaria": "BG",
	"Burkina Faso": "BF",
	"Burundi": "BI",
	"Cambodia": "KH",
	"Cameroon": "CM",
	"Canada": "CA",
	"Cape Verde": "CV",
	"Central African Republic": "CF",
	"Chad": "TD",
	"Chile": "CL",
	"China": "CN",
	"Colombia": "CO",
	"Comoros": "KM",
	"Congo": "CG",
	"Costa Rica": "CR",
	"Croatia": "HR",
	"Cuba": "CU",
	"Cyprus": "CY",
	"Czech Republic": "CZ",
	"Denmark": "DK",
	"Djibouti": "DJ",
	"Dominica": "DM",
	"Dominican Republic": "DO",
	"Ecuador": "EC",
	"Egypt": "EG",
	"El Salvador": "SV",
	"Equatorial Guinea": "GQ",
	"Eritrea": "ER",
	"Estonia": "EE",
	"Eswatini": "SZ",
	"Ethiopia": "ET",
	"Fiji": "FJ",
	"Finland": "FI",
	"France": "FR",
	"Gabon": "GA",
	"Gambia": "GM",
	"Georgia": "GE",
	"Germany": "DE",
	"Ghana": "GH",
	"Greece": "GR",
	"Grenada": "GD",
	"Guatemala": "GT",
	"Guinea": "GN",
	"Guinea-Bissau": "GW",
	"Guyana": "GY",
	"Haiti": "HT",
	"Honduras": "HN",
	"Hong Kong": "HK",
	"Hungary": "HU",
	"Iceland": "IS",
	"India": "IN",
	"Indonesia": "ID",
	"Iran": "IR",
	"Iraq": "IQ",
	"Ireland": "IE",
	"Israel": "IL",
	"Italy": "IT",
	"Jamaica": "JM",
	"Japan": "JP",
	"Jordan": "JO",
	"Kazakhstan": "KZ",
	"Kenya": "KE",
	"Kiribati": "KI",
	"Kuwait": "KW",
	"Kyrgyzstan": "KG",
	"Laos": "LA",
	"Latvia": "LV",
	"Lebanon": "LB",
	"Lesotho": "LS",
	"Liberia": "LR",
	"Libya": "LY",
	"Liechtenstein": "LI",
	"Lithuania": "LT",
	"Luxembourg": "LU",
	"Macau": "MO",
	"Madagascar": "MG",
	"Malawi": "MW",
	"Malaysia": "MY",
	"Maldives": "MV",
	"Mali": "ML",
	"Malta": "MT",
	"Marshall Islands": "MH",
	"Mauritania": "MR",
	"Mauritius": "MU",
	"Mexico": "MX",
	"Micronesia": "FM",
	"Moldova": "MD",
	"Monaco": "MC",
	"Mongolia": "MN",
	"Montenegro": "ME",
	"Morocco": "MA",
	"Mozambique": "MZ",
	"Myanmar": "MM",
	"Namibia": "NA",
	"Nauru": "NR",
	"Nepal": "NP",
	"Netherlands": "NL",
	"New Zealand": "NZ",
	"Nicaragua": "NI",
	"Niger": "NE",
	"Nigeria": "NG",
	"North Korea": "KP",
	"North Macedonia": "MK",
	"Norway": "NO",
	"Oman": "OM",
	"Pakistan": "PK",
	"Palau": "PW",
	"Palestine": "PS",
	"Panama": "PA",
	"Papua New Guinea": "PG",
	"Paraguay": "PY",
	"Peru": "PE",
	"Philippines": "PH",
	"Poland": "PL",
	"Portugal": "PT",
	"Puerto Rico": "PR",
	"Qatar": "QA",
	"Romania": "RO",
	"Russia": "RU",
	"Rwanda": "RW",
	"Saint Kitts and Nevis": "KN",
	"Saint Lucia": "LC",
	"Saint Vincent and the Grenadines": "VC",
	"Samoa": "WS",
	"San Marino": "SM",
	"Sao Tome and Principe": "ST",
	"Saudi Arabia": "SA",
	"Senegal": "SN",
	"Serbia": "RS",
	"Seychelles": "SC",
	"Sierra Leone": "SL",
	"Singapore": "SG",
	"Slovakia": "SK",
	"Slovenia": "SI",
	"Solomon Islands": "SB",
	"Somalia": "SO",
	"South Africa": "ZA",
	"South Korea": "KR",
	"South Sudan": "SS",
	"Spain": "ES",
	"Sri Lanka": "LK",
	"Sudan": "SD",
	"Suriname": "SR",
	"Sweden": "SE",
	"Switzerland": "CH",
	"Syria": "SY",
	"Taiwan": "TW",
	"Tajikistan": "TJ",
	"Tanzania": "TZ",
	"Thailand": "TH",
	"Timor-Leste": "TL",
	"Togo": "TG",
	"Tonga": "TO",
	"Trinidad and Tobago": "TT",
	"Tunisia": "TN",
	"Turkey": "TR",
	"Turkmenistan": "TM",
	"Tuvalu": "TV",
	"Uganda": "UG",
	"Ukraine": "UA",
	"United Arab Emirates": "AE",
	"United Kingdom": "GB",
	"United States": "US",
	"Uruguay": "UY",
	"Uzbekistan": "UZ",
	"Vanuatu": "VU",
	"Venezuela": "VE",
	"Vietnam": "VN",
	"Yemen": "YE",
	"Zambia": "ZM",
	"Zimbabwe": "ZW",
};

const CODE_ALIASES: Record<string, string> = { UK: "GB" };

const normalizeCountry = (value: string): string =>
	value
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "")
		.trim()
		.toLowerCase()
		.replace(/\s+/g, " ")
		.replace(/^the /, "");

const NAME_TO_CODE: Record<string, string> = Object.keys(COUNTRY_CODES).reduce(
	(acc, name) => {
		acc[normalizeCountry(name)] = COUNTRY_CODES[name];

		return acc;
	},
	{} as Record<string, string>
);

const normalizeCode = (value?: string | null): string => {
	const code = (value || "").trim().toUpperCase();

	if (!/^[A-Z]{2}$/.test(code)) return "";

	return CODE_ALIASES[code] || code;
};

const codeForName = (value?: string | null): string => NAME_TO_CODE[normalizeCountry(value || "")] || "";

export const countryRestrictionEnabled = (allowedCountries?: string[] | null): boolean => {
	if (!allowedCountries?.length) return false;

	return !allowedCountries.some((country) => normalizeCountry(country) === "all");
};

export const shouldBlockCountry = (
	allowedCountries: string[] | null | undefined,
	location: KycIpLocation | null | undefined
): boolean => {
	if (!countryRestrictionEnabled(allowedCountries)) return false;

	const country = location?.country?.trim();
	const detectedCode = normalizeCode(location?.countryCode) || codeForName(country);

	if (!location || location.available === false || (!country && !detectedCode)) return false;

	const detectedName = country ? normalizeCountry(country) : "";

	return !allowedCountries.some((allowed) => {
		const allowedName = normalizeCountry(allowed);

		if (detectedName && allowedName === detectedName) return true;

		const allowedCode = NAME_TO_CODE[allowedName] || (/^[a-z]{2}$/.test(allowedName) ? normalizeCode(allowedName) : "");

		return !!allowedCode && !!detectedCode && allowedCode === detectedCode;
	});
};
