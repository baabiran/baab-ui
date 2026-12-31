import { useState, useCallback } from "react";

export type BaabLocale = "fa" | "en";

export interface LocalizationSettings {
  locale: BaabLocale;
  direction: "rtl" | "ltr";
  digits: "fa" | "en";
  calendar: "jalali" | "gregorian";
}

export function defaultSettings(locale: BaabLocale): LocalizationSettings {
  return locale === "fa"
    ? { locale: "fa", direction: "rtl", digits: "fa", calendar: "jalali" }
    : { locale: "en", direction: "ltr", digits: "en", calendar: "gregorian" };
}

export function formatDigits(value: string | number, digits: "fa" | "en"): string {
  const s = String(value);
  if (digits === "en") return toEnglishDigits(s);
  return toEnglishDigits(s).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

/** Converts Persian (۰-۹) and Arabic (٠-٩) digits to ASCII digits. */
export function toEnglishDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (d) => {
    const code = d.charCodeAt(0);
    return String(code - (code >= 0x06f0 ? 0x06f0 : 0x0660));
  });
}

/** Makes Persian and Arabic spellings of the same text compare equal. */
export function normalizeSearchText(value: string): string {
  return toEnglishDigits(value).replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\u200c/g, " ").toLowerCase().trim();
}

export function useLocalization(initial: BaabLocale = "fa") {
  const [settings, setSettings] = useState<LocalizationSettings>(defaultSettings(initial));
  const setLocale = useCallback((locale: BaabLocale) => {
    setSettings(defaultSettings(locale));
  }, []);
  return { settings, setLocale };
}
