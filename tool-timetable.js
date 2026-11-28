(function () {
  'use strict';
  var h = SP.h, $ = SP.$, subjects = $('#subjects'), err = $('#err'), out = $('#out'), tbody = $('#tt-body');
  var blocks = []; // {type:'study'|'break', label, s, e} (minutes since midnight)

  function toMin(v) { var m = /^(\d{1,2}):(\d{2})$/.exec(v || ''); return m ? +m[1] * 60 + +m[2] : NaN; }
  function toTime(m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); }

  function addSubject(name, mins) {
    var row = h('div', { class: 'row item' },
      SP.field('Subject', h('input', { type: 'text', class: 's-name', maxlength: 40, value: name || '' }), 'wide'),
      SP.field('Study time (minutes)', h('input', { type: 'number', class: 's-min', inputmode: 'numeric', min: 5, step: 5, value: mins || '' })),
      h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'aria-label': 'Remove this subject', onclick: function () { row.remove(); } }, 'Remove'));
    subjects.appendChild(row);
  }

  function generate() {
    SP.noErr(err);
    var start = toMin($('#start').value), end = toMin($('#end').value);
    if (isNaN(start) || isNaN(end)) return SP.err(err, 'Choose both a start time and an end time.');
    if (end <= start) return SP.err(err, 'The end time must be later than the start time (same day).');
    var brk = SP.num($('#brk').value), maxb = SP.num($('#maxb').value);
    if (isNaN(brk) || brk < 0 || brk > 60) return SP.err(err, 'Break length must be between 0 and 60 minutes.');
    if (isNaN(maxb) || maxb < 0) return SP.err(err, 'Longest block must be 0 (no limit) or a positive number of minutes.');
    if (maxb > 0 && maxb < 10) return SP.err(err, 'Blocks shorter than 10 minutes are not practical. Use 0 for no limit.');
    var subs = [], items = SP.$$('.item', subjects);
    for (var i = 0; i < items.length; i++) {
      var name = $('.s-name', items[i]).value.trim(), ms = $('.s-min', items[i]).value;
      if (!name && ms.trim() === '') continue;
      var m = SP.num(ms);
      if (!name) return SP.err(err, 'Give every subject a name.');
      if (isNaN(m) || m < 5 || m > 600 || !Number.isInteger(m)) return SP.err(err, name + ': study time must be a whole number between 5 and 600 minutes.');
      subs.push({ name: name, min: m });
    }
    if (!subs.length) return SP.err(err, 'Add at least one subject with a study time.');

    var lists = subs.map(function (s) {
      var arr = [], r = s.min;
      while (r > 0) { var b = maxb > 0 ? Math.min(r, maxb) : r; arr.push({ label: s.name, min: b }); r -= b; }
      return arr;
    });
    var order = [];
    if ($('#mix').checked) {
      var more = true;
      while (more) { more = false; lists.forEach(function (l) { if (l.length) { order.push(l.shift()); more = true; } }); }
    } else lists.forEach(function (l) { order = order.concat(l); });

    blocks = []; var cursor = start, left = {}, overflow = false;
    order.forEach(function (c, idx) {
      if (overflow) { left[c.label] = (left[c.label] || 0) + c.min; return; }
      var gap = blocks.length && brk > 0 ? brk : 0;
      if (cursor + gap + c.min > end) { overflow = true; left[c.label] = (left[c.label] || 0) + c.min; return; }
      if (gap) { blocks.push({ type: 'break', label: 'Break', s: cursor, e: cursor + gap }); cursor += gap; }
      blocks.push({ type: 'study', label: c.label, s: cursor, e: cursor + c.min }); cursor += c.min;
    });
    render();
    var notes = [], total = blocks.filter(function (b) { return b.type === 'study'; }).reduce(function (a, b) { return a + b.e - b.s; }, 0);
    var names = Object.keys(left);
    if (names.length) notes.push('These did not fit between ' + toTime(start) + ' and ' + toTime(end) + ' and were left out: ' +
      names.map(function (n) { return n + ' (' + left[n] + ' min)'; }).join(', ') + '. Widen the window, shorten a subject or move it to another day.');
    if (total > 480) notes.push('That is over 8 hours of study in one day. Few people can sustain that — consider spreading it across more days.');
    if (maxb === 0 && blocks.some(function (b) { return b.type === 'study' && b.e - b.s > 120; })) notes.push('Some blocks are longer than 2 hours. Setting a longest block of 45–90 minutes usually helps focus.');
    SP.clear(out); out.hidden = false; out.className = 'result';
    out.appendChild(SP.kv([['Study time scheduled', Math.floor(total / 60) + ' h ' + (total % 60) + ' min'], ['Schedule ends', blocks.length ? toTime(blocks[blocks.length - 1].e) : '–']]));
    notes.forEach(function (n) { out.appendChild(h('p', { class: 'notice', text: n })); });
    if (!blocks.length) out.appendChild(h('p', { text: 'Nothing could be scheduled in that window.' }));
    $('#tt').hidden = !blocks.length;
  }

  function render() {
    SP.clear(tbody);
    blocks.forEach(function (b, i) {
      var label = h('input', { type: 'text', value: b.label, maxlength: 40, 'aria-label': 'Label for block ' + (i + 1) });
      var s = h('input', { type: 'time', value: toTime(b.s), 'aria-label': 'Start time of block ' + (i + 1) });
      var e = h('input', { type: 'time', value: toTime(b.e), 'aria-label': 'End time of block ' + (i + 1) });
      label.addEventListener('change', function () { b.label = label.value.trim() || b.label; label.value = b.label; });
      function times() {
        var ns = toMin(s.value), ne = toMin(e.value);
        if (isNaN(ns) || isNaN(ne) || ne <= ns) { SP.err(err, 'Block ' + (i + 1) + ': the end time must be after the start time.'); s.value = toTime(b.s); e.value = toTime(b.e); return; }
        SP.noErr(err); b.s = ns; b.e = ne; $('#dur-' + i).textContent = (ne - ns) + ' min';
      }
      s.addEventListener('change', times); e.addEventListener('change', times);
      tbody.appendChild(h('tr', { class: b.type }, h('td', null, s), h('td', null, e),
        h('td', { id: 'dur-' + i, text: (b.e - b.s) + ' min' }),
        h('td', null, label),
        h('td', null, h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'aria-label': 'Delete block ' + (i + 1), onclick: function () { blocks.splice(i, 1); render(); $('#tt').hidden = !blocks.length; } }, 'Delete'))));
    });
  }

  $('#tt-form').addEventListener('submit', function (e) { e.preventDefault(); generate(); });
  $('#add').addEventListener('click', function () { addSubject(); });
  $('#add-block').addEventListener('click', function () {
    var last = blocks.length ? blocks[blocks.length - 1].e : (toMin($('#start').value) || 9 * 60);
    if (last + 30 >= 24 * 60) return SP.err(err, 'No room left in the day for another block.');
    blocks.push({ type: 'study', label: 'Custom block', s: last, e: last + 30 }); SP.noErr(err); render(); $('#tt').hidden = false;
  });
  $('#print').addEventListener('click', function () { window.print(); });
  $('#reset').addEventListener('click', function () {
    SP.clear(subjects); addSubject('Maths', 60); addSubject('Physics', 60); addSubject('', '');
    $('#start').value = '16:00'; $('#end').value = '20:00'; $('#brk').value = 10; $('#maxb').value = 50; $('#mix').checked = true;
    blocks = []; SP.clear(tbody); $('#tt').hidden = true; out.hidden = true; SP.noErr(err);
  });
  addSubject('Maths', 60); addSubject('Physics', 60); addSubject('', '');
})();
