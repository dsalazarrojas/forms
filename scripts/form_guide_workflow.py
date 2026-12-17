#!/usr/bin/env python3
"""Review or rebuild an existing YAML form and its published guide.

Examples:
  python3 scripts/form_guide_workflow.py review path/to/form.yaml --query "target search phrase"
  python3 scripts/form_guide_workflow.py rebuild path/to/form.yaml --full-check

Review is read-only. Rebuild writes the XLSForm and generated metadata/guide
artifacts from YAML and help Markdown; it does not edit those sources for you.
"""

from __future__ import annotations

import argparse
import hashlib
import html
import re
import subprocess
import sys
import tempfile
from html.parser import HTMLParser
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import rebuild_partial_match_xlsforms as compiler  # noqa: E402
from forms_index_io import load_index  # noqa: E402
import generate_static_seo as seo  # noqa: E402

XLS2XFORM = compiler.XLS2XFORM
YAML_VERIFIER = ROOT / "scripts" / "gauntlet-loop" / "validate_form.py"


class TextExtractor(HTMLParser):
    def __init__(self) -> None:
        super().__init__()
        self.parts: list[str] = []

    def handle_data(self, data: str) -> None:
        if data.strip():
            self.parts.append(data.strip())


def repository_form_path(raw: str) -> tuple[str, Path]:
    candidate = Path(raw)
    absolute = (candidate if candidate.is_absolute() else ROOT / candidate).resolve()
    if not absolute.is_relative_to(ROOT) or absolute.suffix.lower() not in (".yaml", ".yml"):
        raise ValueError(f"Expected a YAML path inside {ROOT}: {raw}")
    if not absolute.is_file():
        raise FileNotFoundError(absolute)
    return absolute.relative_to(ROOT).as_posix(), absolute


def run(command: list[str], *, capture: bool = False) -> subprocess.CompletedProcess[str]:
    return subprocess.run(command, cwd=ROOT, text=True, capture_output=capture)


def verifier_result(relative_path: str, yaml_path: Path) -> bool:
    help_path = yaml_path.with_suffix(".help.md")
    result = run([sys.executable, str(YAML_VERIFIER), str(yaml_path), str(help_path)], capture=True)
    print(result.stdout.rstrip())
    if result.stderr:
        print(result.stderr.rstrip(), file=sys.stderr)
    return result.returncode == 0


def extract_section(markdown: str, heading: str) -> str:
    pattern = rf"(?ims)^##\s+{re.escape(heading)}\s*$\n(.*?)(?=^##\s+|\Z)"
    match = re.search(pattern, markdown)
    if not match:
        return ""
    return re.sub(r"\s+", " ", match.group(1)).strip()


def page_metadata(page_html: str) -> dict[str, str]:
    def match(pattern: str) -> str:
        found = re.search(pattern, page_html, flags=re.I | re.S)
        return html.unescape(found.group(1)).strip() if found else ""

    return {
        "title": match(r"<title>(.*?)</title>"),
        "description": match(r'<meta\s+name="description"\s+content="(.*?)"'),
        "h1": match(r"<h1>(.*?)</h1>"),
        "canonical": match(r'<link\s+rel="canonical"\s+href="(.*?)"'),
        "lede": match(r'<p\s+class="lede">(.*?)</p>'),
    }


def html_text(page_html: str) -> str:
    parser = TextExtractor()
    parser.feed(page_html)
    return html.unescape(" ".join(parser.parts)).casefold()


def xlsform_check(xlsx_path: Path, output_xml: Path) -> tuple[bool, str]:
    if not XLS2XFORM.is_file():
        return False, f"Local validator missing: {XLS2XFORM}"
    result = run([str(XLS2XFORM), str(xlsx_path), str(output_xml)], capture=True)
    details = (result.stdout + result.stderr).strip()
    return result.returncode == 0, details


