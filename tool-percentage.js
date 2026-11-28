(function () {
  'use strict';
  var h = SP.h, $ = SP.$, err = $('#err'), out = $('#out');

  function calculate() {
    SP.noErr(err); out.hidden = true;
    var o = SP.num($('#obt').value), t = SP.num($('#tot').value);
    if (isNaN(o) || isNaN(t)) return SP.err(err, 'Enter both the marks obtained and the total marks.');
    if (t <= 0) return SP.err(err, 'Total marks must be greater than 0.');
    if (o < 0) return SP.err(err, 'Marks obtained cannot be negative.');
    if (o > t) return SP.err(err, 'Marks obtained cannot be more than total marks.');
    var pct = (o / t) * 100, extra = [];
    extra.push(h('p', { class: 'muted', text: 'Percentage = (' + SP.fmt(o, 4) + ' ÷ ' + SP.fmt(t, 4) + ') × 100' }));
    extra.push(SP.kv([['Marks lost', SP.fmt(t - o, 4)], ['Fraction', SP.fmt(o / t, 4)]]));
    var tg = $('#target').value.trim();
    if (tg !== '') {
      var g = SP.num(tg);
      if (isNaN(g) || g < 0 || g > 100) return SP.err(err, 'Target percentage must be between 0 and 100, or left blank.');
      var need = (g / 100) * t;
      extra.push(h('p', null, 'For ' + SP.fmt(g, 2) + '% you need ', h('strong', { text: SP.fmt(need, 2) + ' out of ' + SP.fmt(t, 2) }),
        o >= need ? ' — you have already reached it.' : ' — that is ' + SP.fmt(need - o, 2) + ' more marks.'));
    }
    SP.result(out, SP.fmt(pct, 2) + '%', 'Your percentage', extra);
  }

  $('#pct-form').addEventListener('submit', function (e) { e.preventDefault(); calculate(); });
  $('#reset').addEventListener('click', function () {
    $('#obt').value = ''; $('#tot').value = ''; $('#target').value = '';
    SP.noErr(err); out.hidden = true;
  });
})();
