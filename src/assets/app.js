/* Language switching and mobile menu. No external requests, no cookies.
   The chosen language is kept in localStorage and in ?lang= on internal links. */
(function () {
  'use strict';
  var SUPPORTED = ['kk', 'ru', 'en'];
  var dict = window.I18N || {};
  var page = document.body.getAttribute('data-page') || 'home';

  function readStored() {
    try { return window.localStorage.getItem('lang'); } catch (e) { return null; }
  }
  function writeStored(lang) {
    try { window.localStorage.setItem('lang', lang); } catch (e) { /* storage blocked: URL parameter still carries the choice */ }
  }
  function fromUrl() {
    var m = /[?&]lang=(kk|ru|en)\b/.exec(window.location.search);
    return m ? m[1] : null;
  }
  function pick() {
    var l = fromUrl() || readStored();
    return SUPPORTED.indexOf(l) !== -1 ? l : 'en';
  }
  function t(lang, key) {
    var d = dict[lang] || {};
    var v = Object.prototype.hasOwnProperty.call(d, key) ? d[key] : (dict.en || {})[key];
    return typeof v === 'string' ? v : '';
  }

  function setIfText(el, attr, value) {
    if (value) { el.setAttribute(attr, value); }
  }

  function apply(lang) {
    var i, el, key, val, nodes;
    document.documentElement.setAttribute('lang', lang);

    nodes = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < nodes.length; i++) {
      el = nodes[i];
      key = el.getAttribute('data-i18n');
      // A key missing from every dictionary (e.g. an old cached i18n.js) keeps the static English text.
      if (!Object.prototype.hasOwnProperty.call(dict.en || {}, key)) { continue; }
      val = t(lang, key);
      el.textContent = val;
      el.hidden = val === '';
    }
    nodes = document.querySelectorAll('[data-optional]');
    for (i = 0; i < nodes.length; i++) {
      var inner = nodes[i].querySelector('[data-i18n]');
      nodes[i].hidden = !!inner && inner.textContent === '';
    }
    nodes = document.querySelectorAll('[data-i18n-alt]');
    for (i = 0; i < nodes.length; i++) {
      setIfText(nodes[i], 'alt', t(lang, nodes[i].getAttribute('data-i18n-alt')));
    }
    nodes = document.querySelectorAll('[data-i18n-aria-label]');
    for (i = 0; i < nodes.length; i++) {
      setIfText(nodes[i], 'aria-label', t(lang, nodes[i].getAttribute('data-i18n-aria-label')));
    }
    var desc = document.querySelector('meta[name="description"]');
    if (desc) { setIfText(desc, 'content', t(lang, 'meta.' + page)); }
    var title = t(lang, 'title.' + page);
    if (title) { document.title = title; }

    var btns = document.querySelectorAll('.langs button');
    for (i = 0; i < btns.length; i++) {
      var code = btns[i].getAttribute('data-testid').replace('lang-', '');
      btns[i].setAttribute('aria-pressed', code === lang ? 'true' : 'false');
    }
    var links = document.querySelectorAll('a[href]');
    for (i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href');
      if (/^\/?[a-z0-9_-]+\.html(\?.*)?$/i.test(href)) {
        links[i].setAttribute('href', href.replace(/\?.*$/, '') + '?lang=' + lang);
      }
    }
    var here = page === 'notfound' ? null : page;
    var navs = document.querySelectorAll('.nav a');
    for (i = 0; i < navs.length; i++) {
      if (navs[i].getAttribute('data-nav') === here) { navs[i].setAttribute('aria-current', 'page'); }
      else { navs[i].removeAttribute('aria-current'); }
    }
  }

  function setLang(lang) {
    writeStored(lang);
    apply(lang);
    if (window.history && window.history.replaceState) {
      try {
        var u = new URL(window.location.href);
        u.searchParams.set('lang', lang);
        window.history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch (e) { /* address bar left unchanged */ }
    }
  }

  function init() {
    var btns = document.querySelectorAll('.langs button');
    Array.prototype.forEach.call(btns, function (b) {
      b.addEventListener('click', function () {
        setLang(b.getAttribute('data-testid').replace('lang-', ''));
      });
    });
    var menu = document.querySelector('.menu-btn');
    var nav = document.getElementById('site-nav');
    if (menu && nav) {
      menu.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        menu.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && nav.classList.contains('open')) {
          nav.classList.remove('open');
          menu.setAttribute('aria-expanded', 'false');
          menu.focus();
        }
      });
    }
    apply(pick());
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();
