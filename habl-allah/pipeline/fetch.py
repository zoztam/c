#!/usr/bin/env python3
"""Download every pinned source file into pipeline/.cache and verify its SHA-256.

Usage:
    python3 -I pipeline/fetch.py            # fetch, verify against sources.lock.json
    python3 -I pipeline/fetch.py --relock   # accept new hashes (only after a person reviewed the change)

Rules (see AUDIT_POLICY.md):
  * Every URL points at an exact commit, tag or npm version: never a moving branch.
  * A file whose hash differs from the lock is refused. Nothing is overwritten silently.
  * npm tarballs are also checked against the registry's sha512 integrity value.
"""
from __future__ import annotations

import base64
import hashlib
import json
import sys
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent
CACHE = ROOT / ".cache"
LOCK = ROOT / "sources.lock.json"
SURAHS = range(1, 115)


def load_sources() -> list[dict]:
    return json.loads((ROOT / "sources.json").read_text(encoding="utf-8"))["sources"]


def plan(src: dict) -> list[tuple[str, str]]:
    """Return (cache-relative path, url) for every file of a source."""
    pin = src["pin"]["value"]
    tpl = src.get("url_template", "")
    files = [dict(f) for f in src.get("files", [])]
    if src["id"] == "lk-hadith":
        for book, (lo, hi) in src["files_generated"].items():
            files += [{"path": f"{book}/Chapter{i}.csv"} for i in range(lo, hi + 1)]
    if src["id"] == "qul-tafsir":
        for ed in src["editions_generated"]:
            files += [{"path": f"tafsir/{ed}/{s}.json"} for s in SURAHS]
    out = []
    for f in files:
        url = f.get("url") or tpl.format(pin=pin, path=f["path"])
        out.append((f"{src['id']}/{f['path']}", url))
    return out


def download(url: str, dest: Path, tries: int = 4) -> bytes:
    if dest.exists():
        return dest.read_bytes()
    err = None
    for attempt in range(tries):
        try:
            req = urllib.request.Request(url, headers={"User-Agent": "habl-allah-pipeline"})
            with urllib.request.urlopen(req, timeout=120) as r:
                data = r.read()
            dest.parent.mkdir(parents=True, exist_ok=True)
            tmp = dest.with_suffix(dest.suffix + ".part")
            tmp.write_bytes(data)
            tmp.replace(dest)
            return data
        except Exception as e:  # network errors: retry with backoff
            err = e
            time.sleep(2 ** attempt)
    raise RuntimeError(f"download failed: {url}: {err}")


def main() -> int:
    relock = "--relock" in sys.argv
    lock = json.loads(LOCK.read_text()) if LOCK.exists() else {}
    new_lock: dict[str, dict] = {}
    problems: list[str] = []
    jobs = []
    for src in load_sources():
        for rel, url in plan(src):
            jobs.append((src, rel, url))

    def work(job):
        src, rel, url = job
        data = download(url, CACHE / rel)
        return src, rel, url, data

    with ThreadPoolExecutor(max_workers=16) as pool:
        for src, rel, url, data in pool.map(work, jobs):
            digest = hashlib.sha256(data).hexdigest()
            entry = new_lock.setdefault(src["id"], {"pin": src["pin"], "files": {}})
            entry["files"][rel] = {"sha256": digest, "bytes": len(data), "url": url}
            if src["pin"]["type"] == "npm":
                want = src["pin"]["integrity"]
                got = "sha512-" + base64.b64encode(hashlib.sha512(data).digest()).decode()
                if want != got:
                    problems.append(f"{rel}: npm integrity mismatch")
            old = lock.get(src["id"], {}).get("files", {}).get(rel)
            if old and old["sha256"] != digest and not relock:
                problems.append(f"{rel}: hash changed {old['sha256'][:12]} -> {digest[:12]}")

    if problems:
        print("REFUSED: these files do not match what was audited before:")
        for p in problems:
            print("  -", p)
        print("Review the upstream change, then run with --relock if it is correct.")
        return 1
    if lock and not relock:
        missing = [k for k in new_lock if k not in lock]
        if missing:
            print("new sources (added to lock):", ", ".join(missing))
    # keep the lock stable: sorted keys, one file per line
    LOCK.write_text(json.dumps(new_lock, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")
    total = sum(len(v["files"]) for v in new_lock.values())
    print(f"ok: {total} files verified across {len(new_lock)} sources")
    return 0


if __name__ == "__main__":
    sys.exit(main())
