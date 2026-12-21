import { useEffect, useMemo, useState } from "react";
import { ar } from "../lib/arabic";
import { loadBidaya, loadBidayaIndex, loadHub, loadSparks } from "../lib/data";
import { effectiveTopic, loadRepoCuration } from "../lib/curation";
import { useStore } from "../lib/store";
import type { Hub, Surah, Topic } from "../lib/types";
import { HadithMini } from "./QuranPanels";
import { ErrorNote, Loading, NextSteps, Section, SourceBadge, StatusChip, useAsync } from "./ui";

const MADHAHIB: [string, string][] = [["hanafi", "الحنفية"], ["maliki", "المالكية"], ["shafii", "الشافعية"], ["hanbali", "الحنابلة"]];
const IMAM: Record<string, string> = { hanafi: "أبو حنيفة", maliki: "مالك", shafii: "الشافعي", hanbali: "أحمد" };

export function FiqhPanel({ topic, surahs }: { topic?: string; surahs: Surah[] }) {
  const { curation } = useStore();
  const hub = useAsync(loadHub, []);
  if (hub.error) return <ErrorNote error={hub.error} />;
  if (!hub.data) return <Loading />;
  const t = topic ? hub.data.topics.find((x) => x.id === topic) : undefined;
  return t ? <TopicView t={effectiveTopic(t, curation)} hub={hub.data} surahs={surahs} /> : <TopicList hub={hub.data} />;
}

function TopicList({ hub }: { hub: Hub }) {
  const { go, setLayer, setFiqhTopic } = useStore();
  const [layer, setLayerFilter] = useState("fiqh");
  const topics = hub.topics.filter((t) => t.layer === layer);
  return (
    <div className="pv">
      <div className="pv-head">
        <div className="eyebrow">طبقة الموضوعات</div>
        <h2>اختر موضوعًا</h2>
        <p className="muted">عند اختيار موضوع تُضاء على الحبل السورُ التي تقتبسها أحاديثه، وتظهر الأحاديث والآيات، وأقوال المذاهب الأربعة الموثقة، ونص «بداية المجتهد» في الباب.</p>
      </div>
      <div className="tabs">
        {Object.entries(hub.layers).map(([k, v]) => (
          <button key={k} className={`tab ${layer === k ? "active" : ""}`} onClick={() => setLayerFilter(k)}>
            {v} <span className="count">{ar(hub.topics.filter((t) => t.layer === k).length)}</span>
          </button>
        ))}
      </div>
      <div className="topic-grid">
        {topics.map((t) => (
          <button key={t.id} className="topic-card" onClick={() => { setLayer("fiqh", true); setFiqhTopic(t.id); go({ kind: "fiqh", topic: t.id }); }}>
            <span className="tc-title">{t.title}</span>
            <span className="tc-meta">{ar(t.kutub.reduce((n, k) => n + (hub.kutub[k]?.count || 0), 0))} حديثًا · {ar(t.kutub.length)} كتب</span>
          </button>
        ))}
      </div>
      <p className="muted small">ربط الموضوعات بكتب الصحيحين مقترح من الأداة بناءً على عناوين الكتب، ويمكنك مراجعته وتعديله في «مركز المعرفة».</p>
    </div>
  );
}

