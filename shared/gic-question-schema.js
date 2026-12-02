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
