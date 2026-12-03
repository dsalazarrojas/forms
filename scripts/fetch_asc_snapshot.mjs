#!/usr/bin/env node
// Fetch App Store Connect snapshots (reviews, performance overview, IAP/subscriptions)
// via the locally authenticated `asc` CLI (/opt/homebrew/bin/asc).
//
// Usage:
//   node scripts/fetch_asc_snapshot.mjs
//
// Saves to: growth/snapshots/YYYY-MM-DD/asc-portfolio.json

import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ASC_BIN = process.env.ASC_BIN || '/opt/homebrew/bin/asc';
const VENDOR_ID = process.env.ASC_VENDOR_ID || '85006654';
const SALES_PROFILE = process.env.ASC_SALES_PROFILE || 'sales';
const REVIEW_PROFILE = process.env.ASC_REVIEW_PROFILE || 'testflight';
const mxDay = offset => new Date(Date.now() - 6 * 3600e3 - offset * 86400e3).toISOString().slice(0, 10);
const todayStr = mxDay(0);

const APPS = [
  { id: '1485932698', name: 'GIC Collect', suite: 'giccollect' },
  { id: '6754113283', name: 'GIC XLSForm Creation', suite: 'giccollect' },
  { id: '6754117644', name: 'GIC XLSForm Recovery', suite: 'giccollect' },
  { id: '6747465110', name: 'GIC Photo AI', suite: 'photo' },
  { id: '6842093113', name: 'PriceChecker Precios y Remates', suite: 'cazaremates' },
];

function runAscJson(args, profile = REVIEW_PROFILE) {
  try {
    const out = execFileSync(ASC_BIN, ['--profile', profile, ...args, '--output', 'json'], {
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'pipe'],
      timeout: 30000,
    });
    return JSON.parse(out);
  } catch (err) {
    return { error: (err.stderr || err.message || 'asc command failed').toString().trim().slice(0, 240) };
  }
}

function parseTsv(filePath) {
  const lines = readFileSync(filePath, 'utf8').trim().split(/\r?\n/).map(l => l.split('\t'));
  const hdr = lines[0] || [];
  return lines.slice(1).map(r => Object.fromEntries(hdr.map((h, i) => [h, r[i] ?? ''])));
}

const SUB_LOOKBACK_DAYS = Math.min(14, Math.max(2, parseInt(process.env.ASC_SUBS_LOOKBACK_DAYS || '7', 10) || 7));
const EVENT_WINDOW_DAYS = Math.min(120, Math.max(7, parseInt(process.env.ASC_EVENT_DAYS || '28', 10) || 28));

// Apple publishes daily reports with a 1-3 day lag, and older than 365 days are gone.
// Never trust a single date: walk back until one is available.
function downloadSalesReport(type, subtype, dateStr, tag) {
  const tmpTsv = join(tmpdir(), `asc-${tag}-${dateStr}.tsv`);
  const tmpGz = `${tmpTsv}.gz`;
  try {
    const out = execFileSync(
      ASC_BIN,
      [
        '--profile', SALES_PROFILE,
        'analytics', 'sales',
        '--vendor', VENDOR_ID,
        '--type', type,
        '--subtype', subtype,
        '--frequency', 'DAILY',
        '--date', dateStr,
        '--decompress',
        '--allow-missing',
        '--output', tmpTsv,
      ],
      { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 30000 }
    );
    const meta = JSON.parse(out);
    // On success `asc` omits `available` entirely; it only sends `available:false` when missing.
    if (meta.available === false || !existsSync(tmpTsv)) return { ok: false, date: dateStr, reason: 'not-published' };
    return { ok: true, date: dateStr, rows: parseTsv(tmpTsv) };
  } catch (err) {
    return { ok: false, date: dateStr, reason: (err.stderr || err.message || 'report failed').toString().trim().slice(0, 160) };
  } finally {
    for (const f of [tmpTsv, tmpGz]) {
      try { if (existsSync(f)) unlinkSync(f); } catch {}
    }
  }
}

function fetchSubscriptionsSummary() {
  const tried = [];
  for (let off = 2; off <= SUB_LOOKBACK_DAYS + 1; off++) {
    const date = mxDay(off);
    const report = downloadSalesReport('SUBSCRIPTION', 'SUMMARY', date, 'subs');
    if (!report.ok) {
      tried.push(`${date} (${report.reason})`);
      continue;
    }
    let activePaid = 0, activeTrial = 0, billingRetry = 0, gracePeriod = 0;
    const byPlan = {}, byCountry = {};
    for (const r of report.rows) {
      const paid =
        (parseInt(r['Active Standard Price Subscriptions'], 10) || 0) +
        (parseInt(r['Active Pay Up Front Introductory Offer Subscriptions'], 10) || 0) +
        (parseInt(r['Active Pay As You Go Introductory Offer Subscriptions'], 10) || 0);
      const trial = parseInt(r['Active Free Trial Introductory Offer Subscriptions'], 10) || 0;
      const br = parseInt(r['Billing Retry'], 10) || 0;
      const gr = parseInt(r['Grace Period'], 10) || 0;
      activePaid += paid;
      activeTrial += trial;
      billingRetry += br;
      gracePeriod += gr;
      const plan = r['Subscription Name'] || r['Subscription Apple ID'];
      const c = r['Country'];
      if (paid || trial) {
        byPlan[plan] = byPlan[plan] || { paid: 0, trial: 0 };
        byPlan[plan].paid += paid;
        byPlan[plan].trial += trial;
        byCountry[c] = byCountry[c] || { paid: 0, trial: 0 };
        byCountry[c].paid += paid;
        byCountry[c].trial += trial;
      }
    }
    return {
      date,
      available: true,
      activePaid,
      activeTrial,
      billingRetry,
      gracePeriod,
      // Paying subscribers in billing retry still have access while Apple retries.
      withAccess: activePaid + billingRetry + gracePeriod,
      atRiskPct: activePaid + billingRetry > 0
        ? Number(((100 * billingRetry) / (activePaid + billingRetry)).toFixed(1))
        : null,
      byPlan,
      topCountries: Object.entries(byCountry)
        .sort((a, b) => (b[1].paid + b[1].trial) - (a[1].paid + a[1].trial))
        .slice(0, 20),
    };
  }
  return { available: false, tried };
}

