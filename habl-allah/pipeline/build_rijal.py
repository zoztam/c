"""Taqrib al-Tahdhib (Ibn Hajar) from OpenITI: one record per numbered biography.

The entry text is kept as written. Only OpenITI markup is removed:
line-continuation marks (~~), milestone tags (ms123), hemistich bars (|)
and page tags (PageV01P077). OpenITI places a page tag at the END of each
printed page, so an entry's page is the number of the first page tag at or
after the place where the entry starts.
"""
from __future__ import annotations

import re

from lib import CACHE, Audit, norm, write_json

FILE = ("openiti-taqrib/data/0852IbnHajarCasqalani/0852IbnHajarCasqalani.TaqribTahdhib/"
        "0852IbnHajarCasqalani.TaqribTahdhib.JK000121-ara1.completed")

# Ibn Hajar's own key, given in his introduction (shown verbatim in the app)
CODES = {"خ", "خت", "بخ", "عخ", "ر", "ي", "م", "د", "مد", "صد", "خد", "قد", "ف", "ل", "كد",
         "ت", "تم", "س", "عس", "كن", "ق", "فق", "ع", "4", "٤", "تمييز"}

PAGE = re.compile(r"PageV(\d+)P(\d+)")
MARKUP = re.compile(r"PageV\d+P\d+|ms\d+|~~|\|")


GRADE_WORDS = {norm(w) for w in (
    "ثقة", "صدوق", "مقبول", "ضعيف", "متروك", "مجهول", "لين", "كذاب", "صحابي", "متهم", "مستور", "مختلف",
    "متفق", "ثبت", "حافظ", "إمام", "فقيه", "عابد", "زاهد", "ثقتان", "له", "يقال", "قيل", "أحد",
)}


def name_zone(text: str, cap: int = 30) -> str:
    words = norm(text).split()
    out = []
    for i, w in enumerate(words[:cap]):
        if i >= 2 and (w in GRADE_WORDS or (w == "من" and i + 1 < len(words) and words[i + 1].startswith("ال"))):
            break
        out.append(w)
    return " ".join(out)


def clean(s: str) -> str:
    s = MARKUP.sub(" ", s)
    return re.sub(r"\s+", " ", s).strip()


def build(audit: Audit) -> dict:
    print("Rijal")
    raw = (CACHE / FILE).read_text(encoding="utf-8")
    body = raw[raw.index("#META#Header#End#"):]
    # page tag positions
    pages = [(m.start(), int(m.group(1)), int(m.group(2))) for m in PAGE.finditer(body)]

    def page_at(pos: int):
        for p, v, n in pages:
            if p >= pos:
                return n
        return None

    # the author's key to the book codes, from the introduction
    intro_start = body.index("# وقد اكتفيت بالرقم")
    intro_end = body.index("### |", intro_start)
    key_text = clean(re.sub(r"(^|\n)#+ ", " ", body[intro_start:intro_end]))

    entries = []
    pattern = re.compile(r"^### \$ (\d+) (.*?)(?=^### |\Z)", re.S | re.M)
    for m in pattern.finditer(body):
        n = int(m.group(1))
        text = clean(m.group(2))
        toks = text.split(" ")
        codes = []
        while toks and toks[-1] in CODES:
            codes.insert(0, toks.pop())
        entries.append({"n": n, "t": text, "p": page_at(m.start()), "c": codes})

    nums = [e["n"] for e in entries]
    gaps = [i for i in range(1, max(nums) + 1) if i not in set(nums)]
    dups = sorted({x for x in nums if nums.count(x) > 1}) if len(nums) != len(set(nums)) else []
    write_json("rijal/taqrib.json", {
        "source": "openiti-taqrib",
        "edition": "تحقيق محمد عوامة، دار الرشيد، سوريا، 1406هـ/1986م (نسخة OpenITI JK000121)",
        "key": key_text,
        "entries": entries,
    })
    # compact search keys: the name zone of each entry, i.e. the words before Ibn Hajar's grading
    # (ثقة، صدوق، مقبول …) or his tabaqa (من الثالثة …), capped at 30 words
    write_json("rijal/taqrib-search.json", [name_zone(e["t"]) for e in entries])
    audit.add("rijal.taqrib", "pass" if not dups else "warn", "تقريب التهذيب",
              f"{len(entries)} ترجمة مرقمة (من 1 إلى {max(nums)})؛ أرقام غير موجودة في النص الرقمي: {len(gaps)}؛ أرقام مكررة: {len(dups)}. "
              "النص كما في OpenITI بعد حذف علامات الترميز فقط، ومع كل ترجمة رقم صفحتها في الطبعة.",
              numbers={"entries": len(entries), "missing_numbers": len(gaps), "duplicate_numbers": len(dups)})
    audit.add("rijal.identification", "info", "ربط اسم الراوي في السند بترجمته",
              "لا تربط الأداة اسمًا في سند بترجمة في التقريب آليًا؛ تعرض الترجمات المحتملة فقط، والربط يثبت بتأكيد المستخدم ويُحفظ في ملف المراجعة.")
    return {"count": len(entries)}
