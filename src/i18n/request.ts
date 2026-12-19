import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
import type { AppLocale } from "./locales";

import en from "../../messages/en.json";
import ar from "../../messages/ar.json";

const messageCatalog = { en, ar } satisfies Record<AppLocale, typeof en>;
type MessageObject = Record<string, unknown>;

function deepMerge(base: MessageObject, override: MessageObject): MessageObject {
  const result: MessageObject = { ...base };

  for (const [key, value] of Object.entries(override)) {
    const baseValue = result[key];
    if (
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(value) &&
      baseValue !== null &&
      typeof baseValue === "object" &&
      !Array.isArray(baseValue)
    ) {
      result[key] = deepMerge(baseValue as MessageObject, value as MessageObject);
    } else {
      result[key] = value;
    }
  }

  return result;
}

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const localeMessages = messageCatalog[locale as AppLocale] as MessageObject;

  return {
    locale,
    messages: locale === routing.defaultLocale
      ? localeMessages
      : deepMerge(en as MessageObject, localeMessages)
  };
});
