import { useMemo, useState, type ReactNode } from "react";
import { ar, norm } from "../lib/arabic";
import { loadHadith, loadKitab, loadKitabFull, loadNames, loadTaqrib, parseHadithId } from "../lib/data";
import { loadRepoCuration } from "../lib/curation";
import { taqribCandidates } from "../lib/search";
import { useStore } from "../lib/store";
import type { Hadith, Surah, TaqribEntry } from "../lib/types";
import { HadithMini } from "./QuranPanels";
import { ErrorNote, Loading, NextSteps, Section, SourceBadge, useAsync } from "./ui";

// ------------------------------------------------------------------ hadith

function Isnad({ h }: { h: Hadith }) {
  const { go } = useStore();
  const parts: ReactNode[] = [];
  let at = 0;
  h.nr.forEach(([s, e], i) => {
    if (s > at) parts.push(h.isnad.slice(at, s));
    const label = h.isnad.slice(s, e);
    parts.push(
      <button key={i} className="narrator" onClick={() => go({ kind: "narrator", key: norm(label), label })} title="اضغط لترى أحاديث هذا الاسم وترجمته المحتملة">
        {label}
      </button>,
    );
    at = e;
  });
  parts.push(h.isnad.slice(at));
  return <p className="isnad">{parts}</p>;
}

function Matn({ text }: { text: string }) {
  const parts: ReactNode[] = [];
  const rx = /\{[^}]*\}/g;
  let at = 0, m: RegExpExecArray | null, k = 0;
  while ((m = rx.exec(text))) {
    if (m.index > at) parts.push(text.slice(at, m.index));
    parts.push(<span key={k++} className="q-quote">{m[0]}</span>);
    at = m.index + m[0].length;
  }
  parts.push(text.slice(at));
  return <>{parts}</>;
}

