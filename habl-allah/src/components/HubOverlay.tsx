import { useMemo, useRef, useState } from "react";
import { ar, norm } from "../lib/arabic";
import { download, effectiveTopic, exportFiqhPositions, exportHub, exportNarratorLinks, topicEdited } from "../lib/curation";
import { loadBidayaIndex, loadHub, loadManifest } from "../lib/data";
import { useStore, type BookEdit, type Curation, type TopicEdit } from "../lib/store";
import type { BidayaIndex, BookRef, Hub, Status, Topic } from "../lib/types";
import { ErrorNote, Loading, StatusChip, useAsync } from "./ui";

type Tab = "topics" | "references" | "sources" | "save";

export function HubOverlay() {
  const { setOverlay } = useStore();
  const d = useAsync(() => Promise.all([loadHub(), loadBidayaIndex()]), []);
  const [tab, setTab] = useState<Tab>("topics");
  return (
    <div className="overlay" role="dialog" aria-label="مركز المعرفة" onClick={(e) => e.target === e.currentTarget && setOverlay(null)}>
      <div className="overlay-card wide">
        <header className="overlay-head">
          <div>
            <h2>مركز المعرفة</h2>
            <p className="muted">كل موضوعات الأداة، وما رُبط بكل موضوع من كتب الصحيحين وأبواب «بداية المجتهد»، والمراجع المقترحة له. كل ذلك اقتراح من الأداة حتى تتحقق منه: غيّر الحالة، أو صحّح، أو أضف، ثم صدّر الملفات لحفظها في المستودع.</p>
          </div>
          <button className="close" onClick={() => setOverlay(null)} aria-label="إغلاق">×</button>
        </header>
        <div className="tabs">
          <button className={`tab ${tab === "topics" ? "active" : ""}`} onClick={() => setTab("topics")}>الموضوعات والكتب</button>
          <button className={`tab ${tab === "references" ? "active" : ""}`} onClick={() => setTab("references")}>مراجع عامة</button>
          <button className={`tab ${tab === "sources" ? "active" : ""}`} onClick={() => setTab("sources")}>النصوص المعتمدة في الأداة</button>
          <button className={`tab ${tab === "save" ? "active" : ""}`} onClick={() => setTab("save")}>الحفظ والتصدير</button>
        </div>
        {d.error ? <ErrorNote error={d.error} /> : !d.data ? <Loading /> : (
          <div className="overlay-body">
            {tab === "topics" && <Topics hub={d.data[0]} idx={d.data[1]} />}
            {tab === "references" && <References hub={d.data[0]} />}
            {tab === "sources" && <Sources />}
            {tab === "save" && <Save hub={d.data[0]} />}
          </div>
        )}
      </div>
    </div>
  );
}

// ------------------------------------------------------------------ topics

