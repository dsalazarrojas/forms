#!/usr/bin/env node
// Fetch App Store Connect snapshots (reviews, performance overview, IAP/subscriptions)
// via the locally authenticated `asc` CLI (/opt/homebrew/bin/asc).
//
// Usage:
//   node scripts/fetch_asc_snapshot.mjs
//
// Saves to: growth/snapshots/YYYY-MM-DD/asc-portfolio.json

import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ASC_BIN = process.env.ASC_BIN || '/opt/homebrew/bin/asc';
const todayStr = new Date(Date.now() - 6 * 3600e3).toISOString().slice(0, 10);

const APPS = [
  { id: '1485932698', name: 'GIC Collect', suite: 'giccollect' },
  { id: '6754113283', name: 'GIC XLSForm Creation', suite: 'giccollect' },
  { id: '6754117644', name: 'GIC XLSForm Recovery', suite: 'giccollect' },
  { id: '6747465110', name: 'GIC Photo AI', suite: 'photo' },
  { id: '6842093113', name: 'PriceChecker Precios y Remates', suite: 'cazaremates' },
];

function runAscJson(args) {
  try {
    const out = execFileSync(ASC_BIN, [...args, '--output', 'json'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 30000,
    });
    return JSON.parse(out);
  } catch (err) {
    return { error: (err.stderr || err.message || 'asc command failed').toString().trim().slice(0, 240) };
  }
}

function summarizeReviews(raw) {
  const rows = Array.isArray(raw?.data) ? raw.data : [];
  const byRating = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  const byTerritory = {};
  let sum = 0;
  for (const r of rows) {
    const a = r.attributes || {};
    const rating = Number(a.rating) || 0;
    if (rating >= 1 && rating <= 5) {
      byRating[rating] += 1;
      sum += rating;
    }
    if (a.territory) byTerritory[a.territory] = (byTerritory[a.territory] || 0) + 1;
  }
  const sorted = [...rows].sort((a, b) =>
    String(b.attributes?.createdDate || '').localeCompare(String(a.attributes?.createdDate || ''))
  );
  return {
    total: rows.length,
    avgRating: rows.length ? Number((sum / rows.length).toFixed(2)) : null,
    byRating,
    topTerritories: Object.entries(byTerritory).sort((a, b) => b[1] - a[1]).slice(0, 12),
    recent: sorted.slice(0, 15).map(r => ({
      date: (r.attributes?.createdDate || '').slice(0, 10),
      rating: r.attributes?.rating,
      territory: r.attributes?.territory,
      title: r.attributes?.title || '',
      body: (r.attributes?.body || '').replace(/\s+/g, ' ').slice(0, 240),
    })),
  };
}

function main() {
  const apps = [];
  for (const app of APPS) {
    const reviewsRaw = runAscJson(['reviews', 'list', '--app', app.id, '--paginate']);
    const iapRaw = runAscJson(['iap', 'list', '--app', app.id]);
    const subsRaw = runAscJson(['subscriptions', 'groups', 'list', '--app', app.id]);
    const perfRaw = runAscJson(['performance', 'overview', '--app', app.id]);

    const reviews = reviewsRaw.error ? { error: reviewsRaw.error } : summarizeReviews(reviewsRaw);
    const iaps = Array.isArray(iapRaw?.data)
      ? iapRaw.data.map(x => ({
          id: x.id,
          name: x.attributes?.name,
          productId: x.attributes?.productId,
          type: x.attributes?.inAppPurchaseType,
          state: x.attributes?.state,
        }))
      : [];
    const subscriptionGroups = Array.isArray(subsRaw?.data)
      ? subsRaw.data.map(x => ({ id: x.id, referenceName: x.attributes?.referenceName }))
      : [];

    apps.push({
      ...app,
      reviews,
      iaps,
      subscriptionGroups,
      performance: perfRaw.error ? { error: perfRaw.error } : perfRaw,
    });
  }

  const outDir = join(ROOT, 'growth', 'snapshots', todayStr);
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, 'asc-portfolio.json');
  writeFileSync(outFile, JSON.stringify({ savedAt: new Date().toISOString(), apps }, null, 2));

  console.log(`App Store Connect Portfolio Snapshot (${todayStr})`);
  console.log(`Saved: ${outFile.replace(ROOT + '/', '')}\n`);
  for (const a of apps) {
    const rev = a.reviews?.error
      ? `reviews=ERR`
      : `reviews=${a.reviews.total} (avg ${a.reviews.avgRating ?? '—'}★)`;
    console.log(
      `  ${a.name.padEnd(32)} ${rev.padEnd(26)} iaps=${a.iaps.length}  subGroups=${a.subscriptionGroups.length}`
    );
  }
}

main();
