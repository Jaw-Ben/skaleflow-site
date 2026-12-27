import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { languageUrls, PATHS, SITE_URL } from "@/i18n/site";

/* Les démos du portfolio n'y figurent pas : elles sont en noindex. */
export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PATHS).flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: { languages: languageUrls(path) },
    })),
  );
}
