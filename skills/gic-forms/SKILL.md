---
name: gic-forms
description: Generate, publish, share, revise, and retrieve responses to questionnaires on GIC Forms and supported external platforms.
---

# GIC Forms Skill

Create, publish, revise, collect, import, and send GIC Forms with the zero-dependency CLI.

## Prerequisites / Auth

`GIC_API_KEY` is read from the environment first, then from `~/.config/gic/credentials.json` at `gicApiKey.forms`, and is sent as `X-GIC-API-Key`. Get a key from **GIC Forms → Settings → API Keys**. `GIC_BRIDGE_URL` optionally overrides the production bridge.

`login --key` validates and stores that API key. Published anonymous forms also store their `mgmtToken` in the same file at `mgmtTokens.<formId>` (mode `0600`); pass `--mgmt-token` to override it. Connector credentials are only supplied for connector import/export and are never persisted.

> **How GIC apps handle access.** No accounts, no passwords. Three lightweight
> keys cover everything: a `GIC_API_KEY` for programmatic access to a product's
> bridge, your own Cloudflare credentials (`CF_ACCOUNT_ID` / `CF_API_TOKEN`)
> when you deploy to or transform with your own Cloudflare account, and — on the
> web — short-lived tokens issued after Stripe checkout. Credentials you bring
> stay on your machine or in your browser; GIC never stores them server-side.

## Publish from one instruction

For a request to generate and publish, run the bundled CLI once:
`node scripts/gic-forms.js generate-publish "Survey prompt" --to gic`.
The default destination is GIC. For tally, kobo, ona, or formbricks, supply the chosen provider's token in GIC_DESTINATION_TOKEN in the execution environment. For cloudflare, supply GIC_DESTINATION_TOKEN, CLOUDFLARE_ACCOUNT_ID and GIC_RESPONSES_PASSWORD. For Kobo EU, set GIC_KOBO_SERVER. Return the respondent URL. The CLI retains the hosted management token locally. For a request to draft only, use create without publication.

## Commands

Use `node cli/gic-forms.js <command>` (or the bundled script path described below).

| Command | Example |
|---|---|
| `create` | `create "Employee onboarding" --publish --title "Onboarding"` |
| `revise` | `revise FORM_ID "Add a required email" --mgmt-token TOKEN` |
| `results` | `results FORM_ID --mgmt-token TOKEN` |
| `login` | `login --key gic_live_xxx` |
| `connectors` | `connectors` |
| `import` connector | `import --from surveymonkey --id SURVEY_ID --credential TOKEN` |
| `send` | `send --to tally FORM_ID --credential TOKEN --include-responses` |
| `createForm` / `editForm` / `validateForm` | `createForm "Feedback" --output yaml`; `editForm form.yaml "Add email"`; `validateForm form.yaml` |
| `publish` / `forms-list` / `update` | `publish form.yaml --slug feedback`; `forms-list`; `update FORM_ID form.yaml` |
| `pause` / `resume` / `delete` | `pause FORM_ID`; `resume FORM_ID`; `delete FORM_ID` |
| `responses-list` / `responses-delete` / `responses-export` | `responses-list FORM_ID`; `responses-delete FORM_ID RESPONSE_KEY`; `responses-export FORM_ID --out responses.csv` |
| `embed` | `embed FORM_ID --mode button --label "Open feedback"` |
| `site-inspect` / `site-install` / `site-remove` / `site-verify` | `site-install --file README.md --url https://f.gic.mx/f/FORM_ID --mode link` |
| bare `import` | `import form.yaml`; `import https://example.com/form --authorize-remote` |
| `deployToTally` / `deployToFormbricks` | `deployToTally form.yaml --tally-token TOKEN`; `deployToFormbricks form.yaml --formbricks-key KEY --formbricks-env ENV` |
| `uploadToONA` / `uploadToKobo` | `uploadToONA form.yaml --ona-token TOKEN`; `uploadToKobo form.yaml --kobo-token TOKEN` |
| `smListSurveys` / `smImport` | `smListSurveys --sm-token TOKEN`; `smImport --sm-token TOKEN --survey-id ID` |
| `adminCreateKey` / `adminListKeys` / `adminRevokeKey` | `adminCreateKey --label Maria --plan pro`; `adminListKeys`; `adminRevokeKey KEY_ID` |

The per-provider `smImport`, `deployToTally`, `deployToFormbricks`, `uploadToONA`, and `uploadToKobo` commands remain supported legacy aliases/integrations. The generic connector commands use `--credential` (or `--token`; SurveyMonkey also accepts `--sm-token`).

## Workflow example

```bash
node cli/gic-forms.js login --key gic_live_xxx
node cli/gic-forms.js create "Volunteer signup with availability" --publish
# Review the title/question-count summary and share URL.
node cli/gic-forms.js revise FORM_ID "Add preferred contact method"
node cli/gic-forms.js results FORM_ID
```

## Errors

| Status | Meaning | What the agent does |
|---|---|---|
| 401 | Invalid/missing key | Point to GIC Forms → Settings → API Keys |
| 402 | Subscription required | Explain the plan gate |
| 403 | Route/plan not permitted | Explain the specific gate |
| 409 | Revision conflict | Re-run `revise` without a stale local copy |
| 429 | Rate limit | Wait, retry once, then report honestly |
| 5xx | Bridge/provider failure | Report; at most one retry |

## How Claude Should Use This Skill

Default behavior is GIC-hosted publish: do not show YAML unless asked, do not present platform choices unless the user asks to import or send elsewhere, and do not request external credentials unless performing connector import/export. After `create --publish`, give one short pre-publish summary (title, question count, key assumptions) and return the share URL. Mention advanced integrations (`connectors`, `import`, `send`, `site-install`) only when explicitly requested.

1. Check API-key or management-token access.
2. Run the appropriate CLI command.
3. Explain JSON results in plain language.
4. Use `--output yaml` or `--out` only when a saved artifact is requested.
5. Map errors through the table above.

## Finding the CLI Path

The repository CLI is `cli/gic-forms.js`; the distributable copy is `skills/gic-forms/scripts/gic-forms.js`. Find the repository CLI with:

```bash
find . -path '*/cli/gic-forms.js' -print -quit
```
