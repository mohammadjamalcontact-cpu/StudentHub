import { defineRouting } from "next-intl/routing";
import { appLocales } from "./locales";

export const routing = defineRouting({
  locales: appLocales,
  defaultLocale: "en",
  localePrefix: "always",
  localeDetection: true
});
