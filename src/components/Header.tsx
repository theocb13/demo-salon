"use client";

import { useState } from "react";
import { salon } from "@/lib/data";

const links = [
  { href: "#prestations", label: "Prestations" },
  { href: "#galerie", label: "Galerie" },
  { href: "#infos", label: "Infos pratiques" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
        <a href="#top" className="font-display text-2xl font-semibold tracking-tight">
          {salon.name}
        </a>

        <nav aria-label="Navigation principale" className="hidden items-center gap-8 text-[15px] font-medium md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="hover:text-clay">
              {l.label}
            </a>
          ))}
          <a
            href="#reserver"
            className="rounded-full bg-ink px-5 py-3 text-cream transition-colors hover:bg-clay"
          >
            Prendre rendez-vous
          </a>
        </nav>

        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-ink/15 md:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label="Navigation mobile" className="border-t border-ink/10 px-5 pb-5 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg font-medium">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="#reserver"
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full bg-ink px-5 py-3 text-center font-medium text-cream"
          >
            Prendre rendez-vous
          </a>
        </nav>
      )}
    </header>
  );
}
