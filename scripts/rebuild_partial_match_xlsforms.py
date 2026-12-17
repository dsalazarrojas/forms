#!/usr/bin/env python3
"""Reusable YAML-to-XLSForm compiler helpers for form_guide_workflow.py.

The YAML files are the authored source. This script emits their XLSForm
workbooks with the same compatibility layer used for the curated top 20, then
uses the local pyxform xls2xform executable to verify each workbook.
"""

from __future__ import annotations

import subprocess
import sys
import tempfile
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

import yaml
from openpyxl.styles import Alignment

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "scripts"))
import rebuild_top_20_xlsforms as base  # noqa: E402
from forms_index_io import load_index, write_index  # noqa: E402
from rebuild_forms_index_help import make_help_snippet  # noqa: E402
import build_catalog  # noqa: E402

FORM_PATHS = (
    "incident_report_forms/033_chemical_spill_report_form--incident_report_forms.yaml",
    "rsvp_forms/008_alumni_sports_event_rsvp_form--rsvp_forms.yaml",
    "job_application_forms/035_chemist_job_application_form--job_application_forms.yaml",
)
XLS2XFORM = ROOT.parent / "jotformExtract" / ".xlsform_venv" / "bin" / "xls2xform"
ANSWERABLE_TYPES = {"note", "begin_repeat", "end_repeat"}


class TemplateXLSFormGenerator(base.CompatibleXLSFormGenerator):
    """Preserve the YAML's repeat groups and relevant expressions in XLSForm."""

    EXTRA_TYPES = {"begin_repeat": "begin_repeat", "end_repeat": "end_repeat"}

    def type_from_field(self, field: dict[str, Any]) -> str:
        field_type = str(field.get("type", "text"))
        return self.EXTRA_TYPES.get(field_type, super().type_from_field(field))

    def process_field(self, page: dict[str, Any], form_title: str) -> None:
        super().process_field(page, form_title)
        self.survey_data[-1]["relevant"] = page.get("relevant", "") or ""

    def _populate_survey_sheet(self, sheet, survey_data, title):
        super()._populate_survey_sheet(sheet, survey_data, title)
        sheet.cell(row=1, column=6, value="relevant")
        for row_number, row_data in enumerate(survey_data, start=2):
            sheet.cell(row=row_number, column=6, value=row_data.get("relevant", ""))
        sheet.column_dimensions["F"].width = 48
        sheet.freeze_panes = "A2"
        sheet.auto_filter.ref = sheet.dimensions
        for row in sheet.iter_rows(min_row=2):
            for cell in row:
                cell.alignment = Alignment(vertical="top", wrap_text=True)


def validate_yaml(schema: dict[str, Any], path: Path) -> list[dict[str, Any]]:
    pages = schema.get("inputSchema", {}).get("properties", {}).get("pages")
    if not isinstance(pages, list) or not pages:
        raise ValueError(f"No inputSchema pages in {path}")
    names = [page.get("name") for page in pages]
    if any(not name or not str(name).replace("_", "").isalnum() or not str(name)[0].islower() for name in names):
        raise ValueError(f"Invalid XLSForm field name in {path}")
    if len(names) != len(set(names)):
        raise ValueError(f"Duplicate XLSForm field name in {path}")
    repeat_depth = 0
    for page in pages:
        field_type = page.get("type", "text")
        if field_type in ("select_one", "select_multiple") and not page.get("options"):
            raise ValueError(f"Select field has no options: {page.get('name')} in {path}")
        if field_type == "begin_repeat":
            repeat_depth += 1
        elif field_type == "end_repeat":
            repeat_depth -= 1
            if repeat_depth < 0:
                raise ValueError(f"Unmatched end_repeat in {path}")
    if repeat_depth:
        raise ValueError(f"Unmatched begin_repeat in {path}")
    return pages


def validate_workbook_parity(xlsx_path: Path, pages: list[dict[str, Any]]) -> None:
    """Fail if an existing XLSForm is valid XML but has drifted from its YAML."""
    workbook = base.load_workbook(xlsx_path, data_only=False)
    if "survey" not in workbook.sheetnames:
        raise ValueError(f"Missing survey sheet in {xlsx_path}")
    rows = list(workbook["survey"].iter_rows(min_row=2, values_only=True))
    if len(rows) != len(pages) + 2:
        raise ValueError(f"YAML/XLSForm row count mismatch in {xlsx_path}: {len(rows) - 2} != {len(pages)}")
    for page, row in zip(pages, rows[2:]):
        raw_type = page.get("type", "text")
        expected_type = TemplateXLSFormGenerator.EXTRA_TYPES.get(
            raw_type,
            base.UPSTREAM_MODULE.TYPE_MAPPING.get(raw_type, "text"),
        )
        if expected_type in ("select_one", "select_multiple"):
            expected_type += f" {page['name']}_choices"
        expected = (
            expected_type,
            page["name"],
            page.get("label", page["name"]),
            page.get("hint", ""),
            "yes" if page.get("required") else "no",
        )
        if tuple(row[:5]) != expected:
            raise ValueError(f"YAML/XLSForm mismatch for {page['name']} in {xlsx_path}: {row[:5]} != {expected}")
        actual_relevant = row[5] if len(row) > 5 and row[5] else ""
        if actual_relevant != (page.get("relevant") or ""):
            raise ValueError(f"YAML/XLSForm relevant mismatch for {page['name']} in {xlsx_path}")
    select_pages = [page for page in pages if page.get("type") in ("select_one", "select_multiple")]
    if select_pages and "choices" not in workbook.sheetnames:
        raise ValueError(f"Missing choices sheet in {xlsx_path}")
    expected_choices: list[tuple[str, str, str]] = []
    for page in select_pages:
        seen: dict[str, int] = {}
        for option in page.get("options") or []:
            label = str(option)
            choice_name = base.machine_name(label)
            seen[choice_name] = seen.get(choice_name, 0) + 1
            if seen[choice_name] > 1:
                choice_name = f"{choice_name}_{seen[choice_name]}"
            expected_choices.append((f"{page['name']}_choices", choice_name, label))
    actual_choices = []
    if "choices" in workbook.sheetnames:
        actual_choices = [tuple(row[:3]) for row in workbook["choices"].iter_rows(min_row=2, values_only=True)]
    if actual_choices != expected_choices:
        raise ValueError(f"YAML/XLSForm choices mismatch in {xlsx_path}")