function Topics({ hub, idx }: { hub: Hub; idx: BidayaIndex }) {
  const { curation } = useStore();
  const [layer, setLayer] = useState<string>("all");
  const [status, setStatus] = useState<Status | "all">("all");
  const [q, setQ] = useState("");
  const [sel, setSel] = useState<string>(hub.topics[0].id);
  const topics = useMemo(() => hub.topics.map((t) => effectiveTopic(t, curation)), [hub, curation]);
  const shown = topics.filter((t) =>
    (layer === "all" || t.layer === layer) && (status === "all" || t.status === status) &&
    (!q || norm(t.title).includes(norm(q)) || t.books.some((b) => norm(b.title).includes(norm(q)))));
  const counts = { suggested: 0, verified: 0, rejected: 0 } as Record<Status, number>;
  topics.forEach((t) => counts[t.status]++);
  const books = topics.flatMap((t) => t.books);
  const bookCounts = { suggested: 0, verified: 0, rejected: 0 } as Record<Status, number>;
  books.forEach((b) => bookCounts[b.status]++);
  const current = topics.find((t) => t.id === sel);

  return (
    <div className="hub">
      <div className="hub-summary">
        <span>الموضوعات: <b>{ar(topics.length)}</b> — تم التحقق {ar(counts.verified)} · مقترح {ar(counts.suggested)} · مرفوض {ar(counts.rejected)}</span>
        <span>المراجع المقترحة: <b>{ar(books.length)}</b> — تم التحقق {ar(bookCounts.verified)} · مقترح {ar(bookCounts.suggested)} · مرفوض {ar(bookCounts.rejected)}</span>
      </div>
      <div className="hub-filters">
        <input className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="ابحث في عناوين الموضوعات والكتب" />
        <select value={layer} onChange={(e) => setLayer(e.target.value)}>
          <option value="all">كل الطبقات</option>
          {Object.entries(hub.layers).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value as Status | "all")}>
          <option value="all">كل الحالات</option>
          <option value="suggested">مقترح — للتحقق</option>
          <option value="verified">تم التحقق</option>
          <option value="rejected">مرفوض</option>
        </select>
      </div>
      <div className="hub-split">
        <ul className="hub-list">
          {shown.map((t) => (
            <li key={t.id}>
              <button className={sel === t.id ? "active" : ""} onClick={() => setSel(t.id)}>
                <span className="hl-title">{t.title}{topicEdited(t.id, curation) && <i className="edited" title="عدّلته ولم تصدّره بعد" />}</span>
                <span className="hl-meta">{hub.layers[t.layer]} · {ar(t.books.length)} مراجع</span>
                <StatusChip status={t.status} />
              </button>
            </li>
          ))}
          {!shown.length && <li className="muted">لا موضوعات بهذه التصفية.</li>}
        </ul>
        {current && <TopicEditor t={current} original={hub.topics.find((x) => x.id === current.id)!} hub={hub} idx={idx} />}
      </div>
    </div>
  );
}

function StatusPicker({ value, onChange }: { value: Status; onChange: (s: Status) => void }) {
  return (
    <div className="seg" role="radiogroup">
      {(["suggested", "verified", "rejected"] as Status[]).map((s) => (
        <button key={s} role="radio" aria-checked={value === s} className={`seg-${s} ${value === s ? "on" : ""}`} onClick={() => onChange(s)}>
          {s === "suggested" ? "مقترح" : s === "verified" ? "تم التحقق" : "مرفوض"}
        </button>
      ))}
    </div>
  );
}

