(function () {
  'use strict';
  var h = SP.h, $ = SP.$, rows = $('#rows'), err = $('#err'), out = $('#out'), scaleBox = $('#scale');
  var PRESETS = {
    us4: 'A=4.0\nA-=3.7\nB+=3.3\nB=3.0\nB-=2.7\nC+=2.3\nC=2.0\nC-=1.7\nD=1.0\nF=0',
    ten: 'O=10\nA+=9\nA=8\nB+=7\nB=6\nC=5\nP=4\nF=0',
    five: 'A=5\nB=4\nC=3\nD=2\nE=1\nF=0'
  };
  var scale = []; // [{label, pts}]

  function parseScale() {
    var lines = scaleBox.value.split('\n').map(function (l) { return l.trim(); }).filter(Boolean), res = [], seen = {};
    for (var i = 0; i < lines.length; i++) {
      var idx = lines[i].lastIndexOf('=');
      if (idx < 1) throw new Error('Line ' + (i + 1) + ' of the scale should look like  A=4.0');
      var label = lines[i].slice(0, idx).trim(), pts = SP.num(lines[i].slice(idx + 1));
      if (!label) throw new Error('Line ' + (i + 1) + ': grade label is empty.');
      if (isNaN(pts) || pts < 0) throw new Error('Line ' + (i + 1) + ': points must be a number, 0 or more.');
      if (seen[label.toLowerCase()]) throw new Error('Grade "' + label + '" appears twice.');
      seen[label.toLowerCase()] = 1; res.push({ label: label, pts: pts });
    }
    if (!res.length) throw new Error('Add at least one grade to the scale.');
    return res;
  }
  function applyScale() {
    try { scale = parseScale(); } catch (e) { SP.err(err, e.message); return false; }
    SP.noErr(err);
    SP.$$('.g-sel').forEach(function (sel) {
      var cur = sel.value; SP.clear(sel);
      sel.appendChild(h('option', { value: '', text: 'Select grade' }));
      scale.forEach(function (g) { sel.appendChild(h('option', { value: g.label, text: g.label + ' (' + SP.fmt(g.pts, 2) + ')' })); });
      sel.value = scale.some(function (g) { return g.label === cur; }) ? cur : '';
    });
    return true;
  }
  function addRow() {
    var n = rows.children.length + 1;
    var sel = h('select', { class: 'g-sel' });
    var row = h('div', { class: 'row item' },
      SP.field('Subject', h('input', { type: 'text', class: 'r-name', maxlength: 40, value: 'Subject ' + n }), 'wide'),
      SP.field('Grade', sel),
      SP.field('Credits (optional)', h('input', { type: 'number', class: 'r-c', inputmode: 'decimal', step: 'any', min: 0 })),
      h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'aria-label': 'Remove this subject', onclick: function () { row.remove(); } }, 'Remove'));
    rows.appendChild(row); applyScale();
  }

  function calculate() {
    SP.noErr(err); out.hidden = true;
    if (!applyScale()) return;
    var map = {}; scale.forEach(function (g) { map[g.label] = g.pts; });
    var data = [], items = SP.$$('.item', rows);
    for (var i = 0; i < items.length; i++) {
      var name = $('.r-name', items[i]).value.trim() || 'Subject ' + (i + 1), g = $('.g-sel', items[i]).value, cs = $('.r-c', items[i]).value;
      if (!g && cs.trim() === '') continue;
      if (!g) return SP.err(err, name + ': choose a grade.');
      var c = cs.trim() === '' ? null : SP.num(cs);
      if (c !== null && (isNaN(c) || c <= 0)) return SP.err(err, name + ': credits must be greater than 0, or left blank.');
      data.push({ name: name, g: g, p: map[g], c: c });
    }
    if (!data.length) return SP.err(err, 'Add at least one subject with a grade.');
    var sum = 0; data.forEach(function (d) { sum += d.p; });
    var unweighted = sum / data.length, extra = [];
    extra.push(h('p', { class: 'muted', text: 'Unweighted GPA = Σ(grade points) ÷ number of subjects = ' + SP.fmt(sum, 2) + ' ÷ ' + data.length }));
    var withC = data.filter(function (d) { return d.c !== null; });
    var big, label;
    if (withC.length === data.length) {
      var num = 0, den = 0; data.forEach(function (d) { num += d.p * d.c; den += d.c; });
      var w = num / den;
      big = SP.fmt(w, 2); label = 'Weighted GPA (by credits)';
      extra.unshift(h('p', { class: 'muted', text: 'Weighted GPA = Σ(grade points × credits) ÷ Σ(credits) = ' + SP.fmt(num, 2) + ' ÷ ' + SP.fmt(den, 2) }));
      extra.push(SP.kv([['Unweighted GPA', SP.fmt(unweighted, 2)], ['Weighted GPA', SP.fmt(w, 2)], ['Total credits', SP.fmt(den, 2)]]));
    } else {
      big = SP.fmt(unweighted, 2); label = 'Unweighted GPA';
      extra.push(h('p', { class: 'muted', text: withC.length ? 'Weighted GPA needs credits for every subject, so only the unweighted result is shown.' : 'Enter credits for every subject to also get a weighted GPA.' }));
    }
    var maxPts = Math.max.apply(null, scale.map(function (g) { return g.pts; }));
    extra.push(h('p', { class: 'muted', text: 'Grading scale used (highest = ' + SP.fmt(maxPts, 2) + '): ' + scale.map(function (g) { return g.label + '=' + SP.fmt(g.pts, 2); }).join(', ') }));
    SP.result(out, big, label, extra);
  }

  $('#preset').addEventListener('change', function () {
    var v = $('#preset').value; if (PRESETS[v]) { scaleBox.value = PRESETS[v]; applyScale(); }
  });
  scaleBox.addEventListener('change', applyScale);
  $('#gpa-form').addEventListener('submit', function (e) { e.preventDefault(); calculate(); });
  $('#add').addEventListener('click', addRow);
  $('#reset').addEventListener('click', function () {
    SP.clear(rows); $('#preset').value = 'us4'; scaleBox.value = PRESETS.us4; addRow(); addRow(); addRow(); SP.noErr(err); out.hidden = true;
  });
  scaleBox.value = PRESETS.us4; addRow(); addRow(); addRow();
})();
