import { useMemo, useState } from "react";
import { ar, highlightRanges, norm } from "../lib/arabic";
import { loadHadith, loadHub, loadSurahText, loadTaqrib } from "../lib/data";
import { search } from "../lib/search";
import { useStore } from "../lib/store";
import type { Surah } from "../lib/types";
import { ErrorNote, Loading, Marked, useAsync } from "./ui";

type Tab = "ayahs" | "hadith" | "narrators" | "taqrib" | "topics";
const TABS: [Tab, string][] = [["ayahs", "الآيات"], ["hadith", "الأحاديث"], ["narrators", "الرواة في الأسانيد"], ["taqrib", "تراجم التقريب"], ["topics", "الموضوعات"]];

export function SearchPanel({ q, surahs }: { q: string; surahs: Surah[] }) {
  const r = useAsync(() => search(q), [q]);
  const [tab, setTab] = useState<Tab | null>(null);
  if (r.error) return <ErrorNote error={r.error} />;
  if (!r.data) return <Loading label="جارٍ البحث في كل المصادر…" />;
  const res = r.data;
  const counts: Record<Tab, number> = { ayahs: res.ayahs.length, hadith: res.hadith.length, narrators: res.narrators.length, taqrib: res.taqrib.length, topics: res.topics.length };
  const active = tab ?? (TABS.find(([k]) => counts[k] > 0)?.[0] || "ayahs");
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  return (
    <div className="pv">
      <div className="pv-head">
        <div className="eyebrow">نتائج البحث</div>
        <h2>«{q}»</h2>
        {res.q.length < 2 ? (/\d/.test(q) ? null : <p className="muted">اكتب حرفين على الأقل.</p>) : total === 0 ? (
          <p className="muted">لا نتائج. البحث مطابقة نصية بعد توحيد الهمزات والتاء المربوطة والياء وحذف التشكيل؛ جرّب كلمة أقصر أو بلا «ال».</p>
        ) : <p className="muted small">مطابقة نصية حرفية (بعد حذف التشكيل وتوحيد صور الهمزة)، بلا اشتقاق ولا تخمين.</p>}
      </div>
      <BestMatch q={q} res={res} surahs={surahs} />
      <Widen q={res.q} counts={counts} />
      <div className="tabs">
        {TABS.map(([k, label]) => (
          <button key={k} className={`tab ${active === k ? "active" : ""}`} disabled={!counts[k]} onClick={() => setTab(k)}>
            {label} <span className="count">{ar(counts[k])}{res.truncated[k] ? "+" : ""}</span>
          </button>
        ))}
      </div>
      {res.truncated[active] && <p className="note note-info">النتائج كثيرة؛ عُرض أولها. ضيّق البحث بكلمة إضافية.</p>}
      {active === "ayahs" && <AyahResults items={res.ayahs} q={res.q} surahs={surahs} />}
      {active === "hadith" && <HadithResults items={res.hadith} q={res.q} />}
      {active === "narrators" && <NarratorResults items={res.narrators} />}
      {active === "taqrib" && <TaqribResults items={res.taqrib} q={res.q} />}
      {active === "topics" && <TopicResults items={res.topics} />}
    </div>
  );
}

/** Search is literal; when the article «ال» hides a form, offer the shorter query openly instead of guessing. */
function Widen({ q, counts }: { q: string; counts: Record<string, number> }) {
  const { go } = useStore();
  const words = q.split(" ");
  if (counts.ayahs > 0 || !words.some((w) => w.startsWith("ال") && w.length > 3)) return null;
  const shorter = words.map((w) => (w.startsWith("ال") && w.length > 3 ? w.slice(2) : w)).join(" ");
  return (
    <p className="note note-info">
      لم ترد «{q}» بهذا اللفظ في القرآن. قد ترد الكلمة بغير «ال» أو متصلة بضمير:{" "}
      <button className="link" onClick={() => go({ kind: "search", q: shorter })}>ابحث عن «{shorter}»</button>
    </p>
  );
}

