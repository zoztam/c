import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { ar } from "../lib/arabic";
import { loadAyahLinks, loadHadith, loadHadithLinks, loadHub, loadSparks, parseHadithId } from "../lib/data";
import { effectiveTopic } from "../lib/curation";
import { useStore } from "../lib/store";
import type { Spark, Surah } from "../lib/types";
import { RopeScene, type SceneLink } from "../scene/RopeScene";

export interface SceneHandle {
  overview: () => void;
  zoom: (f: number) => void;
}

interface Tip { x: number; y: number; k: "s" | "a" | "h"; html: React.ReactNode }

export const SceneView = forwardRef<SceneHandle, { surahs: Surah[]; hijra: number | null }>(function SceneView({ surahs, hijra }, ref) {
  const host = useRef<HTMLDivElement>(null);
  const scene = useRef<RopeScene | null>(null);
  const { view, go, layers, fiqhTopic, curation } = useStore();
  const [tip, setTip] = useState<Tip | null>(null);
  const [sparks, setSparks] = useState<Spark[]>([]);
  const [no3d, setNo3d] = useState(false);
  const goRef = useRef(go);
  goRef.current = go;

  useImperativeHandle(ref, () => ({
    overview: () => scene.current?.overview(),
    zoom: (f) => scene.current?.zoom(f),
  }));

  useEffect(() => {
    if (!host.current) return;
    const bySurah = new Map(surahs.map((s) => [s.n, s]));
    let sc: RopeScene;
    try {
      sc = new RopeScene(host.current, surahs, hijra, {
      hoverSurah: (s, x, y) => {
        if (s == null) return setTip((t) => (t?.k === "s" ? null : t));
        const su = bySurah.get(s)!;
        setTip({ x, y, html: (
          <>
            <b>سورة {su.name}</b>
            <span>ترتيبها في النزول: {ar(su.order)} · في المصحف: {ar(su.n)}</span>
            <span>{su.place === "makkah" ? "مكية" : "مدنية"} · {ar(su.ayahs)} آية</span>
          </>
        ), k: "s" });
      },
      hoverAyah: (s, a, x, y) => {
        if (a == null) return setTip((t) => (t?.k === "a" ? null : t));
        setTip({ x, y, html: <b>{bySurah.get(s)!.name} · الآية {ar(a)}</b>, k: "a" });
      },
      hoverSpark: (id, x, y) => {
        if (id == null) return setTip((t) => (t?.k === "h" ? null : t));
        const p = parseHadithId(id);
        setTip({ x, y, html: <b>حديث من {p.book === "bukhari" ? "صحيح البخاري" : "صحيح مسلم"} يقتبس هذه الآية</b>, k: "h" });
      },
      clickSurah: (s) => goRef.current({ kind: "surah", s }),
      clickAyah: (s, a) => goRef.current({ kind: "ayah", s, a }),
      clickSpark: (id) => goRef.current({ kind: "hadith", id }),
      });
    } catch {
      // no WebGL (old graphics driver, or hardware acceleration switched off): everything else still works
      setNo3d(true);
      return;
    }
    scene.current = sc;
    loadSparks().then((sp) => { setSparks(sp); sc.setSparks(sp); });
    return () => { sc.dispose(); scene.current = null; };
  }, [surahs, hijra]);

  useEffect(() => { scene.current?.setLayers({ sunnah: layers.sunnah, links: layers.links }); }, [layers]);

  // fiqh focus: surahs quoted by hadiths in the topic's kutub
  useEffect(() => {
    const sc = scene.current;
    if (!sc) return;
    if (!layers.fiqh || !fiqhTopic) { sc.setHighlight(null, null); return; }
    loadHub().then((hub) => {
      const t0 = hub.topics.find((x) => x.id === fiqhTopic);
      if (!t0) return;
      const refs = new Set(effectiveTopic(t0, curation).kutub);
      const ids = new Set<string>();
      const ss = new Set<number>();
      for (const [id, s] of sparks) {
        const p = parseHadithId(id);
        if (refs.has(`${p.book}:${p.k}`)) { ids.add(id); ss.add(s); }
      }
      sc.setHighlight(ss, ids);
    });
  }, [layers.fiqh, fiqhTopic, sparks, curation]);

  // selection, camera and links follow the current view
  useEffect(() => {
    const sc = scene.current;
    if (!sc) return;
    let live = true;
    const run = async () => {
      if (view.kind === "surah") {
        sc.setSelection(view.s, null);
        sc.flyTo(view.s, null);
        const l = await loadAyahLinks(view.s);
        if (!live) return;
        const count = new Map<number, number>();
        Object.values(l.out).flat().forEach(([s2, , , , ok]) => { if (ok && s2 !== view.s) count.set(s2, (count.get(s2) || 0) + 1); });
        // the same twelve surahs the panel lists, so the picture and the text agree
        const top = [...count.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12);
        sc.setLinks(top.map(([s2]) => ({ from: { s: view.s, a: 0 }, to: { s: s2, a: 0 }, kind: "verified" as const })));
      } else if (view.kind === "ayah") {
        sc.setSelection(view.s, view.a);
        sc.flyTo(view.s, view.a);
        const [l, hl] = await Promise.all([loadAyahLinks(view.s), loadHadithLinks(view.s)]);
        if (!live) return;
        const links: SceneLink[] = [];
        const seen = new Set<string>();
        for (const [from, arr] of Object.entries(l.out)) {
          for (const [s2, a2, , , ok, gto] of arr) {
            if (Number(from) <= view.a && view.a <= gto) {
              const k = `${s2}:${a2}`;
              if (seen.has(k)) continue;
              seen.add(k);
              links.push({ from: { s: view.s, a: view.a }, to: { s: s2, a: a2 }, kind: ok ? "verified" : "unverified" });
            }
          }
        }
        for (const [s, f] of (l.in[String(view.a)] || []).map(([s, f]) => [s, f] as const)) {
          const k = `${s}:${f}`;
          if (seen.has(k)) continue;
          seen.add(k);
          links.push({ from: { s: view.s, a: view.a }, to: { s, a: f }, kind: "verified" });
        }
        for (const [start, arr] of Object.entries(hl)) {
          for (const [hid, , end] of arr) {
            if (Number(start) <= view.a && view.a <= end) links.push({ from: { s: view.s, a: view.a }, to: { hadith: hid }, kind: "hadith" });
          }
        }
        sc.setLinks(links.slice(0, 80));
      } else if (view.kind === "hadith") {
        const { h } = await loadHadith(view.id);
        if (!live) return;
        if (h.qa?.length) {
          const [s, a] = h.qa[0];
          sc.setSelection(s, a);
          sc.flyTo(s, a, 7);
          sc.setLinks(h.qa.map(([s2, a2]) => ({ from: { s: s2, a: a2 }, to: { hadith: h.id }, kind: "hadith" as const })));
        } else {
          sc.setSelection(null, null);
          sc.setLinks([]);
        }
      } else {
        sc.setSelection(null, null);
        sc.setLinks([]);
        if (view.kind === "home" || (view.kind === "fiqh" && view.topic)) sc.overview();
      }
    };
    run();
    return () => { live = false; };
  }, [view]);

  return (
    <div className="scene-wrap">
      <div ref={host} className="scene-host" />
      {no3d && (
        <div className="no3d note note-info">
          <b>العرض ثلاثي الأبعاد غير متاح في هذا المتصفح.</b> فعّل «تسريع الأجهزة» (Hardware acceleration) في إعدادات المتصفح ثم أعد فتح الأداة.
          البحث والسور والتفسير والأحاديث والفقه تعمل كلها بدونه.
        </div>
      )}
      {tip && (
        <div className="scene-tip" style={{ left: tip.x, top: tip.y }}>{tip.html}</div>
      )}
    </div>
  );
});
