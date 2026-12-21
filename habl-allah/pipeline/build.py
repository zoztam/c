#!/usr/bin/env python3
"""Build every data file of حبل الله from the pinned, verified sources.

Run from the project folder:
    python3 -I pipeline/fetch.py
    python3 -I pipeline/build.py

Outputs go to public/data/. public/data/audit/report.json lists every check.
"""
from __future__ import annotations

import datetime
import json
import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))

from lib import CACHE, OUT, PROJECT, ROOT, Audit, read_json, write_json  # noqa: E402

import build_fiqh  # noqa: E402
import build_hadith  # noqa: E402
import build_links  # noqa: E402
import build_quran  # noqa: E402
import build_rijal  # noqa: E402
import build_tafsir  # noqa: E402


def main() -> int:
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    audit = Audit()

    quran = build_quran.build(audit)
    tafsir = build_tafsir.build(audit, quran)
    hadith = build_hadith.build(audit)
    build_hadith.crosscheck(audit, hadith)
    build_rijal.build(audit)
    qc_names = {n: c["name_arabic"] for n, c in build_quran.load_qurancom().items()}
    qi = build_links.tafsir_citations(audit, quran, tafsir, qc_names)
    build_links.hadith_quotes(audit, qi, hadith)
    build_links.similar_matn(audit, hadith)
    build_hadith.write_kutub(hadith)
    fiqh = build_fiqh.bidaya(audit)
    build_fiqh.hub(audit, hadith, fiqh)

    # the KFGQPC Uthmanic Hafs font is bundled with the app (src/assets), byte-for-byte from the pinned source
    fonts = PROJECT / "src" / "assets"
    fonts.mkdir(parents=True, exist_ok=True)
    shutil.copy(CACHE / "kfgqpc-hafs/hafs/font/hafs.18.woff2", fonts / "hafs.18.woff2")

    sources = read_json(ROOT / "sources.json")["sources"]
    lock = read_json(ROOT / "sources.lock.json")
    for s in sources:
        files = lock.get(s["id"], {}).get("files", {})
        s["locked_files"] = len(files)
        s["locked_bytes"] = sum(f["bytes"] for f in files.values())
    try:
        commit = subprocess.run(["git", "rev-parse", "--short", "HEAD"], cwd=PROJECT, capture_output=True, text=True).stdout.strip()
        # say so when the code that produced this data differs from that commit
        dirty = subprocess.run(["git", "status", "--porcelain", "--", "pipeline", "curation"], cwd=PROJECT,
                               capture_output=True, text=True).stdout.strip()
        if commit and dirty:
            commit += "+uncommitted"
    except Exception:
        commit = ""
    status = {k: sum(1 for c in audit.checks if c["status"] == k) for k in ("pass", "warn", "fail", "info")}
    write_json("manifest.json", {
        "built": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "code_commit": commit,
        "motto": quran["motto"],
        "hijra": quran["hijra"],
        "sources": sources,
        "audit_status": status,
    }, pretty=True)
    write_json("audit/report.json", audit.checks, pretty=True)
    write_json("audit/sources.lock.json", lock, pretty=True)
    print(f"\naudit: {status}")
    return 1 if status["fail"] else 0


if __name__ == "__main__":
    sys.exit(main())
