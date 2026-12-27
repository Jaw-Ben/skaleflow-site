import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en"],
  defaultLocale: "fr",
  // Les liens hreflang sont dans les métadonnées de chaque page (i18n/metadata.ts).
  alternateLinks: false,
});