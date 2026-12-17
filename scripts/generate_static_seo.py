#!/usr/bin/env python3
from __future__ import annotations

import argparse
import html
import json
import math
import os
import re
import sys
from collections import Counter, defaultdict
from datetime import date
from pathlib import Path
from urllib.parse import quote

try:
    import yaml
except ImportError:  # pragma: no cover - PyYAML is required for question lists
    yaml = None


ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(Path(__file__).resolve().parent))
from forms_index_io import load_index  # noqa: E402
GUIDES_DIR = ROOT / "guides"
CATEGORIES_DIR = ROOT / "categories"
SITE_URL = "https://forms.gic.mx"
GIC_MX_URL = "https://gic.mx/?utm_source=forms_gic_mx&utm_medium=guide&utm_campaign=xlsform_offline"
GICCOLLECT_URL = "https://apps.apple.com/us/app/gic-collect/id1485932698"
TODAY = date.today().isoformat()

# Same shape as index.html's policy, plus the Cloudflare Web Analytics beacon hosts.
GUIDE_CSP = (
    "default-src 'self'; "
    "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com; "
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
    "font-src 'self' https://fonts.gstatic.com; "
    "img-src 'self' data: https:; "
    "connect-src 'self' https://cloudflareinsights.com https://f.gic.mx; "
    "frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'"
)

# Guide CTA clicks are counted server-side via POST https://f.gic.mx/e
# (count only: no per-user or per-guide identifiers, no cookies).
GUIDE_CTA_TRACK_SCRIPT = """
  <script>
  document.addEventListener('click', function (event) {
    var link = event.target && event.target.closest ? event.target.closest('[data-cta]') : null;
    if (!link || !navigator.sendBeacon) return;
    try {
      var payload = JSON.stringify({ site: 'forms', event: 'guide_cta_click' });
      navigator.sendBeacon('https://f.gic.mx/e', new Blob([payload], { type: 'text/plain;charset=UTF-8' }));
    } catch (_) {}
  }, { passive: true });
  </script>"""

# Search Console landing-page overrides for existing submitted guide URLs.
# Keep these keyed by source form path so regeneration never changes the URL set.
GUIDE_SEO_OVERRIDES = {
    "rsvp_forms/008_alumni_sports_event_rsvp_form--rsvp_forms.yaml": {
        "title": "Alumni Sports Event Registration Form | Free",
        "h1": "Alumni Sports Event Registration Form",
        "faq_title": "Alumni Sports Event Registration Form",
        "description": "Free alumni sports event registration form for schedules, rosters, RSVPs, guests, and payments without card data. XLSForm works offline with ODK or Kobo.",
        "intro": "Free alumni sports event registration form for reunion organizers. It collects the event schedule, RSVP, a repeatable player roster, guests, and payment amount, method, and status without card data. Use the XLSForm for offline collection in ODK- or Kobo-compatible apps.",
    },
    "incident_report_forms/033_chemical_spill_report_form--incident_report_forms.yaml": {
        "title": "Oil and Gas Spill Response Report Form | Free",
        "h1": "Oil and Gas Spill Response Report Form",
        "faq_title": "Oil and Gas Spill Response Report Form",
        "description": "Free oil and gas spill response report form: capture asset, equipment, status, quantity, unit, containment, and notices. Use its XLSForm offline in ODK or Kobo.",
        "intro": "Free oil and gas spill response report form for operations teams. It captures asset or site type, equipment involved, operational status, spill details, quantity and unit, containment, cleanup, and regulatory notification details. Other facilities can select Other operation and skip oil-and-gas fields. Export the XLSForm for offline collection in Kobo or ODK-compatible apps.",
    },
    "job_application_forms/035_chemist_job_application_form--job_application_forms.yaml": {
        "title": "Chemist Job Application Form Template | Free",
        "h1": "Chemist Job Application Form Template",
        "faq_title": "Chemist Job Application Form",
        "description": "Free chemist job application form for lab hiring: collect education, specialties, lab experience, certifications and safety training. Use XLSForm offline.",
        "intro": "Free chemist job application form template for employers hiring laboratory chemists. It collects education, chemistry specialties, lab and instrument experience, certifications, safety training and references.",
    },
}

# Add contextual links from already-indexed guides to the matching target guide.
# Values are (target URL, descriptive anchor text); no new pages are created.
GUIDE_CROSS_LINKS = {
    "guides/007-alumni-reunion-registration-form-event-registration-forms.html": [
        ("/guides/008-alumni-sports-event-rsvp-form-rsvp-forms.html", "alumni sports event RSVP form"),
    ],
    "guides/003-alumni-information-form-alumni-forms.html": [
        ("/guides/008-alumni-sports-event-rsvp-form-rsvp-forms.html", "RSVP for an alumni sports event"),
    ],
    "guides/004-alumni-membership-registration-form-student-registration-forms.html": [
        ("/guides/008-alumni-sports-event-rsvp-form-rsvp-forms.html", "alumni sports event registration template"),
    ],
    "guides/010-bus-accident-incident-form-transportation-incident-forms.html": [
        ("/guides/033-chemical-spill-report-form-incident-report-forms.html", "chemical spill response report form"),
    ],
    "guides/024-drill-site-visitor-induction-safety-form-real-estate-forms.html": [
        ("/guides/033-chemical-spill-report-form-incident-report-forms.html", "spill incident and cleanup report template"),
    ],
    "guides/011-safety-standards-verification-form-administrative-forms.html": [
        ("/guides/033-chemical-spill-report-form-incident-report-forms.html", "oil, fuel, and chemical spill report form"),
    ],
    "guides/017-biotechnology-sector-job-application-form-employment-forms.html": [
        ("/guides/035-chemist-job-application-form-job-application-forms.html", "chemist job application form template"),
    ],
    "guides/019-fintech-role-aptitude-exam-job-application-forms.html": [
        ("/guides/035-chemist-job-application-form-job-application-forms.html", "job application form for chemists"),
    ],
    "guides/049-city-hall-job-application-form-job-application-forms.html": [
        ("/guides/035-chemist-job-application-form-job-application-forms.html", "chemist application form for laboratory hiring"),
    ],
}

MAX_GUIDES = 400
MAX_PER_CATEGORY = 8
MIN_CATEGORY_GUIDES = 3
GUIDES_PER_PAGE = 50


def slugify(value: str) -> str:
    value = value.lower()
    value = re.sub(r"[^a-z0-9]+", "-", value)
    value = re.sub(r"-{2,}", "-", value).strip("-")
    return value or "form-guide"


def humanize_category(value: str) -> str:
    return re.sub(r"\s+", " ", value.replace("_", " ")).strip().title()


def clean_title(value: str) -> str:
    value = (value or "").replace("_", " ").strip()
    value = re.sub(r"\s+", " ", value)
    return value


