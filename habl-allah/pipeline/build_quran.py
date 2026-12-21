"""Quran text and surah metadata, with cross-checks between independent sources."""
from __future__ import annotations

import difflib
import json
import re

from lib import CACHE, Audit, norm, rasm, read_json, read_tar_member, write_json


def load_kfgqpc():
    rows = read_json(CACHE / "kfgqpc-hafs/hafs/data/hafsData_v18.json")
    by = {}
    for r in rows:
        by.setdefault(r["sora"], []).append(r)
    for s in by:
        by[s].sort(key=lambda r: r["aya_no"])
    return by


def load_tanzil_meta():
    import tarfile

    with tarfile.open(CACHE / "quran-meta/quran-meta-7.1.0.tgz") as tf:
        name = next(m.name for m in tf.getmembers() if "/HafsLists-" in m.name and m.name.endswith(".js"))
        js = tf.extractfile(name).read().decode("utf-8")
    block = js[js.index("SurahList: [") + len("SurahList: "):]
    # the array ends at the first "]," that closes the outer list
    depth, end = 0, 0
    for i, ch in enumerate(block):
        if ch == "[":
            depth += 1
        elif ch == "]":
            depth -= 1
            if depth == 0:
                end = i + 1
                break
    arr = json.loads(block[:end])
    out = {}
    for n, row in enumerate(arr):
        if not 1 <= n <= 114:  # index 0 and the closing entry are sentinels
            continue
        first, count, order, rukus, name, meccan = row
        out[n] = {"ayahs": count, "order": order, "meccan": bool(meccan), "name": name}
    return out, name


def load_qurancom():
    data = json.loads(read_tar_member(CACHE / "qurancom-chapters/quran-qcf4-1.1.0.tgz", "package/index.json"))
    return {c["id"]: c for c in data["chapters"]}


def edition(path):
    out = {}
    for v in read_json(path)["quran"]:
        out[(v["chapter"], v["verse"])] = v["text"]
    return out


def diff_ops(a: str, b: str):
    sm = difflib.SequenceMatcher(None, a, b, autojunk=False)
    return [[t, a[i1:i2], b[j1:j2]] for t, i1, i2, j1, j2 in sm.get_opcodes() if t != "equal"]


