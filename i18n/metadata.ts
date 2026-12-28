import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { languageUrls, PATHS, SITE_URL, TRADES, type PageKey } from "./site";

/* Pages qui ont leur propre image de partage dans public/og. */
const WITH_IMAGE: PageKey[] = ["home", "dev", "ugc", "portfolio", ...TRADES];

/** Métadonnées d'une page : textes de la section "meta" de messages/*.json, adresses et partage. */
export async function pageMetadata(page: PageKey): Promise<Metadata> {
  const t = await getTranslations("meta");
  const locale = await getLocale();
  const title = t(`${page}.title`);
  const description = t(`${page}.description`);
  const url = `${SITE_URL}/${locale}${PATHS[page]}`;
  const image = WITH_IMAGE.includes(page) ? page : "home";

  return {
    metadataBase: new URL(SITE_URL),
    title,
    description,
    alternates: { canonical: url, languages: languageUrls(PATHS[page]) },
    openGraph: {
      type: "website",
      siteName: "SkaleFlow",
      locale: locale === "fr" ? "fr_FR" : "en_US",
      title,
      description,
      url,
      images: [{ url: `/og/${image}-${locale}.jpg`, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image" },
  };
}
