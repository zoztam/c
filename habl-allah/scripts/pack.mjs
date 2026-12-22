// Packs the whole tool into one file, release/Habl-Allah.html, that opens with a double click:
// no server, no installation, no internet. Every data file is a gzip block inside the page.
//
// The five large tafsirs are taken from pipeline/.cache (run `npm run data` first) and each passage
// must match the SHA-256 recorded in the audited index. At the end the written file is read back and
// every block is compared, byte for byte, with what was meant to go in. Any difference stops the build.
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { gunzipSync, gzip } from "node:zlib";
import { build } from "vite";

const gz = promisify(gzip);
const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const data = join(root, "public/data");
const out = join(root, "release/Habl-Allah.html");

// ------------------------------------------------------------------ data
const blocks = new Map(); // path -> Buffer
for (const e of await readdir(data, { recursive: true, withFileTypes: true })) {
  if (!e.isFile()) continue;
  const full = join(e.parentPath ?? e.path, e.name);
  blocks.set(full.slice(data.length + 1).replaceAll("\\", "/"), await readFile(full));
}
const audited = blocks.size;

const editions = JSON.parse(blocks.get("tafsir/editions.json"));
let passages = 0;
for (const ed of editions.filter((x) => x.hosting === "remote")) {
  for (let s = 1; s <= 114; s++) {
    const src = JSON.parse((await readFile(join(root, `pipeline/.cache/qul-tafsir/tafsir/${ed.qul}/${s}.json`), "utf8")).replace(/^\uFEFF/, ""));
    const byAyah = new Map(src.map((x) => [x.ayah, x.text]));
    const texts = {};
    for (const [from, , hash] of JSON.parse(blocks.get(`tafsir-index/${ed.id}/${s}.json`))) {
      const text = byAyah.get(from);
      const h = createHash("sha256").update(text ?? "").digest("hex").slice(0, 32);
      if (h !== hash) throw new Error(`${ed.id} ${s}:${from}: the text does not match its audited hash`);
      texts[from] = text;
      passages++;
    }
    blocks.set(`tafsir-full/${ed.id}/${s}.json`, Buffer.from(JSON.stringify(texts)));
  }
}

// ------------------------------------------------------------------ app
const tmp = await mkdtemp(join(tmpdir(), "habl-allah-"));
await build({
  root, mode: "single", logLevel: "warn",
  build: { outDir: tmp, emptyOutDir: true, assetsInlineLimit: () => true, cssCodeSplit: false },
});
const assets = await readdir(join(tmp, "assets"));
const js = await readFile(join(tmp, "assets", assets.find((f) => f.endsWith(".js"))), "utf8");
let css = await readFile(join(tmp, "assets", assets.find((f) => f.endsWith(".css"))), "utf8");
css = css.replace(/,\s*url\(data:font\/woff;[^)]*\)\s*format\(["']?woff["']?\)/g, ""); // woff2 is enough
let html = await readFile(join(tmp, "index.html"), "utf8");
await rm(tmp, { recursive: true });

const packed = await Promise.all([...blocks].map(async ([path, buf]) =>
  `<script type="application/gzip" id="d:${path}">${(await gz(buf, { level: 9 })).toString("base64")}</script>`));

const splash = `<div id="root"><div class="boot"><div class="boot-title">حبل الله</div><div class="loading" id="boot-note">جارٍ فتح الأداة…</div></div></div>
<script>if (!("DecompressionStream" in window)) document.getElementById("boot-note").textContent = "هذا المتصفح قديم. افتح الملف بنسخة حديثة من Chrome أو Edge أو Firefox أو Safari.";</script>`;

// function replacements: the code contains "$&"-like sequences that must stay as they are
html = html
  .replace(/\s*<script type="module"[^>]*><\/script>/, "")
  .replace(/<link rel="stylesheet"[^>]*>/, () => `<style>${css}</style>`)
  .replace(/<div id="root"><\/div>/, () => `${splash}\n${packed.join("\n")}\n<script type="module">${js.replaceAll("</script", "<\\/script")}</script>`);
if (/(src|href)="\.\/assets\//.test(html)) throw new Error("an asset was not inlined");

await mkdir(join(root, "release"), { recursive: true });
await writeFile(out, html);

// ------------------------------------------------------------------ read back and compare
const written = await readFile(out, "utf8");
let same = 0;
for (const m of written.matchAll(/<script type="application\/gzip" id="d:([^"]+)">([^<]*)<\/script>/g)) {
  const want = blocks.get(m[1]);
  if (!want || !gunzipSync(Buffer.from(m[2], "base64")).equals(want)) throw new Error(`${m[1]}: differs after packing`);
  same++;
}
if (same !== blocks.size) throw new Error(`${blocks.size - same} files are missing from the packed file`);
console.log(`${out}\n  ${(Buffer.byteLength(written) / 1e6).toFixed(1)} MB · ${audited} audited files + ${same - audited} tafsir files, all identical byte for byte · ${passages} tafsir passages match their SHA-256`);