def build(audit: Audit) -> dict:
    print("Quran")
    kf = load_kfgqpc()
    tz, _ = load_tanzil_meta()
    qc = load_qurancom()

    # 1. ayah counts --------------------------------------------------------
    total = sum(len(v) for v in kf.values())
    count_diffs = [s for s in range(1, 115) if not (len(kf[s]) == tz[s]["ayahs"] == qc[s]["verses_count"])]
    audit.add("quran.ayah-counts", "pass" if total == 6236 and not count_diffs else "fail",
              "عدد الآيات في كل سورة",
              f"عدد الآيات {total}، ومتطابق في المصادر الثلاثة (مجمع الملك فهد، تنزيل، Quran.com) لكل السور الـ114" if not count_diffs
              else f"اختلاف في عدد الآيات في السور: {count_diffs}",
              numbers={"total": total, "surahs_with_differences": len(count_diffs)})

    # 2. revelation order & place ------------------------------------------
    order_rows, order_diffs, place_diffs = [], [], []
    for s in range(1, 115):
        a, b = tz[s]["order"], qc[s]["revelation_order"]
        pa = "makkah" if tz[s]["meccan"] else "madinah"
        pb = qc[s]["revelation_place"]
        order_rows.append({"surah": s, "tanzil": a, "qurancom": b, "place_tanzil": pa, "place_qurancom": pb})
        if a != b:
            order_diffs.append(s)
        if pa != pb:
            place_diffs.append(s)
    orders = sorted(tz[s]["order"] for s in tz)
    write_json("audit/revelation-order.json", {"rows": order_rows, "order_differences": order_diffs, "place_differences": place_diffs}, pretty=True)
    audit.add("quran.revelation-order", "pass" if not order_diffs and orders == list(range(1, 115)) else "warn",
              "ترتيب النزول",
              "ترتيب النزول متطابق بين بيانات تنزيل وبيانات Quran.com لكل السور الـ114، وهو تبديل كامل من 1 إلى 114" if not order_diffs
              else f"اختلاف في ترتيب النزول في {len(order_diffs)} سورة: {order_diffs}",
              details="audit/revelation-order.json", numbers={"differences": len(order_diffs)})
    audit.add("quran.revelation-place", "pass" if not place_diffs else "warn",
              "المكي والمدني",
              "التصنيف المكي/المدني متطابق بين المصدرين" if not place_diffs
              else f"اختلاف في تصنيف المكي/المدني في {len(place_diffs)} سورة: {place_diffs}",
              details="audit/revelation-order.json", numbers={"differences": len(place_diffs)})
    audit.add("quran.revelation-order-note", "info", "ملاحظة منهجية عن ترتيب النزول",
              "ترتيب النزول المعتمد هنا هو الترتيب الوارد في بيانات تنزيل وQuran.com. ترتيب النزول اجتهادي عند أهل العلم، وتوجد ترتيبات أخرى؛ لذلك يُعرض مصدره مع كل سورة.")

    # 3. Uthmani rasm: KFGQPC vs Quran Academy -----------------------------
    qa = edition(CACHE / "quranacademy-uthmani/editions/ara-quranacademy.json")
    u_diffs = []
    for s in range(1, 115):
        for r in kf[s]:
            a = rasm(re.sub(r"[\u0660-\u0669\u00A0]+$", "", r["aya_text"]).strip())
            a = re.sub(r"[\u0660-\u0669]", "", a).strip()
            b = rasm(qa[(s, r["aya_no"])])
            if a != b:
                u_diffs.append({"s": s, "a": r["aya_no"], "kfgqpc": a, "other": b, "ops": diff_ops(a, b)})
    for d in u_diffs:
        d["kind"] = "spacing" if d["kfgqpc"].replace(" ", "") == d["other"].replace(" ", "") else "letters"
    spacing = sum(1 for d in u_diffs if d["kind"] == "spacing")
    letters = len(u_diffs) - spacing
    write_json("audit/quran-uthmani-crosscheck.json", u_diffs, pretty=True)
    audit.add("quran.uthmani-crosscheck", "pass" if not letters else "warn",
              "مقابلة الرسم العثماني حرفًا بحرف",
              f"قوبلت حروف كل آية ونقاطها (دون الحركات والعلامات وصور الهمزة) بين نسخة مجمع الملك فهد ونسخة Quran Academy: "
              f"{6236 - len(u_diffs)} آية متطابقة تمامًا، و{spacing} آية حروفها متطابقة والفرق في الفصل بين الكلمات فقط (مثل: أولا / أو لا)، "
              f"و{letters} آية فيها فرق في الحروف. كل الفروق مكتوبة في التقرير للمراجعة.",
              details="audit/quran-uthmani-crosscheck.json",
              numbers={"identical": 6236 - len(u_diffs), "spacing_only": spacing, "letter_differences": letters})

    # 4. Imla'i text: KFGQPC vs Tanzil simple ------------------------------
    ts = edition(CACHE / "tanzil-simple/editions/ara-quransimple.json")
    basmala = norm(ts[(1, 1)])
    i_diffs, stripped = [], 0
    for s in range(1, 115):
        for r in kf[s]:
            a = norm(r["aya_text_emlaey"])
            b = norm(ts[(s, r["aya_no"])])
            if r["aya_no"] == 1 and s not in (1, 9) and b.startswith(basmala + " ") and not a.startswith(basmala):
                b = b[len(basmala) + 1:]
                stripped += 1
            if a != b:
                i_diffs.append({"s": s, "a": r["aya_no"], "kfgqpc": a, "other": b, "ops": diff_ops(a, b)})
    write_json("audit/quran-imlaei-crosscheck.json", i_diffs, pretty=True)
    audit.add("quran.imlaei-crosscheck", "pass" if not i_diffs else "warn",
              "مقابلة النص الإملائي (المستخدم في البحث)",
              f"قوبل النص الإملائي لمجمع الملك فهد بنص تنزيل المبسط: {6236 - len(i_diffs)} آية متطابقة، و{len(i_diffs)} آية فيها فرق إملائي مكتوب في التقرير. "
              f"(نسخة تنزيل المنقولة تضع البسملة في أول الآية الأولى من {stripped} سورة؛ أُزيلت للمقابلة فقط)",
              details="audit/quran-imlaei-crosscheck.json", numbers={"identical": 6236 - len(i_diffs), "different": len(i_diffs)})

    # 5. outputs -------------------------------------------------------------
    surahs = []
    search_s, search_a, search_t = [], [], []
    for s in range(1, 115):
        rows = kf[s]
        surahs.append({
            "n": s,
            "name": rows[0]["sora_name_ar"],
            "name_en": rows[0]["sora_name_en"],
            "ayahs": len(rows),
            "order": tz[s]["order"],
            "place": "makkah" if tz[s]["meccan"] else "madinah",
            "page": rows[0]["page"],
            "juz": rows[0]["jozz"],
        })
        write_json(f"quran/s/{s}.json", {
            "n": s,
            "ayahs": [{"a": r["aya_no"], "u": r["aya_text"], "i": r["aya_text_emlaey"], "p": r["page"], "j": r["jozz"]} for r in rows],
        })
        for r in rows:
            search_s.append(s)
            search_a.append(r["aya_no"])
            search_t.append(norm(r["aya_text_emlaey"]))
    write_json("quran/surahs.json", surahs)
    write_json("quran/search.json", {"s": search_s, "a": search_a, "t": search_t})

    # motto: the opening words of Al Imran 103, cut from the source text itself
    words = kf[3][102]["aya_text"].split(" ")
    cut = next(i for i, w in enumerate(words) if "تفرقوا" in norm(w))
    motto = {"s": 3, "a": 103, "text": " ".join(words[: cut + 1]), "full": kf[3][102]["aya_text"]}

    # Hijra boundary computed from the data (not assumed)
    by_order = sorted(surahs, key=lambda x: x["order"])
    places = [x["place"] for x in by_order]
    first_madani = next(i for i, p in enumerate(places) if p == "madinah")
    clean = all(p == "makkah" for p in places[:first_madani]) and all(p == "madinah" for p in places[first_madani:])
    audit.add("quran.hijra-boundary", "info", "حد الهجرة على الحبل",
              ("في ترتيب النزول المعتمد تأتي كل السور المكية أولًا ثم كل السور المدنية؛ أول سورة مدنية هي "
               f"{by_order[first_madani]['name']} (رقم {first_madani + 1} في ترتيب النزول)") if clean else
              "السور المكية والمدنية متداخلة في ترتيب النزول؛ لا يُرسم حدٌّ واحد للهجرة",
              numbers={"first_madani_order": first_madani + 1, "clean": clean})

    return {"surahs": surahs, "kf": kf, "motto": motto, "hijra": {"order": first_madani + 1, "clean": clean}}
