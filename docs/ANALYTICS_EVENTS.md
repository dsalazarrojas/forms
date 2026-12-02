# GA4 events

Measurement ID `G-KE41D4D58D`. Events go through `window.gicTrack(name, params)` (`docs/assets/consent.js`).

- No-op without `gtag` or `window.GIC_ANALYTICS_ID`.
- Sent only after the visitor allows analytics. Events fired before the visitor decides are held in memory (max 20) and sent on "Allow" or dropped on "Decline". Nothing is pushed to `dataLayer` before consent.
- Param keys must be snake_case; keys containing token, secret, password, email, key, auth, answer or phone are dropped; string values are cut to 100 chars.
- Never pass tokens, emails, form answers or other PII.

Common params in the editor: `form_path` (library YAML path, or `custom`), `source` (the `src` URL param, `guide` for guide pages).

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

Note: `file_download` from guide pages (raw YAML/XLSForm links) is reported as `guide_cta_click` with `cta=download_yaml|download_xlsform`.

## Deep links used by guides

`/preview.html?form=<yaml path>&open=publish|cloudflare|export&src=guide`

## Mark as key events in GA4

`publish_success`, `cloudflare_deploy_success`, `export_success`, `file_download`.

Register `cta`, `target`, `format`, `outcome`, `error`, `form_path`, `source` as event-scoped custom dimensions to report on them.
