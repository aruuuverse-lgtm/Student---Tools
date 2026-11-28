(function () {
  'use strict';
  var h = SP.h, $ = SP.$;
  var rows = $('#rows'), err = $('#err'), out = $('#out');

  function addRow(name, g, c) {
    var n = rows.children.length + 1;
    var row = h('div', { class: 'row item' },
      SP.field('Semester', h('input', { type: 'text', class: 'r-name', maxlength: 40, value: name || 'Semester ' + n }), 'wide'),
      SP.field('SGPA', h('input', { type: 'number', class: 'r-g', inputmode: 'decimal', step: 'any', min: 0, value: g || '' })),
      SP.field('Credits (optional)', h('input', { type: 'number', class: 'r-c', inputmode: 'decimal', step: 'any', min: 0, value: c || '' })),
      h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'aria-label': 'Remove this semester', onclick: function () { row.remove(); } }, 'Remove'));
    rows.appendChild(row);
  }

  function calculate() {
    SP.noErr(err); out.hidden = true;
    var scale = SP.num($('#scale').value);
    if (!(scale > 0)) return SP.err(err, 'Enter a maximum grade greater than 0 (for example 10 or 4).');
    var data = [];
    var items = SP.$$('.item', rows);
    for (var i = 0; i < items.length; i++) {
      var name = $('.r-name', items[i]).value.trim() || 'Semester ' + (i + 1);
      var gs = $('.r-g', items[i]).value, cs = $('.r-c', items[i]).value;
      if (gs.trim() === '' && cs.trim() === '') continue;
      var g = SP.num(gs), c = SP.num(cs);
      if (isNaN(g)) return SP.err(err, name + ': enter a valid SGPA.');
      if (g < 0 || g > scale) return SP.err(err, name + ': SGPA must be between 0 and ' + scale + '.');
      if (cs.trim() !== '' && (isNaN(c) || c <= 0)) return SP.err(err, name + ': credits must be a number greater than 0, or left blank.');
      data.push({ name: name, g: g, c: cs.trim() === '' ? null : c });
    }
    if (!data.length) return SP.err(err, 'Enter at least one semester SGPA.');
    var withC = data.filter(function (d) { return d.c !== null; }).length;
    if (withC !== 0 && withC !== data.length) return SP.err(err, 'Either enter credits for every semester you filled in, or leave all credits blank.');

    var weighted = withC === data.length, cgpa, working;
    if (weighted) {
      var num = 0, den = 0;
      data.forEach(function (d) { num += d.g * d.c; den += d.c; });
      cgpa = num / den;
      working = 'CGPA = Σ(SGPA × credits) ÷ Σ(credits) = ' + SP.fmt(num, 2) + ' ÷ ' + SP.fmt(den, 2);
    } else {
      var sum = 0; data.forEach(function (d) { sum += d.g; });
      cgpa = sum / data.length;
      working = 'CGPA = Σ(SGPA) ÷ number of semesters = ' + SP.fmt(sum, 2) + ' ÷ ' + data.length;
    }
    var extra = [h('p', { class: 'muted', text: working })];
    var mult = SP.num($('#mult').value);
    if ($('#mult').value.trim() !== '') {
      if (!(mult > 0)) return SP.err(err, 'The percentage multiplier must be a number greater than 0, or left blank.');
      extra.push(SP.kv([['Percentage using your multiplier (' + SP.fmt(mult, 4) + ')', SP.fmt(cgpa * mult, 2) + '%']]));
      extra.push(h('p', { class: 'muted', text: 'This conversion uses the factor you entered. Your institution may use a different rule.' }));
    }
    extra.push(h('p', { class: 'muted', text: weighted ? 'Credit-weighted result.' : 'Simple average (no credits entered).' }));
    SP.result(out, SP.fmt(cgpa, 2) + ' / ' + SP.fmt(scale, 2), 'Your overall CGPA', extra);
  }

  $('#cgpa-form').addEventListener('submit', function (e) { e.preventDefault(); calculate(); });
  $('#add').addEventListener('click', function () { addRow(); });
  $('#reset').addEventListener('click', function () {
    SP.clear(rows); addRow(); addRow(); $('#scale').value = 10; $('#mult').value = '';
    SP.noErr(err); out.hidden = true;
  });
  addRow(); addRow();
})();
