(function () {
  'use strict';
  var $ = SP.$;
  var MODES = { focus: 'Focus', short: 'Short break', long: 'Long break' };
  var cfg = Object.assign({ focus: 25, short: 5, long: 15, sound: true, volume: 0.5 }, SP.store.get('pomodoro', {}));
  var mode = 'focus', remaining = cfg.focus * 60, running = false, started = false, endAt = 0, timer = null, sessions = 0;
  var clock = $('#clock'), status = $('#status'), go = $('#go'), err = $('#err');
  var baseTitle = document.title;

  function mmss(s) { var m = Math.floor(s / 60), r = s % 60; return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0'); }
  function draw() {
    clock.textContent = mmss(remaining);
    document.title = (running ? mmss(remaining) + ' · ' : '') + baseTitle;
    SP.$$('.tab').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.mode === mode ? 'true' : 'false'); });
    go.textContent = running ? 'Pause' : (started && remaining > 0 ? 'Resume' : 'Start');
    $('#sessions').textContent = String(sessions);
  }
  function save() { SP.store.set('pomodoro', { focus: cfg.focus, short: cfg.short, long: cfg.long, sound: cfg.sound, volume: cfg.volume }); }
  function stop() { running = false; clearInterval(timer); timer = null; }
  function setMode(m) {
    stop(); mode = m; started = false; remaining = Math.round(cfg[m] * 60);
    status.textContent = MODES[m] + ' — ready when you are.'; draw();
  }
  function finish() {
    stop(); remaining = 0; started = false;
    if (mode === 'focus') sessions++;
    if (cfg.sound) SP.audio.beep(cfg.volume);
    var next = mode === 'focus' ? (sessions % 4 === 0 ? 'long' : 'short') : 'focus';
    status.textContent = MODES[mode] + ' finished. Up next: ' + MODES[next] + '.';
    draw();
    // Prepare the next mode, but do not auto-start it.
    setTimeout(function () { if (!running && remaining === 0) { mode = next; remaining = Math.round(cfg[next] * 60); started = false; draw(); } }, 1500);
  }
  function tick() {
    remaining = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
    draw();
    if (remaining <= 0) finish();
  }
  go.addEventListener('click', function () {
    if (running) { stop(); status.textContent = 'Paused.'; draw(); return; }
    if (remaining <= 0) remaining = Math.round(cfg[mode] * 60);
    SP.audio.unlock();
    started = true; running = true; endAt = Date.now() + remaining * 1000;
    timer = setInterval(tick, 250);
    status.textContent = MODES[mode] + ' in progress…'; draw();
  });
  $('#reset').addEventListener('click', function () { setMode(mode); });
  SP.$$('.tab').forEach(function (b) { b.addEventListener('click', function () { setMode(b.dataset.mode); }); });

  ['focus', 'short', 'long'].forEach(function (k) {
    var inp = $('#d-' + k); inp.value = cfg[k];
    inp.addEventListener('change', function () {
      var v = SP.num(inp.value);
      if (isNaN(v) || v < 1 || v > 180 || Math.round(v * 2) !== v * 2) {
        SP.err(err, 'Durations must be between 1 and 180 minutes.'); inp.value = cfg[k]; return;
      }
      SP.noErr(err); cfg[k] = v; save();
      if (k === mode && !running && !started) { remaining = Math.round(v * 60); draw(); }
      else status.textContent = 'New duration saved — it applies the next time you start this timer.';
    });
  });
  var snd = $('#sound'), vol = $('#volume');
  snd.checked = !!cfg.sound; vol.value = cfg.volume;
  snd.addEventListener('change', function () { cfg.sound = snd.checked; save(); });
  vol.addEventListener('input', function () { cfg.volume = SP.num(vol.value) || 0; save(); });
  $('#test').addEventListener('click', function () { SP.audio.beep(cfg.volume); });
  $('#clear').addEventListener('click', function () {
    SP.store.del('pomodoro'); cfg = { focus: 25, short: 5, long: 15, sound: true, volume: 0.5 };
    ['focus', 'short', 'long'].forEach(function (k) { $('#d-' + k).value = cfg[k]; });
    snd.checked = true; vol.value = 0.5; setMode(mode);
    status.textContent = 'Saved settings deleted and defaults restored.';
  });
  setMode('focus');
})();
