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
  assert.doesNotMatch(page, /GIC_ANALYTICS_ID/);
  assert.doesNotMatch(page, /consent\.js/);
  assert.doesNotMatch(page, /analytics\.js/);
  assert.doesNotMatch(page, /googletagmanager|google-analytics/);
  assert.match(page, /Content-Security-Policy[^>]*static\.cloudflareinsights\.com/);
  assert.match(page, /Content-Security-Policy[^>]*connect-src[^"]*cloudflareinsights\.com/);
  assert.match(page, /Content-Security-Policy[^>]*connect-src[^"]*https:\/\/f\.gic\.mx/);
  assert.match(page, /navigator\.sendBeacon\('https:\/\/f\.gic\.mx\/e'/);
  assert.match(page, /site: 'forms', event: 'guide_cta_click'/);
  assert.match(page, /Related incident report forms templates/);
  const faq = JSON.parse(page.match(/<script type="application\/ld\+json">(\{"@context": "https:\/\/schema\.org", "@type": "FAQPage".*?)<\/script>/)[1]);
  assert.equal(faq.mainEntity.length, 3);
});

test('guide CTA beacon is fire-and-forget when the counter is down', () => {
  const { page } = renderFixture('shape-pages.yaml');
  const match = page.match(/<script>\s*(document\.addEventListener\('click'[\s\S]*?)<\/script>/);
  assert.ok(match, 'guide click script present');
  const script = match[1];
  assert.doesNotMatch(script, /\bawait\b/);
  let handler = null;
  const context = {
    document: { addEventListener(type, fn) { if (type === 'click') handler = fn; } },
    navigator: { sendBeacon() { throw new Error('counter down'); } },
    Blob,
    JSON,
    console
  };
  vm.runInNewContext(script, context);
  assert.equal(typeof handler, 'function');
  assert.doesNotThrow(() => handler({ target: { closest: () => ({}) } }));
});

test('unparseable YAML is skipped without crashing and page still renders', () => {
  const r = renderFixture('broken.yaml');
  assert.equal(r.items, null);
  assert.doesNotMatch(r.page, /id="questions"/);
  assert.match(r.page, /Use this template free/);
  assert.match(r.description, /^Free Spill Fixture Form with 5 questions\./);
});

test('committed guides have the new title, description length and question list', () => {
  const guides = [
    {
      file: 'guides/008-alumni-sports-event-rsvp-form-rsvp-forms.html',
      title: 'Alumni Sports Event Registration Form | Free',
      h1: 'Alumni Sports Event Registration Form',
      answer: 'Free alumni sports event registration form for reunion organizers.',
      target: '/guides/008-alumni-sports-event-rsvp-form-rsvp-forms.html',
    },
    {
      file: 'guides/033-chemical-spill-report-form-incident-report-forms.html',
      title: 'Oil and Gas Spill Response Report Form | Free',
      h1: 'Oil and Gas Spill Response Report Form',
      answer: 'Free oil and gas spill response report form for operations teams.',
      target: '/guides/033-chemical-spill-report-form-incident-report-forms.html',
    },
    {
      file: 'guides/035-chemist-job-application-form-job-application-forms.html',
      title: 'Chemist Job Application Form Template | Free',
      h1: 'Chemist Job Application Form Template',
      answer: 'Free chemist job application form template for employers hiring laboratory chemists.',
      target: '/guides/035-chemist-job-application-form-job-application-forms.html',
    },
  ];
  for (const guide of guides) {
    const html = fs.readFileSync(path.join(root, guide.file), 'utf8');
    assert.ok(html.includes(`<title>${guide.title}</title>`), guide.file);
    assert.ok(guide.title.length <= 60, guide.title);
    const desc = html.match(/name="description" content="([^"]*)"/)[1];
    assert.ok(desc.length >= 140 && desc.length <= 160, `${guide.file}: ${desc.length}`);
    assert.ok(html.includes(`<h1>${guide.h1}</h1>`), guide.file);
    assert.ok(html.includes(`<p class="lede">${guide.answer}`), guide.file);
    assert.match(html, /data-cta="use_free"/);
    assert.match(html, /id="questions"/);
  }
  const chemist = fs.readFileSync(path.join(root, guides[2].file), 'utf8');
  assert.match(chemist, /Is the Chemist Job Application Form template free\?/);
  assert.doesNotMatch(chemist, /Template template/);
  assert.match(chemist, /Chemistry Specializations/);
  assert.match(chemist, /Instrumentation Experience/);
  assert.match(chemist, /Safety Training Completed/);
  const alumni = fs.readFileSync(path.join(root, guides[0].file), 'utf8');
  assert.match(alumni, /Sports Event Name/);
  assert.match(alumni, /Team Roster \(repeat for each player\)/);
  assert.match(alumni, /Registration Payment Amount/);
  assert.match(alumni, /never collect card details here/);
  assert.doesNotMatch(alumni, /does not collect team rosters or payments/);
  const spill = fs.readFileSync(path.join(root, guides[1].file), 'utf8');
  assert.match(spill, /Containment Status/);
  assert.match(spill, /Oil and Gas Asset or Site Type/);
  assert.match(spill, /Quantity Unit/);
  assert.match(spill, /Regulatory Notification Reference/);
  const crossLinks = [
    'guides/007-alumni-reunion-registration-form-event-registration-forms.html',
    'guides/003-alumni-information-form-alumni-forms.html',
    'guides/004-alumni-membership-registration-form-student-registration-forms.html',
    'guides/010-bus-accident-incident-form-transportation-incident-forms.html',
    'guides/024-drill-site-visitor-induction-safety-form-real-estate-forms.html',
    'guides/011-safety-standards-verification-form-administrative-forms.html',
    'guides/017-biotechnology-sector-job-application-form-employment-forms.html',
    'guides/019-fintech-role-aptitude-exam-job-application-forms.html',
    'guides/049-city-hall-job-application-form-job-application-forms.html',
  ];
  for (const file of crossLinks) {
    const html = fs.readFileSync(path.join(root, file), 'utf8');
    const target = guides.find(guide => html.includes(`href="${guide.target}"`));
    assert.ok(target, `${file} should link to one of the fixed guides`);
    assert.match(html, /<section class="card section" aria-labelledby="related-guides-title">/);
  }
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
