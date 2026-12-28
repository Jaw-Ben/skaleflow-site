"use client";

import { motion, MotionConfig } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { CheckIcon, CTA, Eyebrow, Footer } from "@/components/Landing";
import Navbar from "@/components/Navbar";
import PillLink from "@/components/PillLink";
import { container, item, reveal } from "@/components/motion";
import { PATHS } from "@/i18n/site";
import { PROJECTS } from "./projects";
import ProjectShot from "./ProjectShot";

export default function Portfolio() {
  const t = useTranslations("portfolio");
  const tMetiers = useTranslations("metiers");
  const locale = useLocale();

  return (
    <MotionConfig reducedMotion="user">
      <Navbar home="dev" />

      <section className="hero-sky">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-7xl mx-auto px-6 pt-32 md:pt-40 pb-16 md:pb-20"
        >
          <motion.div variants={item}>
            <Eyebrow>{t("badge")}</Eyebrow>
          </motion.div>
          <motion.h1
            variants={item}
            className="mt-6 max-w-5xl text-[2.75rem] sm:text-6xl xl:text-[4.75rem] font-semibold leading-[1.02]"
          >
            {t("title")}
          </motion.h1>
          <motion.p variants={item} className="mt-7 max-w-2xl text-lg md:text-xl text-text-muted leading-relaxed">
            {t("intro")}
          </motion.p>
        </motion.div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-20 md:pb-28 space-y-20 md:space-y-28">
        {PROJECTS.map(({ slug, tint }, i) => {
          const features = t.raw(`projects.${slug}.features`) as string[];

          return (
            <motion.article
              key={slug}
              id={slug}
              {...reveal}
              className={`grid gap-8 lg:gap-14 items-center ${
                i % 2 ? "lg:grid-cols-[1fr_1.45fr]" : "lg:grid-cols-[1.45fr_1fr]"
              }`}
            >
              <motion.div variants={item} className={i % 2 ? "lg:order-last" : ""}>
                <ProjectShot slug={slug} tint={tint} sizes="(min-width: 1024px) 680px, 90vw" />
              </motion.div>

              <motion.div variants={item}>
                <p className="flex flex-wrap items-center gap-3 text-sm font-medium">
                  <span className="text-primary">{t(`projects.${slug}.sector`)}</span>
                  <span className="rounded-full border border-line px-3 py-1 text-text-muted">{t("demoLabel")}</span>
                </p>
                <h2 className="mt-4 text-4xl md:text-5xl font-semibold">{t(`projects.${slug}.name`)}</h2>
                <p className="mt-5 text-lg text-text-muted leading-relaxed">{t(`projects.${slug}.description`)}</p>

                <h3 className="mt-8 font-semibold">{t("featuresLabel")}</h3>
                <ul className="mt-4 space-y-3">
                  {features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckIcon className="text-primary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-9 flex flex-col items-stretch sm:items-start gap-3">
                  <PillLink href={`/${locale}${PATHS[slug]}`}>{tMetiers(`${slug}.link`)}</PillLink>
                  <PillLink href={`/${locale}/portfolio/${slug}`} tone="outline">
                    {t("open")}
                  </PillLink>
                </div>
              </motion.div>
            </motion.article>
          );
        })}
      </div>

      <CTA namespace="portfolio.cta" />
      <Footer variant="dev" />
    </MotionConfig>
  );
}
