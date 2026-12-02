#!/usr/bin/env python3
"""Repair boolean-coerced choice labels in XLSForm workbooks (.xlsx) in place.

On the `choices` sheet, a label cell that is a boolean or the text TRUE/FALSE/True/False
becomes `Yes`/`No` (the matching `name` cell becomes `yes`/`no`). A list_name whose result would
duplicate an existing Yes/No choice is left alone and written to the review report.
Only the `choices` sheet is touched; other sheets and formatting are preserved by openpyxl.

Usage: python3 scripts/fix_boolean_choices_xlsx.py [--dry-run] [--root DIR] [--report PATH]
"""
import argparse, json, os, sys
from collections import defaultdict
from multiprocessing import Pool
from openpyxl import load_workbook

SKIP_DIRS = {".git", "node_modules", ".claude", "__pycache__"}
T = {"true"}; F = {"false"}


def kind(v):
    if v is True: return "Yes"
    if v is False: return "No"
    if isinstance(v, str):
        s = v.strip().lower()
        if s in T: return "Yes"
        if s in F: return "No"
    return None


def process(args):
    path, dry = args
    res = {"path": path, "changed": 0, "review": [], "error": None}
    try:
        wb = load_workbook(path)
        if "choices" not in wb.sheetnames:
            return res
        ws = wb["choices"]
        rows = list(ws.iter_rows())
        if not rows:
            return res
        header = [(c.value or "").strip().lower() if isinstance(c.value, str) else "" for c in rows[0]]
        if "list_name" not in header or "name" not in header:
            return res
        li, ni = header.index("list_name"), header.index("name")
        label_cols = [i for i, h in enumerate(header) if h.startswith("label")]
        groups = defaultdict(list)
        for r in rows[1:]:
            groups[r[li].value].append(r)
        edits = []
        for lst, rs in groups.items():
            plan = []
            for r in rs:
                new = None
                for i in label_cols + [ni]:
                    k = kind(r[i].value)
                    if k:
                        new = k
                        break
                if new:
                    plan.append((r, new))
            if not plan:
                continue
            final_names = []
            for r in rs:
                n = next((nk for rr, nk in plan if rr is r), None)
                final_names.append(n.lower() if n else str(r[ni].value).strip().lower())
            if len(set(final_names)) != len(final_names):
                res["review"].append({"file": path, "list_name": lst, "reason": "replacement would duplicate a choice",
                                      "choices": [str(r[ni].value) for r in rs]})
                continue
            edits += plan
        if not edits:
            return res
        for r, new in edits:
            for i in label_cols:
                if kind(r[i].value): r[i].value = new
            if kind(r[ni].value): r[ni].value = new.lower()
            res["changed"] += 1
        if not dry:
            wb.save(path)
    except Exception as e:
        res["error"] = f"{type(e).__name__}: {str(e)[:100]}"
    return res


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--report")
    ap.add_argument("--jobs", type=int, default=8)
    a = ap.parse_args()
    root = os.path.abspath(a.root)
    files = []
    for r, ds, fs in os.walk(root):
        ds[:] = [d for d in ds if d not in SKIP_DIRS and not d.startswith(".")]
        files += [os.path.join(r, f) for f in fs if f.endswith(".xlsx") and not f.startswith("~$")]
    files.sort()
    changed = fixed = 0; review = []; errors = []
    with Pool(a.jobs) as p:
        for r in p.imap_unordered(process, [(f, a.dry_run) for f in files], chunksize=32):
            if r["changed"]: changed += 1; fixed += r["changed"]
            review += r["review"]
            if r["error"]: errors.append({"file": os.path.relpath(r["path"], root), "error": r["error"]})
    for e in review: e["file"] = os.path.relpath(e["file"], root)
    rep = {"files_scanned": len(files), "files_changed": changed, "choices_fixed": fixed,
           "review_items": len(review), "errors": len(errors), "dry_run": a.dry_run, "review": review, "error_files": errors}
    rp = a.report or os.path.join(root, "scripts", "fix_boolean_choices_xlsx.review.json")
    json.dump(rep, open(rp, "w"), indent=1)
    print(json.dumps({k: v for k, v in rep.items() if not isinstance(v, list)}, indent=1))

if __name__ == "__main__":
    sys.exit(main())
