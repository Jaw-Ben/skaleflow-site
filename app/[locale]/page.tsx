"use client";

import { motion, MotionConfig, type Variants } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { ArrowIcon } from "@/components/PillLink";
import { GlossMark, VideoVisual, WebVisual } from "@/components/Visuals";

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function StartPage() {
  const t = useTranslations("start");
  const f = useTranslations("footer");
  const n = useTranslations("nav");
  const locale = useLocale();

  const cards = [
    { key: "ugc", href: `/${locale}/ugc`, Visual: VideoVisual },
    { key: "dev", href: `/${locale}/dev`, Visual: WebVisual },
  ] as const;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col hero-sky">
        <Navbar />

        <motion.section
          variants={container}
          initial="hidden"
          animate="show"
          className="flex-1 max-w-7xl w-full mx-auto px-6 pt-32 md:pt-36 pb-20"
        >
          <div className="grid grid-cols-[1fr_auto] items-center gap-6">
            <div>
              <motion.h1
                variants={item}
                className="text-[2.6rem] sm:text-6xl lg:text-7xl xl:text-[4.75rem] font-semibold max-w-4xl leading-[1.02] text-wrap"
              >
                {t("title")}
              </motion.h1>

              <motion.p variants={item} className="mt-6 text-lg md:text-xl text-text-muted">
                {t("subtitle")}
              </motion.p>
            </div>

            <motion.div variants={item} className="hidden md:block">
              <GlossMark className="w-52 lg:w-72 h-auto drop-shadow-[0_24px_40px_rgb(43_70_240/0.4)]" />
            </motion.div>
          </div>

          <div className="mt-14 grid md:grid-cols-2 gap-5">
            {cards.map((card) => (
              <motion.div key={card.key} variants={item} className="h-full">
                <Link
                  href={card.href}
                  className="group h-full rounded-4xl p-3 flex flex-col bg-surface border border-line shadow-[0_20px_50px_-30px_rgb(12_19_48/0.35)] hover:border-primary transition-colors"
                >
                  <div className="rounded-3xl bg-linear-to-br from-panel to-band overflow-hidden">
                    <card.Visual className="w-full h-64 lg:h-80 py-4 transition-transform duration-500 group-hover:scale-[1.03]" />
                  </div>
                  <div className="p-5 md:p-6 flex items-end justify-between gap-6 flex-1">
                    <div className="self-start">
                      <h2 className="text-2xl md:text-3xl font-semibold">{t(`${card.key}.title`)}</h2>
                      <p className="mt-3 text-text-muted leading-relaxed">
                        {t(`${card.key}.description`)}
                      </p>
                      <span className="mt-5 inline-block font-medium text-primary">
                        {t(`${card.key}.cta`)}
                      </span>
                    </div>
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-panel text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                      <ArrowIcon />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <footer className="bg-bg border-t border-line py-8">
          <div className="max-w-7xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-text-muted">
            <span>
              © {new Date().getFullYear()} SkaleFlow. {f("rights")}
            </span>
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              <Link href={`/${locale}/portfolio`} className="hover:text-primary transition-colors">
                {n("portfolio")}
              </Link>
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
    </MotionConfig>
  );
}
