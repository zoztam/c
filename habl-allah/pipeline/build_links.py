"""Links between ayahs and hadiths. Every link has a type and its evidence.

Types
  ayah -> ayah
    "c"  explicit citation written in a tafsir, e.g. [الطلاق: 2], whose quoted
         words were found in the cited ayah          (verified = 1)
    "c0" explicit citation written in a tafsir with no quote next to it, or a
         quote that could not be matched            (verified = 0)
  ayah <-> hadith
    "q"  words between {…} in the hadith text that occur in exactly one place
         in the Quran
    "w"  a whole ayah (5 words or more, unique in the Quran) written inside the matn
  hadith <-> hadith
    "s"  matn texts that share at least half of their 4-word sequences
         (textual similarity only; not a judgement that they are one hadith)

Nothing is inferred from meaning. A link exists only where text matches text.
"""
from __future__ import annotations

import re
from collections import defaultdict

from lib import CACHE, Audit, norm, read_json, to_int, write_json

CITE = re.compile(r"[\[\(]\s*(?:سورة\s+)?([\u0621-\u064A\u064B-\u0652\u0670\s]{2,30}?)\s*[:：]\s*"
                  r"([\d\u0660-\u0669]+)(?:\s*[-–]\s*([\d\u0660-\u0669]+))?\s*[\]\)]")
QUOTE_BEFORE = re.compile(r"﴿([^﴾]{2,600})﴾\s*$")
CUT = re.compile(r"\.\.\.|…|إلى\s+قوله|الآي[ةه]")


class QuranIndex:
    def __init__(self, kf: dict):
        self.words: list[str] = []
        self.pos: list[tuple[int, int]] = []
        self.ayah_words: dict[tuple[int, int], list[str]] = {}
        for s in range(1, 115):
            for r in kf[s]:
                w = norm(r["aya_text_emlaey"]).split()
                self.ayah_words[(s, r["aya_no"])] = w
                for x in w:
                    self.words.append(x)
                    self.pos.append((s, r["aya_no"]))
        self.tri = defaultdict(list)
        for i in range(len(self.words) - 2):
            self.tri[(self.words[i], self.words[i + 1], self.words[i + 2])].append(i)
        self.big = defaultdict(list)
        for i in range(len(self.words) - 1):
            self.big[(self.words[i], self.words[i + 1])].append(i)
        whole = defaultdict(list)
        for k, w in self.ayah_words.items():
            if len(w) >= 5:
                whole[tuple(w)].append(k)
        self.unique_whole = {t: v[0] for t, v in whole.items() if len(v) == 1}
        self.whole_first3 = defaultdict(list)
        for t in self.unique_whole:
            self.whole_first3[t[:3]].append(t)

    def find(self, q: list[str]) -> list[int]:
        """Start positions where q occurs contiguously in the Quran word stream."""
        if len(q) >= 3:
            starts = self.tri.get((q[0], q[1], q[2]), [])
        elif len(q) == 2:
            starts = self.big.get((q[0], q[1]), [])
        else:
            return []
        n = len(q)
        return [i for i in starts if self.words[i:i + n] == q]

    def span(self, start: int, n: int):
        a, b = self.pos[start], self.pos[start + n - 1]
        return a, b


def resolve_names(surahs, qc_names) -> dict[str, int]:
    names = {}
    for s in surahs:
        names[norm(s["name"])] = s["n"]
    for n, nm in qc_names.items():
        names.setdefault(norm(nm), n)
    aliases = CACHE.parent.parent / "curation" / "surah-aliases.json"
    if aliases.exists():
        for row in read_json(aliases).get("aliases", []):
            if row.get("status") == "verified":
                names[norm(row["name"])] = int(row["surah"])
    return names


def quote_matches(q: str, rng_words: list[str]) -> bool:
    pieces = [p.split() for p in CUT.split(norm(q))]
    pieces = [p for p in pieces if len(p) >= 2]
    if not pieces:
        return False
    text = " " + " ".join(rng_words) + " "
    return all((" " + " ".join(p) + " ") in text for p in pieces)


