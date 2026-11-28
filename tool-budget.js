(function () {
  'use strict';
  var h = SP.h, $ = SP.$, rows = $('#rows'), err = $('#err'), out = $('#out'), remember = $('#remember');
  var DEFAULTS = ['Food', 'Transport', 'Accommodation', 'Study expenses', 'Other'];
  var saved = SP.store.get('budget', null);

  function addRow(name, amt) {
    var row = h('div', { class: 'row item' },
      SP.field('Category', h('input', { type: 'text', class: 'r-name', maxlength: 40, value: name || '' }), 'wide'),
      SP.field('Amount per month', h('input', { type: 'number', class: 'r-a', inputmode: 'decimal', step: 'any', min: 0, value: amt == null ? '' : amt })),
      h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'aria-label': 'Remove this category', onclick: function () { row.remove(); calculate(); } }, 'Remove'));
    rows.appendChild(row);
  }
  function read() {
    var cats = [];
    SP.$$('.item', rows).forEach(function (it, i) {
      var as = $('.r-a', it).value, name = $('.r-name', it).value.trim();
      if (!name && as.trim() === '') return;
      cats.push({ name: name || 'Category ' + (i + 1), as: as });
    });
    return cats;
  }
  function calculate() {
    SP.noErr(err); out.hidden = true;
    var bs = $('#budget').value, budget = SP.num(bs), cats = read(), total = 0;
    if (bs.trim() === '') return;
    if (isNaN(budget) || budget <= 0) return SP.err(err, 'Enter a monthly budget greater than 0.');
    for (var i = 0; i < cats.length; i++) {
      var a = cats[i].as.trim() === '' ? 0 : SP.num(cats[i].as);
      if (isNaN(a) || a < 0) return SP.err(err, cats[i].name + ': amount must be 0 or more.');
      cats[i].a = a; total += a;
    }
    var left = budget - total, pct = (total / budget) * 100, over = left < 0;
    var table = h('div', { class: 'tablewrap' }, h('table', null,
      h('thead', null, h('tr', null, ['Category', 'Amount', '% of budget', ''].map(function (t) { return h('th', { text: t }); }))),
      h('tbody', null, cats.map(function (c) {
        var p = (c.a / budget) * 100, fill = h('div', { class: 'bar-fill' }); fill.style.width = Math.min(100, p) + '%';
        return h('tr', null, h('td', { text: c.name }), h('td', { text: SP.fmt(c.a, 2) }), h('td', { text: SP.fmt(p, 1) + '%' }), h('td', null, h('div', { class: 'bar-track' }, fill)));
      }))));
    SP.result(out, (over ? '−' : '') + SP.fmt(Math.abs(left), 2), over ? 'Over budget by' : 'Remaining balance', [
      SP.kv([['Monthly budget', SP.fmt(budget, 2)], ['Total expenses', SP.fmt(total, 2)], ['Budget spent', SP.fmt(pct, 1) + '%']]),
      over ? h('p', { class: 'notice', text: 'Your planned expenses are higher than your budget. Look at the largest categories first.' }) : null,
      table], over ? 'bad' : 'ok');
    if (remember.checked) SP.store.set('budget', { budget: bs, cats: cats.map(function (c) { return { name: c.name, as: c.as }; }) });
  }

  $('#bd-form').addEventListener('submit', function (e) { e.preventDefault(); calculate(); });
  $('#add').addEventListener('click', function () { addRow(); });
  $('#reset').addEventListener('click', function () { SP.clear(rows); DEFAULTS.forEach(function (n) { addRow(n); }); $('#budget').value = ''; SP.noErr(err); out.hidden = true; });
  remember.addEventListener('change', function () { if (remember.checked) calculate(); else SP.store.del('budget'); });
  $('#clear').addEventListener('click', function () { SP.store.del('budget'); remember.checked = false; $('#reset').click(); });

  if (saved && Array.isArray(saved.cats)) {
    $('#budget').value = saved.budget || ''; remember.checked = true;
    saved.cats.slice(0, 30).forEach(function (c) { addRow(String(c.name || '').slice(0, 40), c.as); });
    calculate();
  } else DEFAULTS.forEach(function (n) { addRow(n); });
})();
