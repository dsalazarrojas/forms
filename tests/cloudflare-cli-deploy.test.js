'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const gic = require('../cli/gic-forms.js');

const root = path.resolve(__dirname, '..');
const EXAMPLE = path.join(root, 'skills/gic-forms/examples/gic-contact-request.yaml');
const ACCOUNT = 'a'.repeat(32);
const TOKEN = 'cf-secret-token-123456789';
const PASSWORD = 'correct horse battery';

/** Fake Cloudflare REST API. Records every request. */
function fakeCloudflare(options = {}) {
  const calls = [];
  const json = (status, body) => ({ ok: status < 400, status, json: async () => body, text: async () => JSON.stringify(body) });
  const impl = async (url, init = {}) => {
    const method = init.method || 'GET';
    calls.push({ url: String(url), method, headers: init.headers || {}, body: init.body });
    const u = String(url).replace('https://api.cloudflare.com/client/v4/accounts/' + ACCOUNT, '');
    if (u.startsWith('/d1/database?')) return json(200, { success: true, result: options.existingDb ? [{ uuid: 'db-existing', name: new URL(url).searchParams.get('name') }] : [] });
    if (u === '/d1/database' && method === 'POST') return json(200, { success: true, result: { uuid: 'db-new', name: JSON.parse(init.body).name } });
    if (/^\/workers\/scripts\/[^/]+$/.test(u) && method === 'PUT') return json(200, { success: true, result: { id: 'script' } });
    if (/\/subdomain$/.test(u) && method === 'POST') return json(200, { success: true, result: { enabled: true } });
    if (u === '/workers/subdomain') return json(200, { success: true, result: { subdomain: options.noSubdomain ? '' : 'acme' } });
    return json(404, { success: false, errors: [{ code: 7003, message: 'unexpected ' + method + ' ' + u }] });
  };
  return { impl, calls };
}

test('deploy-cloudflare runs the Cloudflare call sequence directly and never touches the GIC bridge', async () => {
  const cf = fakeCloudflare();
  const result = await gic.deployCloudflare(EXAMPLE, { accountId: ACCOUNT, apiToken: TOKEN, password: PASSWORD, name: 'contact-gic', fetch: cf.impl });
  assert.deepEqual(cf.calls.map(c => c.method + ' ' + c.url.replace('https://api.cloudflare.com/client/v4/accounts/' + ACCOUNT, '')), [
    'GET /d1/database?name=gic-form-contact-gic&per_page=100',
    'POST /d1/database',
    'PUT /workers/scripts/contact-gic',
    'POST /workers/scripts/contact-gic/subdomain',
    'GET /workers/subdomain'
  ]);
  for (const call of cf.calls) {
    assert.ok(call.url.startsWith('https://api.cloudflare.com/client/v4/'), 'only Cloudflare is contacted: ' + call.url);
    assert.doesNotMatch(call.url, /gic\.mx/);
    assert.equal(call.headers.Authorization, 'Bearer ' + TOKEN);
  }
  const upload = cf.calls.find(c => c.method === 'PUT');
  const meta = JSON.parse(upload.body.get('metadata'));
  assert.equal(meta.main_module, 'worker.js');
  assert.deepEqual(meta.bindings.map(b => b.type + ':' + b.name), ['d1:DB', 'secret_text:RESPONSES_PASSWORD_HASH']);
  assert.equal(meta.bindings[0].id, 'db-new');
  assert.match(meta.bindings[1].text, /^pbkdf2-sha256\$/);
  assert.ok(!meta.bindings[1].text.includes(PASSWORD), 'plaintext password is never uploaded');
  const script = await upload.body.get('worker.js').text();
  assert.match(script, /Hosted free on your Cloudflare/);
  assert.equal(result.url, 'https://contact-gic.acme.workers.dev');
  assert.equal(result.responsesUrl, 'https://contact-gic.acme.workers.dev/responses');
  assert.equal(result.csvUrl, 'https://contact-gic.acme.workers.dev/responses.csv');
  assert.ok(!JSON.stringify(result).includes(TOKEN));
});

test('deploy-cloudflare reuses an existing D1 database and works without GIC_API_KEY', async () => {
  const saved = process.env.GIC_API_KEY;
  delete process.env.GIC_API_KEY;
  try {
    const cf = fakeCloudflare({ existingDb: true });
    const result = await gic.deployCloudflare(EXAMPLE, { accountId: ACCOUNT, apiToken: TOKEN, password: PASSWORD, fetch: cf.impl });
    assert.equal(cf.calls.some(c => c.method === 'POST' && /\/d1\/database$/.test(c.url)), false);
    assert.equal(result.database.created, false);
    assert.match(result.name, /^contact-gic/);
  } finally { if (saved !== undefined) process.env.GIC_API_KEY = saved; }
});

test('deploy-cloudflare reports a missing workers.dev subdomain instead of guessing a URL', async () => {
  const cf = fakeCloudflare({ noSubdomain: true });
  const result = await gic.deployCloudflare(EXAMPLE, { accountId: ACCOUNT, apiToken: TOKEN, password: PASSWORD, fetch: cf.impl });
  assert.equal(result.url, null);
  assert.match(result.note, /subdomain/);
});

