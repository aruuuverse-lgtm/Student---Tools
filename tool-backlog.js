(function () {
  'use strict';
  var h = SP.h, $ = SP.$, list = $('#list'), err = $('#err'), plan = $('#plan');
  var subs = SP.store.get('backlog', []); if (!Array.isArray(subs)) subs = [];
  var hours = SP.store.get('backlog-hours', ''); $('#hours').value = hours;
  var PW = { high: 3, medium: 2, low: 1 }, PO = { high: 0, medium: 1, low: 2 };

  function save() { SP.store.set('backlog', subs); }
  function startOfToday() { var d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }
  function parseDate(s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null; }
  function daysLeft(s) { var d = parseDate(s); return d ? Math.round((d - startOfToday()) / 86400000) : null; }
  function remaining(s) { return s.topics.filter(function (t) { return !t.done; }); }
  function topicsFrom(text) {
    return text.split('\n').map(function (l) { return l.trim().slice(0, 100); }).filter(Boolean).map(function (t) { return { id: SP.uid(), t: t, done: false }; });
  }
  function sorted() {
    return subs.slice().sort(function (a, b) { return (a.date < b.date ? -1 : a.date > b.date ? 1 : 0) || PO[a.pri] - PO[b.pri]; });
  }

  function renderPlan() {
    SP.clear(plan);
    var active = sorted().filter(function (s) { return remaining(s).length; });
    if (!active.length) { plan.appendChild(h('div', { class: 'empty', text: subs.length ? 'All topics are complete. Great work!' : 'Add a pending subject below to see today’s plan.' })); return; }
    var hrs = SP.num($('#hours').value), totalW = 0;
    var rows = active.map(function (s) {
      var dl = daysLeft(s.date), rem = remaining(s), days = Math.max(1, dl == null ? 1 : dl);
      var per = Math.ceil(rem.length / days); var w = rem.length * PW[s.pri]; totalW += w;
      return { s: s, dl: dl, rem: rem, per: per, w: w };
    });
    var body = h('tbody');
    rows.forEach(function (r) {
      var mins = hrs > 0 && totalW ? Math.round((hrs * 60 * r.w) / totalW) : null;
      var today = r.rem.slice(0, r.per).map(function (t) { return t.t; });
      var when = r.dl == null ? '' : r.dl < 0 ? 'Exam date passed' : r.dl === 0 ? 'Exam is today' : r.dl + (r.dl === 1 ? ' day left' : ' days left');
      body.appendChild(h('tr', null,
        h('td', null, h('strong', { text: r.s.name }), h('div', { class: 'meta', text: when })),
        h('td', { text: r.per + (r.per === 1 ? ' topic/day' : ' topics/day') }),
        h('td', { text: mins == null ? '–' : mins + ' min' }),
        h('td', { text: today.join(' · ') })));
    });
    plan.appendChild(h('div', { class: 'tablewrap' }, h('table', null,
      h('thead', null, h('tr', null, ['Subject', 'Daily target', 'Suggested time', 'Today’s topics'].map(function (t) { return h('th', { text: t }); }))), body)));
    var heavy = rows.filter(function (r) { return r.per > 6; });
    if (heavy.length) plan.appendChild(h('p', { class: 'notice', text: 'Heavy load: ' + heavy.map(function (r) { return r.s.name; }).join(', ') + ' need more than 6 topics a day. Consider focusing on the highest-weight topics first.' }));
    var past = rows.filter(function (r) { return r.dl != null && r.dl <= 0; });
    if (past.length) plan.appendChild(h('p', { class: 'notice', text: 'Exam date is today or has passed for: ' + past.map(function (r) { return r.s.name; }).join(', ') + '. Update the date if it changed.' }));
  }

  function render() {
    SP.clear(list); $('#clear').hidden = !subs.length;
    sorted().forEach(function (s) {
      var done = s.topics.filter(function (t) { return t.done; }).length, total = s.topics.length, pct = total ? (done / total) * 100 : 0;
      var fill = h('div', { class: 'bar-fill' }); fill.style.width = pct + '%';
      var dl = daysLeft(s.date);
      var addInput = h('input', { type: 'text', maxlength: 100, placeholder: 'Add another topic', 'aria-label': 'Add a topic to ' + s.name });
      list.appendChild(h('li', null,
        h('div', { class: 'top' }, h('div', null, h('div', { class: 'title', text: s.name }), h('div', { class: 'meta', text: 'Exam ' + s.date + (dl != null ? ' (' + (dl < 0 ? 'passed' : dl + ' days') + ')' : '') + ' · ' + done + '/' + total + ' topics' })),
          h('span', { class: 'tag ' + s.pri, text: s.pri[0].toUpperCase() + s.pri.slice(1) })),
        h('div', { class: 'bar-track', role: 'img', 'aria-label': SP.fmt(pct, 0) + ' percent complete' }, fill),
        h('ul', { class: 'list-plain' }, s.topics.map(function (t) {
          var cb = h('input', { type: 'checkbox', checked: t.done, onchange: function () { t.done = cb.checked; save(); render(); renderPlan(); } });
          return h('li', null, h('label', { class: 'inline' }, cb, h('span', { class: t.done ? 'muted' : '', style: t.done ? 'text-decoration:line-through' : null, text: t.t })));
        })),
        h('div', { class: 'row' }, h('div', { class: 'f wide' }, addInput),
          h('button', { type: 'button', class: 'btn btn-sm', onclick: function () { var n = topicsFrom(addInput.value); if (!n.length) return; s.topics = s.topics.concat(n); save(); render(); renderPlan(); } }, 'Add topic'),
          h('button', { type: 'button', class: 'btn btn-sm btn-danger', 'aria-label': 'Delete subject ' + s.name, onclick: function () { subs = subs.filter(function (x) { return x.id !== s.id; }); save(); render(); renderPlan(); } }, 'Delete subject'))));
    });
    if (!subs.length) list.appendChild(h('li', { class: 'empty', text: 'No pending subjects yet.' }));
  }

  $('#bl-form').addEventListener('submit', function (e) {
    e.preventDefault(); SP.noErr(err);
    var name = $('#name').value.trim(), date = $('#date').value, pri = $('#pri').value, topics = topicsFrom($('#topics').value);
    if (!name) return SP.err(err, 'Enter the subject name.');
    if (!parseDate(date)) return SP.err(err, 'Choose the exam date.');
    if (!topics.length) return SP.err(err, 'Add at least one topic (one per line).');
    if (topics.length > 200) return SP.err(err, 'Please keep each subject to 200 topics or fewer.');
    if (subs.length >= 30) return SP.err(err, 'Limit reached (30 subjects).');
    subs.push({ id: SP.uid(), name: name.slice(0, 60), date: date, pri: pri, topics: topics });
    save(); $('#bl-form').reset(); render(); renderPlan();
  });
  $('#hours').addEventListener('change', function () {
    var v = SP.num($('#hours').value);
    if ($('#hours').value.trim() !== '' && (isNaN(v) || v <= 0 || v > 16)) { SP.err(err, 'Daily study hours must be between 0 and 16, or left blank.'); $('#hours').value = ''; return; }
    SP.noErr(err); SP.store.set('backlog-hours', $('#hours').value); renderPlan();
  });
  $('#clear').addEventListener('click', function () {
    if (window.confirm('Delete all saved subjects and progress from this device?')) { subs = []; SP.store.del('backlog'); SP.store.del('backlog-hours'); $('#hours').value = ''; render(); renderPlan(); }
  });
  render(); renderPlan();
})();
