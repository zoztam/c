import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Line2 } from "three/examples/jsm/lines/Line2.js";
import { LineGeometry } from "three/examples/jsm/lines/LineGeometry.js";
import { LineMaterial } from "three/examples/jsm/lines/LineMaterial.js";
import { CSS2DObject, CSS2DRenderer } from "three/examples/jsm/renderers/CSS2DRenderer.js";
import type { Spark, Surah } from "../lib/types";

export const COLORS = {
  makkah: new THREE.Color("#e3b766"),
  madinah: new THREE.Color("#4fc3b0"),
  rope: new THREE.Color("#a08c66"),
  spark: new THREE.Color("#a9cfff"),
  verified: new THREE.Color("#f3d58f"),
  unverified: new THREE.Color("#8f8a7a"),
  hadith: new THREE.Color("#a9cfff"),
  bg: new THREE.Color("#0a1420"),
};

export interface SceneLink {
  from: { s: number; a: number };
  to: { s: number; a: number } | { hadith: string };
  kind: "verified" | "unverified" | "hadith";
}

export interface SceneEvents {
  hoverSurah: (s: number | null, x: number, y: number) => void;
  hoverAyah: (s: number, a: number | null, x: number, y: number) => void;
  hoverSpark: (id: string | null, x: number, y: number) => void;
  clickSurah: (s: number) => void;
  clickAyah: (s: number, a: number) => void;
  clickSpark: (id: string, s: number, a: number) => void;
}

const H = 46;        // height of the coil
const R = 7.2;       // coil radius
const TURNS = 2.25;  // turns of the coil
const SAMPLES = 1400;

// The rope is a cord that the pearls are threaded on. Its radius (strand offset + strand) must stay well
// under the smallest pearl as drawn, or the pearls of the short surahs disappear inside it.
const STRAND_OFFSET = 0.066, STRAND = 0.044;
const PEARL_MIN = 0.17, PEARL_SPAN = 0.5; // radius = PEARL_MIN + PEARL_SPAN * sqrt(ayahs / 286)
const PEARL_BACK = 0.88;                  // pearls outside the open surah's web step back by dimming, hardly by size

function hashAngle(id: string): number {
  let h = 2166136261;
  for (let i = 0; i < id.length; i++) h = Math.imul(h ^ id.charCodeAt(i), 16777619);
  return ((h >>> 0) % 3600) / 3600 * Math.PI * 2;
}

export class RopeScene {
  private renderer: THREE.WebGLRenderer;
  private labels: CSS2DRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private path!: THREE.CatmullRomCurve3;
  private frames!: { tangents: THREE.Vector3[]; normals: THREE.Vector3[]; binormals: THREE.Vector3[] };
  private seg = new Map<number, { u0: number; u1: number; r: number }>();
  private surahs: Surah[];
  private byOrder: Surah[];
  private pearls!: THREE.InstancedMesh;
  private ropeMat!: THREE.MeshStandardMaterial;
  private beads: THREE.InstancedMesh | null = null;
  private beadSurah = 0;
  private sparksMesh: THREE.InstancedMesh | null = null;
  private sparkThreads: THREE.LineSegments | null = null;
  private sparks: Spark[] = [];
  private sparkPos: THREE.Vector3[] = [];
  private linkGroup = new THREE.Group();
  private surahLabels = new Map<number, CSS2DObject>();
  private raycaster = new THREE.Raycaster();
  private pointer = new THREE.Vector2(-10, -10);
  private pointerPx = { x: 0, y: 0 };
  private hovered: { kind: string; id: string | number } | null = null;
  private selected: { s: number | null; a: number | null } = { s: null, a: null };
  private highlight: Set<number> | null = null;
  private linkTargets = new Set<number>();
  private sparkScale = 1;
  private ayahPin: CSS2DObject | null = null;
  private sparkFilter: Set<string> | null = null;
  private layers = { sunnah: true, links: true };
  private anim: { from: THREE.Vector3; to: THREE.Vector3; tFrom: THREE.Vector3; tTo: THREE.Vector3; t0: number; dur: number } | null = null;
  private raf = 0;
  private lastInteraction = performance.now();
  private disposed = false;
  private timer = new THREE.Timer();
  private downAt = { x: 0, y: 0 };

