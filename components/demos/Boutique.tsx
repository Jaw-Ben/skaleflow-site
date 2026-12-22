"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Familjen_Grotesk } from "next/font/google";
import { useTranslations } from "next-intl";
import { Choice, usePrice } from "./shared";

// Photos de public/demos/boutique : domaine public (CC0), via StockSnap.
const font = Familjen_Grotesk({ subsets: ["latin"], display: "swap", preload: false });

type Category = "tech" | "mode";
type Product = { name: string; desc: string; price: number; category: Category; photo: string };

const photo = (name: string) => `/demos/boutique/${name}.jpg`;
const FILTERS = [
  { key: "all", cover: "bureau" },
  { key: "tech", cover: "casque" },
  { key: "mode", cover: "pochette" },
] as const;
/* Produit mis en avant sous la collection. */
const FEATURED = "appareil";

const button =
  "rounded-full bg-[#1c5a43] font-semibold text-white hover:bg-[#123c2d] transition-colors cursor-pointer";

export default function Boutique() {
  const t = useTranslations("demos.boutique");
  const price = usePrice();
  const products = t.raw("products") as Product[];

  const [filter, setFilter] = useState<Category | "all">("all");
  const [cart, setCart] = useState<Record<number, number>>({});
  const [open, setOpen] = useState(false);
  const [paid, setPaid] = useState(false);

  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  const change = (i: number, step: number) => {
    setPaid(false);
    setCart((current) => ({ ...current, [i]: Math.max(0, (current[i] ?? 0) + step) }));
  };
  const lines = products.map((p, i) => ({ ...p, i, qty: cart[i] ?? 0 })).filter((l) => l.qty > 0);
  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const total = lines.reduce((sum, l) => sum + l.qty * l.price, 0);

  const featured = products.findIndex((product) => product.photo === FEATURED);

  return (
    <div className={`${font.className} bg-white text-[#12261e]`}>
      <header className="sticky top-0 z-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <span className="text-3xl font-bold tracking-tight text-[#1c5a43]">Sauge</span>
          <div className="flex items-center gap-7 text-lg">
            <a href="#collection" className="hidden sm:block hover:underline underline-offset-4">{t("navShop")}</a>
            <button type="button" onClick={() => setOpen(true)} className="flex items-center gap-2 cursor-pointer">
              {t("cart")}
              <span className="grid size-8 place-items-center rounded-full bg-[#1c5a43] text-base font-semibold text-white tabular-nums">{count}</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 md:px-6">
        <section className="relative isolate overflow-hidden rounded-3xl bg-[#d5e5d8] lg:min-h-[560px] flex flex-col lg:justify-center">
          <div className="px-6 pt-12 pb-4 md:px-14 lg:py-16">
            <div className="lg:max-w-[27rem]">
              <h1 className="text-5xl md:text-7xl font-bold leading-[1] tracking-tight">
                {t.rich("title", { green: (chunks) => <span className="text-[#1c5a43]">{chunks}</span> })}
              </h1>
              <p className="mt-6 text-xl leading-relaxed">{t("intro")}</p>
              <a href="#collection" className={`${button} mt-8 inline-block px-8 py-4 text-lg`}>{t("see")}</a>
            </div>
          </div>
          {/* Le fond clair de la photo prend le vert du panneau grâce au mode produit. */}
          <div className="relative -z-10 h-72 md:h-[28rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[72%] mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent,#000_20%)] lg:[mask-image:linear-gradient(to_right,transparent,#000_35%)]">
            <Image src={photo("baskets")} alt={t("heroAlt")} fill preload sizes="(min-width: 1024px) 900px, 100vw" className="object-cover object-[60%_50%]" />
          </div>
        </section>
      </div>

      <section id="collection" className="max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20 scroll-mt-16">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{t("shopTitle")}</h2>
        <div className="mt-8 grid grid-cols-3 gap-3 md:gap-6">
          {FILTERS.map(({ key, cover }) => (
            <Choice
              key={key}
              active={filter === key}
              onClick={() => setFilter(key)}
              className="flex flex-col md:flex-row items-center gap-3 md:gap-5 rounded-2xl p-3 text-base md:text-xl font-semibold"
              on="bg-[#1c5a43] text-white"
              off="bg-[#eaf2ec] hover:bg-[#d5e5d8]"
            >
              <span className="relative block w-full md:w-28 aspect-[4/3] shrink-0 overflow-hidden rounded-xl">
                <Image src={photo(cover)} alt="" fill sizes="(min-width: 768px) 112px, 33vw" className="object-cover" />
              </span>
              {key === "all" ? t("all") : t(`categories.${key}`)}
            </Choice>
          ))}
        </div>

        <ul className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-3 gap-y-8 md:gap-x-6 md:gap-y-10">
          {products.map((product, i) =>
            filter === "all" || product.category === filter ? (
              <li key={product.name} className="flex flex-col">
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-[#eaf2ec]">
                  <Image src={photo(product.photo)} alt="" fill sizes="(min-width: 1024px) 300px, 50vw" className={`object-cover ${product.photo === "ecouteurs" ? "object-left" : ""}`} />
                </div>
                <h3 className="mt-4 text-lg md:text-xl font-semibold leading-snug">{product.name}</h3>
                <p className="mt-0.5 leading-snug text-[#12261e]/75">{product.desc}</p>
                <p className="mt-auto pt-3 text-xl font-semibold tabular-nums">{price(product.price)}</p>
                <button type="button" onClick={() => change(i, 1)} className={`${button} mt-3 w-full px-3 py-3`}>
                  {cart[i] ? t("added") : t("add")}
                  <span className="sr-only"> : {product.name}</span>
                </button>
              </li>
            ) : null,
          )}
        </ul>
      </section>

      <div className="max-w-7xl mx-auto px-4 md:px-6 pb-20">
        <section className="overflow-hidden rounded-3xl bg-[#123c2d] text-white grid md:grid-cols-2 items-stretch">
          <div className="p-8 md:p-14 self-center">
            <h2 className="text-4xl md:text-5xl font-bold leading-[1.05] tracking-tight">{t("featuredTitle")}</h2>
            <p className="mt-4 text-lg text-white/85">
              {products[featured].name}, {price(products[featured].price)}
            </p>
            <button
              type="button"
              onClick={() => { change(featured, 1); setOpen(true); }}
              className="mt-7 rounded-full bg-[#d5e5d8] px-8 py-4 text-lg font-semibold text-[#12261e] hover:bg-white transition-colors cursor-pointer"
            >
              {t("addToCart")}
            </button>
          </div>
          <div className="relative min-h-64 md:min-h-96">
            <Image src={photo(FEATURED)} alt="" fill sizes="(min-width: 768px) 620px, 100vw" className="object-cover object-[45%_50%]" />
          </div>
        </section>
      </div>

      {open && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-[#12261e]/50" onClick={() => setOpen(false)} />
          <aside role="dialog" aria-modal="true" aria-label={t("cart")} className="absolute inset-y-0 right-0 w-full max-w-md bg-white p-6 md:p-8 flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold">{t("cart")}</h2>
              <button type="button" autoFocus aria-label={t("close")} onClick={() => setOpen(false)} className="size-11 text-2xl cursor-pointer">✕</button>
            </div>

            {paid ? (
              <div role="status" className="mt-10">
                <p className="text-2xl font-bold">{t("done")}</p>
                <p className="mt-3 text-lg leading-relaxed">{t("doneText")}</p>
              </div>
            ) : lines.length === 0 ? (
              <p className="mt-10 text-lg">{t("emptyCart")}</p>
            ) : (
              <>
                <ul className="mt-6 flex-1 divide-y divide-[#12261e]/15">
                  {lines.map((line) => (
                    <li key={line.i} className="py-5 flex items-center gap-4">
                      <div className="relative size-20 shrink-0 overflow-hidden rounded-xl">
                        <Image src={photo(line.photo)} alt="" fill sizes="80px" className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="text-lg font-semibold">{line.name}</p>
                        <div className="mt-2 flex items-center gap-3">
                          <button type="button" aria-label={t("less", { name: line.name })} onClick={() => change(line.i, -1)} className="size-9 rounded-full border border-[#12261e]/40 cursor-pointer">−</button>
                          <span className="w-5 text-center tabular-nums">{line.qty}</span>
                          <button type="button" aria-label={t("more", { name: line.name })} onClick={() => change(line.i, 1)} className="size-9 rounded-full border border-[#12261e]/40 cursor-pointer">+</button>
                        </div>
                      </div>
                      <span className="text-lg tabular-nums">{price(line.price * line.qty)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-[#12261e] flex justify-between text-2xl font-bold">
                  <span>{t("total")}</span>
                  <span className="tabular-nums" aria-live="polite">{price(total)}</span>
                </div>
                <button type="button" onClick={() => { setPaid(true); setCart({}); }} className={`${button} mt-6 py-4 text-lg`}>{t("pay")}</button>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
