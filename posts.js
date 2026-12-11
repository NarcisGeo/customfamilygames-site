/* Povești de la evenimente - draws the post list, a single post,
   and the "latest stories" strip on the Home page.
   Texts live in posts-data.js. Nothing to edit here. */
(function () {
  var POSTS = window.POSTS || [];
  var MONTHS = {
    ro: ['ianuarie', 'februarie', 'martie', 'aprilie', 'mai', 'iunie', 'iulie', 'august', 'septembrie', 'octombrie', 'noiembrie', 'decembrie'],
    en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
  };
  var TXT = {
    ro: { more: 'Citește povestea', back: '← Toate poveștile', games: 'Jocurile din această poveste', none: 'Primele povești apar în curând.', notfound: 'Povestea nu a fost găsită.', photos: 'Poze' },
    en: { more: 'Read the story', back: '← All stories', games: 'Games in this story', none: 'The first stories are coming soon.', notfound: 'Story not found.', photos: 'Photos' }
  };

  function lang() { return document.documentElement.lang === 'en' ? 'en' : 'ro'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function fmt(d, l) { var p = String(d || '').split('-'); if (p.length < 3) return ''; return Number(p[2]) + ' ' + MONTHS[l][Number(p[1]) - 1] + ' ' + p[0]; }
  function txt(post, l) { return post[l] || post.ro || {}; }
  function gameName(id, l) {
    var key = 'g_' + id.replace(/-/g, '_') + '_name';
    var G = window.GAMES_T || {};
    return (G[l] && G[l][key]) || (G.ro && G.ro[key]) || id;
  }

  function card(post, l) {
    var t = txt(post, l);
    return '<a class="plank fcard pcard reveal in" href="povesti.html?p=' + encodeURIComponent(post.slug) + '">' +
      (post.cover ? '<img src="' + esc(post.cover) + '" alt="" loading="lazy">' : '') +
      '<span class="pdate">' + esc(fmt(post.date, l)) + '</span>' +
      '<h3>' + esc(t.title) + '</h3><p>' + esc(t.excerpt) + '</p>' +
      '<span class="pmore">' + TXT[l].more + ' →</span></a>';
  }

  function renderList(el, l, max) {
    var list = max ? POSTS.slice(0, max) : POSTS;
    el.innerHTML = list.length ? list.map(function (p) { return card(p, l); }).join('') : '<p class="lead">' + TXT[l].none + '</p>';
  }

  function renderPost(el, post, l) {
    var t = txt(post, l);
    var html = '<a class="pback" href="povesti.html">' + TXT[l].back + '</a>' +
      '<p class="eyebrow">' + esc(fmt(post.date, l)) + '</p>' +
      '<h1 class="ptitle">' + esc(t.title) + '</h1>';
    var pics = (post.photos || []);
    html += '<div data-gallery>';
    if (post.cover) html += '<div class="photo pcover"><img src="' + esc(post.cover) + '" alt="' + esc(t.title) + '"></div>';
    html += '<div class="pbody">' + (t.body || []).map(function (para) { return '<p>' + esc(para) + '</p>'; }).join('') + '</div>';
    if (pics.length) {
      html += '<h2 class="psub">' + TXT[l].photos + '</h2><div class="thumbs pthumbs">' +
        pics.map(function (src, i) { return '<img src="' + esc(src) + '" alt="' + esc(t.title) + ' – ' + (i + 1) + '" loading="lazy">'; }).join('') + '</div>';
    }
    html += '</div>';
    if (post.games && post.games.length) {
      html += '<h2 class="psub">' + TXT[l].games + '</h2><div class="tags pgames">' +
        post.games.map(function (g) { return '<a href="games.html#' + esc(g) + '">' + esc(gameName(g, l)) + '</a>'; }).join('') + '</div>';
    }
    el.innerHTML = html;
    document.title = t.title + ' – Custom Family Games';
  }

  function draw() {
    var l = lang();
    var strip = document.getElementById('povestiStrip'), sec = document.getElementById('povesti');
    if (strip && sec) { if (POSTS.length) { renderList(strip, l, 3); sec.hidden = false; } else sec.hidden = true; }

    var listEl = document.getElementById('postList'), postEl = document.getElementById('postView');
    if (!listEl || !postEl) return;
    var m = /[?&]p=([^&]+)/.exec(location.search);
    var slug = m ? decodeURIComponent(m[1]) : '';
    var post = null;
    for (var i = 0; i < POSTS.length; i++) if (POSTS[i].slug === slug) post = POSTS[i];
    var head = document.getElementById('povHead');
    if (slug) {
      listEl.hidden = true; postEl.hidden = false; if (head) head.hidden = true;
      if (post) renderPost(postEl, post, l);
      else postEl.innerHTML = '<a class="pback" href="povesti.html">' + TXT[l].back + '</a><p class="lead">' + TXT[l].notfound + '</p>';
    } else {
      postEl.hidden = true; listEl.hidden = false; if (head) head.hidden = false;
      renderList(listEl, l);
    }
  }

  draw();
  /* redraw when the RO/EN button is pressed */
  var btn = document.getElementById('langBtn');
  if (btn) btn.addEventListener('click', function () { setTimeout(draw, 0); });
})();
