'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');

function loadEditorApi() {
  const context = {
    window: {},
    console,
    structuredClone,
    setTimeout,
    clearTimeout
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'docs/assets/form-editor.js'), 'utf8'), context);
  return context.window.GICFormEditor;
}

function loadPreviewApi() {
  const context = {
    window: { addEventListener() {} },
    console,
    URL,
    setTimeout,
    clearTimeout,
    structuredClone,
    localStorage: { getItem() { return null; }, setItem() {} },
    document: undefined
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'docs/assets/preview-page.js'), 'utf8'), context);
  return context.window.GICPaymentPreview;
}

test('payment editor switches fixed pricing to expression without stale fields', () => {
  const editor = loadEditorApi();
  const question = { type: 'payment', payment: { amount: 19.99, currency: 'usd' } };
  editor.setPaymentPricing(question, 'expression', 'unit_price * quantity');
  assert.deepEqual(JSON.parse(JSON.stringify(question.payment)), { currency: 'usd', amount_expression: 'unit_price * quantity' });
});

test('payment editor switches expression pricing to fixed without stale fields', () => {
  const editor = loadEditorApi();
  const question = { type: 'payment', payment: { amount_expression: 'unit_price * quantity', currency: 'usd' } };
  editor.setPaymentPricing(question, 'amount', '12.50');
  assert.deepEqual(JSON.parse(JSON.stringify(question.payment)), { currency: 'usd', amount: 12.5 });
});

test('clearing a fixed payment amount removes it instead of storing zero', () => {
  const editor = loadEditorApi();
  const question = { type: 'payment', payment: { amount: 19.99, currency: 'usd' } };
  editor.setPaymentPricing(question, 'amount', '');
  assert.deepEqual(JSON.parse(JSON.stringify(question.payment)), { currency: 'usd' });
  assert.equal(Object.prototype.hasOwnProperty.call(question.payment, 'amount'), false);
});

test('payment editor validates one payment, compatible uploads, currency, and pricing mode', () => {
  const editor = loadEditorApi();
  const valid = editor.validatePaymentQuestions([{ type: 'payment', payment: { amount: 10, currency: 'usd' } }]);
  assert.equal(valid.issues.length, 0);

  const duplicate = editor.validatePaymentQuestions([
    { type: 'payment', payment: { amount: 10, currency: 'usd' } },
    { type: 'payment', payment: { amount_expression: 'total', currency: 'usd' } }
  ]);
  assert.ok(duplicate.issues.some(issue => /exactly one payment question/i.test(issue)));

  const incompatible = editor.validatePaymentQuestions([
    { type: 'payment', payment: { amount: 10, currency: 'usd' } },
    { type: 'file' }
  ]);
  assert.ok(incompatible.issues.some(issue => /cannot include file/i.test(issue)));

  const invalidCurrency = editor.validatePaymentQuestions([{ type: 'payment', payment: { amount: 10, currency: 'US' } }]);
  assert.ok(invalidCurrency.issues.some(issue => /three-letter ISO/i.test(issue)));

  const conflictingPricing = editor.validatePaymentQuestions([{ type: 'payment', payment: { amount: 10, amount_expression: 'total', currency: 'usd' } }]);
  assert.ok(conflictingPricing.issues.some(issue => /exactly one positive/i.test(issue)));
});

test('payment preview formats minor units using currency exponents', () => {
  const preview = loadPreviewApi();
  assert.equal(preview.formatPaymentAmount({ amount_minor: 1234, currency: 'usd' }), '12.34');
  assert.equal(preview.formatPaymentAmount({ amount_minor: 1234, currency: 'jpy' }), '1234');
  assert.equal(preview.formatPaymentAmount({ amount_minor: 1234, currency: 'kwd' }), '1.234');
});

test('owner payment management uses protected adapters and does not persist secrets', () => {
  const integrations = fs.readFileSync(path.join(root, 'docs/assets/deploy-integrations.js'), 'utf8');
  const preview = fs.readFileSync(path.join(root, 'docs/assets/preview-page.js'), 'utf8');
  const html = fs.readFileSync(path.join(root, 'preview.html'), 'utf8');
  for (const route of ['/forms/payment/config', '/forms/payment/rotate', '/forms/payment/status', '/forms/payment/remove', '/forms/payment/attempts']) {
    assert.match(integrations, new RegExp(route.replaceAll('/', '\\/')));
  }
  for (const id of ['payment-management', 'payment-secret-key', 'payment-webhook-secret', 'payment-config-save', 'payment-config-rotate', 'payment-config-remove', 'payment-attempts']) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(preview, /getPaymentConfigStatus/);
  assert.match(preview, /listPaymentAttempts/);
  assert.match(preview, /secretInput\.value = ''/);
  assert.doesNotMatch(preview, /localStorage\.(?:getItem|setItem)\([^)]*payment-(?:secret|webhook)/i);
  assert.match(preview, /stripe_payment_link/);
});
