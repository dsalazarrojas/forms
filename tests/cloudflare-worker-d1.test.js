'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { DatabaseSync } = require('node:sqlite');
const expr = require('../shared/gic-expr.js');

const root = path.resolve(__dirname, '..');
const hostSource = fs.readFileSync(path.join(root, 'docs/assets/cloudflare-worker.js'), 'utf8');

function loadHost() {
  const context = { window: { GICExpr: expr, crypto: globalThis.crypto, location: { href: 'https://forms.gic.mx/' } }, console, URL, TextEncoder, btoa, atob, FormData, Blob };
  vm.runInNewContext(hostSource, context);
  return context.window.GICCloudflareWorker;
}

const FORM = {
  title: 'Intake',
  questions: [
    { name: 'full_name', label: 'Full name', type: 'text', required: true },
    { name: 'email', label: 'Email', type: 'email', required: false },
    { name: 'plan', label: 'Plan', type: 'select_one', options: [{ label: 'Free' }, { label: 'Pro' }], required: true },
    { name: 'tools', label: 'Tools', type: 'select_multiple', options: [{ label: 'A' }, { label: 'B' }] },
    { name: 'age', label: 'Age', type: 'integer' },
    { name: 'has_ein', label: 'Has EIN?', type: 'select_one', options: [{ label: 'Yes' }, { label: 'No' }] },
    { name: 'ein', label: 'EIN', type: 'text', required: true, visible_when: "has_ein = 'Yes'" }
  ]
};

/** node:sqlite adapter with the slice of the D1 API the generated worker uses. */
function sqliteD1() {
  const db = new DatabaseSync(':memory:');
  const writes = [];
  const api = {
    raw: db,
    writes,
    prepare(sql) {
      const make = args => ({
        run: async () => { writes.push(sql); const r = db.prepare(sql).run(...args); return { meta: { changes: Number(r.changes) } }; },
        first: async () => db.prepare(sql).get(...args) || null,
        all: async () => ({ results: db.prepare(sql).all(...args) }),
        bind: (...next) => make(next)
      });
      return make([]);
    },
    async batch(statements) { const out = []; for (const s of statements) out.push(await s.run()); return out; }
  };
  return api;
}

async function loadWorker(options = {}) {
  const host = loadHost();
  const script = host.createWorkerScript(options.form || FORM, { yaml: 'title: Intake', webhooks: options.webhooks || [] });
  const code = script.replace('export default {', 'globalThis.__worker = {');
  const context = { console, URL, Request, Response, Headers, FormData, TextEncoder, TextDecoder, crypto: globalThis.crypto, btoa, atob, ReadableStream, setTimeout, Promise, fetch: options.fetch || (async () => ({ ok: true })), Date, Math, JSON, Array, Object, Number, String, isFinite, isNaN, Error, Uint8Array, Map, Set };
  context.globalThis = context;
  vm.runInNewContext(code, context);
  return { script, host, worker: context.__worker, context };
}

function env(extra) {
  return Object.assign({ DB: sqliteD1() }, extra || {});
}

function post(pathname, fields, headers) {
  const body = new URLSearchParams();
  for (const [key, value] of Object.entries(fields)) (Array.isArray(value) ? value : [value]).forEach(v => body.append(key, v));
  return new Request('https://form.example.workers.dev' + pathname, {
    method: 'POST',
    headers: Object.assign({ 'content-type': 'application/x-www-form-urlencoded', 'cf-connecting-ip': '203.0.113.' + Math.floor(Math.random() * 250) }, headers),
    body: body.toString()
  });
}

const rows = e => { try { return e.DB.raw.prepare('SELECT * FROM responses ORDER BY submitted_at').all(); } catch (_) { return []; } };
const VALID = { full_name: 'Ada Lovelace', email: 'ada@example.com', plan: 'Pro', tools: ['A', 'B'], age: '36', has_ein: 'No' };

async function ownerSession(worker, e, password) {
  const login = await worker.fetch(post('/responses/login', { password }, { origin: 'https://form.example.workers.dev', 'cf-connecting-ip': '198.51.100.7' }), e, {});
  return { login, cookie: (login.headers.get('set-cookie') || '').split(';')[0] };
}

