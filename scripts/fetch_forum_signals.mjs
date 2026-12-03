#!/usr/bin/env node
// Forum demand signals: crawl the ODK and KoboToolbox communities (both Discourse) for
// recurring manual tasks that could justify a tool. Not a scraper of HTML: uses the public
// JSON API, slowly and with a user agent.
//
// Usage:
//   node scripts/fetch_forum_signals.mjs [--sleep 4000] [--max 12]
//
// Writes: growth/forum/YYYY-MM-DD.json
//
// The crawl answers "how many different people, in how many different threads, over how
// long" per intent. It does NOT decide if a tool is worth building: that is the rubric in
// growth/FORUM_ANALYST.md.

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const todayStr = new Date(Date.now() - 6 * 3600e3).toISOString().slice(0, 10);

const argVal = (flag, fallback) => {
  const i = process.argv.indexOf(flag);
  return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
};
const SLEEP_MS = Math.max(1500, parseInt(argVal('--sleep', '4000'), 10) || 4000);
const MAX_HITS = Math.max(3, parseInt(argVal('--max', '12'), 10) || 12);

const HOSTS = [
  { id: 'odk', name: 'ODK Forum', base: 'https://forum.getodk.org' },
  { id: 'kobo', name: 'KoboToolbox Community', base: 'https://community.kobotoolbox.org' },
];

// Intents = a repeated job someone does before/after a campaign or a form revision.
const INTENTS = [
  { id: 'compare_versions', label: 'Comparar dos versiones de un formulario', query: 'compare xlsform versions' },
  { id: 'form_updates', label: 'Cambiar el formulario sin perder datos ya recolectados', query: 'update form after data collection' },
  { id: 'logic_testing', label: 'Probar saltos y lógica antes de salir a campo', query: 'test skip logic' },
  { id: 'translations', label: 'Traducciones que faltan o se rompen', query: 'xlsform translation missing' },
  { id: 'mixed_devices', label: 'Equipos con iPhone y Android a la vez', query: 'iphone collect ios' },
  { id: 'media', label: 'Fotos, firmas y adjuntos', query: 'signature photo upload' },
  { id: 'offline_maps', label: 'Mapas y GPS sin conexión', query: 'offline maps' },
  { id: 'excel_to_xlsform', label: 'Convertir Excel existente a XLSForm', query: 'excel to xlsform convert' },
];

const sleep = ms => new Promise(r => setTimeout(r, ms));

async function getJson(url, attempt = 0) {
  try {
    const res = await fetch(url, {
      headers: { 'user-agent': 'gic-research/1.0 (+https://gic.mx; monthly forum review)' },
      signal: AbortSignal.timeout(25000),
    });
    if (res.status === 429 || res.status >= 500) throw new Error(`HTTP ${res.status}`);
    if (!res.ok) return null;
    return await res.json();
  } catch (err) {
    if (attempt < 2) {
      await sleep(15000 * (attempt + 1));
      return getJson(url, attempt + 1);
    }
    return { error: String(err).slice(0, 120) };
  }
}

const quarter = iso => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '?';
  return `${d.getUTCFullYear()}-Q${Math.floor(d.getUTCMonth() / 3) + 1}`;
};

async function search(host, intent) {
  const url = `${host.base}/search.json?q=${encodeURIComponent(intent.query)}`;
  const data = await getJson(url);
  if (!data) return { error: 'no json' };
  if (data.error) return { error: data.error };

  const topics = new Map();
  for (const t of data.topics || []) {
    topics.set(t.id, {
      id: t.id,
      title: t.title || '',
      url: `${host.base}/t/${t.slug || 'topic'}/${t.id}`,
      created: t.created_at || '',
      posts: t.posts_count || 0,
    });
  }
  const authors = new Set();
  for (const p of data.posts || []) {
    if (p.username) authors.add(p.username);
  }
  const list = [...topics.values()].slice(0, MAX_HITS);
  const quarters = new Set(list.map(t => quarter(t.created)));
  return {
    query: intent.query,
    topics: topics.size,
    authors: authors.size,
    quarters: [...quarters].filter(q => q !== '?').sort(),
    latest: list.map(t => t.created).sort().pop() || null,
    evidence: list
      .sort((a, b) => String(b.created).localeCompare(String(a.created)))
      .slice(0, 3)
      .map(t => ({ title: t.title, url: t.url, created: t.created.slice(0, 10), posts: t.posts })),
  };
}

async function main() {
  const results = [];
  for (const host of HOSTS) {
    for (const intent of INTENTS) {
      process.stdout.write(`[forum] ${host.id}/${intent.id} … `);
      const r = await search(host, intent);
      if (r.error) {
        console.log(`error (${r.error})`);
      } else {
        console.log(`${r.topics} temas, ${r.authors} autores, ${r.quarters.length} trimestres`);
      }
      results.push({ host: host.id, hostName: host.name, intent: intent.id, label: intent.label, ...r });
      await sleep(SLEEP_MS);
    }
  }

  // A candidate needs several people, several threads and repetition over time; a single
  // thread with one author is a support question, not a market.
  const candidates = results
    .filter(r => !r.error)
    .map(r => ({ ...r, score: r.authors * 2 + r.topics + r.quarters.length * 3 }))
    .filter(r => r.topics >= 2 && r.authors >= 3 && r.quarters.length >= 1)
    .sort((a, b) => b.score - a.score);

  const outDir = join(ROOT, 'growth', 'forum');
  mkdirSync(outDir, { recursive: true });
  const outFile = join(outDir, `${todayStr}.json`);
  writeFileSync(outFile, JSON.stringify({ savedAt: new Date().toISOString(), hosts: HOSTS.map(h => h.id), results, candidates }, null, 2));

  console.log(`\nGuardado: ${outFile.replace(ROOT + '/', '')}`);
  if (!candidates.length) {
    console.log('Sin candidatos que superen el umbral (2+ temas, 3+ autores).');
    return;
  }
  console.log('\nCandidatos por evidencia (autor/tema/trimestre):');
  for (const c of candidates.slice(0, 10)) {
    console.log(`  [${c.host}] ${c.label}`);
    console.log(`      ${c.topics} temas · ${c.authors} autores · ${c.quarters.length} trimestres · últ.: ${c.latest ? c.latest.slice(0, 10) : '—'}`);
    for (const e of c.evidence.slice(0, 2)) console.log(`      · ${e.title.slice(0, 78)} (${e.created})`);
  }
}

main();
