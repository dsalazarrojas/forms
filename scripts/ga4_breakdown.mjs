// One-off GA4 breakdown for the GIC app property (GIC Collect's Firebase Analytics):
// active users by iOS version, device model, app version or country.
//
// Usage:
//   node scripts/ga4_breakdown.mjs                          # iOS version, last 90 days
//   node scripts/ga4_breakdown.mjs --dim deviceModel --days 30
//   node scripts/ga4_breakdown.mjs --dim appVersion --platform Android
//   node scripts/ga4_breakdown.mjs --dim operatingSystemVersion --major   # group by major version
//
// Dimensions that work: operatingSystemVersion, deviceModel, appVersion, country, platform.
// Auth and property are the same as fetch_ga4_snapshot.mjs (service-account key in
// ../cazaRemates/private/gsc-service-account.json, or GOOGLE_APPLICATION_CREDENTIALS;
// property GA4_APP_PROPERTY, default properties/422954061). Prints a table; writes nothing.
import { createSign } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const KEY_FILE = process.env.GOOGLE_APPLICATION_CREDENTIALS || resolve(ROOT, '../cazaRemates/private/gsc-service-account.json');
const PROPERTY = process.env.GA4_APP_PROPERTY || 'properties/422954061';
const SCOPE = 'https://www.googleapis.com/auth/analytics.readonly';
const TOKEN_URL = 'https://oauth2.googleapis.com/token';
const DATA_API = 'https://analyticsdata.googleapis.com/v1beta';

const arg = (flag, fallback) => { const i = process.argv.indexOf(flag); return i >= 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback; };
const DIM = arg('--dim', 'operatingSystemVersion');
const DAYS = Math.max(1, parseInt(arg('--days', '90'), 10) || 90);
const PLATFORM = arg('--platform', 'iOS');
const MAJOR = process.argv.includes('--major');
const b64url = buf => Buffer.from(buf).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

if (!existsSync(KEY_FILE)) { console.error(`Service account key not found at ${KEY_FILE}`); process.exit(1); }
const key = JSON.parse(readFileSync(KEY_FILE, 'utf8'));
const now = Math.floor(Date.now() / 1000);
const unsigned = `${b64url(JSON.stringify({ alg: 'RS256', typ: 'JWT' }))}.${b64url(JSON.stringify({ iss: key.client_email, scope: SCOPE, aud: TOKEN_URL, iat: now, exp: now + 3600 }))}`;
const signature = createSign('RSA-SHA256').update(unsigned).sign(key.private_key);
const tokenRes = await fetch(TOKEN_URL, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' },
  body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: `${unsigned}.${b64url(signature)}` }) });
const token = (await tokenRes.json()).access_token;
if (!token) { console.error(`token request failed (${tokenRes.status})`); process.exit(1); }

const res = await fetch(`${DATA_API}/${PROPERTY}:runReport`, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
  body: JSON.stringify({ dateRanges: [{ startDate: `${DAYS}daysAgo`, endDate: 'today' }], dimensions: [{ name: DIM }], metrics: [{ name: 'activeUsers' }], limit: 1000,
    dimensionFilter: { filter: { fieldName: 'platform', stringFilter: { value: PLATFORM } } } }) });
const body = await res.json();
if (!res.ok) { console.error(`${res.status}: ${body.error?.message || 'report failed'}`); process.exit(1); }

const counts = new Map(); let total = 0;
for (const row of body.rows || []) {
  let k = row.dimensionValues[0].value; const n = Number(row.metricValues[0].value); total += n;
  if (MAJOR) k = k.split('.')[0];
  counts.set(k, (counts.get(k) || 0) + n);
}
const sorted = [...counts.entries()].sort((a, b) => MAJOR ? Number(a[0]) - Number(b[0]) : b[1] - a[1]);
console.log(`${PROPERTY} · ${PLATFORM} · ${DIM}${MAJOR ? ' (major)' : ''} · last ${DAYS} days · ${total} active users (a user can appear in more than one row)`);
for (const [k, n] of sorted) console.log(`${String(n).padStart(7)}  ${(100 * n / (total || 1)).toFixed(1).padStart(5)}%  ${k}`);