test('submit stores the response in D1 (single insert) and renders the thank-you page', async () => {
  const { worker } = await loadWorker();
  const e = env();
  const page = await worker.fetch(new Request('https://form.example.workers.dev/'), e, {});
  const html = await page.text();
  assert.match(html, /name="_gic_idem"/);
  const idem = /name="_gic_idem" value="([^"]+)"/.exec(html)[1];
  const response = await worker.fetch(post('/submit', Object.assign({ _gic_idem: idem }, VALID)), e, {});
  assert.equal(response.status, 200);
  assert.match(await response.text(), /Your response was saved/);
  const stored = rows(e);
  assert.equal(stored.length, 1);
  assert.deepEqual(JSON.parse(stored[0].answers_json), { full_name: 'Ada Lovelace', email: 'ada@example.com', plan: 'Pro', tools: ['A', 'B'], age: 36, has_ein: 'No' });
  // Same page submitted twice (double click / retry) is a no-op thanks to the unique idempotency key.
  await worker.fetch(post('/submit', Object.assign({ _gic_idem: idem }, VALID)), e, {});
  assert.equal(rows(e).length, 1);
  const inserts = e.DB.writes.filter(sql => /^INSERT INTO responses/.test(sql));
  assert.equal(inserts.length, 2, 'exactly one INSERT statement per submit');
});

test('invalid payloads are rejected and nothing is stored', async () => {
  const { worker } = await loadWorker();
  const e = env();
  const bad = [
    Object.assign({}, VALID, { full_name: '' }),
    Object.assign({}, VALID, { plan: 'Enterprise' }),
    Object.assign({}, VALID, { email: 'not-an-email' }),
    Object.assign({}, VALID, { age: '3.5' }),
    Object.assign({}, VALID, { tools: ['A', 'Z'] }),
    Object.assign({}, VALID, { has_ein: 'Yes' }) // visible EIN is required
  ];
  for (const fields of bad) {
    const response = await worker.fetch(post('/submit', fields), e, {});
    assert.equal(response.status, 400, JSON.stringify(fields));
  }
  assert.equal(rows(e).length, 0);
  // Hidden (visible_when false) required question is not enforced and its value is dropped.
  const ok = await worker.fetch(post('/submit', Object.assign({}, VALID, { has_ein: 'No', ein: 'smuggled' })), e, {});
  assert.equal(ok.status, 200);
  assert.equal(Object.hasOwn(JSON.parse(rows(e)[0].answers_json), 'ein'), false);
  const huge = await worker.fetch(post('/submit', Object.assign({}, VALID, { full_name: 'x'.repeat(300 * 1024) })), e, {});
  assert.equal(huge.status, 413);
  const tooLongText = await worker.fetch(post('/submit', Object.assign({}, VALID, { full_name: 'y'.repeat(20000) })), e, {});
  assert.equal(tooLongText.status, 400);
});

test('webhooks run after the insert and a failing webhook never loses the response', async () => {
  const calls = [];
  const e = env();
  const { worker } = await loadWorker({
    webhooks: [{ url: 'https://hooks.example.com/in', secret: 's3cret' }],
    fetch: async url => { calls.push({ url, rowsAtCall: rows(e).length }); throw new Error('webhook endpoint down'); }
  });
  const pending = [];
  const response = await worker.fetch(post('/submit', VALID), e, { waitUntil: promise => pending.push(promise) });
  assert.equal(response.status, 200);
  await Promise.all(pending);
  assert.equal(rows(e).length, 1);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].rowsAtCall, 1, 'webhook dispatched only after the D1 insert');
});

test('without a D1 binding the form fails closed instead of silently dropping responses', async () => {
  const { worker } = await loadWorker();
  const response = await worker.fetch(post('/submit', VALID), {}, {});
  assert.equal(response.status, 503);
});