/** The single most likely thing the learner wants, offered first: a surah, an ayah reference, a narrator, a topic. */
function BestMatch({ q, res, surahs }: { q: string; res: Awaited<ReturnType<typeof search>>; surahs: Surah[] }) {
  const { go } = useStore();
  const hub = useAsync(loadHub, []);
  const items: { label: string; hint: string; onClick: () => void }[] = [];
  const digits = q.replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
  const strip = (x: string) => norm(x).replace(/^سوره /, "").replace(/^ال/, "");
  // "2:255", "٢:٢٥٥"
  const ref = /^\s*(\d{1,3})\s*[:：/]\s*(\d{1,3})\s*$/.exec(digits);
  if (ref) {
    const su = surahs[Number(ref[1]) - 1];
    if (su && Number(ref[2]) >= 1 && Number(ref[2]) <= su.ayahs) items.push({ label: `${su.name} : ${ar(ref[2])}`, hint: "انتقل إلى الآية", onClick: () => go({ kind: "ayah", s: su.n, a: Number(ref[2]) }) });
  }
  // "البقرة 255", "سورة البقرة"
  const m = /^(.*?)\s*(\d{1,3})?\s*$/.exec(digits);
  const nameQ = m ? strip(m[1]) : "";
  if (nameQ.length >= 2) {
    for (const su of surahs) {
      if (strip(su.name) === nameQ) {
        const a = m && m[2] ? Number(m[2]) : null;
        if (a && a >= 1 && a <= su.ayahs) items.push({ label: `${su.name} : ${ar(a)}`, hint: "انتقل إلى الآية", onClick: () => go({ kind: "ayah", s: su.n, a }) });
        else items.push({ label: `سورة ${su.name}`, hint: `${su.place === "makkah" ? "مكية" : "مدنية"} · ${ar(su.ayahs)} آية · ترتيبها في النزول ${ar(su.order)}`, onClick: () => go({ kind: "surah", s: su.n }) });
      }
    }
  }
  const exact = res.narrators.find((n) => n.key === res.q);
  if (exact) items.push({ label: exact.label, hint: `راوٍ ورد اسمه بهذه الصيغة في ${ar(exact.count)} سندًا — أحاديثه وترجمته المحتملة`, onClick: () => go({ kind: "narrator", key: exact.key, label: exact.label }) });
  if (hub.data) {
    for (const id of res.topics.slice(0, 2)) {
      const t = hub.data.topics.find((x) => x.id === id)!;
      items.push({ label: `موضوع: ${t.title}`, hint: `${hub.data.layers[t.layer]} — أحاديثه وآياته${t.layer === "fiqh" ? " والمذاهب الأربعة" : ""}`, onClick: () => go({ kind: "fiqh", topic: id }) });
    }
  }
  if (!items.length) return null;
  return (
    <div className="best-match">
      <div className="ns-title">أقرب ما يطابق بحثك</div>
      {items.slice(0, 4).map((x, i) => (
        <button key={i} className="ns-item" onClick={x.onClick}>
          <span className="ns-label">{x.label}</span>
          <span className="ns-hint">{x.hint}</span>
        </button>
      ))}
    </div>
  );
}

function Paged<T>({ items, render, step = 25 }: { items: T[]; render: (x: T) => JSX.Element; step?: number }) {
  const [n, setN] = useState(step);
  return (
    <>
      <ul className="result-list">{items.slice(0, n).map(render)}</ul>
      {items.length > n && <button className="btn ghost wide" onClick={() => setN(n + step * 2)}>عرض المزيد ({ar(items.length - n)})</button>}
    </>
  );
}

function AyahResults({ items, q, surahs }: { items: { s: number; a: number }[]; q: string; surahs: Surah[] }) {
  return <Paged items={items} render={(x) => <AyahHit key={`${x.s}:${x.a}`} s={x.s} a={x.a} q={q} surahs={surahs} />} />;
}

