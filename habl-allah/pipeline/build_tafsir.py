"""Tafsir editions: local copies for the small ones, hash manifests for the large ones.

Large editions are not copied into this repository. The app downloads each
ayah's tafsir from the pinned upstream commit and shows it only if its SHA-256
equals the value recorded here at build time.
"""
from __future__ import annotations

import difflib

from lib import CACHE, Audit, norm, read_json, sha256_text, write_json

QUL_COMMIT = "b6d01854b1b2e019e66cdaef6132e25521ee86f2"
QUL = CACHE / "qul-tafsir/tafsir"

# Book titles and authors below are descriptive labels entered for this tool.
# They are listed in the knowledge hub with status "مقترح" for a person to verify.
EDITIONS = [
    {"id": "muyassar", "title": "التفسير الميسر", "author": "نخبة من العلماء – مجمع الملك فهد لطباعة المصحف الشريف",
     "source": "tanzil-muyassar", "hosting": "local", "brief": True,
     "crosscheck": "ar-tafsir-muyassar"},
    {"id": "saadi", "title": "تيسير الكريم الرحمن في تفسير كلام المنان (تفسير السعدي)", "author": "عبد الرحمن بن ناصر السعدي",
     "source": "qul-tafsir", "qul": "ar-tafseer-al-saddi", "hosting": "local", "brief": True,
     "crosscheck": "ar-tafsir-as-saadi"},
    {"id": "ibn-kathir", "title": "تفسير القرآن العظيم (تفسير ابن كثير)", "author": "إسماعيل بن عمر بن كثير",
     "source": "qul-tafsir", "qul": "ar-tafsir-ibn-kathir", "hosting": "remote"},
    {"id": "tabari", "title": "جامع البيان عن تأويل آي القرآن (تفسير الطبري)", "author": "محمد بن جرير الطبري",
     "source": "qul-tafsir", "qul": "ar-tafsir-al-tabari", "hosting": "remote"},
    {"id": "baghawi", "title": "معالم التنزيل (تفسير البغوي)", "author": "الحسين بن مسعود البغوي",
     "source": "qul-tafsir", "qul": "ar-tafsir-al-baghawi", "hosting": "remote"},
    {"id": "qurtubi", "title": "الجامع لأحكام القرآن (تفسير القرطبي)", "author": "محمد بن أحمد القرطبي",
     "source": "qul-tafsir", "qul": "ar-tafseer-al-qurtubi", "hosting": "remote", "fiqh": True},
    {"id": "adwa", "title": "أضواء البيان في إيضاح القرآن بالقرآن", "author": "محمد الأمين الشنقيطي",
     "source": "qul-tafsir", "qul": "adwa-al-bayan", "hosting": "remote"},
]


def qul_surah(slug: str, s: int) -> dict[int, str]:
    return {x["ayah"]: x["text"] for x in read_json(QUL / slug / f"{s}.json") if x["text"].strip()}


def groups(by_ayah: dict[int, str]) -> list[dict]:
    """Consecutive ayahs that carry the identical text form one group."""
    out: list[dict] = []
    for a in sorted(by_ayah):
        t = by_ayah[a]
        if out and out[-1]["to"] == a - 1 and out[-1]["t"] == t:
            out[-1]["to"] = a
        else:
            out.append({"from": a, "to": a, "t": t})
    return out


