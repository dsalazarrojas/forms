#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const INDEX_PATH = path.join(ROOT, 'docs/forms-index.json');
const TOP_PATH = path.join(ROOT, 'docs/top-20-canonical.json');
const OUTPUT_PATH = path.join(ROOT, 'docs/forms-quality.json');
const FEATURED_OUTPUT_PATH = path.join(ROOT, 'docs/forms-featured.json');
const RECOMMENDATION_LIMIT = 2000;

function normalizeTitle(value) {
  return String(value || '').trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' ');
}

function loadSubmittedGuidePaths() {
  const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
  const guideNames = [...sitemap.matchAll(/<loc>https:\/\/forms\.gic\.mx\/(guides\/[^<]+)<\/loc>/g)].map(match => match[1]);
  const formPaths = new Set();
  for (const guidePath of guideNames) {
    try {
      const html = fs.readFileSync(path.join(ROOT, guidePath), 'utf8');
      const preview = html.match(/\/preview\.html\?form=([^"<]+)/);
      if (preview) formPaths.add(decodeURIComponent(preview[1].replace(/&amp;/g, '&')));
    } catch (_) {
      // The sitemap freeze check and canonical manifest tests report missing pages separately.
    }
  }
  return formPaths;
}

export function hasUnsafePaymentFields(yaml) {
  const fieldLine = /^\s*(?:name|label):\s*.*$/gim;
  const fields = [...String(yaml || '').matchAll(fieldLine)].map(match => match[0]);
  return fields.some(line =>
    /\b(?:cvv|cvc)\b/i.test(line) ||
    /card[_\s-]*security[_\s-]*(?:code|number)/i.test(line) ||
    /(?:credit|debit|payment)[_\s-]*card[_\s-]*(?:number|no)\b/i.test(line) ||
    /\bcard[_\s-]*number\b/i.test(line)
  );
}

const TRUE_FALSE_QUESTION_RE = /\btrue\s*(?:\/|or|\||-)\s*false\b|\bfalse\s*(?:\/|or)\s*true\b/i;
const COERCED_BARE_RE = /^(?:true|false|yes|no|on|off|null|~)$/i;
const COERCED_QUOTED_RE = /^(['"])(?:true|false)\1$/i;
const NUMERIC_BARE_RE = /^[-+]?(?:\d[\d_]*)?\.?\d+$/;

/**
 * QC rule `coerced_boolean_options`: answer options must be strings. Flags bare (unquoted) option
 * items that YAML 1.1 reads as boolean/null (true/false/yes/no/on/off/null/~) and string options
 * equal to true/false (the residue of a boolean that was stringified). Genuine True/False quiz
 * questions (question text mentions "true or false") are exempt. Bare numbers are counted
 * separately as `numeric` and do not fail the rule.
 */
export function findCoercedOptions(yaml) {
  const lines = String(yaml || '').split('\n');
  const hits = [];
  let numeric = 0;
  for (let i = 0; i < lines.length; i++) {
    const head = lines[i].match(/^(\s*)(?:-\s+)?options:\s*(.*?)\s*(?:#.*)?$/);
    if (!head) continue;
    const indent = head[1].length;
    const items = [];
    if (head[2].startsWith('[')) {
      head[2].replace(/^\[|\]$/g, '').split(',').forEach(raw => items.push({ line: i + 1, raw: raw.trim() }));
    }
    let j = i + 1;
    for (; j < lines.length; j++) {
      const m = lines[j].match(/^(\s*)-\s+(.*?)\s*(?:\s#.*)?$/);
      if (m && m[1].length >= indent) items.push({ line: j + 1, raw: m[2] });
      else if (lines[j].trim() === '') continue;
      else break;
    }
    const context = lines.slice(Math.max(0, i - 8), i).concat(lines.slice(j, j + 8)).join('\n');
    const quiz = TRUE_FALSE_QUESTION_RE.test(context);
    for (const item of items) {
      if (NUMERIC_BARE_RE.test(item.raw)) numeric++;
      else if (!quiz && (COERCED_BARE_RE.test(item.raw) || COERCED_QUOTED_RE.test(item.raw))) hits.push(item);
    }
  }
  return { hits, numeric };
}

function inspectForm(form, yaml, duplicateCount, canonicalRecord, submittedGuide) {
  let score = 50;
  const signals = [];
  const questionCount = Number(form.questionCount) || 0;
  const title = String(form.title || '');
  const help = String(form.helpSnippet || '');

  if (questionCount >= 5 && questionCount <= 20) score += 16;
  else if (questionCount >= 21 && questionCount <= 30) score += 8;
  else if (questionCount < 3) { score -= 25; signals.push('too_short'); }
  else if (questionCount > 40) { score -= 10; signals.push('too_long'); }

  if (/[_]{1,}|(?:^|\s)[a-z0-9]+-[a-z0-9-]+(?:\s|$)/.test(title)) {
    score -= 18;
    signals.push('machine_title');
  }
  if (/^\W|[<>]|\b(?:placeholder|untitled)\b/i.test(title)) {
    score -= 45;
    signals.push('invalid_title_artifact');
  }
  if (/^\d{4}\b/.test(title)) {
    score -= 8;
    signals.push('dated_title');
  }
  if (/^\d+\b/.test(title)) {
    score -= 12;
    signals.push('numeric_title');
  }

  if (!help) { score -= 8; signals.push('missing_help'); }
  if (/<thinking>|provided yaml|fields may seem redundant/i.test(help)) {
    score -= 25;
    signals.push('ai_artifact_help');
  }

  const types = new Set(Array.isArray(form.questionTypes) ? form.questionTypes : []);
  if (types.size >= 3) score += 8;
  if (types.has('date') || types.has('email') || types.has('select_one')) score += 4;

  if (/^\s*required:\s*true\s*$/im.test(yaml)) score += 10;
  else { score -= 12; signals.push('no_required_questions'); }

  if (/^\s*hint:\s*(?!['\"]?\s*['\"]?\s*$).+/im.test(yaml)) score += 8;
  else { score -= 8; signals.push('no_hints'); }

  if (findCoercedOptions(yaml).hits.length) {
    score -= 30;
    signals.push('coerced_boolean_options');
  }

  if (/\b(?:option|choice)\s*[1-9]\b/i.test(yaml)) {
    score -= 15;
    signals.push('placeholder_options');
  }

  if (/^\s*(?:name|label):\s*(?:record[_\s-]*id|internal[_\s-]*id|database[_\s-]*id|row[_\s-]*id)\b/im.test(yaml)) {
    score -= 20;
    signals.push('internal_field');
  }

  if (duplicateCount > 1) {
    score -= Math.min(15, Math.ceil(Math.log2(duplicateCount + 1) * 3));
    signals.push('duplicate_title');
  }

  const quarantined = hasUnsafePaymentFields(yaml);
  if (quarantined) {
    score = -100;
    signals.push('raw_payment_credentials');
  }

  if (submittedGuide) {
    score += 25;
    signals.unshift('submitted_guide');
  }

  if (canonicalRecord) {
    signals.unshift('top_20_selected');
    if (canonicalRecord.status === 'reworked') {
      score += 1000 - canonicalRecord.priority;
      signals.unshift('top_20_reworked');
    }
  }

  return { score, signals, quarantined };
}

export function buildAudit() {
  const index = JSON.parse(fs.readFileSync(INDEX_PATH, 'utf8'));
  const top = JSON.parse(fs.readFileSync(TOP_PATH, 'utf8'));
  const canonicalByPath = new Map(top.forms.map(item => [item.filePath, item]));
  const submittedGuidePaths = loadSubmittedGuidePaths();
  const titleCounts = new Map();

  for (const form of index.forms) {
    const key = normalizeTitle(form.title);
    titleCounts.set(key, (titleCounts.get(key) || 0) + 1);
  }

  const reviewed = [];
  const coercedPaths = [];
  const quarantined = [];
  for (const form of index.forms) {
    let yaml = '';
    try {
      yaml = fs.readFileSync(path.join(ROOT, form.filePath), 'utf8');
    } catch (_) {
      // Missing source is already a strong quality signal and remains visible in output.
    }
    const result = inspectForm(
      form,
      yaml,
      titleCounts.get(normalizeTitle(form.title)) || 1,
      canonicalByPath.get(form.filePath) || null,
      submittedGuidePaths.has(form.filePath)
    );
    const item = {
      id: form.id,
      filePath: form.filePath,
      title: form.title,
      category: form.category,
      score: result.score,
      signals: result.signals
    };
    reviewed.push(item);
    if (result.signals.includes('coerced_boolean_options')) coercedPaths.push(form.filePath);
    if (result.quarantined) {
      quarantined.push({
        id: form.id,
        filePath: form.filePath,
        title: form.title,
        reason: 'raw_payment_credentials'
      });
    }
  }

  const quarantinePaths = new Set(quarantined.map(item => item.filePath));
  const recommendations = rankRecommendations(reviewed, quarantinePaths);
  const reworkQueue = reviewed
    .filter(item => !quarantinePaths.has(item.filePath))
    .sort((a, b) => {
      const aCanonical = canonicalByPath.get(a.filePath);
      const bCanonical = canonicalByPath.get(b.filePath);
      if (aCanonical || bCanonical) {
        if (!aCanonical) return 1;
        if (!bCanonical) return -1;
        return aCanonical.priority - bCanonical.priority;
      }
      const aSubmitted = a.signals.includes('submitted_guide');
      const bSubmitted = b.signals.includes('submitted_guide');
      if (aSubmitted !== bSubmitted) return aSubmitted ? -1 : 1;
      return a.score - b.score || a.title.localeCompare(b.title) || a.filePath.localeCompare(b.filePath);
    })
    .slice(0, RECOMMENDATION_LIMIT)
    .map((item, index) => ({ ...item, priority: index + 1 }));

  return {
    version: 1,
    policy: {
      recommendationLimit: RECOMMENDATION_LIMIT,
      quarantineReason: 'Templates that appear to collect raw payment-card credentials are hidden until replaced with a Stripe-hosted payment flow.'
    },
    summary: {
      totalForms: index.forms.length,
      recommendedForms: recommendations.length,
      reworkForms: reworkQueue.length,
      quarantinedForms: quarantined.length,
      canonicalForms: top.forms.length,
      coercedOptionForms: coercedPaths.length
    },
    recommendations,
    reworkQueue,
    quarantined: quarantined.sort((a, b) => a.filePath.localeCompare(b.filePath))
  };
}

export function serializeAudit(audit) {
  return `${JSON.stringify(audit)}\n`;
}

export function buildFeaturedCatalog(audit) {
  const index = JSON.parse(fs.readFileSync(INDEX_PATH, 'utf8'));
  const byPath = new Map(index.forms.map((form, sourceIndex) => [form.filePath, { form, sourceIndex }]));
  const forms = audit.recommendations.map(recommendation => {
    const indexed = byPath.get(recommendation.filePath);
    if (!indexed) throw new Error(`Recommended form missing from index: ${recommendation.filePath}`);
    return {
      ...indexed.form,
      sourceIndex: indexed.sourceIndex,
      recommendationRank: recommendation.rank,
      qualityScore: recommendation.score
    };
  });
  return {
    version: 1,
    generatedAt: index.generatedAt,
    totalForms: index.forms.length,
    safeForms: index.forms.length - audit.quarantined.length,
    totalCategories: new Set(index.forms.map(form => form.category)).size,
    featuredForms: forms.length,
    forms
  };
}

export function serializeFeaturedCatalog(catalog) {
  return `${JSON.stringify(catalog)}\n`;
}

function rankRecommendations(reviewed, quarantinePaths) {
  const seenTitles = new Set();
  const unique = reviewed
    .filter(item => !quarantinePaths.has(item.filePath))
    .sort((a, b) => b.score - a.score || a.title.localeCompare(b.title) || a.filePath.localeCompare(b.filePath))
    .filter(item => {
      const key = normalizeTitle(item.title);
      if (seenTitles.has(key)) return false;
      seenTitles.add(key);
      return true;
    });

  const groups = new Map();
  for (const item of unique) {
    if (!groups.has(item.category)) groups.set(item.category, []);
    groups.get(item.category).push(item);
  }

  const categoryCounts = new Map();
  const recommendations = [];
  while (recommendations.length < RECOMMENDATION_LIMIT) {
    let bestCategory = '';
    let bestItem = null;
    let bestAdjustedScore = -Infinity;
    for (const [category, items] of groups) {
      const item = items[0];
      if (!item) continue;
      const adjustedScore = item.score - ((categoryCounts.get(category) || 0) * 6);
      if (!bestItem || adjustedScore > bestAdjustedScore || (adjustedScore === bestAdjustedScore && item.title.localeCompare(bestItem.title) < 0)) {
        bestCategory = category;
        bestItem = item;
        bestAdjustedScore = adjustedScore;
      }
    }
    if (!bestItem) break;
    groups.get(bestCategory).shift();
    categoryCounts.set(bestCategory, (categoryCounts.get(bestCategory) || 0) + 1);
    recommendations.push({ ...bestItem, rank: recommendations.length + 1 });
  }
  return recommendations;
}

function main() {
  const audit = buildAudit();
  const expected = serializeAudit(audit);
  const expectedFeatured = serializeFeaturedCatalog(buildFeaturedCatalog(audit));
  if (process.argv.includes('--check')) {
    const current = fs.existsSync(OUTPUT_PATH) ? fs.readFileSync(OUTPUT_PATH, 'utf8') : '';
    const currentFeatured = fs.existsSync(FEATURED_OUTPUT_PATH) ? fs.readFileSync(FEATURED_OUTPUT_PATH, 'utf8') : '';
    if (current !== expected || currentFeatured !== expectedFeatured) {
      console.error('Form quality artifacts are stale. Run npm run audit:forms and commit the results.');
      process.exitCode = 1;
      return;
    }
    console.log('Form quality and featured catalog artifacts are current.');
    return;
  }

  fs.writeFileSync(OUTPUT_PATH, expected);
  fs.writeFileSync(FEATURED_OUTPUT_PATH, expectedFeatured);
  if (audit.summary.coercedOptionForms) {
    console.error(`coerced_boolean_options: ${audit.summary.coercedOptionForms} forms have boolean/null-coerced answer options. Run python3 scripts/fix_boolean_options.py.`);
    process.exitCode = 1;
  } else {
    console.log('coerced_boolean_options: 0 hits');
  }
  console.log(`Audited ${audit.summary.totalForms} forms; ${audit.summary.quarantinedForms} quarantined; ${audit.summary.recommendedForms} ranked.`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
