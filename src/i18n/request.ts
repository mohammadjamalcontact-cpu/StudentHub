import { getRequestConfig } from "next-intl/server";
import { hasLocale } from "next-intl";
import { routing } from "./routing";
import type { AppLocale } from "./locales";

import en from "../../messages/en.json";
import ar from "../../messages/ar.json";

const messageCatalog = { en, ar } satisfies Record<AppLocale, typeof en>;

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;
  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  // Published locales must pass the full key-parity check. Do not silently
  // substitute English for missing educational or interface translations.
  return {
    locale,
    messages: messageCatalog[locale as AppLocale]
  };
});
