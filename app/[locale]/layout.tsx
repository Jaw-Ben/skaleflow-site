import { Geist } from "next/font/google";
import { NextIntlClientProvider } from "next-intl";
import { getMessages } from "next-intl/server";
import { pageMetadata } from "@/i18n/metadata";
import { routing } from "@/i18n/routing";
import { SITE_URL } from "@/i18n/site";
import { notFound } from "next/navigation";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist",
});

/** Présente SkaleFlow aux moteurs de recherche (schema.org). */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "SkaleFlow",
      url: SITE_URL,
      logo: `${SITE_URL}/logo/SkaleFlow_icon.png`,
      email: "jawed@skaleflow.net",
      sameAs: [
        "https://instagram.com/skaleflow.co",
        "https://www.linkedin.com/company/skaleflow/",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: "SkaleFlow",
      url: SITE_URL,
      inLanguage: routing.locales,
      publisher: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

// Valeurs par défaut, et celles de la page d'accueil (composant client).
export const generateMetadata = () => pageMetadata("home");

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "fr" | "en")) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={geist.variable}
    >
      <body className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
        <NextIntlClientProvider messages={messages}>
          <main>{children}</main>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}