function TopicView({ t, hub, surahs }: { t: Topic; hub: Hub; surahs: Surah[] }) {
  const { go, setLayer, setFiqhTopic, setOverlay } = useStore();
  const [tab, setTab] = useState<"hadith" | "ayat" | "madhahib" | "bidaya" | "books">(t.layer === "fiqh" ? "madhahib" : "hadith");
  useEffect(() => { setLayer("fiqh", true); setFiqhTopic(t.id); }, [t.id, setLayer, setFiqhTopic]);
  const status = t.status;
  const total = t.kutub.reduce((n, k) => n + (hub.kutub[k]?.count || 0), 0);

  return (
    <div className="pv">
      <div className="pv-head">
        <div className="eyebrow">{hub.layers[t.layer]} · <button className="link" onClick={() => go({ kind: "fiqh" })}>كل الموضوعات</button></div>
        <h2>{t.title}</h2>
        <div className="chips">
          <span className="chip">{ar(total)} حديثًا في {ar(t.kutub.length)} كتب</span>
          <StatusChip status={status} />
        </div>
        <p className="muted small">مصدر العنوان: {t.title_from}</p>
      </div>
      <div className="tabs">
        {t.layer === "fiqh" && <button className={`tab ${tab === "madhahib" ? "active" : ""}`} onClick={() => setTab("madhahib")}>المذاهب الأربعة</button>}
        <button className={`tab ${tab === "hadith" ? "active" : ""}`} onClick={() => setTab("hadith")}>الأحاديث</button>
        <button className={`tab ${tab === "ayat" ? "active" : ""}`} onClick={() => setTab("ayat")}>الآيات</button>
        {t.bidaya_ids.length > 0 && <button className={`tab ${tab === "bidaya" ? "active" : ""}`} onClick={() => setTab("bidaya")}>بداية المجتهد</button>}
        <button className={`tab ${tab === "books" ? "active" : ""}`} onClick={() => setTab("books")}>المراجع</button>
      </div>
      {tab === "madhahib" && <Madhahib t={t} hub={hub} onBidaya={t.bidaya_ids.length ? () => setTab("bidaya") : undefined} />}
      {tab === "hadith" && <TopicHadith t={t} hub={hub} />}
      {tab === "ayat" && <TopicAyat t={t} surahs={surahs} />}
      {tab === "bidaya" && <Bidaya ids={t.bidaya_ids} />}
      {tab === "books" && <Books t={t} hub={hub} />}
      <NextSteps items={[
        { label: "راجع ربط هذا الموضوع بالكتب", hint: "مركز المعرفة", onClick: () => setOverlay("hub") },
        { label: "اقرأ الباب في بداية المجتهد", hint: "يذكر مواضع الاتفاق والاختلاف وأسبابه", onClick: () => setTab("bidaya"), disabled: !t.bidaya_ids.length || tab === "bidaya" },
        { label: "موضوع آخر", onClick: () => go({ kind: "fiqh" }) },
      ]} />
    </div>
  );
}

// -------------------------------------------------------------- madhahib

function Madhahib({ t, hub, onBidaya }: { t: Topic; hub: Hub; onBidaya?: () => void }) {
  const { curation, setCuration } = useStore();
  const repo = useAsync(loadRepoCuration, []);
  const committed = (repo.data?.fiqh_positions.entries || []).filter((e) => e.topic === t.id);
  const local = curation.fiqhPositions.filter((e) => e.topic === t.id);
  const entries = [...committed.map((e) => ({ ...e, local: false })), ...local.map((e) => ({ ...e, local: true }))];
  const [adding, setAdding] = useState<string | null>(null);
  return (
    <div>
      <div className="note note-info">
        لا تعرض الأداة قولًا منسوبًا إلى مذهب إلا إذا أُدخل نصُّه من كتاب معتمد مع الجزء والصفحة واسم من تحقق منه. ما لم يُدخل يظهر «لم يُدخل بعد» — ولا تُكمله الأداة من عندها.
        {onBidaya && <> لإيضاح مواضع الاختلاف وأسبابه، افتح <button className="link" onClick={onBidaya}>«بداية المجتهد»</button> (نصه كاملًا في الأداة).</>}
      </div>
      <div className="madhab-grid">
        {MADHAHIB.map(([m, label]) => {
          const mine = entries.filter((e) => e.madhhab === m);
          const books = t.books.filter((b) => b.role === m);
          return (
            <div key={m} className={`madhab madhab-${m}`}>
              <h4>{label}</h4>
              {mine.length ? mine.map((e, i) => (
                <blockquote key={i} className={`position ${e.local ? "local" : ""}`}>
                  <p>{e.text}</p>
                  <cite>{e.book}{e.volume ? `، ج${e.volume}` : ""}، ص{e.page} — تحقق: {e.verified_by}{e.local ? " · أدخلتَه في هذا المتصفح ولم يُصدَّر بعد" : ""}</cite>
                  {e.local && <button className="link small" onClick={() => setCuration((c) => ({ ...c, fiqhPositions: c.fiqhPositions.filter((x) => x.at !== e.at) }))}>حذف</button>}
                </blockquote>
              )) : <StatusChip status="empty" />}
              {books.length > 0 && <p className="muted small">المرجع المقترح: {books.map((b) => `${b.title} (${b.author})`).join("، ")}</p>}
              <button className="btn ghost small" onClick={() => setAdding(adding === m ? null : m)}>{adding === m ? "إلغاء" : "إدخال نص موثق"}</button>
              {adding === m && (
                <PositionForm madhhab={m} books={books.map((b) => b.title)} onSave={(e) => {
                  setCuration((c) => ({ ...c, fiqhPositions: [...c.fiqhPositions, { ...e, topic: t.id, madhhab: m, at: new Date().toISOString() }] }));
                  setAdding(null);
                }} />
              )}
            </div>
          );
        })}
      </div>
      {local.length > 0 && (
        <p className="muted small">ما أدخلتَه في هذا المتصفح يُحفظ في ملف المراجعة بتصديره من «مركز المعرفة ← الحفظ والتصدير».</p>
      )}
      <p className="muted small">الكتب المقترحة لكل مذهب من اقتراح الأداة، وحالتها في «مركز المعرفة»: {hub.roles.hanafi}، {hub.roles.maliki}، {hub.roles.shafii}، {hub.roles.hanbali}.</p>
    </div>
  );
}

