#!/usr/bin/env python3
"""Repair YAML 1.1 boolean coercion in answer-option lists.

Unquoted `Yes`/`No` in a template was read as a boolean by PyYAML and later
re-emitted as `true`/`false`/`'True'`/`'False'`. This script rewrites ONLY the
affected list items (line-level, preserving formatting, key order, comments):

    true / True / 'True' / "true" / Yes / yes   ->  - 'Yes'
    false / False / 'False' / "false" / No / no ->  - 'No'

Ambiguous lists are NOT edited; they are written to a review report:
  - the rewrite would duplicate an existing option (e.g. list already has Yes)
  - list also contains On/Off/Y/N style options
  - on/off booleans, null or `'null'` items
  - question text says "true or false"
  - multi-line scalars, unparseable files, unmatched source lines
Label/hint/text/title/description fields that look coerced are reported only.

Usage:
  python3 scripts/fix_boolean_options.py [--dry-run] [--root DIR] [--report PATH]
"""
import argparse
import json
import os
import re
import sys
from multiprocessing import Pool

import yaml

try:
    LOADER = yaml.CSafeLoader
except AttributeError:  # pragma: no cover
    LOADER = yaml.SafeLoader

OPTION_KEYS = {"options", "choices", "answers", "answer_options", "enum"}
TEXT_KEYS = {"label", "hint", "text", "title", "description", "name", "help"}
SKIP_DIRS = {".git", "node_modules", ".claude", "__pycache__"}

TRUE_WORDS = {"true", "yes"}
FALSE_WORDS = {"false", "no"}
ONOFF = {"on", "off", "y", "n"}
TRUE_FALSE_TEXT = re.compile(r"\btrue\s*(?:/|or|\||-)\s*false\b|\bfalse\s*(?:/|or)\s*true\b", re.I)
RAW_RE = re.compile(r"""^(['"]?)([A-Za-z~]+)\1$""")


def classify(node):
    """Return ('true'|'false'|'onoff'|'null'|None, strict) for a scalar node."""
    if not isinstance(node, yaml.ScalarNode):
        return None
    raw = node.value
    low = raw.strip().lower()
    quoted = node.style in ("'", '"')
    if node.tag == "tag:yaml.org,2002:bool":
        if low in ("on", "off"):
            return "onoff"
        return "true" if low in ("true", "yes") else "false"
    if node.tag == "tag:yaml.org,2002:null":
        return "null"
    if node.tag == "tag:yaml.org,2002:str" and quoted:
        if low == "true":
            return "true"
        if low == "false":
            return "false"
        if low == "null":
            return "null"
    return None


def walk(node, path, ctx, out):
    if isinstance(node, yaml.MappingNode):
        keys = {}
        for k, v in node.value:
            if isinstance(k, yaml.ScalarNode):
                keys[k.value] = v
        text_ctx = " ".join(
            keys[t].value for t in TEXT_KEYS
            if t in keys and isinstance(keys[t], yaml.ScalarNode) and keys[t].tag.endswith(":str")
        )
        for k, v in node.value:
            kn = k.value if isinstance(k, yaml.ScalarNode) else None
            if kn in OPTION_KEYS and isinstance(v, yaml.SequenceNode):
                out["lists"].append((path + [kn], v, text_ctx))
            if kn in TEXT_KEYS and isinstance(v, yaml.ScalarNode):
                c = classify(v)
                if c in ("true", "false"):
                    out["text"].append((path + [kn], v))
            if kn in OPTION_KEYS and isinstance(v, yaml.ScalarNode):
                pass
            walk(v, path + [kn], ctx, out)
    elif isinstance(node, yaml.SequenceNode):
        for i, v in enumerate(node.value):
            walk(v, path + [i], ctx, out)