def review_one(relative_path: str, yaml_path: Path, queries: list[str]) -> bool:
    schema = yaml.safe_load(yaml_path.read_text(encoding="utf-8"))
    pages = compiler.validate_yaml(schema, yaml_path)
    properties = schema["inputSchema"]["properties"]
    help_path = yaml_path.with_suffix(".help.md")
    help_text = help_path.read_text(encoding="utf-8") if help_path.exists() else ""

    index = load_index(ROOT)
    record = next((item for item in index["forms"] if item.get("filePath") == relative_path), None)
    if not record:
        raise KeyError(f"No full-index record for {relative_path}; this workflow is for existing indexed forms")
    guide_url = record.get("guideUrl") or f"/guides/{seo.slugify(record.get('id', ''))}.html"
    guide_path = ROOT / guide_url.lstrip("/")
    page_html = guide_path.read_text(encoding="utf-8") if guide_path.is_file() else ""
    metadata = page_metadata(page_html)
    visible_page = html_text(page_html)
    sitemap = (ROOT / "sitemap.xml").read_text(encoding="utf-8")
    sitemap_has_guide = f"https://forms.gic.mx{guide_url}" in sitemap

    verifier_ok = verifier_result(relative_path, yaml_path)
    try:
        with tempfile.TemporaryDirectory(prefix="gic-form-review-") as temporary:
            compiler.rebuild_and_validate((relative_path,), output_dir=Path(temporary))
        reproducible_xlsx_ok = True
    except Exception as exc:  # report validation failures without hiding the questionnaire evidence
        print(f"Source-to-XLSForm check: FAIL — {exc}")
        reproducible_xlsx_ok = False
    try:
        compiler.validate_workbook_parity(yaml_path.with_suffix(".xlsx"), pages)
        current_parity_ok = True
    except Exception as exc:
        print(f"Committed XLSForm/YAML parity: FAIL — {exc}")
        current_parity_ok = False
    with tempfile.TemporaryDirectory(prefix="gic-current-xlsform-") as temp_dir:
        current_ok, current_details = xlsform_check(yaml_path.with_suffix(".xlsx"), Path(temp_dir) / "current.xml")

    field_items = [page for page in pages if page.get("type", "text") not in compiler.ANSWERABLE_TYPES]
    field_labels = [str(page.get("label") or page.get("name")) for page in field_items]
    field_missing_from_page = [label for label in field_labels if label.casefold() not in visible_page]
    repeats = [page for page in pages if page.get("type") in ("begin_repeat", "end_repeat")]
    conditions = [page for page in pages if page.get("relevant")]

    print(f"\n# Form review: {properties.get('title', yaml_path.stem)}")
    print(f"Source: `{relative_path}`")
    print(f"Guide: `{guide_url}` (exists: {'yes' if bool(page_html) else 'no'}; sitemap URL: {'yes' if sitemap_has_guide else 'no'})")
    print("\n## Current guide claims")
    print(f"- Title: {metadata['title'] or '(missing)'} ({len(metadata['title'])} chars)")
    print(f"- H1: {metadata['h1'] or '(missing)'}")
    print(f"- Meta description: {metadata['description'] or '(missing)'} ({len(metadata['description'])} chars)")
    print(f"- First-screen text: {metadata['lede'] or '(missing)'}")
    purpose = extract_section(help_text, "Purpose")
    if purpose:
        print(f"- Help purpose: {purpose}")
    print("\n## Questionnaire evidence")
    print(f"- YAML verifier: {'PASS' if verifier_ok else 'FAIL'}")
    print(f"- YAML → XLSForm → XML reproduction: {'PASS' if reproducible_xlsx_ok else 'FAIL'}")
    print(f"- Committed XLSForm/YAML parity: {'PASS' if current_parity_ok else 'FAIL'}")
    print(f"- Committed XLSForm → XML: {'PASS' if current_ok else 'FAIL'}")
    if not current_ok and current_details:
        print(f"  - {current_details.splitlines()[-1]}")
    print(f"- Answerable fields: {len(field_items)} / YAML rows: {len(pages)}")
    print("- Fields:")
    for page in pages:
        field_type = page.get("type", "text")
        label = page.get("label") or page.get("name")
        flags = []
        if page.get("required"):
            flags.append("required")
        if page.get("relevant"):
            flags.append(f"shown when `{page['relevant']}`")
        if field_type == "begin_repeat":
            flags.append("repeat group begins")
        elif field_type == "end_repeat":
            flags.append("repeat group ends")
        if page.get("options"):
            flags.append("options: " + ", ".join(str(option) for option in page["options"]))
        print(f"  - {label} (`{page.get('name')}`, {field_type}{'; ' + ', '.join(flags) if flags else ''})")
    print(f"- Guide label coverage: {'all field labels appear' if not field_missing_from_page else 'missing: ' + ', '.join(field_missing_from_page)}")
    if conditions:
        print(f"- Conditional fields: {len(conditions)}")
    if repeats:
        print(f"- Repeat markers: {len(repeats)}")
    if queries:
        print("\n## Search intent to assess")
        for query in queries:
            print(f"- {query}")
    print("\n## Human decision required")
    print("- Verdict: MATCH / PARTIAL / MISMATCH")
    print("- Evidence: which promised capabilities have fields, and which are missing?")
    print("- Guide: does its first screen and help text describe these fields, audience, and offline workflow accurately?")

    technical_ok = verifier_ok and reproducible_xlsx_ok and current_parity_ok and current_ok and bool(page_html) and sitemap_has_guide and not field_missing_from_page
    return technical_ok


