"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { categories, photos } from "@/lib/data";
import { requestBooking } from "@/lib/book";
import { formatDuration } from "@/lib/format";

// Index des prestations façon sommaire de magazine : un filtre par famille, une ligne par rituel,
// détail dépliable, et (sur ordinateur) la photo de la famille qui suit le curseur.
export default function RitualIndex() {
  const [cat, setCat] = useState(categories[0].id);
  const [openId, setOpenId] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const floatRef = useRef<HTMLDivElement>(null);
  const current = categories.find((c) => c.id === cat)!;
  const photo = photos[current.photo];

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !floatRef.current) return;
    const r = e.currentTarget.getBoundingClientRect();
    floatRef.current.style.transform = `translate(${e.clientX - r.left - 110}px, ${e.clientY - r.top - 140}px) rotate(-3deg)`;
  };

  return (
    <div>
      <div role="tablist" aria-label="Familles de prestations" className="mb-10 flex flex-wrap gap-x-8 gap-y-3 border-b border-jet/15 pb-4">
        {categories.map((c, i) => (
          <button
            key={c.id}
            role="tab"
            type="button"
            aria-selected={cat === c.id}
            aria-controls="rituels-liste"
            onClick={() => {
              setCat(c.id);
              setOpenId(null);
            }}
            className={`display flex min-h-11 items-baseline gap-2 text-3xl transition-colors md:text-5xl ${cat === c.id ? "italic" : "text-jet/55 hover:text-jet"}`}
          >
            <sup className="kicker font-sans not-italic">{String(i + 1).padStart(2, "0")}</sup>
            {c.label}
          </button>
        ))}
      </div>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
        <div className="flex flex-col gap-6">
          <p className="max-w-sm text-lg leading-relaxed text-graphite">{current.intro}</p>
          <figure className="relative hidden aspect-[4/5] w-full max-w-sm overflow-hidden bg-jet/5 lg:block">
            <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="380px" className="fade-in object-cover grayscale" />
            <figcaption className="kicker absolute bottom-0 left-0 bg-bone px-3 py-2">Fig. — {current.label}</figcaption>
          </figure>
        </div>

        <div className="relative" onPointerMove={onMove} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)}>
          <div
            ref={floatRef}
            aria-hidden="true"
            className={`pointer-events-none absolute top-0 left-0 z-10 hidden h-[280px] w-[220px] overflow-hidden shadow-2xl transition-opacity duration-300 lg:block ${hover ? "opacity-100" : "opacity-0"}`}
          >
            <Image src={photo.src} alt="" fill sizes="220px" className="object-cover" />
          </div>

          <div id="rituels-liste" role="tabpanel">
          <ul className="border-t border-jet">
            {current.services.map((s, i) => {
              const isOpen = openId === s.id;
              return (
                <li key={s.id} className="border-b border-jet/15">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`detail-${s.id}`}
                    onClick={() => setOpenId(isOpen ? null : s.id)}
                    className="group grid w-full grid-cols-[2rem_1fr_auto] items-baseline gap-x-3 py-5 text-left md:grid-cols-[3rem_1fr_7rem_6rem] md:py-7"
                  >
                    <span className="kicker text-graphite">{String(i + 1).padStart(2, "0")}</span>
                    <span className="display text-[1.9rem] leading-none transition-transform duration-500 group-hover:translate-x-2 md:text-5xl">
                      {s.name}
                      {s.note && <span className="kicker ml-3 inline-block translate-y-[-0.4em] bg-blush px-2 py-1 align-middle font-sans text-jet">{s.note}</span>}
                    </span>
                    <span className="hidden text-graphite md:block">{formatDuration(s.duration)}</span>
                    <span className="text-right text-xl font-semibold tabular-nums md:text-2xl">{s.price} €</span>
                  </button>
                  <div id={`detail-${s.id}`} hidden={!isOpen} className="pb-7 md:pl-[3.75rem]">
                    <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
                      <div className="max-w-md">
                        <p className="kicker mb-2 text-graphite">Ce qui est inclus · {formatDuration(s.duration)}</p>
                        <p className="text-lg leading-relaxed">{s.includes}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => requestBooking({ serviceId: s.id })}
                        className="kicker inline-flex min-h-12 shrink-0 items-center gap-3 self-start bg-vermillon px-6 text-white transition-colors hover:bg-vermillon-dark"
                      >
                        Réserver ce rituel <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          </div>
          <p className="mt-5 text-sm text-graphite">Le prix affiché est le prix payé. Paiement sur place, carte ou espèces.</p>
        </div>
      </div>
    </div>
  );
}
