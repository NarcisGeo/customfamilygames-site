/* Custom Family Games - analytics (Google Analytics 4) with cookie consent.
   Nothing is loaded or stored until the visitor presses "Accept".
   Set the Measurement ID in config.js (GA_ID: 'G-XXXXXXXXXX'). Empty = analytics off, no banner. */
(function () {
  var ID = (window.CONFIG && CONFIG.GA_ID) || '';
  if (!ID) return;
  var KEY = 'cfg-consent';
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function lang() { try { return localStorage.getItem('cfg-lang') === 'en' ? 'en' : 'ro'; } catch (e) { return 'ro'; } }
  var TX = {
    ro: { t: 'Folosim Google Analytics (cookie-uri) ca să vedem câți oameni vizitează site-ul și ce pagini sunt citite. Nu folosim cookie-uri de reclamă.', a: 'Accept', r: 'Refuz', m: 'Detalii', s: 'Setări cookie' },
    en: { t: 'We use Google Analytics (cookies) to see how many people visit the site and which pages are read. We do not use advertising cookies.', a: 'Accept', r: 'Decline', m: 'Details', s: 'Cookie settings' }
  };
  var loaded = false;
  function load() {
    if (loaded) return; loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('js', new Date());
    gtag('config', ID, { anonymize_ip: true });
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ID);
    document.head.appendChild(s);
  }
  function ev(name, params) { if (loaded && window.gtag) gtag('event', name, params || {}); }

  var bar;
  function css() {
    var st = document.createElement('style');
    st.textContent = '.cc{position:fixed;left:12px;right:12px;bottom:12px;z-index:900;max-width:760px;margin:0 auto;background:#fff;color:#16422a;border:2px solid #7fd18f;border-radius:16px;box-shadow:0 8px 30px rgba(0,0,0,.2);padding:1rem 1.2rem;display:flex;flex-wrap:wrap;gap:.7rem 1rem;align-items:center;font-size:.95rem}' +
      '.cc p{flex:1 1 320px;margin:0}.cc a{color:#c8742c}.cc .b{display:flex;gap:.6rem}' +
      '.cc button{font:inherit;font-weight:700;border-radius:999px;padding:.55rem 1.2rem;cursor:pointer;border:2px solid #16422a;background:#fff;color:#16422a}' +
      '.cc button.y{background:#ff8a2a;border-color:#ff8a2a;color:#fff}.cc-set{background:none;border:0;color:inherit;text-decoration:underline;cursor:pointer;font:inherit;padding:0}';
    document.head.appendChild(st);
  }
  function show() {
    if (bar) bar.remove();
    var x = TX[lang()];
    bar = document.createElement('div'); bar.className = 'cc'; bar.setAttribute('role', 'dialog'); bar.setAttribute('aria-label', 'Cookies');
    bar.innerHTML = '<p>' + x.t + ' <a href="confidentialitate.html">' + x.m + '</a></p><div class="b"><button type="button" class="n">' + x.r + '</button><button type="button" class="y">' + x.a + '</button></div>';
    bar.querySelector('.y').onclick = function () { set('yes'); bar.remove(); load(); };
    bar.querySelector('.n').onclick = function () { set('no'); bar.remove(); };
    document.body.appendChild(bar);
  }
  css();
  var c = get();
  if (c === 'yes') load(); else if (c !== 'no') show();

  /* "Cookie settings" link in the footer */
  var row = document.querySelector('footer .legal-links:last-child');
  if (row) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'cc-set'; b.textContent = TX[lang()].s;
    b.onclick = show; row.appendChild(b);
  }

  /* events */
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a'); if (!a) return;
    var h = a.getAttribute('href') || '';
    if (a.classList.contains('quote-btn')) ev('quote_click', { page: location.pathname });
    else if (a.classList.contains('wa-btn') || a.classList.contains('f-wa') || h.indexOf('wa.me') > -1) ev('whatsapp_click', { page: location.pathname });
    else if (h.indexOf('tel:') === 0) ev('phone_click', { page: location.pathname });
    else if (h.indexOf('mailto:') === 0) ev('email_click', { page: location.pathname });
    else if (/facebook\.com|instagram\.com|tiktok\.com/.test(h)) ev('social_click', { network: (h.match(/facebook|instagram|tiktok/) || [''])[0] });
    else if (/^inchiriere-/.test(h)) ev('view_game', { game: h.replace(/^inchiriere-|\.html.*$/g, '') });
  }, true);
  window.addEventListener('cfg-quote-sent', function (e) { ev('generate_lead', { form: 'quote', lead_source: (e && e.detail && e.detail.source) || 'nespecificat' }); });
})();
