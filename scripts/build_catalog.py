#!/usr/bin/env python3
"""Derive docs/forms-catalog.json and docs/site-stats.json from the full index.

Usage: python3 scripts/build_catalog.py   (reads data/forms-index.json.gz)
Importable: build_outputs(index) / write_outputs(index) for index writers.
"""
from __future__ import annotations

import json
from pathlib import Path

from forms_index_io import ROOT, load_index

SNIPPET_MAX = 120
CATALOG_PATH = ROOT / "docs" / "forms-catalog.json"
STATS_PATH = ROOT / "docs" / "site-stats.json"


def trim_snippet(text: str, limit: int = SNIPPET_MAX) -> str:
    text = " ".join((text or "").split())
    if len(text) <= limit:
        return text
    clipped = text[: limit - 1]
    if " " in clipped and not text[limit - 1].isspace():
        clipped = clipped.rsplit(" ", 1)[0]
    return clipped.rstrip(" ,;:.-") + "…"


def compact(index: dict) -> dict:
    forms = index["forms"]
    types = sorted({t for f in forms for t in f.get("questionTypes", [])})
    bit = {t: 1 << i for i, t in enumerate(types)}
    rows = []
    for f in forms:
        mask = 0
        for t in f.get("questionTypes", []):
            mask |= bit[t]
        row = [f["filePath"], f.get("title", ""), f.get("questionCount", 0), mask, trim_snippet(f.get("helpSnippet", ""))]
        if not f.get("hasXlsForm", True):
            row.append(0)
        rows.append(row)
    return {
        "v": 1,
        "generatedAt": index.get("generatedAt"),
        "totalForms": len(forms),
        "types": types,
        "forms": rows,
    }


def expand(catalog: dict) -> list[dict]:
    """Python mirror of the expansion done in browse.html."""
    types = catalog["types"]
    out = []
    for r in catalog["forms"]:
        fp = r[0]
        parts = fp.split("/")
        out.append({
            "id": parts[-1][:-5] if parts[-1].endswith(".yaml") else parts[-1],
            "title": r[1],
            "category": parts[0],
            "filePath": fp,
            "xlsxPath": fp[:-5] + ".xlsx" if fp.endswith(".yaml") else fp,
            "questionCount": r[2],
            "language": "en",
            "questionTypes": [t for i, t in enumerate(types) if r[3] >> i & 1],
            "hasXlsForm": len(r) < 6 or r[5] != 0,
            "hasHelp": True,
            "helpSnippet": r[4],
        })
    return out


def stats(index: dict) -> dict:
    forms = index["forms"]
    return {
        "totalForms": len(forms),
        "totalCategories": len({f["filePath"].split("/")[0] for f in forms}),
        "generatedAt": index.get("generatedAt"),
    }


def write_outputs(index: dict) -> dict:
    cat = compact(index)
    CATALOG_PATH.write_text(json.dumps(cat, ensure_ascii=False, separators=(",", ":")) + "\n", encoding="utf-8")
    STATS_PATH.write_text(json.dumps(stats(index), separators=(",", ":")) + "\n", encoding="utf-8")
    return {"catalog": str(CATALOG_PATH), "stats": str(STATS_PATH)}


def main() -> None:
    print(json.dumps(write_outputs(load_index())))


if __name__ == "__main__":
    main()