test('/responses requires the owner password; only a salted hash is deployed', async () => {
  const { worker, host, script } = await loadWorker();
  const password = 'correct horse battery';
  const hash = await host.hashOwnerPassword(password, globalThis.crypto);
  assert.match(hash, /^pbkdf2-sha256\$15000\$[A-Za-z0-9_-]+\$[A-Za-z0-9_-]+$/);
  assert.ok(!hash.includes(password));
  assert.ok(!script.includes(hash) && !script.includes(password) && !script.includes('RESPONSES_PASSWORD_HASH='), 'secret never in worker source');
  assert.notEqual(await host.hashOwnerPassword(password, globalThis.crypto), hash, 'random salt per hash');
  await assert.rejects(host.hashOwnerPassword('short', globalThis.crypto), /at least 10/);

  const e = env({ RESPONSES_PASSWORD_HASH: hash });
  await worker.fetch(post('/submit', VALID), e, {});

  const anonymous = await worker.fetch(new Request('https://form.example.workers.dev/responses'), e, {});
  const anonymousHtml = await anonymous.text();
  assert.match(anonymousHtml, /Owner password/);
  assert.ok(!anonymousHtml.includes('Ada Lovelace'));
  assert.equal((await worker.fetch(new Request('https://form.example.workers.dev/responses.csv'), e, {})).status, 401);

  const wrong = await ownerSession(worker, e, 'wrong password!');
  assert.equal(wrong.login.status, 401);
  const crossSite = await worker.fetch(post('/responses/login', { password }, { origin: 'https://evil.example' }), e, {});
  assert.equal(crossSite.status, 403);

  const good = await ownerSession(worker, e, password);
  assert.equal(good.login.status, 303);
  const setCookie = good.login.headers.get('set-cookie');
  assert.match(setCookie, /HttpOnly/);
  assert.match(setCookie, /Secure/);
  assert.match(setCookie, /SameSite=Strict/);
  const listed = await worker.fetch(new Request('https://form.example.workers.dev/responses', { headers: { cookie: good.cookie } }), e, {});
  const listedHtml = await listed.text();
  assert.match(listedHtml, /Ada Lovelace/);
  assert.match(listedHtml, /1 response/);
  assert.equal(listed.headers.get('cache-control'), 'no-store');

  const tampered = good.cookie.slice(0, -2) + (good.cookie.endsWith('AA') ? 'BB' : 'AA');
  const forged = await worker.fetch(new Request('https://form.example.workers.dev/responses.csv', { headers: { cookie: tampered } }), e, {});
  assert.equal(forged.status, 401);
  const expired = 'gic_owner=owner.1.' + good.cookie.split('.').pop();
  assert.equal((await worker.fetch(new Request('https://form.example.workers.dev/responses.csv', { headers: { cookie: expired } }), e, {})).status, 401);

  // A cookie minted for a different password hash is rejected.
  const other = env({ RESPONSES_PASSWORD_HASH: await host.hashOwnerPassword('another long password', globalThis.crypto) });
  assert.equal((await worker.fetch(new Request('https://form.example.workers.dev/responses.csv', { headers: { cookie: good.cookie } }), other, {})).status, 401);
});

test('repeated wrong passwords are throttled (only failures write)', async () => {
  const { worker, host } = await loadWorker();
  const e = env({ RESPONSES_PASSWORD_HASH: await host.hashOwnerPassword('correct horse battery', globalThis.crypto) });
  const statuses = [];
  for (let i = 0; i < 10; i += 1) statuses.push((await ownerSession(worker, e, 'nope nope nope ' + i)).login.status);
  assert.equal(statuses[0], 401);
  assert.equal(statuses[statuses.length - 1], 429);
  assert.equal((await ownerSession(worker, e, 'correct horse battery')).login.status, 429, 'even the right password waits out the lockout');
});

