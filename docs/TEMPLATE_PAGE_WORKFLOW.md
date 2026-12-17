# Questionnaire and guide change workflow

Use this workflow when a search query, guide claim, or product promise needs a change to an existing questionnaire. It keeps the YAML, XLSForm, help text, guide page, and catalog metadata in sync.

## Pipeline

- The form's YAML is the authored questionnaire source.
- `scripts/form_guide_workflow.py` uses `scripts/rebuild_partial_match_xlsforms.py` and the compatible generator in `scripts/rebuild_top_20_xlsforms.py` to produce an XLSForm workbook from YAML. The generator is backed by the sibling `jotformExtract/tools/generate_xlsform_from_inputschema.py` implementation.
- The local `jotformExtract/.xlsform_venv/bin/xls2xform` converts the workbook to XML for ODK/XLSForm validation.
- The `.help.md` file is authored guide copy. `scripts/generate_static_seo.py` reads it and the YAML to generate the published guide HTML.
- The workflow updates the selected forms' full-index records and regenerates dependent catalog/stats and quality/featured artifacts. It then regenerates only the selected guide pages. It does not rebuild the static guide listing, category pages, or sitemap.
- No Cloudflare Worker is involved in the questionnaire, workbook, or guide generation path.

## Review before editing

Run `review` for each existing indexed YAML form. Include the search phrase or other promise being evaluated:

```bash
python3 scripts/form_guide_workflow.py review \
  incident_report_forms/033_chemical_spill_report_form--incident_report_forms.yaml \
  --query "spill response report form app oil and gas offline"
```

The report lists actual YAML labels, types, select options, required and conditional fields, repeat groups, current guide title/H1/description/first-screen text, help purpose, field-label coverage, URL/sitemap membership, and technical validation results. It validates the committed workbook and a fresh YAML-to-XLSForm build without changing repository files.

Read the report and record a human verdict:

- **Match:** fields and behavior support the promise.
- **Partial:** some promised capabilities are present; list the evidence and missing fields.
- **Mismatch:** the questionnaire does not support the promise; add appropriate fields/logic or retitle the guide honestly.

Do not use a matching title as evidence that the questionnaire matches. Check field options, required settings, relevant expressions, repeat boundaries, and the respondent's workflow. The script checks structure and field-label coverage; it cannot decide whether the form is substantively fit for a query or a regulated process.

## Make changes

Edit the YAML questionnaire and `.help.md` source. Update SEO title, description, H1, and intro overrides in `scripts/generate_static_seo.py` when the guide needs them. Keep claims tied to fields that exist, including offline or audience claims. Do not hand-edit generated XLSX workbooks, guide HTML, or catalog artifacts.

For an oil-and-gas spill report, for example, review whether the form has a quantity unit and operation-specific fields and whether non-oil operations skip those questions. For an event registration form, review the schedule, roster, payment tracking, and privacy boundaries. Include the query in the review command so the evidence packet is tied to the intended promise.

## Rebuild selected outputs

After source edits, regenerate and validate only the affected forms and guides:

```bash
python3 scripts/form_guide_workflow.py rebuild \
  incident_report_forms/033_chemical_spill_report_form--incident_report_forms.yaml \
  --full-check
```

Pass multiple existing YAML paths to update several questionnaires in one run. `rebuild` runs the YAML verifier, creates XLSForm workbooks, validates generated XML and YAML/workbook field, choice, and relevance parity, updates selected metadata, regenerates selected guide HTML, refreshes quality artifacts, checks that the sitemap bytes did not change, and prints the review report again. `--full-check` additionally runs `npm run verify` (tests, quality audit check, and sitemap freeze check).

If the final report shows missing guide field labels, failed XML conversion, failed parity, or a sitemap URL problem, fix the source or generator and rerun. Then record the final match/partial/mismatch verdict and field evidence in the PR description.

## Pull request checklist

- Create a feature branch and target `main` with a PR; do not push to `main` or merge it.
- State the pipeline and local commands in the PR body.
- For each form, report the relevance verdict before and after with specific present/missing fields.
- Include guide URL and old-to-new title when changed; do not change existing URLs.
- Keep the 470-URL sitemap freeze, GA-free setup, and absence of a Cloudflare beacon snippet intact.
- Include YAML verifier, XLSForm/XML, and `npm run verify` results.
- Treat measurement as pending until the change is merged and the dashboard's measurement action is marked.
