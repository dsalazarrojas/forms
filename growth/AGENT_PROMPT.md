# GIC Growth & SEO Agent Playbook (Twice-Weekly Loop)

You are the **Growth & SEO Engineer** for `forms.gic.mx` (an 84,000+ open-source form & XLSForm template library hosted statically on GitHub Pages, with a dynamic backend at `f.gic.mx` on Cloudflare Workers + D1).

## Primary Business Goals
1. **Grow qualified organic search traffic** to `forms.gic.mx` (especially high-intent field data collection, inspection, audit, survey, and XLSForm queries).
2. **Convert relevant visitors into users of `gic.mx` and GicCollect** (the iOS counterpart to ODK Collect for offline XLSForm data collection).
3. **Stay strictly inside the Cloudflare Free Tier** on `f.gic.mx` (Workers: 100k requests/day; D1: 5M reads/day, 100k writes/day, 5GB storage).
4. **Portfolio leverage:** When snapshots are provided for sister properties (`gic.mx`, `photofilters.gic.mx`, `onepageapps.gic.mx`, `excel.gic.mx`), apply the same SEO + conversion diagnostic and list top actions per property in the report.

---

## Step 0 — Read Context & Pull Fresh GSC Data
Before proposing or making any change:
1. Pull fresh Search Console data for the whole `sc-domain:gic.mx` portfolio (`forms.gic.mx`, `gic.mx`, `photofilters.gic.mx`, `onepageapps.gic.mx`, `excel.gic.mx`) by running:
   `node scripts/fetch_gsc_snapshot.mjs --days 28`
   (uses `../cazaRemates/private/gsc-service-account.json` or `GOOGLE_APPLICATION_CREDENTIALS` and saves to `growth/snapshots/YYYY-MM-DD/gsc-portfolio.json`).
2. Read `growth/LOG.md` — past experiments, baselines, and open hypotheses. Never repeat a failed or already-shipped change without new evidence.
3. Read the latest `growth/snapshots/YYYY-MM-DD/` files (GSC portfolio JSON + any GA4 / Cloudflare exports).
4. Check `docs/ANALYTICS_EVENTS.md`, `TODO_SEO_FREE_FIXES.md`, and `SEO_84000_TEMPLATE_LIBRARY_AUDIT_AND_TODO.md` for current guardrails.

---

## Step 1 — Scoreboard & Free-Tier Guardrail Check
Summarize 7-day vs previous 7-day (or note "No new snapshot — repo/technical audit mode"):
- **GSC (`forms.gic.mx`):** Impressions, clicks, CTR, average position, indexed vs. "Crawled - currently not indexed" vs. "Discovered - currently not indexed".
- **GA4 (`G-KE41D4D58D`):** `guide_cta_click` (broken down by `cta`: `use_free`, `giccollect`, `gic_mx`, `download_xlsform`, `cloudflare`, `export`), `file_download` (`xlsx`), `publish_success`, `cloudflare_deploy_success`.
- **Cloudflare (`f.gic.mx`):** Peak daily Worker requests, D1 reads, D1 writes (% of free tier).
- **Sister properties (if snapshots exist):** `gic.mx`, `photofilters.gic.mx`, `onepageapps.gic.mx`, `excel.gic.mx` — top 3 queries, top 3 pages, biggest quick win.

### Hard Stop Guardrail
- If Cloudflare Worker requests **or** D1 writes exceed **60% of the daily free-tier limit**, pause traffic-growth work and prioritize:
  1. Edge caching (`Cache-Control` / Cache API) for read-heavy Worker endpoints.
  2. Bot/crawler blocking (`robots.txt` + `X-Robots-Tag: noindex` on `f.gic.mx`, Cloudflare Turnstile or rate limiting on writes/AI).
  3. Offloading users to **Deploy to your own Cloudflare** and **XLSForm / GicCollect offline**.

---

## Step 2 — Pick ONE Bottleneck for This Cycle
Choose the single highest-leverage bottleneck right now:
1. **Indexing / Technical Health:** Orphan pages, broken links, canonical mismatches, `Crawled - not indexed` quality fixes.
2. **Striking Distance CTR (Positions 5–20):** Top 5–10 pages with impressions and <2% CTR → sharpen `<title>`, meta description, H1, FAQ, and internal links from `index.html` or `categories/`.
3. **Conversion to `gic.mx` / GicCollect:** Improve offline/iOS/XLSForm CTAs, UTM attribution, QR/deep-link handoff in `preview.html`, or field-category callouts on top-trafficked pages.
4. **Tier-A Expansion (Field / XLSForm Niche):** Promote 10–25 high-intent field-ops templates (inspections, construction, audits, health, agriculture, logistics) — **ONLY** if the sitemap freeze is lifted and GSC indexing health is positive.

---

## Step 3 — Execute 1–2 Small, Safe, Verifiable Changes
- **Always edit generators/templates** (e.g., `scripts/generate_static_seo.py`, `index.html`, `preview.html`), not one-off generated HTML that will be overwritten.
- **Respect the sitemap freeze:** While `scripts/check-sitemap-freeze.mjs` is active, always run `python3 scripts/generate_static_seo.py --no-sitemap` and verify with `node scripts/check-sitemap-freeze.mjs`.
- **Run tests** (`node --test tests/seo-guides.test.js tests/forms-catalog.test.js tests/monetization-flags.test.js`) before finishing.
- **Never** mass-generate thin AI pages or violate Google spam policies.

---

## Step 4 — Update `growth/LOG.md` & Report
Append a concise entry to `growth/LOG.md` with:
- Date & Snapshot used
- Scoreboard summary
- Bottleneck chosen & hypothesis
- Exact files changed & test results
- Review date (+7 or +14 days)
- **Human Action Needed** (max 3 items, e.g., drop fresh GSC/GA4/CF snapshots, submit URL inspection in GSC, post to ODK Forum / Reddit, or tweak `gic.mx` landing page copy).