def tafsir_citations(audit: Audit, quran: dict, tafsir: dict, qc_names: dict):
    print("Links: tafsir citations")
    counts = {s["n"]: s["ayahs"] for s in quran["surahs"]}
    names = resolve_names(quran["surahs"], qc_names)
    qi = QuranIndex(quran["kf"])
    out = defaultdict(lambda: defaultdict(list))   # (s) -> a -> [s2, a2, a2end, ed, verified]
    inn = defaultdict(lambda: defaultdict(list))
    unresolved = defaultdict(int)
    stats = defaultdict(lambda: {"verified": 0, "unverified": 0, "bad_number": 0, "self": 0})
    for ed, per_surah in tafsir["texts"].items():
        for s, groups in per_surah.items():
            for g in groups:
                seen = set()
                for m in CITE.finditer(g["t"]):
                    key = norm(m.group(1))
                    key = re.sub(r"^سوره ", "", key)
                    s2 = names.get(key)
                    if not s2:
                        if not re.fullmatch(r"[\d\s]*", key):
                            unresolved[key] += 1
                        continue
                    a2, a3 = to_int(m.group(2)), to_int(m.group(3)) if m.group(3) else None
                    a3 = a3 or a2
                    if not a2 or a2 > counts[s2] or a3 > counts[s2] or a3 < a2:
                        stats[ed]["bad_number"] += 1
                        continue
                    if s2 == s and g["from"] <= a2 <= g["to"]:
                        stats[ed]["self"] += 1
                        continue
                    qm = QUOTE_BEFORE.search(g["t"][: m.start()])
                    rng = []
                    for a in range(a2, a3 + 1):
                        rng += qi.ayah_words[(s2, a)]
                    ok = 1 if qm and quote_matches(qm.group(1), rng) else 0
                    stats[ed]["verified" if ok else "unverified"] += 1
                    k = (s2, a2, a3, ok)
                    if k in seen:
                        continue
                    seen.add(k)
                    out[s][g["from"]].append([s2, a2, a3, ed, ok, g["to"]])
                    inn[s2][a2].append([s, g["from"], g["to"], ed, ok])
    for s in range(1, 115):
        write_json(f"links/ayah/{s}.json", {"out": out.get(s, {}), "in": inn.get(s, {})})
    unresolved_rows = sorted(({"name": k, "count": v} for k, v in unresolved.items()), key=lambda x: -x["count"])
    write_json("audit/citations-unresolved-names.json", unresolved_rows, pretty=True)
    write_json("audit/citations-stats.json", stats, pretty=True)
    tv = sum(v["verified"] for v in stats.values())
    tu = sum(v["unverified"] for v in stats.values())
    tb = sum(v["bad_number"] for v in stats.values())
    audit.add("links.tafsir-citations", "pass", "روابط الآيات من إحالات كتب التفسير",
              f"وُجدت في نصوص التفاسير إحالات صريحة مثل [الطلاق: 2]. {tv} إحالة تحقق نصها: الكلمات المقتبسة قبلها موجودة في الآية المحال إليها. "
              f"{tu} إحالة صريحة بلا اقتباس مطابق تُعرض بعلامة «غير متحقق». {tb} إحالة رقمها خارج عدد آيات السورة أُهملت.",
              details="audit/citations-stats.json", numbers={"verified": tv, "unverified": tu, "bad_number": tb})
    audit.add("links.tafsir-citations-names", "warn" if unresolved_rows else "pass", "أسماء سور لم تُعرف في الإحالات",
              f"{len(unresolved_rows)} صيغة لاسم سورة لم تطابق أسماء السور في المصادر، فلم تُربط إحالاتها ({sum(unresolved.values())} إحالة). "
              "يمكن إضافة اسم بديل موثَّق في curation/surah-aliases.json.",
              details="audit/citations-unresolved-names.json", numbers={"names": len(unresolved_rows), "citations": sum(unresolved.values())})
    return qi


