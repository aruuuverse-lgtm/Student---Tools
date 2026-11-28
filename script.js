/* StudentPocket shared script: theme, menu, search, and small helpers for tools.
   No external libraries. User text is only ever inserted with textContent / text nodes. */
(function () {
  'use strict';
  var SP = (window.SP = {});
  var root = document.documentElement.getAttribute('data-root') || '';

  /* ---------- DOM helpers ---------- */
  SP.$ = function (s, r) { return (r || document).querySelector(s); };
  SP.$$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  SP.h = function (tag, attrs) {
    var e = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === 'class') e.className = v;
        else if (k === 'text') e.textContent = v;
        else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'hidden') e[k] = v;
        else if (k.slice(0, 2) === 'on') e.addEventListener(k.slice(2), v);
        else e.setAttribute(k, v === true ? '' : v);
      });
    }
    var kids = Array.prototype.slice.call(arguments, 2);
    (function add(list) {
      list.forEach(function (c) {
        if (c == null || c === false) return;
        if (Array.isArray(c)) return add(c);
        e.appendChild(c.nodeType ? c : document.createTextNode(String(c)));
      });
    })(kids);
    return e;
  };
  SP.clear = function (n) { while (n.firstChild) n.removeChild(n.firstChild); };
  SP.field = function (label, input, cls) {
    return SP.h('label', { class: 'f' + (cls ? ' ' + cls : '') }, SP.h('span', { text: label }), input);
  };
  SP.uid = function () { return Math.random().toString(36).slice(2, 10); };

  /* ---------- Numbers ---------- */
  SP.num = function (v) {
    if (v == null) return NaN;
    var s = String(v).trim();
    if (s === '') return NaN;
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  };
  SP.fmt = function (n, d) {
    if (typeof n !== 'number' || !isFinite(n)) return '–';
    d = d == null ? 2 : d;
    var p = Math.pow(10, d);
    return String(Math.round((n + Number.EPSILON) * p) / p);
  };

  /* ---------- Messages ---------- */
  SP.err = function (el, msg) { el.textContent = msg; el.hidden = false; };
  SP.noErr = function (el) { el.textContent = ''; el.hidden = true; };
  SP.result = function (el, big, label, extra, cls) {
    SP.clear(el);
    el.className = 'result' + (cls ? ' ' + cls : '');
    el.hidden = false;
    if (label) el.appendChild(SP.h('div', { class: 'lbl', text: label }));
    if (big != null) el.appendChild(SP.h('div', { class: 'big', text: big }));
    (extra || []).forEach(function (n) { if (n) el.appendChild(n); });
  };
  SP.kv = function (pairs) {
    return SP.h('div', { class: 'kv' }, pairs.map(function (p) {
      return SP.h('div', null, SP.h('b', { text: p[1] }), SP.h('span', { text: p[0] }));
    }));
  };

  /* ---------- Local storage (safe wrappers, namespaced) ---------- */
  SP.store = {
    get: function (k, d) { try { var v = localStorage.getItem('sp:' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('sp:' + k, JSON.stringify(v)); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem('sp:' + k); } catch (e) {} }
  };

  /* ---------- Theme ---------- */
  function applyTheme(t) {
    document.documentElement.setAttribute('data-theme', t);
    var b = SP.$('.theme-btn');
    if (b) b.setAttribute('aria-pressed', t === 'dark' ? 'true' : 'false');
  }
  var themeBtn = SP.$('.theme-btn');
  if (themeBtn) {
    applyTheme(document.documentElement.getAttribute('data-theme') || 'light');
    themeBtn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      try { localStorage.setItem('sp-theme', next); } catch (e) {}
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuBtn = SP.$('.menu-btn'), nav = SP.$('#site-nav');
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.focus();
      }
    });
  }

  /* ---------- Search over the tool index ---------- */
  SP.search = function (q) {
    var toks = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!toks.length) return [];
    return (window.SP_TOOLS || []).filter(function (t) {
      var hay = (t.name + ' ' + t.desc + ' ' + t.kw).toLowerCase();
      return toks.every(function (k) { return hay.indexOf(k) !== -1; });
    });
  };
  function attachSearch(input) {
    var list = input.parentNode.querySelector('.search-results');
    if (!list) return;
    function render() {
      SP.clear(list);
      var q = input.value.trim();
      if (!q) { list.hidden = true; return; }
      var res = SP.search(q);
      if (!res.length) list.appendChild(SP.h('li', { class: 'none', text: 'No tools match “' + q + '”.' }));
      res.slice(0, 8).forEach(function (t) {
        list.appendChild(SP.h('li', null, SP.h('a', { href: root + t.slug + '.html' },
          t.name, SP.h('small', { text: t.desc }))));
      });
      list.hidden = false;
    }
    input.addEventListener('input', render);
    input.addEventListener('focus', render);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        var a = list.querySelector('a');
        if (a) window.location.href = a.getAttribute('href');
      } else if (e.key === 'Escape') { list.hidden = true; }
      else if (e.key === 'ArrowDown') { var a2 = list.querySelector('a'); if (a2) { e.preventDefault(); a2.focus(); } }
    });
    list.addEventListener('keydown', function (e) {
      var links = SP.$$('a', list), i = links.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
      if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? links[i - 1] : input).focus(); }
      if (e.key === 'Escape') { list.hidden = true; input.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (!input.parentNode.contains(e.target)) list.hidden = true;
    });
  }
  SP.$$('[data-search]').forEach(attachSearch);

  /* ---------- Shared beep (used by Pomodoro) ---------- */
  SP.audio = {
    ctx: null,
    unlock: function () {
      try {
        var C = window.AudioContext || window.webkitAudioContext;
        if (!C) return;
        if (!this.ctx) this.ctx = new C();
        if (this.ctx.state === 'suspended') this.ctx.resume();
      } catch (e) {}
    },
    beep: function (vol) {
      try {
        this.unlock();
        var c = this.ctx; if (!c) return;
        [0, 0.28, 0.56].forEach(function (t) {
          var o = c.createOscillator(), g = c.createGain();
          o.type = 'sine'; o.frequency.value = 880; g.gain.value = vol;
          o.connect(g); g.connect(c.destination);
          o.start(c.currentTime + t); o.stop(c.currentTime + t + 0.16);
        });
      } catch (e) {}
    }
  };
})();
