/*
 * Google Tag Manager with Google Consent Mode v2.
 * Analytics and ads storage are denied by default; GTM still loads, but Google
 * tags only set cookies once the visitor accepts. The choice is kept in
 * localStorage and can be changed from the "Cookies" link in the footer.
 */
(function () {
  var GTM_ID = 'GTM-T3K6RCQN';
  var KEY = 'droptotv-consent'; // "granted" | "denied"

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = window.gtag || gtag;

  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}

  function state(granted) {
    var v = granted ? 'granted' : 'denied';
    return { analytics_storage: v, ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' };
  }

  // Defaults must be set before GTM loads.
  var defaults = state(false);
  defaults.wait_for_update = 500;
  gtag('consent', 'default', defaults);
  if (stored === 'granted') gtag('consent', 'update', state(true));

  // Standard GTM loader.
  window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
  document.head.appendChild(s);

  var fr = (document.documentElement.lang || '').toLowerCase().indexOf('fr') === 0;
  var t = fr ? {
    text: 'Nous utilisons Google Analytics pour mesurer l’audience du site, uniquement si vous l’acceptez. Aucune publicité.',
    accept: 'Accepter',
    deny: 'Refuser',
    label: 'Consentement aux cookies'
  } : {
    text: 'We use Google Analytics to understand how the site is used, only if you agree. No ads.',
    accept: 'Accept',
    deny: 'Decline',
    label: 'Cookie consent'
  };

  function save(granted) {
    try { localStorage.setItem(KEY, granted ? 'granted' : 'denied'); } catch (e) {}
    gtag('consent', 'update', state(granted));
    if (granted) window.dataLayer.push({ event: 'consent_granted' });
  }

  function showBanner() {
    if (document.getElementById('consent')) return;
    var box = document.createElement('div');
    box.id = 'consent';
    box.className = 'consent';
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', t.label);
    var p = document.createElement('p');
    p.textContent = t.text;
    var actions = document.createElement('div');
    actions.className = 'consent-actions';
    [[t.deny, false, 'btn btn-ghost'], [t.accept, true, 'btn btn-primary']].forEach(function (b) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = b[2];
      btn.textContent = b[0];
      btn.addEventListener('click', function () { save(b[1]); box.remove(); });
      actions.appendChild(btn);
    });
    box.appendChild(p);
    box.appendChild(actions);
    document.body.appendChild(box);
  }

  function init() {
    var link = document.getElementById('consent-settings');
    if (link) link.addEventListener('click', function (e) { e.preventDefault(); showBanner(); });
    if (stored !== 'granted' && stored !== 'denied') showBanner();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
