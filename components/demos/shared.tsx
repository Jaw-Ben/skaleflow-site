"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

/** Prix entier en euros, au format de la langue. */
export function usePrice() {
  const locale = useLocale();
  return (amount: number) =>
    new Intl.NumberFormat(locale, {
      style: "currency",
      currency: "EUR",
      maximumFractionDigits: 0,
    }).format(amount);
}

/** Bandeau SkaleFlow présent sur chaque démo : le visiteur sait que la marque est fictive. */
export function DemoBar() {
  const t = useTranslations("demos.bar");
  const locale = useLocale();

  return (
    <div data-demo-bar className="bg-ink text-white text-sm font-sans">
      <div className="max-w-7xl mx-auto px-5 py-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <Link href={`/${locale}/portfolio`} className="font-medium hover:underline">
          ← {t("back")}
        </Link>
        <span className="order-last sm:order-none w-full sm:w-auto text-white/75">{t("note")}</span>
        <Link href={`/${locale}/portfolio#contact`} className="font-medium hover:underline">
          {t("want")}
        </Link>
      </div>
    </div>
  );
}

type ChoiceProps = {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
  className?: string;
  on: string;
  off: string;
};

/** Bouton à deux états, stylé par chaque démo. */
export function Choice({ active, onClick, children, className = "", on, off }: ChoiceProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`cursor-pointer transition-colors ${className} ${active ? on : off}`}
    >
      {children}
    </button>
  );
}

type DoneProps = { title: string; text: string; onReset: () => void; className?: string };

/** Message de fin, avec le rappel que rien n'est envoyé. */
export function Done({ title, text, onReset, className = "" }: DoneProps) {
  const t = useTranslations("demos.form");
  return (
    <div role="status" className={className}>
      <p className="text-3xl font-semibold">{title}</p>
      <p className="mt-3 text-lg">{text}</p>
      <p className="mt-5 text-sm opacity-75">{t("demo")}</p>
      <button type="button" onClick={onReset} className="mt-5 underline underline-offset-4 cursor-pointer">
        {t("reset")}
      </button>
    </div>
  );
}
