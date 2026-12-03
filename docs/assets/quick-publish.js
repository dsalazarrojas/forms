(() => {
  const el = id => document.getElementById(id);
  const keys = { tally: 'tallyToken', kobo: 'koboToken', ona: 'onaToken', formbricks: 'formbricksKey' };
  const bridge = window.GICDeployIntegrations;
  el('destination').onchange = () => {
    const dest = el('destination').value;
    el('token').value = '';
    el('token').required = dest !== 'gic';
    el('authentication').hidden = dest === 'gic';
    el('cloud').hidden = dest !== 'cloudflare';
    for (const field of ['account', 'password']) el(field).required = dest === 'cloudflare';
  };
  el('composer').onsubmit = async event => {
    event.preventDefault();
    if (el('publish').disabled) return;
    const prompt = el('prompt').value.trim();
    if (!prompt) return;
    const destination = el('destination').value;
    el('publish').disabled = true;
    el('share').hidden = el('result').hidden = true;
    el('status').textContent = 'Generating and publishing…';
    try {
      let credentials = {};
      if (destination === 'cloudflare') {
        credentials = { accountId: el('account').value.trim(), apiToken: el('token').value.trim(), password: el('password').value };
      } else if (keys[destination]) {
        credentials[keys[destination]] = el('token').value.trim();
      }
      const data = await bridge.generateAndPublish({ prompt, destination, credentials });
      const url = data.url;
      if (data.formId && data.mgmtToken) {
        const saved = JSON.parse(localStorage.getItem('gic-my-forms') || '[]');
        saved.unshift({ id: crypto.randomUUID(), savedAt: new Date().toISOString(), ...data, publishUrl: url, publishStatus: 'live' });
        localStorage.setItem('gic-my-forms', JSON.stringify(saved));
      }
      if (!url || new URL(url).protocol !== 'https:') throw new Error('The destination did not return a shareable HTTPS link.');
      el('result').href = url;
      el('result').textContent = url;
      el('share').hidden = el('result').hidden = false;
      el('status').textContent = 'Questionnaire published.';
    } catch (error) {
      el('status').textContent = error.message;
    } finally { el('publish').disabled = false; }
  };
  el('share').onclick = async () => {
    const url = el('result').href;
    try {
      if (navigator.share) await navigator.share({ url });
      else { await navigator.clipboard.writeText(url); el('status').textContent = 'Link copied.'; }
    } catch (error) { if (error.name !== 'AbortError') el('status').textContent = 'Copy the link above to share it.'; }
  };
})();
