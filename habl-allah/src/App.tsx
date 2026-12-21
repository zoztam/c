import { useEffect, useRef, useState, type FormEvent } from "react";
import { AuditOverlay } from "./components/AuditOverlay";
import { Guide } from "./components/Guide";
import { HubOverlay } from "./components/HubOverlay";
import { Panel } from "./components/Panel";
import { SceneView, type SceneHandle } from "./components/SceneView";
import { ErrorNote, Loading, useAsync } from "./components/ui";
import { ar } from "./lib/arabic";
import { loadHub, loadManifest, loadSurahs } from "./lib/data";
import { useStore } from "./lib/store";
import type { View } from "./lib/types";

function viewLabel(v: View, names: Map<number, string>, topics: Map<string, string>): string {
  switch (v.kind) {
    case "home": return "الحبل";
    case "surah": return `سورة ${names.get(v.s) ?? v.s}`;
    case "ayah": return `${names.get(v.s) ?? v.s} : ${ar(v.a)}`;
    case "hadith": return `حديث ${v.id.startsWith("b") ? "البخاري" : "مسلم"}`;
    case "kitab": return `${v.book === "bukhari" ? "البخاري" : "مسلم"} · كتاب ${ar(v.k)}`;
    case "narrator": return v.label;
    case "taqrib": return `التقريب ${ar(v.n)}`;
    case "fiqh": return v.topic ? topics.get(v.topic) ?? "الفقه" : "الفقه";
    case "search": return `بحث: ${v.q}`;
  }
}

