# Command reference

## Free path: your own Cloudflare (no GIC account or key)

```
validate-local   <form.yaml|-> 
deploy-cloudflare <form.yaml|-> [--name <worker-name>] [--password <responses-password>]
```

- `validate-local` parses the YAML offline and reports structural problems (missing title/questions/labels, unknown types, select questions without options, duplicate names). Output: `{ valid, errors, title, questionCount }`.
- `deploy-cloudflare` validates, builds the Worker (the same generator the website uses), creates or reuses the D1 database `gic-form-<name>`, uploads the Worker with the D1 binding and a salted PBKDF2 hash of the owner password, and enables the `workers.dev` route. It calls only `https://api.cloudflare.com/client/v4/` (plus a one-time download of the generator from `https://forms.gic.mx/docs/assets/` when the CLI is installed without the repo). It never calls the GIC bridge.
- Credentials: `CF_ACCOUNT_ID` and `CF_API_TOKEN` (aliases `CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_API_TOKEN`); token permissions Account · Workers Scripts · Edit and Account · D1 · Edit. Owner password from `--password` or `GIC_RESPONSES_PASSWORD`, minimum 10 characters.
- `--name` defaults to a slug of the form title; reuse the same name to update a form in place (responses are kept). Output JSON: `ok`, `name`, `url`, `responsesUrl`, `csvUrl`, `yamlUrl`, `database`, `workersDevEnabled`, and a `note` if the `workers.dev` URL could not be determined.
- `GIC_ASSET_BASE` overrides the asset download location.

## Hosted GIC path and connectors (need `GIC_API_KEY`)

The CLI is intentionally dependency-free. Lifecycle routes use the bridge API under `/forms/*`, including `/forms/responses/*`; the CLI sends the API key only as `X-GIC-API-Key`.

`site-install`, `site-remove`, and `site-verify` require `--file`; Markdown and HTML are detected from the extension. Installation emits a single managed block and updates it deterministically. `--dry-run` returns proposed content without writing.

The original commands remain supported: `createForm`, `editForm`, `validateForm`, `deployToTally`, `deployToFormbricks`, `uploadToONA`, `uploadToKobo`, `smListSurveys`, `smImport`, `adminCreateKey`, `adminListKeys`, and `adminRevokeKey`.
