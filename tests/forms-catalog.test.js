const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const zlib = require('node:zlib');
const { execFileSync } = require('node:child_process');

const root = path.join(__dirname, '..');
const read = rel => fs.readFileSync(path.join(root, rel), 'utf8');
const index = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root, 'data/forms-index.json.gz'))).toString('utf8'));
const catalog = JSON.parse(read('docs/forms-catalog.json'));

function loadExpander() {
  const context = { window: {} };
  context.globalThis = context;
  vm.runInNewContext(read('docs/assets/forms-catalog.js'), context);
  return context.window.GICCatalog.expandCatalog;
}

test('catalog expands back to every field browse uses', () => {
  const rows = loadExpander()(catalog);
  assert.equal(rows.length, index.forms.length);
  assert.equal(catalog.totalForms, index.forms.length);
  for (let i = 0; i < rows.length; i++) {
    const a = rows[i], b = index.forms[i];
    assert.equal(a.filePath, b.filePath);
    assert.equal(a.title, b.title);
    assert.equal(a.category, b.category);
    assert.equal(a.id, b.id);
    assert.equal(a.xlsxPath, b.xlsxPath);
    assert.equal(a.questionCount, b.questionCount);
    assert.equal(a.language, b.language);
    assert.equal(a.hasXlsForm, b.hasXlsForm);
    assert.equal(a.hasHelp, b.hasHelp);
    assert.deepEqual([...a.questionTypes].sort(), [...b.questionTypes].sort());
    assert.ok([...a.helpSnippet].length <= 120);
    if ([...(b.helpSnippet || '')].length <= 120) assert.equal(a.helpSnippet, b.helpSnippet || '');
    else assert.ok(a.helpSnippet.endsWith('…'));
  }
});

test('site-stats matches the index', () => {
  const stats = JSON.parse(read('docs/site-stats.json'));
  assert.equal(stats.totalForms, index.forms.length);
  assert.equal(stats.totalCategories, new Set(index.forms.map(f => f.category)).size);
  assert.equal(stats.generatedAt, index.generatedAt);
});

test('homepage and other pages no longer reference the full index', () => {
  for (const page of ['index.html', 'browse.html', 'preview.html', 'pricing.html']) {
    assert.ok(!/forms-index/.test(read(page)), `${page} still references forms-index`);
  }
  assert.match(read('index.html'), /site-stats\.json/);
  assert.match(read('browse.html'), /forms-catalog\.json/);
  assert.match(read('browse.html'), /GICCatalog\.expandCatalog/);
});

test('full index is not shipped in the deployed folders', () => {
  assert.ok(!fs.existsSync(path.join(root, 'docs/forms-index.json')));
  assert.ok(fs.existsSync(path.join(root, 'data/forms-index.json.gz')));
  const workflow = read('.github/workflows/deploy.yml');
  assert.ok(!/\bdata\b/.test(workflow.split('cp -r')[2] || ''));
});

test('scripts read the gzip index', () => {
  for (const script of ['scripts/generate_static_seo.py', 'scripts/generate_category_meta.py', 'scripts/rebuild_top_20_xlsforms.py', 'scripts/rebuild_forms_index_help.py', 'scripts/count_empty_yaml_forms.py']) {
    const src = read(script);
    assert.match(src, /forms_index_io/, script);
    assert.ok(!/docs"\s*\/\s*"forms-index\.json"/.test(src), script);
  }
  assert.match(read('scripts/audit-form-quality.mjs'), /loadFormsIndex/);
  const out = execFileSync('python3', ['-I', '-c',
    `import sys; sys.path.insert(0, ${JSON.stringify(path.join(root, 'scripts'))}); import forms_index_io as f; d=f.load_index(); print(d['totalForms'], len(d['forms']))`
  ]).toString().trim();
  assert.equal(out, `${index.totalForms} ${index.forms.length}`);
});