  constructor(private host: HTMLElement, surahs: Surah[], hijraOrder: number | null, private ev: SceneEvents) {
    this.surahs = surahs;
    this.byOrder = [...surahs].sort((a, b) => a.order - b.order);
    const w = host.clientWidth, h = host.clientHeight;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(w, h);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    host.appendChild(this.renderer.domElement);

    this.labels = new CSS2DRenderer();
    this.labels.setSize(w, h);
    this.labels.domElement.className = "scene-labels";
    host.appendChild(this.labels.domElement);

    this.camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 400);
    this.camera.position.copy(this.overviewPos());
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 3;
    this.controls.maxDistance = 120;
    this.controls.autoRotate = true;
    this.controls.autoRotateSpeed = 0.35;
    this.controls.addEventListener("start", () => { this.lastInteraction = performance.now(); this.controls.autoRotate = false; this.anim = null; });

    this.scene.fog = new THREE.FogExp2(COLORS.bg.getHex(), 0.009);
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const key = new THREE.DirectionalLight(0xfff3dd, 1.6);
    key.position.set(20, 30, 25);
    this.scene.add(key);
    const rim = new THREE.DirectionalLight(0x6fa8ff, 0.7);
    rim.position.set(-25, -10, -20);
    this.scene.add(rim);

    this.buildPath();
    this.buildRope();
    this.buildPearls();
    this.buildMarkers(hijraOrder);
    this.buildDust();
    this.scene.add(this.linkGroup);