def quality_title(value: str) -> bool:
    if not value:
        return False
    if "_" in value:
        return False
    if len(value) < 8:
        return False
    first = value[0]
    if first.isalpha() and not first.isupper():
        return False
    return True


def strip_markdown(text: str) -> str:
    text = re.sub(r"<thinking>[\s\S]*?</thinking>", " ", text, flags=re.I)
    text = re.sub(r"`{1,3}([^`]*)`{1,3}", r"\1", text)
    text = re.sub(r"!\[[^\]]*\]\([^)]+\)", " ", text)
    text = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", text)
    # Keep paragraph boundaries around headings. ``\s`` also matches newlines,
    # which previously merged text such as "Purpose" into the next section.
    text = re.sub(r"^[ \t]{0,3}#{1,6}[ \t]*", "", text, flags=re.M)
    text = re.sub(r"^\s*[-*+]\s+", "", text, flags=re.M)
    text = re.sub(r"^\s*\d+\.\s+", "", text, flags=re.M)
    text = re.sub(r"\*\*(.*?)\*\*", r"\1", text)
    text = re.sub(r"\*(.*?)\*", r"\1", text)
    text = re.sub(r"_{1,2}(.*?)_{1,2}", r"\1", text)
    text = text.replace("\t", " ")
    text = re.sub(r"\r\n?", "\n", text)
    text = re.sub(r"\n{2,}", "\n\n", text)
    return text.strip()


def compress_text(text: str, max_sentences: int = 3, max_chars: int = 320) -> str:
    text = re.sub(r"\s+", " ", text).strip()
    if not text:
        return ""
    sentences = re.split(r"(?<=[.!?])\s+", text)
    chosen = []
    total = 0
    for sentence in sentences:
        sentence = sentence.strip()
        if not sentence:
            continue
        if total and total + len(sentence) + 1 > max_chars:
            break
        chosen.append(sentence)
        total += len(sentence) + 1
        if len(chosen) >= max_sentences:
            break
    if chosen:
        return " ".join(chosen)
    return text[: max_chars - 1].rstrip(" ,;:") + "..."


def looks_overly_programmatic(text: str) -> bool:
    low = text.lower()
    flags = (
        "help guide purpose",
        "how to complete this form",
        "field-by-field explanation",
        "to complete this form",
        "this help guide",
        "let's first analyze",
    )
    return any(flag in low for flag in flags)


def extract_paragraphs(help_path: Path, fallback: str) -> list[str]:
    text = fallback or ""
    if help_path.exists():
        text = help_path.read_text(encoding="utf-8", errors="ignore")
    text = strip_markdown(text)
    parts = [re.sub(r"\s+", " ", part).strip() for part in re.split(r"\n\n+", text) if part.strip()]
    filtered = []
    banned = (
        "to help me create",
        "let's first analyze",
        "the form appears to be",
        "this help guide assumes",
    )
    for part in parts:
        low = part.lower()
        if any(token in low for token in banned):
            continue
        if len(part) < 60:
            continue
        filtered.append(compress_text(part))
        if len(filtered) == 3:
            break
    if filtered:
        return filtered
    if fallback:
        return [compress_text(fallback)]
    return []


def build_default_paragraphs(title: str, category_label: str, qcount: int, question_types: str) -> list[str]:
    return [
        (
            f"{title} is a reusable {category_label.lower()} template with {qcount} fields. "
            "Use it as a starting point when you need a structured workflow rather than building a form from scratch."
        ),
        (
            f"The current schema includes field types such as {question_types}. "
            "Review labels, required fields, and any organization-specific wording before publishing."
        ),
        (
            "This template is most useful when you need a draft that can be adapted quickly, "
            "tested in the live preview, and exported to your preferred collection workflow."
        ),
    ]


TYPE_LABELS = {
    "text": "Short text",
    "integer": "Whole number",
    "decimal": "Decimal number",
    "number": "Number",
    "email": "Email address",
    "date": "Date",
    "time": "Time",
    "datetime": "Date and time",
    "select_one": "Pick one",
    "select_multiple": "Pick several",
    "rating": "Rating",
    "note": "Note",
    "file": "File upload",
    "image": "Photo",
    "audio": "Audio recording",
    "video": "Video",
    "signature": "Signature",
    "geopoint": "GPS location",
    "geoshape": "Map area (GPS shape)",
    "geotrace": "GPS trace (line)",
    "trigger": "Acknowledgement",
    "payment": "Payment",
    "checkbox": "Checkbox",
}

# Rough seconds a person needs per answer, by question type.
TYPE_SECONDS = {
    "text": 25, "integer": 12, "decimal": 12, "number": 12, "email": 15,
    "date": 10, "time": 10, "datetime": 15, "select_one": 8, "select_multiple": 15,
    "rating": 6, "note": 0, "file": 30, "image": 30, "audio": 30, "video": 45,
    "signature": 20, "geopoint": 15, "geoshape": 40, "geotrace": 40, "trigger": 3,
    "payment": 40, "checkbox": 5,
}

OPTIONS_COLLAPSE_AT = 8
GENERIC_LABEL_TOKENS = {
    "name", "email", "phone", "telephone", "mobile", "address", "date", "time", "signature",
    "comment", "comments", "notes", "note", "title", "department", "consent", "id", "city",
    "state", "zip", "country", "first", "last", "age", "gender", "other", "report", "description",
    "details", "summary", "reference", "number",
}
QUESTION_STARTERS = ("is ", "are ", "do ", "does ", "have ", "has ", "was ", "were ", "did ", "please ",
                     "reporter", "contact", "your ", "date of", "time of", "describe", "list ", "additional")


def type_label(qtype: str) -> str:
    qtype = str(qtype or "text").strip().lower()
    return TYPE_LABELS.get(qtype, qtype.replace("_", " ").capitalize() or "Short text")


def _option_text(option) -> str:
    if isinstance(option, dict):
        for key in ("label", "name", "value", "text"):
            if option.get(key) not in (None, ""):
                return str(option[key]).strip()
        return ""
    return str(option).strip() if option is not None else ""


def _is_required(value) -> bool:
    if isinstance(value, str):
        return value.strip().lower() in {"true", "yes", "1"}
    return bool(value)


def _normalize_questions(raw) -> list[dict] | None:
    if not isinstance(raw, list):
        return None
    items: list[dict] = []
    for entry in raw:
        if not isinstance(entry, dict):
            continue
        label = re.sub(r"\s+", " ", str(entry.get("label") or entry.get("text") or entry.get("name") or "")).strip()
        if not label:
            continue
        qtype = str(entry.get("type") or "text").strip().lower()
        hint = re.sub(r"\s+", " ", str(entry.get("hint") or entry.get("help") or "")).strip()
        options = [o for o in (_option_text(o) for o in (entry.get("options") or entry.get("choices") or [])) if o]
        items.append({
            "label": label,
            "type": qtype,
            "hint": hint,
            "options": options,
            "required": _is_required(entry.get("required")),
        })
    return items