function TopicEditor({ t, original, hub, idx }: { t: Topic; original: Topic; hub: Hub; idx: BidayaIndex }) {
  const { curation, setCuration, go, setOverlay } = useStore();
  const edit: TopicEdit = curation.topics[t.id] || {};
  const patch = (fn: (e: TopicEdit) => TopicEdit) =>
    setCuration((c: Curation) => ({ ...c, topics: { ...c.topics, [t.id]: fn(c.topics[t.id] || {}) } }));
  const patchBook = (i: number, be: BookEdit) => patch((e) => ({ ...e, books: { ...e.books, [i]: { ...e.books?.[i], ...be } } }));
  const patchAdded = (i: number, b: Partial<BookRef>) => patch((e) => ({ ...e, added: (e.added || []).map((x, j) => (j === i ? { ...x, ...b } : x)) }));
  const allKutub = Object.entries(hub.kutub);
  const [addKitab, setAddKitab] = useState("");
  const [addBidaya, setAddBidaya] = useState("");
  const ownersOf = (k: string) => hub.topics.filter((x) => x.id !== t.id && effectiveTopic(x, curation).kutub.includes(k)).map((x) => x.title);

  return (
    <div className="topic-editor">
      <div className="te-head">
        <div>
          <h3>{t.title}</h3>
          <p className="muted small">مصدر العنوان: {t.title_from} · الطبقة: {hub.layers[t.layer]}</p>
        </div>
        <button className="btn ghost small" onClick={() => { setOverlay(null); go({ kind: "fiqh", topic: t.id }); }}>اعرضه على الحبل</button>
      </div>

      <div className="te-row">
        <label>حالة الموضوع وربطه</label>
        <StatusPicker value={t.status} onChange={(s) => patch((e) => ({ ...e, status: s }))} />
      </div>
      <div className="te-row">
        <label>ملاحظة المحقق</label>
        <textarea rows={2} value={edit.note ?? t.note} onChange={(e) => patch((x) => ({ ...x, note: e.target.value }))} placeholder="مثال: راجعتُ تبويب البخاري، والكتاب ٣٣ أنسب لموضوع آخر…" />
      </div>

      <h4>كتب الصحيحين المربوطة <span className="count">{ar(t.kutub.length)}</span></h4>
      <ul className="te-kutub">
        {t.kutub.map((k) => {
          const others = ownersOf(k);
          return (
            <li key={k}>
              <span className="kl-book">{k.startsWith("bukhari") ? "البخاري" : "مسلم"}</span>
              <span>{hub.kutub[k]?.title}</span>
              <span className="count">{ar(hub.kutub[k]?.count || 0)}</span>
              {others.length > 0 && <span className="muted small">(مربوط أيضًا بـ: {others.join("، ")})</span>}
              <button className="x" title="إزالة من هذا الموضوع" onClick={() => patch((e) => ({ ...e, kutub: t.kutub.filter((x) => x !== k) }))}>×</button>
            </li>
          );
        })}
      </ul>
      <div className="te-add">
        <select value={addKitab} onChange={(e) => setAddKitab(e.target.value)}>
          <option value="">أضف كتابًا من الصحيحين…</option>
          {allKutub.filter(([k]) => !t.kutub.includes(k)).map(([k, v]) => (
            <option key={k} value={k}>{k.startsWith("bukhari") ? "البخاري" : "مسلم"}: {v.title} ({ar(v.count)})</option>
          ))}
        </select>
        <button className="btn small" disabled={!addKitab} onClick={() => { patch((e) => ({ ...e, kutub: [...t.kutub, addKitab] })); setAddKitab(""); }}>إضافة</button>
      </div>

      <h4>أبواب «بداية المجتهد» المربوطة <span className="count">{ar(t.bidaya_ids.length)}</span></h4>
      <ul className="te-kutub">
        {t.bidaya_ids.map((i) => (
          <li key={i}>
            <span>{idx.kutub[i].title}</span>
            {idx.kutub[i].from && <span className="muted small">ج{ar(idx.kutub[i].from![0])} ص{ar(idx.kutub[i].from![1])}</span>}
            <button className="x" onClick={() => patch((e) => ({ ...e, bidaya_ids: t.bidaya_ids.filter((x) => x !== i) }))}>×</button>
          </li>
        ))}
      </ul>
      <div className="te-add">
        <select value={addBidaya} onChange={(e) => setAddBidaya(e.target.value)}>
          <option value="">أضف بابًا من بداية المجتهد…</option>
          {idx.kutub.filter((k) => !t.bidaya_ids.includes(k.i)).map((k) => <option key={k.i} value={k.i}>{k.title}</option>)}
        </select>
        <button className="btn small" disabled={!addBidaya} onClick={() => { patch((e) => ({ ...e, bidaya_ids: [...t.bidaya_ids, Number(addBidaya)] })); setAddBidaya(""); }}>إضافة</button>
      </div>

      <h4>الكتب المقترحة مرجعًا <span className="count">{ar(t.books.length)}</span></h4>
      <table className="te-books">
        <thead>
          <tr><th>الدور</th><th>الكتاب</th><th>المؤلف</th><th>في الأداة</th><th>الموضع (ج/ص/باب)</th><th>الحالة</th><th /></tr>
        </thead>
        <tbody>
          {original.books.map((b0, i) => {
            const be = edit.books?.[i] || {};
            if (be.removed) return null;
            const b = { ...b0, ...be };
            return (
              <tr key={`o${i}`}>
                <td><RoleSelect hub={hub} value={b.role} onChange={(role) => patchBook(i, { role })} /></td>
                <td><input value={b.title} onChange={(e) => patchBook(i, { title: e.target.value })} /></td>
                <td><input value={b.author} onChange={(e) => patchBook(i, { author: e.target.value })} /></td>
                <td>{b.in_tool ? <span className="chip ok">نعم</span> : <span className="chip">لا</span>}</td>
                <td><input value={b.where} onChange={(e) => patchBook(i, { where: e.target.value })} placeholder="—" /></td>
                <td><StatusPicker value={b.status} onChange={(status) => patchBook(i, { status })} /></td>
                <td><button className="x" title="حذف المقترح" onClick={() => patchBook(i, { removed: true })}>×</button></td>
              </tr>
            );
          })}
          {(edit.added || []).map((b, i) => (
            <tr key={`a${i}`} className="added">
              <td><RoleSelect hub={hub} value={b.role} onChange={(role) => patchAdded(i, { role })} /></td>
              <td><input value={b.title} onChange={(e) => patchAdded(i, { title: e.target.value })} placeholder="اسم الكتاب" /></td>
              <td><input value={b.author} onChange={(e) => patchAdded(i, { author: e.target.value })} placeholder="المؤلف" /></td>
              <td><span className="chip">لا</span></td>
              <td><input value={b.where} onChange={(e) => patchAdded(i, { where: e.target.value })} placeholder="—" /></td>
              <td><StatusPicker value={b.status} onChange={(status) => patchAdded(i, { status })} /></td>
              <td><button className="x" onClick={() => patch((e) => ({ ...e, added: (e.added || []).filter((_, j) => j !== i) }))}>×</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="te-actions">
        <button className="btn ghost small" onClick={() => patch((e) => ({ ...e, added: [...(e.added || []), { role: "comparative", title: "", author: "", in_tool: false, where: "", status: "verified" }] }))}>+ إضافة مرجع</button>
        {topicEdited(t.id, curation) && (
          <button className="btn ghost small danger" onClick={() => setCuration((c) => { const topics = { ...c.topics }; delete topics[t.id]; return { ...c, topics }; })}>
            التراجع عن كل تعديلاتي في هذا الموضوع
          </button>
        )}
      </div>
    </div>
  );
}

function RoleSelect({ hub, value, onChange }: { hub: Hub; value: string; onChange: (v: string) => void }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}>
      {Object.entries(hub.roles).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
    </select>
  );
}

// ------------------------------------------------------------------ references

function References({ hub }: { hub: Hub }) {
  return (
    <div>
      {Object.entries(hub.references).map(([k, list]) => (
        <section key={k}>
          <h4>{hub.roles[k] || k}</h4>
          <table className="te-books">
            <thead><tr><th>الكتاب</th><th>المؤلف</th><th>في الأداة</th><th>الحالة</th></tr></thead>
            <tbody>
              {list.map((b, i) => (
                <tr key={i}><td>{b.title}</td><td>{b.author}</td><td>{b.in_tool ? <span className="chip ok">نعم</span> : <span className="chip">لا</span>}</td><td><StatusChip status={b.status} /></td></tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
      <p className="muted small">تُعدّل هذه القائمة في الملف curation/knowledge-hub.json (الحقل references).</p>
    </div>
  );
}

// ------------------------------------------------------------------ sources

function Sources() {
  const m = useAsync(loadManifest, []);
  if (!m.data) return <Loading />;
  return (
    <div>
      <p className="muted">هذه هي النصوص الوحيدة التي تعرضها الأداة. كل ملف منها مثبّت على نسخة محددة (commit أو إصدار) وبصمته SHA-256 مسجلة؛ إذا تغيّر حرف واحد في المصدر يتوقف البناء.</p>
      <table className="te-books sources">
        <thead><tr><th>النص</th><th>الدور</th><th>الناشر / الأصل</th><th>النسخة المثبّتة</th><th>الملفات</th><th>الترخيص</th></tr></thead>
        <tbody>
          {m.data.sources.map((s) => (
            <tr key={s.id}>
              <td><b>{s.title_ar}</b><div className="muted small" dir="ltr">{s.title_en}</div>{s.notes_ar && <div className="muted small">{s.notes_ar}</div>}</td>
              <td>{s.role === "primary" ? "أساسي" : "للمقابلة"}</td>
              <td>{s.publisher}<div className="small" dir="ltr"><a href={s.mirror} target="_blank" rel="noreferrer">{s.mirror.replace(/^https?:\/\//, "")}</a></div></td>
              <td dir="ltr" className="mono small">{s.pin.type}: {s.pin.value.slice(0, 16)}{s.pin.value.length > 16 ? "…" : ""}</td>
              <td>{ar(s.locked_files)}</td>
              <td className="small">{s.license}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// ------------------------------------------------------------------ save

function Save({ hub }: { hub: Hub }) {
  const { curation, setCuration } = useStore();
  const file = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState<string | null>(null);
  const edited = Object.keys(curation.topics).filter((k) => topicEdited(k, curation)).length;
  return (
    <div className="save">
      <p>تعديلاتك محفوظة في هذا المتصفح فقط حتى تصدّرها. لاعتمادها في الأداة للجميع: نزّل الملفات الثلاثة، وضعها مكان نظائرها في مجلد <code>curation/</code> في المستودع، ثم أعد البناء (<code>npm run data</code>).</p>
      <ul className="save-stats">
        <li>موضوعات عدّلتها: <b>{ar(edited)}</b></li>
        <li>روابط رواة أكّدتها: <b>{ar(curation.narratorLinks.length)}</b></li>
        <li>نصوص مذاهب أدخلتها: <b>{ar(curation.fiqhPositions.length)}</b></li>
      </ul>
      <div className="save-buttons">
        <button className="btn" onClick={async () => download("knowledge-hub.json", await exportHub(hub, curation))}>تنزيل knowledge-hub.json</button>
        <button className="btn" onClick={async () => download("narrator-links.json", await exportNarratorLinks(curation))}>تنزيل narrator-links.json</button>
        <button className="btn" onClick={async () => download("fiqh-positions.json", await exportFiqhPositions(curation))}>تنزيل fiqh-positions.json</button>
      </div>
      <h4>نسخة احتياطية من تعديلاتك</h4>
      <div className="save-buttons">
        <button className="btn ghost" onClick={() => download("habl-allah-edits.json", { format: "habl-allah.curation.v1", saved: new Date().toISOString(), ...curation })}>حفظ نسخة احتياطية</button>
        <button className="btn ghost" onClick={() => file.current?.click()}>استيراد نسخة احتياطية</button>
        <input ref={file} type="file" accept="application/json" hidden onChange={async (e) => {
          const f = e.target.files?.[0];
          if (!f) return;
          try {
            const j = JSON.parse(await f.text());
            if (j.format !== "habl-allah.curation.v1") throw new Error("ليس ملف نسخة احتياطية من هذه الأداة");
            setCuration(() => ({ topics: j.topics || {}, narratorLinks: j.narratorLinks || [], fiqhPositions: j.fiqhPositions || [] }));
            setMsg("تم الاستيراد.");
          } catch (err) {
            setMsg(`تعذّر الاستيراد: ${(err as Error).message}`);
          }
          e.target.value = "";
        }} />
        <button className="btn ghost danger" onClick={() => { if (confirm("حذف كل تعديلاتك المحفوظة في هذا المتصفح؟")) setCuration(() => ({ topics: {}, narratorLinks: [], fiqhPositions: [] })); }}>مسح تعديلاتي</button>
      </div>
      {msg && <p className="note note-info">{msg}</p>}
    </div>
  );
}
