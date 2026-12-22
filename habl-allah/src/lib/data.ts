import type {
  AyahLinks, Ayah, BidayaIndex, BidayaPara, Check, Edition, Hadith, HadithBook, HadithLink, Hub,
  Kitab, Manifest, Spark, Surah, TafsirGroup, Taqrib,
} from "./types";

/**
 * Where the audited data lives. In development Vite serves public/ at the root; the built app
 * (app/) reads the same single copy at ../public/data/, so the data is never duplicated.
 */
export const DATA_BASE: string = import.meta.env.DEV ? `${import.meta.env.BASE_URL}data/` : "../public/data/";
const BASE = DATA_BASE;
const cache = new Map<string, Promise<unknown>>();

/**
 * True in the single-file edition (scripts/pack.mjs): every data file sits inside the page as a gzip
 * block, so the tool opens with a double click and needs neither a server nor the internet.
 */
export const EMBEDDED: boolean = import.meta.env.MODE === "single";

async function unpack(path: string): Promise<string> {
  const el = document.getElementById(`d:${path}`);
  if (!el) throw new Error(`${path}: غير موجود في الملف`);
  const bin = atob(el.textContent || "");
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
}

/** Reads one file of the audited data, from the server or from the page itself. */
export function readJson<T>(path: string): Promise<T> {
  let p = cache.get(path) as Promise<T> | undefined;
  if (!p) {
    p = EMBEDDED
      ? unpack(path).then((t) => JSON.parse(t) as T)
      : fetch(BASE + path).then((r) => {
        if (!r.ok) throw new Error(`${path}: ${r.status}`);
        return r.json() as Promise<T>;
      });
    p.catch(() => cache.delete(path));
    cache.set(path, p);
  }
  return p;
}

export const dataUrl = (path: string) => BASE + path;
const get = readJson;

export const loadManifest = () => get<Manifest>("manifest.json");
export const loadSurahs = () => get<Surah[]>("quran/surahs.json");
export const loadSurahText = (s: number) => get<{ n: number; ayahs: Ayah[] }>(`quran/s/${s}.json`);
export const loadQuranSearch = () => get<{ s: number[]; a: number[]; t: string[] }>("quran/search.json");
export const loadEditions = () => get<Edition[]>("tafsir/editions.json");
export const loadBooks = () => get<HadithBook[]>("hadith/books.json");
export const loadKitab = (book: string, k: number) => get<Kitab>(`hadith/${book}/${k}.json`);
export const loadKitabFull = (book: string, k: number) => get<Record<string, string>>(`hadith/${book}/${k}.full.json`);
export const loadHadithSearch = (book: string) => get<{ id: string[]; m: string[]; i: string[] }>(`hadith/search-${book}.json`);
export const loadAyahLinks = (s: number) => get<AyahLinks>(`links/ayah/${s}.json`);
export const loadHadithLinks = (s: number) => get<Record<string, HadithLink[]>>(`links/hadith/${s}.json`);
export const loadSparks = () => get<Spark[]>("links/sparks.json");
export const loadNames = () => get<Record<string, [string, string[]]>>("rijal/names.json");
export const loadTaqrib = () => get<Taqrib>("rijal/taqrib.json");
export const loadTaqribSearch = () => get<string[]>("rijal/taqrib-search.json");
export const loadHub = () => get<Hub>("hub/knowledge-hub.json");
export const loadBidayaIndex = () => get<BidayaIndex>("fiqh/bidaya/index.json");
export const loadBidaya = (i: number) => get<{ title: string; paras: BidayaPara[] }>(`fiqh/bidaya/${i}.json`);
export const loadReport = () => get<Check[]>("audit/report.json");

export function parseHadithId(id: string): { book: "bukhari" | "muslim"; k: number; i: number } {
  const m = /^([bm])(\d+)\.(\d+)$/.exec(id);
  if (!m) throw new Error(`bad hadith id ${id}`);
  return { book: m[1] === "b" ? "bukhari" : "muslim", k: Number(m[2]), i: Number(m[3]) };
}

export async function loadHadith(id: string): Promise<{ h: Hadith; kitab: Kitab; book: HadithBook }> {
  const { book, k } = parseHadithId(id);
  const [kitab, books] = await Promise.all([loadKitab(book, k), loadBooks()]);
  const h = kitab.items.find((x) => x.id === id);
  if (!h) throw new Error(`hadith ${id} not found`);
  return { h, kitab, book: books.find((b) => b.id === book)! };
}

// ---------------------------------------------------------------- tafsir

export interface TafsirResult {
  from: number;
  to: number;
  text: string;
  /** local: shipped with the site; verified: SHA-256 checked just now and matched; mismatch: refused */
  integrity: "local" | "verified" | "mismatch" | "absent";
  url?: string;
}

async function sha256hex(text: string): Promise<string> {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
}

const remoteCache = new Map<string, Promise<TafsirResult>>();

export async function loadTafsir(ed: Edition, s: number, a: number): Promise<TafsirResult> {
  if (ed.hosting === "local") {
    const groups = await get<TafsirGroup[]>(`tafsir/${ed.id}/${s}.json`);
    const g = groups.find(([f, t]) => f <= a && a <= t);
    return g ? { from: g[0], to: g[1], text: g[2], integrity: "local" } : { from: a, to: a, text: "", integrity: "absent" };
  }
  const index = await get<[number, number, string][]>(`tafsir-index/${ed.id}/${s}.json`);
  const g = index.find(([f, t]) => f <= a && a <= t);
  if (!g) return { from: a, to: a, text: "", integrity: "absent" };
  const key = `${ed.id}/${s}/${g[0]}`;
  let p = remoteCache.get(key);
  if (!p) {
    const url = ed.url!.replace("{s}", String(s)).replace("{a}", String(g[0]));
    const source: Promise<{ text: string }> = EMBEDDED
      ? get<Record<string, string>>(`tafsir-full/${ed.id}/${s}.json`).then((x) => ({ text: x[g[0]] ?? "" }))
      : fetch(url).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json() as Promise<{ text: string }>;
      });
    // the hash is checked in both editions: a text that differs by one letter is refused
    p = source
      .then(async ({ text }) => {
        const h = (await sha256hex(text)).slice(0, 32);
        return h === g[2]
          ? { from: g[0], to: g[1], text, integrity: "verified" as const, url }
          : { from: g[0], to: g[1], text: "", integrity: "mismatch" as const, url };
      });
    p.catch(() => remoteCache.delete(key));
    remoteCache.set(key, p);
  }
  return p;
}
