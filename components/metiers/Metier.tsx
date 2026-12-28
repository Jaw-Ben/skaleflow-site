"use client";

import { motion, MotionConfig } from "framer-motion";
import { useLocale, useTranslations } from "next-intl";
import { CheckIcon, CTA, Eyebrow, Footer, PlusBadge, type OfferStep } from "@/components/Landing";
import Navbar from "@/components/Navbar";
import PillLink from "@/components/PillLink";
import { container, item, reveal } from "@/components/motion";
import { PROJECTS } from "@/components/portfolio/projects";
import ProjectShot from "@/components/portfolio/ProjectShot";
import type { Trade } from "@/i18n/site";

type Block = { title: string; description: string };
type Option = Block & { points: string[] };
type Question = { question: string; answer: string };
type Offer = { title: string; price: string; description: string };

const heading = "mt-5 text-4xl md:text-6xl font-semibold leading-[1.05]";

/** Page « Création de site pour… » : textes propres au métier dans metiers.{trade}, démo du portfolio associée. */
export default function Metier({ trade }: { trade: Trade }) {
  const t = useTranslations(`metiers.${trade}`);
  const tCommon = useTranslations("metiers");
  const tPortfolio = useTranslations("portfolio");
  const tDev = useTranslations("devpage.services");
  const locale = useLocale();

  const tint = PROJECTS.find(({ slug }) => slug === trade)!.tint;
  const demo = `/${locale}/portfolio/${trade}`;
  const needs = t.raw("needs.items") as Block[];
  const features = tPortfolio.raw(`projects.${trade}.features`) as string[];
  // Ordre des offres de /dev : site vitrine, boutique en ligne, puis les deux maintenances.
  const [website, shop, ...followUp] = tDev.raw("offers") as Offer[];
  const creation = trade === "boutique" ? shop : website;
  const [creationStep, followUpStep] = tDev.raw("steps") as OfferStep[];
  const options = t.has("options") ? (t.raw("options.items") as Option[]) : [];
  const questions = t.raw("faq.items") as Question[];

  return (
    <MotionConfig reducedMotion="user">
      <Navbar home="dev" />

      <section className="hero-sky overflow-hidden">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-7xl mx-auto px-6 pt-32 md:pt-40 pb-16 md:pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center"
        >
          <div>
            <motion.div variants={item}>
              <Eyebrow>{t("hero.badge")}</Eyebrow>
            </motion.div>
            <motion.h1
              variants={item}
              className="mt-6 text-[2.75rem] sm:text-6xl xl:text-[4.25rem] font-semibold leading-[1.02]"
            >
              {t("hero.titleBefore")} <span className="text-primary">{t("hero.titleHighlight")}</span>
            </motion.h1>
            <motion.p variants={item} className="mt-7 max-w-xl text-lg md:text-xl text-text-muted leading-relaxed">
              {t("hero.description")}
            </motion.p>
            <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row gap-3">
              <PillLink href="#contact">{tCommon("book")}</PillLink>
              <PillLink href={demo} tone="outline" arrow={false} className="justify-center">
                {tCommon("tryDemo")}
              </PillLink>
            </motion.div>
          </div>

          <motion.figure variants={item}>
            <ProjectShot slug={trade} tint={tint} sizes="(min-width: 1024px) 580px, 90vw" />
            <figcaption className="mt-4 text-sm text-text-muted">{t("hero.caption")}</figcaption>
          </motion.figure>
        </motion.div>
      </section>

      <motion.section {...reveal} className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <motion.div variants={item}>
          <Eyebrow>{t("needs.badge")}</Eyebrow>
          <h2 className={`${heading} max-w-4xl`}>{t("needs.title")}</h2>
          <p className="mt-6 max-w-2xl text-lg text-text-muted leading-relaxed">{t("needs.intro")}</p>
        </motion.div>
        <div className="mt-12 md:mt-16 grid sm:grid-cols-2 gap-5">
          {needs.map(({ title, description }) => (
            <motion.div key={title} variants={item} className="rounded-4xl bg-band p-7 md:p-9">
              <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 text-lg text-text-muted leading-relaxed">{description}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {options.length > 0 && (
        <motion.section {...reveal} className="max-w-7xl mx-auto px-6 pb-20 md:pb-28">
          <motion.div variants={item}>
            <Eyebrow>{t("options.badge")}</Eyebrow>
            <h2 className={heading}>{t("options.title")}</h2>
            <p className="mt-6 max-w-2xl text-lg text-text-muted leading-relaxed">{t("options.intro")}</p>
          </motion.div>
          <div className="mt-12 grid lg:grid-cols-2 gap-5">
            {options.map(({ title, description, points }) => (
              <motion.div
                key={title}
                variants={item}
                className="rounded-4xl border border-line bg-surface p-7 md:p-9"
              >
                <h3 className="text-3xl font-semibold tracking-tight">{title}</h3>
                <p className="mt-3 text-lg text-text-muted leading-relaxed">{description}</p>
                <ul className="mt-7 space-y-3.5 border-t border-line pt-7">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <CheckIcon className="text-primary" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>
      )}

      <section className="px-3 sm:px-5">
        <div className="max-w-[84rem] mx-auto rounded-[2.5rem] glow-ink text-white">
          <motion.div
            {...reveal}
            className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-end"
          >
            <motion.div variants={item}>
              <Eyebrow dark>{tPortfolio("demoLabel")}</Eyebrow>
              <h2 className={heading}>{t("demo.title")}</h2>
              <p className="mt-6 text-lg text-white/70 leading-relaxed">{t("demo.description")}</p>
            </motion.div>
            <motion.div variants={item}>
              <ul className="space-y-4 text-lg">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 border-t border-white/20 pt-4">
                    <CheckIcon className="mt-1.5 text-primary-soft" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <PillLink href={demo} tone="white" className="mt-9">
                {tPortfolio("open")}
              </PillLink>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <motion.section {...reveal} className="max-w-7xl mx-auto px-6 pt-20 md:pt-28">
        <motion.div variants={item} className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <Eyebrow>{tCommon("pricesBadge")}</Eyebrow>
            <h2 className={heading}>{t("pricesTitle")}</h2>
          </div>
          <PillLink href={`/${locale}/dev#services`} tone="outline">
            {tCommon("allOffers")}
          </PillLink>
        </motion.div>
        <div className="mt-12 grid items-center gap-5 lg:grid-cols-[1fr_auto_2fr]">
          <PriceGroup label={creationStep.label} offers={[creation]} />
          <PlusBadge className="mx-auto lg:mt-9" />
          <PriceGroup label={`${followUpStep.label} · ${followUpStep.note}`} offers={followUp} />
        </div>
      </motion.section>

      <motion.section
        {...reveal}
        className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-[1fr_1.45fr] gap-10 lg:gap-14"
      >
        <motion.div variants={item}>
          <Eyebrow>{tCommon("faqBadge")}</Eyebrow>
          <h2 className="mt-5 text-4xl md:text-5xl font-semibold leading-[1.05]">{t("faq.title")}</h2>
        </motion.div>
        <motion.div variants={item} className="border-b border-line">
          {questions.map(({ question, answer }) => (
            <details key={question} className="group border-t border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-semibold tracking-tight [&::-webkit-details-marker]:hidden">
                {question}
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-panel text-primary transition-transform group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-2xl pb-7 text-lg text-text-muted leading-relaxed">{answer}</p>
            </details>
          ))}
        </motion.div>
      </motion.section>

      <CTA namespace={`metiers.${trade}.cta`} />
      <Footer variant="dev" />
    </MotionConfig>
  );
}

function PriceGroup({ label, offers }: { label: string; offers: Offer[] }) {
  return (
    <motion.div variants={item} className="flex h-full flex-col">
      <p className="mb-4 text-sm font-medium text-text-muted">{label}</p>
      <div className={`grid flex-1 gap-5 ${offers.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {offers.map(({ title, price, description }) => (
          <div key={title} className="rounded-4xl border border-line bg-surface p-7">
            <h3 className="font-medium text-primary">{title}</h3>
            <p className="mt-3 text-[1.625rem] xl:text-[2rem] font-semibold leading-none tracking-tighter">{price}</p>
            <p className="mt-5 text-text-muted leading-relaxed">{description}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