export function HadithPanel({ id, surahs }: { id: string; surahs: Surah[] }) {
  const { go } = useStore();
  const d = useAsync(() => loadHadith(id), [id]);
  const [related, setRelated] = useState(false);
  const [full, setFull] = useState<string | null>(null);
  if (d.error) return <ErrorNote error={d.error} />;
  if (!d.data) return <Loading />;
  const { h, kitab, book } = d.data;
  const p = parseHadithId(id);
  const x = h.x;
  const nRelated = (h.qa?.length || 0) + (h.sim?.length || 0);

  return (
    <div className="pv">
      <div className="pv-head">
        <div className="eyebrow">
          {book.title} · <button className="link" onClick={() => go({ kind: "kitab", book: p.book, k: p.k })}>{kitab.title}</button>
        </div>
        {h.bab && <div className="bab">{h.bab}</div>}
        <div className="chips">
          <span className="chip">رقمه في المدونة {ar(h.n)}</span>
          <span className="chip grade">{h.grade}</span>
        </div>
        <div className="badges">
          <SourceBadge source="lk-hadith" check={book.segmentation === "manual" ? "فصل السند عن المتن مراجَع يدويًا" : "فصل السند عن المتن آلي (92٪)"} tone={book.segmentation === "manual" ? "ok" : "warn"} />
          {x ? (
            <SourceBadge source="fawaz-hadith" check={`قوبل بنسخة ثانية: تطابق ${ar(Math.round(x[0] * 100))}٪ (رقمه هناك ${ar(x[1])})`} tone={x[0] >= 0.95 ? "ok" : x[0] >= 0.8 ? "info" : "warn"} />
          ) : <SourceBadge source="fawaz-hadith" check="لم يوجد له مقابل في النسخة الثانية" tone="warn" />}
        </div>
      </div>

      <Section title="السند">
        <Isnad h={h} />
        <p className="muted small">الأسماء المميزة قابلة للضغط. تمييزها آلي عند صيغ الأداء (حدثنا، أخبرنا، عن…)، ولا يُنسب اسمٌ إلى راوٍ بعينه إلا بتأكيدك.</p>
      </Section>

      <Section title="المتن">
        <button className={`matn ${related ? "active" : ""}`} onClick={() => setRelated(!related)} title="اضغط لعرض الآيات والأحاديث المرتبطة بهذا المتن">
          <Matn text={h.matn} />
          <span className="matn-cta">{related ? "إخفاء المرتبط" : nRelated ? `اضغط لعرض المرتبط بالمتن (${ar(nRelated)})` : "اضغط لعرض المرتبط بالمتن"}</span>
        </button>
        {related && (
          <div className="related">
            <h4>الآيات المقتبسة في المتن</h4>
            {h.qa?.length ? (
              <ul className="ref-list">
                {h.qa.map(([s, a, b, t], i) => (
                  <li key={i} className="ok">
                    <button onClick={() => go({ kind: "ayah", s, a })}>
                      <span className="ref">{surahs[s - 1].name} {ar(a)}{b !== a ? `–${ar(b)}` : ""}</span>
                      <span className="ref-eds">{t === "q" ? "اقتباس بين قوسين، موضعه واحد في القرآن" : "آية كاملة في المتن"}</span>
                    </button>
                  </li>
                ))}
              </ul>
            ) : <p className="muted">لا يقتبس هذا المتن نصًا قرآنيًا يمكن تحديد موضعه بيقين.</p>}
            <h4>أحاديث متونها مشابهة نصيًا</h4>
            {h.sim?.length ? (
              <ul className="hadith-mini-list">
                {h.sim.map(([sid, j]) => <HadithMini key={sid} id={sid} note={`تشترك في ${ar(Math.round(j * 100))}٪ من تتابعات الكلمات${sid[0] !== id[0] ? " · في الصحيح الآخر" : ""}`} />)}
              </ul>
            ) : <p className="muted">لم يوجد متن يشاركه نصف ألفاظه فأكثر.</p>}
            <p className="muted small">التشابه هنا لفظي يُعين على المقارنة، وليس حكمًا بأن الحديثين واحد.</p>
          </div>
        )}
      </Section>

      <Section title="النص الكامل كما في المصدر" open={false}>
        {full == null ? (
          <button className="btn ghost" onClick={() => loadKitabFull(p.book, p.k).then((f) => setFull(f[id] || ""))}>عرض النص كما ورد في المدونة قبل الفصل</button>
        ) : <p className="hadith-full">{full}</p>}
      </Section>

      <NextSteps items={[
        { label: "تعرّف على أول راوٍ في السند", hint: h.nr.length ? h.isnad.slice(h.nr[0][0], h.nr[0][1]) : "", onClick: () => { const [s, e] = h.nr[0]; const l = h.isnad.slice(s, e); go({ kind: "narrator", key: norm(l), label: l }); }, disabled: !h.nr.length },
        { label: "الصحابي راوي الحديث", hint: h.nr.length ? h.isnad.slice(h.nr[h.nr.length - 1][0], h.nr[h.nr.length - 1][1]) : "", onClick: () => { const [s, e] = h.nr[h.nr.length - 1]; const l = h.isnad.slice(s, e); go({ kind: "narrator", key: norm(l), label: l }); }, disabled: h.nr.length < 2 },
        { label: "انتقل إلى الآية المقتبسة", onClick: () => go({ kind: "ayah", s: h.qa![0][0], a: h.qa![0][1] }), disabled: !h.qa?.length },
        { label: "تصفّح أحاديث هذا الكتاب", hint: kitab.title, onClick: () => go({ kind: "kitab", book: p.book, k: p.k }) },
      ]} />
    </div>
  );
}

// ------------------------------------------------------------------ kitab

export function KitabPanel({ book, k }: { book: string; k: number }) {
  const { go } = useStore();
  const d = useAsync(() => loadKitab(book, k), [book, k]);
  const [f, setF] = useState("");
  const [n, setN] = useState(40);
  const items = useMemo(() => {
    const q = norm(f);
    return (d.data?.items || []).filter((h) => !q || norm(h.matn).includes(q) || norm(h.bab || "").includes(q));
  }, [d.data, f]);
  if (d.error) return <ErrorNote error={d.error} />;
  if (!d.data) return <Loading />;
  let lastBab: string | null = null;
  return (
    <div className="pv">
      <div className="pv-head">
        <div className="eyebrow">{book === "bukhari" ? "صحيح البخاري" : "صحيح مسلم"}</div>
        <h2>{d.data.title}</h2>
        <div className="chips"><span className="chip">{ar(d.data.items.length)} حديثًا</span></div>
        <div className="badges"><SourceBadge source="lk-hadith" /></div>
      </div>
      <input className="input" value={f} onChange={(e) => setF(e.target.value)} placeholder="تصفية بكلمة من المتن أو عنوان الباب" />
      <ul className="kitab-list">
        {items.slice(0, n).map((h) => {
          const showBab = h.bab && h.bab !== lastBab;
          lastBab = h.bab;
          return (
            <li key={h.id}>
              {showBab && <div className="bab">{h.bab}</div>}
              <button onClick={() => go({ kind: "hadith", id: h.id })}>
                <span className="kl-n">{ar(h.n)}</span>
                <span className="kl-matn">{h.matn.length > 180 ? h.matn.slice(0, 180) + "…" : h.matn}</span>
                {h.qa?.length ? <i className="flag-q" title="يقتبس آية" /> : null}
              </button>
            </li>
          );
        })}
      </ul>
      {items.length > n && <button className="btn ghost wide" onClick={() => setN(n + 60)}>عرض المزيد ({ar(items.length - n)})</button>}
    </div>
  );
}