export default function App() {
  const { view, trail, jump, back, go, home, layers, setLayer, fiqhTopic, overlay, setOverlay } = useStore();
  const m = useAsync(() => Promise.all([loadManifest(), loadSurahs(), loadHub()]), []);
  const sceneRef = useRef<SceneHandle>(null);
  const [q, setQ] = useState("");
  const [panelOpen, setPanelOpen] = useState(true);

  useEffect(() => { if (view.kind !== "home") setPanelOpen(true); }, [view]);
  // keep the current step of the trail in sight
  useEffect(() => {
    document.querySelector(".crumb.current")?.scrollIntoView({ block: "nearest", inline: "nearest" });
  }, [trail]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") overlay ? setOverlay(null) : back();
      if (e.key === "/" && !(e.target as HTMLElement).closest("input,textarea")) {
        e.preventDefault();
        document.getElementById("search-input")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [overlay, back, setOverlay]);

  if (m.error) return <div className="boot"><ErrorNote error={m.error} /></div>;
  if (!m.data) return <div className="boot"><div className="boot-title">حبل الله</div><Loading /></div>;
  const [manifest, surahs, hub] = m.data;
  const names = new Map(surahs.map((s) => [s.n, s.name]));
  const topics = new Map(hub.topics.map((t) => [t.id, t.title]));

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (q.trim().length >= 2) go({ kind: "search", q: q.trim() });
  };

  return (
    <div className={`app ${panelOpen && view.kind !== "home" ? "with-panel" : ""}`}>
      <header className="topbar">
        <button className="brand" onClick={() => { home(); setOverlay("guide"); }} title="البداية">
          <span className="brand-name">حبل الله</span>
          <span className="brand-motto quran" title={`آل عمران: ${ar(manifest.motto.a)}`}>{manifest.motto.text}</span>
        </button>
        <form className="search" onSubmit={submit} role="search">
          <input id="search-input" value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="ابحث في القرآن والحديث والرواة والموضوعات…  ( / )" aria-label="بحث" />
          <button type="submit" aria-label="ابحث"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"><circle cx="10.5" cy="10.5" r="6.5" /><path d="M20 20l-4.8-4.8" /></svg></button>
        </form>
        <nav className="top-actions">
          <button onClick={() => go({ kind: "fiqh" })} className={view.kind === "fiqh" ? "active" : ""}>الفقه</button>
          <button onClick={() => setOverlay("hub")} className={overlay === "hub" ? "active" : ""}>مركز المعرفة</button>
          <button onClick={() => setOverlay("audit")} className={`audit-btn ${overlay === "audit" ? "active" : ""}`}>
            التوثيق والتدقيق
            {manifest.audit_status.fail ? <span className="dot dot-fail" /> : <span className="dot dot-ok" />}
          </button>
          <button onClick={() => setOverlay("guide")} title="دليل الاستخدام">؟</button>
        </nav>
      </header>

      <main className="stage">
        <SceneView ref={sceneRef} surahs={surahs} hijra={manifest.hijra.clean ? manifest.hijra.order : null} />

        <div className="layers" role="group" aria-label="طبقات العرض">
          <span className="layers-title">الطبقات</span>
          <label className="layer on fixed"><span className="sw" style={{ background: "linear-gradient(90deg,#e3b766,#4fc3b0)" }} />القرآن</label>
          <label className={`layer ${layers.sunnah ? "on" : ""}`}>
            <input type="checkbox" checked={layers.sunnah} onChange={(e) => setLayer("sunnah", e.target.checked)} />
            <span className="sw" style={{ background: "#a9cfff" }} />السنة
          </label>
          <label className={`layer ${layers.links ? "on" : ""}`}>
            <input type="checkbox" checked={layers.links} onChange={(e) => setLayer("links", e.target.checked)} />
            <span className="sw" style={{ background: "#f3d58f" }} />الروابط
          </label>
          <label className={`layer ${layers.fiqh ? "on" : ""}`}>
            <input type="checkbox" checked={layers.fiqh} onChange={(e) => { setLayer("fiqh", e.target.checked); if (e.target.checked && !fiqhTopic) go({ kind: "fiqh" }); }} />
            <span className="sw" style={{ background: "#d98b8b" }} />الفقه
          </label>
          {layers.fiqh && fiqhTopic && <span className="layer-note">تركيز: {topics.get(fiqhTopic)}</span>}
        </div>

        <div className="legend">
          <span><i style={{ background: "#e3b766" }} />مكية</span>
          <span><i style={{ background: "#4fc3b0" }} />مدنية</span>
          <span><i style={{ background: "#a9cfff" }} />حديث يقتبس آية</span>
          <span className="legend-note">من الأسفل إلى الأعلى: ترتيب النزول · حجم اللؤلؤة: عدد الآيات</span>
        </div>

        <div className="cam-controls">
          <button onClick={() => sceneRef.current?.zoom(0.7)} aria-label="تقريب">+</button>
          <button onClick={() => sceneRef.current?.zoom(1.4)} aria-label="تبعيد">−</button>
          <button onClick={() => { home(); sceneRef.current?.overview(); }} aria-label="العرض الكامل" title="العرض الكامل">⤢</button>
        </div>

        {view.kind === "home" && !overlay && <HomeHint onStart={() => setOverlay("guide")} />}

        <aside className={`panel ${panelOpen && view.kind !== "home" ? "open" : ""}`} aria-live="polite">
          <div className="crumbs">
            <button className="crumb-back" onClick={back} disabled={trail.length < 2} aria-label="رجوع">→</button>
            {trail.map((v, i) => (
              <button key={i} className={`crumb ${i === trail.length - 1 ? "current" : ""}`} onClick={() => jump(i)}>
                {viewLabel(v, names, topics)}
              </button>
            ))}
            <button className="panel-close" onClick={() => setPanelOpen(false)} aria-label="إخفاء اللوحة">×</button>
          </div>
          <div className="panel-body" key={JSON.stringify(view)}>
            <Panel view={view} surahs={surahs} />
          </div>
        </aside>
        {!panelOpen && view.kind !== "home" && (
          <button className="panel-reopen" onClick={() => setPanelOpen(true)}>إظهار التفاصيل</button>
        )}
      </main>

      {overlay === "guide" && <Guide surahs={surahs} />}
      {overlay === "hub" && <HubOverlay />}
      {overlay === "audit" && <AuditOverlay />}
    </div>
  );
}

function HomeHint({ onStart }: { onStart: () => void }) {
  return (
    <div className="home-hint">
      <p>كل لؤلؤة سورة، مرتبة على الحبل بحسب ترتيب النزول. مرّر المؤشر لترى اسمها، واضغط لتدخل إليها.</p>
      <button onClick={onStart}>ابدأ من سؤالك</button>
    </div>
  );
}
