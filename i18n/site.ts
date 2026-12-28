import { routing } from "./routing";

export const SITE_URL = "https://skaleflow.co";

/** Chemin de chaque page indexable, sans la langue. */
export const PATHS = {
  home: "",
  dev: "/dev",
  ugc: "/ugc",
  portfolio: "/portfolio",
  restaurant: "/creation-site-restaurant",
  salon: "/creation-site-salon-de-coiffure",
  boutique: "/creation-boutique-en-ligne",
  garage: "/creation-site-garage",
  privacy: "/privacy",
  legal: "/legal",
} as const;

export type PageKey = keyof typeof PATHS;

/** Pages par métier, dans l'ordre d'affichage. Mêmes noms que les démos du portfolio. */
export const TRADES = ["restaurant", "salon", "boutique", "garage"] as const satisfies readonly PageKey[];

export type Trade = (typeof TRADES)[number];

/** Adresse d'un même chemin dans chaque langue. */
export const languageUrls = (path: string) => ({
  ...Object.fromEntries(routing.locales.map((locale) => [locale, `${SITE_URL}/${locale}${path}`])),
  "x-default": `${SITE_URL}/${routing.defaultLocale}${path}`,
});
