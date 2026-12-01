"use client";

import { openingHours } from "@/lib/data";
import { fmtTime, toMin } from "@/lib/format";
import { useParisNow } from "@/lib/time";
import { requestBooking } from "@/lib/book";

const dayNames = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];
const toTime = (m: number) => `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

// « Dernière minute » : les créneaux encore libres aujourd'hui (simulés), ou le prochain jour d'ouverture.
export default function LastMinute() {
  const now = useParisNow();
  if (!now) return <p className="kicker min-h-11 text-graphite">Créneaux du jour…</p>;

  const today = openingHours.find((o) => o.dow === now.dow)?.hours;
  const free: string[] = [];
  if (today) {
    const start = Math.max(toMin(today[0]), Math.ceil((now.minutes + 45) / 30) * 30);
    for (let m = start; m + 30 <= toMin(today[1]) && free.length < 3; m += 30) {
      if (((m * 7 + now.dow * 13) % 5) < 2) free.push(toTime(m));
    }
  }

  if (free.length) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="kicker mr-1 flex items-center gap-2">
          <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-vermillon" />
          Dernière minute
        </span>
        {free.map((t) => (
          <button key={t} type="button" onClick={() => requestBooking({})} className="min-h-11 border border-jet/25 px-3 text-sm font-semibold tabular-nums transition-colors hover:border-jet hover:bg-jet hover:text-bone">
            {fmtTime(t)}
          </button>
        ))}
      </div>
    );
  }

  let next = "";
  for (let i = 1; i < 8; i++) {
    const d = (now.dow + i) % 7;
    const h = openingHours.find((o) => o.dow === d)?.hours;
    if (h) {
      next = `${i === 1 ? "demain" : dayNames[d]} dès ${fmtTime(h[0])}`;
      break;
    }
  }
  return (
    <p className="kicker flex min-h-11 items-center gap-2 text-graphite">
      <span aria-hidden="true" className="h-2 w-2 rounded-full bg-graphite" />
      Complet aujourd&apos;hui · prochains créneaux {next}
    </p>
  );
}
