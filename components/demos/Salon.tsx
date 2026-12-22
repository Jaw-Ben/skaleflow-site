"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Gilda_Display } from "next/font/google";
import { useTranslations } from "next-intl";
import { Choice, Done, usePrice } from "./shared";

// Photos de public/demos/salon : domaine public (CC0), via StockSnap.
const display = Gilda_Display({ weight: "400", subsets: ["latin"], display: "swap", preload: false });

type Service = { name: string; desc: string; min: number; price: number; photo: string };

const SLOTS = ["09:30", "11:00", "14:15", "16:00", "17:45"];
const photo = (name: string) => `/demos/salon/${name}.jpg`;

const duration = (min: number) => {
  const hours = Math.floor(min / 60);
  const rest = min % 60;
  if (!hours) return `${rest} min`;
  return `${hours} h${rest ? ` ${String(rest).padStart(2, "0")}` : ""}`;
};

const chip = "border px-4 py-2.5";
const chipOn = "border-[#d8b27a] bg-[#d8b27a] text-[#12130f]";
const chipOff = "border-white/30 hover:border-[#d8b27a]";

export default function Salon() {
  const t = useTranslations("demos.salon");
  const f = useTranslations("demos.form");
  const price = usePrice();
  const services = t.raw("services") as Service[];
  const days = t.raw("days") as string[];

  const [chosen, setChosen] = useState<number[]>([0]);
  const [day, setDay] = useState(1);
  const [slot, setSlot] = useState(SLOTS[2]);
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);

  const picked = services.filter((_, i) => chosen.includes(i));
  const total = picked.reduce((sum, s) => sum + s.price, 0);
  const minutes = picked.reduce((sum, s) => sum + s.min, 0);
  const toggle = (i: number) =>
    setChosen((list) => (list.includes(i) ? list.filter((n) => n !== i) : [...list, i]));
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setDone(true);
  };

  return (
    <div className="bg-[#fbfaf7] text-[#12130f]">
      <header className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <span className={`${display.className} text-4xl leading-none`}>Mèche</span>
        <nav className="flex items-center gap-8 font-medium">
          <a href="#prestations" className="hidden sm:block hover:text-[#86632f]">{t("navServices")}</a>
          <a href="#rdv" className="bg-[#12130f] px-5 py-3 text-white hover:bg-[#86632f] transition-colors">{t("navBook")}</a>
        </nav>
      </header>

      <section className="relative isolate overflow-hidden lg:min-h-[620px] flex flex-col lg:justify-center">
        <div className="w-full max-w-7xl mx-auto px-6 pt-10 pb-10 lg:py-20">
          <div className="lg:max-w-[29rem]">
            <h1 className={`${display.className} text-5xl md:text-7xl leading-[1.08] tracking-tight`}>
              {t.rich("title", { gold: (chunks) => <span className="text-[#86632f]">{chunks}</span> })}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#12130f]/80">{t("intro")}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#rdv" className="bg-[#12130f] px-7 py-4 font-semibold text-white hover:bg-[#86632f] transition-colors">{t("book")}</a>
              <a href="#prestations" className="border border-[#12130f]/50 px-7 py-4 font-semibold hover:border-[#12130f] transition-colors">{t("see")}</a>
            </div>
          </div>
        </div>
        <div className="relative -z-10 h-96 md:h-[32rem] lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[54%] lg:[mask-image:linear-gradient(to_right,transparent,#000_26%)]">
          <Image src={photo("accueil")} alt={t("heroAlt")} fill preload sizes="(min-width: 1024px) 54vw, 100vw" className="object-cover object-[50%_58%]" />
        </div>
      </section>

      <section id="prestations" className="max-w-7xl mx-auto px-6 py-20 md:py-24">
        <h2 className={`${display.className} text-4xl md:text-5xl tracking-tight`}>{t("servicesTitle")}</h2>
        <p className="mt-4 text-lg text-[#12130f]/80">{t("hint")}</p>
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {services.map((service, i) => {
            const active = chosen.includes(i);
            return (
              <Choice
                key={service.name}
                active={active}
                onClick={() => toggle(i)}
                className="group flex flex-col text-left outline-2 outline-offset-0"
                on="bg-white outline-[#86632f]"
                off="bg-[#f0eee8] outline-transparent hover:bg-white"
              >
                <span className="relative block w-full aspect-[4/3] overflow-hidden">
                  <Image src={photo(service.photo)} alt="" fill sizes="(min-width: 1024px) 400px, 50vw" className={`object-cover ${service.photo === "degrade" ? "object-[50%_30%]" : ""}`} />
                  <span
                    aria-hidden="true"
                    className={`absolute top-3 right-3 grid size-9 place-items-center rounded-full text-lg ${active ? "bg-[#86632f] text-white" : "bg-white text-[#12130f]"}`}
                  >
                    {active ? "✓" : "+"}
                  </span>
                </span>
                <span className="flex w-full flex-1 flex-col p-4 md:p-5">
                  <span className="text-lg font-semibold leading-snug">{service.name}</span>
                  <span className="mt-1 leading-snug text-[#12130f]/75">{service.desc}</span>
                  <span className="mt-auto pt-4 flex flex-wrap items-baseline justify-between gap-x-3">
                    <span className="text-xl font-semibold tabular-nums">{price(service.price)}</span>
                    <span className="text-[#12130f]/75">{duration(service.min)}</span>
                  </span>
                </span>
              </Choice>
            );
          })}
        </div>
      </section>

      <section id="rdv" className="bg-[#141a17] text-white grid lg:grid-cols-2">
        <div className="relative min-h-72 md:min-h-96">
          <Image src={photo("fauteuil")} alt={t("chairAlt")} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div className="px-6 py-14 md:p-16 max-w-2xl">
          <h2 className={`${display.className} mb-8 text-4xl md:text-5xl tracking-tight`}>{t("bookTitle")}</h2>
          {done ? (
            <Done
              title={t("done", { name })}
              text={t("doneText", { day: days[day], time: slot, duration: duration(minutes) })}
              onReset={() => setDone(false)}
            />
          ) : (
            <form onSubmit={submit} className="space-y-7">
              <div aria-live="polite" className="border-y border-white/20 py-5">
                {picked.length ? (
                  <>
                    <p className="text-white/80">{picked.map((s) => s.name).join(", ")}</p>
                    <p className="mt-2 flex items-baseline justify-between text-3xl font-semibold tabular-nums text-[#d8b27a]">
                      {price(total)}
                      <span className="text-lg font-normal text-white">{duration(minutes)}</span>
                    </p>
                  </>
                ) : (
                  <p className="text-lg">{t("empty")}</p>
                )}
              </div>
              <fieldset>
                <legend className="mb-3">{t("day")}</legend>
                <div className="flex flex-wrap gap-2">
                  {days.map((label, i) => (
                    <Choice key={label} active={i === day} onClick={() => setDay(i)} className={chip} on={chipOn} off={chipOff}>{label}</Choice>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="mb-3">{t("time")}</legend>
                <div className="flex flex-wrap gap-2">
                  {SLOTS.map((time) => (
                    <Choice key={time} active={time === slot} onClick={() => setSlot(time)} className={`${chip} tabular-nums`} on={chipOn} off={chipOff}>{time}</Choice>
                  ))}
                </div>
              </fieldset>
              <label className="block">
                {f("name")}
                <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full border border-white/40 bg-transparent px-4 py-3 text-lg" />
              </label>
              <button disabled={!picked.length} className="w-full bg-[#d8b27a] px-6 py-4 text-lg font-semibold text-[#12130f] enabled:hover:bg-white transition-colors enabled:cursor-pointer disabled:opacity-50">{t("submit")}</button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
