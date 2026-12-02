#!/usr/bin/env node
// Fetch RevenueCat v2 portfolio metrics (MRR, active subscribers, active trials,
// 28-day revenue, active users, new customers, apps, and products).
//
// Zero external dependencies (built-in fetch).
// Auth: REVENUECAT_API_KEY env var, or ~/.config/gic-growth/revenuecat.env
//
// Usage:
//   node scripts/fetch_revenuecat_snapshot.mjs
//
// Saves to: growth/snapshots/YYYY-MM-DD/revenuecat-portfolio.json

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const ENV_FILE = process.env.REVENUECAT_ENV_FILE || join(homedir(), '.config', 'gic-growth', 'revenuecat.env');
const API = 'https://api.revenuecat.com/v2';
const todayStr = new Date(Date.now() - 6 * 3600e3).toISOString().slice(0, 10);

function readApiKeys() {
  const keys = [];
  const seen = new Set();
  const add = (label, value) => {
    const v = String(value || '').trim();
    if (!v || v === 'sk_...' || seen.has(v)) return;
    seen.add(v);
    keys.push({ label, token: v });
  };
  for (const [k, v] of Object.entries(process.env)) {
    if (/^REVENUECAT(?:_[A-Z0-9]+)*_API_KEY$/.test(k)) add(k, v);
  }
  if (existsSync(ENV_FILE)) {
    const text = readFileSync(ENV_FILE, 'utf8');
    for (const line of text.split(/\r?\n/)) {
      const m = line.match(/^\s*(?:export\s+)?(REVENUECAT(?:_[A-Z0-9]+)*_API_KEY)\s*=\s*['"]?([^'"\s#]+)['"]?/);
      if (m) add(m[1], m[2]);
    }
  }
  return keys;
}

async function rcGet(token, path) {
  const res = await fetch(`${API}${path}`, {
    headers: { authorization: `Bearer ${token}`, accept: 'application/json' },
  });
  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    return { error: `${res.status}: ${body.message || body.error || 'request failed'}` };
  }
  return body;
}

async function main() {
  const keys = readApiKeys();
  if (!keys.length) {
    console.log(`[revenuecat] Skipped — no REVENUECAT_*_API_KEY found in env or ${ENV_FILE}`);
    console.log(`[revenuecat] Save your read-only API v2 keys to ${ENV_FILE}`);
    return;
  }

  const projects = [];
  const seenProjectIds = new Set();
  for (const { label, token } of keys) {
    const projectsResp = await rcGet(token, '/projects?limit=50');
    if (projectsResp.error) {
      projects.push({ keyLabel: label, error: projectsResp.error });
      continue;
    }
    for (const p of projectsResp.items || []) {
      if (seenProjectIds.has(p.id)) continue;
      seenProjectIds.add(p.id);
      const [overview, apps, products] = await Promise.all([
        rcGet(token, `/projects/${p.id}/metrics/overview`),
        rcGet(token, `/projects/${p.id}/apps?limit=50`),
        rcGet(token, `/projects/${p.id}/products?limit=100`),
      ]);
      projects.push({
        keyLabel: label,
        id: p.id,
        name: p.name,
        overview,
        apps: (apps.items || []).map(a => ({ id: a.id, name: a.name, type: a.type })),
        productsCount: (products.items || []).length,
      });
    }
  }

  const outDir = join(ROOT, 'growth', 'snapshots', todayStr);
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, 'revenuecat-portfolio.json');
  writeFileSync(outFile, JSON.stringify({ savedAt: new Date().toISOString(), projects }, null, 2));

  console.log(`RevenueCat Portfolio Snapshot (${todayStr})`);
  console.log(`Saved: ${outFile.replace(ROOT + '/', '')}\n`);
  for (const p of projects) {
    console.log(`=== ${p.name} (${p.id}) ===`);
    if (p.overview?.error) {
      console.log(`  overview error: ${p.overview.error}`);
      continue;
    }
    for (const m of p.overview?.metrics || []) {
      console.log(`  ${String(m.name || m.id).padEnd(26)} ${m.value} ${m.unit || ''} (${m.period || ''})`);
    }
  }
}

main().catch(err => {
  console.error(`[revenuecat] ${err.message}`);
  process.exit(1);
});
