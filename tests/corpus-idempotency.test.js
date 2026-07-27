'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { load } = require('./helpers/yaml-fixture-loader.js');

function loadCodec() {
  const code = fs.readFileSync(path.resolve(__dirname, '../docs/assets/yaml-codec.js'), 'utf8');
  const window = { jsyaml: { load, dump: root => JSON.stringify(root) } };
  vm.runInNewContext(code, { window });
  return window.GICYamlCodec;
}

function canonical(form) {
  return {
    title: form.title,
    questions: Array.from(form.questions || []).map(question => ({
      id: question.id,
      name: question.name,
      label: question.label,
      hint: question.hint,
      type: question.type,
      options: Array.from(question.options || []),
      required: question.required,
      ...(Object.prototype.hasOwnProperty.call(question, 'visible_when') ? { visible_when: question.visible_when } : {}),
      ...(Object.prototype.hasOwnProperty.call(question, 'calculate') ? { calculate: question.calculate } : {})
    })),
    ...(Object.prototype.hasOwnProperty.call(form, 'settings') ? { settings: form.settings } : {})
  };
}

test('sampled legacy corpus is idempotent through browser parse/serialize/parse', () => {
  const filenames = require('./fixtures/corpus-sample.json');
  assert.equal(filenames.length, 200);
  const codec = loadCodec();

  for (const filename of filenames) {
    const source = fs.readFileSync(path.resolve(__dirname, '..', filename), 'utf8');
    let first;
    try {
      first = codec.parse(source);
    } catch (error) {
      throw new Error(`${filename}: initial parse failed: ${error.message}`, { cause: error });
    }
    const serialized = codec.serialize(first, first.metadata || {});
    let second;
    try {
      second = codec.parse(serialized);
    } catch (error) {
      throw new Error(`${filename}: serialized form failed to parse: ${error.message}`, { cause: error });
    }
    assert.deepEqual(canonical(second), canonical(first), `${filename}: parse/serialize/parse changed the canonical form`);
  }
});
