import type { MetadataRoute } from "next";
import { SITE_URL } from "@/i18n/site";

/* Les démos restent accessibles aux robots : ils doivent pouvoir y lire le noindex. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