def parse_questions(yaml_text: str) -> list[dict] | None:
    """Return the ordered question list, or None when the YAML cannot be parsed
    or does not match either known template shape."""
    if yaml is None:
        return None
    loader = getattr(yaml, "CSafeLoader", yaml.SafeLoader)
    try:
        data = yaml.load(yaml_text, Loader=loader)
    except Exception:
        return None
    raw = None
    if isinstance(data, dict):
        schema = data.get("inputSchema")
        if isinstance(schema, dict) and isinstance(schema.get("properties"), dict):
            raw = schema["properties"].get("pages")
        if raw is None:
            raw = data.get("questions")
    elif isinstance(data, list):
        raw = data
    items = _normalize_questions(raw)
    return items or None


def load_questions(form_path: str) -> list[dict] | None:
    path = ROOT / form_path
    try:
        text = path.read_text(encoding="utf-8")
    except OSError as exc:
        print(f"[seo] cannot read {form_path}: {exc}", file=sys.stderr)
        return None
    items = parse_questions(text)
    if items is None:
        print(f"[seo] question list skipped (unparseable or unknown shape): {form_path}", file=sys.stderr)
    return items


def answerable(items: list[dict]) -> list[dict]:
    return [q for q in items if q["type"] not in ("note", "begin_repeat", "end_repeat")]


def estimate_time(items: list[dict]) -> str:
    seconds = sum(TYPE_SECONDS.get(q["type"], 15) for q in items)
    if seconds < 60:
        return "under a minute"
    minutes = max(1, int(round(seconds / 60)))
    return f"about {minutes} minute" + ("" if minutes == 1 else "s")


def _short_label(label: str) -> str:
    label = re.sub(r"\([^)]*\)", "", label)
    label = re.sub(r"[?:]+$", "", label).strip()
    words = []
    for word in label.split():
        words.append(word if any(c.isupper() for c in word[1:]) else word.lower())
    return " ".join(words)


def topic_labels(items: list[dict], limit: int = 8) -> list[str]:
    """Distinctive field names for descriptions: skip generic contact/date fields."""
    candidates = []
    for q in answerable(items):
        raw = re.sub(r"\([^)]*\)", "", q["label"]).strip()
        if not raw or len(raw) > 30 or raw.lower().startswith(QUESTION_STARTERS):
            continue
        tokens = re.findall(r"[a-z]+", raw.lower())
        if len(tokens) <= 3 and any(t in GENERIC_LABEL_TOKENS for t in tokens):
            continue
        short = _short_label(raw)
        if short and short not in candidates:
            candidates.append(short)
    if len(candidates) <= limit:
        return candidates
    step = len(candidates) / limit
    return [candidates[int(i * step)] for i in range(limit)]


def build_title(name: str) -> str:
    for template in (
        "Free {n} Template | Edit & Publish Online",
        "Free {n} Template | Edit & Publish",
        "Free {n} Template | GIC Forms",
        "Free {n} Template",
        "{n} Template",
    ):
        candidate = template.format(n=name)
        if len(candidate) <= 60:
            return candidate
    return f"Free {name} Template"


def build_description(name: str, count: int, labels: list[str], has_xlsx: bool) -> str:
    limit = 155
    if count:
        head = f"Free {name} with {count} questions"
    else:
        head = f"Free {name} template"
    tails = [
        "Publish a shareable link, deploy to Cloudflare, or download XLSForm for offline use." if has_xlsx
        else "Publish a shareable link or deploy to Cloudflare.",
        "Share online, deploy to Cloudflare, or use offline." if has_xlsx else "Publish online or deploy to Cloudflare.",
        "Publish online or use offline." if has_xlsx else "Publish online free.",
    ]
    best = None
    for tail in tails:
        chosen: list[str] = []
        for label in labels:
            trial = ": " + ", ".join(chosen + [label]) + "."
            if len(head + trial + " " + tail) <= limit:
                chosen.append(label)
            else:
                break
        text = head + (": " + ", ".join(chosen) + "." if chosen else ".") + " " + tail
        if len(text) <= limit and (len(chosen) >= 3 or not labels):
            return text
        if len(text) <= limit and best is None:
            best = text
    if best:
        return best
    return (head + ". " + tails[-1])[:limit].rstrip()


def meta_description(form: dict, category_label: str, items: list[dict] | None = None, has_xlsx: bool = True) -> str:
    title = clean_title(form.get("title", "Untitled Form"))
    if items:
        return build_description(title, len(answerable(items)), topic_labels(items), has_xlsx)
    qcount = int(form.get("questionCount") or 0)
    return build_description(title, qcount, [], has_xlsx)


def build_intro(title: str, paragraphs: list[str], category_label: str, items: list[dict] | None, count: int) -> str:
    """One task-focused sentence: prefer the hand-written purpose line from the help guide."""
    if paragraphs:
        first = re.sub(r"^(Purpose|Overview|About)\s+(?=[A-Z])", "", paragraphs[0]).strip()
        sentence = re.split(r"(?<=[.!?])\s+", first)[0].strip()
        if 40 <= len(sentence) <= 240 and not looks_overly_programmatic(sentence):
            return sentence if sentence[-1] in ".!?" else sentence + "."
    labels = topic_labels(items or [], 4)
    covers = f" covering {', '.join(labels)}" if len(labels) >= 2 else ""
    return (
        f"Use this {category_label.lower()} template when you need a ready-made form{covers} "
        "instead of building one from scratch."
    )


def related_forms(form: dict, siblings: list[dict], limit: int = 5) -> list[dict]:
    ordered = sorted(siblings, key=lambda f: clean_title(f["title"]).lower())
    ids = [f["id"] for f in ordered]
    if form["id"] not in ids:
        return ordered[:limit]
    start = ids.index(form["id"])
    rotated = ordered[start + 1:] + ordered[:start]
    return rotated[:limit]


def render_option_list(options: list[str]) -> str:
    if not options:
        return ""
    if len(options) > OPTIONS_COLLAPSE_AT:
        items = "".join(f"<li>{html.escape(o)}</li>" for o in options)
        return (
            f'<details class="opts"><summary>{len(options)} options</summary>'
            f'<ul class="opt-list">{items}</ul></details>'
        )
    return '<p class="q-opts"><span class="q-opts-label">Options:</span> ' + " &middot; ".join(html.escape(o) for o in options) + "</p>"


