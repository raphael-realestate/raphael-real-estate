// Small fixes for the self-hosted Sienna accessibility button.
(function () {
  var KEEP = ['en', 'el', 'fr', 'he'];
  function btn() { return document.querySelector('.asw-menu-btn'); }
  function menu() { return document.querySelector('.asw-menu'); }
  function isOpen() {
    var c = document.querySelector('.asw-menu-close'); if (!c) return false;
    var r = c.getBoundingClientRect(); if (!r.width || !r.height) return false;
    var el = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!el && (el === c || c.contains(el));
  }
  function tidy() {
    var b = btn(); if (!b) return;
    if (b.hasAttribute('href')) { b.removeAttribute('href'); b.removeAttribute('target'); }
    b.setAttribute('tabindex', '0');
    b.setAttribute('aria-expanded', isOpen() ? 'true' : 'false');
    var sel = document.getElementById('asw-language');
    if (sel) Array.prototype.slice.call(sel.options).forEach(function (o) { if (KEEP.indexOf(o.value) < 0) o.remove(); });
    var mn = menu(); if (mn && mn.parentElement && mn.parentElement.style.display === '') mn.parentElement.style.display = 'block';
    document.querySelectorAll('.asw-btn[data-key="pdf-reader"]').forEach(function (x) { x.remove(); });
    var cb = document.getElementById('consent'); b.style.setProperty('--asw-bottom', (cb && !cb.hidden) ? '120px' : '20px');
    var st2 = document.getElementById('asw-statement-link'); if (st2) st2.remove();
    document.querySelectorAll('.asw-menu-title').forEach(function (a) { if (a.tagName === 'A') { a.removeAttribute('href'); a.removeAttribute('target'); } });
  }
  function start() {
    tidy();
    var st = document.getElementById('asw-statement-link'); if (st) st.remove();
    new MutationObserver(tidy).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
    document.addEventListener('keydown', function (e) {
      if ((e.key === 'Enter' || e.key === ' ') && document.activeElement === btn()) {
        e.preventDefault(); btn().click();
        setTimeout(function () { var c = document.querySelector('.asw-menu-close'); if (c && isOpen()) c.focus(); }, 200);
      } else if (e.key === 'Escape' && isOpen()) {
        document.querySelector('.asw-menu-close').click();
        setTimeout(function () { if (btn()) btn().focus(); }, 50);
      }
    });
  }
  if (document.readyState === 'complete') setTimeout(start, 300); else window.addEventListener('load', function () { setTimeout(start, 300); });
})();
