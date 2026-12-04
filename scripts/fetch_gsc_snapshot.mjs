#!/usr/bin/env node
// Fetch Google Search Console snapshots for the sc-domain:gic.mx portfolio:
//   - https://forms.gic.mx/
//   - https://gic.mx/
//   - https://photofilters.gic.mx/
//   - https://onetimeapp.gic.mx/
//
// Zero external dependencies (RS256 JWT via node:crypto + built-in fetch).
// Usage:
//   node scripts/fetch_gsc_snapshot.mjs [--days 28] [--site sc-domain:gic.mx]
//
// Auth: GOOGLE_APPLICATION_CREDENTIALS or ../cazaRemates/private/gsc-service-account.json

import { createSign } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DEFAULT_KEY = resolve(ROOT, '../cazaRemates/private/gsc-service-account.json');
const KEY_FILE = process.env.GOOGLE_APPLICATION_CREDENTIALS || DEFAULT_KEY;

function argVal(flag, fallback) {
  const idx = process.argv.indexOf(flag);
  return idx >= 0 && process.argv[idx + 1] ? process.argv[idx + 1] : fallback;
}

const SITE = process.env.GSC_SITE_URL || argVal('--site', 'sc-domain:gic.mx');
const DAYS = Math.max(1, Math.min(480, parseInt(argVal('--days', '28'), 10) || 28));
const SCOPE = 'https://www.googleapis.com/auth/webmasters.readonly';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const API = 'https://searchconsole.googleapis.com/webmasters/v3/sites';

const TARGET_HOSTS = [
  { key: 'forms-gic-mx', host: 'forms.gic.mx', prefix: 'https://forms.gic.mx/' },
  { key: 'gic-mx', host: 'gic.mx', prefix: 'https://gic.mx/' },
  { key: 'photofilters-gic-mx', host: 'photofilters.gic.mx', prefix: 'https://photofilters.gic.mx/' },
  { key: 'onepageapps-gic-mx', host: 'onepageapps.gic.mx', prefix: 'https://onepageapps.gic.mx/' },
  { key: 'excel-gic-mx', host: 'excel.gic.mx', prefix: 'https://excel.gic.mx/' },
];

const mxDay = offset => new Date(Date.now() - 6 * 3600e3 - offset * 86400e3).toISOString().slice(0, 10);
const todayStr = mxDay(0);
const endDate = mxDay(2);
const startDate = mxDay(2 + DAYS - 1);

const b64url = buf => Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const pct = n => `${(n * 100).toFixed(1)}%`;

function readKey() {
  if (!existsSync(KEY_FILE)) {
    throw new Error(`Service account key not found at ${KEY_FILE}. Set GOOGLE_APPLICATION_CREDENTIALS.`);
  }
  const key = JSON.parse(readFileSync(KEY_FILE, 'utf8'));
  if (key.type !== 'service_account' || !key.private_key || !key.client_email) {
    throw new Error(`${KEY_FILE} is not a valid Google service account JSON key.`);
  }
  return key;
}

async function accessToken(key) {
  const now = Math.floor(Date.now() / 1000);
  const unsigned = `${b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64url(JSON.stringify({
    iss: key.client_email,
    scope: SCOPE,
    aud: TOKEN_URL,
    iat: now,
    exp: now + 3600,
  }))}`;
  const signature = createSign('RSA-SHA256').update(unsigned).sign(key.private_key);
  const res = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${unsigned}.${b64url(signature)}`,
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`token ${res.status}: ${body.error_description || body.error || 'no answer'}`);
  return body.access_token;
}

async function listSites(token) {
  const res = await fetch(API, { headers: { authorization: `Bearer ${token}` } });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(`${res.status} ${body.error?.message || 'no answer'} listing properties`);
  return (body.siteEntry || []).map(s => ({ siteUrl: s.siteUrl, permissionLevel: s.permissionLevel }));
}

async function searchAnalytics(token, { dimensions, rowLimit = 250, filters }) {
  const res = await fetch(`${API}/${encodeURIComponent(SITE)}/searchAnalytics/query`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      startDate,
      endDate,
      dimensions,
      rowLimit,
      ...(filters ? { dimensionFilterGroups: [{ filters }] } : {}),
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(`${res.status} ${body.error?.message || 'no answer'} (site=${SITE})`);
  }
  return (body.rows || []).map(r => ({
    keys: r.keys,
    clicks: r.clicks,
    impressions: r.impressions,
    ctr: r.ctr,
    position: Number(r.position.toFixed(2)),
  }));
}

async function fetchHostReport(token, { host, prefix }) {
  const pageFilter = [{ dimension: 'page', operator: 'includingRegex', expression: `^https?://${host.replace(/\./g, '\\.')}(/|$)` }];
  const [queries, pages, pairs, byDay] = await Promise.all([
    searchAnalytics(token, { dimensions: ['query'], rowLimit: 250, filters: pageFilter }),
    searchAnalytics(token, { dimensions: ['page'], rowLimit: 250, filters: pageFilter }),
    searchAnalytics(token, { dimensions: ['query', 'page'], rowLimit: 250, filters: pageFilter }),
    searchAnalytics(token, { dimensions: ['date'], rowLimit: 100, filters: pageFilter }),
  ]);

  const totals = pages.reduce(
    (acc, r) => {
      acc.clicks += r.clicks;
      acc.impressions += r.impressions;
      return acc;
    },
    { clicks: 0, impressions: 0 }
  );
  totals.ctr = totals.impressions ? Number((totals.clicks / totals.impressions).toFixed(4)) : 0;

  const nearMiss = queries
    .filter(r => r.position >= 5 && r.position <= 20 && r.impressions >= 5)
    .sort((a, b) => b.impressions - a.impressions)
    .slice(0, 30);

  return { host, prefix, totals, queries, pages, pairs, nearMiss, byDay };
}

