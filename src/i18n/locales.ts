/**
 * Locale registry. A locale is published only after its messages, direction
 * metadata, visual review, and translation checks have passed.
 */
export const localeRegistry = {
  en: {
    nativeName: "English",
    englishName: "English",
    direction: "ltr",
    status: "published"
  },
  ar: {
    nativeName: "العربية",
    englishName: "Arabic",
    direction: "rtl",
    status: "published"
  }
} as const;

export type AppLocale = keyof typeof localeRegistry;
export const appLocales = Object.keys(localeRegistry) as AppLocale[];

export function isAppLocale(value: string): value is AppLocale {
  return Object.prototype.hasOwnProperty.call(localeRegistry, value);
}

export function getLocaleDirection(locale: string): "ltr" | "rtl" {
  return isAppLocale(locale) ? localeRegistry[locale].direction : "ltr";
}
