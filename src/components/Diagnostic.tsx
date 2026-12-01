"use client";

import { useState } from "react";
import { allServices, quiz, team } from "@/lib/data";
import { requestBooking } from "@/lib/book";
import { formatDuration } from "@/lib/format";

type Answers = (string | null)[];

const hairTips: Record<string, string> = {
  fins: "Sur cheveux fins, on garde de la matière dans les longueurs et on crée le mouvement par l'intérieur : plus de volume, sans effet « plat ».",
  epais: "Sur cheveux épais, on allège en profondeur sans toucher à la ligne : la coupe tombe mieux et sèche deux fois plus vite.",
  boucles: "Les boucles se coupent à sec, une par une, pour respecter leur ressort naturel. Pas de mauvaise surprise au séchage.",
  abimes: "On commence par retirer les pointes fragilisées, puis un masque adapté à la fibre pour retrouver souplesse et brillance.",
};
const timeTips: Record<string, string> = {
  "2": "Objectif zéro brushing : une forme pensée pour sécher à l'air libre.",
  "10": "Un coup de sèche-cheveux et c'est prêt : on vous montre le geste au salon.",
  "20": "Vous aimez coiffer ? On peut oser une forme plus travaillée.",
};

function recommend([goal, hair]: Answers) {
  if (goal === "barbe") return { serviceId: "h-barbe", stylistId: "karim" };
  if (goal === "couleur") return hair === "abimes" ? { serviceId: "c-gloss", stylistId: "hugo" } : { serviceId: "c-balayage", stylistId: "hugo" };
  if (goal === "entretenir" && hair === "abimes") return { serviceId: "s-profond", stylistId: "clemence" };
  return { serviceId: "f-coupe", stylistId: "clemence" };
}

export default function Diagnostic() {
  const [answers, setAnswers] = useState<Answers>([null, null, null]);
  const step = answers.findIndex((a) => a === null);
  const done = step === -1;

  const choose = (qi: number, id: string) => {
    const next = [...answers];
    next[qi] = id;
    for (let i = qi + 1; i < next.length; i++) next[i] = null;
    setAnswers(next);
  };

  const rec = done ? recommend(answers) : null;
  const service = rec ? allServices.find((s) => s.id === rec.serviceId)! : null;
  const stylist = rec ? team.find((t) => t.id === rec.stylistId)! : null;

  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <ol className="flex flex-col">
        {quiz.map((item, qi) => {
          const active = qi === step;
          const answered = answers[qi] !== null;
          const locked = !answered && !active;
          return (
            <li key={item.q} className={`border-t border-bone/20 py-6 transition-opacity ${locked ? "opacity-35" : ""}`}>
              <fieldset disabled={locked}>
                <legend className="mb-4 flex items-baseline gap-4">
                  <span className="kicker text-blush">Q{qi + 1}</span>
                  <span className="display text-3xl md:text-4xl">{item.q}</span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {item.options.map((o) => {
                    const selected = answers[qi] === o.id;
                    return (
                      <button
                        key={o.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => choose(qi, o.id)}
                        className={`min-h-11 border px-4 py-2 text-[15px] font-medium transition-colors ${
                          selected ? "border-bone bg-bone text-jet" : "border-bone/30 hover:border-bone"
                        }`}
                      >
                        {o.label}
                      </button>
                    );
                  })}
                </div>
              </fieldset>
            </li>
          );
        })}
      </ol>

      <div aria-live="polite" className="lg:sticky lg:top-24 lg:self-start">
        {done && service && stylist ? (
          <article className="fade-in flex flex-col gap-5 bg-bone p-6 text-jet md:p-9">
            <p className="kicker text-vermillon">Votre rituel</p>
            <h3 className="display text-5xl md:text-6xl">{service.name}</h3>
            <p className="flex flex-wrap gap-x-5 gap-y-1 text-graphite">
              <span>{formatDuration(service.duration)}</span>
              <span>{service.price} €</span>
              <span>avec {stylist.name}</span>
            </p>
            <p className="border-t border-jet/15 pt-5 leading-relaxed">{hairTips[answers[1]!]}</p>
            <p className="leading-relaxed text-graphite">{timeTips[answers[2]!]}</p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => requestBooking(rec!)}
                className="kicker inline-flex min-h-12 items-center gap-3 bg-vermillon px-6 text-white hover:bg-vermillon-dark"
              >
                Réserver avec {stylist.name} <span aria-hidden="true">→</span>
              </button>
              <button type="button" onClick={() => setAnswers([null, null, null])} className="kicker ulink min-h-12 px-2">
                Recommencer
              </button>
            </div>
          </article>
        ) : (
          <div className="flex min-h-64 flex-col justify-between gap-8 border border-bone/20 p-6 md:p-9">
            <p className="display text-4xl text-bone/90 italic md:text-5xl">
              {step === 0 ? "Trois questions, un rituel." : step === 1 ? "Encore deux…" : "Dernière question."}
            </p>
            <div className="flex gap-1.5" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} className={`h-0.5 flex-1 ${i < step ? "bg-blush" : "bg-bone/20"}`} />
              ))}
            </div>
            <p className="text-sm text-bone/60">Le diagnostic complet reste offert au salon, avant chaque prestation.</p>
          </div>
        )}
      </div>
    </div>
  );
}
