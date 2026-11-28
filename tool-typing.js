(function () {
  'use strict';
  var h = SP.h, $ = SP.$;
  var POOL = {
    easy: 'the of and to in is it you that he was for on are with as his they be at one have this from or had by word but what some we can out other were all there when up use your how said an each she which do their time if will way about many then them write would like so these her long make thing see him two has look more day could go come did number sound no most people my over know water than call first who may down side been now find'.split(' '),
    medium: 'because between during against another through without important question student library teacher chapter science practice revision exam subject answer problem example result method notes lecture project semester syllabus concept formula equation reading writing history geography language computer assignment calculate understand remember improve complete schedule balance explain discuss compare develop measure support organise present average'.split(' '),
    hard: [
      'In 2024, the committee approved a budget of 12,500 rupees; however, only 80% was spent.',
      'Photosynthesis converts light energy into chemical energy, stored as glucose (C6H12O6).',
      'Newton\'s second law states that force equals mass times acceleration: F = ma.',
      '"Practice makes progress," she said, "but rest makes it stick."',
      'The mitochondria, often called the powerhouse of the cell, produce ATP through respiration.',
      'Revise early, test yourself often, and sleep well: memory consolidates overnight.',
      'A well-planned timetable includes breaks; otherwise, concentration drops after about an hour.',
      'The quadratic formula, x = (-b ± √(b² - 4ac)) / 2a, solves every quadratic equation.'
    ]
  };
  var target = '', typed = '', started = false, finished = false, t0 = 0, timer = null, dur = 60;
  var box = $('#text'), ta = $('#input'), timeEl = $('#time'), out = $('#out');

  function pick(a) { return a[Math.floor(Math.random() * a.length)]; }
  function build(level) {
    var parts = [], i;
    if (level === 'hard') { var s = POOL.hard.slice(); for (i = s.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var tmp = s[i]; s[i] = s[j]; s[j] = tmp; } return s.join(' '); }
    for (i = 0; i < 110; i++) parts.push(pick(POOL[level]));
    return parts.join(' ');
  }
  function paint() {
    SP.clear(box);
    var frag = document.createDocumentFragment();
    for (var i = 0; i < target.length; i++) {
      var c = h('span', { text: target[i] });
      if (i < typed.length) c.className = typed[i] === target[i] ? 'ok' : 'no';
      else if (i === typed.length && !finished) c.className = 'cur';
      frag.appendChild(c);
    }
    box.appendChild(frag);
  }
  function restart() {
    clearInterval(timer); started = false; finished = false; typed = ''; ta.value = ''; ta.disabled = false;
    dur = SP.num($('#duration').value) || 60; target = build($('#level').value);
    timeEl.textContent = dur + 's'; out.hidden = true; paint();
  }
  function stats(elapsed) {
    var correct = 0; for (var i = 0; i < typed.length; i++) if (typed[i] === target[i]) correct++;
    var wrong = typed.length - correct, mins = Math.max(elapsed, 1) / 60;
    return { correct: correct, wrong: wrong, wpm: correct / 5 / mins, acc: typed.length ? (correct / typed.length) * 100 : 0 };
  }
  function finish() {
    if (finished) return; finished = true; clearInterval(timer); ta.disabled = true;
    var elapsed = Math.min(dur, (Date.now() - t0) / 1000), s = stats(elapsed);
    paint();
    if (!typed.length) { SP.result(out, '0', 'Words per minute', [h('p', { class: 'muted', text: 'You did not type anything. Press Restart and try again.' })]); return; }
    SP.result(out, SP.fmt(s.wpm, 0) + ' WPM', 'Your typing speed', [
      SP.kv([['Accuracy', SP.fmt(s.acc, 1) + '%'], ['Correct characters', String(s.correct)], ['Incorrect characters', String(s.wrong)], ['Time', SP.fmt(elapsed, 1) + ' s']]),
      h('p', { class: 'muted', text: 'WPM = (correct characters ÷ 5) ÷ minutes. Accuracy = correct ÷ total typed characters, based on your final text.' })], 'ok');
  }
  ta.addEventListener('input', function () {
    if (finished) return;
    typed = ta.value.slice(0, target.length);
    if (!started) {
      started = true; t0 = Date.now();
      timer = setInterval(function () {
        var left = Math.max(0, Math.ceil(dur - (Date.now() - t0) / 1000));
        timeEl.textContent = left + 's'; if (left <= 0) finish();
      }, 200);
    }
    paint();
    if (typed.length >= target.length) finish();
  });
  ta.addEventListener('paste', function (e) { e.preventDefault(); });
  $('#restart').addEventListener('click', function () { restart(); ta.focus(); });
  $('#level').addEventListener('change', restart);
  $('#duration').addEventListener('change', restart);
  restart();
})();