// ------------------------------------------------------------------ narrator

export function NarratorPanel({ nkey, label }: { nkey: string; label: string }) {
  const { go, curation, setCuration } = useStore();
  const names = useAsync(loadNames, []);
  const [refine, setRefine] = useState("");
  const [query, setQuery] = useState("");
  const cands = useAsync(() => Promise.all([taqribCandidates(label, 25, query), loadTaqrib()]), [label, query]);
  const [n, setN] = useState(15);
  const entry = names.data?.[nkey];
  const ids = entry?.[1] || [];
  const repo = useAsync(loadRepoCuration, []);
  const committed = (repo.data?.narrator_links.links || []).filter((l) => l.key === nkey).map((l) => ({ ...l, local: false }));
  const confirmed = [...committed, ...curation.narratorLinks.filter((l) => l.key === nkey && !committed.some((c) => c.taqrib === l.taqrib)).map((l) => ({ ...l, local: true }))];

  const confirm = (t: TaqribEntry) => setCuration((c) => ({
    ...c, narratorLinks: [...c.narratorLinks.filter((l) => !(l.key === nkey && l.taqrib === t.n)), { key: nkey, form: label, taqrib: t.n, at: new Date().toISOString() }],
  }));
  const unconfirm = (num: number) => setCuration((c) => ({ ...c, narratorLinks: c.narratorLinks.filter((l) => !(l.key === nkey && l.taqrib === num)) }));

  return (
    <div className="pv">
      <div className="pv-head">
        <div className="eyebrow">راوٍ كما ورد اسمه في الأسانيد</div>
        <h2 className="narrator-title">{label}</h2>
        <div className="chips"><span className="chip">ورد بهذه الصيغة في {ar(ids.length)} سندًا</span></div>
        <p className="muted small">قد يشترك في الاسم الواحد أكثر من راوٍ (مثل: سفيان). لذلك لا تحدد الأداة هويته آليًا؛ اختر الترجمة الصحيحة بعد التحقق.</p>
      </div>

      <Section title="الترجمة في تقريب التهذيب">
        {confirmed.length > 0 && cands.data && (
          <div className="confirmed">
            {confirmed.map((l) => {
              const t = cands.data![1].entries.find((e) => e.n === l.taqrib);
              return t ? <TaqribCard key={l.taqrib} t={t} tagged={l.local ? "local" : "repo"} action={l.local ? <button className="btn ghost small" onClick={() => unconfirm(l.taqrib)}>إلغاء التأكيد</button> : undefined} /> : null;
            })}
          </div>
        )}
        <form className="row gap refine" onSubmit={(e) => { e.preventDefault(); setQuery(refine.trim()); }}>
          <input className="input grow" value={refine} onChange={(e) => setRefine(e.target.value)} placeholder="ضيّق المرشحين بكلمة من نسبه أو كنيته، مثل: شهاب" />
          <button className="btn small" type="submit">تضييق</button>
          {query && <button type="button" className="btn ghost small" onClick={() => { setRefine(""); setQuery(""); }}>إلغاء</button>}
        </form>
        {!cands.data ? <Loading /> : cands.data[0].hits.length === 0 ? (
          <p className="muted">لم نجد ترجمة يرد هذا الاسم بلفظه في صدرها{query ? ` مع «${query}»` : ""}. هذا لا يعني أن الراوي غير مترجم له: قد يكون في الكتاب بصيغة أخرى من اسمه، فابحث عنه بالبحث العام.</p>
        ) : (
          <>
            <p className="muted small">
              {cands.data[0].reordered ? "ترجمات ترد كلمات هذا الاسم كلها في صدرها لكن بترتيب آخر" : "ترجمات يرد هذا الاسم في صدرها"}: {ar(cands.data[0].total)}{cands.data[0].total > cands.data[0].hits.length ? `، يُعرض أول ${ar(cands.data[0].hits.length)} — ضيّقها بكلمة من النسب` : ""}.
              اضغط «هذا هو» بعد التحقق ليُحفظ الربط في ملف المراجعة.
            </p>
            {cands.data[0].hits.map((i) => {
              const t = cands.data![1].entries[i];
              if (confirmed.some((l) => l.taqrib === t.n)) return null;
              return <TaqribCard key={t.n} t={t} action={<button className="btn small" onClick={() => confirm(t)}>هذا هو (تأكيد)</button>} />;
            })}
          </>
        )}
        <div className="badges"><SourceBadge source="openiti-taqrib" check="النص كما في الطبعة، مع رقم الصفحة" /></div>
      </Section>

      <Section title="الأحاديث التي ورد فيها هذا الاسم" count={ids.length}>
        <ul className="hadith-mini-list">
          {ids.slice(0, n).map((id) => <HadithMini key={id} id={id} />)}
        </ul>
        {ids.length > n && <button className="btn ghost wide" onClick={() => setN(n + 30)}>عرض المزيد ({ar(ids.length - n)})</button>}
      </Section>

      <NextSteps items={[
        { label: "ابحث عن صيغ أخرى للاسم", hint: "مثل اسمه مع نسبته", onClick: () => go({ kind: "search", q: label.split(" ")[0] }) },
      ]} />
    </div>
  );
}

