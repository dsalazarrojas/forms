---
name: gic-forms
description: Create, validate, and publish forms, surveys, questionnaires, and XLSForm-compatible data collection for free on your own Cloudflare account (Workers + D1), with no GIC account needed. Write the form YAML, run deploy-cloudflare, and return a live URL; responses stay in your account. Optional hosted GIC publishing and connectors for Tally, KoboToolbox, ONA, Formbricks, and SurveyMonkey.
---

# GIC Forms Skill

Make a form, survey, or questionnaire and publish it as a live URL. **Default path: free, on the user's own Cloudflare account, no GIC account or key.** Hosted GIC publishing and the connectors (Tally, KoboToolbox, ONA, Formbricks, SurveyMonkey) remain available as alternatives.

## Default path: write YAML, validate, deploy-cloudflare, return the URL

1. **Write the form YAML yourself** (no API call). Copy the format from `examples/*.yaml` (`gic-contact-request.yaml`, `gic-services-interest.yaml`): a `title`, then `pages:` with items that have `id`, `name`, `label`, `type`, `required`, and `options` (`name` + `label`) for `select_one` / `select_multiple`. Types include text, email, integer, decimal, date, select_one, select_multiple, rating, signature, file, geopoint and more. Optional `visible_when:` and `calculate:` expressions are supported.
   Minimal example (if `examples/` is not installed):
   ```yaml
   title: "Volunteer signup"
   pages:
     - id: 1
       name: full_name
       label: "Your name"
       type: text
       required: true
     - id: 2
       name: email
       label: "Email address"
       type: email
       required: true
     - id: 3
       name: availability
       label: "When can you help?"
       type: select_multiple
       required: false
       options:
         - name: weekday
           label: "Weekdays"
         - name: weekend
           label: "Weekends"
   ```
2. **Validate offline:** `node scripts/gic-forms.js validate-local form.yaml` (prints `{"valid": true, ...}` or the list of problems). Fix and repeat until valid.
3. **Publish to the user's Cloudflare:**
   ```bash
   node scripts/gic-forms.js deploy-cloudflare form.yaml --name volunteer-signup
   ```
   It builds a self-contained Worker, creates a D1 database (`gic-form-<name>`), uploads the Worker, and turns on the `workers.dev` route. Re-running with the same `--name` updates the form and keeps its responses.
4. **Return the output to the user:** `url` (share with respondents), `responsesUrl` (owner login with the responses password), `csvUrl` (CSV download after login). Tell them the responses password they chose.

Requirements: Node 18+, and these environment variables (never print or store them):

| Variable | Meaning |
|---|---|
| `CF_ACCOUNT_ID` | Cloudflare Account ID (also accepts `CLOUDFLARE_ACCOUNT_ID`) |
| `CF_API_TOKEN` | Cloudflare API token (also accepts `CLOUDFLARE_API_TOKEN`) |
| `GIC_RESPONSES_PASSWORD` | Password for the `/responses` page, 10+ characters (or `--password`) |

This path never contacts the GIC bridge and never needs `GIC_API_KEY`. If credentials are missing the command prints the setup steps below; relay them to the user instead of guessing values.

### 60-second Cloudflare setup (one time)

1. Create a free account at <https://dash.cloudflare.com> (no credit card).
2. Find the **Account ID**: Workers & Pages overview, right sidebar (or the dashboard URL).
3. **My Profile > API Tokens > Create Token > Create Custom Token.** Add two permissions: **Account · Workers Scripts · Edit** and **Account · D1 · Edit**. Scope it to the one account. Create it and copy the token.
4. Export the variables:
   ```bash
   export CF_ACCOUNT_ID=your_32_char_account_id
   export CF_API_TOKEN=your_token
   export GIC_RESPONSES_PASSWORD="a long password for the responses page"
   ```
5. If Cloudflare asks you to pick a free `*.workers.dev` subdomain on first use (Workers & Pages), do that once.

What it costs: nothing on Cloudflare's free plan, which covers roughly 100,000 Worker requests per day plus D1's free storage and read/write allowance, plenty for typical forms. Responses are stored in the user's own D1 database in their own Cloudflare account; GIC never receives them. Every generated form shows a small footer ("Hosted free on your Cloudflare - Built with GIC Forms") with a "Clone this form" link to `/form.yaml`.

## Alternative: hosted GIC (needs `GIC_API_KEY`)

