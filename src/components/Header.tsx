"use client";

import { useEffect, useState } from "react";
import { salon } from "@/lib/data";

const links = [
  { href: "#rituels", n: "01", label: "Rituels & tarifs" },
  { href: "#diagnostic", n: "02", label: "Diagnostic" },
  { href: "#lookbook", n: "03", label: "Lookbook" },
  { href: "#equipe", n: "04", label: "L'équipe" },
  { href: "#reserver", n: "05", label: "Réserver" },
  { href: "#infos", n: "06", label: "Venir au salon" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-jet/10 bg-bone/90 backdrop-blur-md">
      <div className="mx-auto grid h-16 max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:px-8">
        <button
          type="button"
          className="kicker flex min-h-11 items-center gap-3 justify-self-start"
          aria-expanded={open}
          aria-controls="sommaire"
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden="true" className="relative block h-3 w-6">
            <span className={`absolute left-0 h-px w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-px bg-current transition-all duration-300 ${open ? "top-1.5 w-6 -rotate-45" : "top-3 w-4"}`} />
          </span>
          <span className="sr-only sm:not-sr-only">{open ? "Fermer" : "Sommaire"}</span>
        </button>

        <a href="#top" className="text-center leading-none" aria-label={`${salon.name}, retour en haut de page`}>
          <span className="display block text-[1.45rem] tracking-[-0.02em] whitespace-nowrap md:text-[2rem]">
            Maison <em>Sève</em>
          </span>
        </a>

        <div className="flex items-center justify-self-end gap-6">
          <a href={salon.phoneHref} className="kicker ulink hidden lg:inline">{salon.phone}</a>
          <a href="#reserver" className="kicker inline-flex min-h-11 items-center bg-jet px-4 text-bone transition-colors hover:bg-vermillon md:px-6">
            Réserver
          </a>
        </div>
      </div>

      {open && (
        <nav id="sommaire" aria-label="Sommaire" className="fade-in h-[calc(100dvh-4rem)] overflow-y-auto border-t border-jet/10 bg-bone">
          <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-8 md:grid-cols-[1fr_2fr] md:px-8 md:py-14">
            <div className="flex flex-col gap-3 text-graphite">
              <p className="kicker text-jet">N°07 · Saison automne-hiver</p>
              <p className="max-w-xs">Coiffure, couleur & barbe au cœur de {salon.city}. Diagnostic offert à chaque visite.</p>
              <a href={salon.phoneHref} className="mt-4 text-lg font-semibold text-jet">{salon.phone}</a>
              <span>{salon.address}</span>
            </div>
            <ol className="border-t border-jet">
              {links.map((l, i) => (
                <li key={l.href} className="line border-b border-jet/15">
                  <span style={{ animationDelay: `${i * 45}ms` }}>
                    <a href={l.href} onClick={() => setOpen(false)} className="group flex items-baseline gap-5 py-4 md:py-5">
                      <span className="kicker w-8 text-graphite">{l.n}</span>
                      <span className="display text-4xl transition-[font-style,color] group-hover:text-vermillon group-hover:italic md:text-6xl">{l.label}</span>
                    </a>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </nav>
      )}
    </header>
  );
}