    const el = this.renderer.domElement;
    el.addEventListener("pointermove", this.onMove);
    el.addEventListener("pointerdown", this.onDown);
    el.addEventListener("pointerup", this.onUp);
    el.addEventListener("pointerleave", this.onLeave);
    this.resizer = new ResizeObserver(() => this.onResize());
    this.resizer.observe(host);
    this.loop();
  }

  // ------------------------------------------------------------ geometry

  private buildPath() {
    const pts: THREE.Vector3[] = [];
    for (let i = 0; i <= 240; i++) {
      const u = i / 240;
      const ang = u * TURNS * Math.PI * 2;
      // a gentle breathing of the radius keeps the coil from looking mechanical
      const r = R * (0.92 + 0.08 * Math.sin(u * Math.PI));
      pts.push(new THREE.Vector3(Math.cos(ang) * r, -H / 2 + u * H, Math.sin(ang) * r));
    }
    this.path = new THREE.CatmullRomCurve3(pts, false, "centripetal");
    this.frames = this.path.computeFrenetFrames(SAMPLES, false);

    // each surah gets a stretch of rope proportional to sqrt(ayah count), plus a fixed gap
    const gap = 2.2;
    const weights = this.byOrder.map((s) => Math.sqrt(s.ayahs) + gap);
    const total = weights.reduce((a, b) => a + b, 0);
    let acc = 0;
    this.byOrder.forEach((s, i) => {
      const u0 = (acc + gap / 2) / total;
      acc += weights[i];
      const u1 = (acc - gap / 2) / total;
      this.seg.set(s.n, { u0, u1, r: PEARL_MIN + PEARL_SPAN * Math.sqrt(s.ayahs / 286) });
    });
  }

  private frameAt(u: number) {
    const i = Math.min(SAMPLES, Math.max(0, Math.round(u * SAMPLES)));
    return { t: this.frames.tangents[i], n: this.frames.normals[i], b: this.frames.binormals[i] };
  }

  /** Position on the rope's centre line for an ayah (or the whole surah when a is null). */
  ayahPoint(s: number, a: number | null): THREE.Vector3 {
    const g = this.seg.get(s)!;
    const surah = this.surahs[s - 1];
    const u = a == null ? (g.u0 + g.u1) / 2 : g.u0 + ((a - 0.5) / surah.ayahs) * (g.u1 - g.u0);
    return this.path.getPointAt(u);
  }

  private beadPoint(s: number, a: number): THREE.Vector3 {
    const g = this.seg.get(s)!;
    const n = this.surahs[s - 1].ayahs;
    const u = g.u0 + ((a - 0.5) / n) * (g.u1 - g.u0);
    const p = this.path.getPointAt(u);
    const f = this.frameAt(u);
    const turns = Math.max(1, n / 14);
    const ang = ((a - 0.5) / n) * turns * Math.PI * 2;
    const rad = 0.42;
    return p.add(f.n.clone().multiplyScalar(Math.cos(ang) * rad)).add(f.b.clone().multiplyScalar(Math.sin(ang) * rad));
  }

  private buildRope() {
    const strandPts: THREE.Vector3[][] = [[], [], []];
    const N = 4200, twists = 290, rr = STRAND_OFFSET;
    for (let i = 0; i <= N; i++) {
      const u = i / N;
      const p = this.path.getPointAt(u);
      const f = this.frameAt(u);
      for (let k = 0; k < 3; k++) {
        const ang = u * twists * Math.PI * 2 + (k * Math.PI * 2) / 3;
        strandPts[k].push(p.clone().add(f.n.clone().multiplyScalar(Math.cos(ang) * rr)).add(f.b.clone().multiplyScalar(Math.sin(ang) * rr)));
      }
    }
    const mat = this.ropeMat = new THREE.MeshStandardMaterial({ color: COLORS.rope, roughness: 0.75, metalness: 0.05, emissive: new THREE.Color("#3a2f1c"), emissiveIntensity: 0.35 });
    for (const pts of strandPts) {
      const curve = new THREE.CatmullRomCurve3(pts);
      this.scene.add(new THREE.Mesh(new THREE.TubeGeometry(curve, N, STRAND, 6, false), mat));
    }
  }

  private buildPearls() {
    const geo = new THREE.SphereGeometry(1, 28, 20);
    const mat = new THREE.MeshStandardMaterial({ roughness: 0.25, metalness: 0.15, emissive: 0xffffff, emissiveIntensity: 0.0 });
    mat.onBeforeCompile = (shader) => {
      // a soft inner glow: emissive takes the instance colour
      shader.fragmentShader = shader.fragmentShader.replace(
        "vec3 totalEmissiveRadiance = emissive;",
        "vec3 totalEmissiveRadiance = vColor.rgb * 0.38;",
      );
    };
    this.pearls = new THREE.InstancedMesh(geo, mat, this.surahs.length);
    this.surahs.forEach((s, i) => {
      const g = this.seg.get(s.n)!;
      const m = new THREE.Matrix4().compose(this.ayahPoint(s.n, null), new THREE.Quaternion(), new THREE.Vector3(g.r, g.r, g.r));
      this.pearls.setMatrixAt(i, m);
      this.pearls.setColorAt(i, s.place === "makkah" ? COLORS.makkah : COLORS.madinah);
      // labels
      const div = document.createElement("div");
      div.className = `surah-label ${s.place}`;
      div.innerHTML = `<span class="sl-name">${s.name}</span><span class="sl-order">${s.order.toLocaleString("ar-EG")}</span>`;
      const lab = new CSS2DObject(div);
      lab.position.copy(this.ayahPoint(s.n, null)).add(new THREE.Vector3(0, g.r + 0.45, 0));
      lab.visible = false;
      this.surahLabels.set(s.n, lab);
      this.scene.add(lab);
    });
    this.pearls.instanceMatrix.needsUpdate = true;
    this.scene.add(this.pearls);
  }

  private buildMarkers(hijraOrder: number | null) {
    const mk = (u: number, text: string, cls: string) => {
      const div = document.createElement("div");
      div.className = `marker-label ${cls}`;
      div.textContent = text;
      const o = new CSS2DObject(div);
      o.position.copy(this.path.getPointAt(u)).add(new THREE.Vector3(0, -1.4, 0));
      this.scene.add(o);
    };
    const first = this.seg.get(this.byOrder[0].n)!;
    const last = this.seg.get(this.byOrder[this.byOrder.length - 1].n)!;
    mk(Math.max(0, first.u0 - 0.004), "بداية ترتيب النزول", "start");
    mk(Math.min(1, last.u1 + 0.004), "نهاية ترتيب النزول", "end");
    if (hijraOrder) {
      const before = this.seg.get(this.byOrder[hijraOrder - 2].n)!;
      const after = this.seg.get(this.byOrder[hijraOrder - 1].n)!;
      const u = (before.u1 + after.u0) / 2;
      const f = this.frameAt(u);
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(1.05, 0.025, 8, 64),
        new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0.55 }),
      );
      ring.position.copy(this.path.getPointAt(u));
      ring.lookAt(ring.position.clone().add(f.t));
      this.scene.add(ring);
      const div = document.createElement("div");
      div.className = "marker-label hijra";
      div.innerHTML = "الهجرة<small>المكي ⟵ ⟶ المدني</small>";
      const o = new CSS2DObject(div);
      o.position.copy(ring.position).add(new THREE.Vector3(0, -1.9, 0));
      this.scene.add(o);
    }
  }

  private buildDust() {
    const n = 900, pos = new Float32Array(n * 3);
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    for (let i = 0; i < n; i++) {
      const r = 18 + rnd() * 70, th = rnd() * Math.PI * 2, y = (rnd() - 0.5) * 110;
      pos.set([Math.cos(th) * r, y, Math.sin(th) * r], i * 3);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.scene.add(new THREE.Points(g, new THREE.PointsMaterial({ color: "#7f9cc0", size: 1.6, sizeAttenuation: false, transparent: true, opacity: 0.5 })));
  }

  // ------------------------------------------------------------ public API

  setSparks(sparks: Spark[]) {
    this.sparks = sparks;
    if (this.sparksMesh) { this.scene.remove(this.sparksMesh); this.sparksMesh.geometry.dispose(); }
    if (this.sparkThreads) { this.scene.remove(this.sparkThreads); this.sparkThreads.geometry.dispose(); }
    const geo = new THREE.SphereGeometry(0.075, 10, 8);
    const mat = new THREE.MeshBasicMaterial({ color: COLORS.spark, transparent: true, opacity: 0.95 });
    this.sparksMesh = new THREE.InstancedMesh(geo, mat, sparks.length);
    const thread = new Float32Array(sparks.length * 6);
    this.sparkPos = sparks.map(([id, s, a], i) => {
      const base = this.ayahPoint(s, a);
      const g = this.seg.get(s)!;
      const u = (g.u0 + g.u1) / 2;
      const f = this.frameAt(u);
      const ang = hashAngle(id + a);
      const rad = 1.3 + (hashAngle(id) / (Math.PI * 2)) * 1.1;
      const p = base.clone().add(f.n.clone().multiplyScalar(Math.cos(ang) * rad)).add(f.b.clone().multiplyScalar(Math.sin(ang) * rad));
      this.sparksMesh!.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z));
      thread.set([base.x, base.y, base.z, p.x, p.y, p.z], i * 6);
      return p;
    });
    const tg = new THREE.BufferGeometry();
    tg.setAttribute("position", new THREE.BufferAttribute(thread, 3));
    this.sparkThreads = new THREE.LineSegments(tg, new THREE.LineBasicMaterial({ color: COLORS.spark, transparent: true, opacity: 0.13 }));
    this.scene.add(this.sparkThreads, this.sparksMesh);
    this.applyVisibility();
  }

  setLayers(l: { sunnah: boolean; links: boolean }) {
    this.layers = l;
    this.applyVisibility();
  }

  /** Surahs to emphasise (fiqh focus); null shows everything normally. */
  setHighlight(surahs: Set<number> | null, sparkIds: Set<string> | null) {
    this.highlight = surahs;
    this.sparkFilter = sparkIds;
    this.recolorPearls();
    this.applyVisibility();
  }

  setSelection(s: number | null, a: number | null) {
    const changedSurah = s !== this.selected.s;
    this.selected = { s, a };
    if (changedSurah) this.buildBeads(s);
    this.updateBeadColors();
    this.recolorPearls();
    this.surahLabels.forEach((lab, n) => lab.element.classList.toggle("selected", n === s));
    if (this.ayahPin) { this.scene.remove(this.ayahPin); this.ayahPin.element.remove(); this.ayahPin = null; }
    if (s != null && a != null) {
      const div = document.createElement("div");
      div.className = "ayah-pin";
      div.textContent = `${this.surahs[s - 1].name} ${a.toLocaleString("ar-EG")}`;
      this.ayahPin = new CSS2DObject(div);
      this.ayahPin.position.copy(this.beadPoint(s, a)).add(new THREE.Vector3(0, 0.55, 0));
      this.scene.add(this.ayahPin);
    }
  }

  setLinks(links: SceneLink[]) {
    this.linkGroup.children.forEach((c) => {
      const m = c as THREE.Mesh;
      m.geometry?.dispose();
      (m.material as THREE.Material)?.dispose();
    });
    this.linkGroup.clear();
    this.linkTargets = new Set(links.flatMap((l) => ("hadith" in l.to || l.to.s === l.from.s ? [] : [l.to.s])));
    for (const l of links) {
      const a = l.from.a === 0 ? this.ayahPoint(l.from.s, null)
        : this.selected.s === l.from.s ? this.beadPoint(l.from.s, l.from.a) : this.ayahPoint(l.from.s, l.from.a);
      let b: THREE.Vector3;
      if ("hadith" in l.to) {
        const hid = l.to.hadith;
        const i = this.sparks.findIndex(([id, s, aa, bb]) => id === hid && s === l.from.s && aa <= l.from.a && l.from.a <= bb);
        if (i < 0) continue;
        b = this.sparkPos[i];
      } else {
        b = this.ayahPoint(l.to.s, l.to.a === 0 ? null : l.to.a);
      }
      const mid = a.clone().add(b).multiplyScalar(0.5);
      const out = new THREE.Vector3(mid.x, 0, mid.z).normalize().multiplyScalar(Math.min(14, 3 + a.distanceTo(b) * 0.45));
      const ctrl = mid.clone().add(out).add(new THREE.Vector3(0, 0.15 * a.distanceTo(b), 0));
      const curve = new THREE.QuadraticBezierCurve3(a, ctrl, b);
      const color = l.kind === "verified" ? COLORS.verified : l.kind === "hadith" ? COLORS.hadith : COLORS.unverified;
      // screen-space lines: the same calm thickness at every zoom level
      const geo = new LineGeometry();
      geo.setPositions(curve.getPoints(64).flatMap((v) => [v.x, v.y, v.z]));
      const mat = new LineMaterial({
        color, linewidth: l.kind === "unverified" ? 1 : 1.6, transparent: true,
        opacity: l.kind === "unverified" ? 0.4 : 0.85, worldUnits: false, depthWrite: false,
      });
      mat.resolution.set(this.host.clientWidth, this.host.clientHeight);
      const mesh = new Line2(geo, mat);
      mesh.userData.kind = l.kind;
      this.linkGroup.add(mesh);
      if (!("hadith" in l.to)) {
        const dot = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), new THREE.MeshBasicMaterial({ color }));
        dot.userData.kind = l.kind;
        dot.position.copy(b);
        this.linkGroup.add(dot);
      }
    }
    this.recolorPearls();
    this.applyVisibility();
  }

  flyTo(s: number, a: number | null, dist?: number) {
    const target = a == null ? this.ayahPoint(s, null) : this.beadPoint(s, a);
    const radial = new THREE.Vector3(target.x, 0, target.z).normalize();
    const d = dist ?? (a == null ? 22 : 12);
    const pos = target.clone().add(radial.multiplyScalar(d)).add(new THREE.Vector3(0, d * 0.22, 0));
    this.animate(pos, target, 1100);
  }

  /** A camera position that keeps the whole rope, with its end labels, in view at the current aspect ratio. */
  private overviewPos(): THREE.Vector3 {
    const half = THREE.MathUtils.degToRad(this.camera ? this.camera.fov / 2 : 21);
    const aspect = this.camera ? this.camera.aspect : 1.6;
    const byHeight = (H / 2 + 3.5) / Math.tan(half);
    const byWidth = (R + 3) / (Math.tan(half) * aspect);
    const d = Math.max(byHeight, byWidth) + R;
    return new THREE.Vector3(0, 3, d);
  }

  overview() {
    this.animate(this.overviewPos(), new THREE.Vector3(0, 0, 0), 1200);
    this.lastInteraction = performance.now() - 10000;
  }

  zoom(f: number) {
    const dir = this.camera.position.clone().sub(this.controls.target);
    this.animate(this.controls.target.clone().add(dir.multiplyScalar(f)), this.controls.target.clone(), 450);
  }

  dispose() {
    this.disposed = true;
    cancelAnimationFrame(this.raf);
    this.resizer.disconnect();
    this.controls.dispose();
    this.renderer.dispose();
    this.host.innerHTML = "";
  }

  // ------------------------------------------------------------ internals

  private animate(pos: THREE.Vector3, target: THREE.Vector3, dur: number) {
    this.controls.autoRotate = false;
    this.lastInteraction = performance.now();
    this.anim = { from: this.camera.position.clone(), to: pos, tFrom: this.controls.target.clone(), tTo: target, t0: performance.now(), dur };
  }

  private buildBeads(s: number | null) {
    if (this.beads) { this.scene.remove(this.beads); this.beads.geometry.dispose(); this.beads = null; }
    if (s == null) return;
    const n = this.surahs[s - 1].ayahs;
    const geo = new THREE.SphereGeometry(n > 150 ? 0.06 : n > 60 ? 0.075 : 0.1, 12, 10);
    this.beads = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ roughness: 0.3, emissive: 0x222222 }), n);
    for (let a = 1; a <= n; a++) {
      const p = this.beadPoint(s, a);
      this.beads.setMatrixAt(a - 1, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z));
    }
    this.beadSurah = s;
    this.scene.add(this.beads);
  }

  private updateBeadColors() {
    if (!this.beads) return;
    const base = this.surahs[this.beadSurah - 1].place === "makkah" ? COLORS.makkah : COLORS.madinah;
    const n = this.surahs[this.beadSurah - 1].ayahs;
    const m = new THREE.Matrix4();
    for (let a = 1; a <= n; a++) {
      const sel = a === this.selected.a;
      const hov = this.hovered?.kind === "ayah" && this.hovered.id === a;
      const rest = this.selected.a != null ? base.clone().lerp(new THREE.Color("#0d1626"), 0.45) : base;
      this.beads.setColorAt(a - 1, sel ? new THREE.Color("#ffffff") : hov ? base.clone().lerp(new THREE.Color("#ffffff"), 0.5) : rest);
      const p = this.beadPoint(this.beadSurah, a);
      const sc = sel ? 2.4 : hov ? 1.7 : 1;
      m.compose(p, new THREE.Quaternion(), new THREE.Vector3(sc, sc, sc));
      this.beads.setMatrixAt(a - 1, m);
    }
    this.beads.instanceColor!.needsUpdate = true;
    this.beads.instanceMatrix.needsUpdate = true;
  }

  private recolorPearls() {
    const dim = new THREE.Color("#33404d");
    const bg = new THREE.Color("#0d1626");
    const focus = this.selected.s != null;
    this.ropeMat.color.copy(COLORS.rope).lerp(bg, focus ? 0.22 : 0);
    this.ropeMat.emissiveIntensity = focus ? 0.25 : 0.35;
    this.surahs.forEach((s, i) => {
      let c = (s.place === "makkah" ? COLORS.makkah : COLORS.madinah).clone();
      if (this.highlight && !this.highlight.has(s.n)) c = dim.clone();
      const isSel = this.selected.s === s.n;
      const isTarget = this.linkTargets.has(s.n);
      // with a surah selected, everything that is not part of its web steps back
      if (focus && !isSel && !isTarget) c.lerp(bg, 0.42);
      const hov = this.hovered?.kind === "surah" && this.hovered.id === s.n;
      if (hov) c.lerp(new THREE.Color("#ffffff"), 0.45);
      this.pearls.setColorAt(i, c);
      const g = this.seg.get(s.n)!;
      // the ayah beads stand in for the pearl of the open surah
      const sc = isSel ? 0.0001 : hov ? g.r * 1.25 : focus && !isTarget ? g.r * PEARL_BACK : g.r;
      this.pearls.setMatrixAt(i, new THREE.Matrix4().compose(this.ayahPoint(s.n, null), new THREE.Quaternion(), new THREE.Vector3(sc, sc, sc)));
    });
    this.pearls.instanceColor!.needsUpdate = true;
    this.pearls.instanceMatrix.needsUpdate = true;
  }

  private applyVisibility() {
    const showSparks = this.layers.sunnah;
    if (this.sparksMesh && this.sparkThreads) {
      this.sparksMesh.visible = showSparks;
      this.sparkThreads.visible = showSparks;
      const m = new THREE.Matrix4();
      this.sparkPos.forEach((p, i) => {
        const on = !this.sparkFilter || this.sparkFilter.has(this.sparks[i][0]);
        const sc = on ? this.sparkScale : 0.0001;
        m.compose(p, new THREE.Quaternion(), new THREE.Vector3(sc, sc, sc));
        this.sparksMesh!.setMatrixAt(i, m);
      });
      this.sparksMesh.instanceMatrix.needsUpdate = true;
    }
    this.linkGroup.visible = this.layers.links || this.linkGroup.children.length > 0;
    this.linkGroup.children.forEach((c) => {
      c.visible = c.userData.kind === "hadith" ? this.layers.sunnah : this.layers.links;
    });
  }

  private resizer: ResizeObserver;

  private onResize = () => {
    const w = this.host.clientWidth, h = this.host.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.labels.setSize(w, h);
    this.linkGroup.children.forEach((c) => { if (c instanceof Line2) (c.material as LineMaterial).resolution.set(w, h); });
  };

  private onMove = (e: PointerEvent) => {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.pointerPx = { x: e.clientX, y: e.clientY };
    this.pick();
  };

  private onLeave = () => {
    this.pointer.set(-10, -10);
    this.setHovered(null);
  };

  private onDown = (e: PointerEvent) => { this.downAt = { x: e.clientX, y: e.clientY }; };

  private onUp = (e: PointerEvent) => {
    if (Math.hypot(e.clientX - this.downAt.x, e.clientY - this.downAt.y) > 6) return; // a drag, not a click
    const hit = this.pick();
    if (!hit) return;
    if (hit.kind === "surah") this.ev.clickSurah(hit.id as number);
    else if (hit.kind === "ayah") this.ev.clickAyah(this.beadSurah, hit.id as number);
    else if (hit.kind === "spark") {
      const sp = this.sparks[hit.id as number];
      this.ev.clickSpark(sp[0], sp[1], sp[2]);
    }
  };

  private pick(): { kind: string; id: string | number } | null {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const targets: THREE.Object3D[] = [this.pearls];
    if (this.beads) targets.push(this.beads);
    if (this.sparksMesh?.visible) targets.push(this.sparksMesh);
    const hits = this.raycaster.intersectObjects(targets, false);
    let found: { kind: string; id: string | number } | null = null;
    for (const h of hits) {
      if (h.instanceId == null) continue;
      if (h.object === this.beads) { found = { kind: "ayah", id: h.instanceId + 1 }; break; }
      if (h.object === this.sparksMesh) {
        if (this.sparkFilter && !this.sparkFilter.has(this.sparks[h.instanceId][0])) continue;
        found = { kind: "spark", id: h.instanceId };
        break;
      }
      if (h.object === this.pearls) {
        const s = this.surahs[h.instanceId].n;
        if (s === this.selected.s && this.beads) continue; // the beads take over inside the selected surah
        found = { kind: "surah", id: s };
        break;
      }
    }
    this.setHovered(found);
    return found;
  }

  private setHovered(h: { kind: string; id: string | number } | null) {
    const prev = this.hovered;
    if (prev?.kind === h?.kind && prev?.id === h?.id) return;
    this.hovered = h;
    this.renderer.domElement.style.cursor = h ? "pointer" : "grab";
    if (prev?.kind === "surah" || h?.kind === "surah") this.recolorPearls();
    if (prev?.kind === "ayah" || h?.kind === "ayah") this.updateBeadColors();
    const { x, y } = this.pointerPx;
    this.ev.hoverSurah(h?.kind === "surah" ? (h.id as number) : null, x, y);
    this.ev.hoverAyah(this.beadSurah, h?.kind === "ayah" ? (h.id as number) : null, x, y);
    this.ev.hoverSpark(h?.kind === "spark" ? this.sparks[h.id as number][0] : null, x, y);
  }

  private updateLabels() {
    const show = new Set<number>();
    if (this.selected.s == null && !this.highlight) {
      const cam = this.camera.position;
      const zoomed = cam.distanceTo(this.controls.target) < 30;
      if (zoomed) {
        const near: [number, number][] = [];
        this.surahLabels.forEach((lab, n) => near.push([n, lab.position.distanceTo(cam)]));
        near.sort((a, b) => a[1] - b[1]);
        near.slice(0, 10).filter(([, d]) => d < 26).forEach(([n]) => show.add(n));
      }
    } else if (this.selected.s != null) {
      if (this.selected.a == null) show.add(this.selected.s);
      // name the ends of the web, so the links read as "this surah → those surahs"
      if (this.linkTargets.size <= 16) this.linkTargets.forEach((n) => show.add(n));
    }
    if (this.hovered?.kind === "surah") show.add(this.hovered.id as number);
    if (this.highlight && this.highlight.size <= 24) this.highlight.forEach((n) => show.add(n));
    this.surahLabels.forEach((lab, n) => { lab.visible = show.has(n); });
  }

  private loop = () => {
    if (this.disposed) return;
    this.raf = requestAnimationFrame(this.loop);
    if (document.hidden) return;
    const now = performance.now();
    if (this.anim) {
      const k = Math.min(1, (now - this.anim.t0) / this.anim.dur);
      const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      this.camera.position.lerpVectors(this.anim.from, this.anim.to, e);
      this.controls.target.lerpVectors(this.anim.tFrom, this.anim.tTo, e);
      if (k >= 1) this.anim = null;
    }
    if (!this.controls.autoRotate && this.selected.s == null && now - this.lastInteraction > 25000) this.controls.autoRotate = true;
    this.timer.update();
    // sparks keep a calm on-screen size: smaller as the camera comes closer
    const f = THREE.MathUtils.clamp(this.camera.position.distanceTo(this.controls.target) / 48, 0.2, 1);
    if (Math.abs(f - this.sparkScale) > 0.04) { this.sparkScale = f; this.applyVisibility(); }
    const t = this.timer.getElapsed();
    if (this.sparksMesh) (this.sparksMesh.material as THREE.MeshBasicMaterial).opacity = 0.75 + 0.2 * Math.sin(t * 1.7);
    this.controls.update();
    this.updateLabels();
    this.renderer.render(this.scene, this.camera);
    this.labels.render(this.scene, this.camera);
  };
}
