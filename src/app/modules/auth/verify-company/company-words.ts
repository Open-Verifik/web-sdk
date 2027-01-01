import { ANY_COUNTRY } from "./company-flow";

/** The app's own language ids, as the browser knows them. */
const LOCALES: Record<string, string> = { br: "pt-BR", cn: "zh-CN", in: "hi", kr: "ko", ph: "fil" };

export const localeOf = (language: string): string => LOCALES[language] || language;

/** "2019-03-14" as people write it. Anything else stays as it came. */
export const longDate = (text: string, language: string): string => {
	const [, year, month, day] = (text.match(/^(\d{4})-(\d{2})-(\d{2})$/) || []).map(Number);
	const date = new Date(Date.UTC(year, month - 1, day));

	if (!year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return text;

	return new Intl.DateTimeFormat(localeOf(language), { dateStyle: "long", timeZone: "UTC" }).format(date);
};

export const nameOfCountry = (code: string, language: string): string => {
	if (!code || code === ANY_COUNTRY) return "";

	return new Intl.DisplayNames([localeOf(language)], { type: "region" }).of(code) || code;
};
