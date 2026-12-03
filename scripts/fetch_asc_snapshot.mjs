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

// ISO 8601 week (YYYYWW), the same shape GA4 returns for `yearWeek`.
function isoWeekOf(dateStr) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  const day = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - day);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  const week = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
  return `${d.getUTCFullYear()}${String(week).padStart(2, '0')}`;
}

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
// It also detects "team signals": 3+ starts in the same country inside 7 days, which is
// how a group/campaign buys (several devices, same week), without needing app logs.
const TEAM_WINDOW_DAYS = Math.min(120, Math.max(28, parseInt(process.env.ASC_TEAM_DAYS || '56', 10) || 56));

// Apple groups identical rows and reports how many subscribers they cover in `Quantity`.
// Counting rows instead of quantities understates trials, cancels and retries.
function qtyOf(r) {
  const n = parseInt(r['Quantity'], 10);
  return Number.isFinite(n) && n > 0 ? n : 1;
}

function bestClusterWindow(list, gapDays = 7, minCount = 3) {
  const dates = [...new Set(list.map(r => r.date))].sort();
  let best = null;
  for (let i = 0; i < dates.length; i++) {
    const end = new Date(Date.parse(dates[i]) + gapDays * 864e5).toISOString().slice(0, 10);
    const inWindow = list.filter(r => r.date >= dates[i] && r.date <= end);
    const count = inWindow.reduce((n, r) => n + (r.qty || 1), 0);
    if (!best || count > best.count) best = { from: dates[i], to: end, count, rows: inWindow };
  }
  if (!best || best.count < minCount) return null;
  const plans = {};
  for (const r of best.rows) plans[r.plan || '?'] = (plans[r.plan || '?'] || 0) + (r.qty || 1);
  return { starts: best.count, rows: best.rows.length, from: best.from, to: best.to, plans };
}

function clusterByCountry(rows, gapDays = 7, minCount = 3) {
  const by = new Map();
  for (const r of rows) {
    if (!by.has(r.country)) by.set(r.country, []);
    by.get(r.country).push(r);
  }
  const out = [];
  for (const [country, list] of by) {
    const c = bestClusterWindow(list, gapDays, minCount);
    if (c) out.push({ country, ...c });
  }
  return out.sort((a, b) => b.starts - a.starts);
}

