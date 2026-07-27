(function () {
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
  passthrough: ['visible_when', 'calculate']
};

const SETTINGS_FIELDS = [
  'close_at',
  'response_limit',
  'duplicate_prevention',
  'password',
  'redirect_url',
  'redirect_delay_seconds',
  'thank_you_message',
  'notify_owner_email'
];

const DEFAULT_SETTINGS = {
  close_at: null,
  response_limit: null,
  duplicate_prevention: 'off',
  redirect_url: '',
  redirect_delay_seconds: 3,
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
    if (Object.prototype.hasOwnProperty.call(source, key)) record[key] = source[key];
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
  normalizeLegacyType
};
})();

if (typeof module !== 'undefined' && module.exports) module.exports = GICQuestionSchema;
if (typeof window !== 'undefined') window.GICQuestionSchema = GICQuestionSchema;
// GIC_SCHEMA_END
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

  const HUMAN_TYPE_LABELS = {
    text: 'Short answer',
    select_one: 'Multiple choice',
    select_multiple: 'Checkboxes',
    date: 'Date',
    time: 'Time',
    datetime: 'Date & time',
    integer: 'Number',
    decimal: 'Decimal number',
    image: 'Photo',
    file: 'File',
    audio: 'Audio',
    video: 'Video'
  };

  function getTypeLabel(value) {
    if (Object.prototype.hasOwnProperty.call(HUMAN_TYPE_LABELS, value)) {
      return HUMAN_TYPE_LABELS[value];
    }
    const type = QUESTION_TYPES.find(entry => entry.value === value);
    return type ? type.label : String(value || 'text').replace(/_/g, ' ');
  }

  function isAdvancedType(value) {
    return QUESTION_TYPE_SET.has(value) && !Object.prototype.hasOwnProperty.call(HUMAN_TYPE_LABELS, value);
  }

  function clone(value) {
    if (typeof structuredClone === 'function') {
      return structuredClone(value);
    }
    return JSON.parse(JSON.stringify(value));
  }

  function stripCodeFences(text) {
    const raw = String(text || '').replace(/^\uFEFF/, '').trim();
    if (!raw.startsWith('```')) {
      return raw;
    }

    return raw
      .split(/\r?\n/)
      .filter(line => !line.trim().startsWith('```'))
      .join('\n')
      .trim();
  }

  function normalizeLegacyType(type) {
    const raw = String(type || 'text').trim().toLowerCase();
    if (!raw) {
      return 'text';
    }

    switch (raw) {
      case 'single':
        return 'select_one';
      case 'multiple':
        return 'select_multiple';
      case 'free_text':
        return 'text';
      default:
        return raw;
    }
  }

  function isOptionType(type) {
    return type === 'select_one' || type === 'select_multiple';
  }

  function generateSlug(text) {
    const lower = String(text || '')
      .toLowerCase()
      .replace(/\s+/g, '_');

    const filtered = lower.replace(/[^a-z0-9_]/g, '_');
    return filtered.replace(/_+/g, '_').replace(/^_+|_+$/g, '');
  }

  function normalizeOptionLabel(option) {
    return GICQuestionSchema.normalizeOptionLabel(option);
  }

  function normalizeOption(option, index) {
    return GICQuestionSchema.normalizeOption(option, index);
  }

  function normalizeOptions(options) {
    return GICQuestionSchema.normalizeOptions(options);
  }

  function finalizeSettings(settings) {
    return GICQuestionSchema.finalizeSettings(settings);
  }

  function toQuestionRecord(rawQuestion, index) {
    const record = GICQuestionSchema.finalizeQuestion(rawQuestion, index);
    const generatedName = generateSlug(record.label) || `question_${index + 1}`;
    const providedName = String(rawQuestion?.name || '').trim();
    return { ...record, _manualName: Boolean(providedName && providedName !== generatedName) };
  }

  function ensureSequentialIDs(questions) {
    return questions.map((question, index) => ({
      ...question,
      id: index + 1,
      name: String(question.name || generateSlug(question.label) || `question_${index + 1}`)
    }));
  }

  function createBlankForm(title) {
    return {
      title: title || 'Untitled Survey',
      questions: []
    };
  }

  function extractMetadata(rootDocument) {
    const safeRoot = rootDocument && typeof rootDocument === 'object' ? clone(rootDocument) : {};
    delete safeRoot.inputSchema;
    if (Object.prototype.hasOwnProperty.call(safeRoot, 'settings')) {
      safeRoot.settings = finalizeSettings(safeRoot.settings);
    }
    return safeRoot;
  }

  function parse(yamlString) {
    const cleaned = stripCodeFences(yamlString);
    const root = window.jsyaml.load(cleaned) || {};

    if (!root || typeof root !== 'object') {
      throw new Error('YAML must parse to an object.');
    }

    const properties = root.inputSchema?.properties || root.properties || {};
    const schemaPages = Array.isArray(properties.pages)
      ? properties.pages
      : Array.isArray(root.pages) ? root.pages : null;
    const legacyQuestions = Array.isArray(root.questions) ? root.questions : null;

    const questions = ensureSequentialIDs((schemaPages || legacyQuestions || []).map((question, index) => {
      if (schemaPages) {
        return toQuestionRecord(question, index);
      }

      const legacyQuestion = {
        id: index + 1,
        name: question?.name,
        label: question?.text || question?.label,
        hint: question?.hint,
        type: normalizeLegacyType(question?.type),
        options: question?.options,
        required: question?.required,
        visible_when: question?.visible_when,
        calculate: question?.calculate
      };
      return toQuestionRecord(legacyQuestion, index);
    }));

    const title = String(properties.title ?? root.title ?? 'Untitled Survey');

    const parsed = {
      title,
      questions,
      metadata: extractMetadata(root)
    };
    if (Object.prototype.hasOwnProperty.call(root, 'settings')) {
      parsed.settings = finalizeSettings(root.settings);
    }
    return parsed;
  }

  function sanitizeForm(form) {
    const questions = Array.isArray(form?.questions) ? form.questions : [];
    const sanitized = {
      title: String(form?.title || 'Untitled Survey'),
      questions: ensureSequentialIDs(questions.map((question, index) => {
        const record = toQuestionRecord(question, index);
        return {
          ...record,
          type: normalizeLegacyType(record.type),
          options: normalizeOptions(record.options)
        };
      }))
    };
    if (Object.prototype.hasOwnProperty.call(form || {}, 'settings')) {
      sanitized.settings = finalizeSettings(form.settings);
    }
    return sanitized;
  }

  function serialize(form, extraRoot) {
    const safeForm = sanitizeForm(form);
    const root = extraRoot && typeof extraRoot === 'object' ? clone(extraRoot) : {};

    if (Object.prototype.hasOwnProperty.call(safeForm, 'settings')) {
      root.settings = finalizeSettings(safeForm.settings);
    } else if (Object.prototype.hasOwnProperty.call(root, 'settings')) {
      root.settings = finalizeSettings(root.settings);
    }

    root.inputSchema = {
      type: 'object',
      properties: {
        title: safeForm.title,
        pages: safeForm.questions.map((question, index) => {
          const options = isOptionType(question.type)
            ? normalizeOptions(question.options).map(option => option.label)
            : [];

          const record = {
            id: index + 1,
            name: String(question.name || generateSlug(question.label) || `question_${index + 1}`),
            label: String(question.label || `Question ${index + 1}`),
            hint: question.hint ? String(question.hint) : null,
            type: normalizeLegacyType(question.type),
            options,
            required: Boolean(question.required)
          };
          for (const key of GICQuestionSchema.QUESTION_FIELDS.passthrough) {
            if (Object.prototype.hasOwnProperty.call(question, key)) record[key] = String(question[key] || '');
          }
          return record;
        })
      }
    };

    return window.jsyaml.dump(root, {
      lineWidth: 120,
      noRefs: true,
      sortKeys: false,
      quotingType: '"',
      forceQuotes: false
    });
  }

  window.GICYamlCodec = {
    CORE_QUESTION_TYPES,
    LEGACY_QUESTION_TYPES,
    QUESTION_TYPES,
    HUMAN_TYPE_LABELS,
    createBlankForm,
    extractMetadata,
    finalizeSettings,
    generateSlug,
    getTypeLabel,
    isAdvancedType,
    isOptionType,
    normalizeOption,
    normalizeOptionLabel,
    normalizeOptions,
    parse,
    sanitizeForm,
    serialize,
    stripCodeFences
  };
})();
