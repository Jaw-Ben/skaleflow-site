"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Image from "next/image";
import { VideoVisual, WebVisual } from "@/components/Visuals";

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function StartPage() {
  const t = useTranslations("start");
  const f = useTranslations("footer");
  const locale = useLocale();
  const otherLocale = locale === "fr" ? "en" : "fr";

  const cards = [
    { key: "ugc", href: `/${locale}/ugc`, Visual: VideoVisual },
    { key: "dev", href: `/${locale}/dev`, Visual: WebVisual },
  ] as const;

  return (
    <div className="min-h-screen flex flex-col bg-band">
      <header className="bg-ink text-white">
        <div className="max-w-6xl w-full mx-auto flex items-center justify-between px-6 py-6">
        <Image
          src="/logo/skaleflow-logo-white.png"
          alt="SkaleFlow"
          width={140}
          height={40}
          priority
        />
        <Link
          href={`/${otherLocale}`}
          className="text-[15px] font-bold hover:text-primary transition-colors uppercase"
        >
          {otherLocale}
        </Link>
        </div>
      </header>

      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="flex-1 flex flex-col justify-center max-w-6xl w-full mx-auto px-6 py-16"
      >
        <motion.h1
          variants={item}
          className="text-4xl md:text-6xl font-bold max-w-3xl leading-[1.1] text-wrap"
        >
          {t("title")}
        </motion.h1>

        <motion.p variants={item} className="mt-6 text-lg text-text-muted max-w-xl">
          {t("subtitle")}
        </motion.p>

        <div className="mt-12 grid md:grid-cols-2 gap-6">
          {cards.map((card) => (
            <motion.div key={card.key} variants={item} className="h-full">
              <Link
                href={card.href}
                className="group h-full rounded-2xl overflow-hidden flex flex-col bg-surface border border-line hover:border-primary transition-colors"
              >
                <div className="bg-panel overflow-hidden">
                  <card.Visual className="w-full h-56" />
                </div>
                <div className="p-7 md:p-8 flex flex-col flex-1">
                <h2 className="text-2xl font-bold mb-3">{t(`${card.key}.title`)}</h2>
                <p className="text-text-muted leading-relaxed mb-8 flex-1">
                  {t(`${card.key}.description`)}
                </p>
                <span className="text-accent font-bold">
                  {t(`${card.key}.cta`)}{" "}
                  <span className="inline-block transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <footer className="bg-ink py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/75">
          <span>
            © {new Date().getFullYear()} SkaleFlow. {f("rights")}
          </span>
          <div className="flex gap-6">
            <Link href={`/${locale}/privacy`} className="hover:text-primary transition-colors">
              {f("privacyLink")}
            </Link>
            <Link href={`/${locale}/legal`} className="hover:text-primary transition-colors">
              {f("legalLink")}
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