test('CSV export paginates, escapes quotes/newlines and neutralises formula injection', async () => {
  const { worker, host } = await loadWorker({ form: { title: 'CSV', questions: [{ name: 'a', label: 'A', type: 'text' }, { name: 'b', label: '=Bad header', type: 'text' }] } });
  const password = 'correct horse battery';
  const e = env({ RESPONSES_PASSWORD_HASH: await host.hashOwnerPassword(password, globalThis.crypto) });
  const payloads = ['=HYPERLINK("http://x","y")', '+1+1', '-2', '@SUM(A1)', 'plain, "quoted"\nline2', 'ok'];
  for (const value of payloads) {
    const response = await worker.fetch(post('/submit', { a: value, b: 'x' }), e, {});
    assert.equal(response.status, 200);
  }
  const { cookie } = await ownerSession(worker, e, password);
  const csv = await (await worker.fetch(new Request('https://form.example.workers.dev/responses.csv', { headers: { cookie } }), e, {})).text();
  assert.match(csv.split('\r\n')[0], /^Submitted At,A,'=Bad header$/);
  assert.ok(csv.includes(`"'=HYPERLINK(""http://x"",""y"")"`) || csv.includes(`'=HYPERLINK(""http://x"",""y"")`));
  assert.ok(csv.includes(",'+1+1,"));
  assert.ok(csv.includes(",'-2,"));
  assert.ok(csv.includes(",'@SUM(A1),"));
  assert.ok(csv.includes('"plain, ""quoted""\nline2"'));
  for (const line of csv.split('\r\n').slice(1)) assert.ok(!/^[^,]*,[=+\-@]/.test(line), 'no cell starts with a formula character: ' + line);

  const page = await (await worker.fetch(new Request('https://form.example.workers.dev/responses', { headers: { cookie } }), e, {})).text();
  assert.ok(!page.includes('<script>alert'), 'values are HTML-escaped');
});

test('responses page paginates with a keyset cursor', async () => {
  const { worker, host } = await loadWorker({ form: { title: 'P', questions: [{ name: 'a', label: 'A', type: 'text' }] } });
  const password = 'correct horse battery';
  const e = env({ RESPONSES_PASSWORD_HASH: await host.hashOwnerPassword(password, globalThis.crypto) });
  await worker.fetch(post('/responses/login', { password }), e, {}).catch(() => null);
  for (let i = 0; i < 55; i += 1) {
    await worker.fetch(post('/submit', { a: 'row-' + String(i).padStart(2, '0') }), e, {});
  }
  const { cookie } = await ownerSession(worker, e, password);
  const first = await (await worker.fetch(new Request('https://form.example.workers.dev/responses', { headers: { cookie } }), e, {})).text();
  const link = /href="(\/responses\?before=[^"]+)"/.exec(first);
  assert.ok(link, 'older link present');
  assert.equal((first.match(/row-\d\d/g) || []).length, 50);
  const second = await (await worker.fetch(new Request('https://form.example.workers.dev' + link[1].replace(/&amp;/g, '&'), { headers: { cookie } }), e, {})).text();
  assert.equal((second.match(/row-\d\d/g) || []).length, 5);
});

