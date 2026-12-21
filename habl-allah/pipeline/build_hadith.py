"""Sahih al-Bukhari and Sahih Muslim from the LK Hadith Corpus.

Isnad and matn are the corpus's own columns. Narrator spans inside the isnad
are found by a simple rule (split at transmission words such as حدثنا / عن);
the isnad text itself is never changed. The spans only make names clickable.
"""
from __future__ import annotations

import csv
import difflib
import re
from collections import defaultdict

from lib import CACHE, Audit, norm, write_json

csv.field_size_limit(10 ** 9)

BOOKS = [
    {"id": "bukhari", "dir": "Bukhari", "prefix": "b", "title": "صحيح البخاري", "range": (1, 97),
     "segmentation": "manual",
     "segmentation_ar": "فصل السند عن المتن في هذا الكتاب مراجَع يدويًا بحسب وصف المدونة (المعيار الذهبي فيها)."},
    {"id": "muslim", "dir": "Muslim", "prefix": "m", "title": "صحيح مسلم", "range": (0, 56),
     "segmentation": "automatic",
     "segmentation_ar": "فصل السند عن المتن في هذا الكتاب آلي بأداة دقتها 92٪ بحسب وصف المدونة، ولم يُراجع يدويًا؛ قد يقع الحد بين السند والمتن في غير موضعه."},
]

# words that carry the transmission, not a name (compared after norm(), with a leading و/ف removed)
FORMULAS = set(norm(w) for w in """
حدثنا حدثني حدثناه حدثنيه أخبرنا أخبرني أخبرناه أخبرنيه أنبأنا أنبأني ثنا نا أنا أنبا
عن سمعت سمع سمعنا سمعته سمعه قال قالت قالا قالوا يقول تقول يقولان يقولون
أن أنه أنها أنهما أنهم إن إنه حدثه حدثها حدثهم حدثهما أخبره أخبرها أخبرهم أخبرهما
ح يحدث تحدث يحدثه كلاهما كلهم جميعا واللفظ لفظ له لهما لفظه فيما قرأ قرأت قرئ قراءة عليه
يعني هو وهو يرفعه رفعه مرفوعا يبلغ به ذكر
""".split())
STOP_AFTER = set(norm(w) for w in "على في المنبر بمكة بالمدينة وكان كان".split())
HONORIFIC = re.compile(r"(رض[يى]\s+الله\s+(تعالى\s+)?عنه(ما|ا|م|ن)?|صلى\s+الله\s+عليه\s+وسلم|عليه\s+السلام|رحمه\s+الله)")
PROPHET = {norm(w) for w in ["النبي", "رسول", "الله"]}
# references to a relative or an unnamed person: not a name, so not clickable
RELATIVE = {norm(w) for w in """أبيه أبي أبيها أبيهما أبيهم جده جدي جدها أمه أمي أمها عمه عمي عمها خاله خالي
أخيه أخي أخته أختي رجل رجلا رجال امرأة بعض أصحابه أصحابنا شيخ ثقة غيره غيرهم""".split()}


def strip_wa(k: str) -> str:
    if len(k) > 2 and k[0] in "وف" and k[1:] in FORMULAS:
        return k[1:]
    return k


def narrator_spans(isnad: str) -> list[list[int]]:
    """[start, end) character offsets of probable narrator names in the isnad."""
    # mask honorifics so they never become part of a name
    masked = HONORIFIC.sub(lambda m: "§" * len(m.group(0)), isnad)
    spans: list[list[int]] = []
    cur: list[tuple[int, int, str]] = []

    def flush():
        nonlocal cur
        words = [w for w in cur]
        # trim trailing stop words
        while words and norm(words[-1][2]) in STOP_AFTER:
            words.pop()
        keys = [norm(w[2]) for w in words]
        if words and 1 <= len(words) <= 9 and not set(keys) <= PROPHET and " ".join(keys) not in RELATIVE:
            spans.append([words[0][0], words[-1][1]])
        cur = []

    for m in re.finditer(r"[^\s،,:.؛;\-ـ()\[\]{}«»\"'§‏]+|[،,:.؛;\-ـ()\[\]{}«»\"§]", masked):
        tok = m.group(0)
        if not re.search(r"[\u0621-\u064A]", tok):
            flush()
            continue
        k = strip_wa(norm(tok))
        if not k or k in FORMULAS:
            flush()
            continue
        cur.append((m.start(), m.end(), isnad[m.start():m.end()]))
    flush()
    return spans


