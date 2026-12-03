#!/usr/bin/env node
// Merge GA4 weekly activity by country (fetch_ga4_snapshot.mjs) with ASC trials and
// first payments by country (fetch_asc_snapshot.mjs) into one table.
//
// Answers: was there a usage peak compatible with a campaign? (several users, same
// country, same week, real submissions) and did that week convert?
//
// Usage: node scripts/build_activity_weekly.mjs [--weeks 6]
// Reads:  growth/snapshots/YYYY-MM-DD/{ga4-portfolio.json,asc-portfolio.json}
// Writes: growth/snapshots/YYYY-MM-DD/activity-weekly.json

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const todayStr = new Date(Date.now() - 6 * 3600e3).toISOString().slice(0, 10);
const argVal = (flag, fallback) => {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};
const SHOW_WEEKS = Math.max(1, parseInt(argVal('--weeks', '4'), 10) || 4);

const dir = join(ROOT, 'growth', 'snapshots', todayStr);
const gaFile = join(dir, 'ga4-portfolio.json');
const ascFile = join(dir, 'asc-portfolio.json');
if (!existsSync(gaFile) || !existsSync(ascFile)) {
  console.log(`[activity] faltan snapshots en ${dir} (corre fetch_ga4 y fetch_asc primero)`);
  process.exit(0);
}

const ga = JSON.parse(readFileSync(gaFile, 'utf8'));
const asc = JSON.parse(readFileSync(ascFile, 'utf8'));

const report = (ga.reports || []).find(r => r.countryWeekly?.rows?.length);
if (!report) {
  console.log('[activity] el snapshot de GA4 no trae countryWeekly (¿propiedad equivocada?)');
  process.exit(0);
}

const merged = new Map();
const keyOf = (w, c) => `${w}|${c}`;
const row = (week, country) => {
  const k = keyOf(week, country);
  if (!merged.has(k)) {
    merged.set(k, { week, country, users: 0, newUsers: 0, sessions: 0, captureUsers: 0, submitUsers: 0, trials: 0, firstPaid: 0 });
  }
  return merged.get(k);
};

for (const r of report.countryWeekly.rows) {
  const t = row(r.week, r.country);
  t.users = r.users;
  t.newUsers = r.newUsers;
  t.sessions = r.sessions;
  t.captureUsers = r.captureUsers;
  t.submitUsers = r.submitUsers;
}
for (const r of asc.subscriptionEvents?.weeklyByCountry || []) {
  const t = row(r.week, r.country);
  t.trials += r.trials || 0;
  t.firstPaid += r.firstPaid || 0;
}

const rows = [...merged.values()]
  .filter(r => r.users > 0 || r.trials > 0 || r.firstPaid > 0)
  .sort((a, b) => b.week.localeCompare(a.week) || b.users - a.users);

const out = {
  savedAt: new Date().toISOString(),
  source: { ga4Property: report.property, ga4Name: report.displayName, weeks: report.countryWeekly.weeks },
  rows,
};
writeFileSync(join(dir, 'activity-weekly.json'), JSON.stringify(out, null, 2));

const weeks = [...new Set(rows.map(r => r.week))].slice(0, SHOW_WEEKS);
console.log(`Actividad semanal por país (GA4 + App Store) — ${weeks[weeks.length - 1] ?? '—'} → ${weeks[0] ?? '—'}`);
console.log('semana  país  usuarios nuevos sesiones capturas envíos pruebas pagos');

// A campaign peak is relative to each country's own baseline: a country that normally has
// 1-2 devices jumping to 6 in a week is a signal; Nigeria at 300 is just a normal week.
const median = arr => {
  if (!arr.length) return 0;
  const s = [...arr].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const baseline = new Map();
for (const r of rows) {
  if (!baseline.has(r.country)) baseline.set(r.country, []);
  baseline.get(r.country).push(r.users);
}
const medians = new Map([...baseline].map(([c, v]) => [c, median(v)]));

const peaks = [];
for (const w of weeks) {
  const list = rows.filter(r => r.week === w);
  const withSubs = list.filter(r => r.submitUsers > 0).sort((a, b) => b.users - a.users);
  const show = (withSubs.length ? withSubs : list).slice(0, 6);
  for (const r of show) {
    console.log(
      `${r.week}  ${r.country.padEnd(4)} ${String(r.users).padStart(7)} ${String(r.newUsers).padStart(6)} ${String(r.sessions).padStart(8)} ${String(r.captureUsers).padStart(8)} ${String(r.submitUsers).padStart(6)} ${String(r.trials || '·').padStart(7)} ${String(r.firstPaid || '·').padStart(5)}`
    );
  }
  for (const r of list) {
    const med = medians.get(r.country) || 0;
    const ratio = med > 0 ? r.users / med : (r.users >= 5 ? 99 : 0);
    if (r.users >= 5 && ratio >= 2.5 && (r.submitUsers >= 3 || r.trials >= 3)) {
      peaks.push({ ...r, ratio: Number(ratio.toFixed(1)), median: med });
    }
  }
  console.log('');
}

if (peaks.length) {
  // A peak that converted (trials/payments) matters more than a pure usage spike.
  peaks.sort((a, b) => (b.trials > 0 || b.firstPaid > 0 ? 1 : 0) - (a.trials > 0 || a.firstPaid > 0 ? 1 : 0) || b.ratio - a.ratio);
  console.log('Posibles campañas (usuarios ≥2.5× la base del país, con envíos o pruebas):');
  for (const p of peaks.slice(0, 10)) {
    console.log(`  ${p.week} ${p.country}: ${p.users} usuarios (base ${p.median}, ×${p.ratio}), ${p.submitUsers} enviando, ${p.trials} pruebas, ${p.firstPaid} pagos`);
  }
} else {
  console.log('Sin picos compatibles con campaña en las semanas mostradas.');
}
