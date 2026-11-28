(function () {
  'use strict';
  var h = SP.h, $ = SP.$, list = $('#list'), err = $('#err');
  var items = SP.store.get('assignments', []); if (!Array.isArray(items)) items = [];
  var editing = null, filter = 'all';
  var PRI = { high: 0, medium: 1, low: 2 };

  function save() { SP.store.set('assignments', items); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function validDate(s) { return /^\d{4}-\d{2}-\d{2}$/.test(s) && !isNaN(new Date(s + 'T00:00:00').getTime()); }

  function render() {
    SP.clear(list);
    var t = today();
    var shown = items.filter(function (a) { return filter === 'all' || (filter === 'done' ? a.done : !a.done); });
    shown.sort(function (a, b) { return (a.done - b.done) || (a.due < b.due ? -1 : a.due > b.due ? 1 : 0) || (PRI[a.pri] - PRI[b.pri]); });
    var pending = items.filter(function (a) { return !a.done; }).length;
    $('#summary').textContent = items.length ? pending + ' pending · ' + (items.length - pending) + ' completed' : '';
    $('#clear').hidden = !items.length;
    if (!shown.length) { list.appendChild(h('li', { class: 'empty', text: items.length ? 'Nothing in this view.' : 'No assignments yet. Add your first one above.' })); return; }
    shown.forEach(function (a) {
      var late = !a.done && a.due < t;
      var cb = h('input', { type: 'checkbox', checked: a.done, 'aria-label': 'Mark "' + a.title + '" as completed', onchange: function () { a.done = cb.checked; save(); render(); } });
      list.appendChild(h('li', { class: a.done ? 'done' : '' },
        h('div', { class: 'top' },
          h('label', { class: 'inline' }, cb, h('span', { class: 'title', text: a.title })),
          h('span', { class: 'tag ' + a.pri, text: a.pri[0].toUpperCase() + a.pri.slice(1) + ' priority' })),
        h('div', { class: 'meta' }, (a.subject ? a.subject + ' · ' : '') + 'Due ' + a.due + ' ', late ? h('span', { class: 'late', text: '· Overdue' }) : ''),
        h('div', { class: 'actions' },
          h('button', { type: 'button', class: 'btn btn-sm', onclick: function () { startEdit(a); } }, 'Edit'),
          h('button', { type: 'button', class: 'btn btn-sm btn-danger', 'aria-label': 'Delete ' + a.title, onclick: function () { items = items.filter(function (x) { return x.id !== a.id; }); if (editing === a.id) cancelEdit(); save(); render(); } }, 'Delete'))));
    });
  }
  function startEdit(a) {
    editing = a.id; $('#title').value = a.title; $('#subject').value = a.subject; $('#due').value = a.due; $('#pri').value = a.pri;
    $('#submit').textContent = 'Save changes'; $('#cancel').hidden = false; $('#title').focus();
  }
  function cancelEdit() {
    editing = null; $('#as-form').reset(); $('#submit').textContent = 'Add assignment'; $('#cancel').hidden = true; SP.noErr(err);
  }

  $('#as-form').addEventListener('submit', function (e) {
    e.preventDefault(); SP.noErr(err);
    var title = $('#title').value.trim(), subject = $('#subject').value.trim(), due = $('#due').value, pri = $('#pri').value;
    if (!title) return SP.err(err, 'Enter an assignment title.');
    if (!validDate(due)) return SP.err(err, 'Choose a valid deadline date.');
    if (!(pri in PRI)) return SP.err(err, 'Choose a priority.');
    if (editing) {
      var a = items.filter(function (x) { return x.id === editing; })[0];
      if (a) { a.title = title.slice(0, 120); a.subject = subject.slice(0, 60); a.due = due; a.pri = pri; }
    } else {
      if (items.length >= 300) return SP.err(err, 'Limit reached (300). Delete some completed assignments first.');
      items.push({ id: SP.uid(), title: title.slice(0, 120), subject: subject.slice(0, 60), due: due, pri: pri, done: false });
    }
    save(); cancelEdit(); render();
  });
  $('#cancel').addEventListener('click', cancelEdit);
  SP.$$('[name=flt]').forEach(function (r) { r.addEventListener('change', function () { filter = r.value; render(); }); });
  $('#clear').addEventListener('click', function () {
    if (window.confirm('Delete all saved assignments from this device?')) { items = []; SP.store.del('assignments'); cancelEdit(); render(); }
  });
  render();
})();
