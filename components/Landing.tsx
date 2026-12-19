"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import Link from "next/link";
import { VideoVisual, WebVisual } from "@/components/Visuals";

type Variant = "ugc" | "dev";
type SectionProps = { variant: Variant };

const ns = (variant: Variant, section: string) =>
  variant === "dev" ? `devpage.${section}` : section;

const container: Variants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const reveal = {
  variants: container,
  initial: "hidden",
  whileInView: "show",
  viewport: { once: true, amount: 0.15 },
} as const;

const eyebrow = "text-sm font-bold uppercase tracking-wide";
const heading = "text-3xl md:text-5xl font-bold leading-[1.12]";
const button =
  "inline-block text-center font-bold px-7 py-3.5 rounded-xl border transition-colors";
const buttonPrimary = `${button} bg-primary border-primary text-text-inverted hover:bg-primary-light hover:border-primary-light`;
const buttonSecondary = `${button} border-line text-text hover:border-primary`;

export default function Landing({ variant }: SectionProps) {
  return (
    <>
      <Hero variant={variant} />
      <About variant={variant} />
      <Services variant={variant} />
      <Methode variant={variant} />
      <CTA variant={variant} />
      <Footer variant={variant} />
    </>
  );
}

function Hero({ variant }: SectionProps) {
  const t = useTranslations(ns(variant, "hero"));
  const Visual = variant === "dev" ? WebVisual : VideoVisual;

  return (
    <section className="bg-band pt-20">
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="max-w-6xl mx-auto px-6 py-14 md:py-20 grid lg:grid-cols-2 gap-12 items-center"
      >
        <div>
          <motion.span variants={item} className={`${eyebrow} block text-accent mb-6`}>
            {t("badge")}
          </motion.span>

          <motion.h1
            variants={item}
            className="text-4xl sm:text-5xl xl:text-6xl font-bold leading-[1.1]"
          >
            {t("titleBefore")}{" "}
            <span className="text-accent">{t("titleHighlight")}</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 text-lg text-text-muted leading-relaxed max-w-xl"
          >
            {t("description")}
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col sm:flex-row gap-3">
            <a href="#contact" className={buttonPrimary}>
              {t("ctaPrimary")}
            </a>
            <a href="#services" className={buttonSecondary}>
              {t("ctaSecondary")}
            </a>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="rounded-3xl bg-panel overflow-hidden"
        >
          <Visual className="w-full h-auto" />
        </motion.div>
      </motion.div>
    </section>
  );
}

function About({ variant }: SectionProps) {
  const t = useTranslations(ns(variant, "about"));

  return (
    <motion.section
      id="about"
      {...reveal}
      className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-2 gap-8 lg:gap-16 items-start"
    >
      <motion.div variants={item}>
        <span className={`${eyebrow} text-accent`}>{t("badge")}</span>
        <h2 className={`${heading} mt-4`}>{t("title")}</h2>
      </motion.div>

      <motion.div variants={item} className="space-y-5 text-lg text-text-muted leading-relaxed">
          <p className="text-xl font-bold text-text">
            {t("introBefore")}{" "}
            <span className="text-accent">{t("introHighlight")}</span>.
          </p>
          <p>{t("paragraph1")}</p>
          <p>{t("paragraph2")}</p>
      </motion.div>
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
    <section id="methode" className="bg-ink text-white">
      <motion.div
        {...reveal}
        className="max-w-6xl mx-auto px-6 py-20 md:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16"
      >
        <motion.div variants={item}>
          <span className={`${eyebrow} text-primary`}>{t("badge")}</span>
          <h2 className={`${heading} mt-4`}>{t("title")}</h2>
        </motion.div>

        <ol className="space-y-9">
          {steps.map((step) => (
            <motion.li key={step.number} variants={item} className="flex gap-6">
              <span className="font-display text-2xl font-bold leading-7 text-primary w-9 shrink-0">
                {step.number}
              </span>
              <div>
                <h3 className="text-xl font-bold leading-7">{step.title}</h3>
                <p className="mt-2 text-white/70 leading-relaxed">{step.description}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </motion.div>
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
  const compact = offers.length > 2;

  return (
    <section id="services" className="bg-band">
      <motion.div {...reveal} className="max-w-6xl mx-auto px-6 py-20 md:py-28">
        <motion.div variants={item} className="mb-12">
          <span className={`${eyebrow} text-accent`}>{t("badge")}</span>
          <h2 className={`${heading} mt-4`}>{t("title")}</h2>
          {t.has("intro") && (
            <p className="mt-5 text-lg text-text-muted leading-relaxed max-w-2xl">{t("intro")}</p>
          )}
        </motion.div>

        <div
          className={`grid items-stretch gap-6 ${
            compact ? "sm:grid-cols-2 lg:grid-cols-4 lg:gap-5" : "md:grid-cols-2"
          }`}
        >
          {offers.map((offer, i) => {
            const highlighted = i === 1;

            return (
              <motion.div
                key={offer.title}
                variants={item}
                className={`relative rounded-2xl ${compact ? "p-6" : "p-7 md:p-9"} flex flex-col bg-surface border-2 ${
                  highlighted ? "border-primary" : "border-line"
                }`}
              >
                {highlighted && (
                  <span className="absolute -top-3.5 left-6 bg-primary text-text-inverted text-xs font-bold px-3 py-1.5 rounded-lg">
                    {t("recommendedBadge")}
                  </span>
                )}

                <span className="text-sm font-bold text-accent mb-2">{offer.tier}</span>
                <h3 className="text-2xl font-bold">{offer.title}</h3>
                {offer.description && (
                  <p className="mt-3 text-text-muted leading-relaxed">{offer.description}</p>
                )}
                <p className="mt-6 font-display text-2xl md:text-3xl font-bold tracking-tight">
                  {offer.price}
                  {offer.period && (
                    <span className="block mt-1 font-sans text-sm font-medium tracking-normal text-text-muted">
                      {offer.period}
                    </span>
                  )}
                </p>

                <ul className="mt-6 space-y-3 mb-9 flex-1">
                  {offer.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="text-accent font-bold" aria-hidden="true">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a href="#contact" className={highlighted ? buttonPrimary : buttonSecondary}>
                  {offer.cta}
                </a>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

function CTA({ variant }: SectionProps) {
  const t = useTranslations(ns(variant, "cta"));

  return (
    <section id="contact" className="bg-band">
      <motion.div
        {...reveal}
        className="max-w-6xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center"
      >
        <motion.h2 variants={item} className="text-4xl md:text-6xl font-bold leading-[1.1]">
          {t("title")}
        </motion.h2>

        <motion.div
          variants={item}
          className="rounded-3xl bg-surface border border-line p-7 md:p-10"
        >
          <p className="text-lg text-text-muted leading-relaxed mb-8">{t("description")}</p>
          <a
            href="https://calendly.com/jawed-bensaih-skaleflow/entretien-de-decouverte"
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonPrimary} w-full text-lg`}
          >
            {t("button")}
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Footer({ variant }: SectionProps) {
  const t = useTranslations("footer");
  const tStart = useTranslations("start");
  const locale = useLocale();
  const link = "hover:text-primary transition-colors";

  return (
    <footer className="bg-ink py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col lg:flex-row justify-between items-center gap-4 text-sm text-white/75">
        <span>
          © {new Date().getFullYear()} SkaleFlow. {t("rights")}
        </span>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {variant === "dev" && (
            <Link href={`/${locale}`} className={link}>
              {tStart("back")}
            </Link>
          )}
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
