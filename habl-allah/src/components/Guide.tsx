import { useMemo, useState } from "react";
import { ar, norm } from "../lib/arabic";
import { loadBooks, loadHub } from "../lib/data";
import { useStore } from "../lib/store";
import type { Surah } from "../lib/types";
import { useAsync } from "./ui";

type Step = "start" | "quran" | "hadith" | "fiqh" | "narrator";

export function Guide({ surahs }: { surahs: Surah[] }) {
  const { setOverlay, go, setLayer, setFiqhTopic } = useStore();
  const [step, setStep] = useState<Step>("start");
  const close = () => { localStorage.setItem("habl-allah.seen-guide", "1"); setOverlay(null); };
  const goClose = (fn: () => void) => { fn(); close(); };

  return (
    <div className="overlay guide" role="dialog" aria-label="دليل البداية">
      <div className="overlay-card guide-card">
        <button className="overlay-x" onClick={close} aria-label="إغلاق">×</button>
        {step === "start" && (
          <>
            <h2>ماذا تريد أن تستكشف؟</h2>
            <p className="lead">اختر ما تبحث عنه، وسيقودك العرض خطوة بخطوة. يمكنك الرجوع في أي وقت من شريط المسار.</p>
            <div className="guide-grid">
              <button onClick={() => setStep("quran")}><b>أتدبّر سورة أو آية</b><span>السورة على الحبل، ثم الآية وتفسيرها، والآيات والأحاديث المرتبطة بها</span></button>
              <button onClick={() => setStep("hadith")}><b>أبحث عن حديث</b><span>في صحيح البخاري وصحيح مسلم: السند والمتن والرواة</span></button>
              <button onClick={() => setStep("fiqh")}><b>أدرس مسألة فقهية</b><span>أحاديث الباب وآياته، ونص بداية المجتهد في الخلاف، وجدول المذاهب الأربعة</span></button>
              <button onClick={() => setStep("narrator")}><b>أتعرّف على راوٍ</b><span>أحاديثه في الصحيحين، وترجمته المحتملة في تقريب التهذيب</span></button>
              <button onClick={close}><b>أتجوّل في الحبل</b><span>دوّر العرض بالسحب، وقرّب بعجلة الفأرة، واضغط على أي لؤلؤة</span></button>
            </div>
            <ReadingKey />
          </>
        )}
        {step === "quran" && <QuranStep surahs={surahs} onBack={() => setStep("start")} onPick={(s, a) => goClose(() => go(a ? { kind: "ayah", s, a } : { kind: "surah", s }))} />}
        {step === "hadith" && <HadithStep onBack={() => setStep("start")} onSearch={(q) => goClose(() => go({ kind: "search", q }))} onKitab={(book, k) => goClose(() => go({ kind: "kitab", book, k }))} />}
        {step === "fiqh" && <FiqhStep onBack={() => setStep("start")} onPick={(id) => goClose(() => { setLayer("fiqh", true); setFiqhTopic(id); go({ kind: "fiqh", topic: id }); })} />}
        {step === "narrator" && <NarratorStep onBack={() => setStep("start")} onSearch={(q) => goClose(() => go({ kind: "search", q }))} />}
      </div>
    </div>
  );
}

function ReadingKey() {
  const { setOverlay } = useStore();
  return (
    <div className="reading-key">
      <h4>كيف تقرأ العرض</h4>
      <ul>
        <li><i className="k-pearl mk" /> لؤلؤة ذهبية: سورة مكية · <i className="k-pearl md" /> لؤلؤة خضراء: سورة مدنية · حجمها بحسب عدد آياتها.</li>
        <li>الحبل يصعد من أول السور في ترتيب النزول إلى آخرها، والحلقة البيضاء موضع الانتقال من المكي إلى المدني.</li>
        <li><i className="k-dot" /> النقاط الزرقاء حول الحبل أحاديث تقتبس آيات من موضعها.</li>
        <li><i className="k-line" /> الخيوط الذهبية إحالات من كتب التفسير إلى آيات أخرى؛ الباهتة منها لم يُتحقق من نصها.</li>
      </ul>
      <p className="red-line">لا يُعرض هنا نصٌّ إلا من مصدر مُثبت ببصمته الرقمية، ولا رابطٌ إلا بدليل نصي ظاهر. <button className="link" onClick={() => setOverlay("audit")}>اطّلع على التوثيق والتدقيق</button></p>
    </div>
  );
}

