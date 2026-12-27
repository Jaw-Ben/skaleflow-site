"use client";

import { motion, MotionConfig } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { container, item, reveal } from "@/components/motion";
import PillLink, { ArrowIcon } from "@/components/PillLink";
import { PROJECTS } from "@/components/portfolio/projects";
import ProjectShot from "@/components/portfolio/ProjectShot";
import { GlossMark, VideoVisual, WebVisual } from "@/components/Visuals";

type Variant = "ugc" | "dev";
type SectionProps = { variant: Variant };

const ns = (variant: Variant, section: string) =>
  variant === "dev" ? `devpage.${section}` : section;

const heading = "text-4xl md:text-6xl font-semibold leading-[1.05]";

export function Eyebrow({ children, dark = false }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 text-sm font-medium ${
        dark ? "text-primary-soft" : "text-primary"
      }`}
    >
      <span className="size-2 rounded-full bg-current" aria-hidden="true" />
      {children}
    </span>
  );
}

export default function Landing({ variant }: SectionProps) {
  return (
    <MotionConfig reducedMotion="user">
      <Hero variant={variant} />
      <About variant={variant} />
      <Services variant={variant} />
      {variant === "dev" && <Work />}
      <Methode variant={variant} />
      <CTA namespace={ns(variant, "cta")} />
      <Footer variant={variant} />
    </MotionConfig>
  );
}

function Hero({ variant }: SectionProps) {
  const t = useTranslations(ns(variant, "hero"));
  const Visual = variant === "dev" ? WebVisual : VideoVisual;

  return (
    <section className="hero-sky overflow-hidden">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-7xl mx-auto px-6 pt-32 md:pt-40 pb-16 md:pb-24 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-8 items-center"
      >
        <div>
          <motion.div variants={item}>
            <Eyebrow>{t("badge")}</Eyebrow>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 text-[2.75rem] sm:text-6xl xl:text-[4.6rem] font-semibold leading-[1.02]"
          >
            {t("titleBefore")}{" "}
            <span className="text-primary">{t("titleHighlight")}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 text-lg md:text-xl text-text-muted leading-relaxed max-w-xl"
          >
            {t("description")}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row gap-3">
            <PillLink href="#contact">{t("ctaPrimary")}</PillLink>
            <PillLink href="#services" tone="outline" arrow={false} className="justify-center">
              {t("ctaSecondary")}
            </PillLink>
          </motion.div>
        </div>

        <motion.div variants={item} className="lg:-mr-10">
          <Visual className="w-full h-auto overflow-visible" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function About({ variant }: SectionProps) {
  const t = useTranslations(ns(variant, "about"));
  const card = "rounded-4xl p-7 md:p-9";

  return (
    <motion.section id="about" {...reveal} className="max-w-7xl mx-auto px-6 py-20 md:py-28">
      <motion.div variants={item}>
        <Eyebrow>{t("badge")}</Eyebrow>
        <h2 className={`${heading} mt-5 max-w-4xl`}>{t("title")}</h2>
      </motion.div>

      <div className="mt-12 md:mt-16 grid lg:grid-cols-3 gap-5">
        <motion.p
          variants={item}
          className={`${card} glow-blue text-white text-2xl md:text-[1.75rem] font-medium leading-snug tracking-tight lg:min-h-80 flex items-end`}
        >
          <span>
            {t("introBefore")} {t("introHighlight")}.
          </span>
        </motion.p>
        <motion.p
          variants={item}
          className={`${card} bg-band text-lg text-text-muted leading-relaxed flex items-end`}
        >
          {t("paragraph1")}
        </motion.p>
        <motion.p
          variants={item}
          className={`${card} bg-band text-lg text-text-muted leading-relaxed flex items-end`}
        >
          {t("paragraph2")}
        </motion.p>
      </div>
    </motion.section>
  );
}

/** Aperçu du portfolio, sur la page Développement Web. */
function Work() {
  const t = useTranslations("portfolio");
  const locale = useLocale();

  return (
    <motion.section id="portfolio" {...reveal} className="max-w-7xl mx-auto px-6 pt-20 md:pt-28">
      <motion.div variants={item} className="flex flex-wrap items-end justify-between gap-8">
        <div className="max-w-3xl">
          <Eyebrow>{t("badge")}</Eyebrow>
          <h2 className={`${heading} mt-5`}>{t("title")}</h2>
          <p className="mt-6 text-lg text-text-muted leading-relaxed">{t("intro")}</p>
        </div>
        <PillLink href={`/${locale}/portfolio`} tone="outline">
          {t("all")}
        </PillLink>
      </motion.div>

      <div className="mt-12 md:mt-16 grid md:grid-cols-2 gap-x-5 gap-y-10">
        {PROJECTS.map(({ slug, tint }) => (
          <motion.div key={slug} variants={item}>
            <Link href={`/${locale}/portfolio/${slug}`} className="group block">
              <ProjectShot slug={slug} tint={tint} sizes="(min-width: 768px) 560px, 90vw" />
              <div className="mt-5 flex items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold tracking-tight">{t(`projects.${slug}.sector`)}</h3>
                  <p className="mt-1 text-text-muted">
                    {t(`projects.${slug}.short`)} · {t("demoLabel")}
                  </p>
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
  );
}

type Step = {
  number: string;
  title: string;
  description: string;
};

function Methode({ variant }: SectionProps) {
  const t = useTranslations(ns(variant, "methode"));
  const steps = t.raw("steps") as Step[];

  return (
    <section id="methode" className="px-3 sm:px-5 pt-20 md:pt-28">
      <div className="max-w-[84rem] mx-auto rounded-[2.5rem] glow-ink text-white">
        <motion.div {...reveal} className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
          <motion.div variants={item}>
            <Eyebrow dark>{t("badge")}</Eyebrow>
            <h2 className={`${heading} mt-5`}>{t("title")}</h2>
          </motion.div>

          <ol className="mt-12 md:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-10">
            {steps.map((step) => (
              <motion.li key={step.number} variants={item} className="border-t border-white/20 pt-6">
                <span className="text-5xl font-medium tracking-tighter text-primary-soft">
                  {step.number}
                </span>
                <h3 className="mt-6 text-xl font-semibold tracking-tight">{step.title}</h3>
                <p className="mt-3 text-white/70 leading-relaxed">{step.description}</p>
              </motion.li>
            ))}
          </ol>
        </motion.div>
      </div>
    </section>
  );
}

type Offer = {
  tier: string;
  title: string;
  price: string;
  period?: string;
  description?: string;
  features: string[];
  cta: string;
};

function Services({ variant }: SectionProps) {
  const t = useTranslations(ns(variant, "services"));
  const offers = t.raw("offers") as Offer[];
  const compact = offers.length > 3;

  return (
    <section id="services" className="bg-band">
      <motion.div {...reveal} className="max-w-7xl mx-auto px-6 py-20 md:py-28">
        <motion.div variants={item} className="mb-12 md:mb-16">
          <Eyebrow>{t("badge")}</Eyebrow>
          <h2 className={`${heading} mt-5 max-w-4xl`}>{t("title")}</h2>
          {t.has("intro") && (
            <p className="mt-6 text-lg text-text-muted leading-relaxed max-w-2xl">{t("intro")}</p>
          )}
        </motion.div>

        <div
          className={`grid items-stretch gap-5 ${
            compact ? "sm:grid-cols-2 xl:grid-cols-4" : "lg:grid-cols-3"
          }`}
        >
          {offers.map((offer, i) => {
            const highlighted = i === 1;
            const muted = highlighted ? "text-white/85" : "text-text-muted";

            return (
              <motion.div
                key={offer.title}
                variants={item}
                className={`rounded-4xl ${compact ? "p-6" : "p-7 xl:p-8"} flex flex-col ${
                  highlighted
                    ? "glow-blue text-white shadow-[0_30px_60px_-25px_rgb(43_70_240/0.7)]"
                    : "bg-surface border border-line"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 min-h-7">
                  <span className={`text-sm font-medium ${highlighted ? "text-white" : "text-primary"}`}>
                    {offer.tier}
                  </span>
                  {highlighted && (
                    <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-primary">
                      {t("recommendedBadge")}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{offer.title}</h3>
                {offer.description && (
                  <p className={`mt-3 leading-relaxed ${muted}`}>{offer.description}</p>
                )}
                <p
                  className={`mt-7 leading-none font-semibold tracking-tighter ${
                    compact ? "text-4xl md:text-[2.75rem]" : "text-[1.625rem] sm:text-4xl lg:text-[1.625rem] xl:text-[2rem]"
                  }`}
                >
                  {offer.price}
                  {offer.period && (
                    <span className={`block mt-2.5 text-sm font-normal tracking-normal ${muted}`}>
                      {offer.period}
                    </span>
                  )}
                </p>

                <ul
                  className={`mt-7 pt-7 border-t space-y-3.5 mb-9 flex-1 ${
                    highlighted ? "border-white/25" : "border-line"
                  }`}
                >
                  {offer.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <CheckIcon className={highlighted ? "text-white" : "text-primary"} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <PillLink href="#contact" tone={highlighted ? "white" : "outline"}>
                  {offer.cta}
                </PillLink>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

export function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`mt-0.5 shrink-0 ${className}`}>
      <path d="M4 9.5l3.5 3.5L14 5.5" />
    </svg>
  );
}

export function CTA({ namespace }: { namespace: string }) {
  const t = useTranslations(namespace);

  return (
    <section id="contact" className="px-3 sm:px-5 py-5">
      <div className="relative max-w-[84rem] mx-auto rounded-[2.5rem] glow-blue text-white overflow-hidden">
        <GlossMark className="absolute hidden md:block -right-6 -bottom-10 w-[38%] max-w-md h-auto" />
        <motion.div {...reveal} className="relative max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-28">
          <motion.h2
            variants={item}
            className="text-5xl md:text-7xl font-semibold leading-[1.02] md:max-w-[62%]"
          >
            {t("title")}
          </motion.h2>
          <motion.p
            variants={item}
            className="mt-6 text-lg md:text-xl text-white/85 leading-relaxed max-w-lg"
          >
            {t("description")}
          </motion.p>
          <motion.div variants={item} className="mt-10">
            <PillLink
              tone="white"
              href="https://calendly.com/jawed-bensaih-skaleflow/entretien-de-decouverte"
              target="_blank"
              rel="noopener noreferrer"
              className="text-lg"
            >
              {t("button")}
            </PillLink>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function Footer({ variant }: SectionProps) {
  const t = useTranslations("footer");
  const tStart = useTranslations("start");
  const tNav = useTranslations("nav");
  const locale = useLocale();
  const link = "hover:text-primary transition-colors";

  return (
    <footer className="bg-bg py-8">
      <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row justify-between items-center gap-4 text-sm text-text-muted">
        <span>
          © {new Date().getFullYear()} SkaleFlow. {t("rights")}
        </span>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {variant === "dev" && (
            <Link href={`/${locale}`} className={link}>
              {tStart("back")}
            </Link>
          )}
          <Link href={`/${locale}/portfolio`} className={link}>
            {tNav("portfolio")}
          </Link>
          <Link href={`/${locale}/privacy`} className={link}>
            {t("privacyLink")}
          </Link>
          <Link href={`/${locale}/legal`} className={link}>
            {t("legalLink")}
          </Link>
          <a href={`mailto:${t("email")}`} className={link}>
            {t("email")}
          </a>
          <a
            href="https://instagram.com/skaleflow.co"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            Instagram
          </a>
          <a
            href="https://www.linkedin.com/company/skaleflow/"
            target="_blank"
            rel="noopener noreferrer"
            className={link}
          >
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
