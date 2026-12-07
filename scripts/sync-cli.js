#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const sharedSource = fs.readFileSync(path.join(root, 'shared', 'gic-question-schema.js'), 'utf8').trimEnd();

function injectSchema(file) {
  const before = fs.readFileSync(file, 'utf8');
  const block = `// GIC_SCHEMA_BEGIN\n${sharedSource}\n// GIC_SCHEMA_END`;
  const managed = /\/\/ GIC_SCHEMA_BEGIN[\s\S]*?\/\/ GIC_SCHEMA_END/;
  let after;
  if (managed.test(before)) {
    after = before.replace(managed, block);
  } else {
    const strictIndex = before.indexOf("'use strict';");
    const functionIndex = before.indexOf('(function () {');
    const insertAt = strictIndex >= 0
      ? before.indexOf('\n', strictIndex) + 1
      : functionIndex >= 0
        ? before.indexOf('\n', functionIndex) + 1
        : -1;
    after = insertAt >= 0 ? `${before.slice(0, insertAt)}${block}\n${before.slice(insertAt)}` : before;
  }
  if (after === before && !after.includes('// GIC_SCHEMA_BEGIN')) {
    throw new Error(`Could not find an insertion point in ${file}`);
  }
  fs.writeFileSync(file, after);
}

injectSchema(path.join(root, 'cli', 'gic-forms.js'));
injectSchema(path.join(root, 'docs', 'assets', 'yaml-codec.js'));
fs.copyFileSync(path.join(root, 'cli', 'gic-forms.js'), path.join(root, 'skills', 'gic-forms', 'scripts', 'gic-forms.js'));
fs.copyFileSync(path.join(root, 'shared', 'gic-expr.js'), path.join(root, 'docs', 'assets', 'gic-expr.js'));
for (const dir of ['downloads', path.join('docs', 'downloads')]) {
  fs.copyFileSync(path.join(root, 'cli', 'gic-forms.js'), path.join(root, dir, 'gic-forms.js'));
  fs.copyFileSync(path.join(root, 'skills', 'gic-forms', 'SKILL.md'), path.join(root, dir, 'gic-forms-skill.md'));
}
