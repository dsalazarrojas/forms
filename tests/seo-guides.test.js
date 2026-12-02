'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const fixtures = path.join(__dirname, 'fixtures', 'seo');

// Runs the Python generator's pure functions on a fixture and returns JSON.
function renderFixture(file, extra = {}) {
  const script = `
import json, sys
sys.path.insert(0, ${JSON.stringify(path.join(root, 'scripts'))})
import generate_static_seo as g
text = open(sys.argv[1], encoding='utf-8').read()
items = g.parse_questions(text)
form = {'id': 'fx', 'title': sys.argv[2], 'category': 'incident_report_forms', 'filePath': 'x/fixture.yaml',
        'xlsxPath': 'x/fixture.xlsx', 'questionCount': 5, 'guideUrl': '/guides/fx.html', 'language': 'en'}
related = [{'title': 'Other Template', 'guideUrl': '/guides/other.html', 'questionCount': 7, 'id': 'o'}]
title, desc, page = g.render_guide_page(form, items, [], 'Incident Report Forms', '/categories/incident-report-forms.html', related, True)
print(json.dumps({'items': items, 'title': title, 'description': desc, 'page': page}))
`;
  const out = execFileSync('python3', ['-I', '-c', script, path.join(fixtures, file), extra.title || 'Spill Fixture Form'], { encoding: 'utf8' });
  return JSON.parse(out);
}

test('pages-shape YAML renders question list, title and description', () => {
  const r = renderFixture('shape-pages.yaml');
  assert.equal(r.items.length, 6);
  assert.match(r.title, /^Free Spill Fixture Form Template \| Edit & Publish/);
  assert.ok(r.title.length <= 60);
  assert.ok(r.description.length <= 155);
  assert.match(r.description, /^Free Spill Fixture Form with 5 questions: /);
  assert.match(r.description, /offline/);
  // section note becomes a subheading, not a numbered question
  assert.match(r.page, /<h3 class="q-section">Reporter Details<\/h3>/);
  assert.match(r.page, /<span class="q-label">Substance Name<\/span> <span class="q-type">Short text<\/span> <span class="req">Required<\/span>/);
  assert.match(r.page, /<span class="q-type">Pick one<\/span>/);
  assert.match(r.page, /<span class="q-type">Photo<\/span>/);
  assert.match(r.page, /<span class="q-type">GPS location<\/span>/);
  // 10 options collapse into a native <details>; 2 options stay inline
  assert.match(r.page, /<details class="opts"><summary>10 options<\/summary>/);
  assert.match(r.page, /Contained &middot; Not contained/);
  assert.match(r.page, /5 questions/);
  assert.match(r.page, /Name of spilled substance/);
});

test('questions-shape YAML (text/options objects) renders too', () => {
  const r = renderFixture('shape-questions.yaml', { title: 'Questions Fixture Form' });
  assert.equal(r.items.length, 3);
  assert.match(r.page, /Facility Name/);
  assert.match(r.page, /Pick several/);
  assert.match(r.page, /Fire &middot; Flood/);
  assert.match(r.page, /<span class="q-type">Date<\/span>/);
});

test('guide page has CTAs, deep links, FAQ JSON-LD, analytics and CSP', () => {
  const { page } = renderFixture('shape-pages.yaml');
  assert.match(page, /data-cta="use_free" href="\/preview\.html\?form=x\/fixture\.yaml&amp;open=publish&amp;src=guide"/);
  assert.match(page, /data-cta="preview"/);
  assert.match(page, /open=cloudflare&amp;src=guide/);
  assert.match(page, /open=export&amp;src=guide/);
  assert.match(page, /data-cta="download_xlsform"/);
  assert.match(page, /data-cta="download_yaml"/);
  assert.match(page, /data-cta="giccollect"/);
  assert.match(page, /data-cta="gic_mx"/);
  assert.match(page, /GicCollect/);
  assert.match(page, /utm_source=forms_gic_mx/);
  assert.match(page, /GIC_ANALYTICS_ID/);
  assert.match(page, /src="\/docs\/assets\/consent\.js"/);
  assert.match(page, /Content-Security-Policy[^>]*googletagmanager\.com/);
  assert.match(page, /Related incident report forms templates/);
  const faq = JSON.parse(page.match(/<script type="application\/ld\+json">(\{"@context": "https:\/\/schema\.org", "@type": "FAQPage".*?)<\/script>/)[1]);
  assert.equal(faq.mainEntity.length, 3);
});

test('unparseable YAML is skipped without crashing and page still renders', () => {
  const r = renderFixture('broken.yaml');
  assert.equal(r.items, null);
  assert.doesNotMatch(r.page, /id="questions"/);
  assert.match(r.page, /Use this template free/);
  assert.match(r.description, /^Free Spill Fixture Form with 5 questions\./);
});

test('committed guides have the new title, description length and question list', () => {
  const file = path.join(root, 'guides/033-chemical-spill-report-form-incident-report-forms.html');
  const html = fs.readFileSync(file, 'utf8');
  assert.match(html, /<title>Free Chemical Spill Report Form Template \| Edit &amp; Publish<\/title>/);
  const desc = html.match(/name="description" content="([^"]*)"/)[1];
  assert.ok(desc.length <= 155 + 20); // allows HTML escaping
  assert.match(html, /id="questions"/);
  assert.match(html, /Substance Category/);
});

// ── gicTrack ────────────────────────────────────────────────────────────────