// Rolling window of SUBSCRIPTION_EVENT reports: separates new paid starts, renewals,
// voluntary cancellations and the billing-retry leak (the metric that decides growth).
function fetchSubscriptionEvents(days = EVENT_WINDOW_DAYS) {
  const acc = {
    trialsStarted: 0, firstPaid: 0, renewals: 0, recovered: 0,
    enteredRetry: 0, canceledFromRetry: 0, voluntaryCancels: 0,
    reactivations: 0, refunds: 0,
  };
  const byCountry = {};
  const covered = [];
  const skipped = [];
  for (let off = 2; off < 2 + days; off++) {
    const date = mxDay(off);
    const report = downloadSalesReport('SUBSCRIPTION_EVENT', 'SUMMARY', date, 'evt');
    if (!report.ok) {
      skipped.push(date);
      continue;
    }
    covered.push(date);
    for (const r of report.rows) {
      const ev = r['Event'] || '';
      const country = r['Country'] || '??';
      if (ev === 'Start Introductory Offer') acc.trialsStarted += 1;
      else if (ev === 'Paid Subscription from Introductory Offer' || ev === 'Paid Subscription from Promotional Offer' || ev === 'Subscribe') acc.firstPaid += 1;
      else if (ev === 'Renew') acc.renewals += 1;
      else if (ev === 'Renewal from Billing Retry') acc.recovered += 1;
      else if (ev === 'Canceled from Billing Retry') acc.canceledFromRetry += 1;
      else if (ev === 'Cancel') acc.voluntaryCancels += 1;
      else if (ev === 'Refund') acc.refunds += 1;
      if (ev.startsWith('Reactivat')) acc.reactivations += 1;
      if (ev.startsWith('Billing Retry')) acc.enteredRetry += 1;
      if (ev === 'Start Introductory Offer' || ev.startsWith('Paid Subscription') || ev === 'Subscribe') {
        byCountry[country] = (byCountry[country] || 0) + 1;
      }
    }
  }
  const resolved = acc.recovered + acc.canceledFromRetry;
  return {
    days,
    from: covered.length ? covered[covered.length - 1] : null,
    to: covered.length ? covered[0] : null,
    daysCovered: covered.length,
    daysSkipped: skipped.length,
    ...acc,
    retryRecoveryRate: resolved > 0 ? Number(((100 * acc.recovered) / resolved).toFixed(1)) : null,
    paidStartsByCountry: Object.entries(byCountry).sort((a, b) => b[1] - a[1]).slice(0, 15),
  };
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

  const subscriptionsSummary = fetchSubscriptionsSummary();
  const subscriptionEvents = fetchSubscriptionEvents();

  const outDir = join(ROOT, 'growth', 'snapshots', todayStr);
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, 'asc-portfolio.json');
  writeFileSync(
    outFile,
    JSON.stringify({ savedAt: new Date().toISOString(), vendorId: VENDOR_ID, subscriptionsSummary, subscriptionEvents, apps }, null, 2)
  );

  console.log(`App Store Connect Portfolio Snapshot (${todayStr})`);
  console.log(`Saved: ${outFile.replace(ROOT + '/', '')}\n`);
  if (subscriptionsSummary.available) {
    console.log(
      `Subscriptions (${subscriptionsSummary.date}): paid=${subscriptionsSummary.activePaid}, trial=${subscriptionsSummary.activeTrial}, retry=${subscriptionsSummary.billingRetry} (${subscriptionsSummary.atRiskPct ?? '—'}% del grupo), grace=${subscriptionsSummary.gracePeriod}, con acceso=${subscriptionsSummary.withAccess}`
    );
  } else {
    console.log(`Subscriptions: sin reporte disponible — ${(subscriptionsSummary.tried || []).slice(-3).join(' | ')}`);
  }
  if (subscriptionEvents.daysCovered > 0) {
    console.log(
      `Retención ${subscriptionEvents.days}d (${subscriptionEvents.from} → ${subscriptionEvents.to}): trials=${subscriptionEvents.trialsStarted}, primerPago=${subscriptionEvents.firstPaid}, retryIn=${subscriptionEvents.enteredRetry}, recuperados=${subscriptionEvents.recovered}, perdidos=${subscriptionEvents.canceledFromRetry} (recuperación ${subscriptionEvents.retryRecoveryRate ?? '—'}%), cancels=${subscriptionEvents.voluntaryCancels}, reactivaciones=${subscriptionEvents.reactivations}, refunds=${subscriptionEvents.refunds}\n`
    );
  } else {
    console.log(`Retención ${subscriptionEvents.days}d: sin reportes de eventos disponibles (${subscriptionEvents.daysSkipped} fechas vacías)\n`);
  }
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
