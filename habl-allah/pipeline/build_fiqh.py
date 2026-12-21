"""Bidayat al-Mujtahid (Ibn Rushd) split into its own kutub, and the knowledge hub.

The text is kept as written; only OpenITI markup is removed. For each
paragraph the app shows which of the four imams' names APPEAR in it
(a word match, not a classification of opinions).
"""
from __future__ import annotations

import re

from lib import CACHE, CURATION, Audit, read_json, write_json

FILE = ("openiti-bidaya/data/0595IbnRushdHafid/0595IbnRushdHafid.BidayatMujtahid/"
        "0595IbnRushdHafid.BidayatMujtahid.JK000222-ara1")
PAGE = re.compile(r"PageV(\d+)P(\d+)")
MARKUP = re.compile(r"PageV\d+P\d+|ms\d+|~~|\|")
IMAMS = {
    "hanafi": re.compile(r"(?<![\u0621-\u064A])(أبو|أبي|أبا)\s+حنيفة"),
    "maliki": re.compile(r"(?<!بن )(?<![\u0621-\u064A])مالك(?![\u0621-\u064A])"),
    "shafii": re.compile(r"(?<![\u0621-\u064A])الشافعي(?![\u0621-\u064A])"),
    "hanbali": re.compile(r"(?<!بن )(?<![\u0621-\u064A])أحمد(?![\u0621-\u064A])"),
}


def clean(s: str) -> str:
    return re.sub(r"\s+", " ", MARKUP.sub(" ", s)).strip()


def bidaya(audit: Audit) -> dict:
    print("Fiqh: Bidayat al-Mujtahid")
    raw = (CACHE / FILE).read_text(encoding="utf-8")
    body = raw[raw.index("#META#Header#End#") + len("#META#Header#End#"):]
    pages = [(m.start(), int(m.group(1)), int(m.group(2))) for m in PAGE.finditer(body)]

    def page_at(pos):
        for p, v, n in pages:
            if p >= pos:
                return [v, n]
        return None

    heads = [(m.start(), clean(m.group(1))) for m in re.finditer(r"^# \| (كتاب[^\n]*)$", body, re.M)]
    bounds = [(0, "مقدمة المؤلف")] + heads
    index = []
    for i, (start, title) in enumerate(bounds):
        end = bounds[i + 1][0] if i + 1 < len(bounds) else len(body)
        chunk = body[start:end]
        paras = []
        for pm in re.finditer(r"^#+ (.*?)(?=^#|\Z)", chunk, re.S | re.M):
            text = clean(pm.group(1))
            if not text or text == title or re.fullmatch(r"[\s\d]*", text):
                continue
            mentions = [k for k, rx in IMAMS.items() if rx.search(text)]
            paras.append([text, page_at(start + pm.start()), mentions])
        if not paras:
            continue
        index.append({"i": len(index), "title": title, "from": paras[0][1], "to": paras[-1][1], "paras": len(paras)})
        write_json(f"fiqh/bidaya/{len(index) - 1}.json", {"title": title, "paras": paras})
    write_json("fiqh/bidaya/index.json", {
        "source": "openiti-bidaya",
        "edition": "دار الفكر، بيروت (نسخة OpenITI JK000222)؛ ترقيم الصفحات: الجزء/الصفحة",
        "kutub": index,
    }, pretty=True)
    audit.add("fiqh.bidaya", "pass", "بداية المجتهد ونهاية المقتصد",
              f"قُسّم النص على كتبه كما عنونها المؤلف: {len(index)} قسمًا (منها المقدمة)، مع رقم الجزء والصفحة لكل فقرة. "
              "علامة ذِكر الأئمة الأربعة في كل فقرة مطابقة لفظية للأسماء، وليست تصنيفًا للأقوال.",
              numbers={"kutub": len(index)})
    audit.add("fiqh.positions", "warn", "جدول المذاهب الأربعة",
              "جدول أقوال المذاهب الأربعة لكل موضوع فارغ عمدًا: لا يُملأ إلا بنص منقول من كتاب معتمد مع الجزء والصفحة وتحقق إنسان "
              "(curation/fiqh-positions.json). إلى أن يُملأ تُعرض فيه الكتب المقترحة ونص بداية المجتهد.")
    return {"index": index}


def hub(audit: Audit, hadith: dict, fiqh: dict) -> None:
    print("Knowledge hub")
    doc = read_json(CURATION / "knowledge-hub.json")
    kutub = {}
    for b in hadith["books"]:
        for k in b["kutub"]:
            kutub[f"{b['id']}:{k['k']}"] = {"title": k["title"], "count": k["count"]}
    bidaya_titles = {k["title"]: k["i"] for k in fiqh["index"]}
    covered, bad_kutub, bad_bidaya = set(), [], []
    for t in doc["topics"]:
        for ref in t["kutub"]:
            if ref in kutub:
                covered.add(ref)
            else:
                bad_kutub.append(f"{t['id']}:{ref}")
        t["bidaya_ids"] = []
        for title in t["bidaya"]:
            if title in bidaya_titles:
                t["bidaya_ids"].append(bidaya_titles[title])
            else:
                bad_bidaya.append(f"{t['id']}:{title}")
    uncovered = [f"{k} {v['title']}" for k, v in kutub.items() if k not in covered]
    doc["kutub"] = kutub
    narr = read_json(CURATION / "narrator-links.json")
    pos = read_json(CURATION / "fiqh-positions.json")
    aliases = read_json(CURATION / "surah-aliases.json")
    write_json("hub/knowledge-hub.json", doc)
    write_json("hub/curation.json", {"narrator_links": narr, "fiqh_positions": pos, "surah_aliases": aliases})
    status_counts = {}
    for t in doc["topics"]:
        status_counts[t["status"]] = status_counts.get(t["status"], 0) + 1
    audit.add("hub.coverage", "pass" if not (uncovered or bad_kutub or bad_bidaya) else "fail", "تغطية مركز المعرفة",
              f"{len(doc['topics'])} موضوعًا تغطي {len(covered)} من {len(kutub)} كتابًا في الصحيحين. "
              + (f"كتب غير مغطاة: {uncovered}. " if uncovered else "كل كتب الصحيحين داخلة في موضوع واحد على الأقل. ")
              + (f"مراجع غير صحيحة: {bad_kutub + bad_bidaya}" if bad_kutub or bad_bidaya else ""),
              numbers={"topics": len(doc["topics"]), "covered": len(covered), "kutub": len(kutub)})
    audit.add("hub.status", "warn" if status_counts.get("suggested") else "pass", "حالة التحقق في مركز المعرفة",
              f"حالات الموضوعات: {status_counts}. الربط بين الموضوعات والكتب، وأسماء الكتب المقترحة، كلها من اقتراح الأداة وتحتاج تحققك.",
              numbers=status_counts)
