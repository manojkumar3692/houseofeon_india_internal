// Editorial note groups follow the existing product scent profiles. The clock
// and relative weights are an illustrative animation, not longevity test data.
export type NoteKind = "flower" | "citrus" | "wood" | "spice" | "amber" | "musk" | "leaf" | "tonka" | "fruit" | "leather" | "water";
export type RitualNote = { name: string; kind: NoteKind; phase: 0 | 1 | 2 };
const n = (name: string, kind: NoteKind, phase: 0 | 1 | 2): RitualNote => ({ name, kind, phase });
export const ritualNotes: Record<string, RitualNote[]> = {
  riva: [n("Fruity nuance","fruit",0),n("Ylang-ylang","flower",0),n("Rose","flower",1),n("Jasmine","flower",1),n("Soft florals","flower",2)],
  "desert-tonka": [n("Warm spice","spice",0),n("Tonka","tonka",1),n("Amber","amber",1),n("Vanilla touch","flower",1),n("Warm woods","wood",2)],
  "arctic-wave": [n("Citrus","citrus",0),n("Aquatic notes","water",0),n("Marine accord","water",1),n("Fresh air","leaf",1),n("Clean woods","wood",2)],
  zyrox: [n("Citrus spark","citrus",0),n("Icy freshness","water",0),n("Minty cool","leaf",1),n("Clean musk","musk",2),n("Modern woods","wood",2)],
  rank: [n("Spice","spice",0),n("Leather touch","leather",1),n("Amber","amber",1),n("Woods","wood",2),n("Musk","musk",2)],
  syra: [n("Fruity sparkle","fruit",0),n("Floral accord","flower",1),n("Vanilla warmth","flower",1),n("Soft musk","musk",2),n("Elegant woods","wood",2)],
  "silent-gold": [n("Saffron touch","spice",0),n("Golden amber","amber",0),n("Smooth woods","wood",1),n("Resin","amber",1),n("Musk","musk",2)],
};
export const RITUAL_END = 480;
export function chapterAt(minutes: number) { return minutes < 30 ? 0 : minutes < 180 ? 1 : 2; }
export function notePresence(phase: number, minutes: number) {
  if (phase === 0) return Math.max(.06, Math.exp(-minutes / 55));
  if (phase === 1) return Math.max(.08, Math.exp(-Math.pow((minutes - 100) / 115, 2)));
  return .12 + .88 * (1 - Math.exp(-minutes / 170));
}
export function formatScentTime(minutes: number) {
  const total = Math.floor(minutes);
  return total < 60 ? `${total} min` : `${Math.floor(total / 60)}h ${String(total % 60).padStart(2, "0")}m`;
}
