"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Barlow_Condensed } from "next/font/google";
import { useTranslations } from "next-intl";
import { Choice, Done, usePrice } from "./shared";

// Photos de public/demos/garage : domaine public (CC0), via StockSnap et Wikimedia Commons.
const display = Barlow_Condensed({ weight: ["600", "700"], subsets: ["latin"], display: "swap", preload: false });

type Service = { name: string; desc: string; price: number; photo: string };

/* Coefficient par taille de véhicule, même ordre que "sizes" dans les messages. */
const FACTORS = [1, 1.15, 1.35];
const photo = (name: string) => `/demos/garage/${name}.jpg`;

export default function Garage() {
  const t = useTranslations("demos.garage");
  const f = useTranslations("demos.form");
  const price = usePrice();
  const services = t.raw("services") as Service[];
  const sizes = t.raw("sizes") as string[];

  const [chosen, setChosen] = useState<number[]>([0]);
  const [size, setSize] = useState(0);
  const [name, setName] = useState("");
  const [model, setModel] = useState("");
  const [done, setDone] = useState(false);

  const total = Math.round(chosen.reduce((sum, i) => sum + services[i].price, 0) * FACTORS[size]);
  const toggle = (i: number) =>
    setChosen((list) => (list.includes(i) ? list.filter((n) => n !== i) : [...list, i]));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setDone(true);
  };

  const title = `${display.className} font-bold uppercase leading-[0.95]`;
  const field = "mt-2 w-full bg-white px-4 py-3 text-lg text-[#12141a]";
  const button = "bg-[#ffc31f] px-7 py-4 text-lg font-semibold text-[#12141a] transition-colors";

  return (
    <div className="bg-[#12141a] text-white">
      <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <span className={`${display.className} text-4xl font-bold uppercase leading-none`}>
          Bielle<span className="text-[#ffc31f]">.</span>
        </span>
        <nav className="flex items-center gap-8 font-medium">
          <a href="#services" className="hidden sm:block hover:text-[#ffc31f]">{t("navServices")}</a>
          <a href="#devis" className="bg-[#ffc31f] px-5 py-3 font-semibold text-[#12141a] hover:bg-white transition-colors">{t("navQuote")}</a>
        </nav>
      </header>

      <section className="relative isolate overflow-hidden lg:min-h-[640px] flex flex-col lg:justify-center">
        <div className="w-full max-w-7xl mx-auto px-6 pt-10 pb-10 lg:py-20">
          <div className="lg:max-w-[34rem]">
            <h1 className={`${title} text-6xl md:text-8xl`}>
              {t.rich("title", { gold: (chunks) => <span className="text-[#ffc31f]">{chunks}</span> })}
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">{t("intro")}</p>
            <a href="#services" className={`${button} mt-9 inline-block hover:bg-white`}>{t("quote")}</a>
          </div>
        </div>
        <div className="relative -z-10 h-80 md:h-[30rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[66%] brightness-[.8] lg:[mask-image:linear-gradient(to_right,transparent,#000_38%)]">
          <Image src={photo("accueil")} alt={t("heroAlt")} fill preload sizes="(min-width: 1024px) 66vw, 100vw" className="object-cover object-[50%_60%]" />
        </div>
      </section>

      <section id="services" className="bg-[#1e222d]">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-24">
          <h2 className={`${title} text-5xl md:text-7xl`}>{t("servicesTitle")}</h2>
          <p className="mt-4 text-lg text-white/80">{t("hint")}</p>

          <fieldset className="mt-8">
            <legend className="mb-3 font-semibold">{t("vehicle")}</legend>
            <div className="flex flex-wrap gap-2">
              {sizes.map((label, i) => (
                <Choice key={label} active={i === size} onClick={() => setSize(i)} className="border-2 px-4 py-2.5 font-medium" on="border-[#ffc31f] bg-[#ffc31f] text-[#12141a]" off="border-white/30 hover:border-[#ffc31f]">{label}</Choice>
              ))}
            </div>
          </fieldset>

          <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {services.map((service, i) => {
              const active = chosen.includes(i);
              return (
                <Choice
                  key={service.name}
                  active={active}
                  onClick={() => toggle(i)}
                  className="relative flex flex-col bg-[#12141a] text-left outline-2"
                  on="outline-[#ffc31f]"
                  off="outline-transparent hover:outline-white/40"
                >
                  <span className="relative block w-full aspect-[16/10]">
                    <Image src={photo(service.photo)} alt="" fill sizes="(min-width: 1024px) 400px, 50vw" className="object-cover" />
                  </span>
                  <span
                    aria-hidden="true"
                    className={`absolute top-0 right-0 grid size-11 md:size-14 place-items-center text-2xl font-bold ${active ? "bg-[#ffc31f] text-[#12141a]" : "bg-[#12141a] text-[#ffc31f]"}`}
                  >
                    {active ? "✓" : "+"}
                  </span>
                  <span className="flex w-full flex-1 flex-col p-4 md:p-6">
                    <span className={`${display.className} text-2xl md:text-3xl font-semibold leading-none`}>{service.name}</span>
                    <span className="mt-2 leading-snug text-white/80">{service.desc}</span>
                    <span className="mt-auto pt-4 text-xl font-semibold tabular-nums text-[#ffc31f]">
                      {price(Math.round(service.price * FACTORS[size]))}
                    </span>
                  </span>
                </Choice>
              );
            })}
          </div>
        </div>
      </section>

      <section id="devis" className="relative isolate">
        <Image src={photo("atelier")} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-40" />
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div aria-live="polite">
            <h2 className={`${title} text-4xl md:text-5xl`}>{t("estimate")}</h2>
            {chosen.length ? (
              <>
                <p className={`${title} mt-3 text-8xl md:text-[10rem] tabular-nums text-[#ffc31f]`}>{price(total)}</p>
                <p className="mt-4 max-w-md text-lg">{chosen.map((i) => services[i].name).join(", ")}</p>
                <p className="mt-2 text-white/80">{t("around")}</p>
              </>
            ) : (
              <p className="mt-4 text-xl">{t("none")}</p>
            )}
          </div>
          <div className="bg-[#1e222d] p-6 md:p-10">
            {done ? (
              <Done
                title={t("done", { name })}
                text={t("doneText", { model, amount: price(total) })}
                onReset={() => setDone(false)}
              />
            ) : (
              <form onSubmit={submit} className="space-y-5">
                <label className="block font-medium">
                  {f("name")}
                  <input required value={name} onChange={(e) => setName(e.target.value)} className={field} />
                </label>
                <label className="block font-medium">
                  {t("model")}
                  <input required value={model} onChange={(e) => setModel(e.target.value)} className={field} />
                </label>
                <label className="block font-medium">
                  {t("message")}
                  <textarea rows={4} className={field} />
                </label>
                <button disabled={!chosen.length} className={`${button} w-full enabled:hover:bg-white enabled:cursor-pointer disabled:opacity-50`}>{t("submit")}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
