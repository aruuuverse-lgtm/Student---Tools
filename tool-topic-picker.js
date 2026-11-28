(function () {
  'use strict';
  var h = SP.h, $ = SP.$, list = $('#list'), err = $('#err'), pickEl = $('#pick');
  var st = SP.store.get('topics', { items: [] });
  var items = Array.isArray(st.items) ? st.items : [], picked = null;

  function save() { SP.store.set('topics', { items: items }); }
  function render() {
    SP.clear(list);
    var open = items.filter(function (t) { return !t.done; }), done = items.length - open.length;
    $('#count').textContent = items.length ? open.length + ' to go · ' + done + ' done' : '';
    $('#rm-done').hidden = !done; $('#clear').hidden = !items.length;
    $('#pick-btn').disabled = !open.length; $('#shuffle').disabled = items.length < 2;
    if (!items.length) { list.appendChild(h('li', { class: 'empty', text: 'Your list is empty. Add some topics above.' })); }
    items.forEach(function (t) {
      var cb = h('input', { type: 'checkbox', checked: t.done, 'aria-label': 'Mark "' + t.t + '" as done', onchange: function () { t.done = cb.checked; if (t.done && picked === t.id) picked = null; save(); render(); showPick(); } });
      list.appendChild(h('li', { class: t.done ? 'done' : '' }, h('div', { class: 'top' },
        h('label', { class: 'inline' }, cb, h('span', { class: 'title', text: t.t })),
        h('button', { type: 'button', class: 'btn btn-ghost btn-sm', 'aria-label': 'Remove ' + t.t, onclick: function () { items = items.filter(function (x) { return x.id !== t.id; }); if (picked === t.id) picked = null; save(); render(); showPick(); } }, 'Remove'))));
    });
  }
  function showPick() {
    var t = items.filter(function (x) { return x.id === picked; })[0];
    pickEl.textContent = t ? t.t : 'Press “Pick a topic”';
    $('#mark').hidden = !t;
  }
  $('#add-form').addEventListener('submit', function (e) {
    e.preventDefault(); SP.noErr(err);
    var lines = $('#new').value.split('\n').map(function (l) { return l.trim().slice(0, 100); }).filter(Boolean);
    if (!lines.length) return SP.err(err, 'Type at least one topic (one per line).');
    if (items.length + lines.length > 300) return SP.err(err, 'The list is limited to 300 topics.');
    lines.forEach(function (l) { items.push({ id: SP.uid(), t: l, done: false }); });
    save(); $('#new').value = ''; render();
  });
  $('#pick-btn').addEventListener('click', function () {
    var open = items.filter(function (t) { return !t.done; });
    if (!open.length) return;
    var pool = open.length > 1 ? open.filter(function (t) { return t.id !== picked; }) : open;
    picked = pool[Math.floor(Math.random() * pool.length)].id; showPick();
  });
  $('#mark').addEventListener('click', function () {
    items.forEach(function (t) { if (t.id === picked) t.done = true; }); picked = null; save(); render(); showPick();
  });
  $('#shuffle').addEventListener('click', function () {
    for (var i = items.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = items[i]; items[i] = items[j]; items[j] = tmp; }
    save(); render();
  });
  $('#rm-done').addEventListener('click', function () { items = items.filter(function (t) { return !t.done; }); save(); render(); });
  $('#clear').addEventListener('click', function () {
    if (window.confirm('Delete the whole topic list from this device?')) { items = []; picked = null; SP.store.del('topics'); render(); showPick(); }
  });
  render(); showPick();
})();
