/**
 * GIC Forms monetization flags (client side).
 *
 * Everything is FREE by default. The paywall code (Stripe checkout, upgrade
 * modal, Pro JWT, limits) stays in the codebase behind these flags.
 *
 * Override from HTML BEFORE this script loads:
 *   <script>window.GIC_MONETIZATION = { enabled: true };</script>            // all paywalls on
 *   <script>window.GIC_MONETIZATION = { my_forms_limit: true };</script>      // only one feature on
 *
 * Semantics: a feature flag set to true/false is explicit. A flag left null
 * inherits the master switch `enabled`. `ai_cost_guard` is independent of the
 * master switch (AI costs real money per call).
 *
 * Features: my_forms_limit, sm_import_limit, connector_imports, webhooks,
 * api_keys, pricing_ui (nav links, Subscribe buttons, pitch copy, upgrade modal
 * entry points, plan badges), ai_paywall (show the paid upgrade modal when free
 * AI credits run out, instead of the bring-your-own-key prompt).
 * Keep in sync with the worker env vars (MONETIZATION_*), see formsPrivate.
 */
(function () {
  'use strict';
  var DEFAULTS = {
    enabled: false,
    my_forms_limit: null,
    sm_import_limit: null,
    connector_imports: null,
    webhooks: null,
    api_keys: null,
    pricing_ui: null,
    ai_paywall: null,
    ai_cost_guard: true
  };
  var cfg = {};
  var k;
  for (k in DEFAULTS) cfg[k] = DEFAULTS[k];
  var override = window.GIC_MONETIZATION;
  if (override && typeof override === 'object') {
    for (k in override) if (Object.prototype.hasOwnProperty.call(override, k)) cfg[k] = override[k];
  }

  function isOn(feature) {
    if (feature === 'ai_cost_guard') return cfg.ai_cost_guard !== false;
    var v = cfg[feature];
    if (v === true || v === false) return v;
    return cfg.enabled === true;
  }

  window.GICMonetization = {
    config: cfg,
    isOn: isOn,
    isGated: isOn,
    pricingUi: function () { return isOn('pricing_ui'); }
  };

  // Hide every element marked class="gic-pricing-ui" unless pricing_ui is on.
  // The old markup stays in the page and is simply revealed when the flag is on.
  var root = document.documentElement;
  root.setAttribute('data-pricing-ui', isOn('pricing_ui') ? 'on' : 'off');
  var style = document.createElement('style');
  style.textContent =
    'html[data-pricing-ui="off"] .gic-pricing-ui{display:none !important}' +
    'html[data-pricing-ui="on"] .gic-pricing-off{display:none !important}';
  (document.head || root).appendChild(style);
})();
