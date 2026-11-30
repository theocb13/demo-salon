"use client";

import { openingHours } from "@/lib/data";
import { fmtTime, toMin } from "@/lib/format";
import { useParisNow } from "@/lib/time";

const dayNames = ["dimanche", "lundi", "mardi", "mercredi", "jeudi", "vendredi", "samedi"];

function nextOpening(dow: number, minutes: number) {
  for (let i = 0; i < 8; i++) {
    const d = (dow + i) % 7;
    const h = openingHours.find((o) => o.dow === d)?.hours;
    if (!h) continue;
    if (i === 0 && minutes >= toMin(h[0])) continue;
    const when = i === 0 ? "aujourd'hui" : i === 1 ? "demain" : dayNames[d];
    return `${when} à ${fmtTime(h[0])}`;
  }
  return null;
}

export default function OpenStatus({ tone = "light" }: { tone?: "light" | "dark" }) {
  const now = useParisNow();
  const base =
    tone === "dark"
      ? "bg-cream/95 text-ink"
      : "bg-white text-ink border border-ink/10";

  if (!now) {
    return <span className={`inline-flex w-fit min-h-9 items-center rounded-full px-4 py-2 text-sm font-semibold ${base}`}>Horaires ci-dessous</span>;
  }

  const today = openingHours.find((o) => o.dow === now.dow)?.hours;
  const isOpen = !!today && now.minutes >= toMin(today[0]) && now.minutes < toMin(today[1]);
  const closingSoon = isOpen && toMin(today![1]) - now.minutes <= 30;

  return (
    <span role="status" className={`inline-flex w-fit min-h-9 items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ${base}`}>
      <span aria-hidden="true" className={`h-2.5 w-2.5 rounded-full ${isOpen ? (closingSoon ? "bg-amber-500" : "bg-green-600") : "bg-red-600"}`} />
      {isOpen
        ? closingSoon
          ? `Ferme bientôt · jusqu'à ${fmtTime(today![1])}`
          : `Ouvert maintenant · jusqu'à ${fmtTime(today![1])}`
        : `Fermé · ouvre ${nextOpening(now.dow, now.minutes)}`}
    </span>
  );
}
