'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const gic = require('../cli/gic-forms.js');
const schema = require('../shared/gic-question-schema.js');

function scalar(value) {
  const raw = String(value == null ? '' : value).trim();
  if (!raw) return '';
  if (raw === 'null' || raw === '~') return null;
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (/^-?\d+(?:\.\d+)?$/.test(raw)) return Number(raw);
  if (raw.startsWith('[') && raw.endsWith(']')) {
    const inner = raw.slice(1, -1).trim();
    return inner ? inner.split(',').map(scalar) : [];
  }
  if ((raw.startsWith('"') && raw.endsWith('"')) || (raw.startsWith("'") && raw.endsWith("'"))) {
    return raw.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'");
  }
  return raw;
}

function fixtureYamlLoad(text) {
  const input = String(text || '').trim();
  if (input.startsWith('{') || input.startsWith('[')) return JSON.parse(input);
  const lines = input.split(/\r?\n/)
    .map(raw => ({ raw: raw.replace(/\s+$/, ''), indent: raw.length - raw.trimStart().length }))
    .filter(line => line.raw.trim() && !line.raw.trim().startsWith('#'));

  function block(start, indent) {
    const isList = lines[start]?.indent === indent && lines[start].raw.trim().startsWith('- ');
    const result = isList ? [] : {};
    let index = start;
    while (index < lines.length && lines[index].indent === indent) {
      const content = lines[index].raw.trim();
      if (isList && !content.startsWith('- ')) break;
      if (!isList && content.startsWith('- ')) break;
      if (isList) {
        const item = content.slice(2).trim();
        const match = item.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
        if (!match) { result.push(scalar(item)); index++; continue; }
        const object = { [match[1]]: match[2] ? scalar(match[2]) : undefined };
        index++;
        if (index < lines.length && lines[index].indent > indent) {
          const child = block(index, lines[index].indent);
          if (!Array.isArray(child.value) && child.value && typeof child.value === 'object') Object.assign(object, child.value);
          index = child.next;
        }
        result.push(object);
        continue;
      }
      const match = content.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
      assert.ok(match, `fixture loader cannot parse: ${content}`);
      const key = match[1];
      const value = match[2] ? scalar(match[2]) : undefined;
      index++;
      if (value === undefined && index < lines.length && lines[index].indent > indent) {
        const child = block(index, lines[index].indent);
        result[key] = child.value;
        index = child.next;
      } else result[key] = value;
    }
    return { value: result, next: index };
  }
  return block(0, lines[0]?.indent || 0).value;
}

function loadBrowserCodec() {
  const code = fs.readFileSync(path.resolve(__dirname, '../docs/assets/yaml-codec.js'), 'utf8');
  const window = { jsyaml: { load: fixtureYamlLoad, dump: root => JSON.stringify(root) } };
  vm.runInNewContext(code, { window });
  return window.GICYamlCodec;
}

const settingsYaml = `inputSchema:
  type: object
  properties:
    title: Vendor Onboarding
    pages:
      - id: 1
        name: has_ein
        label: Does the vendor have an EIN?
        type: select_one
        options: [Yes, No]
        required: true
      - id: 2
        name: ein_number
        label: EIN number
        type: text
        visible_when: "has_ein = 'Yes'"
      - id: 3
        name: total_due
        label: Total due
        type: decimal
        calculate: "unit_price * quantity"
settings:
  close_at: "2026-12-31T23:59:00Z"
  response_limit: 500
  duplicate_prevention: one_per_browser
  password: plaintext-must-not-survive
  redirect_url: "https://example.com/thanks"
  redirect_delay_seconds: 3
  thank_you_message: "<p>Thanks.</p>"
  notify_owner_email: "owner@example.com"
`;

test('schema v3 settings and question passthrough round-trip through the CLI path', () => {
  const parsed = gic.parseYamlToForm(settingsYaml);
  assert.deepEqual(parsed.settings, {
    close_at: '2026-12-31T23:59:00Z',
    response_limit: 500,
    duplicate_prevention: 'one_per_browser',
    redirect_url: 'https://example.com/thanks',
    redirect_delay_seconds: 3,
    thank_you_message: '<p>Thanks.</p>',
    notify_owner_email: 'owner@example.com'
  });
  assert.equal(parsed.questions[0].options[0].label, 'Yes');
  assert.equal(parsed.questions[1].visible_when, "has_ein = 'Yes'");
  assert.equal(parsed.questions[2].calculate, 'unit_price * quantity');

  const serialized = gic.documentToYaml(parsed);
  assert.match(serialized, /^settings:\n/m);
  assert.match(serialized, /response_limit: 500/);
  assert.doesNotMatch(serialized, /plaintext-must-not-survive/);
  assert.deepEqual(gic.parseYamlToForm(serialized), parsed);
});

test('schema v3 settings and passthrough round-trip through the browser codec path', () => {
  const codec = loadBrowserCodec();
  const parsed = codec.parse(settingsYaml);
  assert.equal(parsed.settings.response_limit, 500);
  assert.equal(parsed.questions[1].visible_when, "has_ein = 'Yes'");
  assert.equal(parsed.questions[2].calculate, 'unit_price * quantity');
  assert.doesNotMatch(JSON.stringify(parsed.metadata), /plaintext-must-not-survive/);

  const serialized = codec.serialize(parsed, parsed.metadata);
  assert.doesNotMatch(serialized, /plaintext-must-not-survive/);
  const reparsed = codec.parse(serialized);
  assert.deepEqual(reparsed.settings, parsed.settings);
  assert.equal(reparsed.questions[1].visible_when, parsed.questions[1].visible_when);
  assert.equal(reparsed.questions[2].calculate, parsed.questions[2].calculate);
});

test('settings validation is closed, coerced, and defaults safely', () => {
  assert.deepEqual(schema.finalizeSettings(undefined), {
    close_at: null,
    response_limit: null,
    duplicate_prevention: 'off',
    redirect_url: '',
    redirect_delay_seconds: 3,
    thank_you_message: '',
    notify_owner_email: ''
  });
  assert.deepEqual(schema.finalizeSettings({
    unknown: 'drop',
    response_limit: '12',
    duplicate_prevention: 'invalid',
    redirect_delay_seconds: 99,
    redirect_url: 'javascript:alert(1)',
    password: 'secret'
  }), {
    response_limit: 12,
    duplicate_prevention: 'off',
    redirect_delay_seconds: 30,
    redirect_url: ''
  });
});

test('legacy forms do not gain a settings block during CLI serialization', () => {
  const parsed = gic.parseYamlToForm('title: Legacy\npages:\n  - id: 1\n    name: answer\n    label: Answer\n    type: text\n');
  assert.equal(Object.prototype.hasOwnProperty.call(parsed, 'settings'), false);
  assert.doesNotMatch(gic.documentToYaml(parsed), /^settings:/m);
});