def clean_num(s: str) -> str:
    s = s.strip()
    return s[:-2] if s.endswith(".0") else s


def load_lk(book):
    lo, hi = book["range"]
    for k in range(lo, hi + 1):
        with open(CACHE / f"lk-hadith/{book['dir']}/Chapter{k}.csv", encoding="utf-8") as fh:
            yield k, list(csv.DictReader(fh))


def build(audit: Audit) -> dict:
    print("Hadith")
    all_items = {}
    it_book = {}
    pending = []
    books_meta = []
    names = defaultdict(lambda: {"forms": defaultdict(int), "ids": []})
    for book in BOOKS:
        kutub = []
        dup = defaultdict(int)
        n_items = 0
        for k, rows in load_lk(book):
            items, full = [], {}
            for i, r in enumerate(rows, 1):
                hid = f"{book['prefix']}{k}.{i}"
                sec = r["Section_Arabic"].strip()
                isnad, matn = r["Arabic_Isnad"].strip(), r["Arabic_Matn"].strip()
                sp = narrator_spans(isnad)
                item = {
                    "id": hid,
                    "n": clean_num(r["Hadith_number"]),
                    "bab": None if sec in ("", "nan") else sec,
                    "isnad": isnad,
                    "matn": matn,
                    "grade": r["Arabic_Grade"].strip(),
                    "nr": sp,
                }
                items.append(item)
                full[hid] = r["Arabic_Hadith"]
                dup[item["n"]] += 1
                for s, e in sp:
                    key = norm(isnad[s:e])
                    names[key]["forms"][isnad[s:e]] += 1
                    names[key]["ids"].append(hid)
                all_items[hid] = item
            n_items += len(items)
            title = rows[0]["Chapter_Arabic"].strip()
            kutub.append({"k": k, "title": title, "count": len(items)})
            pending.append((f"hadith/{book['id']}/{k}.json", {"k": k, "title": title, "items": items}))
            write_json(f"hadith/{book['id']}/{k}.full.json", full)
            for it in items:
                it_book[it["id"]] = book["id"]
        dups = sorted(n for n, c in dup.items() if c > 1)
        books_meta.append({"id": book["id"], "title": book["title"], "source": "lk-hadith",
                           "segmentation": book["segmentation"], "segmentation_ar": book["segmentation_ar"],
                           "count": n_items, "kutub": kutub, "duplicate_numbers": dups})
        audit.add(f"hadith.{book['id']}.count", "info", f"{book['title']}: عدد الأحاديث في المدونة",
                  f"{n_items} حديثًا في {len(kutub)} كتابًا. الأرقام المعروضة هي أرقام المدونة كما هي"
                  + (f"؛ {len(dups)} رقمًا مكررًا في المصدر نفسه" if dups else ""),
                  numbers={"hadiths": n_items, "kutub": len(kutub), "duplicate_numbers": len(dups)})
        audit.add(f"hadith.{book['id']}.segmentation", "pass" if book["segmentation"] == "manual" else "warn",
                  f"{book['title']}: فصل السند عن المتن", book["segmentation_ar"])

    # search index (normalised matn and isnad, per book)
    for book in BOOKS:
        ids = [h for h in all_items if it_book[h] == book["id"]]
        write_json(f"hadith/search-{book['id']}.json", {
            "id": ids,
            "m": [norm(all_items[h]["matn"]) for h in ids],
            "i": [norm(all_items[h]["isnad"]) for h in ids],
        })

    # narrator name index (names exactly as written in the isnads)
    name_index = {}
    for key, v in names.items():
        if len(v["ids"]) < 1:
            continue
        form = max(v["forms"].items(), key=lambda x: x[1])[0]
        name_index[key] = [form, v["ids"]]
    write_json("rijal/names.json", name_index)
    audit.add("hadith.narrator-spans", "warn", "تمييز أسماء الرواة داخل السند",
              f"حُدِّدت أسماء الرواة داخل الأسانيد بقاعدة آلية (القطع عند صيغ الأداء مثل: حدثنا، أخبرنا، عن). "
              f"النتيجة {len(name_index)} صيغة اسم مختلفة. النص لا يتغير، والقاعدة قد تخطئ في حدود الاسم؛ "
              "ولا يُنسب أي اسم إلى ترجمة راوٍ إلا بتأكيد من المستخدم.",
              numbers={"distinct_name_forms": len(name_index)})

    write_json("hadith/books.json", books_meta, pretty=True)
    return {"items": all_items, "book_of": it_book, "books": books_meta, "pending": pending}


