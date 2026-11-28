(function () {
  'use strict';
  var h = SP.h, $ = SP.$, list = $('#list'), err = $('#err');
  var exams = SP.store.get('exams', []);
  if (!Array.isArray(exams)) exams = [];
  var live = []; // {el, at}

  function save() { SP.store.set('exams', exams); }
  function pad(n) { return String(n).padStart(2, '0'); }
  function parse(s) { var d = new Date(s); return isNaN(d.getTime()) ? null : d; }

  function render() {
    SP.clear(list); live = [];
    exams.sort(function (a, b) { return a.at < b.at ? -1 : 1; });
    $('#clear').hidden = !exams.length;
    if (!exams.length) { list.appendChild(h('li', { class: 'empty', text: 'No exams yet. Add one above to start a live countdown.' })); return; }
    exams.forEach(function (x) {
      var d = parse(x.at); if (!d) return;
      var cd = h('div', { class: 'big-cd', 'aria-live': 'off' });
      live.push({ el: cd, at: d.getTime() });
      list.appendChild(h('li', null,
        h('div', { class: 'top' }, h('div', null, h('div', { class: 'title', text: x.name }), h('div', { class: 'meta', text: d.toLocaleString([], { dateStyle: 'full', timeStyle: 'short' }) })),
          h('button', { type: 'button', class: 'btn btn-ghost btn-sm btn-danger', 'aria-label': 'Delete exam ' + x.name, onclick: function () { exams = exams.filter(function (e) { return e.id !== x.id; }); save(); render(); } }, 'Delete')),
        cd));
    });
    tick();
  }
  function tick() {
    var now = Date.now();
    live.forEach(function (l) {
      var diff = l.at - now;
      if (diff <= 0) { l.el.textContent = 'The exam time has passed.'; l.el.className = 'meta'; return; }
      var s = Math.floor(diff / 1000), d = Math.floor(s / 86400), hh = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), ss = s % 60;
      l.el.textContent = d + ' days  ' + pad(hh) + ' h  ' + pad(m) + ' m  ' + pad(ss) + ' s';
      l.el.className = 'pick';
    });
  }

  $('#cd-form').addEventListener('submit', function (e) {
    e.preventDefault(); SP.noErr(err);
    var name = $('#name').value.trim(), at = $('#at').value;
    if (!name) return SP.err(err, 'Enter an exam name.');
    if (!at || !parse(at)) return SP.err(err, 'Choose the exam date and time.');
    if (exams.length >= 50) return SP.err(err, 'You can keep up to 50 exams. Delete one first.');
    exams.push({ id: SP.uid(), name: name.slice(0, 80), at: at }); save(); render();
    $('#name').value = ''; $('#at').value = ''; $('#name').focus();
  });
  $('#clear').addEventListener('click', function () {
    if (window.confirm('Delete all saved exams from this device?')) { exams = []; SP.store.del('exams'); render(); }
  });
  render(); setInterval(tick, 1000);
})();
