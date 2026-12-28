import { ANY_COUNTRY } from "./company-flow";

/** The app's own language ids, as the browser knows them. */
const LOCALES: Record<string, string> = { br: "pt-BR", cn: "zh-CN", in: "hi", kr: "ko", ph: "fil" };

export const localeOf = (language: string): string => LOCALES[language] || language;

export const nameOfCountry = (code: string, language: string): string => {
	if (!code || code === ANY_COUNTRY) return "";

	return new Intl.DisplayNames([localeOf(language)], { type: "region" }).of(code) || code;
};