function QuranStep({ surahs, onBack, onPick }: { surahs: Surah[]; onBack: () => void; onPick: (s: number, a?: number) => void }) {
  const [order, setOrder] = useState<"mushaf" | "nuzul">("nuzul");
  const [f, setF] = useState("");
  const [s, setS] = useState(1);
  const [a, setA] = useState(1);
  const list = useMemo(() => {
    const q = norm(f);
    return [...surahs]
      .sort((x, y) => (order === "nuzul" ? x.order - y.order : x.n - y.n))
      .filter((x) => !q || norm(x.name).includes(q) || String(x.n) === f.trim());
  }, [surahs, order, f]);
  return (
    <>
      <button className="step-back" onClick={onBack}>→ رجوع</button>
      <h2>اختر سورة</h2>
      <div className="row gap">
        <input className="input" value={f} onChange={(e) => setF(e.target.value)} placeholder="اسم السورة أو رقمها" autoFocus />
        <div className="seg">
          <button className={order === "nuzul" ? "on" : ""} onClick={() => setOrder("nuzul")}>بترتيب النزول</button>
          <button className={order === "mushaf" ? "on" : ""} onClick={() => setOrder("mushaf")}>بترتيب المصحف</button>
        </div>
      </div>
      <div className="surah-grid">
        {list.map((x) => (
          <button key={x.n} className={`surah-chip ${x.place}`} onClick={() => onPick(x.n)}>
            <span className="sc-num">{ar(order === "nuzul" ? x.order : x.n)}</span>
            <span className="sc-name">{x.name}</span>
            <span className="sc-meta">{ar(x.ayahs)} آية</span>
          </button>
        ))}
      </div>
      <div className="row gap ayah-jump">
        <span>أو اذهب مباشرة إلى آية:</span>
        <select className="input" value={s} onChange={(e) => { setS(Number(e.target.value)); setA(1); }}>
          {surahs.map((x) => <option key={x.n} value={x.n}>{ar(x.n)}. {x.name}</option>)}
        </select>
        <input className="input num" type="number" min={1} max={surahs[s - 1].ayahs} value={a} onChange={(e) => setA(Math.max(1, Math.min(surahs[s - 1].ayahs, Number(e.target.value) || 1)))} />
        <button className="btn" onClick={() => onPick(s, a)}>اذهب</button>
      </div>
    </>
  );
}

function HadithStep({ onBack, onSearch, onKitab }: { onBack: () => void; onSearch: (q: string) => void; onKitab: (b: string, k: number) => void }) {
  const books = useAsync(loadBooks, []);
  const [q, setQ] = useState("");
  return (
    <>
      <button className="step-back" onClick={onBack}>→ رجوع</button>
      <h2>ابحث عن حديث</h2>
      <form className="row gap" onSubmit={(e) => { e.preventDefault(); if (q.trim().length >= 2) onSearch(q.trim()); }}>
        <input className="input grow" value={q} onChange={(e) => setQ(e.target.value)} placeholder="كلمة من متن الحديث أو اسم راوٍ، مثل: إنما الأعمال بالنيات" autoFocus />
        <button className="btn" type="submit">ابحث</button>
      </form>
      <p className="muted">أو تصفّح كتب الصحيحين:</p>
      {books.data?.map((b) => (
        <div key={b.id} className="kutub-block">
          <h4>{b.title} <small>({ar(b.count)} حديثًا)</small></h4>
          <div className="kutub-list">
            {b.kutub.map((k) => (
              <button key={k.k} onClick={() => onKitab(b.id, k.k)}>{k.title} <small>{ar(k.count)}</small></button>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}

function FiqhStep({ onBack, onPick }: { onBack: () => void; onPick: (id: string) => void }) {
  const hub = useAsync(loadHub, []);
  return (
    <>
      <button className="step-back" onClick={onBack}>→ رجوع</button>
      <h2>اختر بابًا فقهيًا</h2>
      <p className="muted">ستتحول طبقة الفقه على الحبل لتُبرز السور التي تقتبسها أحاديث هذا الباب.</p>
      <div className="topic-grid">
        {hub.data?.topics.filter((t) => t.layer === "fiqh").map((t) => (
          <button key={t.id} onClick={() => onPick(t.id)}>{t.title}</button>
        ))}
      </div>
    </>
  );
}

function NarratorStep({ onBack, onSearch }: { onBack: () => void; onSearch: (q: string) => void }) {
  const [q, setQ] = useState("");
  return (
    <>
      <button className="step-back" onClick={onBack}>→ رجوع</button>
      <h2>ابحث عن راوٍ</h2>
      <form className="row gap" onSubmit={(e) => { e.preventDefault(); if (q.trim().length >= 2) onSearch(q.trim()); }}>
        <input className="input grow" value={q} onChange={(e) => setQ(e.target.value)} placeholder="اسم الراوي كما يرد في السند، مثل: الزهري" autoFocus />
        <button className="btn" type="submit">ابحث</button>
      </form>
      <p className="muted">أو اضغط على أي اسم داخل سند حديث لترى أحاديثه وترجمته المحتملة.</p>
    </>
  );
}
