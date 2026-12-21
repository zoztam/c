// Same normalisation as pipeline/lib.py norm(): used only to compare and search.
const MARKS = /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]/g;
const NBSP_BEFORE_MARK = /\u00A0(?=[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED])/g;

export function norm(s: string): string {
  return s
    .replace(NBSP_BEFORE_MARK, "")
    .replace(/\u0671/g, "\u0627")
    .replace(/[\u0622\u0623\u0625]/g, "\u0627")
    .replace(/\u0624/g, "\u0648")
    .replace(/\u0626/g, "\u0649")
    .replace(/\u0621/g, "")
    .replace(/[\u064A\u06CC]/g, "\u0649")
    .replace(/[\u06C1\u06BE]/g, "\u0647")
    .replace(/\u06A9/g, "\u0643")
    .replace(MARKS, "")
    .replace(/[^\u0621-\u064A\s]/g, " ")
    .replace(/\u0649/g, "\u064A")
    .replace(/\u0629/g, "\u0647")
    .replace(/\s+/g, " ")
    .trim();
}

const AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
export const ar = (n: number | string) => String(n).replace(/\d/g, (d) => AR_DIGITS[Number(d)]);

/** Highlight every occurrence of a normalised query inside an original (vocalised) text. */
export function highlightRanges(original: string, qNorm: string): [number, number][] {
  if (!qNorm) return [];
  // map each normalised character back to its index in the original string
  const map: number[] = [];
  let built = "";
  for (let i = 0; i < original.length; i++) {
    const n = norm(original[i]);
    if (n === "" || n === " ") {
      if (/\s/.test(original[i]) && !built.endsWith(" ")) {
        built += " ";
        map.push(i);
      }
      continue;
    }
    for (const ch of n) {
      built += ch;
      map.push(i);
    }
  }
  const out: [number, number][] = [];
  let from = 0;
  for (;;) {
    const idx = built.indexOf(qNorm, from);
    if (idx < 0) break;
    const end = idx + qNorm.length - 1;
    let stop = map[end] + 1;
    // keep the diacritics of the last matched letter inside the highlight
    while (stop < original.length && /[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/.test(original[stop])) stop++;
    out.push([map[idx], stop]);
    from = idx + qNorm.length;
  }
  return out;
}