test('missing credentials, short password, and invalid forms fail before any network call', async () => {
  const cf = fakeCloudflare();
  const saved = { ...process.env };
  for (const key of ['CF_ACCOUNT_ID', 'CF_API_TOKEN', 'CLOUDFLARE_ACCOUNT_ID', 'CLOUDFLARE_API_TOKEN', 'GIC_RESPONSES_PASSWORD']) delete process.env[key];
  try {
    await assert.rejects(gic.deployCloudflare(EXAMPLE, { fetch: cf.impl }), /dash\.cloudflare\.com[\s\S]*Workers Scripts · Edit[\s\S]*D1 · Edit[\s\S]*CF_ACCOUNT_ID/);
    await assert.rejects(gic.deployCloudflare(EXAMPLE, { accountId: ACCOUNT, apiToken: TOKEN, fetch: cf.impl }), /password/i);
    await assert.rejects(gic.deployCloudflare(EXAMPLE, { accountId: ACCOUNT, apiToken: TOKEN, password: 'short', fetch: cf.impl }), /at least 10 characters/);
    await assert.rejects(gic.deployCloudflare('title: "Empty"\npages: []\n', { accountId: ACCOUNT, apiToken: TOKEN, password: PASSWORD, fetch: cf.impl }), /not valid[\s\S]*No questions/);
    await assert.rejects(gic.deployCloudflare('title: "T"\npages:\n  - id: 1\n    name: pick\n    label: "Pick"\n    type: select_one\n', { accountId: ACCOUNT, apiToken: TOKEN, password: PASSWORD, fetch: cf.impl }), /needs at least one option/);
  } finally { Object.assign(process.env, saved); }
  assert.equal(cf.calls.length, 0);
});

test('accepts CLOUDFLARE_* env aliases', async () => {
  const cf = fakeCloudflare();
  const saved = { ...process.env };
  delete process.env.CF_ACCOUNT_ID; delete process.env.CF_API_TOKEN;
  process.env.CLOUDFLARE_ACCOUNT_ID = ACCOUNT; process.env.CLOUDFLARE_API_TOKEN = TOKEN; process.env.GIC_RESPONSES_PASSWORD = PASSWORD;
  try {
    const result = await gic.deployCloudflare(EXAMPLE, { fetch: cf.impl });
    assert.equal(result.ok, true);
  } finally { Object.assign(process.env, saved); delete process.env.CLOUDFLARE_ACCOUNT_ID; delete process.env.CLOUDFLARE_API_TOKEN; if (saved.CLOUDFLARE_ACCOUNT_ID) process.env.CLOUDFLARE_ACCOUNT_ID = saved.CLOUDFLARE_ACCOUNT_ID; if (saved.CLOUDFLARE_API_TOKEN) process.env.CLOUDFLARE_API_TOKEN = saved.CLOUDFLARE_API_TOKEN; if (!saved.GIC_RESPONSES_PASSWORD) delete process.env.GIC_RESPONSES_PASSWORD; }
});

test('a CLI downloaded alone fetches the browser assets from forms.gic.mx (not the bridge)', async () => {
  const cf = fakeCloudflare();
  const assetRequests = [];
  const fetchImpl = async (url, init) => {
    if (String(url).startsWith('https://forms.gic.mx/docs/assets/')) {
      assetRequests.push(String(url));
      const file = path.basename(String(url));
      const text = fs.readFileSync(path.join(root, 'docs/assets', file), 'utf8');
      return { ok: true, status: 200, text: async () => text };
    }
    return cf.impl(url, init);
  };
  const result = await gic.deployCloudflare(EXAMPLE, { accountId: ACCOUNT, apiToken: TOKEN, password: PASSWORD, name: 'solo', fetch: fetchImpl, assetDirs: [] });
  assert.deepEqual(assetRequests.map(u => path.basename(u)).sort(), ['cloudflare-worker.js', 'gic-expr.js', 'yaml-codec.js']);
  assert.equal(result.ok, true);
  assert.ok(cf.calls.every(c => c.url.startsWith('https://api.cloudflare.com/')));
});

test('docs/assets/gic-expr.js stays identical to shared/gic-expr.js', () => {
  assert.equal(fs.readFileSync(path.join(root, 'docs/assets/gic-expr.js'), 'utf8'), fs.readFileSync(path.join(root, 'shared/gic-expr.js'), 'utf8'), 'run node scripts/sync-cli.js');
});

test('shipped example forms validate offline', () => {
  for (const file of fs.readdirSync(path.join(root, 'skills/gic-forms/examples'))) {
    const checked = gic.validateFormLocal(fs.readFileSync(path.join(root, 'skills/gic-forms/examples', file), 'utf8'));
    assert.equal(checked.valid, true, file + ': ' + checked.errors.join('; '));
  }
});

test('downloadable skill and CLI copies match their sources and the inline example validates', () => {
  for (const dir of ['downloads', 'docs/downloads']) {
    assert.equal(fs.readFileSync(path.join(root, dir, 'gic-forms.js'), 'utf8'), fs.readFileSync(path.join(root, 'cli/gic-forms.js'), 'utf8'), dir + '/gic-forms.js drift: run node scripts/sync-cli.js');
    assert.equal(fs.readFileSync(path.join(root, dir, 'gic-forms-skill.md'), 'utf8'), fs.readFileSync(path.join(root, 'skills/gic-forms/SKILL.md'), 'utf8'), dir + '/gic-forms-skill.md drift: run node scripts/sync-cli.js');
  }
  const skill = fs.readFileSync(path.join(root, 'skills/gic-forms/SKILL.md'), 'utf8');
  const description = /^---\nname: gic-forms\ndescription: ([^\n]*)\n---/.exec(skill)[1];
  for (const word of ['forms', 'surveys', 'questionnaires', 'XLSForm', 'Cloudflare', 'free']) assert.ok(description.includes(word), 'description keyword: ' + word);
  for (const word of ['Tally', 'KoboToolbox', 'ONA', 'Formbricks', 'SurveyMonkey']) assert.ok(skill.includes(word), word + ' connector stays documented');
  const yaml = /```yaml\n([\s\S]*?)```/.exec(skill)[1].replace(/^   /gm, '');
  assert.equal(gic.validateFormLocal(yaml).valid, true);
});
