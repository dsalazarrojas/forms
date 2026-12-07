(function () {
  function sanitizeForm(form) {
    const codec = window.GICYamlCodec;
    return codec ? codec.sanitizeForm(form) : form;
  }

  function sanitizeWebhooks(webhooks) {
    if (!Array.isArray(webhooks)) {
      return [];
    }
    return webhooks.map(hook => {
      const rawUrl = String(hook?.url || '').trim();
      if (!rawUrl) {
        return null;
      }
      let parsed;
      try {
        parsed = new URL(rawUrl, window.location.href);
      } catch (_) {
        return null;
      }
      const isLocalDev = parsed.protocol === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1');
      if (parsed.protocol !== 'https:' && !isLocalDev) {
        return null;
      }
      return {
        url: parsed.toString(),
        secret: String(hook?.secret || '').trim()
      };
    }).filter(Boolean);
  }

  // ───────────────────────────────────────────────────────────────────────────
  // Runtime functions that ship INSIDE the generated worker. They are plain
  // function declarations serialized with Function.prototype.toString(), so they
  // may only reference each other, the worker-level constants (SURVEY, WEBHOOKS,
  // GIC_SCHEMA, GIC_LIMITS) and web-platform globals. Do not use closures from
  // the surrounding file in here.
  // ───────────────────────────────────────────────────────────────────────────
  const GIC_SCHEMA = [
    'CREATE TABLE IF NOT EXISTS responses (response_key TEXT NOT NULL PRIMARY KEY, submitted_at TEXT NOT NULL, answers_json TEXT NOT NULL, idempotency_key TEXT) WITHOUT ROWID',
    'CREATE INDEX IF NOT EXISTS idx_responses_submitted ON responses (submitted_at DESC)',
    'CREATE UNIQUE INDEX IF NOT EXISTS idx_responses_idempotency ON responses (idempotency_key) WHERE idempotency_key IS NOT NULL',
    'CREATE TABLE IF NOT EXISTS gic_owner_login_failures (bucket TEXT NOT NULL PRIMARY KEY, n INTEGER NOT NULL, expires_at INTEGER NOT NULL) WITHOUT ROWID'
  ];
  const GIC_LIMITS = {
    maxBodyBytes: 256 * 1024,
    maxAnswersBytes: 64 * 1024,
    maxTextLength: 10000,
    formPerMinute: 120,
    ipPerMinute: 12,
    loginFailuresPer15Min: 8,
    sessionSeconds: 2 * 60 * 60,
    pageSize: 50,
    csvMaxRows: 100000
  };

  async function gicFetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, '') : url.pathname;
    try {
      if (request.method === 'POST' && path === '/submit') {
        return await gicHandleSubmit(request, env, ctx);
      }
      if (path === '/responses' || path === '/responses.csv' || path === '/responses/login' || path === '/responses/logout') {
        return await gicHandleOwner(request, env, url, path);
      }
      if (request.method === 'GET' && path === '/form.yaml') {
        return new Response(YAML_SOURCE, { headers: { 'content-type': 'text/yaml; charset=UTF-8', 'cache-control': 'no-store' } });
      }
      return new Response(renderPage(), { headers: { 'content-type': 'text/html; charset=UTF-8', 'cache-control': 'no-store' } });
    } catch (error) {
      console.error('Unhandled worker error', String(error && error.message || error));
      return gicHtml(template('Error', actionPanel('Something went wrong', '<p class="muted">Please try again in a moment.</p>')), 500);
    }
  }

  function gicHtml(body, status, extraHeaders) {
    return new Response(body, {
      status: status || 200,
      headers: Object.assign({ 'content-type': 'text/html; charset=UTF-8', 'cache-control': 'no-store' }, extraHeaders || {})
    });
  }

  function gicOwnerHeaders(extra) {
    return Object.assign({
      'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'",
      'x-frame-options': 'DENY',
      'x-content-type-options': 'nosniff',
      'referrer-policy': 'no-referrer'
    }, extra || {});
  }

  function gicEnsureSchema(env) {
    if (!globalThis.__gicSchemaPromise) {
      globalThis.__gicSchemaPromise = env.DB.batch(GIC_SCHEMA.map(function (sql) { return env.DB.prepare(sql); })).catch(function (error) {
        globalThis.__gicSchemaPromise = null;
        throw error;
      });
    }
    return globalThis.__gicSchemaPromise;
  }

  // Zero-storage per-IP limiter (per isolate). A Cloudflare WAF rate-limiting rule
  // on POST /submit is the cross-location complement (see SETUP.md / the deploy UI).
  function gicIpAllowed(ip) {
    const windows = globalThis.__gicIpWindows || (globalThis.__gicIpWindows = new Map());
    const minute = Math.floor(Date.now() / 60000);
    if (windows.size > 2000) windows.clear();
    const entry = windows.get(ip);
    const count = entry && entry.minute === minute ? entry.count : 0;
    windows.set(ip, { minute: minute, count: count + 1 });
    return count < GIC_LIMITS.ipPerMinute;
  }

  function gicQuestionName(question, index) {
    return String(question.name || ('question_' + (index + 1)));
  }

  function gicOptionLabels(question) {
    return (question.options || []).map(function (option) { return String(option && option.label != null ? option.label : option); });
  }

  /** Validates form-encoded entries against SURVEY.questions. Returns { errors, answers }. */
  function gicValidate(entries) {
    const engine = globalThis.GICExpr;
    const errors = [];
    const answers = {};
    const context = {};
    const questions = SURVEY.questions || [];
    questions.forEach(function (question, index) {
      const type = question.type || 'text';
      if (type === 'note' || type === 'trigger') return;
      const name = gicQuestionName(question, index);
      const label = String(question.label || name);
      let visible = true;
      if (question.visible_when) {
        if (!engine) {
          visible = true;
        } else {
          try { visible = !!engine.evaluate(engine.compile(String(question.visible_when)), context); } catch (_) { visible = true; }
        }
      }
      if (!visible) { context[name] = ''; return; }

      let raw = entries[name];
      if (question.calculate && engine) {
        try {
          const computed = engine.evaluate(engine.compile(String(question.calculate)), context);
          raw = computed == null ? '' : String(computed);
        } catch (_) { /* keep submitted value */ }
      }
      const isMulti = type === 'select_multiple';
      let values = Array.isArray(raw) ? raw : (raw === undefined || raw === null ? [] : [raw]);
      values = values.map(function (value) { return typeof value === 'string' ? value : (value && value.name ? '[file: ' + value.name + ']' : String(value)); });
      const nonEmpty = values.filter(function (value) { return value.trim() !== ''; });
      const requiredHere = !!question.required && !question.calculate && (!question.visible_when || !!engine);
      if (!nonEmpty.length) {
        if (requiredHere) errors.push(label + ' is required.');
        answers[name] = isMulti ? [] : '';
        context[name] = isMulti ? [] : '';
        return;
      }
      if (!isMulti && nonEmpty.length > 1) { errors.push(label + ' accepts a single value.'); return; }
      for (let i = 0; i < nonEmpty.length; i++) {
        if (nonEmpty[i].length > GIC_LIMITS.maxTextLength) { errors.push(label + ' is too long.'); return; }
      }
      const first = nonEmpty[0].trim();
      let value = first;
      if (type === 'select_one') {
        if (gicOptionLabels(question).indexOf(nonEmpty[0]) < 0) { errors.push(label + ': choose one of the listed options.'); return; }
        value = nonEmpty[0];
      } else if (isMulti) {
        const allowed = gicOptionLabels(question);
        for (let j = 0; j < nonEmpty.length; j++) {
          if (allowed.indexOf(nonEmpty[j]) < 0) { errors.push(label + ': choose only listed options.'); return; }
        }
        value = nonEmpty;
      } else if (type === 'integer' || type === 'number') {
        if (!/^-?\d+$/.test(first) || !isFinite(Number(first))) { errors.push(label + ' must be a whole number.'); return; }
        value = Number(first);
      } else if (type === 'decimal') {
        if (!/^-?\d+(\.\d+)?$/.test(first) || !isFinite(Number(first))) { errors.push(label + ' must be a number.'); return; }
        value = Number(first);
      } else if (type === 'email') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(first) || first.length > 254) { errors.push(label + ' must be a valid email address.'); return; }
      } else if (type === 'date') {
        if (!/^\d{4}-\d{2}-\d{2}$/.test(first) || isNaN(Date.parse(first))) { errors.push(label + ' must be a valid date.'); return; }
      } else if (type === 'time') {
        if (!/^\d{2}:\d{2}(:\d{2})?$/.test(first)) { errors.push(label + ' must be a valid time.'); return; }
      } else if (type === 'datetime') {
        if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(first) || isNaN(Date.parse(first))) { errors.push(label + ' must be a valid date and time.'); return; }
      }
      answers[name] = value;
      context[name] = value;
    });
    return { errors: errors, answers: answers };
  }

  function gicInvertedKey() {
    const inverted = String(9999999999999 - Date.now()).padStart(13, '0');
    const random = Array.from(crypto.getRandomValues(new Uint8Array(3))).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    return 'resp:' + inverted + ':' + random;
  }

  async function gicHandleSubmit(request, env, ctx) {
    if (!env.DB || typeof env.DB.prepare !== 'function') {
      return gicHtml(template('Not configured', actionPanel('Storage is not configured', '<p class="muted">This form has no D1 database bound, so responses cannot be saved. Redeploy it from GIC Forms.</p>')), 503);
    }
    const declared = Number(request.headers.get('content-length') || 0);
    if (declared > GIC_LIMITS.maxBodyBytes) return gicHtml(template('Too large', actionPanel('Submission too large', '<p class="muted">Please shorten your answers and try again.</p>')), 413);
    const ip = request.headers.get('cf-connecting-ip') || 'unknown';
    if (!gicIpAllowed(ip)) return gicHtml(template('Slow down', actionPanel('Too many submissions', '<p class="muted">Please wait a minute and try again.</p>')), 429);

    const buffer = await request.arrayBuffer();
    if (buffer.byteLength > GIC_LIMITS.maxBodyBytes) return gicHtml(template('Too large', actionPanel('Submission too large', '<p class="muted">Please shorten your answers and try again.</p>')), 413);
    let formData;
    try {
      formData = await new Response(buffer, { headers: { 'content-type': request.headers.get('content-type') || '' } }).formData();
    } catch (_) {
      return gicHtml(template('Invalid', actionPanel('Invalid submission', '<p class="muted">The submitted form could not be read.</p>')), 400);
    }
    const entries = {};
    formData.forEach(function (value, key) {
      if (entries[key] === undefined) entries[key] = value;
      else if (Array.isArray(entries[key])) entries[key].push(value);
      else entries[key] = [entries[key], value];
    });

    const result = gicValidate(entries);
    if (result.errors.length) {
      const list = '<ul>' + result.errors.map(function (message) { return '<li>' + escapeHtml(message) + '</li>'; }).join('') + '</ul>';
      return gicHtml(template('Check your answers', actionPanel('Please fix the following', list + '<div class="button-row"><a class="secondary-button" href="/">Back to the form</a></div>')), 400);
    }
    const answersJson = JSON.stringify(result.answers);
    if (answersJson.length > GIC_LIMITS.maxAnswersBytes) return gicHtml(template('Too large', actionPanel('Submission too large', '<p class="muted">Please shorten your answers and try again.</p>')), 413);

    const submittedAt = new Date().toISOString();
    const idem = String(entries._gic_idem || '').slice(0, 64);
    const idempotencyKey = /^[A-Za-z0-9-]{8,64}$/.test(idem) ? idem : null;
    try {
      await gicEnsureSchema(env);
      const since = new Date(Date.now() - 60000).toISOString();
      const recent = await env.DB.prepare('SELECT COUNT(*) AS n FROM responses WHERE submitted_at >= ?').bind(since).first();
      if (recent && Number(recent.n) >= GIC_LIMITS.formPerMinute) {
        return gicHtml(template('Busy', actionPanel('This form is receiving a lot of responses', '<p class="muted">Please try again in a minute.</p>')), 429);
      }
      // ONE insert (idempotency_key makes browser retries / double-clicks no-ops).
      const insert = await env.DB.prepare('INSERT INTO responses (response_key, submitted_at, answers_json, idempotency_key) VALUES (?, ?, ?, ?) ON CONFLICT DO NOTHING')
        .bind(gicInvertedKey(), submittedAt, answersJson, idempotencyKey).run();
      const stored = Number(insert && insert.meta && insert.meta.changes) > 0;
      if (stored) {
        // Webhooks are optional and run AFTER the durable insert; a failure never loses data.
        const task = Promise.resolve().then(function () { return dispatchWebhooks(result.answers, request); }).catch(function () {});
        if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(task); else await task;
      }
    } catch (error) {
      console.error('Response storage failed', String(error && error.message || error));
      return gicHtml(template('Try again', actionPanel('We could not save your response', '<p class="muted">Storage is temporarily unavailable. Please try again in a moment.</p>')), 503);
    }
    return gicHtml(renderThankYou(result.answers));
  }

  // ── Owner area: /responses, /responses.csv ────────────────────────────────
  function gicB64urlToBytes(text) {
    const padded = String(text).replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((String(text).length + 3) % 4);
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  function gicBytesToB64url(bytes) {
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function gicConstantTimeEqual(a, b) {
    if (a.length !== b.length) return false;
    let diff = 0;
    for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
    return diff === 0;
  }

  /** Stored secret format: pbkdf2-sha256$<iterations>$<salt b64url>$<hash b64url> (never the password). */
  async function gicVerifyPassword(password, stored) {
    const parts = String(stored || '').split('$');
    if (parts.length !== 4 || parts[0] !== 'pbkdf2-sha256') return false;
    const iterations = Number(parts[1]);
    if (!Number.isInteger(iterations) || iterations < 1000 || iterations > 100000) return false;
    let salt;
    let expected;
    try { salt = gicB64urlToBytes(parts[2]); expected = gicB64urlToBytes(parts[3]); } catch (_) { return false; }
    const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(String(password)), 'PBKDF2', false, ['deriveBits']);
    const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: salt, iterations: iterations }, key, expected.length * 8);
    return gicConstantTimeEqual(new Uint8Array(bits), expected);
  }

  function gicSessionKey(env) {
    return crypto.subtle.importKey('raw', new TextEncoder().encode('gic-owner-session|' + env.RESPONSES_PASSWORD_HASH), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify']);
  }

  async function gicSignSession(env) {
    const payload = 'owner.' + (Math.floor(Date.now() / 1000) + GIC_LIMITS.sessionSeconds);
    const signature = await crypto.subtle.sign('HMAC', await gicSessionKey(env), new TextEncoder().encode(payload));
    return payload + '.' + gicBytesToB64url(new Uint8Array(signature));
  }

  async function gicHasSession(request, env) {
    const match = /(?:^|;\s*)gic_owner=([^;]+)/.exec(request.headers.get('cookie') || '');
    if (!match) return false;
    const parts = match[1].split('.');
    if (parts.length !== 3 || parts[0] !== 'owner') return false;
    const expires = Number(parts[1]);
    if (!Number.isFinite(expires) || expires < Math.floor(Date.now() / 1000)) return false;
    try {
      // crypto.subtle.verify compares the HMAC in constant time.
      return await crypto.subtle.verify('HMAC', await gicSessionKey(env), gicB64urlToBytes(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
    } catch (_) { return false; }
  }

  async function gicLoginBucket(request) {
    const ip = request.headers.get('cf-connecting-ip') || 'unknown';
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('login|' + ip));
    return gicBytesToB64url(new Uint8Array(digest)).slice(0, 22) + ':' + Math.floor(Date.now() / 900000);
  }

  function gicLoginPage(message, status) {
    const error = message ? '<p class="muted" style="color:#b91c1c">' + escapeHtml(message) + '</p>' : '';
    const form = '<form method="post" action="/responses/login" class="survey-form"><section><label for="pw">Owner password</label><input id="pw" name="password" type="password" autocomplete="current-password" required></section><button class="primary-button" type="submit">View responses</button></form>';
    return gicHtml(template('Responses', actionPanel('Responses', error + form)), status || 200, gicOwnerHeaders());
  }

  async function gicHandleOwner(request, env, url, path) {
    if (!env.RESPONSES_PASSWORD_HASH) {
      return gicHtml(template('Responses', actionPanel('Owner password not set', '<p class="muted">Deploy this form again from GIC Forms and choose a password for the responses page.</p>')), 503, gicOwnerHeaders());
    }
    if (!env.DB || typeof env.DB.prepare !== 'function') {
      return gicHtml(template('Responses', actionPanel('Storage is not configured', '<p class="muted">No D1 database is bound to this worker.</p>')), 503, gicOwnerHeaders());
    }

    if (path === '/responses/login') {
      if (request.method !== 'POST') return gicLoginPage('', 200);
      const origin = request.headers.get('origin');
      if (origin && origin !== url.origin) return gicLoginPage('Cross-site sign-in is not allowed.', 403);
      await gicEnsureSchema(env);
      const bucket = await gicLoginBucket(request);
      const failures = await env.DB.prepare('SELECT n FROM gic_owner_login_failures WHERE bucket = ? AND expires_at >= ?').bind(bucket, Math.floor(Date.now() / 1000)).first();
      if (failures && Number(failures.n) >= GIC_LIMITS.loginFailuresPer15Min) return gicLoginPage('Too many attempts. Try again in 15 minutes.', 429);
      let password = '';
      try { password = String((await request.formData()).get('password') || ''); } catch (_) { password = ''; }
      if (password && password.length <= 256 && await gicVerifyPassword(password, env.RESPONSES_PASSWORD_HASH)) {
        const token = await gicSignSession(env);
        return new Response(null, { status: 303, headers: gicOwnerHeaders({
          location: '/responses',
          'cache-control': 'no-store',
          'set-cookie': 'gic_owner=' + token + '; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=' + GIC_LIMITS.sessionSeconds
        }) });
      }
      const now = Math.floor(Date.now() / 1000);
      // Only FAILED sign-ins write (1 row); normal usage never writes here.
      await env.DB.prepare('INSERT INTO gic_owner_login_failures (bucket, n, expires_at) VALUES (?, 1, ?) ON CONFLICT(bucket) DO UPDATE SET n = n + 1')
        .bind(bucket, now + 900).run();
      return gicLoginPage('Incorrect password.', 401);
    }

    if (path === '/responses/logout') {
      return new Response(null, { status: 303, headers: gicOwnerHeaders({
        location: '/responses',
        'set-cookie': 'gic_owner=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0'
      }) });
    }

    if (request.method !== 'GET') return new Response('Method not allowed', { status: 405 });
    if (!await gicHasSession(request, env)) {
      if (path === '/responses.csv') return new Response('Sign in at /responses first.', { status: 401, headers: gicOwnerHeaders({ 'cache-control': 'no-store' }) });
      return gicLoginPage('', 200);
    }
    await gicEnsureSchema(env);
    if (path === '/responses.csv') return gicCsv(env);
    return gicResponsesPage(env, url);
  }

  function gicCsvCell(value) {
    let text = value === null || value === undefined ? '' : (Array.isArray(value) ? value.join('; ') : String(value));
    // Spreadsheet formula-injection guard: neutralise cells that start with = + - @ (and tab / CR).
    if (/^[=+\-@\t\r]/.test(text)) text = "'" + text;
    if (/[",\n\r]/.test(text)) text = '"' + text.replace(/"/g, '""') + '"';
    return text;
  }

  function gicColumns() {
    const columns = [];
    (SURVEY.questions || []).forEach(function (question, index) {
      if ((question.type || 'text') === 'note') return;
      columns.push({ name: gicQuestionName(question, index), label: String(question.label || gicQuestionName(question, index)) });
    });
    return columns;
  }

  function gicParseAnswers(row) {
    try { return JSON.parse(row.answers_json) || {}; } catch (_) { return {}; }
  }

  function gicCsv(env) {
    const columns = gicColumns();
    const encoder = new TextEncoder();
    let cursor = null;
    let sent = 0;
    let finished = false;
    return new Response(new ReadableStream({
      start(controller) {
        controller.enqueue(encoder.encode(['Submitted At'].concat(columns.map(function (c) { return c.label; })).map(gicCsvCell).join(',') + '\r\n'));
      },
      async pull(controller) {
        if (finished) return;
        const page = await gicPage(env, cursor, 500);
        let chunk = '';
        page.rows.forEach(function (row) {
          const answers = gicParseAnswers(row);
          chunk += [row.submitted_at].concat(columns.map(function (c) { return answers[c.name]; })).map(gicCsvCell).join(',') + '\r\n';
        });
        sent += page.rows.length;
        if (chunk) controller.enqueue(encoder.encode(chunk));
        cursor = page.next;
        if (!cursor || sent >= GIC_LIMITS.csvMaxRows) { finished = true; controller.close(); }
      }
    }), { headers: gicOwnerHeaders({
      'content-type': 'text/csv; charset=utf-8',
      'content-disposition': 'attachment; filename="responses.csv"',
      'cache-control': 'no-store'
    }) });
  }

  /** Keyset page, newest first. cursor = "submitted_at|response_key" of the last row already shown. */
  async function gicPage(env, cursor, limit) {
    const parts = cursor ? String(cursor).split('|') : null;
    const statement = parts && parts.length === 2
      ? env.DB.prepare('SELECT response_key, submitted_at, answers_json FROM responses WHERE submitted_at < ?1 OR (submitted_at = ?1 AND response_key > ?2) ORDER BY submitted_at DESC, response_key ASC LIMIT ?3').bind(parts[0], parts[1], limit + 1)
      : env.DB.prepare('SELECT response_key, submitted_at, answers_json FROM responses ORDER BY submitted_at DESC, response_key ASC LIMIT ?1').bind(limit + 1);
    const result = await statement.all();
    const rows = result.results || [];
    const more = rows.length > limit;
    const shown = more ? rows.slice(0, limit) : rows;
    const last = shown[shown.length - 1];
    return { rows: shown, next: more && last ? last.submitted_at + '|' + last.response_key : null };
  }

  async function gicResponsesPage(env, url) {
    const columns = gicColumns();
    const page = await gicPage(env, url.searchParams.get('before'), GIC_LIMITS.pageSize);
    const total = await env.DB.prepare('SELECT COUNT(*) AS n FROM responses').first();
    const head = '<tr><th>Submitted</th>' + columns.map(function (c) { return '<th>' + escapeHtml(c.label) + '</th>'; }).join('') + '</tr>';
    const body = page.rows.map(function (row) {
      const answers = gicParseAnswers(row);
      return '<tr><td>' + escapeHtml(row.submitted_at) + '</td>' + columns.map(function (c) {
        const value = answers[c.name];
        return '<td>' + escapeHtml(Array.isArray(value) ? value.join(', ') : value) + '</td>';
      }).join('') + '</tr>';
    }).join('');
    const older = page.next ? '<a class="secondary-button" href="/responses?before=' + encodeURIComponent(page.next) + '">Older responses</a>' : '';
    const actions = '<div class="button-row"><a class="secondary-button" href="/responses.csv">Download CSV</a>' + older + '<form method="post" action="/responses/logout" style="display:inline"><button class="secondary-button" type="submit">Sign out</button></form></div>';
    const summary = '<p class="muted">' + Number(total && total.n || 0) + ' response(s) stored in your Cloudflare D1 database.</p>';
    const table = page.rows.length ? '<div style="overflow-x:auto"><table><thead>' + head + '</thead><tbody>' + body + '</tbody></table></div>' : '<p class="muted">No responses yet.</p>';
    return gicHtml(template('Responses', actionPanel('Responses', summary + actions + table)), 200, gicOwnerHeaders());
  }

  const GIC_RUNTIME_FUNCTIONS = [
    gicFetch, gicHtml, gicOwnerHeaders, gicEnsureSchema, gicIpAllowed, gicQuestionName, gicOptionLabels, gicValidate,
    gicInvertedKey, gicHandleSubmit, gicB64urlToBytes, gicBytesToB64url, gicConstantTimeEqual, gicVerifyPassword,
    gicSessionKey, gicSignSession, gicHasSession, gicLoginBucket, gicLoginPage, gicHandleOwner, gicCsvCell, gicColumns,
    gicParseAnswers, gicCsv, gicPage, gicResponsesPage
  ];

  function createWorkerScript(form, options) {
    const safeForm = sanitizeForm(form || { title: 'Untitled Survey', questions: [] });
    const yaml = String(options?.yaml || '');
    const webhooksLiteral = JSON.stringify(sanitizeWebhooks(options?.webhooks));
    const payload = JSON.stringify(safeForm);
    const yamlLiteral = JSON.stringify(yaml);
    const expressionScript = window.GICExpr && typeof window.GICExpr.toBrowserScript === 'function'
      ? window.GICExpr.toBrowserScript()
      : '';

    return `const SURVEY = ${payload};
const YAML_SOURCE = ${yamlLiteral};
const WEBHOOKS = ${webhooksLiteral};
const GIC_EXPR_SCRIPT = ${JSON.stringify(expressionScript)};
const GIC_SCHEMA = ${JSON.stringify(GIC_SCHEMA)};
const GIC_LIMITS = ${JSON.stringify(GIC_LIMITS)};
// Server-side copy of the expression engine (visible_when / calculate validation).
${expressionScript}

export default {
  async fetch(request, env, ctx) {
    return gicFetch(request, env, ctx);
  }
};

${GIC_RUNTIME_FUNCTIONS.map(fn => fn.toString()).join('\n\n')}

// ─── Webhook dispatch ─────────────────────────────────────────────────────────
// Optional. Runs via ctx.waitUntil AFTER the response is stored in D1; failures never lose data.
// WEBHOOKS is injected as a JSON literal when the worker is generated.
// Format: [{ url: "https://...", secret: "optional-hmac-secret" }, ...]
async function dispatchWebhooks(entries, originalRequest) {
  if (!WEBHOOKS || !WEBHOOKS.length) return;

  const payload = JSON.stringify({
    formId: SURVEY.title || 'form',
    submittedAt: new Date().toISOString(),
    data: entries,
    sourceUrl: originalRequest ? originalRequest.url : ''
  });

  const dispatches = WEBHOOKS.map(async (hook) => {
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (hook.secret) {
        // HMAC-SHA256 signature for verification
        const key = await crypto.subtle.importKey(
          'raw',
          new TextEncoder().encode(hook.secret),
          { name: 'HMAC', hash: 'SHA-256' },
          false,
          ['sign']
        );
        const sig = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(payload));
        headers['X-GIC-Signature'] = 'sha256=' + Array.from(new Uint8Array(sig)).map(b => b.toString(16).padStart(2, '0')).join('');
      }
      await fetch(hook.url, { method: 'POST', headers, body: payload });
    } catch (_) {
      // Fire-and-forget — webhook failures don't break form submission
    }
  });

  await Promise.allSettled(dispatches);
}

function renderPage() {
  const fields = SURVEY.questions.map((question, index) => renderQuestion(question, index)).join('');
  const payment = renderStripePayment();
  return template(
    'Survey',
    actionPanel('YAML source', '<p class="muted">This deployment was generated from the graphical editor and includes a shareable YAML source endpoint.</p><a class="secondary-button" href="/form.yaml">Download YAML</a>') +
      actionPanel('Questionnaire', '<form action="/submit" method="post" class="survey-form"><input type="hidden" name="_gic_idem" value="' + crypto.randomUUID() + '">' + fields + payment + '<button class="primary-button" type="submit">Submit</button></form>')
  );
}

function renderStripePayment() {
  const raw = String(SURVEY.settings && SURVEY.settings.stripe_payment_link || '');
  if (!raw) return '';
  try {
    const url = new URL(raw);
    if (url.protocol !== 'https:' || url.hostname !== 'buy.stripe.com') return '';
    return '<div class="payment-card"><div><strong>Secure payment</strong><p class="hint">Checkout opens on Stripe. This form never receives card details.</p></div><a class="stripe-button" target="_blank" rel="noopener" href="' + escapeHtml(url.toString()) + '">Pay with Stripe</a></div>';
  } catch (_) {
    return '';
  }
}

function renderQuestion(question, index) {
  const type = question.type || 'text';
  const label = escapeHtml(question.label || question.name || ('Question ' + (index + 1)));
  const name = escapeHtml(question.name || ('question_' + (index + 1)));
  const hint = question.hint ? '<p class="hint">' + escapeHtml(question.hint) + '</p>' : '';
  const required = question.required && !question.calculate ? 'required' : '';
  const requiredLabel = question.required ? '<span class="required">*</span>' : '';
  const smartAttrs = 'data-smart-section data-question-index="' + index + '" data-question-name="' + name + '" data-label-template="' + escapeHtml(question.label || question.name || ('Question ' + (index + 1))) + '" data-hint-template="' + escapeHtml(question.hint || '') + '"';
  const readOnly = question.calculate ? ' readonly aria-readonly="true"' : '';

  if (type === 'note') {
    return '<section class="note-card" ' + smartAttrs + '><h3 data-smart-label>' + label + '</h3>' + (question.hint ? '<p class="hint" data-smart-hint>' + escapeHtml(question.hint) + '</p>' : '') + '</section>';
  }

  let control = '';
  if (type === 'select_one') {
    control = '<select data-question-index="' + index + '" name="' + name + '" ' + required + (question.calculate ? ' disabled' : '') + '><option value="">Select an option</option>' +
      question.options.map(option => '<option value="' + escapeHtml(option.label) + '">' + escapeHtml(option.label) + '</option>').join('') +
      '</select>';
  } else if (type === 'select_multiple') {
    control = '<div class="choice-list">' + question.options.map((option, optionIndex) =>
      '<label class="choice-item"><input data-question-index="' + index + '" type="checkbox" name="' + name + '" value="' + escapeHtml(option.label) + '"' + (question.calculate ? ' disabled' : '') + '><span>' + escapeHtml(option.label) + '</span></label>'
    ).join('') + '</div>';
  } else if (type === 'date') {
    control = '<input data-question-index="' + index + '" type="date" name="' + name + '" ' + required + readOnly + '>';
  } else if (type === 'time') {
    control = '<input data-question-index="' + index + '" type="time" name="' + name + '" ' + required + readOnly + '>';
  } else if (type === 'datetime') {
    control = '<input data-question-index="' + index + '" type="datetime-local" name="' + name + '" ' + required + readOnly + '>';
  } else if (type === 'decimal') {
    control = '<input data-question-index="' + index + '" type="number" step="0.01" name="' + name + '" ' + required + readOnly + '>';
  } else if (type === 'integer' || type === 'number') {
    control = '<input data-question-index="' + index + '" type="number" step="1" name="' + name + '" ' + required + readOnly + '>';
  } else if (type === 'email') {
    control = '<input data-question-index="' + index + '" type="email" name="' + name + '" ' + required + readOnly + '>';
  } else if (type === 'audio') {
    control = '<input data-question-index="' + index + '" type="file" accept="audio/*" name="' + name + '" ' + required + '>';
  } else if (type === 'image') {
    control = '<input data-question-index="' + index + '" type="file" accept="image/*" name="' + name + '" ' + required + '>';
  } else if (type === 'video') {
    control = '<input data-question-index="' + index + '" type="file" accept="video/*" name="' + name + '" ' + required + '>';
  } else if (type === 'file') {
    control = '<input data-question-index="' + index + '" type="file" name="' + name + '" ' + required + '>';
  } else if (type === 'geopoint' || type === 'geoshape' || type === 'geotrace') {
    control = '<textarea data-question-index="' + index + '" name="' + name + '" rows="3" ' + required + ' placeholder="Enter coordinates or a location description"></textarea>';
  } else if (type === 'trigger') {
    control = '<button type="button" class="secondary-button" data-question-index="' + index + '" data-trigger-toggle="1">Trigger action</button>';
  } else {
    control = '<input data-question-index="' + index + '" type="text" name="' + name + '" ' + required + readOnly + '>';
  }

  return '<section ' + smartAttrs + '><label><span data-smart-label>' + label + '</span>' + requiredLabel + '</label>' + control + (question.hint ? '<p class="hint" data-smart-hint>' + escapeHtml(question.hint) + '</p>' : '') + '</section>';
}

function renderThankYou(entries) {
  const rows = Object.keys(entries).sort().map(key => {
    const rawValue = entries[key];
    const value = Array.isArray(rawValue) ? rawValue.join(', ') : (rawValue == null ? '' : String(rawValue));
    return '<tr><th>' + escapeHtml(key) + '</th><td>' + escapeHtml(value) + '</td></tr>';
  }).join('');

  return template(
    'Submission received',
    actionPanel('Thank you', '<p class="muted">Your response was saved. Here is a copy of what you sent.</p><table><tbody>' + rows + '</tbody></table><div class="button-row"><a class="secondary-button" href="/">Back to survey</a><a class="secondary-button" href="/form.yaml">Download YAML</a></div>')
  );
}

function actionPanel(title, body) {
  return '<div class="panel"><h2>' + title + '</h2>' + body + '</div>';
}

function template(title, body) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + escapeHtml(SURVEY.title || title) + '</title><link rel="alternate" type="application/yaml" href="/form.yaml"><style>' + styles() + '</style></head><body><main class="page"><header class="hero"><p class="eyebrow">Cloudflare deployment</p><h1>' + escapeHtml(SURVEY.title || title) + '</h1><p class="muted">Generated from forms.gic.mx using the PRD-aligned graphical editor.</p></header>' + body + footer() + '</main><script>' + GIC_EXPR_SCRIPT + '</script><script>' + behaviorScript() + '</script></body></html>';
}

function footer() {
  return '<footer class="gic-footer"><p>Hosted free on your Cloudflare &middot; Built with <a href="https://forms.gic.mx/?utm_source=form_footer&amp;utm_medium=worker&amp;utm_campaign=byo_cloudflare" rel="noopener">GIC Forms</a></p><p><a href="/form.yaml">Clone this form</a> &middot; <a href="https://forms.gic.mx/skill.html?utm_source=form_footer&amp;utm_medium=worker&amp;utm_campaign=byo_cloudflare" rel="noopener">Make one with your AI agent</a></p></footer>';
}

function styles() {
  return [
    'body{margin:0;font-family:Inter,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,sans-serif;background:#f8fafc;color:#0f172a;}',
    '.page{max-width:880px;margin:0 auto;padding:32px 18px 48px;}',
    '.hero{margin-bottom:24px;}',
    '.eyebrow{text-transform:uppercase;letter-spacing:.08em;font-size:12px;font-weight:700;color:#ec5b13;margin-bottom:10px;}',
    'h1{font-size:clamp(2rem,4vw,2.8rem);margin:0 0 10px;}',
    'h2{margin:0 0 12px;font-size:1.1rem;}',
    '.panel{background:#fff;border:1px solid #e2e8f0;border-radius:22px;padding:20px 22px;box-shadow:0 12px 40px rgba(15,23,42,.06);margin-bottom:18px;}',
    '.survey-form{display:flex;flex-direction:column;gap:18px;}',
    '.payment-card{display:flex;align-items:center;justify-content:space-between;gap:18px;border:1px solid #c7d2fe;background:#eef2ff;border-radius:16px;padding:16px;}',
    '.payment-card p{margin:4px 0 0;}',
    '.stripe-button{display:inline-flex;align-items:center;justify-content:center;white-space:nowrap;border-radius:999px;padding:12px 18px;background:#635bff;color:#fff;font-weight:700;text-decoration:none;}',
    'section{display:flex;flex-direction:column;gap:8px;}',
    'label{font-weight:600;}',
    'input,select,textarea{width:100%;box-sizing:border-box;border:1px solid #cbd5e1;border-radius:12px;padding:12px 14px;font:inherit;background:#fff;color:#0f172a;}',
    '.choice-list{display:flex;flex-direction:column;gap:10px;}',
    '.choice-item{display:flex;align-items:center;gap:10px;font-weight:500;}',
    '.choice-item input{width:auto;}',
    '.primary-button,.secondary-button{display:inline-flex;align-items:center;justify-content:center;gap:8px;border-radius:999px;padding:12px 18px;font-weight:700;text-decoration:none;cursor:pointer;font:inherit;}',
    '.primary-button{background:#ec5b13;color:#fff;border:none;}',
    '.secondary-button{background:#fff;color:#ec5b13;border:1px solid rgba(236,91,19,.35);}',
    '.button-row{display:flex;flex-wrap:wrap;gap:12px;margin-top:18px;}',
    '.hint,.muted{color:#475569;line-height:1.6;}',
    '.note-card{background:#fff7ed;border:1px solid rgba(236,91,19,.2);border-left:4px solid #ec5b13;border-radius:16px;padding:18px;}',
    '.required{color:#dc2626;margin-left:4px;}',
    'table{width:100%;border-collapse:collapse;margin-top:14px;}',
    'th,td{text-align:left;padding:12px 10px;border-top:1px solid #e2e8f0;vertical-align:top;}',
    'th{width:30%;font-size:.9rem;color:#334155;}',
    '.gic-footer{margin-top:28px;text-align:center;font-size:12px;color:#64748b;line-height:1.7;}',
    '.gic-footer p{margin:0;}',
    '.gic-footer a{color:#64748b;text-decoration:underline;}',
    '@media (max-width:640px){.page{padding:24px 14px 40px}.panel{padding:18px}}'
  ].join('');
}

function escapeHtml(text) {
  return String(text == null ? '' : text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function behaviorScript() {
  return "(function(){var form=document.querySelector('.survey-form');var questions=SURVEY.questions||[];var asts={};var downstream={};var deps={};var engine=globalThis.GICExpr;if(!form||!engine){return;}questions.forEach(function(q,i){var name=String(q.name||'question_'+(i+1));['visible_when','calculate'].forEach(function(property){if(!q[property]){return;}try{var ast=engine.compile(String(q[property]));asts[name+':'+property]=ast;(deps[name]||(deps[name]=[]));engine.dependencies(ast).forEach(function(dep){if(deps[name].indexOf(dep)<0){deps[name].push(dep);}(downstream[dep]||(downstream[dep]=[])).push(name);});}catch(_){}});});function controls(i){return Array.prototype.slice.call(form.querySelectorAll('[data-question-index=\\\"'+i+'\\\"]'));}function answers(){var out={};questions.forEach(function(q,i){var c=controls(i), boxes=c.filter(function(x){return x.type==='checkbox';}), name=String(q.name||'question_'+(i+1));out[name]=boxes.length?boxes.filter(function(x){return x.checked;}).map(function(x){return x.value;}):(c[0]?c[0].value||'':'');});return out;}function pipe(a){form.querySelectorAll('[data-smart-label],[data-smart-hint]').forEach(function(el){var section=el.closest('[data-smart-section]'), key=el.hasAttribute('data-smart-label')?'labelTemplate':'hintTemplate', template=section&&section.dataset[key]||el.textContent;el.textContent=template.replace(/\\$\\{([A-Za-z_][A-Za-z0-9_]*)\\}/g,function(_,n){var v=a[n];return Array.isArray(v)?v.join(', '):v==null?'':String(v);});});}function run(changed){var a=answers(), affected={};var todo=changed?[changed]:questions.map(function(q,i){return String(q.name||'question_'+(i+1));});while(todo.length){var n=todo.shift();(downstream[n]||[]).forEach(function(next){if(!affected[next]){affected[next]=true;todo.push(next);}});}if(!changed){questions.forEach(function(q,i){affected[String(q.name||'question_'+(i+1))]=true;});}var pending=Object.keys(affected);while(pending.length){var pos=pending.findIndex(function(n){return !(deps[n]||[]).some(function(d){return pending.indexOf(d)>=0;});});if(pos<0){break;}var name=pending.splice(pos,1)[0],q=questions.find(function(item,i){return String(item.name||'question_'+(i+1))===name;});if(!q){continue;}var i=questions.indexOf(q),c=controls(i),section=form.querySelector('[data-smart-section][data-question-index=\\\"'+i+'\\\"]');if(asts[name+':calculate']&&c[0]){var value=engine.evaluate(asts[name+':calculate'],a);c[0].value=value==null?'':String(value);a[name]=value;}if(section){var visible=!asts[name+':visible_when']||!!engine.evaluate(asts[name+':visible_when'],a);section.hidden=!visible;c.forEach(function(x){if(q.required&&visible){x.setAttribute('required','required');}else{x.removeAttribute('required');}});}}pipe(a);}form.addEventListener('input',function(e){var q=questions[Number(e.target.dataset.questionIndex)];run(q&&String(q.name||''));});form.addEventListener('change',function(e){var q=questions[Number(e.target.dataset.questionIndex)];run(q&&String(q.name||''));});form.addEventListener('submit',function(){form.querySelectorAll('[data-smart-section][hidden] input,[data-smart-section][hidden] select,[data-smart-section][hidden] textarea').forEach(function(x){x.disabled=true;});});document.addEventListener('click',function(event){var button=event.target.closest('[data-trigger-toggle]');if(!button){return;}var section=button.closest('section');if(section){section.classList.toggle('triggered');}});run('');})();";
}
`;
  }


  // ───────────────────────────────────────────────────────────────────────────
  // Browser-side deploy helpers (run in the owner's browser, never in the worker)
  // ───────────────────────────────────────────────────────────────────────────
  const OWNER_PASSWORD_ITERATIONS = 15000; // kept modest: Workers Free allows ~10 ms CPU per request
  const OWNER_PASSWORD_MIN_LENGTH = 10;
  const D1_BINDING_NAME = 'DB';
  const PASSWORD_SECRET_NAME = 'RESPONSES_PASSWORD_HASH';

  function bytesToBase64Url(bytes) {
    let binary = '';
    for (let i = 0; i < bytes.length; i++) binary += String.fromCharCode(bytes[i]);
    return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  /** Returns "pbkdf2-sha256$iterations$salt$hash". Only this salted hash leaves the browser. */
  async function hashOwnerPassword(password, cryptoImpl) {
    const webCrypto = cryptoImpl || window.crypto;
    const text = String(password || '');
    if (text.length < OWNER_PASSWORD_MIN_LENGTH) {
      throw new Error('Choose a responses password of at least ' + OWNER_PASSWORD_MIN_LENGTH + ' characters.');
    }
    const salt = webCrypto.getRandomValues(new Uint8Array(16));
    const key = await webCrypto.subtle.importKey('raw', new TextEncoder().encode(text), 'PBKDF2', false, ['deriveBits']);
    const bits = await webCrypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: OWNER_PASSWORD_ITERATIONS }, key, 256);
    return ['pbkdf2-sha256', OWNER_PASSWORD_ITERATIONS, bytesToBase64Url(salt), bytesToBase64Url(new Uint8Array(bits))].join('$');
  }

  /** gic-form-<slug>: stable per worker name so re-deploys reuse (never recreate) the database. */
  function databaseNameForWorker(workerName) {
    const slug = String(workerName || 'form').toLowerCase().replace(/[^a-z0-9-]+/g, '-').replace(/-+/g, '-').replace(/^-+|-+$/g, '').replace(/^gic-form-/, '').slice(0, 48) || 'form';
    return 'gic-form-' + slug;
  }

  function cloudflareErrorMessage(status, payload, fallback) {
    const apiErrors = Array.isArray(payload && payload.errors) ? payload.errors.map(error => (error && error.message) || error).filter(Boolean) : [];
    if (apiErrors.length) return apiErrors.join(' • ');
    if (payload && payload.message) return payload.message;
    return fallback || ('Cloudflare request failed (HTTP ' + status + ').');
  }

  const D1_PERMISSION_HELP = 'Your API token cannot manage D1 databases. Edit the token in Cloudflare (My Profile → API Tokens) and add the permission Account → D1 → Edit (keep the "Edit Cloudflare Workers" template permissions), then deploy again.';

  /**
   * Cloudflare calls never go straight from the browser (their API has no CORS). Each call is one
   * allowlisted op relayed by the GIC bridge: call(op, params) -> { status, ok, body }.
   */
  function resolveCloudflareCall(options) {
    if (typeof options.cfRequest === 'function') return options.cfRequest;
    const integrations = window.GICDeployIntegrations;
    if (integrations && typeof integrations.cfProxy === 'function') {
      return (op, params) => integrations.cfProxy(op, params, options.apiToken);
    }
    return async () => {
      const error = new Error('The GIC bridge is not available, so one-click deploy cannot run. Use "Download project" to deploy with wrangler instead.');
      error.code = 'bridge_unavailable';
      throw error;
    };
  }

  async function cloudflareJson(call, op, params, context) {
    const response = await call(op, params);
    const payload = (response && response.body) || {};
    if (!response || !response.ok || payload.success === false) {
      const error = new Error(cloudflareErrorMessage(response && response.status, payload));
      error.status = response && response.status;
      error.payload = payload;
      error.context = context;
      throw error;
    }
    return payload;
  }

  function isPermissionError(error) {
    const codes = Array.isArray(error && error.payload && error.payload.errors) ? error.payload.errors.map(item => Number(item && item.code)) : [];
    return error && (error.status === 403 || error.status === 401 || codes.includes(10000) || codes.includes(9109));
  }

  /** Finds the D1 database by exact name or creates it. Never touches existing data. */
  async function findOrCreateDatabase(options) {
    const call = resolveCloudflareCall(options);
    const find = async () => {
      const listing = await cloudflareJson(call, 'd1_list', { accountId: options.accountId, name: options.name }, 'list');
      return (listing.result || []).find(db => db && db.name === options.name) || null;
    };
    try {
      const existing = await find();
      if (existing) return { id: existing.uuid || existing.id, name: options.name, created: false };
      const created = await cloudflareJson(call, 'd1_create', { accountId: options.accountId, name: options.name }, 'create');
      return { id: created.result.uuid || created.result.id, name: options.name, created: true };
    } catch (error) {
      if (isPermissionError(error)) throw new Error(D1_PERMISSION_HELP);
      if (error.context === 'create') {
        // Lost a race with another deploy: the database exists now, reuse it.
        const existing = await find().catch(() => null);
        if (existing) return { id: existing.uuid || existing.id, name: options.name, created: false };
      }
      throw error;
    }
  }

  function buildUploadMetadata(databaseId, passwordHash) {
    return {
      main_module: 'worker.js',
      compatibility_date: '2024-01-01',
      bindings: [
        { type: 'd1', name: D1_BINDING_NAME, id: databaseId },
        { type: 'secret_text', name: PASSWORD_SECRET_NAME, text: passwordHash }
      ]
    };
  }

  /**
   * Creates/reuses the D1 database in the owner's account, uploads the worker with the D1 binding and
   * the password-hash secret, then enables the workers.dev route. All through the bridge relay.
   */
  async function deployWorker(options) {
    const call = resolveCloudflareCall(options);
    const passwordHash = await hashOwnerPassword(options.password, options.crypto);
    const database = await findOrCreateDatabase({
      cfRequest: call, accountId: options.accountId, apiToken: options.apiToken, name: databaseNameForWorker(options.workerName)
    });
    let payload;
    try {
      payload = await cloudflareJson(call, 'script_upload', {
        accountId: options.accountId,
        workerName: options.workerName,
        script: options.script,
        metadata: buildUploadMetadata(database.id, passwordHash)
      }, 'upload');
    } catch (error) {
      if (isPermissionError(error) && /d1/i.test(String(error.message))) throw new Error(D1_PERMISSION_HELP);
      throw error;
    }
    // Best effort: make the worker reachable on workers.dev and learn the account subdomain for the URL.
    let enabled = false;
    let subdomain = '';
    try {
      await cloudflareJson(call, 'script_subdomain_enable', { accountId: options.accountId, workerName: options.workerName }, 'enable');
      enabled = true;
    } catch (_) { /* token may lack the permission; the worker is still deployed */ }
    try {
      const info = await cloudflareJson(call, 'subdomain_get', { accountId: options.accountId }, 'subdomain');
      subdomain = (info.result && info.result.subdomain) || '';
    } catch (_) { /* optional */ }
    return { database, payload, subdomain, workersDevEnabled: enabled };
  }

  // ───────────────────────────────────────────────────────────────────────────
  // "Download project for wrangler": worker.js + wrangler.toml + README + hash-password.mjs
  // ───────────────────────────────────────────────────────────────────────────
  const HASH_SCRIPT_SOURCE = [
    '// Prints the PBKDF2 hash the GIC Forms worker expects in the RESPONSES_PASSWORD_HASH secret.',
    '// Usage: node hash-password.mjs            (prompts for the password)',
    '//        node hash-password.mjs "my long password"',
    "import { webcrypto } from 'node:crypto';",
    "import { createInterface } from 'node:readline/promises';",
    '',
    'const ITERATIONS = ' + OWNER_PASSWORD_ITERATIONS + ';',
    'const MIN_LENGTH = ' + OWNER_PASSWORD_MIN_LENGTH + ';',
    '',
    'function b64url(bytes) {',
    "  return Buffer.from(bytes).toString('base64').replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');",
    '}',
    '',
    'let password = process.argv[2];',
    'if (!password) {',
    '  const rl = createInterface({ input: process.stdin, output: process.stderr });',
    "  password = await rl.question('Responses page password: ');",
    '  rl.close();',
    '}',
    'if (String(password).length < MIN_LENGTH) {',
    "  console.error('Choose a password of at least ' + MIN_LENGTH + ' characters.');",
    '  process.exit(1);',
    '}',
    'const salt = webcrypto.getRandomValues(new Uint8Array(16));',
    "const key = await webcrypto.subtle.importKey('raw', new TextEncoder().encode(String(password)), 'PBKDF2', false, ['deriveBits']);",
    "const bits = await webcrypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: ITERATIONS }, key, 256);",
    "console.log(['pbkdf2-sha256', ITERATIONS, b64url(salt), b64url(new Uint8Array(bits))].join('$'));",
    ''
  ].join('\n');

  function buildProjectFiles(options) {
    const workerName = String((options && options.workerName) || 'my-gic-form');
    const databaseName = databaseNameForWorker(workerName);
    const toml = [
      'name = "' + workerName + '"',
      'main = "worker.js"',
      'compatibility_date = "2024-01-01"',
      '',
      '[[d1_databases]]',
      'binding = "' + D1_BINDING_NAME + '"',
      'database_name = "' + databaseName + '"',
      'database_id = "REPLACE_WITH_DATABASE_ID"',
      ''
    ].join('\n');
    const readme = [
      '# ' + workerName + ' (GIC Forms project)',
      '',
      'Deploy this form to your own Cloudflare account with wrangler. Nothing here is sent to anyone else.',
      'You need Node.js 18+ and a free Cloudflare account.',
      '',
      '1. Log in: `npx wrangler login`',
      '2. Create the D1 database (it stores your responses):',
      '',
      '       npx wrangler d1 create ' + databaseName,
      '',
      '3. Copy the `database_id` it prints and paste it into `wrangler.toml`, replacing `REPLACE_WITH_DATABASE_ID`.',
      '4. Create the password hash for your /responses page (at least ' + OWNER_PASSWORD_MIN_LENGTH + ' characters):',
      '',
      '       node hash-password.mjs',
      '',
      '   It prints one line like `pbkdf2-sha256$' + OWNER_PASSWORD_ITERATIONS + '$<salt>$<hash>`. Only this salted hash is stored, never the password.',
      '5. Store the hash as a secret (paste the whole line when asked):',
      '',
      '       npx wrangler secret put RESPONSES_PASSWORD_HASH',
      '',
      '6. Deploy:',
      '',
      '       npx wrangler deploy',
      '',
      'Open `https://' + workerName + '.<your-subdomain>.workers.dev/` for the form and `/responses` for the responses page (sign in with your password).',
      'The responses table is created automatically on first use. Re-running `npx wrangler deploy` updates the form and keeps your data.',
      ''
    ].join('\n');
    return {
      'worker.js': String(options.script || ''),
      'wrangler.toml': toml,
      'README.md': readme,
      'hash-password.mjs': HASH_SCRIPT_SOURCE
    };
  }

  /** Minimal store-only ZIP writer (no dependency). files: { name: string }. Returns Uint8Array. */
  function createZip(files) {
    const encoder = new TextEncoder();
    const table = [];
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      table[n] = c >>> 0;
    }
    const crc32 = bytes => {
      let crc = 0xFFFFFFFF;
      for (let i = 0; i < bytes.length; i++) crc = table[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
      return (crc ^ 0xFFFFFFFF) >>> 0;
    };
    const parts = [];
    const central = [];
    let offset = 0;
    const u16 = value => [value & 0xFF, (value >>> 8) & 0xFF];
    const u32 = value => [value & 0xFF, (value >>> 8) & 0xFF, (value >>> 16) & 0xFF, (value >>> 24) & 0xFF];
    const dosTime = 0;
    const dosDate = ((2024 - 1980) << 9) | (1 << 5) | 1;
    Object.keys(files).forEach(name => {
      const nameBytes = encoder.encode(name);
      const data = encoder.encode(files[name]);
      const crc = crc32(data);
      const local = [].concat(u32(0x04034b50), u16(20), u16(0x0800), u16(0), u16(dosTime), u16(dosDate), u32(crc), u32(data.length), u32(data.length), u16(nameBytes.length), u16(0));
      parts.push(Uint8Array.from(local), nameBytes, data);
      central.push({ nameBytes, header: [].concat(u32(0x02014b50), u16(20), u16(20), u16(0x0800), u16(0), u16(dosTime), u16(dosDate), u32(crc), u32(data.length), u32(data.length), u16(nameBytes.length), u16(0), u16(0), u16(0), u16(0), u32(0), u32(offset)) });
      offset += local.length + nameBytes.length + data.length;
    });
    let centralSize = 0;
    central.forEach(entry => {
      parts.push(Uint8Array.from(entry.header), entry.nameBytes);
      centralSize += entry.header.length + entry.nameBytes.length;
    });
    parts.push(Uint8Array.from([].concat(u32(0x06054b50), u16(0), u16(0), u16(central.length), u16(central.length), u32(centralSize), u32(offset), u16(0))));
    const total = parts.reduce((sum, part) => sum + part.length, 0);
    const out = new Uint8Array(total);
    let position = 0;
    parts.forEach(part => { out.set(part, position); position += part.length; });
    return out;
  }

  window.GICCloudflareWorker = {
    createWorkerScript,
    hashOwnerPassword,
    databaseNameForWorker,
    findOrCreateDatabase,
    buildUploadMetadata,
    deployWorker,
    buildProjectFiles,
    createZip,
    OWNER_PASSWORD_MIN_LENGTH
  };
})();
