'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const expr = require('../shared/gic-expr.js');

const root = path.resolve(__dirname, '..');

test('all active browser renderers reference the shared expression runtime', () => {
  const preview = fs.readFileSync(path.join(root, 'docs/assets/preview-page.js'), 'utf8');
  const generated = fs.readFileSync(path.join(root, 'docs/assets/cloudflare-worker.js'), 'utf8');
  assert.match(preview, /installPreviewSmartPack/);
  assert.match(preview, /engine\.compile/);
  assert.match(preview, /collectVisibleAnswers/);
  assert.match(generated, /GIC_EXPR_SCRIPT/);
  assert.match(generated, /engine\.evaluate/);
  assert.match(generated, /data-smart-section/);
  assert.doesNotMatch(preview + generated, /(?:\beval\s*\(|new\s+Function|\bFunction\s*\()/);
});

test('generated worker embeds a CSP-safe expression engine and smart-field metadata', () => {
  const context = { window: { GICExpr: expr }, console, URL, fetch: () => Promise.resolve({}) };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'docs/assets/cloudflare-worker.js'), 'utf8'), context);
  const script = context.window.GICCloudflareWorker.createWorkerScript({
    title: 'Smart form',
    questions: [
      { id: 1, name: 'has_ein', label: 'Has EIN?', type: 'select_one', options: [{ name: 'yes', label: 'Yes' }] },
      { id: 2, name: 'ein', label: 'EIN for ${has_ein}', type: 'text', visible_when: "has_ein = 'Yes'", required: true },
      { id: 3, name: 'total', label: 'Total', type: 'decimal', calculate: 'unit_price * quantity' }
    ]
  });
  assert.match(script, /const GIC_EXPR_SCRIPT =/);
  assert.match(script, /data-smart-section/);
  assert.match(script, /visible_when/);
  assert.match(script, /calculate/);
  assert.doesNotMatch(script, /new Function|\beval\s*\(/);
});

test('XLSForm export maps GIC expressions to ODK columns', () => {
  const sheets = {};
  const context = { window: {
    XLSX: {
      utils: {
        book_new: () => ({ sheets }),
        aoa_to_sheet: rows => ({ rows }),
        book_append_sheet: (book, sheet, name) => { book.sheets[name] = sheet; }
      }
    }
  } };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'docs/assets/deploy-integrations.js'), 'utf8'), context);
  const workbook = context.window.GICDeployIntegrations.buildXlsFormWorkbook({
    title: 'Orders',
    questions: [{ name: 'total', label: 'Total', type: 'decimal', visible_when: "paid = 'yes'", calculate: 'price * quantity' }]
  });
  assert.deepEqual(Array.from(workbook.sheets.survey.rows[0]), ['type', 'name', 'label::English', 'hint', 'required', 'relevant', 'calculation']);
  assert.deepEqual(Array.from(workbook.sheets.survey.rows[1].slice(-2)), ["paid = 'yes'", 'price * quantity']);
});
