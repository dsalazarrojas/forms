#!/usr/bin/env python3
"""Safely rebuild every template .xlsx from its YAML source.

The YAML is the source; the .xlsx is build output.  For each tracked category
YAML that has inputSchema pages this script:

  1. compiles it with jotformExtract's XLSFormGenerator to a temp file beside
     the target (same filesystem),
  2. validates the temp file IN-PROCESS with pyxform (convert, validate=False),
  3. only then atomically replaces the .xlsx next to the YAML.

A form that fails keeps its old .xlsx and is listed in the report.  Output is
deterministic, so rebuilding unchanged forms makes no git diff (counted as
"unchanged").  --check compiles and validates but writes nothing.

Hand-tuned templates are skipped, because their own scripts build them with extra
formatting: docs/top-20-canonical.json and FORM_PATHS in rebuild_partial_match_xlsforms.py.

Exit status is non-zero if any form failed, or if validated != attempted, or
if pyxform cannot be imported (the run refuses to start).

Environment: JOTFORM_EXTRACT_DIR overrides the location of jotformExtract
(default: a sibling of this repo).
"""

from __future__ import annotations

import argparse
import ast
import json
import multiprocessing
import os
import random
import re
import subprocess
import sys
import tempfile
import time
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
JOTFORM_EXTRACT = Path(os.environ.get("JOTFORM_EXTRACT_DIR") or ROOT.parent / "jotformExtract")
SKIP_TOP_DIRS = {"docs", "skills", "tests"}

# Per-process state, set by _init_worker.
_GENERATOR_MODULE = None
_CONVERT = None


def hand_tuned(root: Path) -> set[str]:
    """Repo-relative YAML paths that have their own rebuild script."""
    paths: set[str] = set()
    manifest = root / "docs" / "top-20-canonical.json"
    if manifest.exists():
        paths.update(form["filePath"] for form in json.loads(manifest.read_text(encoding="utf-8"))["forms"])
    script = root / "scripts" / "rebuild_partial_match_xlsforms.py"
    if script.exists():
        for node in ast.parse(script.read_text(encoding="utf-8")).body:
            if isinstance(node, ast.Assign) and any(getattr(t, "id", "") == "FORM_PATHS" for t in node.targets):
                paths.update(ast.literal_eval(node.value))
    return paths


def list_yaml_files(root: Path) -> list[Path]:
    """Tracked category YAML files that look like they have inputSchema pages."""
    skip = hand_tuned(root)
    out = subprocess.run(
        ["git", "-C", str(root), "ls-files", "-z", "--", "*.yaml"],
        capture_output=True, check=True,
    ).stdout
    files = []
    for raw in out.split(b"\0"):
        if not raw:
            continue
        rel = Path(os.fsdecode(raw))
        parts = rel.parts
        if parts[0] in SKIP_TOP_DIRS or any(p.startswith(".") for p in parts):
            continue
        if rel.name == "meta.yaml" or rel.as_posix() in skip:
            continue
        path = root / rel
        try:
            with open(path, "rb") as fh:
                head = fh.read()
        except OSError:
            continue
        if b"inputSchema" in head and b"pages" in head:
            files.append(path)
    files.sort()
    return files


def _init_worker(extract_dir: str) -> None:
    global _GENERATOR_MODULE, _CONVERT
    sys.path.insert(0, str(Path(extract_dir) / "tools"))
    import generate_xlsform_from_inputschema as gen
    from pyxform.xls2xform import convert
    _GENERATOR_MODULE = gen
    _CONVERT = convert


def process_one(args: tuple[str, bool]) -> dict:
    """Compile + validate one form.  Never raises; returns a result dict."""
    yaml_path_s, check = args
    yaml_path = Path(yaml_path_s)
    target = yaml_path.with_suffix(".xlsx")
    res = {"path": yaml_path_s, "status": None, "stage": None, "reason": None, "warnings": 0, "validated": False}
    tmp_path = None
    try:
        gen = _GENERATOR_MODULE.XLSFormGenerator()
        try:
            data = gen.yaml_to_xlsform(str(yaml_path))
            res["warnings"] = len(data.get("warnings", []))
            tmp_dir = tempfile.gettempdir() if check else str(target.parent)
            fd, tmp_path = tempfile.mkstemp(prefix=".rebuild-", suffix=".xlsx.tmp", dir=tmp_dir)
            os.close(fd)
            gen.create_xlsx(data, tmp_path)
        except Exception as exc:  # compile problems, including CompileError
            res.update(status="failed", stage="compile", reason=_one_line(exc))
            return res
        try:
            _CONVERT(xlsform=tmp_path, validate=False, warnings=[])
            res["validated"] = True
        except Exception as exc:
            res["validated"] = True  # pyxform ran and gave a verdict
            res.update(status="failed", stage="validate", reason=_one_line(exc))
            return res
        try:
            new_bytes = Path(tmp_path).read_bytes()
            old_bytes = target.read_bytes() if target.exists() else None
            if old_bytes == new_bytes:
                res["status"] = "unchanged"
            elif check:
                res["status"] = "built"
            else:
                os.replace(tmp_path, target)
                tmp_path = None
                res["status"] = "built"
        except Exception as exc:
            res.update(status="failed", stage="write", reason=_one_line(exc))
        return res
    finally:
        if tmp_path and os.path.exists(tmp_path):
            try:
                os.unlink(tmp_path)
            except OSError:
                pass


