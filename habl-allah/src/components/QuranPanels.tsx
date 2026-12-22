import { useEffect, useMemo, useState } from "react";
import { ar } from "../lib/arabic";
import {
  EMBEDDED, loadAyahLinks, loadEditions, loadHadith, loadHadithLinks, loadSurahText, loadTafsir, readJson, type TafsirResult,
} from "../lib/data";
import { useStore } from "../lib/store";
import type { Edition, Surah } from "../lib/types";
import { ErrorNote, Loading, NextSteps, Section, SourceBadge, TafsirText, useAsync } from "./ui";

const EDITION_SHORT: Record<string, string> = {
  muyassar: "الميسر", saadi: "السعدي", "ibn-kathir": "ابن كثير", tabari: "الطبري",
  baghawi: "البغوي", qurtubi: "القرطبي", adwa: "أضواء البيان",
};
export const edName = (id: string) => EDITION_SHORT[id] ?? id;

// ------------------------------------------------------------------ surah

/** A comparison is never announced before its report has been read. */
const NO_REPORT = "لم يُقرأ تقرير المقابلة بعد";

export function SurahPanel({ s, surahs }: { s: number; surahs: Surah[] }) {
  const { go } = useStore();
  const su = surahs[s - 1];
  const text = useAsync(() => loadSurahText(s), [s]);
  const links = useAsync(() => Promise.all([loadAyahLinks(s), loadHadithLinks(s)]), [s]);
  const prevNext = useMemo(() => {
    const byOrder = [...surahs].sort((a, b) => a.order - b.order);
    const i = byOrder.findIndex((x) => x.n === s);
    return { prev: byOrder[i - 1], next: byOrder[i + 1] };
  }, [surahs, s]);

  const related = useMemo(() => {
    if (!links.data) return [];
    const count = new Map<number, number>();
    Object.values(links.data[0].out).flat().forEach(([s2, , , , ok]) => { if (ok && s2 !== s) count.set(s2, (count.get(s2) || 0) + 1); });
    return [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
  }, [links.data, s]);
  const hadithAyahs = useMemo(() => new Set(links.data ? Object.keys(links.data[1]).map(Number) : []), [links.data]);
  const citedAyahs = useMemo(() => {
    const m = new Map<number, number>();
    if (links.data) for (const [a, arr] of Object.entries(links.data[0].out)) m.set(Number(a), arr.length);
    return m;
  }, [links.data]);

  return (
    <div className="pv">
      <div className="pv-head">
        <div className="eyebrow">سورة</div>
        <h2 className="surah-title">{su.name}</h2>
        <div className="chips">
          <span className={`chip ${su.place}`}>{su.place === "makkah" ? "مكية" : "مدنية"}</span>
          <span className="chip">ترتيبها في النزول {ar(su.order)}</span>
          <span className="chip">رقمها في المصحف {ar(su.n)}</span>
          <span className="chip">{ar(su.ayahs)} آية</span>
          <span className="chip">الجزء {ar(su.juz)} · الصفحة {ar(su.page)}</span>
        </div>
        <div className="badges">
          <SourceBadge source="kfgqpc-hafs" check="النص" />
          <SourceBadge source="quran-meta" check="ترتيب النزول متطابق مع Quran.com" />
        </div>
        <div className="seq-nav">
          {prevNext.prev && <button onClick={() => go({ kind: "surah", s: prevNext.prev!.n })}>→ نزلت قبلها: {prevNext.prev.name}</button>}
          {prevNext.next && <button onClick={() => go({ kind: "surah", s: prevNext.next!.n })}>نزلت بعدها: {prevNext.next.name} ←</button>}
        </div>
      </div>

      {related.length > 0 && (
        <Section title="سور تحيل إليها تفاسير هذه السورة" count={related.length}>
          <p className="muted small">عدد الإحالات الصريحة المتحقق من نصها في كتب التفسير، من آيات هذه السورة إلى السورة المذكورة. تظهر خيوطًا ذهبية على الحبل.</p>
          <div className="chip-list">
            {related.map(([s2, c]) => (
              <button key={s2} className={`chip link ${surahs[s2 - 1].place}`} onClick={() => go({ kind: "surah", s: s2 })}>
                {surahs[s2 - 1].name} <small>{ar(c)}</small>
              </button>
            ))}
          </div>
        </Section>
      )}

      <Section title="الآيات" count={su.ayahs}>
        {text.error && <ErrorNote error={text.error} />}
        {!text.data ? <Loading /> : (
          <ol className="ayah-list">
            {text.data.ayahs.map((x) => (
              <li key={x.a}>
                <button onClick={() => go({ kind: "ayah", s, a: x.a })}>
                  <span className="quran">{x.u}</span>
                  <span className="ayah-flags">
                    {hadithAyahs.has(x.a) && <i className="flag-h" title="أحاديث مرتبطة" />}
                    {citedAyahs.has(x.a) && <i className="flag-l" title="إحالات في التفسير" />}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </Section>

      <NextSteps items={[
        { label: "ابدأ بالآية الأولى", hint: "مع تفسيرها وروابطها", onClick: () => go({ kind: "ayah", s, a: 1 }) },
        { label: `السورة التالية في النزول: ${prevNext.next?.name ?? ""}`, onClick: () => prevNext.next && go({ kind: "surah", s: prevNext.next.n }), disabled: !prevNext.next },
        { label: "ابحث داخل القرآن", hint: "اكتب في مربع البحث أعلى الصفحة", onClick: () => document.getElementById("search-input")?.focus() },
      ]} />
    </div>
  );
}

// ------------------------------------------------------------------ ayah

export function AyahPanel({ s, a, surahs }: { s: number; a: number; surahs: Surah[] }) {
  const { go } = useStore();
  const su = surahs[s - 1];
  const text = useAsync(() => loadSurahText(s), [s]);
  const eds = useAsync(loadEditions, []);
  const links = useAsync(() => Promise.all([loadAyahLinks(s), loadHadithLinks(s)]), [s]);
  const xcheck = useAsync(() => readJson<{ s: number; a: number; kind: string }[]>("audit/quran-uthmani-crosscheck.json"), []);
  const [ed, setEd] = useState("muyassar");
  const ayah = text.data?.ayahs.find((x) => x.a === a);
  const diff = xcheck.data?.find((x) => x.s === s && x.a === a);

  const out = useMemo(() => {
    if (!links.data) return [];
    const rows: { s: number; a: number; a2: number; ed: string; ok: 0 | 1 }[] = [];
    for (const [from, arr] of Object.entries(links.data[0].out)) {
      for (const [s2, a2, a3, e, ok, gto] of arr) if (Number(from) <= a && a <= gto) rows.push({ s: s2, a: a2, a2: a3, ed: e, ok });
    }
    return rows;
  }, [links.data, a]);
  const inn = useMemo(() => (links.data?.[0].in[String(a)] || []).map(([s2, f, t, e, ok]) => ({ s: s2, a: f, a2: t, ed: e, ok })), [links.data, a]);
  const hadiths = useMemo(() => {
    if (!links.data) return [];
    const seen = new Set<string>();
    const rows: { id: string; type: string }[] = [];
    for (const [start, arr] of Object.entries(links.data[1])) {
      for (const [id, type, end] of arr) if (Number(start) <= a && a <= end && !seen.has(id)) { seen.add(id); rows.push({ id, type }); }
    }
    return rows;
  }, [links.data, a]);

  return (
    <div className="pv">
      <div className="pv-head">
        <div className="eyebrow">
          <button className="link" onClick={() => go({ kind: "surah", s })}>سورة {su.name}</button> · الآية {ar(a)}
        </div>
        <div className="ayah-nav">
          <button disabled={a <= 1} onClick={() => go({ kind: "ayah", s, a: a - 1 })}>→ السابقة</button>
          <button disabled={a >= su.ayahs} onClick={() => go({ kind: "ayah", s, a: a + 1 })}>التالية ←</button>
        </div>
        {!ayah ? <Loading /> : <p className="quran ayah-big">{ayah.u}</p>}
        <div className="badges">
          <SourceBadge source="kfgqpc-hafs"
            tone={!xcheck.data ? "info" : diff ? (diff.kind === "letters" ? "warn" : "info") : "ok"}
            check={!xcheck.data ? NO_REPORT : diff ? (diff.kind === "letters" ? "في الرسم فرق عن نسخة ثانية — في التقرير" : "يطابق نسخة ثانية حرفًا بحرف (الفرق في فصل كلمة)") : "يطابق نسخة ثانية حرفًا بحرف"} />
        </div>
      </div>

      <Section title="التفسير">
        {eds.data && (
          <div className="tabs" role="tablist">
            {eds.data.map((e) => (
              <button key={e.id} role="tab" aria-selected={ed === e.id} className={ed === e.id ? "on" : ""} onClick={() => setEd(e.id)}>
                {edName(e.id)}{e.brief && <small> مختصر</small>}
              </button>
            ))}
          </div>
        )}
        {eds.data && <TafsirView key={`${ed}/${s}/${a}`} ed={eds.data.find((x) => x.id === ed)!} s={s} a={a} />}
      </Section>

      <Section title="آيات مرتبطة" count={out.length + inn.length}>
        {!links.data ? <Loading /> : out.length + inn.length === 0 ? (
          <p className="muted">لا توجد إحالات صريحة إلى هذه الآية أو منها في كتب التفسير المتاحة.</p>
        ) : (
          <>
            {out.length > 0 && <p className="muted small">آيات أحال إليها المفسرون عند تفسير هذه الآية:</p>}
            <RefList rows={out} surahs={surahs} />
            {inn.length > 0 && <p className="muted small">آيات أحال المفسرون عند تفسيرها إلى هذه الآية:</p>}
            <RefList rows={inn} surahs={surahs} />
            <p className="legend-inline"><i className="ok" /> متحقق: الكلمات المقتبسة قبل الإحالة موجودة في الآية المحال إليها · <i className="no" /> إحالة صريحة لم يُتحقق من نصها</p>
          </>
        )}
      </Section>

      <Section title="أحاديث مرتبطة" count={hadiths.length}>
        {!links.data ? <Loading /> : hadiths.length === 0 ? (
          <p className="muted">لا يوجد في الصحيحين حديث يقتبس نص هذه الآية اقتباسًا مطابقًا. هذا لا يعني عدم وجود أحاديث في معناها؛ الربط هنا بالنص فقط.</p>
        ) : (
          <ul className="hadith-mini-list">
            {hadiths.map((h) => <HadithMini key={h.id} id={h.id} note={h.type === "q" ? "يقتبس الآية بين قوسين" : "يذكر الآية كاملة"} />)}
          </ul>
        )}
      </Section>

      <NextSteps items={[
        { label: "افتح أول حديث مرتبط", hint: "السند والمتن والرواة", onClick: () => go({ kind: "hadith", id: hadiths[0].id }), disabled: !hadiths.length },
        { label: "تتبّع أول آية مرتبطة", hint: "تنتقل على الحبل إلى موضعها", onClick: () => go({ kind: "ayah", s: (out[0] || inn[0]).s, a: (out[0] || inn[0]).a }), disabled: !out.length && !inn.length },
        { label: "قارن بتفسير أوسع", hint: "ابن كثير أو الطبري", onClick: () => setEd(ed === "ibn-kathir" ? "tabari" : "ibn-kathir") },
        { label: "الآية التالية", onClick: () => go({ kind: "ayah", s, a: a + 1 }), disabled: a >= su.ayahs },
      ]} />
    </div>
  );
}

function RefList({ rows, surahs }: { rows: { s: number; a: number; a2: number; ed: string; ok: 0 | 1 }[]; surahs: Surah[] }) {
  const { go } = useStore();
  const grouped = useMemo(() => {
    const m = new Map<string, { s: number; a: number; a2: number; eds: Set<string>; ok: boolean }>();
    for (const r of rows) {
      const k = `${r.s}:${r.a}`;
      const g = m.get(k) || { s: r.s, a: r.a, a2: r.a2, eds: new Set<string>(), ok: false };
      g.eds.add(r.ed);
      g.ok = g.ok || r.ok === 1;
      m.set(k, g);
    }
    return [...m.values()].sort((x, y) => Number(y.ok) - Number(x.ok) || y.eds.size - x.eds.size);
  }, [rows]);
  return (
    <ul className="ref-list">
      {grouped.map((g) => (
        <li key={`${g.s}:${g.a}`} className={g.ok ? "ok" : "no"}>
          <button onClick={() => go({ kind: "ayah", s: g.s, a: g.a })}>
            <span className="ref">{surahs[g.s - 1].name} {ar(g.a)}{g.a2 !== g.a ? `–${ar(g.a2)}` : ""}</span>
            <span className="ref-eds">{[...g.eds].map(edName).join("، ")}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

function TafsirView({ ed, s, a }: { ed: Edition; s: number; a: number }) {
  const [r, setR] = useState<TafsirResult | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const muy = useAsync(
    () => (ed.id === "muyassar" ? readJson<{ s: number; a: number; ratio: number }[]>("audit/muyassar-crosscheck.json") : Promise.resolve(null)),
    [ed.id],
  );
  useEffect(() => {
    let live = true;
    setR(null); setErr(null);
    loadTafsir(ed, s, a).then((x) => live && setR(x), (e) => live && setErr(String(e?.message || e)));
    return () => { live = false; };
  }, [ed, s, a]);
  const m = muy.data?.find((x) => x.s === s && x.a === a);
  const check = ed.id === "muyassar"
    ? (!muy.data ? NO_REPORT : m ? (m.ratio >= 0.97 ? `يطابق نسخة QUL بنسبة ${ar(Math.round(m.ratio * 100))}٪` : `يختلف عن نسخة QUL (${ar(Math.round(m.ratio * 100))}٪) — في التقرير`) : "يطابق نسخة QUL تمامًا")
    : r?.integrity === "verified" ? (EMBEDDED ? "محفوظ في هذا الملف وطابقت بصمته SHA-256" : "نُزّل من المصدر المثبت وطابقت بصمته SHA-256")
    : r?.integrity === "local" ? "نسخة محفوظة مع الأداة، مثبتة بالبصمة" : undefined;
  return (
    <div className="tafsir">
      <div className="tafsir-meta">
        <b>{ed.title}</b> <span className="muted">— {ed.author}</span>
      </div>
      {err && <div className="note note-error">{EMBEDDED ? "تعذّر فتح التفسير" : "تعذّر تنزيل التفسير من المصدر المثبت"} ({err}). لا يُعرض نص بديل.</div>}
      {!r && !err && <Loading label={EMBEDDED ? "جارٍ فتح التفسير والتحقق من بصمته…" : "جارٍ تنزيل التفسير والتحقق من بصمته…"} />}
      {r?.integrity === "absent" && <p className="muted">لا يوجد في هذه النسخة تفسير لهذه الآية. لا نكمل النقص من مصدر آخر.</p>}
      {r?.integrity === "mismatch" && <div className="note note-error">رُفض النص: بصمته لا تطابق البصمة المسجلة عند التدقيق، فقد يكون تغيّر في المصدر. <a href={r.url} target="_blank" rel="noreferrer">المصدر</a></div>}
      {r && r.text && (
        <>
          {r.from !== r.to && <p className="group-note">هذا التفسير للآيات {ar(r.from)}–{ar(r.to)} معًا كما في المصدر.</p>}
          <TafsirText text={r.text} />
          <div className="badges">
            <SourceBadge source={ed.source} check={check} tone={ed.id === "muyassar" && !muy.data ? "info" : m && m.ratio < 0.97 ? "warn" : "ok"} />
          </div>
        </>
      )}
    </div>
  );
}

export function HadithMini({ id, note }: { id: string; note?: string }) {
  const { go } = useStore();
  const h = useAsync(() => loadHadith(id), [id]);
  return (
    <li className="hadith-mini">
      <button onClick={() => go({ kind: "hadith", id })}>
        {!h.data ? <Loading label="" /> : (
          <>
            <span className="hm-src">{h.data.book.title} · {h.data.kitab.title} · رقم {ar(h.data.h.n)}</span>
            <span className="hm-matn">{h.data.h.matn.length > 220 ? h.data.h.matn.slice(0, 220) + "…" : h.data.h.matn}</span>
            {note && <span className="hm-note">{note}</span>}
          </>
        )}
      </button>
    </li>
  );
}
