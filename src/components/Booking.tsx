"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import { allServices, categories, openingHours, type Service } from "@/lib/data";
import { fmtTime } from "@/lib/format";

type Step = 1 | 2 | 3 | 4;

const subscribe = () => () => {};
// La date du jour n'existe que côté navigateur : évite un écart entre serveur et client.
function useToday(): Date | null {
  return useSyncExternalStore(
    subscribe,
    () => todayKey,
    () => null,
  );
}
const now = typeof window !== "undefined" ? new Date() : null;
const todayKey = now ? new Date(now.getFullYear(), now.getMonth(), now.getDate()) : null;

const dayFmt = new Intl.DateTimeFormat("fr-FR", { weekday: "short" });
const dateFmt = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "short" });
const longFmt = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" });

const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};
const toTime = (min: number) =>
  `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;

// Créneaux « déjà pris » simulés, toujours les mêmes pour une date donnée.
function isTaken(date: Date, minutes: number) {
  const seed = date.getDate() * 31 + date.getMonth() * 7 + minutes;
  return (Math.sin(seed) * 10000) % 1 > 0.55 || (Math.sin(seed) * 10000) % 1 < -0.75;
}

function formatDuration(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m}` : `${h} h`;
}

export default function Booking() {
  const today = useToday();
  const [step, setStep] = useState<Step>(1);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [form, setForm] = useState({ name: "", phone: "", email: "" });

  const service: Service | undefined = allServices.find((s) => s.id === serviceId);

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
      out.push({ time: toTime(m), taken: isTaken(date, m) });
    }
    return out;
  }, [date, service, today]);

  const reset = () => {
    setStep(1);
    setServiceId(null);
    setDate(null);
    setTime(null);
    setDone(false);
    setForm({ name: "", phone: "", email: "" });
  };

  const stepsLabels = ["Prestation", "Date", "Horaire", "Coordonnées"];

  if (done && service && date && time) {
    return (
      <div className="rounded-3xl border border-ink/10 bg-white p-8 md:p-12" role="status" aria-live="polite">
        <div className="mx-auto flex max-w-lg flex-col items-center gap-5 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sage text-white">
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5" /></svg>
          </span>
          <h3 className="font-display text-3xl font-semibold">C&apos;est noté, {form.name.split(" ")[0]} !</h3>
          <p className="text-lg leading-relaxed text-muted">
            {service.name} le <strong className="text-ink">{longFmt.format(date)}</strong> à{" "}
            <strong className="text-ink">{fmtTime(time)}</strong>. Un SMS de confirmation vous serait envoyé au {form.phone}.
          </p>
          <p className="rounded-xl bg-sand px-4 py-3 text-sm text-muted">
            Démonstration : aucune réservation n&apos;a été envoyée.
          </p>
          <button type="button" onClick={reset} className="rounded-full border border-ink px-6 py-3 font-medium hover:bg-ink hover:text-cream">
            Faire une autre réservation
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-3xl border border-ink/10 bg-white p-5 md:p-10">
      <ol className="mb-8 grid grid-cols-4 gap-2" aria-label="Étapes de la réservation">
        {stepsLabels.map((label, i) => {
          const n = (i + 1) as Step;
          const active = n === step;
          const passed = n < step;
          return (
            <li key={label} className="flex flex-col gap-2">
              <span className={`h-1.5 rounded-full ${passed || active ? "bg-clay" : "bg-sand"}`} />
              <span className={`text-xs font-medium md:text-sm ${active ? "text-ink" : "text-muted"}`} aria-current={active ? "step" : undefined}>
                <span className="hidden sm:inline">{n}. </span>
                {label}
              </span>
            </li>
          );
        })}
      </ol>

      {step === 1 && (
        <fieldset>
          <legend className="mb-5 font-display text-2xl font-semibold">Quelle prestation ?</legend>
          <div className="grid gap-6 md:grid-cols-2">
            {categories.map((cat) => (
              <div key={cat.id}>
                <p className="mb-2 text-sm font-semibold tracking-wide text-clay uppercase">{cat.label}</p>
                <div className="flex flex-col gap-2">
                  {cat.services.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => {
                        setServiceId(s.id);
                        setTime(null);
                        setStep(2);
                      }}
                      className={`flex min-h-12 items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left transition-colors hover:border-clay ${
                        serviceId === s.id ? "border-clay bg-clay/5" : "border-ink/10"
                      }`}
                    >
                      <span>
                        <span className="block font-medium">{s.name}</span>
                        <span className="text-sm text-muted">{formatDuration(s.duration)}</span>
                      </span>
                      <span className="font-semibold">{s.price} €</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <fieldset>
          <legend className="mb-1 font-display text-2xl font-semibold">Quel jour ?</legend>
          <p className="mb-5 text-muted">{service?.name} · {service && formatDuration(service.duration)}</p>
          {days.length === 0 ? (
            <p className="text-muted">Chargement du calendrier…</p>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
              {days.map((d) => {
                const selected = date?.getTime() === d.getTime();
                return (
                  <button
                    key={d.toISOString()}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      setDate(d);
                      setTime(null);
                      setStep(3);
                    }}
                    className={`flex min-h-16 flex-col items-center justify-center rounded-xl border px-2 py-3 transition-colors hover:border-clay ${
                      selected ? "border-clay bg-clay text-white" : "border-ink/10"
                    }`}
                  >
                    <span className="text-sm capitalize">{dayFmt.format(d).replace(".", "")}</span>
                    <span className="font-semibold">{dateFmt.format(d).replace(".", "")}</span>
                  </button>
                );
              })}
            </div>
          )}
        </fieldset>
      )}

      {step === 3 && date && (
        <fieldset>
          <legend className="mb-1 font-display text-2xl font-semibold">À quelle heure ?</legend>
          <p className="mb-5 text-muted first-letter:uppercase">{longFmt.format(date)}</p>
          {slots.every((s) => s.taken) ? (
            <p className="text-muted">Plus de créneau disponible ce jour-là. Essayez une autre date.</p>
          ) : (
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-7">
              {slots.map((s) => (
                <button
                  key={s.time}
                  type="button"
                  disabled={s.taken}
                  aria-pressed={time === s.time}
                  aria-label={s.taken ? `${s.time}, complet` : s.time}
                  onClick={() => {
                    setTime(s.time);
                    setStep(4);
                  }}
                  className={`min-h-12 rounded-xl border px-2 py-3 font-medium transition-colors ${
                    s.taken
                      ? "cursor-not-allowed border-transparent bg-sand/60 text-muted line-through"
                      : time === s.time
                        ? "border-clay bg-clay text-white"
                        : "border-ink/10 hover:border-clay"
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
          className="grid gap-8 md:grid-cols-[1fr_320px]"
        >
          <fieldset className="flex flex-col gap-4">
            <legend className="mb-1 font-display text-2xl font-semibold">Vos coordonnées</legend>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Prénom et nom
              <input
                required
                autoComplete="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="rounded-xl border border-ink/15 bg-cream px-4 py-3 text-base font-normal"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Téléphone
              <input
                required
                type="tel"
                autoComplete="tel"
                pattern="[0-9\s+.\-]{10,}"
                title="Un numéro de téléphone valide, par exemple 06 12 34 56 78"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="rounded-xl border border-ink/15 bg-cream px-4 py-3 text-base font-normal"
              />
            </label>
            <label className="flex flex-col gap-2 text-sm font-medium">
              Email <span className="font-normal text-muted">(facultatif)</span>
              <input
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="rounded-xl border border-ink/15 bg-cream px-4 py-3 text-base font-normal"
              />
            </label>
            <p className="text-xs leading-relaxed text-muted">
              Vos coordonnées servent uniquement à gérer votre rendez-vous. Démonstration : rien n&apos;est envoyé.
            </p>
          </fieldset>

          <aside className="flex flex-col gap-4 rounded-2xl bg-cream p-6" aria-label="Récapitulatif">
            <p className="text-sm font-semibold tracking-wide text-clay uppercase">Récapitulatif</p>
            <dl className="flex flex-col gap-3 text-[15px]">
              <div className="flex justify-between gap-4"><dt className="text-muted">Prestation</dt><dd className="text-right font-medium">{service.name}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Date</dt><dd className="text-right font-medium first-letter:uppercase">{longFmt.format(date)}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Heure</dt><dd className="font-medium">{time}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-muted">Durée</dt><dd className="font-medium">{formatDuration(service.duration)}</dd></div>
              <div className="flex justify-between gap-4 border-t border-ink/10 pt-3"><dt className="font-medium">Total</dt><dd className="font-semibold">{service.price} €</dd></div>
            </dl>
            <p className="text-xs text-muted">Paiement sur place.</p>
            <button type="submit" className="mt-2 min-h-12 rounded-full bg-clay px-6 py-3 font-semibold text-white hover:bg-clay-dark">
              Confirmer le rendez-vous
            </button>
          </aside>
        </form>
      )}

      {step > 1 && (
        <button
          type="button"
          onClick={() => setStep((s) => (s - 1) as Step)}
          className="mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-muted hover:text-ink"
        >
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg>
          Étape précédente
        </button>
      )}
    </div>
  );
}
