"""Shared helpers for the حبل الله build pipeline.

Normalisation here is used ONLY to compare and search. Displayed text is
always the source text, byte for byte.
"""
from __future__ import annotations

import hashlib
import io
import json
import re
import tarfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
PROJECT = ROOT.parent
CACHE = ROOT / ".cache"
OUT = PROJECT / "public" / "data"
CURATION = PROJECT / "curation"

# --- Arabic normalisation -------------------------------------------------

# harakat, tanwin, shadda, sukun, Quranic annotation marks, small high letters
_MARKS = re.compile(r"[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED\u08D3-\u08FF\u0640]")
_NON_LETTER = re.compile(r"[^\u0621-\u064A\s]")
_SPACES = re.compile(r"\s+")


_NBSP_BEFORE_MARK = re.compile(r"\u00A0(?=[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED])")


def rasm(s: str) -> str:
    """Letter skeleton for comparing two Uthmani digitizations.

    Keeps letters and their dots. Removes vowels, Quranic annotation marks and
    hamza signs (hamza is written on a seat letter or alone; the seat is kept).
    Unifies code points that are the same letter in different encodings
    (alef wasla, the three yeh forms, Farsi kaf/heh)."""
    s = _NBSP_BEFORE_MARK.sub("", s)  # some digitizations put NBSP before a dagger alef
    s = s.replace("\u0671", "\u0627")  # ٱ alef wasla -> ا
    s = re.sub("[\u0622\u0623\u0625]", "\u0627", s)  # آ أ إ -> ا (seat)
    s = s.replace("\u0624", "\u0648")  # ؤ -> و (seat)
    s = s.replace("\u0626", "\u0649")  # ئ -> ى (seat)
    s = s.replace("\u0621", "")        # ء standalone hamza sign
    s = re.sub("[\u064A\u06CC]", "\u0649", s)  # ي ی -> ى (yeh forms unified)
    s = s.replace("\u06C1", "\u0647")  # ہ
    s = s.replace("\u06BE", "\u0647")
    s = s.replace("\u06A9", "\u0643")  # ک
    s = _MARKS.sub("", s)
    s = _NON_LETTER.sub(" ", s)
    return _SPACES.sub(" ", s).strip()


def norm(s: str) -> str:
    """Loose normalisation for matching and search (imla'i text)."""
    s = rasm(s)
    s = re.sub("[\u0622\u0623\u0625]", "\u0627", s)  # آ أ إ -> ا
    s = s.replace("\u0649", "\u064A")  # ى -> ي
    s = s.replace("\u0629", "\u0647")  # ة -> ه
    s = s.replace("\u0624", "\u0648")  # ؤ -> و
    s = s.replace("\u0626", "\u064A")  # ئ -> ي
    s = s.replace("\u0621", "")        # ء dropped (spelled inconsistently)
    return _SPACES.sub(" ", s).strip()


ARABIC_DIGITS = str.maketrans("٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹", "01234567890123456789")


def to_int(s: str) -> int | None:
    s = s.translate(ARABIC_DIGITS).strip()
    return int(s) if s.isdigit() else None


# --- IO ---------------------------------------------------------------------

def read_json(path: Path):
    return json.loads(Path(path).read_text(encoding="utf-8-sig"))


def write_json(rel: str, obj, pretty: bool = False) -> Path:
    path = OUT / rel
    path.parent.mkdir(parents=True, exist_ok=True)
    if pretty:
        text = json.dumps(obj, ensure_ascii=False, indent=1)
    else:
        text = json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
    path.write_text(text + "\n", encoding="utf-8")
    return path


def read_tar_member(tgz: Path, suffix: str) -> bytes:
    with tarfile.open(tgz, "r:gz") as tf:
        for m in tf.getmembers():
            if m.name.endswith(suffix):
                return tf.extractfile(m).read()
    raise FileNotFoundError(f"{suffix} not in {tgz}")


def sha256_text(s: str) -> str:
    return hashlib.sha256(s.encode("utf-8")).hexdigest()


class Audit:
    """Collects the results of every check; written to public/data/audit/."""

    def __init__(self):
        self.checks: list[dict] = []

    def add(self, cid: str, status: str, title_ar: str, summary_ar: str, *, details: str | None = None, numbers: dict | None = None):
        assert status in {"pass", "warn", "fail", "info"}
        self.checks.append({
            "id": cid, "status": status, "title_ar": title_ar, "summary_ar": summary_ar,
            "details": details, "numbers": numbers or {},
        })
        mark = {"pass": "✓", "warn": "!", "fail": "✗", "info": "·"}[status]
        print(f"  [{mark}] {cid}: {summary_ar}")
