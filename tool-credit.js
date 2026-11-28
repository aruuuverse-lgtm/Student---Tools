(function () {
  'use strict';
  var h = SP.h, $ = SP.$, rows = $('#rows'), err = $('#err'), out = $('#out');

  function addRow() {
    var n = rows.children.length + 1;
    var row = h('div', { class: 'row item' },
      SP.field('Subject', h('input', { type: 'text', class: 'r-name', maxlength: 40, value: 'Subject ' + n }), 'wide'),
      SP.field('Credits', h('input', { type: 'number', class: 'r-c', inputmode: 'decimal', step: 'any', min: 0 })),
      SP.field('Score', h('input', { type: 'number', class: 'r-s', inputmode: 'decimal', step: 'any', min: 0 })),
      h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'aria-label': 'Remove this subject', onclick: function () { row.remove(); } }, 'Remove'));
    rows.appendChild(row);
  }

  function calculate() {
    SP.noErr(err); out.hidden = true;
    var max = SP.num($('#max').value), pass = SP.num($('#pass').value);
    if (!(max > 0)) return SP.err(err, 'Maximum score must be greater than 0 (for example 100 for percentages or 10 for grade points).');
    if (isNaN(pass) || pass < 0 || pass > max) return SP.err(err, 'Pass score must be between 0 and the maximum score.');
    var data = [], items = SP.$$('.item', rows);
    for (var i = 0; i < items.length; i++) {
      var name = $('.r-name', items[i]).value.trim() || 'Subject ' + (i + 1), cs = $('.r-c', items[i]).value, ss = $('.r-s', items[i]).value;
      if (cs.trim() === '' && ss.trim() === '') continue;
      var c = SP.num(cs), s = SP.num(ss);
      if (isNaN(c) || c <= 0) return SP.err(err, name + ': enter credits greater than 0.');
      if (isNaN(s) || s < 0 || s > max) return SP.err(err, name + ': score must be between 0 and ' + max + '.');
      data.push({ name: name, c: c, s: s });
    }
    if (!data.length) return SP.err(err, 'Add at least one subject with credits and a score.');
    var num = 0, den = 0, earned = 0;
    data.forEach(function (d) { num += d.c * d.s; den += d.c; d.ok = d.s >= pass; if (d.ok) earned += d.c; d.w = d.c * d.s; });
    var avg = num / den;
    var table = h('div', { class: 'tablewrap' }, h('table', null,
      h('thead', null, h('tr', null, ['Subject', 'Credits', 'Score', 'Credits × score', 'Status'].map(function (t) { return h('th', { text: t }); }))),
      h('tbody', null, data.map(function (d) {
        return h('tr', null, h('td', { text: d.name }), h('td', { text: SP.fmt(d.c, 2) }), h('td', { text: SP.fmt(d.s, 2) }), h('td', { text: SP.fmt(d.w, 2) }), h('td', null, h('span', { class: 'tag ' + (d.ok ? 'low' : 'high'), text: d.ok ? 'Pass' : 'Below pass score' })));
      }))));
    SP.result(out, SP.fmt(avg, 2) + ' / ' + SP.fmt(max, 2), 'Credit-weighted average score', [
      h('p', { class: 'muted', text: 'Weighted average = Σ(credits × score) ÷ Σ(credits) = ' + SP.fmt(num, 2) + ' ÷ ' + SP.fmt(den, 2) }),
      SP.kv([['Weighted average', SP.fmt((avg / max) * 100, 2) + '% of maximum'], ['Total credits', SP.fmt(den, 2)], ['Credits at or above pass score', SP.fmt(earned, 2)], ['Credits below pass score', SP.fmt(den - earned, 2)]]),
      table]);
  }

  $('#cr-form').addEventListener('submit', function (e) { e.preventDefault(); calculate(); });
  $('#add').addEventListener('click', addRow);
  $('#reset').addEventListener('click', function () { SP.clear(rows); $('#max').value = 100; $('#pass').value = 40; addRow(); addRow(); addRow(); SP.noErr(err); out.hidden = true; });
  addRow(); addRow(); addRow();
})();
