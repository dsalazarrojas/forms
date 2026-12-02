# Growth Experiment Log (`forms.gic.mx` → `gic.mx` / GicCollect)

Track every twice-weekly growth cycle here so the agent never repeats work, preserves baselines, and measures impact after 7–14 days.

---

## 2026-12-02 — Baseline & Funnel Repair (Cycle 0)

### Context & Baseline
- **Site architecture:** `forms.gic.mx` (static on GitHub Pages, ~84,298 templates across 418 categories, 400 static guides, 54 category pages, 470 URLs in frozen `sitemap.xml`); `f.gic.mx` (Cloudflare Workers + D1 free tier).
- **Recent foundation (same day):**
  - `a1753c817d`: Made GIC Forms free by default (monetization behind flags).
  - `2791366d0f`: Reworked template guides around actual form questions + added GA4 event tracking (`G-KE41D4D58D`).
  - `13dd48c0d9` & `172c2bfcbb`: Split compact catalog (`docs/forms-catalog.json`) and tiny `docs/site-stats.json` to keep homepage fast and lightweight.
- **Snapshots:** GSC baseline recorded from 2026-12-01 Search Console review (signed-in browser session; no API key in `formsPrivate` yet):
  - **90 days (Aug 30–Nov 29):** 15 clicks, ~1,600 impressions, 0.9% CTR, avg position 12.2
  - **28 days (Nov 2–29):** 6 clicks (vs 3 prev), 632 impressions (+42% vs 445 prev), 0.9% CTR (vs 0.7%), avg position 12.9
  - **Indexing:** **452 / 470 submitted URLs indexed (96%)**, 18 crawled-not-indexed, sitemap read Nov 30.
  - **Top 3 impression pages (all 0 clicks):**
    1. `guides/033-chemical-spill-report-form-incident-report-forms.html` — **455 impressions, 0 clicks** (queries: oil & gas spill reporting + offline use — prime GicCollect iOS / XLSForm match!)
    2. `guides/035-chemist-job-application-form-job-application-forms.html` — **88 impressions, 0 clicks**
    3. `guides/007-alumni-reunion-registration-form-event-registration-forms.html` — **65 impressions, 0 clicks**
  - **Cloudflare Free Tier (`f.gic.mx`):** Hosted responses moved from KV to D1 (0 KV writes, 3 D1 rows/submit → ~33,000 submits/day capacity on Free tier). 12 published forms, 20 total responses migrated.
  - **GIC Collect iOS Real Telemetry & Monetization Baseline (2026-12-02):**
    - **GA4 / Firebase (`giccollect`, 28d):** **7,008 MAU**, 36,679 sessions, 27,376 `NewInstances`, 17,527 `SendInstances`. **Smoking gun:** `GicOfferNoShowIntroductoryEmpty` fired **13,645 times across 5,590 users (80% of MAU!)**.
    - **GIC Collect Website (`gic.mx`, 28d):** 1,025 active users, 1,119 sessions (90 from Google Organic).
    - **App Store Subscriptions (Vendor `85006654`, Nov 30):** **99 active paid subscribers** (60 Monthly, 22 Quarterly, 15 Yearly, 2 XmlIns), **only 5 active free trials**, **58 stuck in Billing Retry**, **0 in Grace Period**. Paid units grew +17% MoM (65 Sep → 76 Oct). **Top paying countries:** Nigeria (`NG`: 44 subs / 44%), Brazil (`BR`: 10), USA (`US`: 10), Ghana (`GH`: 4), Uganda (`UG`: 3), Colombia (`CO`: 3).
    - **RevenueCat (4 projects, Dec 2):** GIC Collect: **107 active subs**, **17 active trials**, **$312.14 MRR**, **$321.96 28d revenue**, **3,174 new customers**, **8,026 active users**. Companion apps: XLSForm Recovery (45 MAU, $0), XLSForm Creation (25 MAU, $0), Photo AI (1 MAU, $0).
    - **AdMob (90d, Sep 3–Dec 1):** MX$4,265.35 (~MX$1,422/mo; 68.8% Interstitial, 31.2% Banner). **91% comes from Africa/RoW**; all 10 Tier-1 countries combined earn only **MX$129/mo (~$6.50 USD/mo)**.
    - **App Store Reviews (`1485932698`):** 54 reviews, avg **2.91★** (20/54 cite ads, including Tier-1 evaluators in `GBR`, `AUS`, `CAN`, `CHE`).
    - **Live changes shipped Dec 2:**
      - Enabled **16-day Billing Grace Period** in App Store Connect (target: recover part of the 58 Billing Retry subs; re-measure Dec 9 & Dec 16).
      - Pushed `dsalazarrojas.github.io` (`4cb7c45`): added SEO front matter + GIC XLSForm Suite + Team Licenses to `gic.mx/` home, and added EN/ES/FR cross-promo cards (`XLSForm Creation`, `XLSForm Recovery`, `forms.gic.mx`) into `bannerFS.html` & `banner.html`.

