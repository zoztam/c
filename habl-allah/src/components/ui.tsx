import { useEffect, useState, type ReactNode } from "react";
import { ar } from "../lib/arabic";
import { loadManifest } from "../lib/data";
import type { Source } from "../lib/types";
import { useStore } from "../lib/store";

/**
 * Loads something for the given deps. A result is returned only while the deps it was loaded for are
 * still the current ones, so the text of one ayah, hadith or book can never appear under the heading
 * of another, not even for one frame.
 */
export function useAsync<T>(fn: () => Promise<T>, deps: unknown[]): { data: T | null; error: string | null; loading: boolean } {
  const [state, setState] = useState<{ deps: unknown[]; data: T | null; error: string | null } | null>(null);
  useEffect(() => {
    let live = true;
    fn().then(
      (data) => live && setState({ deps, data, error: null }),
      (e) => live && setState({ deps, data: null, error: String(e?.message || e) }),
    );
    return () => { live = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  const current = state && state.deps.length === deps.length && state.deps.every((d, i) => Object.is(d, deps[i]));
  return current ? { data: state.data, error: state.error, loading: false } : { data: null, error: null, loading: true };
}

export const Loading = ({ label = "جارٍ التحميل…" }: { label?: string }) => (
  <div className="loading"><span className="spinner" />{label}</div>
);

export const ErrorNote = ({ error }: { error: string }) => (
  <div className="note note-error">تعذّر التحميل: {error}</div>
);

export function Section({ title, count, children, right, open = true }: { title: string; count?: number; children: ReactNode; right?: ReactNode; open?: boolean }) {
  const [isOpen, setOpen] = useState(open);
  return (
    <section className={`section ${isOpen ? "open" : ""}`}>
      <header onClick={() => setOpen(!isOpen)}>
        <h3>{title}{count != null && <span className="count">{ar(count)}</span>}</h3>
        <div className="section-right" onClick={(e) => e.stopPropagation()}>{right}</div>
        <span className="chev">{isOpen ? "▾" : "◂"}</span>
      </header>
      {isOpen && <div className="section-body">{children}</div>}
    </section>
  );
}

/** Where a piece of text comes from, and how it was checked. Click to open the audit page. */
export function SourceBadge({ source, check, tone = "ok" }: { source: string; check?: string; tone?: "ok" | "warn" | "info" }) {
  const { setOverlay } = useStore();
  const [src, setSrc] = useState<Source | null>(null);
  useEffect(() => { loadManifest().then((m) => setSrc(m.sources.find((s) => s.id === source) || null)); }, [source]);
  return (
    <button className={`source-badge tone-${tone}`} onClick={() => setOverlay("audit")} title={src ? `${src.title_ar}\n${src.mirror}\n${src.pin.type}: ${src.pin.value}` : source}>
      <span className="sb-icon">{tone === "ok" ? "✓" : tone === "warn" ? "!" : "i"}</span>
      <span className="sb-text">{src ? shortTitle(src.title_ar) : source}{check ? ` · ${check}` : ""}</span>
    </button>
  );
}

function shortTitle(t: string) {
  const i = t.indexOf(" – ");
  return i > 0 ? t.slice(0, i) : t.length > 48 ? t.slice(0, 48) + "…" : t;
}

export function NextSteps({ items }: { items: { label: string; hint?: string; onClick: () => void; disabled?: boolean }[] }) {
  const usable = items.filter((x) => !x.disabled);
  if (!usable.length) return null;
  return (
    <div className="next-steps">
      <div className="ns-title">ماذا بعد؟</div>
      <div className="ns-items">
        {usable.map((x, i) => (
          <button key={i} className="ns-item" onClick={x.onClick}>
            <span className="ns-label">{x.label}</span>
            {x.hint && <span className="ns-hint">{x.hint}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

export const StatusChip = ({ status }: { status: "suggested" | "verified" | "rejected" | "empty" }) => (
  <span className={`status-chip st-${status}`}>
    {status === "suggested" ? "مقترح — للتحقق" : status === "verified" ? "تم التحقق" : status === "rejected" ? "مرفوض" : "لم يُدخل بعد"}
  </span>
);

/** Text with ranges highlighted (ranges are character offsets into the original text). */
export function Marked({ text, ranges, className }: { text: string; ranges: [number, number][]; className?: string }) {
  if (!ranges.length) return <span className={className}>{text}</span>;
  const parts: ReactNode[] = [];
  let at = 0;
  [...ranges].sort((a, b) => a[0] - b[0]).forEach(([s, e], i) => {
    if (s < at) return;
    if (s > at) parts.push(text.slice(at, s));
    parts.push(<mark key={i}>{text.slice(s, e)}</mark>);
    at = e;
  });
  parts.push(text.slice(at));
  return <span className={className}>{parts}</span>;
}

/** Tafsir text: footnotes [[...]] become small notes; ﴿quotes﴾ are styled. Text is not altered. */
export function TafsirText({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const rx = /(\[\[[\s\S]*?\]\])|(﴿[^﴾]*﴾)/g;
  let at = 0, m: RegExpExecArray | null, k = 0;
  while ((m = rx.exec(text))) {
    if (m.index > at) parts.push(text.slice(at, m.index));
    if (m[1]) parts.push(<span key={k++} className="fn" title="حاشية المحقق في المصدر">{m[1]}</span>);
    else parts.push(<span key={k++} className="q-quote">{m[2]}</span>);
    at = m.index + m[0].length;
  }
  parts.push(text.slice(at));
  return <div className="tafsir-text">{parts}</div>;
}
