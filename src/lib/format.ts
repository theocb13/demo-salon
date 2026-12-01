export const toMin = (t: string) => {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
};

export const fmtTime = (t: string) => {
  const [h, m] = t.split(":");
  return `${Number(h)} h ${m === "00" ? "" : m}`.trim();
};

export function formatDuration(min: number) {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h} h ${m}` : `${h} h`;
}