def rebuild_and_validate(
    form_paths: tuple[str, ...] = FORM_PATHS,
    *,
    output_dir: Path = ROOT,
    sync_index: bool = False,
) -> None:
    if not XLS2XFORM.exists():
        raise SystemExit(f"Missing local XLSForm validator: {XLS2XFORM}")
    with tempfile.TemporaryDirectory(prefix="gic-partial-match-") as temp_dir:
        temp_root = Path(temp_dir)
        for relative_path in form_paths:
            yaml_path = ROOT / relative_path
            schema = yaml.safe_load(yaml_path.read_text(encoding="utf-8"))
            pages = validate_yaml(schema, yaml_path)
            title = schema["inputSchema"]["properties"].get("title", yaml_path.stem)
            generator = TemplateXLSFormGenerator(yaml_path.stem)
            workbook_data = generator.yaml_to_xlsform_from_data(schema, form_title=title)
            xlsx_path = (output_dir / relative_path).with_suffix(".xlsx")
            xlsx_path.parent.mkdir(parents=True, exist_ok=True)
            generator.create_xlsx(workbook_data, str(xlsx_path))

            xml_path = temp_root / f"{yaml_path.stem}.xml"
            result = subprocess.run(
                [str(XLS2XFORM), str(xlsx_path), str(xml_path)],
                capture_output=True,
                text=True,
            )
            if result.returncode:
                raise RuntimeError(f"xls2xform failed for {xlsx_path}:\n{result.stdout}\n{result.stderr}")

            workbook = base.load_workbook(xlsx_path, data_only=False)
            rows = list(workbook["survey"].iter_rows(min_row=2, values_only=True))
            if len(rows) != len(pages) + 2:
                raise ValueError(f"YAML/XLSForm row count mismatch in {xlsx_path}")
            for page, row in zip(pages, rows[2:]):
                raw_type = page.get("type", "text")
                expected_type = TemplateXLSFormGenerator.EXTRA_TYPES.get(
                    raw_type,
                    base.UPSTREAM_MODULE.TYPE_MAPPING.get(raw_type, "text"),
                )
                if expected_type in ("select_one", "select_multiple"):
                    expected_type += f" {page['name']}_choices"
                if row[0] != expected_type or row[1] != page["name"] or (row[5] or "") != (page.get("relevant") or ""):
                    raise ValueError(f"YAML/XLSForm mismatch for {page['name']} in {xlsx_path}: {row}")
            validate_workbook_parity(xlsx_path, pages)
            print(f"PASS {relative_path}: YAML fields={len(pages)}, xls2xform XML valid")

    if sync_index:
        refresh_index_records(form_paths)


def refresh_index_records(form_paths: tuple[str, ...] = FORM_PATHS) -> None:
    """Sync metadata derived from these YAML/help sources into generated indexes."""
    index = load_index(ROOT)
    by_path = {form.get("filePath"): form for form in index.get("forms", [])}
    for relative_path in form_paths:
        yaml_path = ROOT / relative_path
        form = by_path.get(relative_path)
        if form is None:
            raise KeyError(f"Missing forms-index record for {relative_path}")
        schema = yaml.safe_load(yaml_path.read_text(encoding="utf-8"))
        properties = schema["inputSchema"]["properties"]
        pages = properties["pages"]
        answerable = [page for page in pages if page.get("type", "text") not in ANSWERABLE_TYPES]
        form["title"] = properties.get("title", form.get("title", yaml_path.stem))
        form["questionCount"] = len(answerable)
        form["questionTypes"] = sorted({page.get("type", "text") for page in answerable})
        form["hasXlsForm"] = yaml_path.with_suffix(".xlsx").exists()
        help_path = yaml_path.with_suffix(".help.md")
        form["hasHelp"] = help_path.exists()
        if help_path.exists():
            form["helpSnippet"] = make_help_snippet(help_path)
        else:
            form.pop("helpSnippet", None)
    index["generatedAt"] = datetime.now(timezone.utc).replace(microsecond=0).isoformat().replace("+00:00", "Z")
    write_index(index, ROOT)
    build_catalog.write_outputs(index)


if __name__ == "__main__":
    rebuild_and_validate(FORM_PATHS, sync_index=True)