function fetchSubscriptionEvents(days = EVENT_WINDOW_DAYS) {
  const maxDays = Math.max(days, TEAM_WINDOW_DAYS);
  const rowsInWindow = [];
  const covered = [];
  const dates = [];
  for (let off = 2; off < 2 + maxDays; off++) dates.push(mxDay(off));

  // Apple lags or times out on individual days; skipping them silently undercounts every
  // metric (24 of 90 days were lost before this retry pass).
  const ok = new Set();
  for (let attempt = 0; attempt < 2; attempt++) {
    for (const date of dates) {
      if (ok.has(date)) continue;
      const report = downloadSalesReport('SUBSCRIPTION_EVENT', 'SUMMARY', date, 'evt');
      if (!report.ok) continue;
      ok.add(date);
      covered.push(date);
      for (const r of report.rows) {
        rowsInWindow.push({
          date,
          event: r['Event'] || '',
          country: r['Country'] || '??',
          plan: r['Subscription Name'] || '',
          qty: qtyOf(r),
        });
      }
    }
  }
  const skipped = dates.filter(d => !ok.has(d));

  const retentionFrom = mxDay(days + 1);
  const acc = {
    trialsStarted: 0, firstPaid: 0, renewals: 0, recovered: 0,
    enteredRetry: 0, canceledFromRetry: 0, voluntaryCancels: 0,
    reactivations: 0, refunds: 0,
  };
  const starts = { paid: [], trials: [] };
  const paidByCountry = {}, trialByCountry = {};

  for (const r of rowsInWindow) {
    const ev = r.event;
    const q = r.qty;
    const inRetention = r.date >= retentionFrom;
    if (ev === 'Start Introductory Offer') {
      if (inRetention) acc.trialsStarted += q;
      starts.trials.push(r);
      if (inRetention) trialByCountry[r.country] = (trialByCountry[r.country] || 0) + q;
    } else if (ev === 'Paid Subscription from Introductory Offer' || ev === 'Paid Subscription from Promotional Offer' || ev === 'Subscribe') {
      if (inRetention) acc.firstPaid += q;
      starts.paid.push(r);
      if (inRetention) paidByCountry[r.country] = (paidByCountry[r.country] || 0) + q;
    }
    else if (ev === 'Renew') { if (inRetention) acc.renewals += q; }
    else if (ev === 'Renewal from Billing Retry') { if (inRetention) acc.recovered += q; }
    else if (ev === 'Canceled from Billing Retry') { if (inRetention) acc.canceledFromRetry += q; }
    else if (ev === 'Cancel') { if (inRetention) acc.voluntaryCancels += q; }
    else if (ev === 'Refund') { if (inRetention) acc.refunds += q; }
    if (inRetention && ev.startsWith('Reactivat')) acc.reactivations += q;
    if (inRetention && ev.startsWith('Billing Retry')) acc.enteredRetry += q;
  }

  const resolved = acc.recovered + acc.canceledFromRetry;
  const paidClusters = clusterByCountry(starts.paid);
  const trialClusters = clusterByCountry(starts.trials);
  const totalPaid = starts.paid.reduce((n, r) => n + r.qty, 0);
  const totalTrials = starts.trials.reduce((n, r) => n + r.qty, 0);
  const inPaidClusters = paidClusters.reduce((n, c) => n + c.starts, 0);
  const byCountry = (obj) => Object.entries(obj).sort((a, b) => b[1] - a[1]).slice(0, 15);

  // Week × country for the activity view (merged with GA4 by build_activity_weekly.mjs).
  const weekMap = new Map();
  const weekRow = (week, country) => {
    const key = `${week}|${country}`;
    if (!weekMap.has(key)) weekMap.set(key, { week, country, trials: 0, firstPaid: 0 });
    return weekMap.get(key);
  };
  for (const r of starts.trials) weekRow(isoWeekOf(r.date), r.country).trials += r.qty;
  for (const r of starts.paid) weekRow(isoWeekOf(r.date), r.country).firstPaid += r.qty;

  return {
    days,
    teamWindowDays: TEAM_WINDOW_DAYS,
    from: covered.length ? covered[covered.length - 1] : null,
    to: covered.length ? covered[0] : null,
    daysCovered: covered.length,
    daysSkipped: skipped.length,
    ...acc,
    retryRecoveryRate: resolved > 0 ? Number(((100 * acc.recovered) / resolved).toFixed(1)) : null,
    firstPaidByCountry: byCountry(paidByCountry),
    trialsByCountry: byCountry(trialByCountry),
    weeklyByCountry: [...weekMap.values()].sort((a, b) => b.week.localeCompare(a.week) || (b.trials + b.firstPaid) - (a.trials + a.firstPaid)),
    teamSignals: {
      windowDays: TEAM_WINDOW_DAYS,
      paidStartsInWindow: totalPaid,
      trialsInWindow: totalTrials,
      clusters: paidClusters.slice(0, 10),
      clusterSharePct: totalPaid > 0 ? Number(((100 * inPaidClusters) / totalPaid).toFixed(1)) : null,
      trialClusters: trialClusters.slice(0, 10),
    },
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
      `Retención ${subscriptionEvents.days}d (${subscriptionEvents.from} → ${subscriptionEvents.to}): trials=${subscriptionEvents.trialsStarted}, primerPago=${subscriptionEvents.firstPaid}, retryIn=${subscriptionEvents.enteredRetry}, recuperados=${subscriptionEvents.recovered}, perdidos=${subscriptionEvents.canceledFromRetry} (recuperación ${subscriptionEvents.retryRecoveryRate ?? '—'}%), cancels=${subscriptionEvents.voluntaryCancels}, reactivaciones=${subscriptionEvents.reactivations}, refunds=${subscriptionEvents.refunds}`
    );
    const ts = subscriptionEvents.teamSignals;
    const fmt = c => `${c.country} ${c.starts} (${c.from}→${c.to})`;
    console.log(
      `Equipos ${ts.windowDays}d: ${subscriptionEvents.trialsStarted} trials y ${subscriptionEvents.firstPaid} primeros pagos (ventana ${ts.windowDays}d: ${ts.trialsInWindow} y ${ts.paidStartsInWindow}); ${ts.clusterSharePct ?? 0}% de los pagos en grupos de 3+ en 7 días${ts.clusters.length ? ' — ' + ts.clusters.slice(0, 5).map(fmt).join(' | ') : ''}`
    );
    if (ts.trialClusters.length) {
      console.log(`Trials en grupo: ${ts.trialClusters.slice(0, 4).map(fmt).join(' | ')}\n`);
    } else {
      console.log('');
    }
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