function loadConsent({ consent, id } = {}) {
  const store = consent ? { 'gic-analytics-consent': consent } : {};
  const window = { GIC_ANALYTICS_ID: id };
  const context = {
    window,
    localStorage: { getItem: k => (k in store ? store[k] : null), setItem: (k, v) => { store[k] = v; } },
    document: {
      readyState: 'loading',
      addEventListener() {},
      getElementById: () => null,
      querySelector: () => null,
      createElement: () => ({ dataset: {}, style: {} }),
      head: { appendChild() {} },
      body: { appendChild() {} }
    },
    console
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'docs/assets/consent.js'), 'utf8'), context);
  return window;
}

const events = w => JSON.parse(JSON.stringify((w.dataLayer || []).filter(a => a[0] === 'event').map(a => [a[1], a[2]])));

test('gicTrack is a no-op without gtag or a measurement id', () => {
  const noId = loadConsent({ consent: 'granted' });
  noId.gicTrack('publish_success', { form_path: 'a.yaml' });
  assert.deepEqual(events(noId), []);
  const noGtag = loadConsent({ consent: 'granted', id: 'G-TEST' });
  noGtag.gtag = undefined;
  assert.doesNotThrow(() => noGtag.gicTrack('publish_success', {}));
});

test('gicTrack respects consent: granted sends, denied drops, undecided queues until grant', () => {
  const granted = loadConsent({ consent: 'granted', id: 'G-TEST' });
  granted.gicTrack('publish_success', { form_path: 'a.yaml', token: 'secret', user_email: 'x@y.z', ok: true });
  assert.deepEqual(events(granted), [['publish_success', { form_path: 'a.yaml', ok: true }]]);

  const denied = loadConsent({ consent: 'denied', id: 'G-TEST' });
  denied.gicTrack('publish_success', {});
  assert.deepEqual(events(denied), []);

  const undecided = loadConsent({ id: 'G-TEST' });
  undecided.gicTrack('template_open', { form_path: 'a.yaml' });
  assert.deepEqual(events(undecided), []); // nothing reaches dataLayer before consent
  undecided.GICConsent.setConsentValue('granted');
  assert.deepEqual(events(undecided), [['template_open', { form_path: 'a.yaml' }]]);

  const declined = loadConsent({ id: 'G-TEST' });
  declined.gicTrack('template_open', {});
  declined.GICConsent.setConsentValue('denied');
  declined.GICConsent.setConsentValue('granted');
  assert.deepEqual(events(declined), []);
});

test('gicTrack rejects malformed event names', () => {
  const w = loadConsent({ consent: 'granted', id: 'G-TEST' });
  w.gicTrack('Bad Name!', {});
  assert.deepEqual(events(w), []);
});

// ── editor deep link ────────────────────────────────────────────────────────

function loadDeepLink() {
  const elements = {};
  const make = (id, extra = {}) => {
    const classes = new Set(['translate-x-full']);
    elements[id] = Object.assign({
      classList: { add: c => classes.add(c), remove: c => classes.delete(c), contains: c => classes.has(c), toggle() {} },
      scrolled: false,
      scrollIntoView() { this.scrolled = true; }
    }, extra);
    return elements[id];
  };
  make('panel-share'); make('share-overlay');
  make('share-publish-section', { tagName: 'DIV' });
  make('share-cloudflare', { tagName: 'DETAILS', open: false });
  make('share-advanced', { tagName: 'DETAILS', open: false });
  const context = {
    window: { addEventListener() {} },
    console, URL, setTimeout, clearTimeout, structuredClone,
    localStorage: { getItem() { return null; }, setItem() {} },
    document: { getElementById: id => elements[id] || null }
  };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'docs/assets/preview-page.js'), 'utf8'), context);
  return { api: context.window.GICDeepLink, elements };
}

test('open=publish opens the share panel and scrolls to the publish section', () => {
  const { api, elements } = loadDeepLink();
  assert.equal(api.applyOpenParam('publish'), true);
  assert.equal(elements['panel-share'].classList.contains('translate-x-0'), true);
  assert.equal(elements['panel-share'].classList.contains('translate-x-full'), false);
  assert.equal(elements['share-publish-section'].scrolled, true);
  assert.equal(elements['share-cloudflare'].open, false);
});

test('open=cloudflare and open=export expand the matching <details>', () => {
  const cf = loadDeepLink();
  assert.equal(cf.api.applyOpenParam('cloudflare'), true);
  assert.equal(cf.elements['share-cloudflare'].open, true);
  assert.equal(cf.elements['share-cloudflare'].scrolled, true);
  const ex = loadDeepLink();
  assert.equal(ex.api.applyOpenParam('export'), true);
  assert.equal(ex.elements['share-advanced'].open, true);
});

test('unknown or missing open param does nothing', () => {
  const { api, elements } = loadDeepLink();
  assert.equal(api.applyOpenParam('nonsense'), false);
  assert.equal(api.applyOpenParam(null), false);
  assert.equal(elements['panel-share'].classList.contains('translate-x-0'), false);
});

test('trackErrorCode never leaks messages', () => {
  const { api } = loadDeepLink();
  assert.equal(api.trackErrorCode({ status: 403, message: 'token abc' }), 'http_403');
  assert.equal(api.trackErrorCode({ message: 'Invalid token abc123' }), 'unknown');
  assert.equal(api.trackErrorCode({ code: 'D1_ERROR' }), 'd1_error');
});