function TaqribCard({ t, action, tagged }: { t: TaqribEntry; action?: ReactNode; tagged?: "local" | "repo" }) {
  const { go } = useStore();
  return (
    <div className={`taqrib-card ${tagged ? "tagged" : ""}`}>
      {tagged === "local" && <div className="tagged-label">ربطٌ أكّدتَه في هذا المتصفح (يُحفظ بالتصدير من مركز المعرفة)</div>}
      {tagged === "repo" && <div className="tagged-label">ربطٌ موثّق في ملف المراجعة</div>}
      <p className="taqrib-text">{t.t}</p>
      <div className="taqrib-meta">
        <button className="link" onClick={() => go({ kind: "taqrib", n: t.n })}>الترجمة رقم {ar(t.n)}</button>
        {t.p && <span>· الصفحة {ar(t.p)}</span>}
        {t.c.length > 0 && <span className="codes" title="رموز ابن حجر لمن أخرج له">· {t.c.join(" ")}</span>}
        <span className="grow" />
        {action}
      </div>
    </div>
  );
}

export function TaqribPanel({ n }: { n: number }) {
  const { curation, go } = useStore();
  const d = useAsync(loadTaqrib, []);
  const repo = useAsync(loadRepoCuration, []);
  if (!d.data) return <Loading />;
  const t = d.data.entries.find((e) => e.n === n);
  if (!t) return <p className="muted">لا توجد ترجمة بهذا الرقم في النص الرقمي.</p>;
  const linked = [...(repo.data?.narrator_links.links || []), ...curation.narratorLinks].filter((l, i, all) => l.taqrib === n && all.findIndex((x) => x.key === l.key && x.taqrib === n) === i);
  return (
    <div className="pv">
      <div className="pv-head">
        <div className="eyebrow">تقريب التهذيب · ابن حجر العسقلاني</div>
        <h2>الترجمة رقم {ar(n)}</h2>
        <div className="badges"><SourceBadge source="openiti-taqrib" check={d.data.edition} /></div>
      </div>
      <TaqribCard t={t} />
      <Section title="مفتاح الرموز كما في مقدمة المؤلف" open={false}>
        <p className="taqrib-key">{d.data.key}</p>
      </Section>
      <Section title="صيغ الأسماء التي أكّدت ربطها بهذه الترجمة" count={linked.length}>
        {linked.length === 0 ? <p className="muted">لم تؤكد بعدُ أي صيغة اسم من الأسانيد لهذه الترجمة.</p> : (
          <div className="chip-list">
            {linked.map((l) => <button key={l.key} className="chip link" onClick={() => go({ kind: "narrator", key: l.key, label: l.form })}>{l.form}</button>)}
          </div>
        )}
      </Section>
    </div>
  );
}
