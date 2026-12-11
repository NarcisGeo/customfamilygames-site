/* Click-to-enlarge for photos (Custom Family Games).
   Any picture inside a ".photo" box opens full screen when clicked.
   Close: click outside, the X button, or the Esc key.
   Browse: arrow buttons, keyboard arrows, or swipe on a phone. */
(function () {
  var css = '' +
    '.photo img,.gitem img,.thumbs img{cursor:zoom-in}' +
    '.lb{position:fixed;inset:0;z-index:1000;background:rgba(25,15,8,.94);display:none;align-items:center;justify-content:center;padding:3.5rem 3.5rem 4rem}' +
    '.lb.open{display:flex}' +
    '.lb img{max-width:100%;max-height:100%;object-fit:contain;border-radius:8px;box-shadow:0 10px 40px rgba(0,0,0,.5);border:4px solid #b98a55;background:#3e2716}' +
    '.lb button{position:absolute;border:0;cursor:pointer;color:#f6ecdc;background:rgba(185,138,85,.9);font-size:1.6rem;line-height:1;width:46px;height:46px;border-radius:50%;display:grid;place-items:center}' +
    '.lb button:hover{background:#c8742c}' +
    '.lb .lb-close{top:.9rem;right:.9rem}' +
    '.lb .lb-prev{left:.9rem;top:50%;transform:translateY(-50%)}' +
    '.lb .lb-next{right:.9rem;top:50%;transform:translateY(-50%)}' +
    '.lb .lb-count{position:absolute;bottom:1rem;left:0;right:0;text-align:center;color:#f6ecdc;font:600 .9rem Inter,system-ui,sans-serif;opacity:.85}' +
    '.lb.single .lb-prev,.lb.single .lb-next,.lb.single .lb-count{display:none}' +
    '@media(max-width:600px){.lb{padding:3.5rem .6rem 3.5rem}.lb .lb-prev{left:.4rem}.lb .lb-next{right:.4rem}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var box = document.createElement('div');
  box.className = 'lb';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.innerHTML = '<button class="lb-close" aria-label="Close">&times;</button>' +
    '<button class="lb-prev" aria-label="Previous">&#8249;</button>' +
    '<img alt="">' +
    '<button class="lb-next" aria-label="Next">&#8250;</button>' +
    '<div class="lb-count"></div>';
  document.body.appendChild(box);

  var big = box.querySelector('img'), count = box.querySelector('.lb-count');
  var list = [], idx = 0, lastFocus = null;

  function collect(img) {
    var g = img.closest('[data-gallery]');
    list = [].slice.call((g || document).querySelectorAll(g ? '.photo img, .thumbs img' : '.photo img, .gitem img'));
  }
  function show(i) {
    if (!list.length) return;
    idx = (i + list.length) % list.length;
    big.src = list[idx].getAttribute('data-full') || list[idx].currentSrc || list[idx].src;
    big.alt = list[idx].alt || '';
    count.textContent = (idx + 1) + ' / ' + list.length;
    box.classList.toggle('single', list.length < 2);
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    box.classList.add('open');
    document.body.style.overflow = 'hidden';
    box.querySelector('.lb-close').focus();
  }
  function close() {
    box.classList.remove('open');
    document.body.style.overflow = '';
    big.removeAttribute('src');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  document.addEventListener('click', function (e) {
    var img = e.target.closest ? e.target.closest('.photo img, .gitem img, .thumbs img') : null;
    if (!img) return;
    collect(img);
    var i = list.indexOf(img);
    if (i > -1) open(i);
  });

  box.addEventListener('click', function (e) {
    if (e.target.classList.contains('lb-prev')) show(idx - 1);
    else if (e.target.classList.contains('lb-next')) show(idx + 1);
    else if (e.target !== big) close();
  });

  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowLeft') show(idx - 1);
    else if (e.key === 'ArrowRight') show(idx + 1);
  });

  var x0 = null;
  box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(idx + (dx < 0 ? 1 : -1));
  });
})();
