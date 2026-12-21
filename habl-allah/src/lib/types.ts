export type Place = "makkah" | "madinah";

export interface Surah {
  n: number;
  name: string;
  name_en: string;
  ayahs: number;
  order: number;
  place: Place;
  page: number;
  juz: number;
}

export interface Ayah {
  a: number;
  u: string; // Uthmani text, KFGQPC
  i: string; // imla'i text, KFGQPC
  p: number;
  j: number;
}

export interface Edition {
  id: string;
  title: string;
  author: string;
  source: string;
  hosting: "local" | "remote";
  brief?: boolean;
  fiqh?: boolean;
  qul?: string;
  url?: string;
  ayahs_with_text: number;
}

/** [from, to, text] */
export type TafsirGroup = [number, number, string];

export interface HadithBook {
  id: "bukhari" | "muslim";
  title: string;
  source: string;
  segmentation: "manual" | "automatic";
  segmentation_ar: string;
  count: number;
  kutub: { k: number; title: string; count: number }[];
  duplicate_numbers: string[];
}

export interface Hadith {
  id: string;
  n: string;
  bab: string | null;
  isnad: string;
  matn: string;
  grade: string;
  nr: [number, number][];
  x: [number, number] | null; // similarity with second digitization, its number there
  qa?: [number, number, number, "q" | "w"][];
  sim?: [string, number][];
}

export interface Kitab {
  k: number;
  title: string;
  items: Hadith[];
}

/** out: [s2, a2, a2end, edition, verified, groupTo] */
export type OutLink = [number, number, number, string, 0 | 1, number];
/** in: [s, from, to, edition, verified] */
export type InLink = [number, number, number, string, 0 | 1];

export interface AyahLinks {
  out: Record<string, OutLink[]>;
  in: Record<string, InLink[]>;
}

/** [hadithId, type, ayahEnd] */
export type HadithLink = [string, "q" | "w", number];
/** [hadithId, s, a, aEnd, type] */
export type Spark = [string, number, number, number, "q" | "w"];

export interface TaqribEntry {
  n: number;
  t: string;
  p: number | null;
  c: string[];
}

export interface Taqrib {
  source: string;
  edition: string;
  key: string;
  entries: TaqribEntry[];
}

export interface BookRef {
  role: string;
  title: string;
  author: string;
  in_tool: boolean;
  where: string;
  status: Status;
  source?: string;
}

export type Status = "suggested" | "verified" | "rejected";

export interface Topic {
  id: string;
  title: string;
  title_from: string;
  layer: string;
  kutub: string[];
  bidaya: string[];
  bidaya_ids: number[];
  books: BookRef[];
  status: Status;
  note: string;
}

export interface Hub {
  layers: Record<string, string>;
  roles: Record<string, string>;
  topics: Topic[];
  references: Record<string, BookRef[]>;
  kutub: Record<string, { title: string; count: number }>;
}

export interface BidayaIndex {
  source: string;
  edition: string;
  kutub: { i: number; title: string; from: [number, number] | null; to: [number, number] | null; paras: number }[];
}

/** [text, [volume, page], mentions] */
export type BidayaPara = [string, [number, number] | null, string[]];

export interface Source {
  id: string;
  role: string;
  kind: string;
  title_ar: string;
  title_en: string;
  publisher: string;
  mirror: string;
  pin: { type: string; value: string; commit?: string; integrity?: string };
  license: string;
  notes_ar?: string;
  locked_files: number;
  locked_bytes: number;
}

export interface Manifest {
  built: string;
  code_commit: string;
  motto: { s: number; a: number; text: string; full: string };
  hijra: { order: number; clean: boolean };
  sources: Source[];
  audit_status: Record<string, number>;
}

export interface Check {
  id: string;
  status: "pass" | "warn" | "fail" | "info";
  title_ar: string;
  summary_ar: string;
  details: string | null;
  numbers: Record<string, number | boolean>;
}

export type View =
  | { kind: "home" }
  | { kind: "surah"; s: number }
  | { kind: "ayah"; s: number; a: number }
  | { kind: "hadith"; id: string }
  | { kind: "kitab"; book: string; k: number }
  | { kind: "narrator"; key: string; label: string }
  | { kind: "taqrib"; n: number }
  | { kind: "fiqh"; topic?: string }
  | { kind: "search"; q: string };