function PositionForm({ madhhab, books, onSave }: { madhhab: string; books: string[]; onSave: (e: { text: string; book: string; volume: string; page: string; verified_by: string }) => void }) {
  const [f, setF] = useState({ text: "", book: books[0] || "", volume: "", page: "", verified_by: "" });
  const ok = f.text.trim().length > 10 && f.book.trim() && f.page.trim() && f.verified_by.trim();
  return (
    <form className="position-form" onSubmit={(e) => { e.preventDefault(); if (ok) onSave(f); }}>
      <textarea value={f.text} onChange={(e) => setF({ ...f, text: e.target.value })} placeholder={`انقل نص القول كما هو في الكتاب (قول ${IMAM[madhhab]} وأصحابه)`} rows={4} />
      <div className="row">
        <input value={f.book} onChange={(e) => setF({ ...f, book: e.target.value })} placeholder="الكتاب" />
        <input value={f.volume} onChange={(e) => setF({ ...f, volume: e.target.value })} placeholder="الجزء" className="narrow" />
        <input value={f.page} onChange={(e) => setF({ ...f, page: e.target.value })} placeholder="الصفحة" className="narrow" />
      </div>
      <input value={f.verified_by} onChange={(e) => setF({ ...f, verified_by: e.target.value })} placeholder="اسم من تحقق" />
      <button className="btn small" disabled={!ok}>حفظ</button>
      <p className="muted small">كل الحقول مطلوبة عدا الجزء. لا يُقبل نص بلا موضع.</p>
    </form>
  );
}

// -------------------------------------------------------------- hadith & ayat

function TopicHadith({ t, hub }: { t: Topic; hub: Hub }) {
  const { go } = useStore();
  return (
    <div>
      <p className="muted small">أحاديث الموضوع هي أحاديث الكتب الآتية من الصحيحين بحسب تبويب الإمامين. اختر كتابًا لتصفح أحاديثه بأبوابها.</p>
      <ul className="kutub-list">
        {t.kutub.map((k) => {
          const [book, n] = k.split(":");
          const info = hub.kutub[k];
          return (
            <li key={k}>
              <button onClick={() => go({ kind: "kitab", book, k: Number(n) })}>
                <span className="kl-book">{book === "bukhari" ? "البخاري" : "مسلم"}</span>
                <span className="kl-title">{info?.title}</span>
                <span className="count">{ar(info?.count || 0)}</span>
              </button>
            </li>
          );
        })}
      </ul>
      <Section title="أحاديث الموضوع التي تقتبس آيات" open>
        <QuotingHadith t={t} />
      </Section>
    </div>
  );
}

function useTopicSparks(t: Topic) {
  return useAsync(async () => {
    const sparks = await loadSparks();
    const set = new Set(t.kutub.map((k) => { const [b, n] = k.split(":"); return `${b[0]}${n}`; }));
    return sparks.filter(([id]) => set.has(id.slice(0, id.indexOf("."))));
  }, [t.id]);
}

function QuotingHadith({ t }: { t: Topic }) {
  const d = useTopicSparks(t);
  const [n, setN] = useState(10);
  if (!d.data) return <Loading />;
  const ids = [...new Set(d.data.map((s) => s[0]))];
  if (!ids.length) return <p className="muted">لا يوجد في هذه الكتب حديث يقتبس آية اقتباسًا محدد الموضع.</p>;
  return (
    <>
      <ul className="hadith-mini-list">{ids.slice(0, n).map((id) => <HadithMini key={id} id={id} />)}</ul>
      {ids.length > n && <button className="btn ghost wide" onClick={() => setN(n + 20)}>عرض المزيد ({ar(ids.length - n)})</button>}
    </>
  );
}

