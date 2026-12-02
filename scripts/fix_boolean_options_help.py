#!/usr/bin/env python3
"""Repair boolean-coerced answer options in generated `.help.md` docs.

Conservative, line-level rewrites (everything else, e.g. `Required: False`, is untouched):
  1. `Options: True, False` / `Options: 'True', 'False'` / "Options include True and False"
       -> True->Yes, False->No (only inside the options phrase of the line)
  2. Bullet-only lines (`+ True`, `* 'False'`, `- False`) directly under an options/choices/select
     bullet -> `Yes` / `No`.
Skipped and written to the review report: blocks that already contain Yes/No, or where the text
says "true or false" (genuine true/false questions).

Usage: python3 scripts/fix_boolean_options_help.py [--dry-run] [--root DIR] [--report PATH]
"""
import argparse, json, os, re, sys
from multiprocessing import Pool

SKIP_DIRS = {".git", "node_modules", ".claude", "__pycache__"}
TOK = re.compile(r"""(?<![\w])(['"`]?)(True|False)\1(?![\w])""")
BULLET_ONLY = re.compile(r"""^(\s*(?:[-*+•]|\d+[.)])\s+)(['"`]?)(True|False)\2\s*$""")
OPT_PHRASE = re.compile(r"(?i)(options?\s*(?:are|include|includes)?\s*:?\*{0,2}:?\s*|options include\s+|options are:?\s+|(?:one of the options|choose one of the options|choices?)\s*:?\s*)")
TF_TEXT = re.compile(r"(?i)\btrue\s*(?:/|or|\||-)\s*false\b|\bfalse\s*(?:/|or)\s*true\b|true or false")
YESNO = re.compile(r"(?i)(?<![\w])(yes|no)(?![\w])")
STOP = re.compile(r"(?i)(,?\s*\(?required\b|\)\s*$|\*\*?required)")


def to_yes_no(m):
    return "Yes" if m.group(2) == "True" else "No"


def fix_options_line(line):
    """Rewrite True/False only inside the options phrase. Returns (new, status)."""
    m = OPT_PHRASE.search(line)
    if not m or not TOK.search(line[m.end():]):
        return line, None
    head, tail = line[:m.end()], line[m.end():]
    s = STOP.search(tail)
    seg, rest = (tail[:s.start()], tail[s.start():]) if s else (tail, "")
    if not TOK.search(seg):
        return line, None
    if TF_TEXT.search(line) or YESNO.search(seg):
        return line, "review"
    return head + TOK.sub(to_yes_no, seg) + rest, "fixed"


def process(args):
    path, dry = args
    res = {"path": path, "changed": 0, "review": []}
    try:
        text = open(path, encoding="utf-8").read()
    except Exception:
        return res
    if "True" not in text and "False" not in text:
        return res
    lines = text.split("\n")
    n = 0
    for i, ln in enumerate(lines):
        if not re.search(r"True|False", ln):
            continue
        b = BULLET_ONLY.match(ln)
        if b:
            ind = len(ln) - len(ln.lstrip())
            j = i - 1
            while j >= 0 and (not lines[j].strip() or BULLET_ONLY.match(lines[j]) or len(lines[j]) - len(lines[j].lstrip()) >= ind):
                j -= 1
            head = lines[j] if j >= 0 else ""
            if not re.search(r"(?i)option|choice|select|answer", head):
                continue
            k0 = i
            while k0 > 0 and BULLET_ONLY.match(lines[k0 - 1]) is None and False: k0 -= 1
            block = []
            for k in range(j + 1, len(lines)):
                if not lines[k].strip(): break
                if len(lines[k]) - len(lines[k].lstrip()) < ind: break
                block.append(lines[k])
            if TF_TEXT.search(head) or any(YESNO.fullmatch(re.sub(r"^\s*(?:[-*+•]|\d+[.)])\s+['\"`]?|['\"`]?\s*$", "", x)) for x in block):
                res["review"].append({"file": path, "line": i + 1, "text": ln.strip(), "reason": "yes/no already present or true/false question"})
                continue
            lines[i] = b.group(1) + ("Yes" if b.group(3) == "True" else "No")
            n += 1
            continue
        new, st = fix_options_line(ln)
        if st == "fixed":
            lines[i] = new; n += 1
        elif st == "review":
            res["review"].append({"file": path, "line": i + 1, "text": ln.strip()[:160], "reason": "yes/no already present or true/false question"})
    if n:
        res["changed"] = n
        if not dry:
            open(path, "w", encoding="utf-8", newline="").write("\n".join(lines))
    return res


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--report")
    a = ap.parse_args()
    root = os.path.abspath(a.root)
    files = []
    for r, ds, fs in os.walk(root):
        ds[:] = [d for d in ds if d not in SKIP_DIRS and not d.startswith(".")]
        files += [os.path.join(r, f) for f in fs if f.endswith(".help.md")]
    files.sort()
    changed = fixed = 0; review = []
    with Pool(8) as p:
        for r in p.imap_unordered(process, [(f, a.dry_run) for f in files], chunksize=64):
            if r["changed"]: changed += 1; fixed += r["changed"]
            review += r["review"]
    for e in review: e["file"] = os.path.relpath(e["file"], root)
    rep = {"files_scanned": len(files), "files_changed": changed, "lines_fixed": fixed, "review_items": len(review), "dry_run": a.dry_run, "review": review}
    rp = a.report or os.path.join(root, "scripts", "fix_boolean_options_help.review.json")
    json.dump(rep, open(rp, "w"), indent=1)
    print(json.dumps({k: v for k, v in rep.items() if k != "review"}, indent=1))

if __name__ == "__main__":
    sys.exit(main())
