import { norm } from "./arabic";
import { loadHadithSearch, loadHub, loadNames, loadQuranSearch, loadTaqribSearch } from "./data";

export interface SearchResults {
  q: string;
  ayahs: { s: number; a: number }[];
  hadith: { id: string; where: "matn" | "isnad" }[];
  narrators: { key: string; label: string; count: number }[];
  taqrib: number[]; // indexes into taqrib entries
  topics: string[];
  truncated: Record<string, boolean>;
}

const LIMIT = { ayahs: 300, hadith: 300, narrators: 40, taqrib: 40, topics: 40 };

/** Every search is a plain text match on normalised text: no stemming, no guessing. */
export async function search(query: string): Promise<SearchResults> {
  const q = norm(query);
  const res: SearchResults = { q, ayahs: [], hadith: [], narrators: [], taqrib: [], topics: [], truncated: {} };
  if (q.length < 2) return res;
  const [quran, b, m, names, taqrib, hub] = await Promise.all([
    loadQuranSearch(), loadHadithSearch("bukhari"), loadHadithSearch("muslim"), loadNames(), loadTaqribSearch(), loadHub(),
  ]);
  for (let i = 0; i < quran.t.length; i++) {
    if (quran.t[i].includes(q)) {
      if (res.ayahs.length >= LIMIT.ayahs) { res.truncated.ayahs = true; break; }
      res.ayahs.push({ s: quran.s[i], a: quran.a[i] });
    }
  }
  outer: for (const idx of [b, m]) {
    for (let i = 0; i < idx.id.length; i++) {
      const where = idx.m[i].includes(q) ? "matn" : idx.i[i].includes(q) ? "isnad" : null;
      if (where) {
        if (res.hadith.length >= LIMIT.hadith) { res.truncated.hadith = true; break outer; }
        res.hadith.push({ id: idx.id[i], where });
      }
    }
  }
  const nameHits = Object.entries(names)
    .filter(([k]) => k.includes(q))
    .map(([key, [label, ids]]) => ({ key, label, count: ids.length }))
    .sort((x, y) => (x.key === q ? -1 : y.key === q ? 1 : y.count - x.count));
  res.truncated.narrators = nameHits.length > LIMIT.narrators;
  res.narrators = nameHits.slice(0, LIMIT.narrators);
  for (let i = 0; i < taqrib.length && res.taqrib.length < LIMIT.taqrib; i++) {
    if (taqrib[i].includes(q)) res.taqrib.push(i);
  }
  res.topics = hub.topics.filter((t) => norm(t.title).includes(q)).map((t) => t.id);
  return res;
}

/**
 * Taqrib entries whose name zone (the words before Ibn Hajar's grading) contains every word of a
 * narrator name, in order. `extra` words (typed by the user to narrow down) may appear anywhere.
 */
export async function taqribCandidates(name: string, limit = 12, extra = ""): Promise<{ hits: number[]; total: number }> {
  const clean = (x: string) => norm(x).split(" ").filter((w) => w.length > 1 && w !== "بن" && w !== "ابن");
  const words = clean(name);
  const more = clean(extra);
  if (!words.length) return { hits: [], total: 0 };
  const keys = await loadTaqribSearch();
  const same = (x: string, w: string) => x === w || x === "ال" + w || w === "ال" + x;
  const scored: [number, number][] = [];
  keys.forEach((k, i) => {
    const kw = k.split(" ");
    let pos = 0, hit = 0;
    for (const w of words) {
      const j = kw.findIndex((x, idx) => idx >= pos && same(x, w));
      if (j >= 0) { hit++; pos = j + 1; }
    }
    if (hit === words.length && more.every((w) => kw.some((x) => same(x, w) || x.includes(w)))) {
      scored.push([i, kw.findIndex((x) => same(x, words[0]))]);
    }
  });
  scored.sort((a, b) => a[1] - b[1] || a[0] - b[0]);
  return { hits: scored.slice(0, limit).map(([i]) => i), total: scored.length };
}
