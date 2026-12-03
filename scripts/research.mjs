#!/usr/bin/env node
// Research ledger: an append-only JSONL of findings the agent can read and extend.
// No database, no dependencies.
//
// Usage:
//   node scripts/research.mjs add --title "..." [--task "..."] [--evidence url1,url2] \
//        [--source forum|app|asc|support|idea] [--status candidate|guide|tool|discarded|shipped] \
//        [--recurrence "..."] [--gap "..."] [--notes "..."]
//   node scripts/research.mjs list [--status candidate] [--limit 20]
//   node scripts/research.mjs ingest-forum [--file growth/forum/YYYY-MM-DD.json]

import { appendFileSync, existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIR = join(ROOT, 'growth', 'research');
const FILE = join(DIR, 'signals.jsonl');

const args = process.argv.slice(2);
const cmd = args[0];
const flag = (name, fallback = '') => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const slug = s => String(s)
  .toLowerCase()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '')
  .slice(0, 48);

const today = () => new Date().toISOString().slice(0, 10);

function read() {
  if (!existsSync(FILE)) return [];
  return readFileSync(FILE, 'utf8')
    .split(/\r?\n/)
    .filter(Boolean)
    .map(l => { try { return JSON.parse(l); } catch { return null; } })
    .filter(Boolean);
}

function append(entry) {
  mkdirSync(DIR, { recursive: true });
  appendFileSync(FILE, `${JSON.stringify(entry)}\n`);
}

function add() {
  const title = flag('title');
  if (!title) {
    console.error('falta --title');
    process.exit(1);
  }
  const entry = {
    id: `${today().replace(/-/g, '')}-${slug(title)}`,
    added: new Date().toISOString(),
    source: flag('source', 'idea'),
    title,
    task: flag('task'),
    evidence: flag('evidence') ? flag('evidence').split(',').map(s => s.trim()).filter(Boolean) : [],
    recurrence: flag('recurrence'),
    gap: flag('gap'),
    status: flag('status', 'candidate'),
    notes: flag('notes'),
  };
  append(entry);
  console.log(`+ ${entry.id} [${entry.status}]`);
}

function list() {
  const status = flag('status');
  const limit = Math.max(1, parseInt(flag('limit', '20'), 10) || 20);
  const rows = read()
    .filter(r => !status || r.status === status)
    .slice(-limit);
  if (!rows.length) {
    console.log('(sin entradas)');
    return;
  }
  for (const r of rows) {
    console.log(`${r.added.slice(0, 10)}  ${r.status.padEnd(9)} ${r.source.padEnd(7)} ${r.title}`);
    if (r.task) console.log(`            ${r.task.slice(0, 100)}`);
    if (r.evidence?.length) console.log(`            ${r.evidence[0]}`);
  }
}

function ingestForum() {
  let file = flag('file');
  if (!file) {
    const dir = join(ROOT, 'growth', 'forum');
    if (!existsSync(dir)) {
      console.log('no hay growth/forum todavía; corre fetch_forum_signals.mjs');
      return;
    }
    const files = readdirSync(dir).filter(f => /^\d{4}-\d{2}-\d{2}\.json$/.test(f)).sort();
    if (!files.length) {
      console.log('no hay cortes del foro');
      return;
    }
    file = join(dir, files[files.length - 1]);
  } else if (!file.startsWith('/')) {
    file = join(ROOT, file);
  }
  const data = JSON.parse(readFileSync(file, 'utf8'));
  const existing = new Set(read().map(r => r.id));
  let added = 0;
  for (const c of data.candidates || []) {
    const id = `${today().replace(/-/g, '')}-${slug(`${c.host}-${c.label}`)}`;
    if (existing.has(id)) continue;
    append({
      id,
      added: new Date().toISOString(),
      source: 'forum',
      title: c.label,
      task: `tarea recurrente detectada en ${c.hostName}`,
      evidence: (c.evidence || []).map(e => e.url),
      recurrence: `${c.topics} temas, ${c.authors} autores, ${c.quarters.length} trimestres`,
      gap: '',
      status: 'candidate',
      notes: `corte ${data.savedAt?.slice(0, 10) || ''}`,
    });
    existing.add(id);
    added += 1;
  }
  console.log(`importados ${added} candidatos de ${file.replace(ROOT + '/', '')}`);
}

if (cmd === 'add') add();
else if (cmd === 'list') list();
else if (cmd === 'ingest-forum') ingestForum();
else {
  console.log('uso: add --title ... | list [--status ...] | ingest-forum [--file ...]');
  process.exit(1);
}
