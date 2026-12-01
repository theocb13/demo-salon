"use client";

import Image from "next/image";
import { useState } from "react";
import { photos, team } from "@/lib/data";
import { requestBooking } from "@/lib/book";

// Portraits noir et blanc ; un clic révèle la couleur, la bio et la « signature » de chacun.
export default function Team() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ul className="grid gap-px bg-jet/15 md:grid-cols-3">
      {team.map((m, i) => {
        const p = photos[m.photo];
        const isOpen = open === m.id;
        return (
          <li key={m.id} className="reveal flex flex-col bg-bone">
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`bio-${m.id}`}
              onClick={() => setOpen(isOpen ? null : m.id)}
              className="group relative aspect-[4/5] w-full overflow-hidden text-left"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className={`object-cover transition duration-700 group-hover:scale-[1.03] ${isOpen ? "grayscale-0" : "grayscale"}`}
              />
              <span className="absolute top-4 left-4 kicker bg-bone px-2 py-1">{String(i + 1).padStart(2, "0")} / {m.level}</span>
              <span className="absolute right-4 bottom-4 flex h-11 w-11 items-center justify-center bg-bone text-2xl leading-none transition-transform duration-300" aria-hidden="true">
                <span className={`transition-transform ${isOpen ? "rotate-45" : ""}`}>+</span>
              </span>
            </button>
            <div className="flex flex-1 flex-col gap-2 p-5 md:p-6">
              <h3 className="display text-5xl">{m.name}</h3>
              <p className="kicker text-graphite">{m.role}</p>
              <div id={`bio-${m.id}`} hidden={!isOpen} className="mt-3 flex flex-col gap-4">
                <p className="leading-relaxed">{m.text}</p>
                <p className="border-l-2 border-vermillon pl-4 font-display text-xl italic">Sa signature : {m.signature}</p>
                <button type="button" onClick={() => requestBooking({ stylistId: m.id })} className="kicker ulink self-start py-2">
                  Réserver avec {m.name} →
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
