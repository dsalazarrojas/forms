(function () {
  'use strict';

  // Cloudflare Web Analytics (cookieless, no personal data, no consent banner).
  // TODO(owner): paste the forms.gic.mx site token from the Cloudflare
  // dashboard (Web Analytics -> forms.gic.mx -> Manage site) below.
  // Until then this file intentionally loads nothing.
  var CF_WEB_ANALYTICS_TOKEN = 'REPLACE_WITH_CLOUDFLARE_WEB_ANALYTICS_TOKEN';

  if (!CF_WEB_ANALYTICS_TOKEN || CF_WEB_ANALYTICS_TOKEN.indexOf('REPLACE_WITH_') === 0) {
    return;
  }

  var script = document.createElement('script');
  script.defer = true;
  script.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  script.setAttribute('data-cf-beacon', JSON.stringify({ token: CF_WEB_ANALYTICS_TOKEN }));
  document.head.appendChild(script);
})();
