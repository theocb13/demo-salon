"use client";

import { useState } from "react";
import { reviews } from "@/lib/data";

// Un seul avis à la fois, en très grand : plus marquant qu'un mur de petites cartes.
export default function Testimonial() {
  const [i, setI] = useState(0);
  const r = reviews[i];
  return (
    <figure className="flex flex-col gap-10">
      <blockquote key={i} className="fade-in display text-[2.6rem] leading-[1.02] md:text-[5.2rem]">
        <span aria-hidden="true" className="text-vermillon">«&nbsp;</span>
        {r.text}
        <span aria-hidden="true" className="text-vermillon">&nbsp;»</span>
      </blockquote>
      <figcaption className="flex flex-col gap-6 border-t border-jet/15 pt-6 md:flex-row md:items-center md:justify-between">
        <span>
          <span className="block text-lg font-semibold">{r.name}</span>
          <span className="kicker text-graphite">{r.service}</span>
        </span>
        <span className="flex items-center gap-4">
          <span className="kicker tabular-nums text-graphite" aria-live="polite">
            {String(i + 1).padStart(2, "0")} / {String(reviews.length).padStart(2, "0")}
          </span>
          <button type="button" aria-label="Avis précédent" onClick={() => setI((i + reviews.length - 1) % reviews.length)} className="flex h-12 w-12 items-center justify-center border border-jet/25 hover:bg-jet hover:text-bone">←</button>
          <button type="button" aria-label="Avis suivant" onClick={() => setI((i + 1) % reviews.length)} className="flex h-12 w-12 items-center justify-center border border-jet/25 hover:bg-jet hover:text-bone">→</button>
        </span>
      </figcaption>
    </figure>
  );
}
