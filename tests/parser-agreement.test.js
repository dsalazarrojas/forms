'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { pathToFileURL } = require('node:url');
const gic = require('../cli/gic-forms.js');

const siblingWorker = path.resolve(__dirname, '../../formsPrivate/test/schema-parser-adapter.js');

function scalar(value) {
  const raw = value.trim();
  if (!raw) return undefined;
  if (raw === '[]') return [];
  if (raw === 'null' || raw === '~') return null;
  if (raw === 'true') return true;
  if (raw === 'false') return false;
  if (/^-?\d+(?:\.\d+)?$/.test(raw)) return Number(raw);
  if (raw.startsWith('"') && raw.endsWith('"')) {
    try { return JSON.parse(raw); } catch (_) { return raw.slice(1, -1); }
  }
  if (raw.startsWith("'") && raw.endsWith("'")) return raw.slice(1, -1).replace(/''/g, "'");
  return raw;
}

// The production browser codec deliberately delegates YAML syntax to js-yaml.
// The repository has no Node dependency for that browser-only library, so this
// test adapter parses only the small, explicit YAML subset used by these fixtures.
function fixtureYamlLoad(text) {
  const lines = String(text).split(/\r?\n/)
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
        const match = item.match(/^([A-Za-z_][A-Za-z0-9_]*):(?:\s*(.*))?$/);
        if (!match) {
          result.push(scalar(item)); index++; continue;
        }
        const object = { [match[1]]: match[2] ? scalar(match[2]) : undefined };
        index++;
        if (index < lines.length && lines[index].indent > indent) {
          const child = block(index, lines[index].indent);
          if (child.value && typeof child.value === 'object' && !Array.isArray(child.value)) Object.assign(object, child.value);
          index = child.next;
        }
        result.push(object);
        continue;
      }

      const match = content.match(/^([A-Za-z_][A-Za-z0-9_]*):(?:\s*(.*))?$/);
      assert.ok(match, `fixture loader cannot parse: ${content}`);
      const key = match[1];
      const value = match[2] ? scalar(match[2]) : undefined;
      index++;
      if (value === undefined && index < lines.length && lines[index].indent > indent) {
        const child = block(index, lines[index].indent);
        result[key] = child.value;
        index = child.next;
      } else {
        result[key] = value;
      }
    }
    return { value: result, next: index };
  }

  return block(0, lines[0]?.indent || 0).value;
}

function loadBrowserCodec() {
  const code = fs.readFileSync(path.resolve(__dirname, '../docs/assets/yaml-codec.js'), 'utf8');
  const window = { jsyaml: { load: fixtureYamlLoad, dump: () => '' } };
  vm.runInNewContext(code, { window });
  return window.GICYamlCodec;
}

function fixture(type, index, shape = index % 2 ? 'bare' : 'wrapped') {
  const title = `Type ${type}`;
  const body = `title: ${title}\npages:\n  - id: 1\n    name: field_${index}\n    label: Field ${index}\n    hint: Hint ${index}\n    type: ${type}\n    required: ${index % 2 === 0}\n    options: []\n`;
  return shape === 'bare'
    ? body
    : `inputSchema:\n  type: object\n  properties:\n    ${body.split('\n').join('\n    ')}`;
}

const types = [
  'audio', 'date', 'time', 'datetime', 'decimal', 'file', 'geopoint', 'geoshape',
  'geotrace', 'image', 'integer', 'rating', 'select_multiple', 'select_one',
  'signature', 'text', 'trigger', 'video', 'email', 'note', 'number',
  'single', 'multiple', 'free_text'
];

const fixtures = types.map((type, index) => fixture(type, index));
fixtures.push(
  `title: Object options\npages:\n  - id: 1\n    name: color\n    label: Color\n    type: select_one\n    options:\n      - name: blue\n        label: Blue\n      - name: green\n        label: Green\n`,
  `inputSchema:\n  type: object\n  properties:\n    title: String options\n    pages:\n      - id: 1\n        name: colors\n        label: Colors\n        type: select_multiple\n        options:\n          - Blue\n          - Green\n`,
  `title: Mixed legacy aliases\npages:\n  - id: 1\n    name: one\n    label: One\n    type: single\n  - id: 2\n    name: many\n    label: Many\n    type: multiple\n  - id: 3\n    name: words\n    label: Words\n    type: free_text\n`,
  `inputSchema:\n  type: object\n  properties:\n    title: Explicit IDs\n    pages:\n      - id: 1\n        name: amount\n        label: Amount\n        type: decimal\n        required: true\n        options: []\n`,
  `title: Empty options\npages:\n  - id: 1\n    name: comment\n    label: Comment\n    type: text\n    options: []\n`,
  `inputSchema:\n  type: object\n  properties:\n    title: Quoted title\n    pages:\n      - id: 1\n        name: answer\n        label: "A quoted label"\n        type: text\n        hint: "A quoted hint"\n        required: false\n        options: []\n`
);

test('all three YAML parsers agree on canonical fixtures', async () => {
  if (!fs.existsSync(siblingWorker)) {
    console.log('Skipping worker parser comparison: sibling formsPrivate checkout is unavailable.');
    return;
  }
  const codec = loadBrowserCodec();
  const worker = await import(pathToFileURL(siblingWorker).href);
  assert.equal(fixtures.length, 30);

  for (const [index, yaml] of fixtures.entries()) {
    const expected = index === 0 ? 'audio' : undefined;
    const fromCli = gic.parseYamlToForm(yaml);
    const fromBrowser = codec.parse(yaml);
    let fromWorker;
    try {
      fromWorker = worker.parseCanonicalGICYaml(yaml);
    } catch (error) {
      throw new Error(`worker fixture ${index} failed: ${error.message}\n${yaml}`, { cause: error });
    }
    // _manualName is browser-editor bookkeeping, not part of the canonical
    // parsed question record; compare the shared schema fields themselves.
    const shape = form => ({
      title: form.title,
      questions: form.questions.map(question => Object.fromEntries(
        ['id', 'name', 'label', 'hint', 'type', 'options', 'required']
          .map(key => [key, question[key]])
      ))
    });
    assert.equal(JSON.stringify(shape(fromCli)), JSON.stringify(shape(fromBrowser)), `CLI/browser disagreement in fixture ${index}`);
    assert.equal(JSON.stringify(shape(fromCli)), JSON.stringify(shape(fromWorker)), `CLI/worker disagreement in fixture ${index}`);
    if (expected) assert.equal(fromCli.questions[0].type, expected);
  }
});
