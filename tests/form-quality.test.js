'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const root = path.resolve(__dirname, '..');

test('top-20 canonical forms keep their submitted guide URLs and YAML/XLSX pairs', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'docs/top-20-canonical.json'), 'utf8'));
  const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
  assert.equal(manifest.forms.length, 20);
  assert.deepEqual(manifest.forms.map(item => item.priority), Array.from({ length: 20 }, (_, index) => index + 1));

  for (const item of manifest.forms) {
    assert.ok(fs.existsSync(path.join(root, item.filePath)), `missing YAML: ${item.filePath}`);
    assert.ok(fs.existsSync(path.join(root, item.filePath.replace(/\.ya?ml$/i, '.xlsx'))), `missing XLSX pair: ${item.filePath}`);
    assert.ok(fs.existsSync(path.join(root, item.guidePath)), `missing guide: ${item.guidePath}`);
    assert.match(sitemap, new RegExp(`https://forms\\.gic\\.mx/${item.guidePath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`));
  }
});

test('payment safety audit targets raw card credentials, not ordinary payment copy', async () => {
  const auditModule = await import(pathToFileURL(path.join(root, 'scripts/audit-form-quality.mjs')).href);
  assert.equal(auditModule.hasUnsafePaymentFields('name: card_number\nlabel: Credit card number'), true);
  assert.equal(auditModule.hasUnsafePaymentFields('name: security_code\nlabel: CVV'), true);
  assert.equal(auditModule.hasUnsafePaymentFields('label: Preferred payment method\ntype: select_one'), false);
  assert.equal(auditModule.hasUnsafePaymentFields('stripe_payment_link: https://buy.stripe.com/test'), false);
});

test('generated quality manifest separates recommendations, rework, and quarantine', () => {
  const selected = JSON.parse(fs.readFileSync(path.join(root, 'docs/top-20-canonical.json'), 'utf8'));
  const quality = JSON.parse(fs.readFileSync(path.join(root, 'docs/forms-quality.json'), 'utf8'));
  const quarantinePaths = new Set(quality.quarantined.map(item => item.filePath));
  const recommendedTitles = quality.recommendations.map(item => item.title.trim().toLowerCase().replace(/[_-]+/g, ' ').replace(/\s+/g, ' '));

  assert.deepEqual(quality.reworkQueue.slice(0, 20).map(item => item.filePath), selected.forms.map(item => item.filePath));
  assert.equal(quality.recommendations.some(item => quarantinePaths.has(item.filePath)), false);
  assert.equal(new Set(recommendedTitles).size, recommendedTitles.length);
  assert.ok(new Set(quality.recommendations.slice(0, 12).map(item => item.category)).size >= 10);
});

test('featured catalog keeps the fast browse set aligned with quality rankings', () => {
  const quality = JSON.parse(fs.readFileSync(path.join(root, 'docs/forms-quality.json'), 'utf8'));
  const featured = JSON.parse(fs.readFileSync(path.join(root, 'docs/forms-featured.json'), 'utf8'));
  assert.equal(featured.totalForms, quality.summary.totalForms);
  assert.equal(featured.safeForms, quality.summary.totalForms - quality.summary.quarantinedForms);
  assert.equal(featured.featuredForms, quality.summary.recommendedForms);
  assert.equal(featured.forms.length, 2000);
  assert.deepEqual(
    featured.forms.slice(0, 20).map(item => item.filePath),
    quality.recommendations.slice(0, 20).map(item => item.filePath)
  );
  assert.deepEqual(featured.forms.slice(0, 20).map(item => item.recommendationRank), Array.from({ length: 20 }, (_, index) => index + 1));
});
