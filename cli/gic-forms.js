#!/usr/bin/env node
/**
 * GIC Forms CLI — programmatic access to the GIC Forms Bridge Worker
 *
 * Usage (as library):
 *   const gic = require('./cli/gic-forms.js');
 *   const result = await gic.createForm('Employee onboarding form');
 *
 * Usage (as CLI):
 *   GIC_API_KEY=gic_live_xxx node cli/gic-forms.js createForm "My prompt"
 *   CF_ACCOUNT_ID=... CF_API_TOKEN=... GIC_RESPONSES_PASSWORD=... node cli/gic-forms.js deploy-cloudflare ./form.yaml   (free, no GIC key)
 *   GIC_API_KEY=gic_live_xxx node cli/gic-forms.js validateForm ./form.yaml
 *   GIC_API_KEY=gic_live_xxx node cli/gic-forms.js deployToTally ./form.yaml --tally-token $TALLY_TOKEN
 *   GIC_API_KEY=gic_admin_xxx node cli/gic-forms.js adminCreateKey --label "Maria" --plan business --note "sister"
 *
 * Environment variables:
 *   GIC_API_KEY     — required: your GIC API key (gic_live_* or gic_admin_*)
 *   GIC_BRIDGE_URL  — optional: override bridge URL (default: production worker)
 *
 * Note: Google Forms/Sheets are NOT available via API key (browser OAuth required).
 */

'use strict';
// GIC_SCHEMA_BEGIN
'use strict';

// This file is intentionally usable in three contexts:
//   * require('./gic-question-schema.js') in the zero-dependency CLI/tests
//   * a plain <script> in the browser
//   * an injected block in the CLI, browser codec, and Worker
const GICQuestionSchema = (function () {
const CORE_QUESTION_TYPES = [
  { value: 'audio', label: 'Audio' },
  { value: 'date', label: 'Date' },
  { value: 'time', label: 'Time' },
  { value: 'datetime', label: 'Date & Time' },
  { value: 'decimal', label: 'Decimal' },
  { value: 'file', label: 'File' },
  { value: 'geopoint', label: 'Geo Point' },
  { value: 'geoshape', label: 'Geo Shape' },
  { value: 'geotrace', label: 'Geo Trace' },
  { value: 'image', label: 'Image' },
  { value: 'integer', label: 'Integer' },
  { value: 'rating', label: 'Rating' },
  { value: 'select_multiple', label: 'Select Multiple' },
  { value: 'select_one', label: 'Select One' },
  { value: 'payment', label: 'Payment' },
  { value: 'signature', label: 'Signature' },
  { value: 'text', label: 'Text' },
  { value: 'trigger', label: 'Trigger' },
  { value: 'video', label: 'Video' }
];

const LEGACY_QUESTION_TYPES = [
  { value: 'email', label: 'Email (compat)' },
  { value: 'note', label: 'Note / Section (compat)' },
  { value: 'number', label: 'Number (compat)' }
];

const QUESTION_TYPES = [...CORE_QUESTION_TYPES, ...LEGACY_QUESTION_TYPES];
const QUESTION_TYPE_SET = new Set(QUESTION_TYPES.map(type => type.value));
const LEGACY_TYPE_ALIASES = {
  single: 'select_one',
  multiple: 'select_multiple',
  free_text: 'text'
};

const QUESTION_FIELDS = {
  core: ['id', 'name', 'label', 'hint', 'type', 'options', 'required'],
  passthrough: ['visible_when', 'calculate', 'upload', 'payment']
};

const SETTINGS_FIELDS = [
  'close_at',
  'response_limit',
  'duplicate_prevention',
  'password',
  'redirect_url',
  'redirect_delay_seconds',
  'stripe_payment_link',
  'thank_you_message',
  'notify_owner_email'
];

const DEFAULT_SETTINGS = {
  close_at: null,
  response_limit: null,
  duplicate_prevention: 'off',
  redirect_url: '',
  redirect_delay_seconds: 3,
  stripe_payment_link: '',
  thank_you_message: '',
  notify_owner_email: ''
};

function generateSlug(text) {
  return String(text || '').toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '');
}

function normalizeLegacyType(type) {
  const raw = String(type || 'text').trim().toLowerCase();
  return LEGACY_TYPE_ALIASES[raw] || raw || 'text';
}

function normalizeOptionLabel(option) {
  if (option === null || option === undefined) return '';

  if (typeof option === 'object') {
    if (option.label !== undefined) return String(option.label);
    if (option.value !== undefined) return String(option.value);
    if (option.name !== undefined) return String(option.name);
    return JSON.stringify(option);
  }

  const raw = String(option).trim();
  if (!raw) return '';

  try {
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed === 'object') {
      if (parsed.label !== undefined) return String(parsed.label);
      if (parsed.value !== undefined) return String(parsed.value);
      if (parsed.name !== undefined) return String(parsed.name);
    }
  } catch (_) {}

  const labelMatch = raw.match(/["']label["']\s*:\s*([^,}]+)/i);
  if (labelMatch) {
    let value = labelMatch[1].trim();
    if ((value.startsWith("'") && value.endsWith("'")) || (value.startsWith('"') && value.endsWith('"'))) {
      value = value.slice(1, -1);
    }
    return value === 'None' ? '' : value;
  }

  return raw;
}

function normalizeOption(option, index) {
  const label = normalizeOptionLabel(option) || `Option ${index + 1}`;
  const name = option && typeof option === 'object' && option.name
    ? String(option.name)
    : generateSlug(label) || `option_${index + 1}`;
  return { name, label };
}

function normalizeOptions(options) {
  return Array.isArray(options) ? options.map((option, index) => normalizeOption(option, index)) : [];
}

function normalizePaymentMetadata(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const result = {};
  const currency = String(value.currency || '').trim().toLowerCase();
  if (currency) result.currency = currency;
  const amount = value.amount_minor ?? value.amountMinor;
  if (Number.isSafeInteger(Number(amount)) && Number(amount) > 0) result.amount_minor = Number(amount);
  else if (value.amount !== undefined && value.amount !== null && Number.isFinite(Number(value.amount)) && Number(value.amount) > 0) result.amount = Number(value.amount);
  const expression = value.amount_expression ?? value.amountExpression ?? value.calculate ?? value.expression;
  if (expression !== undefined && expression !== null && String(expression).trim()) result.amount_expression = String(expression).trim();
  return Object.keys(result).length ? result : {};
}

function finalizeQuestion(raw, index) {
  const source = raw && typeof raw === 'object' ? raw : {};
  const fallbackLabel = source.text ? source.text : `Question ${index + 1}`;
  const label = String(source.label ?? source.text ?? source.name ?? fallbackLabel);
  const generatedName = generateSlug(label) || `question_${index + 1}`;
  const providedName = String(source.name || '').trim();
  const type = normalizeLegacyType(source.type);
  const record = {
    id: Number.isFinite(Number(source.id)) ? Number(source.id) : index + 1,
    name: providedName || generatedName,
    label,
    hint: source.hint == null ? '' : String(source.hint),
    type: QUESTION_TYPE_SET.has(type) ? type : type || 'text',
    options: normalizeOptions(source.options),
    required: Boolean(source.required)
  };

  for (const key of QUESTION_FIELDS.passthrough) {
    if (!Object.prototype.hasOwnProperty.call(source, key)) continue;
    if (key === 'upload') {
      if (!source.upload || typeof source.upload !== 'object' || Array.isArray(source.upload)) continue;
      const accept = Array.isArray(source.upload.accept)
        ? source.upload.accept.map(value => String(value).trim()).filter(Boolean).slice(0, 20)
        : String(source.upload.accept || '').trim();
      const maxBytes = Number(source.upload.max_bytes ?? source.upload.maxBytes);
      record.upload = {};
      if (accept.length) record.upload.accept = accept;
      if (Number.isSafeInteger(maxBytes) && maxBytes > 0) record.upload.max_bytes = maxBytes;
      continue;
    }
    if (key === 'payment') {
      const payment = normalizePaymentMetadata(source.payment);
      if (payment) record.payment = payment;
      continue;
    }
    record[key] = source[key];
  }
  return record;
}

function finalizeSettings(raw) {
  if (raw === undefined || raw === null) return { ...DEFAULT_SETTINGS };

  const source = raw && typeof raw === 'object' ? raw : {};
  const settings = {};
  if (Object.prototype.hasOwnProperty.call(source, 'close_at')) {
    const value = source.close_at == null ? null : String(source.close_at).trim();
    settings.close_at = value && !Number.isNaN(Date.parse(value)) ? value : null;
  }
  if (Object.prototype.hasOwnProperty.call(source, 'response_limit')) {
    const value = Number(source.response_limit);
    settings.response_limit = Number.isInteger(value) && value > 0 ? value : null;
  }
  if (Object.prototype.hasOwnProperty.call(source, 'duplicate_prevention')) {
    const value = String(source.duplicate_prevention || '').trim();
    settings.duplicate_prevention = ['off', 'one_per_browser', 'one_per_email'].includes(value) ? value : 'off';
  }
  // Passwords are server-side secrets. A plaintext authoring value is never
  // carried into a serialized form. Preserve an explicit null placeholder only.
  if (Object.prototype.hasOwnProperty.call(source, 'password') && source.password == null) {
    settings.password = null;
  }
  if (Object.prototype.hasOwnProperty.call(source, 'redirect_url')) {
    const value = source.redirect_url == null ? '' : String(source.redirect_url).trim();
    try {
      const url = new URL(value);
      settings.redirect_url = /^https?:$/.test(url.protocol) ? value : '';
    } catch (_) {
      settings.redirect_url = '';
    }
  }
  if (Object.prototype.hasOwnProperty.call(source, 'redirect_delay_seconds')) {
    const value = Number(source.redirect_delay_seconds);
    settings.redirect_delay_seconds = Number.isFinite(value)
      ? Math.min(30, Math.max(1, Math.round(value)))
      : DEFAULT_SETTINGS.redirect_delay_seconds;
  }
  if (Object.prototype.hasOwnProperty.call(source, 'stripe_payment_link')) {
    const value = source.stripe_payment_link == null ? '' : String(source.stripe_payment_link).trim();
    try {
      const url = new URL(value);
      settings.stripe_payment_link = url.protocol === 'https:' && url.hostname === 'buy.stripe.com' ? url.toString() : '';
    } catch (_) {
      settings.stripe_payment_link = '';
    }
  }
  if (Object.prototype.hasOwnProperty.call(source, 'thank_you_message')) {
    settings.thank_you_message = source.thank_you_message == null ? '' : String(source.thank_you_message);
  }
  if (Object.prototype.hasOwnProperty.call(source, 'notify_owner_email')) {
    const value = source.notify_owner_email == null ? '' : String(source.notify_owner_email).trim();
    settings.notify_owner_email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : '';
  }
  return settings;
}

return {
  CORE_QUESTION_TYPES,
  LEGACY_QUESTION_TYPES,
  QUESTION_TYPES,
  QUESTION_FIELDS,
  SETTINGS_FIELDS,
  DEFAULT_SETTINGS,
  finalizeQuestion,
  finalizeSettings,
  normalizeOption,
  normalizeOptionLabel,
  normalizeOptions,
  normalizePaymentMetadata,
  normalizeLegacyType
};
})();