Use this only when the user asks for GIC-hosted forms (`f.gic.mx`) or has a key. `GIC_API_KEY` is read from the environment first, then from `~/.config/gic/credentials.json` at `gicApiKey.forms`, and is sent as `X-GIC-API-Key`. Get a key from **GIC Forms > Settings > API Keys**. `GIC_BRIDGE_URL` optionally overrides the production bridge. `login --key` validates and stores the key. Anonymous hosted publishes also store their `mgmtToken` in the same file at `mgmtTokens.<formId>` (mode `0600`); pass `--mgmt-token` to override it.

For a one-shot prompt-to-URL flow (the bridge writes the form with AI):
`node scripts/gic-forms.js generate-publish "Survey prompt" --to gic`.
The default destination is GIC. For tally, kobo, ona, or formbricks, supply the provider token in `GIC_DESTINATION_TOKEN`. `--to cloudflare` through the bridge also needs `GIC_API_KEY`, `GIC_DESTINATION_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` and `GIC_RESPONSES_PASSWORD`; without a GIC key, use the free default path above instead. For Kobo EU, set `GIC_KOBO_SERVER`. For a request to draft only, use `create` without publication.

## Alternative: connectors (Tally, KoboToolbox, ONA, Formbricks, SurveyMonkey)

Connectors are a permanent feature. Use them when the user wants the form on another platform or wants to bring an existing survey in. They use the platform's own token (`--credential`, never persisted) and need `GIC_API_KEY`. See `connectors`, `import --from <connector>`, `send --to <connector>`, and the per-provider commands in the table below. Never remove or hide them; just do not ask for external credentials unless the user wants a connector.

> **How GIC apps handle access.** No accounts, no passwords. Three lightweight
> keys cover everything: a `GIC_API_KEY` for programmatic access to a product's
> bridge, your own Cloudflare credentials (`CF_ACCOUNT_ID` / `CF_API_TOKEN`)
> when you deploy to or transform with your own Cloudflare account, and - on the
> web - short-lived tokens issued after Stripe checkout. Credentials you bring
> stay on your machine or in your browser; GIC never stores them server-side.

## Commands

Use `node cli/gic-forms.js <command>` (or the bundled script path described below).

| Command | Example |
|---|---|
| `deploy-cloudflare` / `validate-local` (free, no GIC key) | `deploy-cloudflare form.yaml --name my-form [--password ...]`; `validate-local form.yaml` |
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
# Free path: the agent writes form.yaml (see examples/*.yaml), then:
node scripts/gic-forms.js validate-local form.yaml
node scripts/gic-forms.js deploy-cloudflare form.yaml --name volunteer-signup
# -> {"ok": true, "url": "https://volunteer-signup.<you>.workers.dev", "responsesUrl": ".../responses", "csvUrl": ".../responses.csv", ...}

# Hosted alternative (GIC_API_KEY):
node scripts/gic-forms.js login --key gic_live_xxx
node scripts/gic-forms.js create "Volunteer signup with availability" --publish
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

Default to the free Cloudflare path. Do not ask for a GIC key, and do not offer platform choices unless the user asks to import or send elsewhere.

1. Write the YAML from the user's request (concise, sensible required fields, select options with `name` + `label`).
2. Run `validate-local`; fix any reported problems.
3. Check `CF_ACCOUNT_ID`, `CF_API_TOKEN`, `GIC_RESPONSES_PASSWORD`. If missing, walk the user through the 60-second setup; never invent values or read secrets aloud.
4. Run `deploy-cloudflare`, then reply with the respondent URL, the responses URL, and a one-line reminder that responses live in their own Cloudflare D1 database.
5. To change a form later, edit the YAML and re-run `deploy-cloudflare` with the same `--name`.
6. Use the hosted GIC path or connectors only when the user asks for them, mapping errors through the table above.

## Finding the CLI Path

Inside an installed skill the CLI is `scripts/gic-forms.js` next to this file (for Claude Code: `.claude/skills/gic-forms/scripts/gic-forms.js`). The repository CLI is `cli/gic-forms.js`; the distributable copy is `skills/gic-forms/scripts/gic-forms.js`. The CLI needs no other files: when the site assets are not beside it, `deploy-cloudflare` downloads the Worker generator from `https://forms.gic.mx/docs/assets/` at runtime. Find the repository CLI with:

```bash
find . -path '*/cli/gic-forms.js' -print -quit
```