def write_kutub(h: dict) -> None:
    """Write the per-kitab files after the cross-check and link steps annotated the items."""
    for rel, obj in h["pending"]:
        write_json(rel, obj)


def crosscheck(audit: Audit, h: dict) -> None:
    """Compare each hadith with a second, independent digitization (fawazahmed0)."""
    import json
    print("Hadith cross-check")
    items, book_of = h["items"], h["book_of"]
    for book, fn in (("bukhari", "ara-bukhari.json"), ("muslim", "ara-muslim.json")):
        other = json.loads((CACHE / f"fawaz-hadith/editions/{fn}").read_text(encoding="utf-8"))["hadiths"]
        other = [(h["hadithnumber"], norm(h["text"]).split()) for h in other if h["text"].strip()]
        index = defaultdict(set)
        for j, (_, words) in enumerate(other):
            for t in range(0, max(1, len(words) - 2)):
                index[" ".join(words[t:t + 3])].add(j)
        buckets = {"same": 0, "minor": 0, "review": 0, "none": 0}
        rows = []
        for hid, it in items.items():
            if book_of[hid] != book:
                continue
            words = norm(it["isnad"] + " " + it["matn"]).split()
            votes = defaultdict(int)
            grams = [" ".join(words[t:t + 3]) for t in range(0, max(1, len(words) - 2))]
            for g in grams[:: max(1, len(grams) // 40)]:
                for j in index.get(g, ()):
                    votes[j] += 1
            best, best_r = None, 0.0
            for j, _ in sorted(votes.items(), key=lambda x: -x[1])[:3]:
                r = difflib.SequenceMatcher(None, words, other[j][1], autojunk=False).ratio()
                if r > best_r:
                    best, best_r = j, r
            if best is None:
                buckets["none"] += 1
                it["x"] = None
            else:
                it["x"] = [round(best_r, 2), other[best][0]]
                buckets["same" if best_r >= 0.95 else "minor" if best_r >= 0.8 else "review"] += 1
            if best is None or best_r < 0.8:
                rows.append({"id": hid, "n": it["n"], "similarity": round(best_r, 3), "other_number": other[best][0] if best is not None else None})
        write_json(f"audit/hadith-crosscheck-{book}.json", rows, pretty=True)
        total = sum(buckets.values())
        audit.add(f"hadith.{book}.crosscheck", "pass" if buckets["review"] + buckets["none"] == 0 else "warn",
                  f"مقابلة {'صحيح البخاري' if book == 'bukhari' else 'صحيح مسلم'} بنسخة رقمية ثانية",
                  f"قوبل كل حديث (سندًا ومتنًا، دون التشكيل) بأقرب نص له في نسخة fawazahmed0: "
                  f"{buckets['same']} متطابق تقريبًا (95٪ فأكثر)، {buckets['minor']} بفروق يسيرة (80–95٪)، "
                  f"{buckets['review']} يحتاج مراجعة (أقل من 80٪)، {buckets['none']} لم يوجد له مقابل. من {total}. "
                  "نسبة التطابق تظهر بجانب كل حديث.",
                  details=f"audit/hadith-crosscheck-{book}.json", numbers=buckets)