if (typeof module !== 'undefined' && module.exports) module.exports = GICQuestionSchema;
if (typeof window !== 'undefined') window.GICQuestionSchema = GICQuestionSchema;
// GIC_SCHEMA_END

const https = require('https');
const http  = require('http');
const dns   = require('dns');
const net   = require('net');
const fs    = require('fs');
const path  = require('path');
const childProcess = require('child_process');

// ─────────────────────────────────────────────────────────────────────────────
// Configuration
// ─────────────────────────────────────────────────────────────────────────────

const DEFAULT_BRIDGE_URL = 'https://f.gic.mx';

function getBridgeUrl() {
  return (process.env.GIC_BRIDGE_URL || DEFAULT_BRIDGE_URL).replace(/\/$/, '');
}

function getCredsFile() {
  return path.join(process.env.HOME || process.env.USERPROFILE || '', '.config', 'gic', 'credentials.json');
}

function readCredsFile() {
  try {
    return JSON.parse(fs.readFileSync(getCredsFile(), 'utf8'));
  } catch {
    return null;
  }
}

function writeCredsFile(creds) {
  const file = getCredsFile();
  fs.mkdirSync(path.dirname(file), { recursive: true, mode: 0o700 });
  fs.writeFileSync(file, `${JSON.stringify(creds || {}, null, 2)}\n`, { mode: 0o600 });
  try { fs.chmodSync(file, 0o600); } catch (_) {}
}

function getMgmtToken(formId) {
  const creds = readCredsFile();
  return (creds && creds.mgmtTokens && creds.mgmtTokens[formId]) || '';
}

function storeMgmtToken(formId, mgmtToken) {
  if (!formId || !mgmtToken) return;
  const creds = readCredsFile() || {};
  creds.mgmtTokens = { ...(creds.mgmtTokens || {}), [formId]: mgmtToken };
  writeCredsFile(creds);
}

function getApiKey() {
  if (process.env.GIC_API_KEY) return process.env.GIC_API_KEY;
  const creds = readCredsFile();
  return (creds && creds.gicApiKey && creds.gicApiKey.forms) || '';
}

// ─────────────────────────────────────────────────────────────────────────────
// HTTP helper (Node.js built-in only — no npm dependencies)
// ─────────────────────────────────────────────────────────────────────────────

function post(urlString, body, headers) {
  return new Promise((resolve, reject) => {
    const payload = typeof body === 'string' ? body : JSON.stringify(body);
    const url = new URL(urlString);
    const lib = url.protocol === 'https:' ? https : http;

    const req = lib.request({
      hostname: url.hostname,
      port:     url.port || (url.protocol === 'https:' ? 443 : 80),
      path:     url.pathname + url.search,
      method:   'POST',
      headers: {
        'Content-Type':   'application/json',
        'Content-Length': Buffer.byteLength(payload),
        ...headers
      }
    }, res => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (res.statusCode >= 400) {
            const err = new Error(parsed.error || `HTTP ${res.statusCode}`);
            err.status = res.statusCode;
            err.response = parsed;
            reject(err);
          } else {
            resolve(parsed);
          }
        } catch (_) {
          if (res.statusCode >= 400) {
            const err = new Error(`HTTP ${res.statusCode}: ${data.slice(0, 200)}`);
            err.status = res.statusCode;
            reject(err);
          } else {
            resolve({ raw: data });
          }
        }
      });
    });

    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

function request(urlString, method, body, headers) {
  if (method === 'POST') return post(urlString, body || {}, headers);
  return new Promise((resolve, reject) => {
    const url = new URL(urlString);
    const lib = url.protocol === 'https:' ? https : http;
    const req = lib.request({ hostname: url.hostname, port: url.port || (url.protocol === 'https:' ? 443 : 80), path: url.pathname + url.search, method, headers: { Accept: 'application/json', ...(headers || {}) } }, res => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => {
        let parsed;
        try { parsed = data ? JSON.parse(data) : {}; } catch (_) { parsed = { raw: data }; }
        if (res.statusCode >= 400) {
          const err = new Error(parsed.error || parsed.message || `HTTP ${res.statusCode}`);
          err.status = res.statusCode; err.response = parsed; reject(err);
        } else resolve(parsed);
      });
    });
    req.on('error', reject); req.end();
  });
}

function bridgePost(path, body, apiKey) {
  const key = apiKey || getApiKey();
  if (!key) {
    return Promise.reject(new Error(
      'No GIC API key found. Set GIC_API_KEY, or add it to ' +
      '~/.config/gic/credentials.json under {"gicApiKey":{"forms":"gic_live_..."}}.\n' +
      'Get a key from GIC Forms Settings → API Keys, or use your admin key.'
    ));
  }
  return post(`${getBridgeUrl()}${path}`, body, { 'X-GIC-API-Key': key });
}

function bridgeRequest(method, route, body, apiKey) {
  const key = apiKey || getApiKey();
  if (!key) return Promise.reject(new Error('No GIC API key found. Set GIC_API_KEY or configure ~/.config/gic/credentials.json.'));
  return request(`${getBridgeUrl()}${route}`, method, body, { 'X-GIC-API-Key': key });
}

function bridgePostOptionalAuth(route, body, apiKey) {
  const key = apiKey || getApiKey();
  return post(`${getBridgeUrl()}${route}`, body, key ? { 'X-GIC-API-Key': key } : undefined);
}

// ─────────────────────────────────────────────────────────────────────────────
// YAML / file input helpers
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Resolve yaml input:
 *   - '-'            → read from stdin
 *   - '*.yaml|*.yml' → read from file
 *   - otherwise      → treat as raw YAML string
 */
async function resolveYamlInput(input) {
  if (!input) throw new Error('No YAML input provided');

  if (input === '-') {
    return await readStdin();
  }

  if (/\.(yaml|yml)$/i.test(input)) {
    const resolved = path.resolve(input);
    if (!fs.existsSync(resolved)) throw new Error(`File not found: ${resolved}`);
    return fs.readFileSync(resolved, 'utf8');
  }

  return input; // raw YAML string
}