test('generated form page still POSTs /submit when GICExpr is present (no preventDefault on submit)', async () => {
  const { worker, script } = await loadWorker();
  assert.match(script, /form\.addEventListener\('submit'/);
  assert.doesNotMatch(script, /addEventListener\('submit',function\(e\)\{e\.preventDefault/);
  const html = await (await worker.fetch(new Request('https://form.example.workers.dev/'), env(), {})).text();
  assert.match(html, /<form action="\/submit" method="post"/);
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(match => match[1]);
  const behavior = scripts[scripts.length - 1];
  const listeners = {};
  const hiddenInput = { disabled: false };
  const form = {
    querySelectorAll: selector => (/\[hidden\]/.test(selector) ? [hiddenInput] : []),
    querySelector: () => null,
    addEventListener: (type, handler) => { listeners[type] = handler; }
  };
  const sandbox = { SURVEY: FORM, globalThis: null, document: { querySelector: () => form, addEventListener() {} } };
  sandbox.globalThis = sandbox;
  sandbox.GICExpr = expr;
  vm.runInNewContext(behavior, sandbox);
  assert.equal(typeof listeners.submit, 'function', 'submit handler installed');
  let prevented = false;
  listeners.submit({ preventDefault() { prevented = true; } });
  assert.equal(prevented, false, 'native submit must proceed');
  assert.equal(hiddenInput.disabled, true, 'hidden-section inputs are excluded from the POST');
});

/** Stand-in for GICDeployIntegrations.cfProxy: records ops, returns bridge-shaped envelopes. */
function bridgeStub(overrides = {}) {
  const calls = [];
  const databases = [];
  const call = async (op, params) => {
    calls.push({ op, params });
    if (overrides[op]) return overrides[op](params);
    const reply = (body, status = 200) => ({ status, ok: status < 400, body: Object.assign({ upstream: true, errors: [] }, body) });
    if (op === 'd1_list') return reply({ success: true, result: databases.slice() });
    if (op === 'd1_create') { const created = { uuid: '11111111-2222-3333-4444-555555555555', name: params.name }; databases.push(created); return reply({ success: true, result: created }); }
    if (op === 'script_upload') return reply({ success: true, result: { id: params.workerName } });
    if (op === 'script_subdomain_enable') return reply({ success: true, result: { enabled: true } });
    if (op === 'subdomain_get') return reply({ success: true, result: { subdomain: 'acme' } });
    throw new Error('unexpected op ' + op);
  };
  return { call, calls };
}

test('deploy: finds or creates the D1 database, uploads with D1 binding + secret_text, reuses it on redeploy (all via bridge ops)', async () => {
  const host = loadHost();
  const { call, calls } = bridgeStub();
  const options = { cfRequest: call, accountId: 'a'.repeat(32), apiToken: 'token', workerName: 'my-form', script: 'export default {}', password: 'correct horse battery', crypto: globalThis.crypto };
  const first = await host.deployWorker(options);
  assert.equal(first.database.created, true);
  assert.equal(first.database.name, 'gic-form-my-form');
  assert.equal(first.subdomain, 'acme');
  assert.deepEqual(calls.map(c => c.op), ['d1_list', 'd1_create', 'script_upload', 'script_subdomain_enable', 'subdomain_get']);
  const put = calls.find(c => c.op === 'script_upload').params;
  assert.equal(put.script, 'export default {}');
  assert.equal(JSON.stringify(put.metadata.bindings[0]), JSON.stringify({ type: 'd1', name: 'DB', id: '11111111-2222-3333-4444-555555555555' }));
  assert.equal(put.metadata.bindings[1].type, 'secret_text');
  assert.equal(put.metadata.bindings[1].name, 'RESPONSES_PASSWORD_HASH');
  assert.match(put.metadata.bindings[1].text, /^pbkdf2-sha256\$/);
  assert.ok(!JSON.stringify(put.metadata).includes('correct horse battery'));
  assert.ok(calls.every(c => !JSON.stringify(c.params).includes('token"')), 'api token is never part of op params (it travels in a header)');

  const creates = calls.filter(c => c.op === 'd1_create').length;
  const second = await host.deployWorker(options);
  assert.equal(second.database.created, false, 'redeploy reuses the existing database');
  assert.equal(calls.filter(c => c.op === 'd1_create').length, creates, 'no second database created');
});

test('deploy: enabling workers.dev / subdomain lookup is best effort', async () => {
  const host = loadHost();
  const denied = async () => ({ status: 403, ok: false, body: { success: false, upstream: true, errors: [{ code: 10000, message: 'Authentication error' }] } });
  const { call } = bridgeStub({ script_subdomain_enable: denied, subdomain_get: denied });
  const result = await host.deployWorker({ cfRequest: call, accountId: 'a'.repeat(32), apiToken: 't', workerName: 'f', script: 'x', password: 'correct horse battery', crypto: globalThis.crypto });
  assert.equal(result.workersDevEnabled, false);
  assert.equal(result.subdomain, '');
});

test('deploy: a token without D1 permission gets a clear, actionable error', async () => {
  const host = loadHost();
  const denied = async () => ({ status: 403, ok: false, body: { success: false, upstream: true, errors: [{ code: 10000, message: 'Authentication error' }] } });
  await assert.rejects(
    host.deployWorker({ cfRequest: denied, accountId: 'a'.repeat(32), apiToken: 't', workerName: 'f', script: 'x', password: 'correct horse battery', crypto: globalThis.crypto }),
    /Account → D1 → Edit/
  );
  await assert.rejects(
    host.deployWorker({ cfRequest: denied, accountId: 'a'.repeat(32), apiToken: 't', workerName: 'f', script: 'x', password: 'short', crypto: globalThis.crypto }),
    /at least 10/
  );
});

test('deploy: defaults to GICDeployIntegrations.cfProxy (bridge) and never calls api.cloudflare.com from the browser', async () => {
  assert.ok(!/api\.cloudflare\.com/.test(hostSource), 'cloudflare-worker.js has no direct Cloudflare URL');
  assert.ok(!/api\.cloudflare\.com/.test(fs.readFileSync(path.join(root, 'docs/assets/preview-page.js'), 'utf8')));
  const browserFetches = [];
  const { call, calls } = bridgeStub();
  const context = { window: { GICExpr: expr, crypto: globalThis.crypto, location: { href: 'https://forms.gic.mx/' }, GICDeployIntegrations: { cfProxy: (op, params, token) => { assert.equal(token, 'tok-123'); return call(op, params); } }, fetch: (...args) => { browserFetches.push(args); throw new Error('direct fetch'); } }, console, URL, TextEncoder, btoa, atob, FormData, Blob };
  vm.runInNewContext(hostSource, context);
  await context.window.GICCloudflareWorker.deployWorker({ accountId: 'b'.repeat(32), apiToken: 'tok-123', workerName: 'w1', script: 'x', password: 'correct horse battery', crypto: globalThis.crypto });
  assert.equal(browserFetches.length, 0);
  assert.equal(calls[0].op, 'd1_list');
  const noBridge = { window: { GICExpr: expr, crypto: globalThis.crypto, location: { href: 'https://forms.gic.mx/' } }, console, URL, TextEncoder, btoa, atob, FormData, Blob };
  vm.runInNewContext(hostSource, noBridge);
  await assert.rejects(noBridge.window.GICCloudflareWorker.deployWorker({ accountId: 'b'.repeat(32), apiToken: 't', workerName: 'w1', script: 'x', password: 'correct horse battery', crypto: globalThis.crypto }), /bridge is not available/);
});

test('deploy-integrations cfProxy posts to the bridge /cf-proxy with CSRF + X-CF-Token and no CORS-less direct call', async () => {
  const source = fs.readFileSync(path.join(root, 'docs/assets/deploy-integrations.js'), 'utf8');
  const requests = [];
  const window = { location: { href: 'https://forms.gic.mx/preview.html', hostname: 'forms.gic.mx' }, crypto: globalThis.crypto };
  const store = {};
  const context = { window, console, URL, localStorage: { getItem: k => store[k] || null, setItem() {}, removeItem() {} }, sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} }, document: { addEventListener() {}, getElementById: () => null }, fetch: async (url, init) => {
    requests.push({ url, init });
    if (String(url).endsWith('/auth/csrf')) return new Response(JSON.stringify({ csrfToken: 'csrf-1', expiresIn: 900 }), { status: 200 });
    return new Response(JSON.stringify({ success: true, upstream: true, result: [] }), { status: 200 });
  }, setTimeout, clearTimeout, TextEncoder, Promise, Date, JSON };
  context.globalThis = context;
  vm.runInNewContext(source, context);
  const res = await window.GICDeployIntegrations.cfProxy('d1_list', { accountId: 'a'.repeat(32), name: 'gic-form-x' }, 'my-token-value');
  assert.equal(res.ok, true);
  assert.ok(requests.every(r => r.url.startsWith('https://f.gic.mx/')), 'only the bridge is contacted');
  const proxied = requests.find(r => r.url.endsWith('/cf-proxy'));
  assert.equal(proxied.init.headers['X-CF-Token'], 'my-token-value');
  assert.equal(proxied.init.headers['X-CSRF-Token'], 'csrf-1');
  assert.ok(!proxied.init.body.includes('my-token-value'), 'token is a header, not in the body');
  assert.equal(JSON.parse(proxied.init.body).op, 'd1_list');
});

test('CSP in preview.html no longer allows api.cloudflare.com; token copy and download link are present', () => {
  const html = fs.readFileSync(path.join(root, 'preview.html'), 'utf8');
  const csp = html.match(/Content-Security-Policy" content="([^"]+)"/)[1];
  assert.ok(!csp.includes('api.cloudflare.com'));
  assert.match(csp, /connect-src[^;]*https:\/\/f\.gic\.mx/);
  assert.match(html, /sent once through the GIC bridge to Cloudflare/);
  assert.match(html, /id="cf-download-project"/);
});

test('download project: bundle files, wrangler.toml D1 binding, README steps, and a valid zip', async () => {
  const host = loadHost();
  const files = host.buildProjectFiles({ workerName: 'my-form', script: 'export default {}' });
  assert.deepEqual(Object.keys(files).sort(), ['README.md', 'hash-password.mjs', 'worker.js', 'wrangler.toml']);
  assert.equal(files['worker.js'], 'export default {}');
  assert.match(files['wrangler.toml'], /\[\[d1_databases\]\]\nbinding = "DB"\ndatabase_name = "gic-form-my-form"\ndatabase_id = "REPLACE_WITH_DATABASE_ID"/);
  assert.match(files['wrangler.toml'], /main = "worker.js"/);
  for (const needle of ['npx wrangler d1 create gic-form-my-form', 'database_id', 'node hash-password.mjs', 'npx wrangler secret put RESPONSES_PASSWORD_HASH', 'npx wrangler deploy']) {
    assert.ok(files['README.md'].includes(needle), needle);
  }
  const zip = Buffer.from(host.createZip(files));
  assert.equal(zip.readUInt32LE(0), 0x04034b50);
  assert.ok(zip.includes(Buffer.from('hash-password.mjs')));
  // Validate with the system unzip when available.
  const { spawnSync } = require('node:child_process');
  const os = require('node:os');
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gic-zip-'));
  const zipPath = path.join(dir, 'p.zip');
  fs.writeFileSync(zipPath, zip);
  const probe = spawnSync('unzip', ['-t', zipPath], { encoding: 'utf8' });
  if (!probe.error) {
    assert.equal(probe.status, 0, probe.stdout + probe.stderr);
    assert.match(probe.stdout, /No errors detected/);
  }
});

test('download project: hash-password.mjs output is accepted by the generated worker verification', async () => {
  const { spawnSync } = require('node:child_process');
  const os = require('node:os');
  const host = loadHost();
  const files = host.buildProjectFiles({ workerName: 'my-form', script: '' });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'gic-hash-'));
  fs.writeFileSync(path.join(dir, 'hash-password.mjs'), files['hash-password.mjs']);
  const password = 'correct horse battery';
  const run = spawnSync(process.execPath, [path.join(dir, 'hash-password.mjs'), password], { encoding: 'utf8' });
  assert.equal(run.status, 0, run.stderr);
  const hash = run.stdout.trim();
  assert.match(hash, /^pbkdf2-sha256\$15000\$[A-Za-z0-9_-]+\$[A-Za-z0-9_-]+$/);
  const short = spawnSync(process.execPath, [path.join(dir, 'hash-password.mjs'), 'short'], { encoding: 'utf8' });
  assert.notEqual(short.status, 0);

  // Verify through the real worker's owner login with RESPONSES_PASSWORD_HASH = script output.
  const { worker } = await loadWorker();
  const e = env({ RESPONSES_PASSWORD_HASH: hash });
  const login = (pw) => worker.fetch(post('/responses/login', { password: pw }), e);
  const bad = await login('wrong password here');
  const good = await login(password);
  assert.equal(good.status, 303);
  assert.match(good.headers.get('set-cookie') || '', /gic_owner=/);
  assert.ok(!/gic_owner=/.test(bad.headers.get('set-cookie') || ''));
});

test('every page carries the footer, the YAML alternate link, and stays escaped', async () => {
  const { worker, script } = await loadWorker({ form: Object.assign({}, FORM, { title: 'Intake <script>alert(1)</script>' }) });
  const e = env();
  const page = await (await worker.fetch(new Request('https://form.example.workers.dev/'), e, {})).text();
  const idem = /name="_gic_idem" value="([^"]+)"/.exec(page)[1];
  const thanks = await (await worker.fetch(post('/submit', Object.assign({ _gic_idem: idem }, VALID)), e, {})).text();
  for (const html of [page, thanks]) {
    assert.match(html, /<link rel="alternate" type="application\/yaml" href="\/form\.yaml">/);
    assert.match(html, /Hosted free on your Cloudflare/);
    assert.match(html, /href="\/form\.yaml">Clone this form</);
    assert.match(html, /href="https:\/\/forms\.gic\.mx\/skill\.html\?utm_source=form_footer&amp;utm_medium=worker&amp;utm_campaign=byo_cloudflare"[^>]*>Make one with your AI agent</);
    assert.doesNotMatch(html, /<script>alert\(1\)/);
  }
  assert.doesNotMatch(script, /fetch\(['"]https:\/\/forms\.gic\.mx/, 'footer is plain links, no outbound calls');
});
