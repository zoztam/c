import { DATA_BASE, loadBidayaIndex } from "./data";
import type { Curation, FiqhPosition, NarratorLink, TopicEdit } from "./store";
import type { BidayaIndex, BookRef, Hub, Topic } from "./types";

const BASE = DATA_BASE;

/** What is already committed in the repository's curation files (verified by a person). */
export interface RepoCuration {
  narrator_links: { links: NarratorLink[] };
  fiqh_positions: { madhahib: Record<string, string>; entries: FiqhPosition[] };
  surah_aliases: { aliases: unknown[] };
}

let repo: Promise<RepoCuration> | null = null;
export function loadRepoCuration(): Promise<RepoCuration> {
  if (!repo) repo = fetch(BASE + "hub/curation.json").then((r) => r.json());
  return repo;
}

/** A topic as the reviewer currently sees it: the tool's suggestion with their edits applied. */
export function effectiveTopic(t: Topic, c: Curation): Topic {
  const e: TopicEdit | undefined = c.topics[t.id];
  if (!e) return t;
  const books: BookRef[] = [];
  t.books.forEach((b, i) => {
    const { removed, ...edit } = e.books?.[i] || {};
    if (!removed) books.push({ ...b, ...edit });
  });
  books.push(...(e.added || []));
  return {
    ...t,
    status: e.status || t.status,
    note: e.note ?? t.note,
    kutub: e.kutub || t.kutub,
    bidaya_ids: e.bidaya_ids || t.bidaya_ids,
    books,
  };
}

export const topicEdited = (id: string, c: Curation) => !!c.topics[id] && Object.keys(c.topics[id]).length > 0;

/** curation/knowledge-hub.json, in the repository format, with every edit applied. */
export async function exportHub(hub: Hub, c: Curation): Promise<object> {
  const idx: BidayaIndex = await loadBidayaIndex();
  const { kutub: _k, ...doc } = hub as Hub & Record<string, unknown>;
  void _k;
  return {
    ...doc,
    topics: hub.topics.map((t) => {
      const x = effectiveTopic(t, c);
      return {
        id: x.id, title: x.title, title_from: x.title_from, layer: x.layer, kutub: x.kutub,
        bidaya: x.bidaya_ids.map((i) => idx.kutub[i].title),
        books: x.books.map((b) => {
          const out: Record<string, unknown> = { role: b.role, title: b.title, author: b.author, in_tool: b.in_tool, where: b.where, status: b.status };
          if (b.source) out.source = b.source;
          return out;
        }),
        status: x.status, note: x.note,
      };
    }),
  };
}

export async function exportNarratorLinks(c: Curation): Promise<object> {
  const r = await loadRepoCuration();
  const all = [...r.narrator_links.links];
  for (const l of c.narratorLinks) if (!all.some((x) => x.key === l.key && x.taqrib === l.taqrib)) all.push(l);
  return { ...r.narrator_links, links: all };
}

export async function exportFiqhPositions(c: Curation): Promise<object> {
  const r = await loadRepoCuration();
  const key = (e: FiqhPosition) => `${e.topic}|${e.madhhab}|${e.text}`;
  const seen = new Set(r.fiqh_positions.entries.map(key));
  return { ...r.fiqh_positions, entries: [...r.fiqh_positions.entries, ...c.fiqhPositions.filter((e) => !seen.has(key(e)))] };
}

export function download(name: string, obj: unknown) {
  const blob = new Blob([JSON.stringify(obj, null, 1) + "\n"], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
