"use client";

import Image from "next/image";
import { useState } from "react";
import { categories, photos } from "@/lib/data";

function duration(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m}` : `${h} h`;
}

export default function ServiceMenu() {
  const [active, setActive] = useState(categories[0].id);
  const cat = categories.find((c) => c.id === active)!;
  const ph = photos[cat.photo];

  return (
    <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
      <div className="relative hidden aspect-[4/5] overflow-hidden rounded-[2rem] bg-sand lg:block">
        {categories.map((c) => {
          const p = photos[c.photo];
          return (
            <Image
              key={c.id}
              src={p.src}
              alt={c.id === active ? p.alt : ""}
              fill
              sizes="40vw"
              className={`object-cover transition-opacity duration-500 ${c.id === active ? "opacity-100" : "opacity-0"}`}
            />
          );
        })}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/70 to-transparent p-8 pt-24 text-cream">
          <p className="font-display text-3xl italic">{cat.label}</p>
          <p className="mt-2 max-w-sm text-cream/85">{cat.intro}</p>
        </div>
      </div>

      <div className="min-w-0">
        <div role="tablist" aria-label="Catégories de prestations" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0">
          {categories.map((c) => (
            <button
              key={c.id}
              role="tab"
              type="button"
              id={`tab-${c.id}`}
              aria-selected={c.id === active}
              aria-controls={`panel-${c.id}`}
              onClick={() => setActive(c.id)}
              className={`min-h-11 shrink-0 rounded-full border px-5 py-2.5 font-medium transition-colors ${
                c.id === active ? "border-ink bg-ink text-cream" : "border-ink/15 hover:border-ink/40"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div role="tabpanel" id={`panel-${cat.id}`} aria-labelledby={`tab-${cat.id}`} className="mt-8">
          <div className="relative mb-6 aspect-[16/9] overflow-hidden rounded-3xl bg-sand lg:hidden">
            <Image src={ph.src} alt={ph.alt} fill sizes="100vw" className="object-cover" />
          </div>
          <p className="mb-6 text-lg text-muted lg:hidden">{cat.intro}</p>
          <ul key={cat.id} className="flex flex-col">
            {cat.services.map((s, i) => (
              <li key={s.id} className="rise border-b border-ink/10 py-6 first:pt-0" style={{ animationDelay: `${i * 60}ms` }}>
                <div className="flex items-baseline gap-3">
                  <h3 className="font-display text-2xl font-medium md:text-[1.7rem]">{s.name}</h3>
                  <span className="leader" aria-hidden="true" />
                  <span className="font-display text-2xl font-semibold whitespace-nowrap">{s.price} €</span>
                </div>
                <p className="mt-1.5 text-[15px] text-muted">
                  {duration(s.duration)}
                  {s.note && (
                    <>
                      {" · "}
                      <span className="font-medium text-clay">{s.note}</span>
                    </>
                  )}
                </p>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href="#reserver" className="rounded-full bg-clay px-6 py-3.5 font-semibold text-white transition-colors hover:bg-clay-dark">
              Réserver cette prestation
            </a>
            <p className="text-sm text-muted">Shampoing et diagnostic inclus · Cheveux longs : +8 €</p>
          </div>
        </div>
      </div>
    </div>
  );
}
