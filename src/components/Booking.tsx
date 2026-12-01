"use client";

import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { allServices, categories, openingHours, team, type Service } from "@/lib/data";
import { fmtTime, formatDuration } from "@/lib/format";
import { onBookingRequest } from "@/lib/book";

type Step = 1 | 2 | 3 | 4;

const subscribe = () => () => {};
// La date du jour n'existe que côté navigateur : évite un écart entre serveur et client.
function useToday(): Date | null {
  return useSyncExternalStore(subscribe, () => todayKey, () => null);
}
const now = typeof window !== "undefined" ? new Date() : null;
const todayKey = now ? new Date(now.getFullYear(), now.getMonth(), now.getDate()) : null;

const dayFmt = new Intl.DateTimeFormat("fr-FR", { weekday: "short" });
const numFmt = new Intl.DateTimeFormat("fr-FR", { day: "numeric" });
const monthFmt = new Intl.DateTimeFormat("fr-FR", { month: "short" });
const longFmt = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" });

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const toTime = (min: number) => `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

// Créneaux « déjà pris » simulés, toujours les mêmes pour une date et un·e coiffeur·se donnés.
function isTaken(date: Date, minutes: number, stylist: string) {
  const seed = date.getDate() * 31 + date.getMonth() * 7 + minutes + stylist.length * 13;
  const v = (Math.sin(seed) * 10000) % 1;
  return v > 0.5 || v < -0.75;
}

const stepsLabels = ["Rituel", "Avec qui, quel jour", "Horaire", "Coordonnées"];

export default function Booking() {
  const today = useToday();
  const [step, setStep] = useState<Step>(1);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [stylistId, setStylistId] = useState<string>("any");
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "", note: "" });
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(
    () =>
      onBookingRequest(({ serviceId, stylistId }) => {
        setDone(false);
        setDate(null);
        setTime(null);
        if (stylistId) setStylistId(stylistId);
        if (serviceId) {
          setServiceId(serviceId);
          setStep(2);
        } else {
          setStep(1);
        }
      }),
    [],
  );

  const service: Service | undefined = allServices.find((s) => s.id === serviceId);
  const stylist = team.find((t) => t.id === stylistId);

  const days = useMemo(() => {
    if (!today) return [];
    const out: Date[] = [];
    for (let i = 0; out.length < 12 && i < 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      if (openingHours.find((o) => o.dow === d.getDay())?.hours) out.push(d);
    }
    return out;
  }, [today]);

  const slots = useMemo(() => {
    if (!date || !service) return [];
    const oh = openingHours.find((o) => o.dow === date.getDay())?.hours;
    if (!oh) return [];
    const [open, close] = oh.map(toMin);
    const isToday = today && date.getTime() === today.getTime();
    const nowMin = isToday ? new Date().getHours() * 60 + new Date().getMinutes() + 60 : 0;
    const out: { time: string; taken: boolean }[] = [];
    for (let m = open; m + service.duration <= close; m += 30) {
      if (m < nowMin) continue;
      out.push({ time: toTime(m), taken: isTaken(date, m, stylistId) });
    }
    return out;
  }, [date, service, today, stylistId]);

  const go = (s: Step) => {
    setStep(s);
    requestAnimationFrame(() => headingRef.current?.focus({ preventScroll: true }));
  };

  const reset = () => {
    setStep(1);
    setServiceId(null);
    setStylistId("any");
    setDate(null);
    setTime(null);
    setDone(false);
    setForm({ name: "", phone: "", email: "", note: "" });
  };

  if (done && service && date && time) {
    return (
      <div className="grid border border-jet bg-paper md:grid-cols-[1fr_1.2fr]" role="status" aria-live="polite">
        <div className="flex flex-col justify-between gap-10 bg-jet p-8 text-bone md:p-12">
          <p className="kicker text-blush">Confirmation</p>
          <p className="display text-6xl md:text-7xl">
            À très <em>vite</em>, {form.name.split(" ")[0]}.
          </p>
        </div>
        <div className="flex flex-col gap-6 p-8 md:p-12">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
            <div className="col-span-2"><dt className="kicker text-graphite">Rituel</dt><dd className="display mt-1 text-3xl">{service.name}</dd></div>
            <div><dt className="kicker text-graphite">Date</dt><dd className="mt-1 font-semibold first-letter:uppercase">{longFmt.format(date)}</dd></div>
            <div><dt className="kicker text-graphite">Heure</dt><dd className="mt-1 font-semibold">{fmtTime(time)}</dd></div>
            <div><dt className="kicker text-graphite">Avec</dt><dd className="mt-1 font-semibold">{stylist?.name ?? "La première personne disponible"}</dd></div>
            <div><dt className="kicker text-graphite">Total</dt><dd className="mt-1 font-semibold">{service.price} €, sur place</dd></div>
          </dl>
          <p className="border-t border-jet/15 pt-5 text-graphite">Un SMS de confirmation vous serait envoyé au {form.phone}, puis un rappel la veille.</p>
          <p className="bg-bone px-4 py-3 text-sm text-graphite">Démonstration : aucune réservation n&apos;a été envoyée.</p>
          <button type="button" onClick={reset} className="kicker ulink self-start py-2">Faire une autre réservation</button>
        </div>
      </div>
    );
  }

  return (
    <div className="border border-jet bg-paper">
      <ol className="grid grid-cols-4 border-b border-jet" aria-label="Étapes de la réservation">
        {stepsLabels.map((label, i) => {
          const n = (i + 1) as Step;
          const active = n === step;
          const passed = n < step;
          return (
            <li key={label} className={`border-jet px-3 py-3 md:px-5 md:py-4 ${i ? "border-l" : ""} ${active ? "bg-jet text-bone" : passed ? "text-jet" : "text-graphite/70"}`} aria-current={active ? "step" : undefined}>
              <span className="kicker block">{String(n).padStart(2, "0")}</span>
              <span className="mt-1 hidden text-sm font-medium sm:block">{label}</span>
            </li>
          );
        })}
      </ol>

      <div className="p-5 md:p-10">
        {step === 1 && (
          <fieldset>
            <legend>
              <h3 ref={headingRef} tabIndex={-1} className="display mb-8 text-4xl outline-none md:text-5xl">Quel rituel ?</h3>
            </legend>
            <div className="grid gap-x-10 gap-y-8 md:grid-cols-2">
              {categories.map((cat) => (
                <div key={cat.id}>
                  <p className="kicker mb-2 text-vermillon">{cat.label}</p>
                  <ul className="border-t border-jet/15">
                    {cat.services.map((s) => (
                      <li key={s.id} className="border-b border-jet/15">
                        <button
                          type="button"
                          onClick={() => {
                            setServiceId(s.id);
                            setTime(null);
                            go(2);
                          }}
                          className={`group flex min-h-14 w-full items-center justify-between gap-4 py-3 text-left ${serviceId === s.id ? "text-vermillon" : ""}`}
                        >
                          <span>
                            <span className="block font-semibold transition-transform group-hover:translate-x-1">{s.name}</span>
                            <span className="text-sm text-graphite">{formatDuration(s.duration)}</span>
                          </span>
                          <span className="font-semibold tabular-nums">{s.price} €</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && service && (
          <div className="flex flex-col gap-10">
            <div>
              <h3 ref={headingRef} tabIndex={-1} className="display text-4xl outline-none md:text-5xl">Avec qui, quel jour ?</h3>
              <p className="mt-2 text-graphite">{service.name} · {formatDuration(service.duration)} · {service.price} €</p>
            </div>
            <fieldset>
              <legend className="kicker mb-3 text-graphite">Coiffeur·se</legend>
              <div className="flex flex-wrap gap-2">
                {[{ id: "any", name: "Sans préférence" }, ...team].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    aria-pressed={stylistId === t.id}
                    onClick={() => setStylistId(t.id)}
                    className={`min-h-11 border px-4 py-2 font-medium transition-colors ${stylistId === t.id ? "border-jet bg-jet text-bone" : "border-jet/20 hover:border-jet"}`}
                  >
                    {t.name}
                  </button>
                ))}
              </div>
            </fieldset>
            <fieldset>
              <legend className="kicker mb-3 text-graphite">Date</legend>
              {days.length === 0 ? (
                <p className="text-graphite">Chargement du calendrier…</p>
              ) : (
                <div className="snap-x-strip -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-6 md:px-0">
                  {days.map((d) => {
                    const selected = date?.getTime() === d.getTime();
                    return (
                      <button
                        key={d.toISOString()}
                        type="button"
                        aria-pressed={selected}
                        aria-label={longFmt.format(d)}
                        onClick={() => {
                          setDate(d);
                          setTime(null);
                          go(3);
                        }}
                        className={`flex min-w-20 shrink-0 snap-start flex-col items-center border px-2 py-3 transition-colors ${selected ? "border-jet bg-jet text-bone" : "border-jet/20 hover:border-jet"}`}
                      >
                        <span className="kicker">{dayFmt.format(d).replace(".", "")}</span>
                        <span className="display text-4xl">{numFmt.format(d)}</span>
                        <span className="text-xs">{monthFmt.format(d).replace(".", "")}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </fieldset>
          </div>
        )}

        {step === 3 && date && (
          <fieldset>
            <legend>
              <h3 ref={headingRef} tabIndex={-1} className="display text-4xl outline-none md:text-5xl">À quelle heure ?</h3>
            </legend>
            <p className="mt-2 mb-8 text-graphite first-letter:uppercase">{longFmt.format(date)} · {stylist ? `avec ${stylist.name}` : "sans préférence"}</p>
            {slots.every((s) => s.taken) ? (
              <p className="text-graphite">Plus de créneau disponible ce jour-là. Essayez une autre date ou une autre personne.</p>
            ) : (
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-8">
                {slots.map((s) => (
                  <button
                    key={s.time}
                    type="button"
                    disabled={s.taken}
                    aria-pressed={time === s.time}
                    aria-label={s.taken ? `${s.time}, complet` : s.time}
                    onClick={() => {
                      setTime(s.time);
                      go(4);
                    }}
                    className={`min-h-12 border px-2 py-3 font-semibold tabular-nums transition-colors ${
                      s.taken ? "cursor-not-allowed border-transparent text-graphite/40 line-through" : time === s.time ? "border-jet bg-jet text-bone" : "border-jet/20 hover:border-jet"
                    }`}
                  >
                    {s.time}
                  </button>
                ))}
              </div>
            )}
          </fieldset>
        )}

        {step === 4 && service && date && time && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setDone(true);
            }}
            className="grid gap-10 md:grid-cols-[1fr_320px]"
          >
            <fieldset className="flex flex-col gap-5">
              <legend>
                <h3 ref={headingRef} tabIndex={-1} className="display mb-3 text-4xl outline-none md:text-5xl">Vos coordonnées</h3>
              </legend>
              {(
                [
                  { k: "name", label: "Prénom et nom", type: "text", auto: "name", required: true },
                  { k: "phone", label: "Téléphone", type: "tel", auto: "tel", required: true },
                  { k: "email", label: "Email (facultatif)", type: "email", auto: "email", required: false },
                ] as const
              ).map((f) => (
                <label key={f.k} className="flex flex-col gap-1">
                  <span className="kicker text-graphite">{f.label}</span>
                  <input
                    required={f.required}
                    type={f.type}
                    autoComplete={f.auto}
                    pattern={f.k === "phone" ? "[0-9\\s+.\\-]{10,}" : undefined}
                    title={f.k === "phone" ? "Un numéro valide, par exemple 06 12 34 56 78" : undefined}
                    value={form[f.k]}
                    onChange={(e) => setForm({ ...form, [f.k]: e.target.value })}
                    className="border-b border-jet/30 bg-transparent py-3 text-lg outline-none focus:border-jet"
                  />
                </label>
              ))}
              <label className="flex flex-col gap-1">
                <span className="kicker text-graphite">Un mot pour nous (facultatif)</span>
                <textarea
                  rows={2}
                  value={form.note}
                  onChange={(e) => setForm({ ...form, note: e.target.value })}
                  placeholder="Une photo d'inspiration, une allergie…"
                  className="resize-none border-b border-jet/30 bg-transparent py-3 text-lg outline-none placeholder:text-graphite/50 focus:border-jet"
                />
              </label>
              <p className="text-xs leading-relaxed text-graphite">Vos coordonnées servent uniquement à gérer votre rendez-vous. Démonstration : rien n&apos;est envoyé.</p>
            </fieldset>

            <aside className="flex flex-col gap-4 self-start bg-bone p-6" aria-label="Récapitulatif">
              <p className="kicker text-vermillon">Récapitulatif</p>
              <p className="display text-3xl">{service.name}</p>
              <dl className="flex flex-col gap-2 text-[15px]">
                <div className="flex justify-between gap-4"><dt className="text-graphite">Date</dt><dd className="text-right font-medium first-letter:uppercase">{longFmt.format(date)}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-graphite">Heure</dt><dd className="font-medium">{time}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-graphite">Avec</dt><dd className="font-medium">{stylist?.name ?? "Sans préférence"}</dd></div>
                <div className="flex justify-between gap-4"><dt className="text-graphite">Durée</dt><dd className="font-medium">{formatDuration(service.duration)}</dd></div>
                <div className="flex justify-between gap-4 border-t border-jet/15 pt-3"><dt className="font-semibold">Total</dt><dd className="font-semibold">{service.price} €</dd></div>
              </dl>
              <p className="text-xs text-graphite">Paiement sur place. Annulation gratuite jusqu&apos;à 24 h avant.</p>
              <button type="submit" className="kicker mt-2 min-h-12 bg-vermillon px-6 text-white hover:bg-vermillon-dark">Confirmer le rendez-vous</button>
            </aside>
          </form>
        )}

        {step > 1 && (
          <button type="button" onClick={() => go((step - 1) as Step)} className="kicker mt-10 inline-flex min-h-11 items-center gap-2 text-graphite hover:text-jet">
            ← Étape précédente
          </button>
        )}
      </div>
    </div>
  );
}