def render_question_list(items: list[dict]) -> str:
    parts: list[str] = []
    open_list = False
    number = 0
    for q in items:
        if q["type"] in ("note", "begin_repeat"):
            if open_list:
                parts.append("</ol>")
                open_list = False
            parts.append(f'<h3 class="q-section">{html.escape(q["label"])}</h3>')
            if q["hint"]:
                parts.append(f'<p class="q-hint">{html.escape(q["hint"])}</p>')
            continue
        if q["type"] == "end_repeat":
            if open_list:
                parts.append("</ol>")
                open_list = False
            continue
        if not open_list:
            parts.append(f'<ol class="qlist" start="{number + 1}">')
            open_list = True
        number += 1
        required = '<span class="req">Required</span>' if q["required"] else '<span class="opt">Optional</span>'
        hint = f'<p class="q-hint">{html.escape(q["hint"])}</p>' if q["hint"] else ""
        parts.append(
            f'<li><div class="q-head"><span class="q-label">{html.escape(q["label"])}</span> '
            f'<span class="q-type">{html.escape(type_label(q["type"]))}</span> {required}</div>'
            f'{hint}{render_option_list(q["options"])}</li>'
        )
    if open_list:
        parts.append("</ol>")
    return "\n".join(parts)


def build_faq(title: str, has_xlsx: bool) -> list[tuple[str, str]]:
    offline = (
        "Yes. Download the XLSForm (.xlsx), import it into KoboToolbox or ODK Central, and collect data "
        "offline on iPhone or iPad with GicCollect (gic.mx) or on Android with KoboCollect or ODK Collect, "
        "then sync when you are back online. The shareable link and Cloudflare options need an internet connection."
        if has_xlsx else
        "The shareable link and Cloudflare options need an internet connection. No XLSForm file is listed for "
        "this template yet; open it in the editor to export it to KoboToolbox or ONA for offline collection with "
        "GicCollect (iOS) or ODK Collect / KoboCollect (Android)."
    )
    return [
        (
            f"Is the {title} template free?",
            "Yes. You can open, edit and use the template for free, and publishing a shareable link needs no account. "
            "Templates are licensed CC BY 4.0, so you can adapt them for your own use.",
        ),
        (f"Can I use the {title} offline?", offline),
        (
            "Where are the responses stored?",
            "It depends on how you publish. A shareable link hosted by GIC stores responses with GIC, and the form owner "
            "views them from the editor. If you deploy to your own Cloudflare account, responses are stored in a D1 database "
            "in your account and shown on a password-protected /responses page with CSV export. If you export to Tally, "
            "Google Forms or Formbricks, responses are stored by that platform.",
        ),
    ]


def build_guide_body(form: dict, title: str, category_label: str, category_link: str, intro: str,
                     items: list[dict] | None, count: int, has_xlsx: bool, xlsx_path: str,
                     related: list[dict], when_text: str, faq: list[tuple[str, str]],
                     cross_links: list[tuple[str, str]] | None = None) -> str:
    form_path = form["filePath"]
    base = f"/preview.html?form={quote(form_path)}"
    href_use = html.escape(f"{base}&open=publish&src=guide")
    href_preview = html.escape(f"{base}&src=guide")
    href_cf = html.escape(f"{base}&open=cloudflare&src=guide")
    href_export = html.escape(f"{base}&open=export&src=guide")
    raw = "https://raw.githubusercontent.com/dsalazarrojas/forms/main/"
    href_yaml = html.escape(raw + form_path)
    href_gic_mx = html.escape(GIC_MX_URL)
    href_giccollect = html.escape(GICCOLLECT_URL)
    xlsx_link = (
        f'<a data-cta="download_xlsform" href="{html.escape(raw + xlsx_path)}">Download XLSForm</a> '
        '<span class="muted">(offline: GicCollect iOS, KoboCollect, ODK Collect)</span>'
        if has_xlsx else ""
    )
    if items:
        meta = f'<span class="pill">{count} questions</span> <span class="pill">{html.escape(estimate_time(items))} to complete</span> <span class="pill">Free</span>'
    else:
        meta = (f'<span class="pill">{count} questions</span> ' if count else "") + '<span class="pill">Free</span>'

    other = [
        f'<a data-cta="cloudflare" href="{href_cf}">Deploy to your own Cloudflare (free)</a>',
        f'<a data-cta="export" href="{href_export}">Export to Tally, Google Forms or Formbricks</a>',
    ]
    if xlsx_link:
        other.append(xlsx_link)
        other.append(
            f'<a data-cta="giccollect" href="{href_giccollect}" target="_blank" rel="noopener">Collect offline on iOS with GicCollect</a> '
            f'<span class="muted">(<a data-cta="gic_mx" href="{href_gic_mx}" target="_blank" rel="noopener">gic.mx</a>)</span>'
        )
    other.append(f'<a data-cta="download_yaml" href="{href_yaml}">Download YAML</a>')
    other_html = "".join(f"<li>{o}</li>" for o in other)

    if items:
        qsection = f"""
    <section class="card section" id="questions">
      <h2>Questions in this form</h2>
      <p class="small">{count} questions, in the order respondents see them. Edit, remove or add any of them in the editor.</p>
      {render_question_list(items)}
    </section>"""
    else:
        qsection = ""

    steps = f"""
    <section class="card section" id="publish">
      <h2>How to publish it</h2>
      <ol class="steps">
        <li>Click <strong>Use this template free</strong>. The editor opens with the Publish panel ready.</li>
        <li>Change any wording, questions or required fields you want. You can also skip this and publish as is.</li>
        <li>Click <strong>Publish form</strong> to get a shareable link and QR code. No account is needed.</li>
        <li>Open <strong>Responses</strong> in the editor to see submissions and export them as CSV.</li>
      </ol>
      <p><strong>Host it yourself on Cloudflare.</strong> The editor can deploy this form to your own Cloudflare account on the free tier. Responses are stored in a D1 database that you own and are shown on a password-protected /responses page, with CSV export. You need your Cloudflare account ID and an API token with Workers and D1 edit permissions; the token is kept in your browser session only.</p>
      {f'<p><strong>Collect offline (iOS &amp; Android).</strong> Download the XLSForm (.xlsx), load it into KoboToolbox or ODK Central, and collect offline on iPhone or iPad with <a data-cta="giccollect" href="{href_giccollect}" target="_blank" rel="noopener">GicCollect</a> (<a data-cta="gic_mx" href="{href_gic_mx}" target="_blank" rel="noopener">gic.mx</a>) or on Android with KoboCollect or ODK Collect. Responses sync when you are back online.</p>' if has_xlsx else ""}
    </section>"""

    related_html = ""
    if related:
        links = "".join(
            f'<li><a href="{html.escape(r["guideUrl"])}">{html.escape(clean_title(r["title"]))}</a>'
            f' <span class="muted small">{int(r.get("questionCount") or 0)} fields</span></li>'
            for r in related
        )
        related_html = f"""
      <article class="card">
        <h2>Related {html.escape(category_label.lower())} templates</h2>
        <ul class="list">{links}</ul>
        <p class="small"><a href="{category_link}">All {html.escape(category_label.lower())}</a></p>
      </article>"""

    when_html = f"\n      <p>{html.escape(when_text)}</p>" if when_text else ""
    checklist = f"""
      <article class="card">
        <h2>Before you publish</h2>{when_html}
        <ul class="list">
          <li>Replace placeholder organization names, legal wording and contact details.</li>
          <li>Check which questions really need to be required.</li>
          <li>Preview the form and submit a test answer before you share the link.</li>
          <li>Only collect the personal data you need, and tell people how it will be used.</li>
        </ul>
      </article>"""

    faq_html = "".join(
        f"<h3>{html.escape(q)}</h3><p>{html.escape(a)}</p>" for q, a in faq
    )
    cross_links_html = ""
    if cross_links:
        links = "".join(
            f'<li><a href="{html.escape(url)}">{html.escape(anchor)}</a></li>'
            for url, anchor in cross_links
        )
        cross_links_html = f"""
    <section class="card section" aria-labelledby="related-guides-title">
      <h2 id="related-guides-title">Related guides</h2>
      <ul class="list">{links}</ul>
    </section>"""
    return f"""
  <main class="wrap">
    <section class="hero">
      <span class="eyebrow">{html.escape(category_label)} template</span>
      <h1>{html.escape(title)}</h1>
      <p class="lede">{html.escape(intro)}</p>
      <p class="meta">{meta}</p>
      <div class="cta-row">
        <a class="btn btn-primary" data-cta="use_free" href="{href_use}">Use this template free</a>
        <a class="btn btn-secondary" data-cta="preview" href="{href_preview}">Preview the form</a>
      </div>
      <div class="other-ways">
        <p class="small"><strong>Other ways to use it</strong></p>
        <ul class="other-list">{other_html}</ul>
      </div>
    </section>{cross_links_html}{qsection}{steps}
    <section class="section grid grid-2">{checklist}{related_html}
    </section>
    <section class="card section" id="faq">
      <h2>Frequently asked questions</h2>
      {faq_html}
    </section>
  </main>
"""


