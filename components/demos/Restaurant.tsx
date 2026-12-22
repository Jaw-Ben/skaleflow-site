"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Gloock } from "next/font/google";
import { useTranslations } from "next-intl";
import { Choice, Done, usePrice } from "./shared";

// Photos de public/demos/restaurant : domaine public (CC0), via StockSnap et rawpixel.
const display = Gloock({ weight: "400", subsets: ["latin"], display: "swap", preload: false });

type Dish = { name: string; desc: string; price: number; veg: boolean; photo: string };
type Tab = { name: string; items: Dish[] };

const TIMES = ["12:15", "13:00", "19:30", "20:15", "21:00"];
const photo = (name: string) => `/demos/restaurant/${name}.jpg`;
const COVERS = ["saumon", "galette", "boeuf", "fromage"];

const chip = "border px-4 py-2.5";
const chipOn = "bg-[#96631a] border-[#96631a] text-white";
const chipOff = "border-[#1d1a16]/25 hover:border-[#96631a]";
const button =
  "inline-block bg-[#96631a] px-7 py-4 font-semibold text-white hover:bg-[#7c5011] transition-colors cursor-pointer";

export default function Restaurant() {
  const t = useTranslations("demos.restaurant");
  const f = useTranslations("demos.form");
  const price = usePrice();
  const tabs = t.raw("tabs") as Tab[];
  const days = t.raw("days") as string[];

  // 0 : toute la carte, puis une entrée par catégorie.
  const [tab, setTab] = useState(0);
  const [veg, setVeg] = useState(false);
  const [guests, setGuests] = useState(2);
  const [day, setDay] = useState(2);
  const [time, setTime] = useState(TIMES[3]);
  const [name, setName] = useState("");
  const [done, setDone] = useState(false);

  const dishes = (tab ? tabs[tab - 1].items : tabs.flatMap((entry) => entry.items)).filter(
    (dish) => !veg || dish.veg,
  );
  const submit = (event: FormEvent) => {
    event.preventDefault();
    setDone(true);
  };

  return (
    <div className="bg-white text-[#1d1a16] overflow-hidden">
      <header className="max-w-7xl mx-auto px-6 py-5 grid grid-cols-[auto_1fr] md:grid-cols-[1fr_auto_1fr] items-center">
        <nav className="hidden md:flex gap-8 font-medium">
          <a href="#carte" className="hover:text-[#96631a]">{t("navMenu")}</a>
          <a href="#table" className="hover:text-[#96631a]">{t("navBook")}</a>
        </nav>
        <span className={`${display.className} flex flex-col items-center text-3xl md:text-4xl leading-none`}>
          <Twig className="w-14 text-[#96631a]" />
          Brindille
        </span>
        <span className="hidden md:block text-right text-[#1d1a16]/75">{t("hours")}</span>
        <a href="#table" className="md:hidden justify-self-end border-b-2 border-[#96631a] pb-0.5 font-medium">
          {t("navBook")}
        </a>
      </header>

      <section className="relative isolate bg-[#f6eee1] lg:min-h-[600px] flex flex-col lg:justify-center">
        <div className="w-full max-w-7xl mx-auto px-6 pt-14 lg:py-20">
          <div className="lg:max-w-[29rem]">
            <h1 className={`${display.className} text-5xl md:text-7xl leading-[1.05] font-normal tracking-tight`}>
              {t.rich("title", { gold: (chunks) => <span className="inline-block text-[#96631a]">{chunks}</span> })}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#1d1a16]/80">{t("intro")}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#table" className={button}>{t("book")}</a>
              <a href="#carte" className="inline-block border border-[#1d1a16]/50 px-7 py-4 font-semibold hover:border-[#1d1a16] transition-colors">
                {t("seeMenu")}
              </a>
            </div>
          </div>
        </div>
        {/* La nappe blanche se teinte du crème de la page grâce au mode produit. */}
        <div className="relative -z-10 mt-6 h-80 md:h-[28rem] lg:mt-0 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[66%] mix-blend-multiply [mask-image:linear-gradient(to_bottom,transparent,#000_22%)] lg:[mask-image:linear-gradient(to_right,transparent,#000_32%)]">
          <Image
            src={photo("langoustines")}
            alt={t("heroAlt")}
            fill
            preload
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover object-[70%_50%]"
          />
        </div>
      </section>

      <section id="carte" className="max-w-7xl mx-auto px-6 py-20 md:py-24">
        <h2 className={`${display.className} text-center text-4xl md:text-5xl font-normal tracking-tight`}>
          {t("menuTitle")}
        </h2>
        <Twig className="mx-auto mt-4 w-20 text-[#96631a]" />

        <div className="mt-10 flex justify-center gap-3 sm:gap-10">
          {[t("all"), ...tabs.map((entry) => entry.name)].map((label, i) => (
            <Choice
              key={label}
              active={i === tab}
              onClick={() => setTab(i)}
              className="group min-w-0 flex-1 max-w-20 sm:max-w-32 font-semibold text-sm sm:text-base"
              on="text-[#96631a]"
              off="hover:text-[#96631a]"
            >
              <span
                className={`relative block aspect-square rounded-full overflow-hidden mb-3 ring-offset-4 transition-shadow ${
                  i === tab ? "ring-2 ring-[#96631a]" : "ring-0 group-hover:ring-1 ring-[#96631a]"
                }`}
              >
                <Image src={photo(COVERS[i])} alt="" fill sizes="128px" className="object-cover" />
              </span>
              {label}
            </Choice>
          ))}
        </div>

        <label className="mt-10 w-fit mx-auto flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={veg} onChange={(e) => setVeg(e.target.checked)} className="size-5 accent-[#96631a]" />
          {t("veg")}
        </label>

        <ul className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10">
          {dishes.map((dish) => (
            <li key={dish.name} className="flex flex-col">
              <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[#f6eee1]">
                <Image
                  src={photo(dish.photo)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 300px, 50vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mt-4 text-lg font-semibold leading-snug">{dish.name}</h3>
              <p className="mt-1 text-[#1d1a16]/75 leading-snug">{dish.desc}</p>
              <p className="mt-auto pt-3 flex flex-wrap items-baseline justify-between gap-x-3">
                <span className="text-lg font-semibold tabular-nums">{price(dish.price)}</span>
                {dish.veg && <span className="text-sm font-medium text-[#4b6630]">{t("vegTag")}</span>}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="table" className="relative isolate bg-[#15110d]">
        <Image src={photo("salle")} alt="" fill sizes="100vw" className="-z-10 object-cover opacity-55" />
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center">
          <div className="text-white">
            <h2 className={`${display.className} text-4xl md:text-6xl font-normal tracking-tight leading-[1.08]`}>
              {t("bookTitle")}
            </h2>
            <p className="mt-5 text-lg">{t("hours")}</p>
          </div>
          <div className="bg-white p-5 sm:p-10">
            {done ? (
              <Done
                title={t("done", { name })}
                text={t("doneText", { guests, day: days[day].toLowerCase(), time })}
                onReset={() => setDone(false)}
              />
            ) : (
              <form onSubmit={submit} className="space-y-7">
                <div className="flex items-center gap-3 sm:gap-5">
                  <span className="w-20 font-medium">{t("guests")}</span>
                  <button type="button" aria-label={t("less")} onClick={() => setGuests(Math.max(1, guests - 1))} className={`size-11 border text-xl cursor-pointer ${chipOff}`}>−</button>
                  <span className="w-6 text-center text-2xl tabular-nums" aria-live="polite">{guests}</span>
                  <button type="button" aria-label={t("more")} onClick={() => setGuests(Math.min(10, guests + 1))} className={`size-11 border text-xl cursor-pointer ${chipOff}`}>+</button>
                </div>
                <fieldset>
                  <legend className="mb-3 font-medium">{t("day")}</legend>
                  <div className="flex flex-wrap gap-2">
                    {days.map((label, i) => (
                      <Choice key={label} active={i === day} onClick={() => setDay(i)} className={chip} on={chipOn} off={chipOff}>{label}</Choice>
                    ))}
                  </div>
                </fieldset>
                <fieldset>
                  <legend className="mb-3 font-medium">{t("time")}</legend>
                  <div className="flex flex-wrap gap-2">
                    {TIMES.map((slot) => (
                      <Choice key={slot} active={slot === time} onClick={() => setTime(slot)} className={`${chip} tabular-nums`} on={chipOn} off={chipOff}>{slot}</Choice>
                    ))}
                  </div>
                </fieldset>
                <label className="block font-medium">
                  {f("name")}
                  <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full border border-[#1d1a16]/40 bg-transparent px-4 py-3 text-lg font-normal" />
                </label>
                <button className={`${button} w-full`}>{t("submit")}</button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/** Petite brindille : l'emblème de la maison, réutilisé comme ornement. */
function Twig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 22" className={className} aria-hidden="true">
      <path d="M4 15Q40 7 76 12" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path
        d="M20 12q2-9 12-10-1 8-12 10ZM38 10.5q4-9 14-9-3 8-14 9ZM28 11.5q5 8 14 7-4-8-14-7ZM48 10.5q5 8 14 7-4-8-14-7Z"
        fill="currentColor"
      />
    </svg>
  );
}
