# Analytics

Site usage is measured with Cloudflare Web Analytics (cookieless, no personal
data, no consent banner). Cloudflare injects the beacon at the edge on
forms.gic.mx through the existing automatic-setup site for the gic.mx zone
(token `1c51982b13d74194af069afc7cc7057c`), so pages carry no loader script and
only need a CSP that allows `static.cloudflareinsights.com` and
`cloudflareinsights.com`. Do not add a manual beacon snippet: it would
double-count page views.

Google Analytics 4 and the consent banner were removed on 2026-12-15: the
consent gate meant GA4 saw ~1 user in 28 days, so the events below were
effectively never received.

## Former GA4 events (no longer sent)

These were sent through `window.gicTrack` after analytics consent. Callers
that remain are guarded no-ops except the guide CTA count: guide pages now send
`navigator.sendBeacon('https://f.gic.mx/e', {site:'forms', event:'guide_cta_click'})`
on `[data-cta]` clicks (count only — no guide slug, CTA value, user identifier,
IP storage, user-agent storage or cookies). The Worker stores daily aggregate
counts in D1; see `SITES.md` in gic-growth and `formsPrivate` README for `/e`.

| Event | Where | Params |
|---|---|---|
| `guide_cta_click` | `guides/*.html` | `cta`: `use_free`, `preview`, `cloudflare`, `export`, `download_xlsform`, `download_yaml`, `giccollect`, `gic_mx`; `form_path` |
| `template_open` | editor, library form loaded | `form_path`, `source` |
| `publish_success` | hosted shareable link published or updated | `form_path`, `source` |
| `publish_error` | hosted publish failed | `error` (e.g. `http_500`, `unknown`) |
| `cloudflare_deploy_start` | deploy to own Cloudflare began (after validation) | `form_path` |
| `cloudflare_deploy_success` | Worker + D1 deployed | `form_path` |
| `cloudflare_deploy_error` | deploy failed | `error` short code, never the token |
| `export_success` / `export_error` | Tally, Formbricks, Google Forms, Kobo, ONA, Google Sheets | `target`: `tally`, `formbricks`, `google_forms`, `kobo`, `ona`, `google_sheets`; `error` on failure |
| `file_download` | downloads from the editor | `format`: `yaml`, `xlsx`, `worker_js`, `responses_csv` |
| `ai_generate` | AI form generation | `outcome`: `success`, `error`, `auth_required` |
| `sm_import` | SurveyMonkey import | `outcome`: `success`, `error` |
| `responses_view` | Responses panel opened | `form_path` |

## Deep links used by guides

`/preview.html?form=<yaml path>&open=publish|cloudflare|export&src=guide`
