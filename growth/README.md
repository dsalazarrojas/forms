# GIC Portfolio Growth System

Automated twice-weekly SEO & conversion growth loop for the `sc-domain:gic.mx` portfolio, built to stay strictly inside the **Cloudflare Free Tier**.

---

## 1. Sites Targeted

| Site | Mode | Primary Goal | Local Repo / Data |
|---|---|---|---|
| **`forms.gic.mx`** | Auto-execute safe SEO/CTA fixes | Grow organic search traffic & convert field/XLSForm visitors to `gic.mx` / GicCollect | `/Volumes/2tb Mac Pro M2/GitHub/forms` |
| **`gic.mx`** | Auto-execute safe SEO/CTA fixes | Capture ODK Collect for iOS / iPhone / XLSForm demand → App Store installs | `/Volumes/2tb Mac Pro M2/GitHub/Odk-Collect-for-IOS` |
| **`onepageapps.gic.mx`** | Auto-execute safe SEO/CTA fixes | Convert ranking embeddable widget queries into clicks (static landing pages) | `/Volumes/2tb Mac Pro M2/GitHub/onePageApps` |
| **`photofilters.gic.mx`** | Auto-execute safe SEO/CTA fixes | Grow seasonal & style-based photo filter discovery | `/Volumes/2tb Mac Pro M2/GitHub/gicPhotoFilters` |
| **`excel.gic.mx`** | Auto-execute safe SEO/CTA fixes | Showcase & grow SQLForge-generated Excel business apps (toward self-serve app builder) | `/Volumes/2tb Mac Pro M2/GitHub/IS` |
| **`cazaremates.mx`** | **Propose-only (`- [ ]` checkboxes)** | Grow deals/SEO/Twitter reach using GSC + X extension metrics + `../fbManagement` wholesaler data | `/Volumes/2tb Mac Pro M2/GitHub/cazaRemates` + `/Volumes/2tb Mac Pro M2/GitHub/fbManagement` |

---

## 2. Where Everything Lives

- **Human Guide (this file):** `growth/README.md`
- **Agent Playbook & Rules:** `growth/AGENT_PROMPT.md` (what the agent checks, Cloudflare `<60%` free-tier guardrail, sitemap freeze rule, and how it picks 1–2 improvements per cycle)
- **Running Log & Results:** `growth/LOG.md` (chronological record of every baseline, hypothesis, exact change shipped, and 7–14 day review result)
- **Live GSC & App Store Snapshots:** `growth/snapshots/YYYY-MM-DD/gsc-portfolio.json` (all 5 web properties) and `asc-portfolio.json` (`GIC Collect`, `GIC XLSForm Creation`, `GIC XLSForm Recovery`, `GIC Photo AI`, `PriceChecker` — reviews, ratings, IAPs, subscriptions, and Xcode performance overview)
- **Snapshot Scripts:** `scripts/fetch_gsc_snapshot.mjs` (GSC via `../cazaRemates/private/gsc-service-account.json`) and `scripts/fetch_asc_snapshot.mjs` (App Store Connect via `asc` CLI)

---

## 3. How to Run Manually Anytime

### Pull a fresh Search Console snapshot (all 4 sites)
```bash
node scripts/fetch_gsc_snapshot.mjs --days 28
```

### Run a growth review with any coding agent
Tell the agent:
> "Follow `growth/AGENT_PROMPT.md` to run today's growth review, check results in `growth/LOG.md`, and ship 1–2 safe improvements."

---

## 4. How to Change Sites, Goals, or Cadence

- **Add or remove a `*.gic.mx` site:** Edit `TARGET_HOSTS` in `scripts/fetch_gsc_snapshot.mjs` and the site list in `growth/AGENT_PROMPT.md`.
- **Change goals, guardrails, or priorities:** Edit `growth/AGENT_PROMPT.md`.
- **Change Cloudflare free-tier threshold (default 60%):** Edit Step 1 in `growth/AGENT_PROMPT.md`.
- **Lift the `forms.gic.mx` sitemap freeze (once GSC measurement window completes):** Update `scripts/check-sitemap-freeze.mjs` and run `python3 scripts/generate_static_seo.py` without `--no-sitemap`.

---

## 5. Scheduling (Survives Reboots & Closed CLI)

- **Persistent macOS `launchd` job (`mx.gic.growth-gsc`):**
  - Source plist: `growth/launchd/mx.gic.growth-gsc.plist`
  - Installed at: `~/Library/LaunchAgents/mx.gic.growth-gsc.plist`
  - Cadence: **Monday & Thursday at 9:00 AM** — runs `scripts/fetch_gsc_snapshot.mjs --days 28` automatically even when the CLI is closed or after a reboot.
  - Logs: `/Users/danielsalazar/Library/Logs/gic-growth-gsc.log`
  - Check status: `launchctl list | grep mx.gic.growth-gsc`
  - Reload after editing: `launchctl bootout gui/$(id -u) ~/Library/LaunchAgents/mx.gic.growth-gsc.plist; cp growth/launchd/mx.gic.growth-gsc.plist ~/Library/LaunchAgents/ && launchctl bootstrap gui/$(id -u) ~/Library/LaunchAgents/mx.gic.growth-gsc.plist`
- **In-CLI Agent Schedule (`0 9 * * 1,4`):** Runs the full agent analysis + code improvements while the Antigravity CLI session is open. Whenever you open a fresh session, just say: *"Run today's growth review using `growth/AGENT_PROMPT.md`"* and it will immediately pick up the latest `launchd`-collected snapshot.
