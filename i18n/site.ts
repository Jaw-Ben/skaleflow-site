import { routing } from "./routing";

export const SITE_URL = "https://skaleflow.co";

/** Chemin de chaque page indexable, sans la langue. */
export const PATHS = {
  home: "",
  dev: "/dev",
  ugc: "/ugc",
  portfolio: "/portfolio",
  privacy: "/privacy",
  legal: "/legal",
} as const;

export type PageKey = keyof typeof PATHS;

/** Adresse d'un même chemin dans chaque langue. */
export const languageUrls = (path: string) => ({
  ...Object.fromEntries(routing.locales.map((locale) => [locale, `${SITE_URL}/${locale}${path}`])),
  "x-default": `${SITE_URL}/${routing.defaultLocale}${path}`,
});
