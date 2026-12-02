const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const preview = fs.readFileSync(path.join(root, 'docs/assets/preview-page.js'), 'utf8');
const deploy = fs.readFileSync(path.join(root, 'docs/assets/deploy-integrations.js'), 'utf8');
const schema = fs.readFileSync(path.join(root, 'shared/gic-question-schema.js'), 'utf8');
const html = fs.readFileSync(path.join(root, 'preview.html'), 'utf8');

test('responses management UI uses paginated labeled responses and exact filters', () => {
  assert.match(preview, /loadResponsesDashboard\(\{ resetList: false, reloadInsights: false \}\)/);
  assert.match(preview, /answerDetails/);
  assert.match(preview, /data-responses-retry/);
  assert.match(preview, /data-text-sample-prev/);
  assert.match(preview, /data-text-sample-next/);
  assert.match(preview, /samplePage/);
  assert.match(preview, /\{ \.\.\.responsesPanelState\.filters, samplePage: responsesPanelState\.samplePage \}/);
  assert.match(preview, /listResponses: false/);
  assert.match(preview, /No responses match these exact filters/);
  assert.match(preview, /Loaded \$\{responsesPanelState\.items\.length\} responses/);
  assert.match(preview, /filterQuestion\?\.label/);
  assert.doesNotMatch(preview, /escapeHtml\(data\.filter\.qid\)/);
  assert.match(preview, /Responses per time bucket/);
  assert.doesNotMatch(preview, /role="img" aria-label="Responses over time"/);
  assert.match(html, />Exact answer</);
  assert.match(html, /responses-filter-values/);
});

test('timeline remains accessible without color-only or mouse-only information', () => {
  assert.match(preview, /<table class="w-full text-left text-xs">/);
  assert.match(preview, /<th scope="row"/);
  assert.doesNotMatch(preview, /title="\$\{escapeHtml\(bucket\.bucket\)\}/);
});

test('backfill polling is bounded, generation-guarded, and stops on completion or close', () => {
  assert.match(preview, /function scheduleResponsesBackfillPoll\(\)/);
  assert.match(preview, /responsesPanelState\.backfillTimer = setTimeout/);
  assert.match(preview, /responsesPanelState\.generation !== generation/);
  assert.match(preview, /function stopResponsesBackfillPolling\(\)/);
  assert.match(preview, /if \(data\.backfill\?\.complete\) stopResponsesBackfillPolling\(\)/);
  assert.match(preview, /stopResponsesBackfillPolling\(\);\s*responsesPanelState\.generation \+= 1;/);
});

test('removed response labels render with one marker', () => {
  assert.match(preview, /rawLabel\.replace\(\/\\s\*\\\(removed\\\)\$\/i, ''\)/);
  assert.match(preview, /removed \? ' \(removed\)' : ''/);
});

test('hosted upload contracts preserve direct bytes, progress, retry, and owner-on-demand downloads', () => {
  assert.match(preview, /type="file"/);
  assert.match(preview, /uploadAccept/);
  assert.match(deploy, /getResponseUploadDownload/);
  assert.match(preview, /data-response-upload-download/);
  assert.match(schema, /passthrough: \['visible_when', 'calculate', 'upload', 'payment'\]/);
  assert.doesNotMatch(preview, /FileReader/);
});
