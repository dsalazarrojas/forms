import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';

const read = f => fs.readFileSync(new URL(`../docs/assets/${f}`, import.meta.url), 'utf8');

function makeStore() {
  const m = new Map();
  return { getItem: k => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: k => m.delete(k) };
}
function load(override) {
  const modal = { classList: { remove() { modal.shown = true; }, add() {}, toggle() {} }, querySelector: () => null, querySelectorAll: () => [], addEventListener() {} };
  const documentElement = { setAttribute(k, v) { documentElement[k] = v; } };
  const document = {
    readyState: 'complete', documentElement, head: { appendChild() {} }, body: { style: {} },
    createElement: () => ({}), getElementById: id => (id === 'modal-upgrade' ? modal : null),
    querySelectorAll: () => [], querySelector: () => null
  };
  const window = { GIC_MONETIZATION: override };
  const ctx = { window, document, localStorage: makeStore(), sessionStorage: makeStore(), console, fetch: async () => { throw new Error('no net'); } };
  ctx.window.document = document;
  vm.createContext(ctx);
  vm.runInContext(read('monetization-config.js'), ctx);
  vm.runInContext(read('pro-gate.js'), ctx);
  return { gate: ctx.window.GICProGate, mon: ctx.window.GICMonetization, modal, documentElement, ctx };
}

test('flags off (default): nothing is gated, pricing UI hidden, upgrade modal never opens', () => {
  const { gate, mon, modal, documentElement } = load(undefined);
  for (const f of ['my_forms_limit', 'sm_import_limit', 'connector_imports', 'webhooks', 'api_keys', 'pricing_ui', 'ai_paywall']) {
    assert.equal(gate.isGated(f), false, f);
  }
  assert.equal(mon.isOn('ai_cost_guard'), true);
  assert.equal(documentElement['data-pricing-ui'], 'off');
  // SM imports are unlimited even after the free counter hits zero
  for (let i = 0; i < 5; i++) gate.useFreeSmImport();
  assert.equal(gate.hasSmImportAccess(), true);
  for (const reason of ['my_forms_limit', 'sm_imports_exhausted', 'pro_feature', 'business_feature', 'ai_credits_exhausted']) {
    gate.showUpgradeModal('pro', reason);
  }
  assert.notEqual(modal.shown, true);
});

test('AI cost guard stays on when paywalls are off: credits run out without a paid modal', () => {
  const { gate, modal } = load(undefined);
  for (let i = 0; i < 3; i++) gate.useFreeCredit();
  assert.equal(gate.hasAIAccess(), false);
  gate.handleAiLimit();
  assert.notEqual(modal.shown, true);
  gate.setBYOConfig('sk-test', null);
  assert.equal(gate.hasAIAccess(), true);
});

test('master switch on: everything gated, modal opens, SM quota enforced', () => {
  const { gate, modal, documentElement } = load({ enabled: true });
  for (const f of ['my_forms_limit', 'sm_import_limit', 'connector_imports', 'webhooks', 'api_keys', 'pricing_ui', 'ai_paywall']) {
    assert.equal(gate.isGated(f), true, f);
  }
  assert.equal(documentElement['data-pricing-ui'], 'on');
  for (let i = 0; i < 3; i++) gate.useFreeSmImport();
  assert.equal(gate.hasSmImportAccess(), false);
  gate.handleAiLimit();
  assert.equal(modal.shown, true);
});

test('per-feature flag: only webhooks gated, explicit false beats master switch', () => {
  const only = load({ webhooks: true }).gate;
  assert.equal(only.isGated('webhooks'), true);
  assert.equal(only.isGated('my_forms_limit'), false);
  const mixed = load({ enabled: true, sm_import_limit: false }).gate;
  assert.equal(mixed.isGated('sm_import_limit'), false);
  assert.equal(mixed.isGated('webhooks'), true);
});