def _one_line(exc: BaseException) -> str:
    text = f"{type(exc).__name__}: {exc}"
    return " ".join(text.split())[:500]


def group_key(reason: str) -> str:
    """Collapse a failure reason so similar failures group together."""
    r = re.sub(r"file=.*?\.ya?ml(: )?", "", reason)
    r = re.sub(r"question=\S+: ", "", r)
    r = re.sub(r"'[^']*'", "'*'", r)
    r = re.sub(r'"[^"]*"', '"*"', r)
    r = re.sub(r"\d+", "N", r)
    return r[:160]


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--root", default=str(ROOT), help="repo to rebuild (default: this repo)")
    ap.add_argument("--sample", type=int, default=None, help="only N randomly chosen forms")
    ap.add_argument("--seed", type=int, default=0, help="seed for --sample")
    ap.add_argument("--jobs", type=int, default=os.cpu_count() or 2)
    ap.add_argument("--check", action="store_true", help="compile and validate, write nothing")
    ap.add_argument("--report", default=None, help="write a JSON report here")
    args = ap.parse_args(argv)

    try:
        import pyxform  # noqa: F401
        from pyxform.xls2xform import convert  # noqa: F401
    except Exception as exc:
        print(f"ERROR: pyxform cannot be imported ({exc}); refusing to start. "
              "Run with a Python that has pyxform, openpyxl and pyyaml.", file=sys.stderr)
        return 2
    if not (JOTFORM_EXTRACT / "tools" / "generate_xlsform_from_inputschema.py").exists():
        print(f"ERROR: compiler not found under {JOTFORM_EXTRACT} (set JOTFORM_EXTRACT_DIR)", file=sys.stderr)
        return 2

    root = Path(args.root).resolve()
    files = list_yaml_files(root)
    if args.sample is not None and args.sample < len(files):
        files = sorted(random.Random(args.seed).sample(files, args.sample))
    attempted = len(files)
    if not attempted:
        print("ERROR: no YAML files found", file=sys.stderr)
        return 2
    print(f"{'CHECK' if args.check else 'REBUILD'}: {attempted} forms, {args.jobs} jobs, root={root}", flush=True)

    counts = Counter()
    failures = []
    validated = 0
    warnings = 0
    started = time.time()
    work = ((str(p), args.check) for p in files)
    with multiprocessing.Pool(args.jobs, initializer=_init_worker, initargs=(str(JOTFORM_EXTRACT),)) as pool:
        for i, res in enumerate(pool.imap_unordered(process_one, work, chunksize=16), 1):
            counts[res["status"]] += 1
            validated += 1 if res["validated"] else 0
            warnings += res["warnings"]
            if res["status"] == "failed":
                rel = os.path.relpath(res["path"], root)
                failures.append({"path": rel, "stage": res["stage"], "reason": res["reason"]})
            if i % 5000 == 0:
                print(f"  {i}/{attempted} ({time.time() - started:.0f}s)", flush=True)

    failures.sort(key=lambda f: f["path"])
    groups: dict[str, dict] = {}
    for f in failures:
        g = groups.setdefault(f"{f['stage']}: {group_key(f['reason'])}", {"count": 0, "example": f["path"], "reason": f["reason"]})
        g["count"] += 1
    built, failed, unchanged = counts["built"], counts["failed"], counts["unchanged"]

    print(f"attempted: {attempted}")
    print(f"validated: {validated}")
    print(f"built:     {built}{' (would change; --check wrote nothing)' if args.check else ''}")
    print(f"failed:    {failed}")
    print(f"unchanged: {unchanged}")
    print(f"compile warnings (repairs): {warnings}")
    if groups:
        print("failures by reason:")
        for key, g in sorted(groups.items(), key=lambda kv: -kv[1]["count"]):
            print(f"  {g['count']:6d}  {key}\n          e.g. {g['example']}")

    if args.report:
        report = {
            "root": str(root), "check": args.check, "seed": args.seed, "sample": args.sample,
            "attempted": attempted, "validated": validated, "built": built, "failed": failed,
            "unchanged": unchanged, "warnings": warnings,
            "seconds": round(time.time() - started, 1),
            "failure_groups": groups, "failures": failures,
        }
        Path(args.report).write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")

    problems = []
    if failed:
        problems.append(f"{failed} forms failed")
    if validated != attempted:
        problems.append(f"validated {validated} != attempted {attempted}")
    if problems:
        print("FAILED: " + "; ".join(problems), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