def run_review(form_paths: tuple[str, ...], queries: list[str]) -> bool:
    ok = True
    for relative_path in form_paths:
        _, yaml_path = repository_form_path(relative_path)
        ok = review_one(relative_path, yaml_path, queries) and ok
    return ok


def run_rebuild(form_paths: tuple[str, ...], full_check: bool) -> bool:
    verified: list[str] = []
    for relative_path in form_paths:
        _, yaml_path = repository_form_path(relative_path)
        if not verifier_result(relative_path, yaml_path):
            return False
        verified.append(relative_path)

    sitemap_path = ROOT / "sitemap.xml"
    sitemap_before = hashlib.sha256(sitemap_path.read_bytes()).hexdigest()
    compiler.rebuild_and_validate(tuple(verified), sync_index=True)
    generated = run([
        sys.executable,
        str(ROOT / "scripts" / "generate_static_seo.py"),
        *[arg for form_path in verified for arg in ("--only-form-path", form_path)],
    ], capture=True)
    if generated.stdout:
        print(generated.stdout.rstrip())
    if generated.returncode:
        if generated.stderr:
            print(generated.stderr.rstrip(), file=sys.stderr)
        return False
    quality = run(["npm", "run", "audit:forms"], capture=True)
    if quality.stdout:
        print(quality.stdout.rstrip())
    if quality.returncode:
        if quality.stderr:
            print(quality.stderr.rstrip(), file=sys.stderr)
        return False
    sitemap_after = hashlib.sha256(sitemap_path.read_bytes()).hexdigest()
    if sitemap_before != sitemap_after:
        raise RuntimeError("Sitemap changed during targeted rebuild")
    print(f"Sitemap unchanged: sha256 {sitemap_after}")
    review_ok = run_review(tuple(verified), [])
    if not review_ok:
        return False
    if full_check:
        check = run(["npm", "run", "verify"], capture=False)
        if check.returncode:
            return False
    return True


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    subparsers = parser.add_subparsers(dest="command", required=True)
    review = subparsers.add_parser("review", help="Read-only evidence report for questionnaire and published guide")
    review.add_argument("forms", nargs="+", help="Existing repository-relative YAML form paths")
    review.add_argument("--query", action="append", default=[], help="Search phrase or promise to assess against fields")
    rebuild = subparsers.add_parser("rebuild", help="Validate YAML, regenerate selected outputs, and review the result")
    rebuild.add_argument("forms", nargs="+", help="Existing repository-relative YAML form paths")
    rebuild.add_argument("--full-check", action="store_true", help="Also run npm run verify after targeted regeneration")
    args = parser.parse_args()
    try:
        normalized = tuple(repository_form_path(raw)[0] for raw in args.forms)
        if len(set(normalized)) != len(normalized):
            parser.error("each form path may be supplied only once")
        ok = run_review(normalized, args.query) if args.command == "review" else run_rebuild(normalized, args.full_check)
    except (OSError, ValueError, KeyError, yaml.YAMLError) as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1
    return 0 if ok else 1


if __name__ == "__main__":
    raise SystemExit(main())
