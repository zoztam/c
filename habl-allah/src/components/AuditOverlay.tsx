import { useState } from "react";
import { ar } from "../lib/arabic";
import { download } from "../lib/curation";
import { dataUrl, EMBEDDED, loadManifest, loadReport, readJson } from "../lib/data";
import { useStore } from "../lib/store";
import type { Check } from "../lib/types";
import { ErrorNote, Loading, useAsync } from "./ui";

const STATUS: Record<Check["status"], string> = { pass: "سليم", warn: "يحتاج انتباهًا", fail: "خطأ", info: "معلومة" };

export function AuditOverlay() {
  const { setOverlay } = useStore();
  const d = useAsync(() => Promise.all([loadReport(), loadManifest()]), []);
  const [filter, setFilter] = useState<Check["status"] | "all">("all");
  return (
    <div className="overlay" role="dialog" aria-label="التوثيق والتدقيق" onClick={(e) => e.target === e.currentTarget && setOverlay(null)}>
      <div className="overlay-card wide">
        <header className="overlay-head">
          <div>
            <h2>التوثيق والتدقيق</h2>
            <p className="muted">كل ما تعرضه الأداة يأتي من نصوص مثبّتة النسخة والبصمة، ويُقابَل بنسخة ثانية مستقلة حيث وُجدت. هنا نتيجة كل فحص كما خرجت من آخر بناء، بلا تجميل: ما سلم، وما يحتاج مراجعة، وما لم يُتحقق منه بعد.</p>
          </div>
          <button className="close" onClick={() => setOverlay(null)} aria-label="إغلاق">×</button>
        </header>
        {d.error ? <ErrorNote error={d.error} /> : !d.data ? <Loading /> : (
          <div className="overlay-body">
            <RedLines />
            <div className="audit-summary">
              {(["all", "pass", "warn", "fail", "info"] as const).map((s) => (
                <button key={s} className={`audit-count st-${s} ${filter === s ? "active" : ""}`} onClick={() => setFilter(s)}>
                  <b>{ar(s === "all" ? d.data![0].length : d.data![0].filter((c) => c.status === s).length)}</b>
                  <span>{s === "all" ? "كل الفحوص" : STATUS[s]}</span>
                </button>
              ))}
              <span className="muted small">آخر بناء: {new Date(d.data[1].built).toLocaleString("ar")} · نسخة الشيفرة {d.data[1].code_commit.slice(0, 10)}</span>
            </div>
            <ul className="checks">
              {d.data[0].filter((c) => filter === "all" || c.status === filter).map((c) => <CheckRow key={c.id} c={c} />)}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function RedLines() {
  return (
    <div className="redlines">
      <h4>الخطوط الحمراء التي يلتزمها البناء</h4>
      <ul>
        <li>لا نص إلا من مصدر مثبّت النسخة، ببصمة SHA-256 لكل ملف؛ تغيّر حرف واحد يوقف البناء.</li>
        <li>لا يُعدَّل حرف من نصوص القرآن والحديث والتفسير والتراجم؛ التطبيع (حذف التشكيل وتوحيد الهمزات) للمقارنة والبحث فقط.</li>
        <li>لا رابط إلا بدليل نصي: إحالة صريحة في كتاب تفسير، أو اقتباس في متن حديث له موضع واحد في القرآن، أو تشابه لفظي مقيس ومعلن.</li>
        <li>لا يُنسب قول إلى مذهب، ولا اسم في سند إلى راوٍ بعينه، إلا بتحقق إنسان مسجّل في ملفات المراجعة.</li>
        <li>ما لا يوجد يُقال إنه غير موجود؛ لا يُكمَّل نقص مصدر من مصدر آخر في صمت.</li>
      </ul>
    </div>
  );
}

function CheckRow({ c }: { c: Check }) {
  const [open, setOpen] = useState(false);
  return (
    <li className={`check st-${c.status}`}>
      <div className="check-head">
        <span className={`status-pill st-${c.status}`}>{STATUS[c.status]}</span>
        <h4>{c.title_ar}</h4>
      </div>
      <p>{c.summary_ar}</p>
      {c.details && (
        <div className="check-actions">
          <button className="link" onClick={() => setOpen(!open)}>{open ? "إخفاء التفاصيل" : "عرض التفاصيل"}</button>
          {EMBEDDED
            ? <button className="link" onClick={async () => download(c.details!.split("/").pop()!, await readJson(c.details!))}>الملف الخام (JSON)</button>
            : <a className="link" href={dataUrl(c.details)} target="_blank" rel="noreferrer">الملف الخام (JSON)</a>}
        </div>
      )}
      {open && c.details && <Details path={c.details} />}
    </li>
  );
}

type Row = Record<string, unknown>;

function Details({ path }: { path: string }) {
  const d = useAsync<unknown>(() => readJson(path), [path]);
  if (d.error) return <ErrorNote error={d.error} />;
  if (!d.data) return <Loading />;
  const v = d.data;
  if (Array.isArray(v)) return <RowsTable rows={v as Row[]} />;
  if (v && typeof v === "object") {
    return (
      <div>
        {Object.entries(v as Record<string, unknown>).map(([k, x]) => (
          <div key={k} className="detail-block">
            <h5 dir="ltr">{k}</h5>
            {Array.isArray(x) ? (x.length ? <RowsTable rows={x as Row[]} /> : <p className="muted small">لا شيء (قائمة فارغة)</p>)
              : <pre className="mono small">{JSON.stringify(x, null, 1)}</pre>}
          </div>
        ))}
      </div>
    );
  }
  return <pre>{String(v)}</pre>;
}

function RowsTable({ rows }: { rows: Row[] }) {
  const { go, setOverlay } = useStore();
  const [n, setN] = useState(50);
  if (!rows.length) return <p className="muted small">لا شيء.</p>;
  if (typeof rows[0] !== "object") return <pre className="mono small">{JSON.stringify(rows.slice(0, 200))}</pre>;
  const cols = [...new Set(rows.slice(0, 50).flatMap((r) => Object.keys(r)))].filter((k) => k !== "ops");
  const cell = (r: Row, k: string) => {
    const x = r[k];
    if (k === "id" && typeof x === "string" && /^[bm]\d+\.\d+$/.test(x)) {
      return <button className="link" onClick={() => { setOverlay(null); go({ kind: "hadith", id: x }); }}>{x}</button>;
    }
    if (k === "a" && typeof r.s === "number" && typeof x === "number") {
      return <button className="link" onClick={() => { setOverlay(null); go({ kind: "ayah", s: r.s as number, a: x }); }}>{x}</button>;
    }
    const s = typeof x === "string" ? x : JSON.stringify(x);
    return s && s.length > 220 ? s.slice(0, 220) + "…" : s;
  };
  return (
    <div className="table-wrap">
      <table className="rows">
        <thead><tr>{cols.map((k) => <th key={k} dir="ltr">{k}</th>)}</tr></thead>
        <tbody>{rows.slice(0, n).map((r, i) => <tr key={i}>{cols.map((k) => <td key={k}>{cell(r, k)}</td>)}</tr>)}</tbody>
      </table>
      {rows.length > n && <button className="btn ghost wide" onClick={() => setN(n + 200)}>عرض المزيد ({ar(rows.length - n)})</button>}
    </div>
  );
}
