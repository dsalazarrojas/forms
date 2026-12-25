'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.resolve(__dirname, '..');
const source = fs.readFileSync(path.join(root, 'docs/assets/deploy-integrations.js'), 'utf8');

const FORM = {
  title: 'Intake',
  questions: [
    { name: 'age', label: 'Age', type: 'number' },
    { name: 'mail', label: 'Mail', type: 'email', required: 'false' },
    { name: 'must', label: 'Must', type: 'text', required: 'Yes' },
    { name: 'must2', label: 'Must2', type: 'text', required: true },
    { name: 'intro', label: 'Read this', type: 'note', required: true },
    { name: 'pay', label: 'Pay', type: 'payment', required: true, payment: { amount: 5, currency: 'usd' } },
    { name: 'opts', label: 'Pick', type: 'select_one', options: [
      { label: 'a/b' }, { label: 'a b' }, { name: 'x', label: 'X1' }, { name: 'x', label: 'X2' }, { label: '日本' }, { label: '!!!' }
    ] },
    { name: 'boxes', label: 'Boxes', type: 'checkbox' },
    { name: 'empty', label: 'Empty', type: 'select_multiple', options: [] },
    { name: 'tot', label: 'Total', type: 'decimal', visible_when: "paid = 'yes'", calculate: 'a * b' }
  ]
};

function load(extra = {}) {
  const sheets = {};
  const context = {
    window: {
      XLSX: { utils: {
        book_new: () => ({ sheets }),
        aoa_to_sheet: rows => ({ rows }),
        book_append_sheet: (book, sheet, name) => { book.sheets[name] = sheet; }
      } },
      ...extra
    },
    localStorage: { getItem() { return null; }, setItem() {} },
    console, URL
  };
  vm.runInNewContext(source, context);
  return context;
}

function rowsOf(survey) {
  const out = {};
  for (const r of survey.slice(1)) out[r[1]] = r;
  return out;
}

function assertValid(tables) {
  const q = rowsOf(tables.surveyRows);
  assert.equal(q.age[0], 'decimal');
  assert.equal(q.mail[0], 'text');
  assert.equal(q.mail[4], 'no', "'false' string is not required");
  assert.equal(q.must[4], 'yes');
  assert.equal(q.must2[4], 'yes');
  assert.equal(q.intro[4], 'no', 'notes are never required');
  assert.equal(q.pay[0], 'note');
  assert.equal(q.pay[4], 'no');
  assert.equal(q.opts[0], 'select_one opts_list');
  assert.equal(q.boxes[0], 'select_one boxes_list');
  assert.equal(q.empty[0], 'text', 'select without options becomes text');
  const names = tables.choicesRows.filter(r => r[0] === 'opts_list').map(r => r[1]);
  assert.deepEqual(Array.from(names), ['a_b', 'a_b_2', 'x', 'x_2', '日本', 'option']);
  assert.equal(new Set(names).size, names.length);
  assert.deepEqual(Array.from(tables.choicesRows.filter(r => r[0] === 'boxes_list').map(r => r[2])), ['Yes', 'No']);
  assert.deepEqual(Array.from(q.tot.slice(-2)), ["paid = 'yes'", 'a * b']);
  assert.deepEqual(Array.from(tables.settingsRows[0]), ['form_title', 'form_id', 'version']);
}

test('xlsx writer applies type mapping, required rules and unique choice names', () => {
  const ctx = load();
  const wb = ctx.window.GICDeployIntegrations.buildXlsFormWorkbook(FORM);
  assertValid({
    surveyRows: wb.sheets.survey.rows,
    choicesRows: wb.sheets.choices.rows,
    settingsRows: wb.sheets.settings.rows
  });
});

test('google sheets writer shares the same rules', async () => {
  let body = null;
  const ctx = load({
    google: { accounts: { oauth2: { initTokenClient: opts => ({ requestAccessToken: () => opts.callback({ access_token: 't' }) }) } } },
    fetch: async (url, init) => {
      body = JSON.parse(init.body);
      return { ok: true, json: async () => ({ spreadsheetUrl: 'u', spreadsheetId: 'i' }) };
    }
  });
  ctx.fetch = ctx.window.fetch;
  const api = ctx.window.GICDeployIntegrations;
  await api.connectGoogle();
  await api.createGoogleSheet(FORM);
  const toRows = sheet => sheet.data[0].rowData.map(r => r.values.map(c => c.userEnteredValue.stringValue));
  const [survey, choices, settings] = body.sheets.map(toRows);
  assertValid({ surveyRows: survey, choicesRows: choices, settingsRows: settings });
});