def category_intro(category_label: str, count: int) -> str:
    return (
        f"Browse curated {category_label.lower()} templates from the GIC Forms library. "
        f"This page highlights {count} stronger examples with clearer titles, help content, and deployment guidance."
    )


def breadcrumb_ld(items: list[tuple[str, str]]) -> str:
    payload = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {"@type": "ListItem", "position": i + 1, "name": name, "item": url}
            for i, (name, url) in enumerate(items)
        ],
    }
    return json.dumps(payload, ensure_ascii=True)


def page_shell(*, title: str, description: str, canonical_path: str, body: str, json_ld: list[str],
               analytics: bool = False, body_end: str = "", body_attrs: str = "") -> str:
    canonical_url = f"{SITE_URL}{canonical_path}"
    scripts = "\n".join(
        f'  <script type="application/ld+json">{payload}</script>' for payload in json_ld
    )
    analytics_head = ""
    if analytics:
        analytics_head = f"""
  <meta http-equiv="Content-Security-Policy" content="{html.escape(GUIDE_CSP)}">"""
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">{analytics_head}
  <title>{html.escape(title)}</title>
  <meta name="description" content="{html.escape(description)}">
  <link rel="canonical" href="{html.escape(canonical_url)}">
  <meta property="og:type" content="website">
  <meta property="og:title" content="{html.escape(title)}">
  <meta property="og:description" content="{html.escape(description)}">
  <meta property="og:url" content="{html.escape(canonical_url)}">
  <meta property="og:site_name" content="GIC Forms">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="{html.escape(title)}">
  <meta name="twitter:description" content="{html.escape(description)}">
  <style>
    :root {{
      --bg: #f8fafc;
      --card: #ffffff;
      --text: #0f172a;
      --muted: #475569;
      --line: #e2e8f0;
      --brand: #ff6b47;
      --navy-dark: #0f1f3d;
      --navy-light: #1e3a6e;
      --navy-light2: #2a4a8a;
      --brand-soft: #fff1e9;
    }}
    * {{ box-sizing: border-box; }}
    body {{
      margin: 0;
      font-family: "Public Sans", "Segoe UI", sans-serif;
      color: var(--text);
      background:
        radial-gradient(circle at top, rgba(255,107,71,.08), transparent 32rem),
        linear-gradient(180deg, #fff, var(--bg));
      line-height: 1.6;
    }}
    a {{ color: var(--brand); text-decoration: none; }}
    a:hover {{ text-decoration: underline; }}
    .wrap {{ max-width: 1100px; margin: 0 auto; padding: 0 1.25rem; }}
    .topbar {{
      position: sticky; top: 0; z-index: 10;
      backdrop-filter: blur(10px);
      background: rgba(255,255,255,.88);
      border-bottom: 1px solid rgba(226,232,240,.9);
    }}
    .topbar-inner {{
      display: flex; align-items: center; justify-content: space-between; gap: 1rem;
      min-height: 4rem;
    }}
    .brand {{
      display: inline-flex; align-items: center; gap: .75rem; font-weight: 800; color: var(--text);
    }}
    .brand-badge {{
      width: 2rem; height: 2rem; border-radius: .75rem; background: var(--brand);
      display: inline-flex; align-items: center; justify-content: center; color: #fff; font-size: 1rem;
    }}
    .nav {{ display: flex; gap: 1rem; flex-wrap: wrap; }}
    .nav a {{ color: var(--muted); font-weight: 600; }}
    .hero {{ padding: 4rem 0 2rem; }}
    .eyebrow {{
      display: inline-flex; align-items: center; gap: .5rem; font-size: .82rem; font-weight: 700;
      color: var(--brand); background: var(--brand-soft); padding: .45rem .8rem; border-radius: 999px;
    }}
    h1 {{ font-size: clamp(2rem, 4vw, 3.5rem); line-height: 1.08; margin: 1rem 0; }}
    h2 {{ font-size: 1.35rem; margin: 0 0 .85rem; }}
    h3 {{ font-size: 1.05rem; margin: 0 0 .65rem; }}
    p, li {{ color: var(--muted); }}
    main {{ padding-bottom: 4rem; }}
    .grid {{ display: grid; gap: 1.25rem; }}
    .grid-2 {{ grid-template-columns: repeat(auto-fit, minmax(270px, 1fr)); }}
    .card {{
      background: var(--card); border: 1px solid var(--line); border-radius: 1.25rem;
      padding: 1.25rem; box-shadow: 0 18px 50px rgba(15, 23, 42, 0.05);
    }}
    .pill {{
      display: inline-block; padding: .22rem .55rem; border-radius: 999px;
      font-size: .78rem; font-weight: 700; background: #f1f5f9; color: #334155;
    }}
    .cta-row {{ display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.25rem; }}
    .btn {{
      display: inline-flex; align-items: center; justify-content: center; gap: .5rem;
      border-radius: .9rem; padding: .85rem 1.05rem; font-weight: 700;
      border: 1px solid transparent;
    }}
    .btn-primary {{ background: var(--brand); color: #fff; }}
    .btn-secondary {{ background: #fff; color: var(--text); border-color: var(--line); }}
    .list {{ margin: 0; padding-left: 1.1rem; }}
    .lede {{ font-size: 1.06rem; max-width: 68ch; }}
    footer {{ border-top: 1px solid var(--line); padding: 2rem 0 3rem; color: var(--muted); }}
    .muted {{ color: var(--muted); }}
    .section {{ margin-top: 1.5rem; }}
    .cards {{ display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; }}
    .small {{ font-size: .92rem; }}
    .pager {{ display: flex; flex-wrap: wrap; gap: .5rem; margin: 2rem 0; }}
    .pager a, .pager span {{
      display: inline-flex; align-items: center; justify-content: center;
      min-width: 2.25rem; height: 2.25rem; padding: 0 .6rem; border-radius: .6rem;
      border: 1px solid var(--line); font-weight: 700;
    }}
    .pager .current {{ background: var(--brand); color: #fff; border-color: var(--brand); }}
    .meta {{ display: flex; flex-wrap: wrap; gap: .5rem; margin: .5rem 0 0; }}
    .other-ways {{ margin-top: 1.25rem; }}
    .other-ways p {{ margin: 0 0 .35rem; }}
    .other-list {{ display: flex; flex-wrap: wrap; gap: .4rem 1.25rem; list-style: none; margin: 0; padding: 0; font-size: .93rem; }}
    .qlist {{ margin: 0 0 1rem; padding-left: 1.6rem; }}
    .qlist > li {{ padding: .55rem 0; border-top: 1px solid var(--line); }}
    .qlist > li:first-child {{ border-top: 0; }}
    .q-head {{ display: flex; flex-wrap: wrap; align-items: baseline; gap: .15rem .6rem; }}
    .q-label {{ font-weight: 700; color: var(--text); }}
    .q-type {{ font-size: .8rem; color: var(--muted); background: #f1f5f9; border-radius: 999px; padding: .05rem .5rem; }}
    .req {{ font-size: .78rem; font-weight: 700; color: var(--brand); }}
    .opt {{ font-size: .78rem; color: #94a3b8; }}
    .q-hint {{ margin: .15rem 0 0; font-size: .9rem; color: #64748b; }}
    .q-opts {{ margin: .25rem 0 0; font-size: .9rem; }}
    .q-opts-label {{ font-weight: 600; }}
    .opts {{ margin-top: .25rem; font-size: .9rem; }}
    .opts summary {{ cursor: pointer; color: var(--brand); font-weight: 600; }}
    .opt-list {{ columns: 2 14rem; margin: .4rem 0 0; padding-left: 1.1rem; }}
    .q-section {{ margin: 1.25rem 0 .25rem; font-size: 1.05rem; color: var(--text); }}
    .steps {{ padding-left: 1.3rem; }}
    .steps li {{ margin-bottom: .35rem; }}
    @media (max-width: 720px) {{
      .topbar-inner {{ align-items: flex-start; padding: .8rem 0; flex-direction: column; }}
      .hero {{ padding-top: 2.5rem; }}
    }}
  </style>
{scripts}
</head>
<body{body_attrs}>
  <header class="topbar">
    <div class="wrap topbar-inner">
      <a class="brand" href="{SITE_URL}/">
        <span class="brand-badge">F</span>
        <span>GIC Forms</span>
      </a>
      <nav class="nav" aria-label="Main">
        <a href="{SITE_URL}/browse.html">Browse</a>
        <a href="{SITE_URL}/guides/">Guides</a>
        <a href="{SITE_URL}/categories/">Categories</a>
        <a href="{SITE_URL}/editorial-methodology.html">Methodology</a>
        <a href="{SITE_URL}/about.html">About</a>
      </nav>
    </div>
  </header>
{body}
  <footer>
    <div class="wrap small">
      <p>GIC Forms publishes YAML form templates, guides, and deployment resources for data collection workflows. Forms are licensed under CC BY 4.0 and code is licensed under MIT.</p>
      <p>Analytics on this site are cookieless and no personal data is collected.</p>
      <p>
        <a href="{SITE_URL}/privacy.html">Privacy</a> |
        <a href="{SITE_URL}/terms.html">Terms</a> |
        <a href="{SITE_URL}/contact.html">Contact</a> |
        <a data-cta="gic_mx" href="{html.escape(GIC_MX_URL)}" target="_blank" rel="noopener">gic.mx (GicCollect iOS)</a> |
        <a href="https://github.com/dsalazarrojas/forms">GitHub</a>
      </p>
    </div>
  </footer>{body_end}
</body>
</html>
"""


def select_guides(forms: list[dict]) -> list[dict]:
    # Once URLs have been submitted, the sitemap is the canonical guide set.
    # Rebuild content and indexes around those exact pages rather than letting
    # later quality-score changes silently replace indexed URLs.
    sitemap_path = ROOT / "sitemap.xml"
    if sitemap_path.exists():
        sitemap = sitemap_path.read_text(encoding="utf-8")
        submitted_slugs = re.findall(r"<loc>https://forms\.gic\.mx/guides/([^/<]+)\.html</loc>", sitemap)
        forms_by_slug = {slugify(form.get("id", "")): form for form in forms}
        submitted = [forms_by_slug[slug] for slug in submitted_slugs if slug in forms_by_slug]
        if submitted:
            return submitted

    selected = []
    per_category: Counter[str] = Counter()

    def score(item: dict) -> tuple:
        title = clean_title(item.get("title", ""))
        snippet = item.get("helpSnippet", "") or ""
        return (
            1 if item.get("hasHelp") else 0,
            1 if quality_title(title) else 0,
            min(int(item.get("questionCount") or 0), 50),
            len(snippet),
            title,
        )

    for form in sorted(forms, key=score, reverse=True):
        category = form.get("category") or "other_forms"
        title = clean_title(form.get("title", ""))
        if not form.get("hasHelp"):
            continue
        if not quality_title(title):
            continue
        qcount = int(form.get("questionCount") or 0)
        if qcount < 4 or qcount > 40:
            continue
        if per_category[category] >= MAX_PER_CATEGORY:
            continue
        per_category[category] += 1
        selected.append(form)
        if len(selected) >= MAX_GUIDES:
            break

    return selected


def write_page(path: Path, html_text: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(html_text, encoding="utf-8")


def render_guide_page(form: dict, items: list[dict] | None, paragraphs: list[str], category_label: str,
                      category_link: str, related: list[dict], has_xlsx: bool) -> tuple[str, str, str]:
    """Return (title_tag, meta_description, page_html) for one guide."""
    form_path = form["filePath"]
    override = GUIDE_SEO_OVERRIDES.get(form_path, {})
    title = override.get("h1") or clean_title(form["title"])
    xlsx_path = form.get("xlsxPath") or ""
    count = len(answerable(items)) if items else int(form.get("questionCount") or 0)
    page_title = override.get("title") or build_title(title)
    description = override.get("description") or meta_description(form, category_label, items, has_xlsx)
    intro = override.get("intro") or build_intro(title, paragraphs, category_label, items, count)
    when_text = ""
    if len(paragraphs) > 2:
        candidate = paragraphs[2]
        if candidate.startswith(("Use ", "When ")) and not looks_overly_programmatic(candidate):
            when_text = candidate
    faq = build_faq(override.get("faq_title") or title, has_xlsx)
    body = build_guide_body(form, title, category_label, category_link, intro, items, count, has_xlsx,
                            xlsx_path, related, when_text, faq,
                            GUIDE_CROSS_LINKS.get(form.get("guideUrl", "").lstrip("/")))
    faq_ld = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
            {"@type": "Question", "name": q, "acceptedAnswer": {"@type": "Answer", "text": a}}
            for q, a in faq
        ],
    }
    work_ld = {
        "@context": "https://schema.org",
        "@type": "CreativeWork",
        "name": title,
        "description": description,
        "url": SITE_URL + form["guideUrl"],
        "inLanguage": form.get("language") or "en",
        "isAccessibleForFree": True,
        "license": "https://creativecommons.org/licenses/by/4.0/",
        "genre": category_label,
    }
    page = page_shell(
        title=page_title,
        description=description,
        canonical_path=form["guideUrl"],
        body=body,
        json_ld=[
            breadcrumb_ld(
                [
                    ("Home", SITE_URL + "/"),
                    ("Guides", SITE_URL + "/guides/"),
                    (title, SITE_URL + form["guideUrl"]),
                ]
            ),
            json.dumps(work_ld, ensure_ascii=True),
            json.dumps(faq_ld, ensure_ascii=True),
        ],
        analytics=True,
        body_end=GUIDE_CTA_TRACK_SCRIPT,
        body_attrs=f' data-form-path="{html.escape(form_path)}"',
    )
    return page_title, description, page


def build_guides(
    forms: list[dict],
    write_guides: bool = True,
    only_form_paths: set[str] | None = None,
) -> tuple[list[dict], dict[str, list[dict]]]:
    selected = select_guides(forms)
    by_category: dict[str, list[dict]] = defaultdict(list)
    category_counts: Counter[str] = Counter(form.get("category") or "other_forms" for form in selected)

    for form in selected:
        slug = slugify(form["id"])
        form["guideSlug"] = slug
        form["guideUrl"] = f"/guides/{slug}.html"
        by_category[form["category"]].append(form)

    stats = {"question_lists": 0, "question_list_skipped": 0}
    guide_pages_written = 0
    for form in selected:
        title = clean_title(form["title"])
        category = form["category"]
        category_label = humanize_category(category)
        form_path = form["filePath"]
        xlsx_path = form.get("xlsxPath") or ""
        has_xlsx = bool(xlsx_path) and (ROOT / xlsx_path).exists()
        help_path = ROOT / form_path.replace(".yaml", ".help.md").replace(".yml", ".help.md")
        paragraphs = extract_paragraphs(help_path, form.get("helpSnippet", ""))
        types = [str(t).replace("_", " ") for t in form.get("questionTypes", [])[:5]]
        question_types = ", ".join(types) if types else "text"
        default_paragraphs = build_default_paragraphs(title, category_label, int(form.get("questionCount") or 0), question_types)
        normalized = []
        for i in range(3):
            paragraph = paragraphs[i] if i < len(paragraphs) else ""
            if not paragraph or looks_overly_programmatic(paragraph):
                paragraph = default_paragraphs[i]
            normalized.append(paragraph)
        paragraphs = normalized if paragraphs else default_paragraphs
        category_link = (
            f"/categories/{slugify(category)}.html"
            if category_counts[category] >= MIN_CATEGORY_GUIDES
            else "/categories/"
        )
        items = load_questions(form_path)
        stats["question_lists" if items else "question_list_skipped"] += 1
        related = related_forms(form, by_category[category])
        _, _, page = render_guide_page(form, items, paragraphs, category_label, category_link, related, has_xlsx)
        if write_guides and (only_form_paths is None or form_path in only_form_paths):
            write_page(GUIDES_DIR / f"{form['guideSlug']}.html", page)
            guide_pages_written += 1

    build_guides.stats = stats  # type: ignore[attr-defined]
    build_guides.pages_written = guide_pages_written  # type: ignore[attr-defined]
    return selected, by_category


def _guide_index_pager(current: int, total_pages: int) -> str:
    def href(n: int) -> str:
        return "/guides/" if n == 1 else f"/guides/page-{n}.html"

    links = []
    if current > 1:
        links.append(f'<a href="{href(current - 1)}">&laquo; Prev</a>')
    for n in range(1, total_pages + 1):
        if n == current:
            links.append(f'<span class="current">{n}</span>')
        else:
            links.append(f'<a href="{href(n)}">{n}</a>')
    if current < total_pages:
        links.append(f'<a href="{href(current + 1)}">Next &raquo;</a>')
    return '<nav class="pager" aria-label="Guide pages">' + "".join(links) + "</nav>"


def build_guide_index(selected: list[dict]) -> None:
    ordered = sorted(selected, key=lambda form: clean_title(form["title"]).lower())
    total_pages = max(1, (len(ordered) + GUIDES_PER_PAGE - 1) // GUIDES_PER_PAGE)

    for page_num in range(1, total_pages + 1):
        chunk = ordered[(page_num - 1) * GUIDES_PER_PAGE : page_num * GUIDES_PER_PAGE]
        cards = []
        for form in chunk:
            title = clean_title(form["title"])
            cat = humanize_category(form["category"])
            cards.append(
                f"""
        <article class="card">
          <p class="pill">{html.escape(cat)}</p>
          <h3>{html.escape(title)}</h3>
          <p>{html.escape(form.get("helpSnippet", "") or f"A curated {cat.lower()} template guide.")}</p>
          <p><a href="{html.escape(form['guideUrl'])}">Read guide</a></p>
        </article>
"""
            )

        pager = _guide_index_pager(page_num, total_pages)
        body = f"""
  <main class="wrap">
    <section class="hero">
      <span class="eyebrow">Curated Guides</span>
      <h1>Template Guides For Stronger Crawlable Content</h1>
      <p class="lede">These guide pages turn selected templates into editorial resources with summaries, review notes, download links, and clearer category context. Showing {len(chunk)} of {len(ordered)} guides &mdash; page {page_num} of {total_pages}.</p>
    </section>
    {pager}
    <section class="cards">
      {''.join(cards)}
    </section>
    {pager}
  </main>
"""
        canonical_path = "/guides/" if page_num == 1 else f"/guides/page-{page_num}.html"
        title = "Template Guides | GIC Forms" if page_num == 1 else f"Template Guides (Page {page_num}) | GIC Forms"
        page = page_shell(
            title=title,
            description="Browse curated form template guides with clearer summaries, live preview links, and download paths.",
            canonical_path=canonical_path,
            body=body,
            json_ld=[breadcrumb_ld([("Home", SITE_URL + "/"), ("Guides", SITE_URL + "/guides/")])],
        )
        filename = "index.html" if page_num == 1 else f"page-{page_num}.html"
        write_page(GUIDES_DIR / filename, page)


def build_categories(by_category: dict[str, list[dict]]) -> list[tuple[str, str]]:
    category_pages = []
    index_cards = []
    for category, forms in sorted(by_category.items(), key=lambda item: (-len(item[1]), item[0])):
        if len(forms) < MIN_CATEGORY_GUIDES:
            continue
        category_slug = slugify(category)
        category_label = humanize_category(category)
        intro = category_intro(category_label, len(forms))
        cards = []
        for form in forms:
            cards.append(
                f"""
        <article class="card">
          <h3>{html.escape(clean_title(form['title']))}</h3>
          <p>{html.escape(form.get('helpSnippet', '') or 'Curated guide with live preview and download links.')}</p>
          <p><a href="{html.escape(form['guideUrl'])}">Open guide</a></p>
        </article>
"""
            )

        body = f"""
  <main class="wrap">
    <section class="hero">
      <span class="eyebrow">Category Landing Page</span>
      <h1>{html.escape(category_label)} Templates</h1>
      <p class="lede">{html.escape(intro)}</p>
      <div class="cta-row">
        <a class="btn btn-primary" href="/browse.html#category={html.escape(category)}">Browse category in the app</a>
        <a class="btn btn-secondary" href="/guides/">View all guides</a>
      </div>
    </section>
    <section class="cards">
      {''.join(cards)}
    </section>
  </main>
"""
        page = page_shell(
            title=f"{category_label} Templates | GIC Forms",
            description=intro,
            canonical_path=f"/categories/{category_slug}.html",
            body=body,
            json_ld=[
                breadcrumb_ld(
                    [
                        ("Home", SITE_URL + "/"),
                        ("Categories", SITE_URL + "/categories/"),
                        (category_label, f"{SITE_URL}/categories/{category_slug}.html"),
                    ]
                )
            ],
        )
        write_page(CATEGORIES_DIR / f"{category_slug}.html", page)
        category_pages.append((category_label, f"/categories/{category_slug}.html"))
        index_cards.append(
            f"""
        <article class="card">
          <h3>{html.escape(category_label)}</h3>
          <p>{html.escape(intro)}</p>
          <p><a href="/categories/{html.escape(category_slug)}.html">Browse {html.escape(category_label.lower())}</a></p>
        </article>
"""
        )

    body = f"""
  <main class="wrap">
    <section class="hero">
      <span class="eyebrow">Category Hubs</span>
      <h1>Category Pages Built From The Best Existing Templates</h1>
      <p class="lede">These landing pages give search engines and visitors a cleaner overview than the generic JS filter view alone.</p>
    </section>
    <section class="cards">
      {''.join(index_cards)}
    </section>
  </main>
"""
    index_page = page_shell(
        title="Template Categories | GIC Forms",
        description="Browse category landing pages for curated YAML form templates and related guides.",
        canonical_path="/categories/",
        body=body,
        json_ld=[breadcrumb_ld([("Home", SITE_URL + "/"), ("Categories", SITE_URL + "/categories/")])],
    )
    write_page(CATEGORIES_DIR / "index.html", index_page)
    return category_pages


def build_sitemap(selected: list[dict], category_pages: list[tuple[str, str]]) -> None:
    static_paths = [
        "/",
        "/browse.html",
        "/preview.html",
        "/guides/",
        "/categories/",
        "/about.html",
        "/contact.html",
        "/privacy.html",
        "/terms.html",
        "/editorial-methodology.html",
    ]
    guide_paths = [form["guideUrl"] for form in selected]
    guide_pages_total = max(1, (len(selected) + GUIDES_PER_PAGE - 1) // GUIDES_PER_PAGE)
    guide_index_paths = [f"/guides/page-{n}.html" for n in range(2, guide_pages_total + 1)]
    category_paths = [path for _, path in category_pages]
    all_paths = static_paths + category_paths + guide_paths + guide_index_paths

    xml = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for path in all_paths:
        xml.append("  <url>")
        xml.append(f"    <loc>{SITE_URL}{path}</loc>")
        xml.append(f"    <lastmod>{TODAY}</lastmod>")
        xml.append("  </url>")
    xml.append("</urlset>")
    text = "\n".join(xml) + "\n"
    (ROOT / "sitemap.xml").write_text(text, encoding="utf-8")
    (ROOT / "docs" / "sitemap.xml").write_text(text, encoding="utf-8")


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate static form guides, indexes, categories, and sitemap.")
    parser.add_argument("--no-sitemap", action="store_true", help="Leave the submitted sitemap files byte-for-byte unchanged.")
    parser.add_argument("--indexes-only", action="store_true", help="Refresh guide/category indexes without rewriting individual guide pages.")
    parser.add_argument(
        "--only-form-path",
        action="append",
        help="Regenerate only the guide for this repository relative YAML path. May be repeated; skips index, category, and sitemap outputs.",
    )
    args = parser.parse_args()
    data = load_index()
    forms = data["forms"]
    if args.only_form_path:
        known_paths = {form.get("filePath") for form in forms}
        missing = set(args.only_form_path) - known_paths
        if missing:
            parser.error("unknown form path(s): " + ", ".join(sorted(missing)))
        selected, _ = build_guides(forms, only_form_paths=set(args.only_form_path))
        print(json.dumps({"guide_pages_written": getattr(build_guides, "pages_written", 0), "site_indexes": "unchanged", "sitemap": "unchanged"}))
        return

    selected, by_category = build_guides(forms, write_guides=not args.indexes_only)
    build_guide_index(selected)
    category_pages = build_categories(by_category)
    if not args.no_sitemap:
        build_sitemap(selected, category_pages)
    print(
        json.dumps(
            {
                "guides": len(selected),
                "categories": len(category_pages),
                "guide_pages_written": getattr(build_guides, "pages_written", 0),
                "question_lists_rendered": getattr(build_guides, "stats", {}).get("question_lists"),
                "question_lists_skipped_unparseable": getattr(build_guides, "stats", {}).get("question_list_skipped"),
                "sitemap": "unchanged" if args.no_sitemap else "rebuilt",
                "sitemap_urls": None if args.no_sitemap else len(selected) + len(category_pages) + 10,
            },
            ensure_ascii=True,
        )
    )


if __name__ == "__main__":
    main()
