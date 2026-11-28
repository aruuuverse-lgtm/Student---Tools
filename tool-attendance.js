(function () {
  'use strict';
  var h = SP.h, $ = SP.$, err = $('#err'), out = $('#out');
  var EPS = 1e-9;

  function calculate() {
    SP.noErr(err); out.hidden = true;
    var a = SP.num($('#att').value), t = SP.num($('#tot').value), p = SP.num($('#target').value);
    if (isNaN(a) || isNaN(t)) return SP.err(err, 'Enter both the classes attended and the total classes held so far.');
    if (!Number.isInteger(a) || !Number.isInteger(t) || a < 0 || t < 0) return SP.err(err, 'Classes must be whole numbers (0 or more).');
    if (t === 0) return SP.err(err, 'Total classes must be at least 1.');
    if (a > t) return SP.err(err, 'Classes attended cannot be more than total classes held.');
    if (isNaN(p) || p <= 0 || p > 100) return SP.err(err, 'Target attendance must be a number above 0 and up to 100.');

    var cur = (a / t) * 100, extra = [];
    extra.push(SP.kv([['Attended', a + ' of ' + t], ['Absent so far', String(t - a)], ['Target', SP.fmt(p, 2) + '%']]));
    var cls = '';

    if (cur + EPS >= p) {
      // Largest m with a / (t + m) >= p/100  =>  m <= (100a - p t) / p
      var miss = Math.floor((100 * a - p * t) / p + EPS);
      cls = 'ok';
      extra.push(h('p', null, 'You are at or above your target. You can miss up to ', h('strong', { text: miss + (miss === 1 ? ' more class' : ' more classes') }),
        ' and still stay at or above ' + SP.fmt(p, 2) + '%.'));
      var after = (a / (t + miss)) * 100;
      extra.push(h('p', { class: 'muted', text: 'Check: ' + a + ' ÷ (' + t + ' + ' + miss + ') = ' + SP.fmt(after, 2) + '%. Missing one more would drop you to ' + SP.fmt((a / (t + miss + 1)) * 100, 2) + '%.' }));
    } else if (p >= 100) {
      cls = 'bad';
      extra.push(h('p', { text: 'A target of 100% cannot be reached again, because you have already missed ' + (t - a) + ' class(es).' }));
    } else {
      // Smallest x with (a + x) / (t + x) >= p/100  =>  x >= (p t - 100a) / (100 - p)
      var need = Math.ceil((p * t - 100 * a) / (100 - p) - EPS);
      cls = 'bad';
      extra.push(h('p', null, 'To reach ' + SP.fmt(p, 2) + '%' + ', attend the next ', h('strong', { text: need + (need === 1 ? ' class' : ' classes') }), ' in a row without missing any.'));
      extra.push(h('p', { class: 'muted', text: 'Check: (' + a + ' + ' + need + ') ÷ (' + t + ' + ' + need + ') = ' + SP.fmt(((a + need) / (t + need)) * 100, 2) + '%.' }));
    }
    SP.result(out, SP.fmt(cur, 2) + '%', 'Current attendance', extra, cls);
  }

  $('#att-form').addEventListener('submit', function (e) { e.preventDefault(); calculate(); });
  $('#reset').addEventListener('click', function () {
    $('#att').value = ''; $('#tot').value = ''; $('#target').value = 75;
    SP.noErr(err); out.hidden = true;
  });
})();
