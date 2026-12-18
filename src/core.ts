// ara1669 — Ornithology Field Log: bird observation log with behavior notes.
// Local-first, zero dependencies. Demo data is fictional and fixed
// (reference date 2026-12-18) so output is deterministic offline.
export interface Item { name: string; value: number; secondary: number }
export interface Summary {
  agent: string; count: number; total: number; average: number;
  top: string; top_value: number; top_share_pct: number;
  secondary_average: number; reference_date: string;
}
export const PORT = 16690;
// value = Observations; secondary = Watch minutes
export const DEMO: Item[] = [
  { name: "Rufous-bellied thrush", value: 18, secondary: 45 },
  { name: "Great kiskadee", value: 24, secondary: 60 },
  { name: "Blue dacnis", value: 9, secondary: 30 },
  { name: "Burrowing owl", value: 6, secondary: 50 },
  { name: "Southern lapwing", value: 15, secondary: 40 },
  { name: "Violaceous euphonia", value: 11, secondary: 35 },
];
const r2 = (v: number) => Math.round(v * 100) / 100;
export function analyze(items: Item[]): Summary {
  const s: Summary = { agent: "ara1669", count: items.length, total: 0, average: 0, top: "", top_value: 0, top_share_pct: 0, secondary_average: 0, reference_date: "2026-12-18" };
  if (!items.length) return s;
  const total = items.reduce((a, i) => a + i.value, 0);
  const top = [...items].sort((a, b) => b.value - a.value)[0];
  s.total = r2(total); s.average = r2(total / items.length);
  s.secondary_average = r2(items.reduce((a, i) => a + i.secondary, 0) / items.length);
  s.top = top.name; s.top_value = top.value;
  s.top_share_pct = total > 0 ? Math.round(top.value / total * 1000) / 10 : 0;
  return s;
}
/** Observation effort index (pts), from Birds counted (a) and Minutes watched (b). */
export function helper(a: number, b: number): number { return a * 3 + b * 0.5 + (0); }
export function level(v: number): string { return v < 40 ? "low" : v < 80 ? "moderate" : "high"; }
export function demo() {
  return { agent: "ara1669", name: "Ornithology Field Log", reference_date: "2026-12-18", items: DEMO, summary: analyze(DEMO) };
}
export function grafico(): string {
  const mx = Math.max(...DEMO.map((i) => i.value));
  let bars = "";
  DEMO.forEach((it, i) => {
    const hgt = (it.value / mx * 220).toFixed(1); const x = 70 + i * 105;
    bars += `<rect x="${x}" y="${(280 - Number(hgt)).toFixed(1)}" width="62" height="${hgt}" rx="8" fill="#facc15"/><text x="${x + 31}" y="302" fill="#dbe7ff" font-size="12" text-anchor="middle">${it.name.slice(0, 16)}</text><text x="${x + 31}" y="${(268 - Number(hgt)).toFixed(1)}" fill="#fff" font-size="14" text-anchor="middle">${it.value}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="760" height="340" viewBox="0 0 760 340"><rect width="760" height="340" fill="#070a12"/><text x="30" y="38" fill="#fff" font-size="24" font-family="sans-serif">ara1669 — Ornithology Field Log</text><text x="30" y="62" fill="#facc15" font-size="15" font-family="sans-serif">Observations</text>${bars}</svg>\n`;
}
