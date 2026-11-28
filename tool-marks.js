(function () {
  'use strict';
  var h = SP.h, $ = SP.$, rows = $('#rows'), err = $('#err'), out = $('#out');

  function addRow(name) {
    var n = rows.children.length + 1;
    var row = h('div', { class: 'row item' },
      SP.field('Subject', h('input', { type: 'text', class: 'r-name', maxlength: 40, value: name || 'Subject ' + n }), 'wide'),
      SP.field('Marks obtained', h('input', { type: 'number', class: 'r-o', inputmode: 'decimal', step: 'any', min: 0 })),
      SP.field('Maximum marks', h('input', { type: 'number', class: 'r-m', inputmode: 'decimal', step: 'any', min: 0, value: 100 })),
      h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'aria-label': 'Remove this subject', onclick: function () { row.remove(); } }, 'Remove'));
    rows.appendChild(row);
  }

  function calculate() {
    SP.noErr(err); out.hidden = true;
    var data = [], items = SP.$$('.item', rows);
    for (var i = 0; i < items.length; i++) {
      var name = $('.r-name', items[i]).value.trim() || 'Subject ' + (i + 1);
      var os = $('.r-o', items[i]).value, ms = $('.r-m', items[i]).value;
      if (os.trim() === '' && ms.trim() === '') continue;
      var o = SP.num(os), m = SP.num(ms);
      if (isNaN(o) || isNaN(m)) return SP.err(err, name + ': enter both marks obtained and maximum marks.');
      if (m <= 0) return SP.err(err, name + ': maximum marks must be greater than 0.');
      if (o < 0 || o > m) return SP.err(err, name + ': marks obtained must be between 0 and ' + m + '.');
      data.push({ name: name, o: o, m: m });
    }
    if (!data.length) return SP.err(err, 'Add at least one subject with marks.');
    var to = 0, tm = 0, sp = 0;
    data.forEach(function (d) { to += d.o; tm += d.m; d.p = (d.o / d.m) * 100; sp += d.p; });
    var best = data.reduce(function (a, b) { return b.p > a.p ? b : a; });
    var worst = data.reduce(function (a, b) { return b.p < a.p ? b : a; });

    var table = h('div', { class: 'tablewrap' }, h('table', null,
      h('thead', null, h('tr', null, h('th', { text: 'Subject' }), h('th', { text: 'Marks' }), h('th', { text: '%' }), h('th', { text: 'Performance' }))),
      h('tbody', null, data.map(function (d) {
        var fill = h('div', { class: 'bar-fill' }); fill.style.width = Math.max(0, Math.min(100, d.p)) + '%';
        return h('tr', null, h('td', { text: d.name }), h('td', { text: SP.fmt(d.o, 2) + ' / ' + SP.fmt(d.m, 2) }),
          h('td', { text: SP.fmt(d.p, 2) + '%' }), h('td', null, h('div', { class: 'bar-track', role: 'img', 'aria-label': SP.fmt(d.p, 0) + ' percent' }, fill)));
      }))));
    SP.result(out, SP.fmt((to / tm) * 100, 2) + '%', 'Overall percentage', [
      SP.kv([['Total obtained', SP.fmt(to, 2)], ['Total maximum', SP.fmt(tm, 2)],
        ['Average marks per subject', SP.fmt(to / data.length, 2)], ['Average of subject percentages', SP.fmt(sp / data.length, 2) + '%'],
        ['Strongest', best.name + ' (' + SP.fmt(best.p, 1) + '%)'], ['Needs most work', worst.name + ' (' + SP.fmt(worst.p, 1) + '%)']]),
      table]);
  }

  $('#marks-form').addEventListener('submit', function (e) { e.preventDefault(); calculate(); });
  $('#add').addEventListener('click', function () { addRow(); });
  $('#reset').addEventListener('click', function () { SP.clear(rows); addRow(); addRow(); addRow(); SP.noErr(err); out.hidden = true; });
  addRow(); addRow(); addRow();
})();