async function main() {
  const key = readKey();
  const token = await accessToken(key);
  const sites = await listSites(token);

  if (!sites.some(s => s.siteUrl === SITE)) {
    console.log(`Requested property "${SITE}" not found. Accessible properties:`);
    for (const s of sites) console.log(`  - ${s.siteUrl} (${s.permissionLevel})`);
    process.exit(1);
  }

  // Also grab top pages across the entire sc-domain:gic.mx to discover any other subdomains getting traffic.
  const allDomainPages = await searchAnalytics(token, { dimensions: ['page'], rowLimit: 500 });
  const hostCounts = {};
  for (const r of allDomainPages) {
    try {
      const h = new URL(r.keys[0]).hostname;
      if (!hostCounts[h]) hostCounts[h] = { clicks: 0, impressions: 0, pages: 0 };
      hostCounts[h].clicks += r.clicks;
      hostCounts[h].impressions += r.impressions;
      hostCounts[h].pages += 1;
    } catch {}
  }

  // Keep configured hosts visible in the snapshot even before they have data.
  // excel.gic.mx is a new storefront: it should show as 0, not disappear.
  for (const target of TARGET_HOSTS) {
    if (!hostCounts[target.host]) hostCounts[target.host] = { clicks: 0, impressions: 0, pages: 0 };
  }

  const reports = {};
  for (const target of TARGET_HOSTS) {
    reports[target.key] = await fetchHostReport(token, target);
  }

  const outDir = join(ROOT, 'growth', 'snapshots', todayStr);
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, 'gsc-portfolio.json');
  writeFileSync(
    outFile,
    JSON.stringify(
      {
        site: SITE,
        days: DAYS,
        startDate,
        endDate,
        savedAt: new Date().toISOString(),
        hostSummary: hostCounts,
        reports,
      },
      null,
      2
    )
  );

  console.log(`GSC Portfolio Snapshot (${SITE}, ${startDate} → ${endDate}, ${DAYS} days)`);
  console.log(`Saved: ${outFile.replace(ROOT + '/', '')}\n`);
  console.log('All hosts on sc-domain:gic.mx:');
  for (const [h, s] of Object.entries(hostCounts).sort((a, b) => b[1].impressions - a[1].impressions)) {
    console.log(`  ${h.padEnd(28)} clicks=${String(s.clicks).padStart(5)}  impr=${String(s.impressions).padStart(6)}  pages=${s.pages}`);
  }

  for (const target of TARGET_HOSTS) {
    const rep = reports[target.key];
    console.log(`\n=== ${rep.host} (${rep.totals.clicks} clicks, ${rep.totals.impressions} impr, ${pct(rep.totals.ctr)} CTR) ===`);
    console.log('  Top pages (by impressions):');
    for (const p of [...rep.pages].sort((a, b) => b.impressions - a.impressions).slice(0, 8)) {
      const shortPath = p.keys[0].replace(/^https?:\/\/[^/]+/, '') || '/';
      console.log(`    ${String(p.clicks).padStart(4)} clicks | ${String(p.impressions).padStart(5)} impr | pos ${String(p.position).padStart(5)} | ${shortPath}`);
    }
    console.log('  Top queries (by impressions):');
    for (const q of [...rep.queries].sort((a, b) => b.impressions - a.impressions).slice(0, 8)) {
      console.log(`    ${String(q.clicks).padStart(4)} clicks | ${String(q.impressions).padStart(5)} impr | pos ${String(q.position).padStart(5)} | ${q.keys[0]}`);
    }
  }
}

main().catch(err => {
  console.error(`[gsc] ${err.message}`);
  process.exit(1);
});
