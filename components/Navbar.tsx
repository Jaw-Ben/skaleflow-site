"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";

export default function Navbar({ home = "ugc" }: { home?: string }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");
  const locale = useLocale();

  const links = [
    { label: t("services"), href: "#services" },
    { label: t("methode"), href: "#methode" },
    { label: t("contact"), href: "#contact" },
  ];

  const otherLocale = locale === "fr" ? "en" : "fr";

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-ink text-white">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href={`/${locale}/${home}`} className="flex items-center">
          <Image
            src="/logo/skaleflow-logo-white.png"
            alt="SkaleFlow"
            width={140}
            height={40}
            priority
          />
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[15px] font-bold text-white hover:text-primary transition-colors"
            >
              {link.label}
            </a>
          ))}

          <Link
            href={`/${otherLocale}/${home}`}
            className="text-[15px] font-bold text-white hover:text-primary transition-colors uppercase"
          >
            {otherLocale}
          </Link>

          <a
            href="#contact"
            className="bg-primary hover:bg-primary-light text-text-inverted text-[15px] font-bold px-5 py-3 rounded-xl transition-colors"
          >
            {t("cta")}
          </a>
        </nav>

        <button
          className="md:hidden text-xl w-10 h-10 cursor-pointer"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="md:hidden flex flex-col gap-4 px-6 pb-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="font-bold text-white"
            >
              {link.label}
            </a>
          ))}
          <Link
            href={`/${otherLocale}/${home}`}
            onClick={() => setOpen(false)}
            className="font-bold text-white uppercase"
          >
            {otherLocale}
          </Link>
        </nav>
      )}
    </header>
  );
}