def hadith_quotes(audit: Audit, qi: QuranIndex, hadith: dict):
    print("Links: Quran quotes inside hadith")
    by_ayah = defaultdict(lambda: defaultdict(list))
    n_q, n_w, ambiguous, short = 0, 0, 0, 0
    for hid, it in hadith["items"].items():
        found = []
        for qm in re.finditer(r"\{([^}]{2,800})\}", it["matn"]):
            q = norm(qm.group(1)).split()
            if len(q) < 2:
                short += 1
                continue
            hits = qi.find(q)
            places = {qi.span(i, len(q)) for i in hits}
            if len(places) == 1:
                (a, b) = places.pop()
                link = [a[0], a[1], b[1] if b[0] == a[0] else a[1], "q"]
                if link not in found:
                    found.append(link)
                    n_q += 1
            elif len(places) > 1:
                ambiguous += 1
        w = norm(it["matn"]).split()
        for i in range(len(w) - 4):
            for t in qi.whole_first3.get((w[i], w[i + 1], w[i + 2]), ()):
                if tuple(w[i:i + len(t)]) == t:
                    s, a = qi.unique_whole[t]
                    if not any(f[0] == s and f[1] <= a <= f[2] for f in found):
                        found.append([s, a, a, "w"])
                        n_w += 1
        if found:
            it["qa"] = found
            for s, a, b, typ in found:
                by_ayah[s][a].append([hid, typ, b])
    for s in range(1, 115):
        write_json(f"links/hadith/{s}.json", by_ayah.get(s, {}))
    # compact list of every (hadith, ayah) link: drives the Sunnah layer and the fiqh highlight
    sparks = []
    for hid, it in hadith["items"].items():
        for s, a, b, typ in it.get("qa", []):
            sparks.append([hid, s, a, b, typ])
    write_json("links/sparks.json", sparks)
    linked = sum(1 for it in hadith["items"].values() if it.get("qa"))
    audit.add("links.hadith-quotes", "pass", "روابط الآيات بالأحاديث",
              f"{n_q} اقتباسًا بين قوسين {{ }} في متون الأحاديث وُجد في موضع واحد فقط من القرآن، و{n_w} آية كاملة (5 كلمات فأكثر، غير مكررة في القرآن) مكتوبة في المتن. "
              f"المجموع: {linked} حديثًا مرتبطًا بآيات. أُهمل {ambiguous} اقتباسًا يتكرر نصه في أكثر من موضع، و{short} اقتباسًا من كلمة واحدة.",
              numbers={"quote_links": n_q, "whole_ayah_links": n_w, "hadiths_linked": linked, "ambiguous_skipped": ambiguous})


def similar_matn(audit: Audit, hadith: dict, threshold: float = 0.5):
    print("Links: similar matn")
    shingles = {}
    for hid, it in hadith["items"].items():
        w = norm(it["matn"]).split()
        if len(w) >= 8:
            shingles[hid] = {" ".join(w[i:i + 4]) for i in range(len(w) - 3)}
    inv = defaultdict(list)
    for hid, sh in shingles.items():
        for x in sh:
            inv[x].append(hid)
    shared = defaultdict(int)
    for x, ids in inv.items():
        if len(ids) > 60:  # formulaic phrases shared by too many texts carry no signal
            continue
        for i in range(len(ids)):
            for j in range(i + 1, len(ids)):
                shared[(ids[i], ids[j])] += 1
    sims = defaultdict(list)
    pairs = cross = 0
    for (a, b), c in shared.items():
        jac = c / (len(shingles[a]) + len(shingles[b]) - c)
        if jac >= threshold:
            sims[a].append([b, round(jac, 2)])
            sims[b].append([a, round(jac, 2)])
            pairs += 1
            if a[0] != b[0]:
                cross += 1
    for hid, lst in sims.items():
        lst.sort(key=lambda x: -x[1])
        hadith["items"][hid]["sim"] = lst[:12]
    audit.add("links.similar-matn", "info", "المتون المتشابهة نصيًا",
              f"{pairs} زوجًا من الأحاديث تشترك متونها في نصف تتابعات الكلمات الرباعية فأكثر، منها {cross} زوجًا بين البخاري ومسلم. "
              "هذا تشابه في اللفظ يُعين على المقارنة، وليس حكمًا بأنهما حديث واحد أو تخريجًا.",
              numbers={"pairs": pairs, "bukhari_muslim_pairs": cross})