def build(audit: Audit, quran: dict) -> dict:
    print("Tafsir")
    counts = {s["n"]: s["ayahs"] for s in quran["surahs"]}
    muy = {}
    for v in read_json(CACHE / "tanzil-muyassar/editions/ara-kingfahadquranc.json")["quran"]:
        muy.setdefault(v["chapter"], {})[v["verse"]] = v["text"]

    texts: dict[str, dict[int, list[dict]]] = {}
    meta = []
    for ed in EDITIONS:
        per_surah = {}
        covered = 0
        for s in range(1, 115):
            by = muy[s] if ed["id"] == "muyassar" else qul_surah(ed["qul"], s)
            by = {a: t for a, t in by.items() if t.strip()}
            g = groups(by)
            per_surah[s] = g
            covered += len(by)
            if ed["hosting"] == "local":
                write_json(f"tafsir/{ed['id']}/{s}.json", [[x["from"], x["to"], x["t"]] for x in g])
            else:
                write_json(f"tafsir-index/{ed['id']}/{s}.json", [[x["from"], x["to"], sha256_text(x["t"])[:32]] for x in g])
        texts[ed["id"]] = per_surah
        m = {k: v for k, v in ed.items() if k not in ("crosscheck",)}
        m["ayahs_with_text"] = covered
        if ed["hosting"] == "remote":
            m["url"] = f"https://raw.githubusercontent.com/spa5k/tafsir_api/{QUL_COMMIT}/tafsir/{ed['qul']}/{{s}}/{{a}}.json"
        meta.append(m)
        audit.add(f"tafsir.{ed['id']}.coverage", "info" if covered == 6236 else "warn",
                  f"تغطية {ed['title']}",
                  f"{covered} آية من 6236 لها نص في هذه النسخة" + ("" if covered == 6236 else "؛ الآيات الأخرى تظهر بلا تفسير في هذه النسخة ولا يُكمَّل نقصها من غيرها"),
                  numbers={"ayahs_with_text": covered})

    # Muyassar: Tanzil (KFGQPC) vs QUL, ayah by ayah ---------------------------
    rows, same, close = [], 0, 0
    for s in range(1, 115):
        q = qul_surah("ar-tafsir-muyassar", s)
        for a in range(1, counts[s] + 1):
            x, y = norm(muy[s].get(a, "")), norm(q.get(a, ""))
            if x == y:
                same += 1
                continue
            r = difflib.SequenceMatcher(None, x, y, autojunk=False).ratio()
            if r >= 0.97:
                close += 1
            rows.append({"s": s, "a": a, "ratio": round(r, 3), "tanzil": muy[s].get(a, ""), "qul": q.get(a, "")})
    write_json("audit/muyassar-crosscheck.json", rows, pretty=True)
    audit.add("tafsir.muyassar.crosscheck", "pass" if not rows else "warn",
              "مقابلة التفسير الميسر بين نسختين",
              f"قوبل نص التفسير الميسر (نسخة تنزيل عن مجمع الملك فهد، وهي المعروضة) بنسخة QUL آيةً آية: {same} آية متطابقة، "
              f"و{close} آية فروقها يسيرة (تشابه 97٪ فأكثر)، و{len(rows) - close} آية تختلف أكثر من ذلك. كلها في التقرير.",
              details="audit/muyassar-crosscheck.json",
              numbers={"identical": same, "minor": close, "different": len(rows) - close})

    # Sa'di: two QUL digitizations, compared surah by surah -------------------
    srows = []
    for s in range(1, 115):
        a = norm(" ".join(x["t"] for x in texts["saadi"][s]))
        b = norm(" ".join(x["t"] for x in groups(qul_surah("ar-tafsir-as-saadi", s))))
        r = difflib.SequenceMatcher(None, a.split(), b.split(), autojunk=False).ratio()
        srows.append({"s": s, "word_similarity": round(r, 3)})
    write_json("audit/saadi-crosscheck.json", srows, pretty=True)
    low = [r["s"] for r in srows if r["word_similarity"] < 0.9]
    audit.add("tafsir.saadi.crosscheck", "pass" if not low else "warn",
              "مقابلة تفسير السعدي بين نسختين رقميتين",
              f"قوبلت كلمات كل سورة بين نسختي QUL لتفسير السعدي. السور التي يقل تشابهها عن 90٪: {low if low else 'لا يوجد'}. "
              "النسختان مقسمتان على الآيات بطريقتين مختلفتين، لذا كانت المقابلة على مستوى السورة.",
              details="audit/saadi-crosscheck.json", numbers={"surahs_below_90": len(low)})

    single = [e["title"] for e in EDITIONS if not e.get("crosscheck")]
    audit.add("tafsir.single-source", "warn", "تفاسير من مصدر رقمي واحد",
              "لم نجد بعدُ نسخة رقمية ثانية مستقلة للمقابلة لهذه التفاسير، فهي معروضة كما في مصدرها المثبت مع بصمة SHA-256 لكل مقطع: "
              + "، ".join(single))

    write_json("tafsir/editions.json", meta, pretty=True)
    return {"texts": texts, "editions": meta}
