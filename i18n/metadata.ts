import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

type PageKey = "home" | "ugc" | "dev" | "portfolio" | "privacy" | "legal";

/** Titre et description d'une page, lus dans la section "meta" de messages/*.json. */
export async function pageMetadata(page: PageKey): Promise<Metadata> {
  const t = await getTranslations("meta");

  return {
    title: t(`${page}.title`),
    description: t(`${page}.description`),
  };
}
