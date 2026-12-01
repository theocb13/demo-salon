"use client";

import { useState } from "react";
import { salon } from "@/lib/data";

const amounts = [30, 50, 80, 120];

// Carte cadeau : aperçu en direct du montant et du prénom, retrait au salon (pas de paiement en ligne).
export default function GiftCard() {
  const [amount, setAmount] = useState(50);
  const [to, setTo] = useState("");
  const [sent, setSent] = useState(false);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-2">
      <div className="relative mx-auto w-full max-w-md [perspective:1000px]">
        <div className="relative aspect-[1.586] w-full -rotate-3 bg-jet p-6 text-bone shadow-[0_30px_60px_-20px_rgb(18_17_16/0.6)] transition-transform duration-500 hover:rotate-0 md:p-8">
          <div className="flex h-full flex-col justify-between">
            <div className="flex items-start justify-between">
              <span className="display text-3xl">Maison <em>Sève</em></span>
              <span className="kicker text-blush">Carte cadeau</span>
            </div>
            <div>
              <p className="kicker text-bone/60">Pour</p>
              <p className="display truncate text-4xl italic">{to.trim() || "Quelqu'un de cher"}</p>
            </div>
            <div className="flex items-end justify-between">
              <span className="display text-6xl tabular-nums">{amount} €</span>
              <span className="kicker text-bone/60">Valable 1 an</span>
            </div>
          </div>
        </div>
      </div>

      {sent ? (
        <div role="status" className="flex flex-col gap-4">
          <p className="display text-4xl">Elle vous attend au salon.</p>
          <p className="text-graphite">Carte de {amount} € pour {to.trim() || "votre proche"}, à retirer et régler sur place, emballée. Démonstration : rien n&apos;a été envoyé.</p>
          <button type="button" onClick={() => setSent(false)} className="kicker ulink self-start py-2">Modifier</button>
        </div>
      ) : (
        <form
          className="flex flex-col gap-6"
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
          }}
        >
          <fieldset>
            <legend className="kicker mb-3 text-graphite">Montant</legend>
            <div className="flex flex-wrap gap-2">
              {amounts.map((a) => (
                <button key={a} type="button" aria-pressed={amount === a} onClick={() => setAmount(a)} className={`min-h-12 min-w-20 border px-4 text-lg font-semibold tabular-nums ${amount === a ? "border-jet bg-jet text-bone" : "border-jet/20 hover:border-jet"}`}>
                  {a} €
                </button>
              ))}
            </div>
          </fieldset>
          <label className="flex flex-col gap-1">
            <span className="kicker text-graphite">Prénom de la personne</span>
            <input value={to} onChange={(e) => setTo(e.target.value)} maxLength={22} className="border-b border-jet/30 bg-transparent py-3 text-lg outline-none focus:border-jet" />
          </label>
          <div className="flex flex-wrap items-center gap-5">
            <button type="submit" className="kicker min-h-12 bg-jet px-6 text-bone hover:bg-vermillon">Mettre de côté au salon</button>
            <a href={salon.phoneHref} className="kicker ulink py-2">Ou par téléphone</a>
          </div>
        </form>
      )}
    </div>
  );
}