### Bottleneck Chosen
- **Conversion to `gic.mx` / GicCollect:** All 400 guide pages pitched offline XLSForm collection using *KoboCollect or ODK Collect* (Android-only) and **never mentioned GicCollect (iOS) or `gic.mx`**.

### Hypothesis
- Adding explicit **GicCollect (iOS)** and **`gic.mx`** mentions with UTM-tagged, GA4-tracked CTAs (`cta="giccollect"` and `cta="gic_mx"`) in every guide's "Other ways to use it" list, "How to publish it" offline paragraph, FAQ, and footer will start driving qualified iOS/XLSForm traffic from `forms.gic.mx` to `gic.mx` and the GicCollect App Store listing at $0 server cost.

### Changes Made
- Created growth operating system: `growth/AGENT_PROMPT.md`, `growth/LOG.md`, `growth/snapshots/README.md`, and automated zero-dep GSC fetcher `scripts/fetch_gsc_snapshot.mjs` (pulling `forms.gic.mx`, `gic.mx`, `onepageapps.gic.mx`, `photofilters.gic.mx`).
- Updated `scripts/generate_static_seo.py` to include GicCollect (iOS) + `gic.mx` UTM links and `data-cta` attributes across all 400 generated guide pages (regenerated with `--no-sitemap` to preserve the sitemap freeze).
- Updated `index.html` Featured Template Guides to link directly to top GSC striking-distance pages (`035-chemist-job-application-form`, `007-alumni-reunion-registration-form`, alongside `033-chemical-spill-report-form`, `007-cargo-security-inspection-form`, `017-amazon-order-return-form`).
- Fixed `../Odk-Collect-for-IOS/docs/` (`gic.mx/Odk-Collect-for-IOS/`):
  - Added Jekyll SEO `title`/`description` front matter + `forms.gic.mx` cross-links to `GIC Collect features.md` (486 impr, pos 7.5) and `README.md`.
  - Added `canonical_url` + SEO front matter to `ManualGICCollectEnglish.md` and `ManualGICCollectEspanol.md` to eliminate duplicate-URL cannibalization against `gic.mx/GICCollectManual...`.
  - Created French landing page `telecharger-odk-collect-iphone.md` targeting `télécharger odk collect pour iphone` (71 impr, pos 6.2).
- Documented `giccollect` and `gic_mx` CTA values in `docs/ANALYTICS_EVENTS.md` and added test coverage in `tests/seo-guides.test.js`.
- Scheduled recurring twice-weekly growth review (Mon & Thu mornings).

### Review Date
- **2026-12-09 (7 days):** Check GA4 `guide_cta_click` breakdown for `giccollect`, `gic_mx`, and `download_xlsform`, plus GSC impressions/clicks trend.

### Human Action Needed
1. Drop initial 7-day exports (GSC, GA4, Cloudflare Workers/D1) into `growth/snapshots/2026-12-05/` (optionally include `gic.mx`, `photofilters.gic.mx`, `onetimeapp.gic.mx`).
2. In GA4 (`G-KE41D4D58D`), register `cta`, `form_path`, `source`, `format`, `target` as event-scoped custom dimensions (per `docs/ANALYTICS_EVENTS.md`) and mark `guide_cta_click` (or `giccollect` clicks) for reporting.
3. On `gic.mx`, confirm the landing page clearly shows "ODK Collect for iOS / XLSForm offline collection" above the fold so visitors arriving via `?utm_source=forms_gic_mx` convert cleanly.
