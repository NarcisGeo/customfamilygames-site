/* Quote form: validates, then posts to send.php */
(function () {
  var form = document.getElementById('quoteForm');
  if (!form) return;
  var msg = document.getElementById('qMsg'), btn = document.getElementById('qBtn');
  var t = function (k) { return (window.cfgT && window.cfgT(k)) || ''; };

  /* event date typed as zz/ll/aaaa (same on every device): slashes added while typing */
  var dt = document.getElementById('q-date');
  if (dt) dt.addEventListener('input', function () {
    var d = dt.value.replace(/\D/g, '').slice(0, 8), o = d.slice(0, 2);
    if (d.length > 2) o += '/' + d.slice(2, 4);
    if (d.length > 4) o += '/' + d.slice(4);
    dt.value = o;
  });
  function validDate(v) {
    var m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v); if (!m) return false;
    var x = new Date(+m[3], +m[2] - 1, +m[1]), today = new Date(); today.setHours(0, 0, 0, 0);
    return x.getDate() === +m[1] && x.getMonth() === +m[2] - 1 && x >= today;
  }

  /* pre-fill the details when coming from a game ("Cere o ofertă" on a game) */
  try {
    var qs = new URLSearchParams(location.search), joc = qs.get('joc');
    if (qs.get('promo') === 'rezerva2027') document.getElementById('q-details').value = t('q_promo');
    if (joc) {
      var ta = document.getElementById('q-details');
      ta.value += t('q_interest') + joc + '\n';
    }
  } catch (e) {}

  function show(text, bad) {
    msg.textContent = text; msg.hidden = !text; msg.className = 'qmsg' + (bad ? ' bad' : '');
  }
  function validContact(v) {
    v = v.trim();
    if (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return true;
    return v.replace(/\D/g, '').length >= 7 && /^[+\d\s().-]+$/.test(v);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements, ok = true;
    ['name', 'address', 'contact', 'details'].forEach(function (n) {
      var el = f[n]; var bad = !el.value.trim(); el.classList.toggle('err', bad); if (bad) ok = false;
    });
    if (!ok) { show(t('q_req'), true); return; }
    if (!validContact(f.contact.value)) { f.contact.classList.add('err'); show(t('q_bad_contact'), true); return; }
    if (dt && dt.value.trim() && !validDate(dt.value.trim())) { dt.classList.add('err'); show(t('q_bad_date'), true); return; }
    if (dt) dt.classList.remove('err');
    show('');
    btn.disabled = true; var old = btn.textContent; btn.textContent = t('q_sending');
    var body = new URLSearchParams(new FormData(form));
    body.append('lang', document.documentElement.lang || 'ro');
    fetch('send.php', { method: 'POST', body: body, headers: { 'Accept': 'application/json' } })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (!j || !j.ok) throw new Error('fail');
        form.hidden = true; document.getElementById('qDone').hidden = false; try { window.dispatchEvent(new CustomEvent('cfg-quote-sent', { detail: { source: (form.elements.source && form.elements.source.value) || 'nespecificat' } })); } catch (e) {}
        window.scrollTo({ top: 0, behavior: 'smooth' });
      })
      .catch(function () { show(t('q_err'), true); btn.disabled = false; btn.textContent = old; });
  });
})();
