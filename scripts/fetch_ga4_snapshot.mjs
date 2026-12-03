#!/usr/bin/env node
// Fetch Google Analytics 4 (web + Firebase iOS/Android) snapshots for all properties
// accessible to the Google service account (default: ../cazaRemates/private/gsc-service-account.json).
//
// Zero external dependencies (RS256 JWT via node:crypto + built-in fetch).
// Usage:
//   node scripts/fetch_ga4_snapshot.mjs [--days 28]
//
// Saves to: growth/snapshots/YYYY-MM-DD/ga4-portfolio.json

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

const DAYS = Math.max(1, Math.min(365, parseInt(argVal('--days', '28'), 10) || 28));
const SCOPE = 'https://www.googleapis.com/auth/analytics.readonly';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const ADMIN_API = 'https://analyticsadmin.googleapis.com/v1beta/accountSummaries';
const DATA_API = 'https://analyticsdata.googleapis.com/v1beta';

const todayStr = new Date(Date.now() - 6 * 3600e3).toISOString().slice(0, 10);
const b64url = buf => Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

function readKey() {
  if (!existsSync(KEY_FILE)) {
    throw new Error(`Service account key not found at ${KEY_FILE}`);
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

async function listProperties(token) {
  const res = await fetch(`${ADMIN_API}?pageSize=200`, {
    headers: { authorization: `Bearer ${token}` },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { error: `${res.status}: ${body.error?.message || 'unable to list GA4 properties'}` };
  }
  const props = [];
  for (const acc of body.accountSummaries || []) {
    for (const p of acc.propertySummaries || []) {
      props.push({
        account: acc.displayName,
        property: p.property, // e.g. "properties/123456789"
        displayName: p.displayName,
        propertyType: p.propertyType,
      });
    }
  }
  return { properties: props };
}

async function runReport(token, propertyPath, payload) {
  const res = await fetch(`${DATA_API}/${propertyPath}:runReport`, {
    method: 'POST',
    headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      dateRanges: [{ startDate: `${DAYS}daysAgo`, endDate: 'today' }],
      ...payload,
    }),
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { error: `${res.status}: ${body.error?.message || 'report failed'}` };
  }
  return (body.rows || []).map(r => ({
    dims: (r.dimensionValues || []).map(d => d.value),
    metrics: (r.metricValues || []).map(m => Number(m.value)),
  }));
}

const APP_PROPERTY = process.env.GA4_APP_PROPERTY || 'properties/422954061';
const WEEKS = Math.min(26, Math.max(4, parseInt(process.env.GA4_WEEKS || '12', 10) || 12));

// Weekly activity by country for the app property. This is how a campaign peak shows up
// (several users, same country, same week, real submissions) without any new event.
async function fetchCountryWeekly(token, prop, weeks = WEEKS) {
  const dateRanges = [{ startDate: `${weeks * 7}daysAgo`, endDate: 'today' }];
  // countryId = ISO-3166 alpha-2, the same code Apple reports, so the merge with ASC
  // (which uses 'NG', 'SC', …) works. `country` would give "Nigeria" and never match.
  const dims = [{ name: 'yearWeek' }, { name: 'countryId' }];
  const evFilter = name => ({ filter: { fieldName: 'eventName', stringFilter: { matchType: 'EXACT', value: name } } });
  const [base, capture, submit] = await Promise.all([
    runReport(token, prop.property, {
      dateRanges, dimensions: dims, limit: 5000,
      metrics: [{ name: 'activeUsers' }, { name: 'newUsers' }, { name: 'sessions' }],
      orderBys: [{ dimension: { dimensionName: 'yearWeek' }, desc: true }],
    }),
    runReport(token, prop.property, {
      dateRanges, dimensions: dims, limit: 5000,
      metrics: [{ name: 'totalUsers' }], dimensionFilter: evFilter('NewInstances'),
    }),
    runReport(token, prop.property, {
      dateRanges, dimensions: dims, limit: 5000,
      metrics: [{ name: 'totalUsers' }], dimensionFilter: evFilter('SendInstances'),
    }),
  ]);
  if (!Array.isArray(base)) return { weeks, error: base?.error || 'country weekly failed' };

  const map = new Map();
  const touch = (week, country) => {
    const key = `${week}|${country}`;
    if (!map.has(key)) map.set(key, { week, country, users: 0, newUsers: 0, sessions: 0, captureUsers: 0, submitUsers: 0 });
    return map.get(key);
  };
  for (const r of base) {
    const [week, country] = r.dims;
    const row = touch(week, country);
    row.users = r.metrics[0] || 0;
    row.newUsers = r.metrics[1] || 0;
    row.sessions = r.metrics[2] || 0;
  }
  if (Array.isArray(capture)) for (const r of capture) touch(r.dims[0], r.dims[1]).captureUsers = r.metrics[0] || 0;
  if (Array.isArray(submit)) for (const r of submit) touch(r.dims[0], r.dims[1]).submitUsers = r.metrics[0] || 0;

  const rows = [...map.values()].filter(r => r.users > 0).sort((a, b) => b.week.localeCompare(a.week) || b.users - a.users);
  return { weeks, from: rows.length ? rows[rows.length - 1].week : null, to: rows.length ? rows[0].week : null, rows };
}

async function fetchPropertyReport(token, prop) {
  const isApp = prop.property === APP_PROPERTY;
  const [summary, events, sources, screens, countryWeekly] = await Promise.all([
    runReport(token, prop.property, {
      metrics: [{ name: 'activeUsers' }, { name: 'sessions' }, { name: 'eventCount' }],
    }),
    runReport(token, prop.property, {
      dimensions: [{ name: 'eventName' }],
      metrics: [{ name: 'eventCount' }, { name: 'totalUsers' }],
      orderBys: [{ metric: { metricName: 'eventCount' }, desc: true }],
      limit: 250,
    }),
    runReport(token, prop.property, {
      dimensions: [{ name: 'sessionSourceMedium' }],
      metrics: [{ name: 'sessions' }, { name: 'activeUsers' }],
      orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
      limit: 15,
    }),
    runReport(token, prop.property, {
      dimensions: [{ name: 'unifiedScreenName' }],
      metrics: [{ name: 'screenPageViews' }, { name: 'activeUsers' }],
      orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
      limit: 20,
    }),
    isApp ? fetchCountryWeekly(token, prop) : Promise.resolve(null),
  ]);

  const totalsRow = Array.isArray(summary) && summary[0] ? summary[0].metrics : [0, 0, 0];
  return {
    ...prop,
    totals: {
      activeUsers: totalsRow[0] || 0,
      sessions: totalsRow[1] || 0,
      eventCount: totalsRow[2] || 0,
    },
    events: Array.isArray(events)
      ? events.map(r => ({ event: r.dims[0], count: r.metrics[0], users: r.metrics[1] }))
      : events,
    sources: Array.isArray(sources)
      ? sources.map(r => ({ sourceMedium: r.dims[0], sessions: r.metrics[0], users: r.metrics[1] }))
      : sources,
    topScreens: Array.isArray(screens)
      ? screens.map(r => ({ screen: r.dims[0], views: r.metrics[0], users: r.metrics[1] }))
      : screens,
    ...(countryWeekly ? { countryWeekly } : {}),
  };
}

async function main() {
  const key = readKey();
  const token = await accessToken(key);
  const discovered = await listProperties(token);

  if (discovered.error) {
    console.log(`[ga4] Skipped — ${discovered.error}`);
    console.log(`[ga4] Enable Analytics Admin + Data APIs and add ${key.client_email} as Viewer in GA4.`);
    return;
  }

  const properties = discovered.properties || [];
  if (!properties.length) {
    console.log(`[ga4] No GA4/Firebase properties accessible yet for ${key.client_email}.`);
    console.log(`[ga4] Add ${key.client_email} as Viewer on your GA4 Account to grant access to all properties.`);
    return;
  }

  const reports = [];
  for (const prop of properties) {
    reports.push(await fetchPropertyReport(token, prop));
  }

  const outDir = join(ROOT, 'growth', 'snapshots', todayStr);
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, 'ga4-portfolio.json');
  writeFileSync(
    outFile,
    JSON.stringify({ days: DAYS, savedAt: new Date().toISOString(), serviceAccount: key.client_email, reports }, null, 2)
  );

  console.log(`GA4 & Firebase Portfolio Snapshot (${DAYS} days, ${todayStr})`);
  console.log(`Saved: ${outFile.replace(ROOT + '/', '')}\n`);
  for (const r of reports) {
    console.log(
      `  ${r.displayName.padEnd(32)} users=${String(r.totals.activeUsers).padStart(6)}  sessions=${String(r.totals.sessions).padStart(6)}  events=${String(r.totals.eventCount).padStart(7)}`
    );
  }
}

main().catch(err => {
  console.error(`[ga4] ${err.message}`);
  process.exit(1);
});
