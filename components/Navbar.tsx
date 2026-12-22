"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import Logo from "@/components/Logo";
import PillLink from "@/components/PillLink";

/** Sans `home`, la barre n'affiche que le logo, le portfolio et la langue (page d'accueil). */
export default function Navbar({ home }: { home?: "ugc" | "dev" }) {
  const [open, setOpen] = useState(false);
  const t = useTranslations("nav");
  const locale = useLocale();

  const pathname = usePathname();

  const path = home ? `/${home}` : "";
  const homePath = `/${locale}${path}`;
  // Hors de la page principale, les ancres doivent d'abord y ramener.
  const anchor = (id: string) => (pathname === homePath ? `#${id}` : `${homePath}#${id}`);
  const portfolio = { label: t("portfolio"), href: `/${locale}/portfolio` };

  const links = home
    ? [
        { label: t("services"), href: anchor("services") },
        ...(home === "dev" ? [portfolio] : []),
        { label: t("methode"), href: anchor("methode") },
        { label: t("contact"), href: anchor("contact") },
      ]
    : [portfolio];

  const otherLocale = locale === "fr" ? "en" : "fr";
  const otherPath = pathname.replace(/^\/(fr|en)(?=\/|$)/, `/${otherLocale}`);
  const linkStyle = "text-[15px] font-medium text-text hover:text-primary transition-colors";

  return (
    <header className="fixed top-0 inset-x-0 z-50 px-3 pt-3 sm:px-5">
      <div className={`max-w-7xl mx-auto rounded-4xl border border-line shadow-[0_8px_30px_rgb(12_19_48/0.07)] ${
          open ? "bg-white" : "bg-white/85 backdrop-blur-xl"
        }`}>
        <div className="flex items-center justify-between h-16 pl-3 pr-2.5">
          <Link href={homePath}>
            <Logo />
          </Link>

          <nav className={`items-center gap-8 ${home ? "hidden md:flex" : "flex pr-4"}`}>
            {links.map((link) => (
              <a key={link.href} href={link.href} className={linkStyle}>
                {link.label}
              </a>
            ))}
            <Link href={otherPath} className={`${linkStyle} uppercase`}>
              {otherLocale}
            </Link>
            {home && (
              <PillLink href={anchor("contact")} className="text-[15px] py-1! pr-1!">
                {t("cta")}
              </PillLink>
            )}
          </nav>

          {home && (
            <button
              className="md:hidden grid place-items-center size-11 rounded-full bg-panel cursor-pointer"
              aria-expanded={open}
              onClick={() => setOpen(!open)}
            >
              {open ? "✕" : "☰"}
            </button>
          )}
        </div>

        {open && (
          <nav className="md:hidden flex flex-col gap-1 px-5 pb-5">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-2.5 text-lg font-medium border-b border-line"
              >
                {link.label}
              </a>
            ))}
            <Link
              href={otherPath}
              onClick={() => setOpen(false)}
              className="py-2.5 text-lg font-medium uppercase"
            >
              {otherLocale}
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
