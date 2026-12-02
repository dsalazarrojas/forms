const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const integrations = fs.readFileSync(path.join(__dirname, '../docs/assets/deploy-integrations.js'), 'utf8');
const preview = fs.readFileSync(path.join(__dirname, '../docs/assets/preview-page.js'), 'utf8');

test('browser hosted-form helpers use the CSRF-protected hosted-form surface', () => {
  for (const route of [
    '/forms/publish',
    '/forms/update',
    '/forms/get',
    '/forms/list',
    '/forms/responses/list',
    '/forms/responses/insights',
    '/forms/responses/export'
  ]) {
    assert.match(integrations, new RegExp(`fetchFormBridge(?:Json|Response)\\('${route.replaceAll('/', '\\/')}`), route);
  }
  assert.doesNotMatch(integrations, /fetchFormBridgeJson\('\/v1\/forms\/(publish|update|list|responses\/)/);
  assert.doesNotMatch(integrations, /fetchFormBridgeJson\('\/v1\/forms\/get/);
});

test('revision conflicts reload the returned document and browser updates preserve revisions', () => {
  assert.match(preview, /loadConflictDocument\(currentLocalFormId, error\.body\.document, error\.body\.currentRevision\)/);
  assert.match(preview, /ensurePublishedRevision\(record\)/);
  assert.match(integrations, /payload\.expectedRevision = expectedRevision/);
  assert.match(integrations, /async function pauseForm\(formId, mgmtToken, resume, expectedRevision\)/);
});
