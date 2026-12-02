// Shared reader for the full forms index (data/forms-index.json.gz).
// Falls back to the legacy plain docs/forms-index.json when present.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

export function loadFormsIndex(root) {
  const gz = path.join(root, 'data/forms-index.json.gz');
  if (fs.existsSync(gz)) return JSON.parse(zlib.gunzipSync(fs.readFileSync(gz)).toString('utf8'));
  const legacy = path.join(root, 'docs/forms-index.json');
  if (fs.existsSync(legacy)) return JSON.parse(fs.readFileSync(legacy, 'utf8'));
  throw new Error('forms index not found (data/forms-index.json.gz)');
}