function readStdin() {
  return new Promise((resolve, reject) => {
    let data = '';
    process.stdin.setEncoding('utf8');
    process.stdin.on('data', chunk => { data += chunk; });
    process.stdin.on('end', () => resolve(data));
    process.stdin.on('error', reject);
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Public API — User-facing (works with subscriber keys, gift keys, admin key)
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Generate a GIC YAML form from a natural-language prompt.
 * @param {string} prompt
 * @param {string} [apiKey] — override GIC_API_KEY env var
 * @returns {Promise<{yaml: string}>}
 */
async function createForm(prompt, apiKey) {
  if (!prompt) throw new Error('Missing prompt');
  return bridgePost('/ai/create', { prompt: String(prompt) }, apiKey);
}

/**
 * Edit an existing GIC YAML form with a natural-language instruction.
 * @param {string} yamlOrPath — YAML string, file path, or '-' for stdin
 * @param {string} instruction
 * @param {string} [apiKey]
 * @returns {Promise<{yaml: string}>}
 */
async function editForm(yamlOrPath, instruction, apiKey) {
  const yaml = await resolveYamlInput(yamlOrPath);
  if (!instruction) throw new Error('Missing instruction');
  return bridgePost('/ai/edit', { yaml, instruction: String(instruction) }, apiKey);
}

/**
 * Validate a GIC YAML form structure.
 * @param {string} yamlOrPath — YAML string, file path, or '-' for stdin
 * @param {string} [apiKey]
 * @returns {Promise<{valid: boolean, errors?: string[]}>}
 */
async function validateForm(yamlOrPath, apiKey) {
  const yaml = await resolveYamlInput(yamlOrPath);
  return bridgePost('/validate', { yaml }, apiKey);
}

/**
 * Deploy a GIC YAML form to Tally.
 * @param {string} yamlOrPath
 * @param {string} tallyToken
 * @param {string} [apiKey]
 */
async function deployToTally(yamlOrPath, tallyToken, apiKey) {
  const yaml = await resolveYamlInput(yamlOrPath);
  if (!tallyToken) throw new Error('Missing tallyToken');
  return bridgePost('/deploy/tally', { yaml, form: parseYamlToForm(yaml), tallyToken }, apiKey);
}

/**
 * Deploy a GIC YAML form to Formbricks.
 * @param {string} yamlOrPath
 * @param {string} apiKey — Formbricks API key
 * @param {string} envId  — Formbricks environment ID
 * @param {string} [host] — optional self-hosted URL
 * @param {string} [gicApiKey] — GIC API key
 */
async function deployToFormbricks(yamlOrPath, fbApiKey, envId, host, gicApiKey) {
  const yaml = await resolveYamlInput(yamlOrPath);
  if (!fbApiKey) throw new Error('Missing Formbricks API key');
  if (!envId) throw new Error('Missing Formbricks environment ID');
  return bridgePost('/deploy/formbricks', {
    yaml,
    form: parseYamlToForm(yaml),
    formbricksKey: fbApiKey,
    formbricksEnv: envId,
    formbricksHost: host || undefined
  }, gicApiKey);
}

/**
 * Upload a GIC YAML form to ONA.
 * @param {string} yamlOrPath
 * @param {string} onaToken
 * @param {string} [projectId]
 * @param {string} [gicApiKey]
 */
async function uploadToONA(yamlOrPath, onaToken, projectId, gicApiKey) {
  const yaml = await resolveYamlInput(yamlOrPath);
  if (!onaToken) throw new Error('Missing onaToken');
  return bridgePost('/deploy/ona', {
    yaml,
    form: parseYamlToForm(yaml),
    onaToken,
    onaProject: projectId || undefined
  }, gicApiKey);
}

/**
 * Upload a GIC YAML form to KoboToolbox.
 * @param {string} yamlOrPath
 * @param {string} koboToken
 * @param {string} [server]
 * @param {string} [gicApiKey]
 */
async function uploadToKobo(yamlOrPath, koboToken, server, gicApiKey) {
  const yaml = await resolveYamlInput(yamlOrPath);
  if (!koboToken) throw new Error('Missing koboToken');
  return bridgePost('/deploy/kobo', {
    yaml,
    form: parseYamlToForm(yaml),
    koboToken,
    koboServer: server || undefined
  }, gicApiKey);
}

/**
 * List SurveyMonkey surveys (requires Pro/Business API key).
 * @param {string} smToken — SurveyMonkey OAuth token
 * @param {string} [apiKey]
 */
async function smListSurveys(smToken, apiKey) {
  if (!smToken) throw new Error('Missing SurveyMonkey token');
  return bridgePost('/surveymonkey/list', { token: smToken }, apiKey);
}

/**
 * Import a SurveyMonkey survey as GIC YAML (requires Pro/Business API key).
 * @param {string} smToken
 * @param {string} surveyId
 * @param {string} [apiKey]
 */
async function smImport(smToken, surveyId, apiKey) {
  if (!smToken) throw new Error('Missing SurveyMonkey token');
  if (!surveyId) throw new Error('Missing surveyId');
  return bridgePost('/surveymonkey/import', { token: smToken, surveyId }, apiKey);
}

// ─────────────────────────────────────────────────────────────────────────────
// Admin API — requires GIC_ADMIN_API_KEY
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Create a gift API key (admin only).
 * @param {string} label    — descriptive name
 * @param {string} plan     — 'pro' or 'business'
 * @param {string} [note]   — who the key is for (not shown to key holder)
 * @param {string} [apiKey] — must be the admin key
 * @returns {Promise<{keyId: string, rawKey: string, label: string, plan: string, note: string}>}
 */
async function adminCreateKey(label, plan, note, apiKey) {
  if (!label) throw new Error('Missing label');
  if (!plan) throw new Error('Missing plan');
  return bridgePost('/admin/keys/create', { label, plan, note: note || '' }, apiKey);
}

/**
 * List all API keys across all customers (admin only).
 * @param {string} [apiKey]
 */
async function adminListKeys(apiKey) {
  return bridgePost('/admin/keys/list', {}, apiKey);
}

/**
 * Revoke any API key by keyId (admin only).
 * @param {string} keyId
 * @param {string} [apiKey]
 */
async function adminRevokeKey(keyId, apiKey) {
  if (!keyId) throw new Error('Missing keyId');
  return bridgePost('/admin/keys/revoke', { keyId }, apiKey);
}

// ─────────────────────────────────────────────────────────────────────────────
// YAML ↔ form-object bridge helper
// ─────────────────────────────────────────────────────────────────────────────

function slugify(text) {
  return String(text || '').toLowerCase()
    .replace(/\s+/g, '_')
    .replace(/[^a-z0-9_]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '') || 'question';
}

function parseYamlScalar(raw) {
  const value = String(raw == null ? '' : raw).trim();
  if (!value) return '';
  if (value === 'null' || value === 'NULL' || value === '~') return null;
  if (value === 'true' || value === "'true'" || value === '"true"') return true;
  if (value === 'false' || value === "'false'" || value === '"false"') return false;
  if (value.startsWith('[') && value.endsWith(']')) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];
    return inner.split(',').map(item => parseYamlScalar(item));
  }
  if (value.startsWith('{') && value.endsWith('}')) {
    try { return JSON.parse(value); } catch (_) { /* fall through to a string */ }
  }
  if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
    return value.slice(1, -1)
      .replace(/\\"/g, '"')
      .replace(/\\'/g, "'");
  }
  return value;
}

function normalizeOption(option, index) {
  return GICQuestionSchema.normalizeOption(option, index);
}

function finalizeQuestion(question, index) {
  return GICQuestionSchema.finalizeQuestion(question, index);
}

/**
 * Parse the canonical GIC YAML subset used in this repo:
 * inputSchema.properties.title + inputSchema.properties.pages.
 */
function parseYamlToForm(yamlText) {
  const lines = String(yamlText || '').replace(/\r\n?/g, '\n').split('\n');
  const form = { title: 'Untitled Survey', questions: [] };
  let inPages = false;
  let inSettings = false;
  let sawSettings = false;
  const rawSettings = {};
  let currentQuestion = null;
  let inOptions = false;
  let inUpload = false;
  let inPayment = false;
  let pendingOption = null;

  function flushPendingOption() {
    if (!pendingOption || !currentQuestion) return;
    currentQuestion.options.push(normalizeOption(pendingOption, currentQuestion.options.length));
    pendingOption = null;
  }

  function flushQuestion() {
    flushPendingOption();
    if (!currentQuestion) return;
    form.questions.push(finalizeQuestion(currentQuestion, form.questions.length));
    currentQuestion = null;
    inOptions = false;
    inUpload = false;
    inPayment = false;
  }

  for (const rawLine of lines) {
    const line = rawLine.replace(/\t/g, '    ');
    const trimmed = line.trim();
    const indent = line.length - line.trimStart().length;

    if (!trimmed || trimmed.startsWith('#')) {
      continue;
    }

    // settings is a root-level sibling of inputSchema. Detect it before the
    // pages state machine so it also works after the final question flushes.
    if (trimmed === 'settings:' && indent <= 2) {
      flushQuestion();
      inPages = false;
      inSettings = true;
      sawSettings = true;
      continue;
    }

    if (inSettings) {
      if (indent <= 0) {
        inSettings = false;
      } else {
        const settingMatch = trimmed.match(/^([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
        if (settingMatch) rawSettings[settingMatch[1]] = parseYamlScalar(settingMatch[2]);
        continue;
      }
    }

    if (!inPages) {
      const titleMatch = trimmed.match(/^title:\s*(.+)$/);
      if (titleMatch) {
        const title = parseYamlScalar(titleMatch[1]);
        form.title = title == null ? 'Untitled Survey' : String(title);
        continue;
      }
      if (trimmed === 'pages:') {
        inPages = true;
      }
      continue;
    }

    if (!currentQuestion && indent <= 4 && !trimmed.startsWith('-')) {
      flushQuestion();
      inPages = false;
      continue;
    }

    const questionStart = line.match(/^\s*-\s+id:\s*(.+)$/);
    if (questionStart && indent <= 6) {
      flushQuestion();
      currentQuestion = {
        id: parseYamlScalar(questionStart[1]),
        name: '',
        label: '',
        hint: '',
        type: 'text',
        options: [],
        required: false
      };
      continue;
    }

    if (!currentQuestion) {
      continue;
    }

    // Upload metadata is the one structured question passthrough. Keep its
    // nested YAML values as data; coercing the object to a string here would
    // serialize it as "[object Object]" and silently lose accept/max_bytes.
    if (inUpload) {
      if (indent > 4) {
        const uploadField = line.match(/^\s+([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
        if (uploadField) {
          if (!currentQuestion.upload || typeof currentQuestion.upload !== 'object' || Array.isArray(currentQuestion.upload)) currentQuestion.upload = {};
          currentQuestion.upload[uploadField[1]] = parseYamlScalar(uploadField[2]);
          continue;
        }
      }
      inUpload = false;
    }
    if (inPayment) {
      if (indent > 4) {
        const paymentField = line.match(/^\s+([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
        if (paymentField) {
          if (!currentQuestion.payment || typeof currentQuestion.payment !== 'object' || Array.isArray(currentQuestion.payment)) currentQuestion.payment = {};
          currentQuestion.payment[paymentField[1]] = parseYamlScalar(paymentField[2]);
          continue;
        }
      }
      inPayment = false;
    }

    if (inOptions && indent <= 4) {
      flushPendingOption();
      inOptions = false;
    }

    if (inOptions) {
      const optionWithName = line.match(/^\s*-\s+name:\s*(.+)$/);
      if (optionWithName) {
        flushPendingOption();
        pendingOption = { name: String(parseYamlScalar(optionWithName[1]) || '').trim(), label: '' };
        continue;
      }

      const optionScalar = line.match(/^\s*-\s+(.+)$/);
      if (optionScalar) {
        flushPendingOption();
        currentQuestion.options.push(normalizeOption(parseYamlScalar(optionScalar[1]), currentQuestion.options.length));
        continue;
      }

      const optionLabel = line.match(/^\s*label:\s*(.+)$/);
      if (optionLabel && pendingOption) {
        pendingOption.label = String(parseYamlScalar(optionLabel[1]) || '').trim();
        continue;
      }

      const optionName = line.match(/^\s*name:\s*(.+)$/);
      if (optionName && pendingOption && !pendingOption.name) {
        pendingOption.name = String(parseYamlScalar(optionName[1]) || '').trim();
        continue;
      }

      if (indent >= 6 && !trimmed.startsWith('-')) {
        flushPendingOption();
        inOptions = false;
      }
    }

    const keyValue = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*):\s*(.*)$/);
    if (!keyValue) {
      continue;
    }

    const key = keyValue[1];
    const rawValue = keyValue[2];
    const value = parseYamlScalar(rawValue);

    if (key === 'options') {
      if (Array.isArray(value)) {
        currentQuestion.options = value.map((option, optionIndex) => normalizeOption(option, optionIndex));
        inOptions = false;
      } else {
        flushPendingOption();
        inOptions = true;
      }
      continue;
    }

    if (key === 'name') {
      currentQuestion.name = value == null ? '' : String(value);
      continue;
    }
    if (key === 'label') {
      currentQuestion.label = value == null ? '' : String(value);
      continue;
    }
    if (key === 'hint') {
      currentQuestion.hint = value == null ? '' : String(value);
      continue;
    }
    if (key === 'type') {
      currentQuestion.type = value == null ? 'text' : String(value);
      continue;
    }
    if (key === 'required') {
      currentQuestion.required = Boolean(value);
      continue;
    }
    if (key === 'upload') {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        currentQuestion.upload = value;
        inUpload = false;
      } else {
        currentQuestion.upload = {};
        inUpload = true;
      }
      continue;
    }
    if (key === 'payment') {
      if (value && typeof value === 'object' && !Array.isArray(value)) {
        currentQuestion.payment = value;
        inPayment = false;
      } else {
        currentQuestion.payment = {};
        inPayment = true;
      }
      continue;
    }
    if (GICQuestionSchema.QUESTION_FIELDS.passthrough.includes(key)) {
      currentQuestion[key] = value == null ? '' : String(value);
    }
  }

  flushQuestion();
  if (sawSettings) form.settings = GICQuestionSchema.finalizeSettings(rawSettings);
  return form;
}

// Free path: deploy straight to the user's own Cloudflare account -------------
// No GIC account, key, or bridge involved. The Worker generator is the same browser
// code the site uses (docs/assets/cloudflare-worker.js); it runs here in a vm sandbox
// and the Cloudflare REST API is called directly (Node has no CORS restriction).
const CF_API_BASE = 'https://api.cloudflare.com/client/v4';
const ASSET_BASE_URL = 'https://forms.gic.mx/docs/assets';
const CF_SETUP_HELP = [
  'Cloudflare credentials are missing. The free path needs your own Cloudflare account (no GIC account or key):',
  '  1. Sign up free at https://dash.cloudflare.com and copy your Account ID (Workers & Pages overview, right sidebar).',
  '  2. My Profile > API Tokens > Create Token > Create Custom Token, with permissions:',
  '       Account · Workers Scripts · Edit    and    Account · D1 · Edit',
  '  3. export CF_ACCOUNT_ID=<account id>  CF_API_TOKEN=<token>  GIC_RESPONSES_PASSWORD="<10+ char password for /responses>"',
  'Then re-run: gic-forms deploy-cloudflare form.yaml'
].join('\n');
const QUESTIONS_NEEDING_OPTIONS = new Set(['select_one', 'select_multiple']);

/** Offline structural validation (no bridge call). Returns { valid, errors, form }. */
function validateFormLocal(yamlText) {
  const errors = [];
  let form = null;
  try { form = parseYamlToForm(yamlText); } catch (err) { errors.push('Could not parse YAML: ' + err.message); }
  if (form) {
    const known = new Set(GICQuestionSchema.QUESTION_TYPES.map(type => type.value));
    if (!form.title || form.title === 'Untitled Survey') errors.push('Missing top-level "title".');
    if (!form.questions.length) errors.push('No questions found. Use a "pages:" (or "questions:") list of items with name, label, and type.');
    const seen = new Set();
    form.questions.forEach((question, index) => {
      const where = `Question ${index + 1} (${question.name || question.label || 'unnamed'})`;
      if (!question.label) errors.push(`${where}: missing "label".`);
      if (!known.has(question.type)) errors.push(`${where}: unknown type "${question.type}".`);
      if (QUESTIONS_NEEDING_OPTIONS.has(question.type) && !(question.options || []).length) errors.push(`${where}: ${question.type} needs at least one option.`);
      if (question.name) {
        if (seen.has(question.name)) errors.push(`${where}: duplicate name "${question.name}".`);
        seen.add(question.name);
      }
    });
  }
  return { valid: errors.length === 0, errors, form };
}

async function loadBrowserAsset(file, options = {}) {
  const dirs = options.assetDirs || [
    path.join(__dirname, '..', 'docs', 'assets'),
    path.join(__dirname, 'assets'),
    path.join(__dirname, '..', 'shared'),
    __dirname
  ];
  for (const dir of dirs) {
    const candidate = path.join(dir, file);
    if (fs.existsSync(candidate)) return fs.readFileSync(candidate, 'utf8');
  }
  const fetchImpl = options.fetch || globalThis.fetch;
  const base = (options.assetBase || process.env.GIC_ASSET_BASE || ASSET_BASE_URL).replace(/\/$/, '');
  if (typeof fetchImpl !== 'function') throw new Error(`Cannot find ${file} next to the CLI and no fetch is available (Node 18+ required).`);
  const response = await fetchImpl(`${base}/${file}`);
  if (!response.ok) throw new Error(`Could not download ${file} from ${base} (HTTP ${response.status}).`);
  return response.text();
}

/** Loads the browser Worker generator (yaml-codec, gic-expr, cloudflare-worker) into a vm sandbox. */
async function loadCloudflareHost(options = {}) {
  const vm = require('vm');
  const sources = {};
  for (const file of ['yaml-codec.js', 'gic-expr.js', 'cloudflare-worker.js']) sources[file] = await loadBrowserAsset(file, options);
  const sandbox = { console, URL, TextEncoder, TextDecoder, btoa, atob, FormData, Blob };
  sandbox.window = { crypto: globalThis.crypto, location: { href: 'https://forms.gic.mx/' } };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  for (const file of ['yaml-codec.js', 'gic-expr.js', 'cloudflare-worker.js']) vm.runInContext(sources[file], sandbox, { filename: file });
  if (!sandbox.window.GICCloudflareWorker) throw new Error('cloudflare-worker.js did not initialise.');
  return sandbox.window.GICCloudflareWorker;
}

/** Direct Cloudflare REST calls shaped like the bridge ops the browser host expects. */
function createCloudflareCaller(token, fetchImpl) {
  const redact = text => String(text).split(token).join('[redacted]');
  return async function cloudflareCall(op, params) {
    const account = `${CF_API_BASE}/accounts/${encodeURIComponent(params.accountId)}`;
    const headers = { Authorization: `Bearer ${token}` };
    let method = 'GET';
    let url;
    let body;
    if (op === 'd1_list') url = `${account}/d1/database?name=${encodeURIComponent(params.name)}&per_page=100`;
    else if (op === 'd1_create') { method = 'POST'; url = `${account}/d1/database`; headers['Content-Type'] = 'application/json'; body = JSON.stringify({ name: params.name }); }
    else if (op === 'subdomain_get') url = `${account}/workers/subdomain`;
    else if (op === 'script_subdomain_enable') { method = 'POST'; url = `${account}/workers/scripts/${encodeURIComponent(params.workerName)}/subdomain`; headers['Content-Type'] = 'application/json'; body = JSON.stringify({ enabled: true }); }
    else if (op === 'script_upload') {
      method = 'PUT';
      url = `${account}/workers/scripts/${encodeURIComponent(params.workerName)}`;
      const form = new FormData();
      form.append('metadata', JSON.stringify(params.metadata));
      form.append(params.metadata.main_module, new Blob([params.script], { type: 'application/javascript+module' }), params.metadata.main_module);
      body = form;
    } else throw new Error(`Unsupported Cloudflare operation: ${op}`);
    const response = await fetchImpl(url, { method, headers, body });
    let payload = null;
    try { payload = await response.json(); } catch (_) { payload = null; }
    if (payload && Array.isArray(payload.errors)) payload.errors = payload.errors.map(item => ({ ...item, message: redact((item && item.message) || '') }));
    return { status: response.status, ok: response.ok, body: payload || {} };
  };
}

function slugifyWorkerName(text) {
  return String(text || 'form').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40).replace(/-+$/g, '') || 'form';
}

/**
 * Deploy a local form YAML to the caller's own Cloudflare account (Worker + D1).
 * options: { name, password, accountId, apiToken, fetch, assetDirs, assetBase }
 */
async function deployCloudflare(yamlOrPath, options = {}) {
  const yaml = await resolveYamlInput(yamlOrPath);
  const checked = validateFormLocal(yaml);
  if (!checked.valid) {
    const error = new Error('Form YAML is not valid:\n  - ' + checked.errors.join('\n  - '));
    error.validation = checked.errors;
    throw error;
  }
  const env = process.env;
  const accountId = options.accountId || env.CF_ACCOUNT_ID || env.CLOUDFLARE_ACCOUNT_ID || '';
  const apiToken = options.apiToken || env.CF_API_TOKEN || env.CLOUDFLARE_API_TOKEN || '';
  const password = options.password || env.GIC_RESPONSES_PASSWORD || '';
  if (!accountId || !apiToken) throw new Error(CF_SETUP_HELP);
  if (!/^[0-9a-f]{32}$/i.test(accountId)) throw new Error('CF_ACCOUNT_ID should be the 32-character hex Account ID from the Cloudflare dashboard.');
  if (!password) throw new Error('Set a password for the /responses page: pass --password or export GIC_RESPONSES_PASSWORD (at least 10 characters).');
  const fetchImpl = options.fetch || globalThis.fetch;
  if (typeof fetchImpl !== 'function') throw new Error('This command needs Node 18+ (global fetch).');
  const name = String(options.name || slugifyWorkerName(checked.form.title)).toLowerCase();
  if (!/^[a-z0-9][a-z0-9-]{0,62}$/.test(name)) throw new Error('Worker name must be lowercase letters, digits and hyphens (max 63 characters).');

  const host = await loadCloudflareHost({ ...options, fetch: fetchImpl });
  if (password.length < host.OWNER_PASSWORD_MIN_LENGTH) throw new Error(`The responses password must be at least ${host.OWNER_PASSWORD_MIN_LENGTH} characters.`);
  const script = host.createWorkerScript(checked.form, { yaml });
  const call = createCloudflareCaller(apiToken, fetchImpl);
  const deployed = await host.deployWorker({ cfRequest: call, accountId, apiToken, workerName: name, script, password, crypto: globalThis.crypto });
  const base = deployed.subdomain ? `https://${name}.${deployed.subdomain}.workers.dev` : '';
  const result = {
    ok: true,
    name,
    title: checked.form.title,
    questionCount: checked.form.questions.length,
    url: base || null,
    responsesUrl: base ? `${base}/responses` : null,
    csvUrl: base ? `${base}/responses.csv` : null,
    yamlUrl: base ? `${base}/form.yaml` : null,
    database: deployed.database,
    workersDevEnabled: deployed.workersDevEnabled
  };
  if (!base) result.note = 'Deployed, but the workers.dev subdomain could not be read. Open Workers & Pages in the Cloudflare dashboard (it asks you to pick a free *.workers.dev subdomain once), then open the Worker URL shown there.';
  else if (!deployed.workersDevEnabled) result.note = `Deployed, but the workers.dev route could not be enabled automatically. Enable it in the dashboard under Workers & Pages > ${name} > Settings > Domains & Routes.`;
  return result;
}

// Hosted lifecycle API -------------------------------------------------------
function formRoute(action) { return `/forms/${action}`; }
function responseRoute(action) { return `/forms/responses/${action}`; }

async function publishForm(yamlOrPath, options = {}, apiKey) {
  const yaml = await resolveYamlInput(yamlOrPath);
  return bridgeRequest('POST', formRoute('publish'), { yaml, schema: parseYamlToForm(yaml), slug: options.slug, title: options.title }, apiKey);
}
async function listForms(options = {}, apiKey) { return bridgeRequest('POST', formRoute('list'), options, apiKey); }
async function updateForm(id, yamlOrPath, options = {}, apiKey) {
  if (!id) throw new Error('Missing form id');
  const yaml = await resolveYamlInput(yamlOrPath);
  return bridgeRequest('POST', formRoute('update'), { formId: id, yaml, schema: parseYamlToForm(yaml), ...options }, apiKey);
}
async function setFormState(action, id, apiKey) {
  if (!id) throw new Error('Missing form id');
  const resume = action === 'resume' || action === 'resumeForm';
  return bridgeRequest('POST', formRoute('pause'), { formId: id, resume }, apiKey);
}
async function deleteForm(id, apiKey) { if (!id) throw new Error('Missing form id'); return bridgeRequest('POST', formRoute('delete'), { formId: id }, apiKey); }
async function listResponses(id, options = {}, apiKey) { if (!id) throw new Error('Missing form id'); return bridgeRequest('POST', responseRoute('list'), { formId: id, ...options }, apiKey); }
async function deleteResponse(id, responseKey, apiKey) { if (!id || !responseKey) throw new Error('Missing form id or response key'); return bridgeRequest('POST', responseRoute('delete'), { formId: id, responseKey }, apiKey); }

async function exportResponses(id, options = {}, apiKey) {
  if (!id) throw new Error('Missing form id');
  const result = await bridgeRequest('POST', responseRoute('export'), { formId: id, ...options }, apiKey);
  return result.raw != null ? result.raw : result;
}

// V1 management API ---------------------------------------------------------
function resolveMgmtToken(formId, options = {}) {
  return options.mgmtToken || options['mgmt-token'] || getMgmtToken(formId) || '';
}
function requireManagementAuth(formId, options = {}, apiKey) {
  const mgmtToken = resolveMgmtToken(formId, options);
  if (!mgmtToken && !(apiKey || getApiKey())) {
    throw new Error('Management access requires --mgmt-token <token> or an API key; pass --mgmt-token or run login.');
  }
  return mgmtToken;
}
async function getForm(formId, options = {}, apiKey) {
  if (!formId) throw new Error('Missing form id');
  const mgmtToken = requireManagementAuth(formId, options, apiKey);
  return bridgePostOptionalAuth('/v1/forms/get', { formId, ...(mgmtToken ? { mgmtToken } : {}) }, apiKey);
}
async function updateFormV1(formId, yamlOrPath, options = {}, apiKey) {
  if (!formId) throw new Error('Missing form id');
  const yaml = await resolveYamlInput(yamlOrPath);
  const mgmtToken = requireManagementAuth(formId, options, apiKey);
  try {
    return await bridgePostOptionalAuth('/v1/forms/update', {
      formId, schema: parseYamlToForm(yaml), ...(mgmtToken ? { mgmtToken } : {}),
      ...(options.expectedRevision != null ? { expectedRevision: options.expectedRevision } : {})
    }, apiKey);
  } catch (err) {
    if (err.status === 409) {
      const revision = err.response && err.response.currentRevision;
      err.message = `Revision conflict${revision != null ? ` (current revision: ${revision})` : ''}. Re-fetch the form and try again.`;
    }
    throw err;
  }
}
async function listResponsesV1(formId, options = {}, apiKey) {
  if (!formId) throw new Error('Missing form id');
  const mgmtToken = requireManagementAuth(formId, options, apiKey);
  return bridgePostOptionalAuth('/v1/forms/responses/list', { formId, ...(mgmtToken ? { mgmtToken } : {}), limit: options.limit, cursor: options.cursor }, apiKey);
}
// Matches each connector's manifest `auth.field` (see /v1/connectors/list on the worker) —
// the backend adapters read the credential from this specific body key, not a generic name.
const CONNECTOR_CREDENTIAL_FIELD = {
  surveymonkey: 'smToken', tally: 'tallyToken', formbricks: 'formbricksKey', ona: 'onaToken', kobo: 'koboToken'
};
function buildConnectorCredentials(connectorId, token) {
  const field = CONNECTOR_CREDENTIAL_FIELD[connectorId];
  if (!field || !token) return {};
  return { [field]: token };
}
async function listConnectors(apiKey) { return bridgePostOptionalAuth('/v1/connectors/list', {}, apiKey); }
async function connectorImport(connectorId, credentials, sourceId, apiKey) {
  if (!connectorId || !sourceId) throw new Error('Missing connectorId or sourceId');
  return bridgePostOptionalAuth('/v1/connectors/import', { connectorId, credentials: credentials || {}, sourceId }, apiKey);
}
async function connectorExport(connectorId, credentials, formId, options = {}, apiKey) {
  if (!connectorId || !formId) throw new Error('Missing connectorId or formId');
  const mgmtToken = requireManagementAuth(formId, options, apiKey);
  return bridgePostOptionalAuth('/v1/connectors/export', { connectorId, credentials: credentials || {}, formId, ...(mgmtToken ? { mgmtToken } : {}), includeResponses: Boolean(options.includeResponses) }, apiKey);
}
async function getMe(apiKey) {
  const key = apiKey || getApiKey();
  if (!key) throw new Error('No GIC API key found. Run login --key <your-key>.');
  return bridgePostOptionalAuth('/v1/me', {}, key);
}

function yamlValue(value) { return JSON.stringify(String(value == null ? '' : value)); }
function yamlUploadValue(upload) {
  if (!upload || typeof upload !== 'object' || Array.isArray(upload)) return null;
  const accept = Array.isArray(upload.accept)
    ? upload.accept.map(value => String(value).trim()).filter(Boolean).slice(0, 20)
    : String(upload.accept || '').trim();
  const maxBytes = Number(upload.max_bytes ?? upload.maxBytes);
  const normalized = {};
  if (Array.isArray(accept) ? accept.length : accept) normalized.accept = accept;
  if (Number.isSafeInteger(maxBytes) && maxBytes > 0) normalized.max_bytes = maxBytes;
  return normalized;
}
function yamlPaymentValue(payment) {
  if (!payment || typeof payment !== 'object' || Array.isArray(payment)) return null;
  const normalized = {};
  const currency = String(payment.currency || '').trim().toLowerCase();
  if (currency) normalized.currency = currency;
  const amountMinor = Number(payment.amount_minor ?? payment.amountMinor);
  if (Number.isSafeInteger(amountMinor) && amountMinor > 0) normalized.amount_minor = amountMinor;
  else if (payment.amount != null && String(payment.amount).trim()) normalized.amount = String(payment.amount).trim();
  const expression = payment.amount_expression ?? payment.amountExpression ?? payment.calculate ?? payment.expression;
  if (expression != null && String(expression).trim()) normalized.amount_expression = String(expression).trim();
  return normalized;
}
function yamlSettingValue(key, value) {
  if (value === null) return 'null';
  if (key === 'response_limit' || key === 'redirect_delay_seconds') return String(Number(value));
  return yamlValue(value);
}
function documentToYaml(document = {}) {
  const questions = Array.isArray(document.questions) ? document.questions : [];
  const lines = [`title: ${yamlValue(document.title || 'Untitled Survey')}`, 'pages:'];
  questions.forEach((question, index) => {
    lines.push(`  - id: ${question.id != null ? question.id : question.qid != null ? question.qid : index + 1}`);
    lines.push(`    name: ${yamlValue(question.name || question.key || slugify(question.label || `question_${index + 1}`))}`);
    lines.push(`    label: ${yamlValue(question.label || question.name || question.key || `Question ${index + 1}`)}`);
    lines.push(`    type: ${yamlValue(question.type || 'text')}`);
    if (question.hint != null) lines.push(`    hint: ${yamlValue(question.hint)}`);
    for (const key of GICQuestionSchema.QUESTION_FIELDS.passthrough) {
      if (Object.prototype.hasOwnProperty.call(question, key)) {
        if (key === 'upload') {
          const upload = yamlUploadValue(question.upload);
          if (!upload) continue;
          const fields = Object.keys(upload);
          if (!fields.length) lines.push('    upload: {}');
          else {
            lines.push('    upload:');
            if (Object.prototype.hasOwnProperty.call(upload, 'accept')) {
              lines.push(`      accept: ${Array.isArray(upload.accept) ? JSON.stringify(upload.accept) : yamlValue(upload.accept)}`);
            }
            if (Object.prototype.hasOwnProperty.call(upload, 'max_bytes')) lines.push(`      max_bytes: ${upload.max_bytes}`);
          }
          continue;
        }
        if (key === 'payment') {
          const payment = yamlPaymentValue(question.payment);
          if (!payment) continue;
          const fields = Object.keys(payment);
          if (!fields.length) lines.push('    payment: {}');
          else {
            lines.push('    payment:');
            for (const paymentKey of fields) {
              const paymentValue = payment[paymentKey];
              lines.push(`      ${paymentKey}: ${typeof paymentValue === 'number' ? paymentValue : yamlValue(paymentValue)}`);
            }
          }
          continue;
        }
        lines.push(`    ${key}: ${yamlValue(question[key])}`);
      }
    }
    lines.push(`    required: ${Boolean(question.required)}`);
    const options = Array.isArray(question.options) ? question.options : [];
    if (options.length) {
      lines.push('    options:');
      options.forEach((option, optionIndex) => {
        const normalized = normalizeOption(option, optionIndex);
        lines.push(`      - name: ${yamlValue(normalized.name)}`);
        lines.push(`        label: ${yamlValue(normalized.label)}`);
      });
    } else lines.push('    options: []');
  });

  if (Object.prototype.hasOwnProperty.call(document, 'settings')) {
    const settings = GICQuestionSchema.finalizeSettings(document.settings);
    const keys = GICQuestionSchema.SETTINGS_FIELDS.filter(key => key !== 'password')
      .filter(key => Object.prototype.hasOwnProperty.call(settings, key));
    if (keys.length) {
      lines.push('settings:');
      for (const key of keys) {
        const value = settings[key];
        lines.push(`  ${key}: ${yamlSettingValue(key, value)}`);
      }
    }
  }
  return `${lines.join('\n')}\n`;
}

async function highLevelCreate(idea, options = {}, apiKey) {
  const created = await createForm(idea, apiKey);
  const yaml = created.yaml || '';
  const form = parseYamlToForm(yaml);
  const result = { ...created, summary: { title: options.title || form.title, questionCount: form.questions.length } };
  if (options.publish) {
    const published = await publishForm(yaml, { title: options.title }, apiKey);
    result.publish = published;
  }
  return result;
}
async function highLevelRevise(formId, instruction, options = {}, apiKey) {
  const mgmtToken = requireManagementAuth(formId, options, apiKey);
  const current = await getForm(formId, { mgmtToken }, apiKey);
  const document = current.document || current;
  const edited = await editForm(documentToYaml(document), instruction, apiKey);
  try {
    const updated = await updateFormV1(formId, edited.yaml, { mgmtToken, expectedRevision: document.revision }, apiKey);
    return { ...updated, revision: updated.revision != null ? updated.revision : document.revision, yaml: edited.yaml };
  } catch (err) {
    if (err.status === 409) throw new Error('Revision conflict: the form changed since it was fetched. Re-run revise without a stale local copy.');
    throw err;
  }
}
async function highLevelResults(formId, options = {}, apiKey) {
  const mgmtToken = requireManagementAuth(formId, options, apiKey);
  const result = await listResponsesV1(formId, { ...options, mgmtToken }, apiKey);
  return { ...result, summary: { responseCount: Array.isArray(result.responses) ? result.responses.length : 0, submittedAt: (result.responses || []).slice(0, 5).map(response => response.submittedAt).filter(Boolean) } };
}
async function login(key, options = {}) {
  if (!key) return { instructions: 'Get an API key from GIC Forms → Settings → API Keys, then run gic-forms login --key <your-key>.' };
  const me = await getMe(key);
  const creds = readCredsFile() || {};
  creds.gicApiKey = { ...(creds.gicApiKey || {}), forms: key };
  writeCredsFile(creds);
  return { ...me, loggedIn: true };
}

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}
function generateEmbed(options = {}) {
  const mode = options.mode || 'link';
  if (!['link', 'button', 'iframe'].includes(mode)) throw new Error('Embed mode must be link, button, or iframe');
  const url = String(options.url || (options.id ? `${getBridgeUrl()}/f/${encodeURIComponent(options.id)}` : '')).trim();
  if (!/^https?:\/\//i.test(url)) throw new Error('Embed URL must be an absolute http(s) URL');
  const safeUrl = escapeHtml(url);
  const label = escapeHtml(options.label || 'Open form');
  if (mode === 'iframe') return `<iframe src="${safeUrl}" title="${label}" loading="lazy" style="width:100%;min-height:640px;border:0" allow="clipboard-write"></iframe>`;
  if (mode === 'button') return `<a href="${safeUrl}" role="button" class="gic-forms-button">${label}</a>`;
  return `<a href="${safeUrl}">${label}</a>`;
}

const MARKER_START = '<!-- GIC_FORMS_MANAGED_START -->';
const MARKER_END = '<!-- GIC_FORMS_MANAGED_END -->';
function managedBlock(options = {}) {
  const html = generateEmbed(options);
  return `${MARKER_START}\n${options.html ? `<section data-gic-forms="managed" aria-label="GIC Forms">${html}</section>` : html}\n${MARKER_END}`;
}
function inspectSite(file) {
  if (!file) throw new Error('Explicit --file is required');
  const content = fs.readFileSync(path.resolve(file), 'utf8');
  const starts = (content.match(new RegExp(MARKER_START, 'g')) || []).length;
  const ends = (content.match(new RegExp(MARKER_END, 'g')) || []).length;
  return { file: path.resolve(file), kind: /\.html?$/i.test(file) ? 'html' : 'markdown', managedBlocks: starts, balanced: starts === ends, installed: starts === 1 && starts === ends };
}
function installSite(file, options = {}) {
  if (!file) throw new Error('Explicit --file is required');
  const target = path.resolve(file); const before = fs.readFileSync(target, 'utf8');
  const block = managedBlock({ ...options, html: /\.html?$/i.test(target) });
  const re = new RegExp(`${MARKER_START}[\\s\\S]*?${MARKER_END}`, 'g');
  let after;
  if (/\.html?$/i.test(target) && /<\/body\s*>/i.test(before)) {
    const withoutManagedBlock = before.replace(re, '').replace(/\n{3,}/g, '\n\n');
    after = withoutManagedBlock.replace(/<\/body\s*>/i, `${block}\n</body>`);
  } else if (re.test(before)) {
    after = before.replace(re, block);
  } else {
    after = `${before.replace(/\s*$/, '')}\n\n${block}\n`;
  }
  if (!options.dryRun && after !== before) fs.writeFileSync(target, after);
  return { file: target, changed: after !== before, dryRun: Boolean(options.dryRun), content: options.dryRun ? after : undefined };
}
function removeSite(file, options = {}) {
  if (!file) throw new Error('Explicit --file is required');
  const target = path.resolve(file); const before = fs.readFileSync(target, 'utf8');
  const after = before.replace(new RegExp(`\\n?${MARKER_START}[\\s\\S]*?${MARKER_END}\\n?`, 'g'), '\n').replace(/\n{3,}/g, '\n\n');
  if (!options.dryRun && after !== before) fs.writeFileSync(target, after);
  return { file: target, changed: after !== before, dryRun: Boolean(options.dryRun), content: options.dryRun ? after : undefined };
}
function verifySite(file) { const report = inspectSite(file); return { ...report, ok: report.balanced && report.managedBlocks <= 1 }; }

function normalizeImported(value) {
  const source = value && typeof value === 'object' ? value : {};
  const form = source.form && typeof source.form === 'object' ? source.form : source;
  const questions = Array.isArray(form.questions) ? form.questions : Array.isArray(form.fields) ? form.fields : [];
  return { title: String(form.title || form.name || 'Untitled Survey'), questions: questions.map((q, i) => finalizeQuestion({ ...q, label: q.label || q.title || q.question || q.name }, i)) };
}
function isPrivateAddress(address) {
  let value = String(address || '').toLowerCase().split('%')[0];
  if (net.isIP(value) === 6) {
    let normalized = value;
    const dottedTail = normalized.match(/(\d+\.\d+\.\d+\.\d+)$/);
    if (dottedTail && net.isIP(dottedTail[1]) === 4) {
      const octets = dottedTail[1].split('.').map(Number);
      normalized = normalized.slice(0, -dottedTail[1].length) +
        `${((octets[0] << 8) | octets[1]).toString(16)}:${((octets[2] << 8) | octets[3]).toString(16)}`;
    }
    const halves = normalized.split('::');
    const left = halves[0] ? halves[0].split(':').filter(Boolean) : [];
    const right = halves.length > 1 && halves[1] ? halves[1].split(':').filter(Boolean) : [];
    const fill = halves.length > 1 ? Math.max(0, 8 - left.length - right.length) : 0;
    const words = [...left, ...Array(fill).fill('0'), ...right].map(part => parseInt(part, 16));
    if (words.length === 8 && words.slice(0, 5).every(word => word === 0) && words[5] === 0xffff) {
      value = `${words[6] >>> 8}.${words[6] & 255}.${words[7] >>> 8}.${words[7] & 255}`;
    }
  }
  if (net.isIP(value) === 4) {
    const octets = value.split('.').map(Number);
    const [a, b] = octets;
    return a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) ||
      (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && (b === 0 || b === 168)) ||
      (a === 198 && (b === 18 || b === 19));
  }
  if (net.isIP(value) === 6) {
    return value === '::' || value === '::1' || /^f[cd]/.test(value) || /^fe[89ab]/.test(value);
  }
  return true;
}

async function resolvePublicAddress(hostname) {
  const host = String(hostname || '').replace(/^\[|\]$/g, '').toLowerCase();
  if (!host || host === 'localhost' || host.endsWith('.localhost') || host.endsWith('.local')) throw new Error('Remote import target must be a public host');
  if (net.isIP(host)) {
    if (isPrivateAddress(host)) throw new Error('Remote import target must be a public host');
    return { address: host, family: net.isIP(host) };
  }
  const records = await dns.promises.lookup(host, { all: true, verbatim: true });
  if (!records.length || records.some(record => isPrivateAddress(record.address))) throw new Error('Remote import target must resolve only to public addresses');
  return records[0];
}

async function fetchUrl(urlString) {
  const url = new URL(urlString);
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Only http(s) URLs are supported');
  if (url.username || url.password) throw new Error('Remote import URLs cannot contain credentials');
  const resolved = await resolvePublicAddress(url.hostname);
  return new Promise((resolve, reject) => {
    const lib = url.protocol === 'https:' ? https : http;
    const req = lib.get(url, {
      headers: { Accept: 'text/html, application/json, text/plain' },
      lookup: (_hostname, options, callback) => {
        const done = typeof options === 'function' ? options : callback;
        if (options && typeof options === 'object' && options.all) done(null, [resolved]);
        else done(null, resolved.address, resolved.family);
      }
    }, res => {
      let data = '';
      res.on('data', chunk => {
        data += chunk;
        if (data.length > 5 * 1024 * 1024) req.destroy(new Error('Remote import is too large'));
      });
      res.on('end', () => res.statusCode >= 400 ? reject(Object.assign(new Error(`HTTP ${res.statusCode}`), { status: res.statusCode })) : resolve(data));
    });
    req.setTimeout(10000, () => req.destroy(new Error('Remote import timed out')));
    req.on('error', reject);
  });
}
async function importForm(source, options = {}) {
  if (!source) throw new Error('Missing import source');
  let text = source;
  if (/^https?:\/\//i.test(source)) {
    const url = new URL(source);
    if (url.hostname !== 'forms.gic.mx' && url.hostname !== 'f.gic.mx' && !options.authorizeRemote) throw new Error('Remote generic URL import requires --authorize-remote');
    text = await fetchUrl(source);
  } else if (fs.existsSync(path.resolve(source))) text = fs.readFileSync(path.resolve(source), 'utf8');
  try { return normalizeImported(JSON.parse(text)); } catch (_) {}
  const embedded = String(text).match(/<script[^>]+type=["']application\/json["'][^>]*>([\s\S]*?)<\/script>/i);
  if (embedded) { try { return normalizeImported(JSON.parse(embedded[1])); } catch (_) {} }
  return normalizeImported(parseYamlToForm(text));
}

function getCliOutputMode(flags) {
  const requested = String(flags.output || flags.format || '').trim().toLowerCase();
  if (requested === 'yaml' || requested === 'raw') return 'yaml';
  return 'json';
}

function printCliResult(command, result, flags) {
  if (flags.out) {
    const safe = typeof result === 'string' ? result : JSON.stringify(result, (key, value) => /rawKey|apiKey|token|secret|password|authorization/i.test(key) ? '[REDACTED]' : value, 2);
    fs.writeFileSync(path.resolve(flags.out), safe);
    return;
  }
  if (command === 'responses-export' || command === 'responsesExport') {
    process.stdout.write(typeof result === 'string' ? result : JSON.stringify(result, null, 2));
    if (!String(result).endsWith('\n')) process.stdout.write('\n');
    return;
  }
  if (command === 'embed' || command === 'embed-generate') {
    process.stdout.write(`${result}\n`);
    return;
  }
  const outputMode = getCliOutputMode(flags);
  if ((command === 'createForm' || command === 'editForm') && outputMode === 'yaml') {
    const yaml = typeof result?.yaml === 'string' ? result.yaml : '';
    process.stdout.write(yaml.endsWith('\n') ? yaml : `${yaml}\n`);
    return;
  }
  const safe = JSON.parse(JSON.stringify(result, (key, value) => /rawKey|apiKey|token|secret|password|authorization/i.test(key) ? '[REDACTED]' : value));
  process.stdout.write(`${JSON.stringify(safe, null, 2)}\n`);
}

// ─────────────────────────────────────────────────────────────────────────────
// CLI mode
// ─────────────────────────────────────────────────────────────────────────────

function parseCliArgs(argv) {
  const args = argv.slice(2); // skip node + script path
  const flags = {};
  const positional = [];

  for (let i = 0; i < args.length; i++) {
    if (args[i].startsWith('--')) {
      const raw = args[i].slice(2); const equal = raw.indexOf('=');
      const key = equal >= 0 ? raw.slice(0, equal) : raw;
      const val = equal >= 0 ? raw.slice(equal + 1) : (args[i + 1] && !args[i + 1].startsWith('--') ? args[++i] : true);
      flags[key] = val;
    } else {
      positional.push(args[i]);
    }
  }

  return { command: positional[0], positional: positional.slice(1), flags };
}

async function runCli(argv) {
  const { command, positional, flags } = parseCliArgs(argv);

  if (!command || command === 'help' || command === '--help') {
    console.log(`GIC Forms CLI

Free path (no GIC account or key): write form YAML, then publish it on YOUR Cloudflare.
  CF_ACCOUNT_ID, CF_API_TOKEN   Cloudflare Account ID + token (Workers Scripts:Edit, D1:Edit)
  GIC_RESPONSES_PASSWORD        Password (10+ chars) for the /responses page
  deploy-cloudflare <form.yaml|-> [--name <worker-name>] [--password <pw>]
  validate-local    <form.yaml|->   (offline check, no network)

Hosted GIC path and connectors:
  GIC_API_KEY     Your API key (gic_live_* or gic_admin_*) for the commands below
  GIC_BRIDGE_URL  Optional. Override bridge URL.

  Commands (user):
  generate-publish "<idea>" [--to gic|cloudflare|tally|kobo|ona|formbricks]
  create       "<idea>" [--publish] [--title <title>]
  revise       <formId> "<instruction>" [--mgmt-token <token>]
  results      <formId> [--mgmt-token <token>]
  login        [--key <key>]
  connectors
  send         --to <connector> <formId> [--credential <token>] [--mgmt-token <token>] [--include-responses]
  createForm   "<prompt>" [--output yaml|json]
  editForm     <yaml|file|-> "<instruction>" [--output yaml|json]
  validateForm <yaml|file|->
  deployToTally     <yaml|file|-> --tally-token <TOKEN>
  deployToFormbricks <yaml|file|-> --formbricks-key <KEY> --formbricks-env <ENV_ID> [--formbricks-host <URL>]
  uploadToONA  <yaml|file|-> --ona-token <TOKEN> [--ona-project <ID>]
  uploadToKobo <yaml|file|-> --kobo-token <TOKEN> [--kobo-server <URL>]
  smListSurveys --sm-token <TOKEN>
  smImport     --sm-token <TOKEN> --survey-id <ID>
  publish      <yaml|file|-> [--slug <slug>]
  forms-list   [--status <status>]
  update       <formId> <yaml|file|->
  pause|resume <formId>
  delete       <formId>
  responses-list   <formId>
  responses-delete <formId> <responseKey>
  responses-export <formId> [--out responses.csv]
  embed        <formId|url> --mode link|button|iframe [--label <text>]
  site-inspect|site-install|site-remove|site-verify --file <path> [--dry-run]
  import       <file|url> [--authorize-remote] | --from <connector> --id <sourceId> [--credential <token>]

Commands (admin — requires gic_admin_* key):
  adminCreateKey --label "<name>" --plan <pro|business> [--note "<note>"]
  adminListKeys
  adminRevokeKey <keyId>
`);
    return;
  }

  let result;

  switch (command) {
    case 'deploy-cloudflare':
    case 'deployCloudflare':
      result = await deployCloudflare(positional[0], { name: flags.name, password: typeof flags.password === 'string' ? flags.password : undefined });
      break;
    case 'validate-local':
    case 'validateLocal': {
      const checked = validateFormLocal(await resolveYamlInput(positional[0]));
      result = { valid: checked.valid, errors: checked.errors, title: checked.form && checked.form.title, questionCount: checked.form ? checked.form.questions.length : 0 };
      break;
    }
    case 'generate-publish': {
      const destination = flags.to || 'gic';
      if (destination === 'cloudflare' && !getApiKey()) {
        throw new Error('generate-publish uses the GIC bridge and needs GIC_API_KEY. To publish on your own Cloudflare for free (no GIC account), write the form YAML yourself (see skills/gic-forms/examples/*.yaml) and run:\n  gic-forms deploy-cloudflare form.yaml\n' + CF_SETUP_HELP);
      }
      const tokenFields = { cloudflare: 'apiToken', tally: 'tallyToken', kobo: 'koboToken', ona: 'onaToken', formbricks: 'formbricksKey' };
      if (!positional[0]) throw new Error('Provide a questionnaire prompt');
      const credentials = {};
      if (destination !== 'gic') {
        if (!Object.hasOwn(tokenFields, destination)) throw new Error('Unsupported destination: ' + destination);
        if (!process.env.GIC_DESTINATION_TOKEN) throw new Error('Set GIC_DESTINATION_TOKEN');
        credentials[tokenFields[destination]] = process.env.GIC_DESTINATION_TOKEN;
        if (destination === 'cloudflare') {
          credentials.accountId = process.env.CLOUDFLARE_ACCOUNT_ID;
          credentials.password = process.env.GIC_RESPONSES_PASSWORD;
          if (!credentials.accountId || !credentials.password) throw new Error('Set CLOUDFLARE_ACCOUNT_ID and GIC_RESPONSES_PASSWORD');
        }
        if (destination === 'kobo' && process.env.GIC_KOBO_SERVER) credentials.koboServer = process.env.GIC_KOBO_SERVER;
      }
      const publication = await bridgePost('/ai/publish', { prompt: positional[0], destination, credentials });
      if (publication.mgmtToken) storeMgmtToken(publication.formId, publication.mgmtToken);
      result = { url: publication.url, id: publication.formId || publication.externalId };
      break;
    }
    case 'create':
      result = await highLevelCreate(positional[0], { publish: Boolean(flags.publish), title: flags.title });
      if (result.publish && result.publish.formId && result.publish.mgmtToken) storeMgmtToken(result.publish.formId, result.publish.mgmtToken);
      break;
    case 'revise':
      result = await highLevelRevise(positional[0], positional[1], { mgmtToken: flags['mgmt-token'] });
      break;
    case 'results':
      result = await highLevelResults(positional[0], { mgmtToken: flags['mgmt-token'], limit: flags.limit, cursor: flags.cursor });
      break;
    case 'login':
      if (!flags.key) {
        console.log('Get an API key from GIC Forms → Settings → API Keys, then run gic-forms login --key <your-key>.');
        try {
          const opener = process.platform === 'darwin' ? 'open' : process.platform === 'win32' ? 'start' : 'xdg-open';
          const child = childProcess.spawn(opener, ['https://f.gic.mx'], { detached: true, stdio: 'ignore', shell: process.platform === 'win32' });
          child.unref();
        } catch (_) {}
        return;
      }
      result = await login(flags.key);
      break;
    case 'connectors':
      result = await listConnectors();
      break;
    case 'send':
      result = await connectorExport(flags.to, buildConnectorCredentials(flags.to, flags.credential || flags.token || flags['tally-token']), positional[0], { mgmtToken: flags['mgmt-token'], includeResponses: Boolean(flags['include-responses']) });
      break;
    case 'createForm':
      result = await createForm(positional[0]);
      break;

    case 'editForm':
      result = await editForm(positional[0], positional[1]);
      break;

    case 'validateForm':
      result = await validateForm(positional[0]);
      break;

    case 'deployToTally':
      result = await deployToTally(positional[0], flags['tally-token']);
      break;

    case 'deployToFormbricks':
      result = await deployToFormbricks(
        positional[0],
        flags['formbricks-key'],
        flags['formbricks-env'],
        flags['formbricks-host']
      );
      break;

    case 'uploadToONA':
      result = await uploadToONA(positional[0], flags['ona-token'], flags['ona-project']);
      break;

    case 'uploadToKobo':
      result = await uploadToKobo(positional[0], flags['kobo-token'], flags['kobo-server']);
      break;

    case 'smListSurveys':
      result = await smListSurveys(flags['sm-token']);
      break;

    case 'smImport':
      result = await smImport(flags['sm-token'], flags['survey-id']);
      break;

    case 'publish': case 'publishForm':
      result = await publishForm(positional[0], { slug: flags.slug, title: flags.title });
      if (result && result.formId && result.mgmtToken) storeMgmtToken(result.formId, result.mgmtToken);
      break;
    case 'forms-list': case 'formsList':
      result = await listForms({ status: flags.status, limit: flags.limit });
      break;
    case 'update': case 'updateForm':
      result = await updateForm(positional[0], positional[1], { slug: flags.slug, title: flags.title });
      break;
    case 'pause': case 'pauseForm': case 'resume': case 'resumeForm':
      result = await setFormState(command, positional[0]);
      break;
    case 'delete': case 'deleteForm':
      result = await deleteForm(positional[0]);
      break;
    case 'responses-list': case 'responsesList':
      result = await listResponses(positional[0], { limit: flags.limit, cursor: flags.cursor });
      break;
    case 'responses-delete': case 'responsesDelete':
      result = await deleteResponse(positional[0], positional[1]);
      break;
    case 'responses-export': case 'responsesExport':
      result = await exportResponses(positional[0], { format: flags.format || 'csv', limit: flags.limit });
      break;
    case 'embed': case 'embed-generate':
      result = generateEmbed({ id: positional[0], url: /^https?:\/\//i.test(positional[0] || '') ? positional[0] : undefined, mode: flags.mode, label: flags.label });
      break;
    case 'site-inspect':
      result = inspectSite(flags.file); break;
    case 'site-install':
      result = installSite(flags.file, { mode: flags.mode, id: flags.id, url: flags.url, label: flags.label, dryRun: flags['dry-run'] }); break;
    case 'site-remove':
      result = removeSite(flags.file, { dryRun: flags['dry-run'] }); break;
    case 'site-verify':
      result = verifySite(flags.file); break;
    case 'import':
      result = flags.from
        ? await connectorImport(flags.from, buildConnectorCredentials(flags.from, flags.credential || flags.token || flags['sm-token']), flags.id || positional[0])
        : await importForm(positional[0], { authorizeRemote: Boolean(flags['authorize-remote']) }); break;

    case 'adminCreateKey':
      result = await adminCreateKey(flags.label, flags.plan, flags.note);
      break;

    case 'adminListKeys':
      result = await adminListKeys();
      break;

    case 'adminRevokeKey':
      result = await adminRevokeKey(positional[0] || flags['key-id']);
      break;

    default:
      console.error(`Unknown command: ${command}\nRun with no arguments for help.`);
      process.exit(1);
  }

  printCliResult(command, result, flags);
}

// ─────────────────────────────────────────────────────────────────────────────
// Entry point
// ─────────────────────────────────────────────────────────────────────────────

if (require.main === module) {
  runCli(process.argv).catch(err => {
    const status = Number(err.status || 0);
    const mapped = status === 401 ? 'Authentication failed (check GIC_API_KEY).' : status === 402 ? 'This operation requires a paid plan.' : status === 403 ? 'This operation is not permitted for this key or plan.' : status === 404 ? 'The requested form or response was not found.' : status === 409 ? 'The request conflicts with the current form state.' : status === 429 ? 'Rate limited by GIC Forms; retry later.' : status >= 500 ? 'GIC Forms is temporarily unavailable.' : (err.message || String(err));
    const message = mapped;
    const safeResponse = err.response && typeof err.response === 'object' ? { ...err.response } : null;
    if (safeResponse) for (const key of Object.keys(safeResponse)) if (/key|token|secret|authorization|password/i.test(key)) safeResponse[key] = '[REDACTED]';
    const extra = safeResponse ? `\nResponse: ${JSON.stringify(safeResponse)}` : '';
    console.error(`Error: ${message}${extra}`);
    process.exit(1);
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Module exports
// ─────────────────────────────────────────────────────────────────────────────

module.exports = {
  // User-facing
  createForm,
  editForm,
  validateForm,
  deployCloudflare,
  validateFormLocal,
  loadCloudflareHost,
  deployToTally,
  deployToFormbricks,
  uploadToONA,
  uploadToKobo,
  smListSurveys,
  smImport,
  // Admin-only
  adminCreateKey,
  adminListKeys,
  adminRevokeKey,
  publishForm,
  listForms,
  updateForm,
  setFormState,
  deleteForm,
  listResponses,
  deleteResponse,
  exportResponses,
  generateEmbed,
  escapeHtml,
  inspectSite,
  installSite,
  removeSite,
  verifySite,
  normalizeImported,
  importForm,
  // V1 management and connectors
  getForm,
  updateFormV1,
  listResponsesV1,
  listConnectors,
  connectorImport,
  connectorExport,
  buildConnectorCredentials,
  getMe,
  documentToYaml,
  highLevelCreate,
  highLevelRevise,
  highLevelResults,
  login,
  getMgmtToken,
  storeMgmtToken,
  readCredsFile,
  writeCredsFile,
  // Internals (useful for custom integrations)
  bridgePost,
  bridgeRequest,
  parseCliArgs,
  resolveYamlInput,
  parseYamlToForm,
  getBridgeUrl,
  getCredsFile
};