def process_file(args):
    path, dry = args
    res = {"path": path, "changed": 0, "review": [], "text": [], "error": None, "wrote": False}
    try:
        with open(path, "rb") as fh:
            data = fh.read()
        text = data.decode("utf-8")
    except Exception as exc:  # unreadable
        res["error"] = f"read: {exc}"
        return res
    if not re.search(r"(?i)true|false|yes|no|on|off|null", text):
        return res
    try:
        loader = LOADER(text)
        try:
            root = loader.get_single_node()
            if root is None:
                return res
            before = loader.construct_document(root)
        finally:
            loader.dispose()
    except Exception as exc:
        res["error"] = f"parse: {str(exc).splitlines()[0][:120]}"
        return res

    out = {"lists": [], "text": []}
    walk(root, [], None, out)

    lines = text.split("\n")
    edits = []  # (lineno, col0, col1, new)
    for ppath, seq, text_ctx in out["lists"]:
        items = seq.value
        cls = [classify(i) for i in items]
        if not any(c in ("true", "false", "onoff", "null") for c in cls):
            continue
        loc = f"{'/'.join(str(p) for p in ppath)}"
        line = seq.start_mark.line + 1
        why = None
        if any(c == "onoff" for c in cls):
            why = "on/off boolean option"
        elif any(c == "null" for c in cls):
            why = "null / 'null' option"
        else:
            final = []
            for it, c in zip(items, cls):
                if c == "true":
                    final.append("yes")
                elif c == "false":
                    final.append("no")
                else:
                    final.append(it.value.strip().lower() if isinstance(it, yaml.ScalarNode) else None)
            if len(set(final)) != len(final):
                why = "replacement would duplicate an option"
            elif any(f in ONOFF for f in final):
                why = "list also contains on/off/Y/N style options"
            elif TRUE_FALSE_TEXT.search(text_ctx):
                why = "question text says true/false"
        if why:
            res["review"].append({
                "file": path, "line": line, "path": loc, "reason": why,
                "options": [i.value if isinstance(i, yaml.ScalarNode) else "<non-scalar>" for i in items],
                "context": text_ctx[:120],
            })
            continue
        for it, c in zip(items, cls):
            if c not in ("true", "false"):
                continue
            new = "'Yes'" if c == "true" else "'No'"
            sm, em = it.start_mark, it.end_mark
            if sm.line != em.line:
                res["review"].append({"file": path, "line": sm.line + 1, "path": loc,
                                      "reason": "multi-line scalar", "options": [it.value], "context": text_ctx[:120]})
                continue
            ln = lines[sm.line]
            seg = ln[sm.column:em.column]
            if (not seq.flow_style and not re.match(r"^\s*-\s+$", ln[:sm.column])) or not RAW_RE.match(seg):
                res["review"].append({"file": path, "line": sm.line + 1, "path": loc,
                                      "reason": f"unexpected source text {seg!r}", "options": [it.value],
                                      "context": text_ctx[:120]})
                continue
            if seg != new:
                edits.append((sm.line, sm.column, em.column, new))
    for ppath, v in out["text"]:
        res["text"].append({"file": path, "line": v.start_mark.line + 1,
                            "path": "/".join(str(p) for p in ppath), "value": v.value, "tag": v.tag.split(":")[-1]})
    if not edits:
        return res
    for ln, c0, c1, new in sorted(edits, key=lambda e: (e[0], -e[1])):
        lines[ln] = lines[ln][:c0] + new + lines[ln][c1:]
    new_text = "\n".join(lines)
    # verify: parses, and the only differences are option values
    try:
        after = yaml.load(new_text, LOADER)
    except Exception as exc:
        res["error"] = f"verify-parse: {exc}"
        return res
    bad = diff(before, after, [])
    if bad:
        res["error"] = f"verify-diff: {bad}"
        return res
    res["changed"] = len(edits)
    if not dry:
        with open(path, "wb") as fh:
            fh.write(new_text.encode("utf-8"))
        res["wrote"] = True
    return res


def boolish(v):
    return isinstance(v, bool) or (isinstance(v, str) and v.strip().lower() in ("true", "false"))


def diff(a, b, path):
    if isinstance(a, dict) and isinstance(b, dict):
        if list(a) != list(b):
            return f"keys differ at {path}"
        for k in a:
            r = diff(a[k], b[k], path + [k])
            if r:
                return r
        return None
    if isinstance(a, list) and isinstance(b, list):
        if len(a) != len(b):
            return f"len differs at {path}"
        for i, (x, y) in enumerate(zip(a, b)):
            if x != y or type(x) != type(y):
                if path and path[-1] in OPTION_KEYS and y in ("Yes", "No") and (
                    boolish(x) or (isinstance(x, str) and x.lower() in ("yes", "no"))
                ):
                    if (bool(x) if isinstance(x, bool) else x.strip().lower() in ("true", "yes")) == (y == "Yes"):
                        continue
                    return f"wrong polarity at {path}[{i}]"
                r = diff(x, y, path + [i])
                if r:
                    return r
        return None
    if a != b or type(a) != type(b):
        return f"value differs at {path}: {a!r} -> {b!r}"
    return None


def iter_yaml(root):
    for r, ds, fs in os.walk(root):
        ds[:] = [d for d in ds if d not in SKIP_DIRS and not d.startswith(".")]
        for f in fs:
            if f.endswith((".yaml", ".yml")):
                yield os.path.join(r, f)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--root", default=os.path.join(os.path.dirname(os.path.abspath(__file__)), ".."))
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--report", default=None, help="review report JSON path")
    ap.add_argument("--jobs", type=int, default=8)
    a = ap.parse_args()
    root = os.path.abspath(a.root)
    files = sorted(iter_yaml(root))
    changed_files = options_fixed = 0
    review, text, errors = [], [], []
    with Pool(a.jobs) as pool:
        for r in pool.imap_unordered(process_file, [(f, a.dry_run) for f in files], chunksize=64):
            if r["changed"]:
                changed_files += 1
                options_fixed += r["changed"]
            review += r["review"]
            text += r["text"]
            if r["error"]:
                errors.append({"file": r["path"], "error": r["error"]})
    rel = lambda p: os.path.relpath(p, root)
    for lst in (review, text):
        for e in lst:
            e["file"] = rel(e["file"])
    for e in errors:
        e["file"] = rel(e["file"])
    review.sort(key=lambda e: (e["file"], e["line"]))
    report = {"files_scanned": len(files), "files_changed": changed_files, "options_fixed": options_fixed,
              "review_items": len(review), "text_field_hits": len(text), "errors": len(errors),
              "dry_run": a.dry_run, "review": review, "text_fields": text, "error_files": errors}
    rp = a.report or os.path.join(root, "scripts", "fix_boolean_options.review.json")
    with open(rp, "w", encoding="utf-8") as fh:
        json.dump(report, fh, indent=1, ensure_ascii=False)
    print(json.dumps({k: v for k, v in report.items() if not isinstance(v, list)}, indent=1))
    print("report:", rp)
    # the verify-failures matter: signal them
    verify_fail = [e for e in errors if e["error"].startswith("verify")]
    return 1 if verify_fail else 0


if __name__ == "__main__":
    sys.exit(main())