function AyahHit({ s, a, q, surahs }: { s: number; a: number; q: string; surahs: Surah[] }) {
  const { go } = useStore();
  const d = useAsync(() => loadSurahText(s), [s]);
  const ay = d.data?.ayahs[a - 1];
  return (
    <li>
      <button className="result" onClick={() => go({ kind: "ayah", s, a })}>
        <span className="r-src">{surahs[s - 1].name} · {ar(a)}</span>
        {ay ? <Marked className="r-text quran-imlaei" text={ay.i} ranges={highlightRanges(ay.i, q)} /> : <Loading label="" />}
      </button>
    </li>
  );
}

function HadithResults({ items, q }: { items: { id: string; where: "matn" | "isnad" }[]; q: string }) {
  return <Paged items={items} render={(x) => <HadithHit key={x.id} id={x.id} where={x.where} q={q} />} />;
}

function HadithHit({ id, where, q }: { id: string; where: "matn" | "isnad"; q: string }) {
  const { go } = useStore();
  const d = useAsync(() => loadHadith(id), [id]);
  const text = d.data ? (where === "matn" ? d.data.h.matn : d.data.h.isnad) : "";
  const snippet = useMemo(() => {
    if (!text) return { text: "", ranges: [] as [number, number][] };
    const rs = highlightRanges(text, q);
    if (text.length <= 260 || !rs.length) return { text: text.slice(0, 260) + (text.length > 260 ? "…" : ""), ranges: rs.filter(([, e]) => e <= 260) };
    const start = Math.max(0, rs[0][0] - 90);
    const t = (start ? "…" : "") + text.slice(start, start + 260) + (start + 260 < text.length ? "…" : "");
    const off = start ? 1 : 0;
    return { text: t, ranges: rs.map(([a, b]) => [a - start + off, b - start + off] as [number, number]).filter(([a, b]) => a >= off && b <= t.length) };
  }, [text, q]);
  return (
    <li>
      <button className="result" onClick={() => go({ kind: "hadith", id })}>
        {d.data ? (
          <>
            <span className="r-src">{d.data.book.title} · {d.data.kitab.title} · {ar(d.data.h.n)} {where === "isnad" && <em>(في السند)</em>}</span>
            <Marked className="r-text hadith-text" text={snippet.text} ranges={snippet.ranges} />
          </>
        ) : <Loading label="" />}
      </button>
    </li>
  );
}

function NarratorResults({ items }: { items: { key: string; label: string; count: number }[] }) {
  const { go } = useStore();
  return (
    <Paged items={items} render={(x) => (
      <li key={x.key}>
        <button className="result row" onClick={() => go({ kind: "narrator", key: x.key, label: x.label })}>
          <span className="r-title">{x.label}</span>
          <span className="count">{ar(x.count)} سندًا</span>
        </button>
      </li>
    )} />
  );
}

function TaqribResults({ items, q }: { items: number[]; q: string }) {
  const { go } = useStore();
  const d = useAsync(loadTaqrib, []);
  if (!d.data) return <Loading />;
  return (
    <Paged items={items} render={(i) => {
      const t = d.data!.entries[i];
      const text = t.t.length > 240 ? t.t.slice(0, 240) + "…" : t.t;
      return (
        <li key={t.n}>
          <button className="result" onClick={() => go({ kind: "taqrib", n: t.n })}>
            <span className="r-src">تقريب التهذيب · {ar(t.n)}</span>
            <Marked className="r-text" text={text} ranges={highlightRanges(text, q)} />
          </button>
        </li>
      );
    }} />
  );
}

function TopicResults({ items }: { items: string[] }) {
  const { go } = useStore();
  const hub = useAsync(loadHub, []);
  if (!hub.data) return <Loading />;
  return (
    <ul className="result-list">
      {items.map((id) => {
        const t = hub.data!.topics.find((x) => x.id === id)!;
        return (
          <li key={id}>
            <button className="result row" onClick={() => go({ kind: "fiqh", topic: id })}>
              <span className="r-title">{t.title}</span>
              <span className="muted small">{hub.data!.layers[t.layer]}</span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