function TopicAyat({ t, surahs }: { t: Topic; surahs: Surah[] }) {
  const { go } = useStore();
  const d = useTopicSparks(t);
  const grouped = useMemo(() => {
    const m = new Map<string, { s: number; a: number; b: number; ids: Set<string> }>();
    for (const [id, s, a, b] of d.data || []) {
      const k = `${s}:${a}:${b}`;
      if (!m.has(k)) m.set(k, { s, a, b, ids: new Set() });
      m.get(k)!.ids.add(id);
    }
    return [...m.values()].sort((x, y) => y.ids.size - x.ids.size || x.s - y.s || x.a - y.a);
  }, [d.data]);
  if (!d.data) return <Loading />;
  return (
    <div>
      <p className="muted small">الآيات التي تقتبسها أحاديث هذا الموضوع نصًا (وهي المضاءة على الحبل). لا تُضاف آية بالمعنى أو بالاجتهاد.</p>
      {grouped.length === 0 ? <p className="muted">لا توجد آيات مقتبسة في أحاديث هذا الموضوع.</p> : (
        <ul className="ref-list">
          {grouped.map((g) => (
            <li key={`${g.s}:${g.a}:${g.b}`} className="ok">
              <button onClick={() => go({ kind: "ayah", s: g.s, a: g.a })}>
                <span className="ref">{surahs[g.s - 1].name} {ar(g.a)}{g.b !== g.a ? `–${ar(g.b)}` : ""}</span>
                <span className="ref-eds">في {ar(g.ids.size)} حديث</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

// -------------------------------------------------------------- bidaya

function Bidaya({ ids }: { ids: number[] }) {
  const idx = useAsync(loadBidayaIndex, []);
  const [sel, setSel] = useState(ids[0]);
  const [imam, setImam] = useState<string | null>(null);
  const [n, setN] = useState(60);
  const d = useAsync(() => loadBidaya(sel), [sel]);
  const paras = useMemo(() => (d.data?.paras || []).filter((p) => !imam || p[2].includes(imam)), [d.data, imam]);
  if (!idx.data) return <Loading />;
  return (
    <div>
      <div className="badges"><SourceBadge source="openiti-bidaya" check="النص كما في الطبعة، مع الجزء والصفحة" /></div>
      {ids.length > 1 && (
        <div className="tabs small">
          {ids.map((i) => <button key={i} className={`tab ${sel === i ? "active" : ""}`} onClick={() => { setSel(i); setN(60); }}>{idx.data!.kutub[i].title}</button>)}
        </div>
      )}
      <div className="chip-list">
        <span className="muted small">فقرات يُذكر فيها:</span>
        <button className={`chip link ${imam == null ? "active" : ""}`} onClick={() => setImam(null)}>الكل</button>
        {MADHAHIB.map(([m]) => (
          <button key={m} className={`chip link ${imam === m ? "active" : ""}`} onClick={() => setImam(m)}>{IMAM[m]}</button>
        ))}
      </div>
      <p className="muted small">التصفية بورود اسم الإمام لفظًا في الفقرة، لا بفهم مضمونها.</p>
      {!d.data ? <Loading /> : (
        <div className="bidaya">
          {paras.slice(0, n).map((p, i) => (
            <p key={i}>
              {p[0]}
              {p[1] && <span className="page-ref">ج{ar(p[1][0])} ص{ar(p[1][1])}</span>}
            </p>
          ))}
          {paras.length > n && <button className="btn ghost wide" onClick={() => setN(n + 100)}>متابعة القراءة ({ar(paras.length - n)})</button>}
        </div>
      )}
    </div>
  );
}

// -------------------------------------------------------------- books

function Books({ t, hub }: { t: Topic; hub: Hub }) {
  const { setOverlay } = useStore();
  return (
    <div>
      <ul className="book-list">
        {t.books.map((b, i) => (
          <li key={i}>
            <div className="bl-main">
              <span className="bl-role">{hub.roles[b.role] || b.role}</span>
              <span className="bl-title">{b.title}</span>
              <span className="bl-author">{b.author}</span>
            </div>
            <div className="bl-meta">
              {b.in_tool ? <span className="chip ok">نصه في الأداة</span> : <span className="chip">ليس في الأداة بعد</span>}
              <StatusChip status={b.status} />
              {b.where && <span className="muted small">الموضع: {b.where}</span>}
            </div>
          </li>
        ))}
      </ul>
      <button className="btn ghost" onClick={() => setOverlay("hub")}>تعديل المراجع وحالتها في مركز المعرفة</button>
    </div>
  );
}

