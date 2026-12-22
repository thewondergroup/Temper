/* New Year's Eve 2026 popup and clean-up.
   One file, loaded on every page: <script src="assets/nye-popup.js" defer></script>

   - Shows a New Year's Eve popup once to each visitor, 2.5 seconds after the page loads.
     After it is closed it stays away for 3 days.
   - Never shows on the New Year's Eve page itself.
   - Stops by itself at midnight after 31 December 2026. From then it also removes every
     element marked data-nye (the links and tiles that point to the page), so nothing
     about New Year's Eve is left on the site on 1 January.
   - To preview it at any time, add ?nye=1 to any page address. */
(function () {
  var ENDS = Date.UTC(2027, 0, 1, 0, 0, 0);            // 00:00 on 1 Jan 2027, London time
  var KEY = 'temper_nye_2026_closed';
  var SNOOZE = 3 * 24 * 60 * 60 * 1000;                 // 3 days
  var BOOK = 'https://www.opentable.co.uk/r/temper-soho-reservations-london?restref=401976';
  var ROOT = (document.currentScript && document.currentScript.src || '').replace(/assets\/nye-popup\.js.*$/, '');
  var force = /[?&]nye=1\b/.test(location.search);
  var over = Date.now() >= ENDS;

  function ready(fn) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn);
    else fn();
  }

  // After New Year's Eve: take the links and tiles away and restore the layouts.
  if (over) {
    ready(function () {
      document.querySelectorAll('[data-nye]').forEach(function (el) { el.remove(); });
      document.querySelectorAll('[data-nye-after-add]').forEach(function (el) {
        el.classList.add(el.getAttribute('data-nye-after-add'));
      });
    });
    if (!force) return;
  }

  if (/\/new-years-eve(\.html)?\/?$/.test(location.pathname)) return;

  if (!force) {
    try {
      var closed = Number(localStorage.getItem(KEY) || 0);
      if (closed && Date.now() - closed < SNOOZE) return;
    } catch (e) {}
  }

  function track(action) {
    if (window.dataLayer) window.dataLayer.push({ event: 'nye_popup', nye_action: action });
  }

  var css =
    '.nyepop{position:fixed;inset:0;z-index:68;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(11,10,12,.78);opacity:0;transition:opacity .35s ease;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)}' +
    '.nyepop.on{opacity:1}' +
    '.nyepop__card{position:relative;width:100%;max-width:440px;max-height:100%;overflow:auto;background:#141216;color:#f5ede0;border:1px solid #d94a1c;box-shadow:0 30px 80px rgba(0,0,0,.6);transform:translateY(14px);transition:transform .35s ease;text-align:left}' +
    '.nyepop.on .nyepop__card{transform:none}' +
    '.nyepop__img{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;object-position:center 55%}' +
    '.nyepop__in{padding:26px 28px 28px}' +
    '.nyepop__k{font:500 10px/1 Inter,system-ui,sans-serif;letter-spacing:.28em;text-transform:uppercase;color:#f5ede0;opacity:.75;margin:0 0 14px}' +
    '.nyepop__t{font:700 46px/.95 "Playfair Display",Georgia,serif;letter-spacing:-.02em;margin:0 0 14px;color:#f5ede0}' +
    '.nyepop__t em{font-style:italic;font-weight:400;color:#d94a1c}' +
    '.nyepop__p{font:400 15px/1.6 Inter,system-ui,sans-serif;color:rgba(245,237,224,.78);margin:0 0 22px;max-width:none}' +
    '.nyepop__p b{color:#f5ede0;font-weight:600}' +
    '.nyepop__b{display:flex;flex-wrap:wrap;gap:10px}' +
    '.nyepop__b a{flex:1 1 150px;text-align:center;padding:16px 14px;font:600 11px/1 Inter,system-ui,sans-serif;letter-spacing:.18em;text-transform:uppercase;border:1px solid #d94a1c;color:#f5ede0;text-decoration:none;transition:background .2s,color .2s}' +
    '.nyepop__b a.fill{background:#d94a1c;color:#0b0a0c}' +
    '.nyepop__b a:hover{background:#ff6a2c;border-color:#ff6a2c;color:#0b0a0c}' +
    '.nyepop__x{position:absolute;top:10px;right:10px;width:38px;height:38px;border:0;border-radius:50%;background:rgba(11,10,12,.72);color:#f5ede0;font:400 20px/1 Inter,system-ui,sans-serif;cursor:pointer}' +
    '.nyepop__x:hover{background:#d94a1c;color:#0b0a0c}' +
    '@media(max-width:480px){.nyepop{padding:14px}.nyepop__img{aspect-ratio:2/1}.nyepop__t{font-size:36px;margin-bottom:10px}.nyepop__in{padding:20px 20px 20px}.nyepop__p{font-size:14px;margin-bottom:18px}.nyepop__b a{flex:1 1 120px;padding:15px 8px;letter-spacing:.14em}}' +
    '@media(prefers-reduced-motion:reduce){.nyepop,.nyepop__card{transition:none}}';

  function show() {
    if (document.querySelector('.nyepop')) return;
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var el = document.createElement('div');
    el.className = 'nyepop';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.setAttribute('aria-label', "New Year's Eve at temper Soho");
    el.innerHTML =
      '<div class="nyepop__card">' +
      '<button type="button" class="nyepop__x" aria-label="Close">×</button>' +
      '<img class="nyepop__img" src="' + ROOT + 'assets/steak-champagne.jpg" alt="Two flutes of Champagne in front of sliced steak at temper" />' +
      '<div class="nyepop__in">' +
      '<p class="nyepop__k">Thursday 31 December · Soho</p>' +
      '<p class="nyepop__t">New Year’s <em>Eve.</em></p>' +
      '<p class="nyepop__p">Champagne on arrival, 60-day-aged sirloin and chargrilled jumbo lobster, a cocktail to finish. <b>£135 a head</b>, or order à la carte.</p>' +
      '<div class="nyepop__b">' +
      '<a class="fill" data-act="book" href="' + BOOK + '" target="_blank" rel="noopener">Book now</a>' +
      '<a data-act="menu" href="' + ROOT + 'new-years-eve">See the menu</a>' +
      '</div></div></div>';

    // Leave room for the cookie bar, which sits at the bottom of the screen.
    var bar = document.getElementById('cookie');
    if (bar && bar.offsetHeight) {
      var room = bar.offsetHeight + 30;
      el.style.paddingBottom = room + 'px';
      el.firstChild.style.maxHeight = (window.innerHeight - room - 14) + 'px';
    }

    var last = document.activeElement;
    function close(action) {
      try { localStorage.setItem(KEY, String(Date.now())); } catch (e) {}
      track(action);
      el.classList.remove('on');
      document.removeEventListener('keydown', onKey);
      setTimeout(function () { el.remove(); }, 380);
      if (last && last.focus) last.focus();
    }
    function onKey(e) { if (e.key === 'Escape') close('close'); }

    el.addEventListener('click', function (e) {
      var act = e.target.getAttribute && e.target.getAttribute('data-act');
      if (act) return close(act);                       // a button: let the link open
      if (e.target === el || e.target.classList.contains('nyepop__x')) close('close');
    });
    document.addEventListener('keydown', onKey);

    document.body.appendChild(el);
    requestAnimationFrame(function () {
      el.classList.add('on');
      el.querySelector('.nyepop__x').focus();
    });
    track('shown');
  }

  ready(function () { setTimeout(show, force ? 300 : 2500); });
})();
