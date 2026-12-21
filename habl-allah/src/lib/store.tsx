import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { BookRef, Status, View } from "./types";

export interface Layers {
  sunnah: boolean;
  links: boolean;
  fiqh: boolean;
}

/** One edit to a suggested book of a topic (index into the topic's books). */
export interface BookEdit {
  status?: Status;
  where?: string;
  title?: string;
  author?: string;
  role?: string;
  removed?: boolean;
}

export interface TopicEdit {
  status?: Status;
  note?: string;
  books?: Record<number, BookEdit>;
  added?: BookRef[];
  kutub?: string[];
  bidaya_ids?: number[];
}

export interface NarratorLink { key: string; form: string; taqrib: number; at: string; verified_by?: string }
export interface FiqhPosition {
  topic: string; madhhab: string; text: string; book: string; volume: string; page: string; verified_by: string; at: string;
}

/** Reviewer edits, kept in this browser until exported to the curation files. */
export interface Curation {
  topics: Record<string, TopicEdit>;
  narratorLinks: NarratorLink[];
  fiqhPositions: FiqhPosition[];
}

const EMPTY: Curation = { topics: {}, narratorLinks: [], fiqhPositions: [] };
const KEY = "habl-allah.curation.v1";

interface Store {
  view: View;
  trail: View[];
  go: (v: View) => void;
  back: () => void;
  jump: (i: number) => void;
  home: () => void;
  layers: Layers;
  setLayer: (k: keyof Layers, on: boolean) => void;
  fiqhTopic: string | null;
  setFiqhTopic: (id: string | null) => void;
  overlay: null | "hub" | "audit" | "guide";
  setOverlay: (o: null | "hub" | "audit" | "guide") => void;
  curation: Curation;
  setCuration: (fn: (c: Curation) => Curation) => void;
}

const Ctx = createContext<Store | null>(null);

const same = (a: View, b: View) => JSON.stringify(a) === JSON.stringify(b);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [trail, setTrail] = useState<View[]>([{ kind: "home" }]);
  const [layers, setLayers] = useState<Layers>({ sunnah: true, links: true, fiqh: false });
  const [fiqhTopic, setFiqhTopic] = useState<string | null>(null);
  const [overlay, setOverlay] = useState<Store["overlay"]>(() =>
    localStorage.getItem("habl-allah.seen-guide") ? null : "guide");
  const [curation, setCurationState] = useState<Curation>(() => {
    try {
      return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
    } catch {
      return EMPTY;
    }
  });

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(curation));
  }, [curation]);

  const go = useCallback((v: View) => {
    setTrail((t) => {
      if (same(t[t.length - 1], v)) return t;
      const existing = t.findIndex((x) => same(x, v));
      if (existing >= 0) return t.slice(0, existing + 1);
      return [...t, v].slice(-12);
    });
  }, []);
  const back = useCallback(() => setTrail((t) => (t.length > 1 ? t.slice(0, -1) : t)), []);
  const jump = useCallback((i: number) => setTrail((t) => t.slice(0, i + 1)), []);
  const home = useCallback(() => setTrail([{ kind: "home" }]), []);
  const setLayer = useCallback((k: keyof Layers, on: boolean) => setLayers((l) => ({ ...l, [k]: on })), []);
  const setCuration = useCallback((fn: (c: Curation) => Curation) => setCurationState(fn), []);

  const value = useMemo<Store>(() => ({
    view: trail[trail.length - 1], trail, go, back, jump, home, layers, setLayer,
    fiqhTopic, setFiqhTopic, overlay, setOverlay, curation, setCuration,
  }), [trail, go, back, jump, home, layers, setLayer, fiqhTopic, overlay, curation, setCuration]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore(): Store {
  const s = useContext(Ctx);
  if (!s) throw new Error("StoreProvider missing");
  return s;
}
