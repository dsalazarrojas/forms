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

export default {
  async fetch(request) {
    return handleRequest(request);
  }
};

async function handleRequest(request) {
  const url = new URL(request.url);
  if (request.method === 'POST' && url.pathname === '/submit') {
    return handleSubmit(request);
  }

  if (request.method === 'GET' && url.pathname === '/form.yaml') {
    return new Response(YAML_SOURCE, {
      headers: {
        'content-type': 'text/yaml; charset=UTF-8',
        'cache-control': 'no-store'
      }
    });
  }

  return new Response(renderPage(), {
    headers: {
      'content-type': 'text/html; charset=UTF-8',
      'cache-control': 'no-store'
    }
  });
}

async function handleSubmit(request) {
  const formData = await request.formData();
  const entries = {};

  for (const [key, value] of formData.entries()) {
    if (entries[key] === undefined) {
      entries[key] = value;
    } else if (Array.isArray(entries[key])) {
      entries[key].push(value);
    } else {
      entries[key] = [entries[key], value];
    }
  }

  // Dispatch webhooks (GIC Pro feature — webhooks injected at deploy time)
  await dispatchWebhooks(entries, request);

  return new Response(renderThankYou(entries), {
    headers: {
      'content-type': 'text/html; charset=UTF-8',
      'cache-control': 'no-store'
    }
  });
}

// ─── Webhook dispatch ─────────────────────────────────────────────────────────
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
  return template(
    'Survey',
    actionPanel('YAML source', '<p class="muted">This deployment was generated from the graphical editor and includes a shareable YAML source endpoint.</p><a class="secondary-button" href="/form.yaml">Download YAML</a>') +
      actionPanel('Questionnaire', '<form action="/submit" method="post" class="survey-form">' + fields + '<button class="primary-button" type="submit">Submit</button></form>')
  );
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
    const value = Array.isArray(rawValue) ? rawValue.join(', ') : String(rawValue || '');
    return '<tr><th>' + escapeHtml(key) + '</th><td>' + escapeHtml(value) + '</td></tr>';
  }).join('');

  return template(
    'Submission received',
    actionPanel('Thank you', '<p class="muted">This lightweight Cloudflare deployment confirms the response in-browser and keeps the questionnaire self-contained.</p><table><tbody>' + rows + '</tbody></table><div class="button-row"><a class="secondary-button" href="/">Back to survey</a><a class="secondary-button" href="/form.yaml">Download YAML</a></div>')
  );
}

function actionPanel(title, body) {
  return '<div class="panel"><h2>' + title + '</h2>' + body + '</div>';
}

function template(title, body) {
  return '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + escapeHtml(SURVEY.title || title) + '</title><style>' + styles() + '</style></head><body><main class="page"><header class="hero"><p class="eyebrow">Cloudflare deployment</p><h1>' + escapeHtml(SURVEY.title || title) + '</h1><p class="muted">Generated from forms.gic.mx using the PRD-aligned graphical editor.</p></header>' + body + '</main><script>' + GIC_EXPR_SCRIPT + '</script><script>' + behaviorScript() + '</script></body></html>';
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
  return "(function(){var form=document.querySelector('.survey-form');var questions=SURVEY.questions||[];var asts={};var downstream={};var deps={};var engine=globalThis.GICExpr;if(!form||!engine){return;}questions.forEach(function(q,i){var name=String(q.name||'question_'+(i+1));['visible_when','calculate'].forEach(function(property){if(!q[property]){return;}try{var ast=engine.compile(String(q[property]));asts[name+':'+property]=ast;(deps[name]||(deps[name]=[]));engine.dependencies(ast).forEach(function(dep){if(deps[name].indexOf(dep)<0){deps[name].push(dep);}(downstream[dep]||(downstream[dep]=[])).push(name);});}catch(_){}});});function controls(i){return Array.prototype.slice.call(form.querySelectorAll('[data-question-index=\\\"'+i+'\\\"]'));}function answers(){var out={};questions.forEach(function(q,i){var c=controls(i), boxes=c.filter(function(x){return x.type==='checkbox';}), name=String(q.name||'question_'+(i+1));out[name]=boxes.length?boxes.filter(function(x){return x.checked;}).map(function(x){return x.value;}):(c[0]?c[0].value||'':'');});return out;}function pipe(a){form.querySelectorAll('[data-smart-label],[data-smart-hint]').forEach(function(el){var section=el.closest('[data-smart-section]'), key=el.hasAttribute('data-smart-label')?'labelTemplate':'hintTemplate', template=section&&section.dataset[key]||el.textContent;el.textContent=template.replace(/\\$\\{([A-Za-z_][A-Za-z0-9_]*)\\}/g,function(_,n){var v=a[n];return Array.isArray(v)?v.join(', '):v==null?'':String(v);});});}function run(changed){var a=answers(), affected={};var todo=changed?[changed]:questions.map(function(q,i){return String(q.name||'question_'+(i+1));});while(todo.length){var n=todo.shift();(downstream[n]||[]).forEach(function(next){if(!affected[next]){affected[next]=true;todo.push(next);}});}if(!changed){questions.forEach(function(q,i){affected[String(q.name||'question_'+(i+1))]=true;});}var pending=Object.keys(affected);while(pending.length){var pos=pending.findIndex(function(n){return !(deps[n]||[]).some(function(d){return pending.indexOf(d)>=0;});});if(pos<0){break;}var name=pending.splice(pos,1)[0],q=questions.find(function(item,i){return String(item.name||'question_'+(i+1))===name;});if(!q){continue;}var i=questions.indexOf(q),c=controls(i),section=form.querySelector('[data-smart-section][data-question-index=\\\"'+i+'\\\"]');if(asts[name+':calculate']&&c[0]){var value=engine.evaluate(asts[name+':calculate'],a);c[0].value=value==null?'':String(value);a[name]=value;}if(section){var visible=!asts[name+':visible_when']||!!engine.evaluate(asts[name+':visible_when'],a);section.hidden=!visible;c.forEach(function(x){if(q.required&&visible){x.setAttribute('required','required');}else{x.removeAttribute('required');}});}}pipe(a);}form.addEventListener('input',function(e){var q=questions[Number(e.target.dataset.questionIndex)];run(q&&String(q.name||''));});form.addEventListener('change',function(e){var q=questions[Number(e.target.dataset.questionIndex)];run(q&&String(q.name||''));});form.addEventListener('submit',function(e){e.preventDefault();form.querySelectorAll('[data-smart-section][hidden] input,[data-smart-section][hidden] select,[data-smart-section][hidden] textarea').forEach(function(x){x.disabled=true;});});document.addEventListener('click',function(event){var button=event.target.closest('[data-trigger-toggle]');if(!button){return;}var section=button.closest('section');if(section){section.classList.toggle('triggered');}});run('');})();";
}
`;
  }

  window.GICCloudflareWorker = {
    createWorkerScript
  };
})();
