/* Na-na-na-na-Natale · Italian 2 song unit · app engine. Made with AI by Asu Sco.
   No logins, no data collection. Progress stays in this browser only. */
(function () {
'use strict';
var W = window, D = document;
var N = W.NNN;
var KEY = 'nananatale_v1';
var VIDEO = 'https://appuccinohub.github.io/music-hub/na-na-na-na-natale.mp4';
var APP = D.getElementById('app');

/* ---------- tiny DOM helpers ---------- */
function $(s, r) { return (r || D).querySelector(s); }
function el(tag, cls, html) { var e = D.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function img(name, alt, attrs) { var i = el('img'); i.src = 'img/' + name + '.webp'; i.alt = alt || ''; if (attrs) for (var k in attrs) i.setAttribute(k, attrs[k]); return i; }
function on(e, fn) { e.addEventListener('click', function (ev) { tone('tap'); fn(ev); }); }
var SV = {
  play: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4h4.5v16H6zM13.5 4H18v16h-4.5z"/></svg>',
  mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>',
  stop: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  dl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 4v11m-5-5 5 5 5-5M5 20h14"/></svg>',
  ear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg>',
  song: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5" fill="currentColor"/><circle cx="17.5" cy="16" r="2.5" fill="currentColor"/></svg>',
  vid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z" fill="currentColor"/></svg>',
  hint: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5.9 1 1 1.6h5c.1-.6.4-1.1 1-1.6A6 6 0 0 0 12 3z"/></svg>',
  ok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
  sound: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg>',
  muted: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h3l5 4V6L7 10z"/><path d="m16 9.5 5 5m0-5-5 5"/></svg>',
  proj: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6"/></svg>'
};

/* ---------- storage (never breaks the app) ---------- */
function lsGet(k) { try { return W.localStorage.getItem(k); } catch (e) { return null; } }
function lsSet(k, v) { try { W.localStorage.setItem(k, v); } catch (e) {} }
var S = { done: {}, ok: {}, mute: false, proj: false };
try { var raw = lsGet(KEY); if (raw) { var p = JSON.parse(raw); if (p && typeof p === 'object') { S.done = p.done || {}; S.mute = !!p.mute; S.proj = !!p.proj; } } } catch (e) {}
function save() { lsSet(KEY, JSON.stringify({ done: S.done, mute: S.mute, proj: S.proj })); }
function markOk(n) { S.ok[n] = true; }
function markDone(n) { S.done[n] = 1; save(); }

/* ---------- UI sounds (WebAudio, short and lively) ---------- */
var AC = null;
function tone(kind) {
  if (S.mute) return;
  try {
    AC = AC || new (W.AudioContext || W.webkitAudioContext)();
    if (AC.state === 'suspended') AC.resume().catch(function () {});
    var seq = kind === 'ok' ? [[660, 0, .1], [880, .09, .12], [1175, .18, .2]]
      : kind === 'try' ? [[392, 0, .14], [330, .13, .2]]
      : kind === 'done' ? [[523, 0, .12], [659, .1, .12], [784, .2, .12], [1047, .3, .32]]
      : [[720, 0, .05]];
    seq.forEach(function (s) {
      var o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + s[1];
      o.type = kind === 'tap' ? 'triangle' : 'sine'; o.frequency.value = s[0];
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(kind === 'tap' ? 0.08 : 0.16, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + s[2]);
      o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + s[2] + 0.03);
    });
  } catch (e) {}
}

/* ---------- audio clips ---------- */
var cur = null, recEl = null;
function stopClip() { if (cur) { try { cur.pause(); } catch (e) {} cur = null; } }
function clip(id, cb, ontime) {
  if (!id) return null;
  stopClip(); stopSong();
  var a = new Audio('audio/' + id + '.mp3'); a.preload = 'auto'; cur = a;
  if (ontime) a.addEventListener('timeupdate', function () { if (cur === a) ontime(a.currentTime); });
  a.addEventListener('ended', function () { if (cur === a) cur = null; if (cb) cb(); });
  a.play().catch(function () { if (cb) cb(); });
  return a;
}

/* ---------- song player (home) ---------- */
var song = null, songUI = null;
function fmt(t) { if (!isFinite(t)) t = 0; t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ':' + ('0' + (t % 60)).slice(-2); }
function stopSong() { if (song && !song.paused) { try { song.pause(); } catch (e) {} } if (songUI) songUI(); }

/* ---------- saving files (download, iOS share / new tab fallback) ---------- */
var IS_IOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
function note(elm, txt) { if (!elm) return; elm.hidden = false; elm.textContent = txt; }
function saveFile(blob, filename, noteEl) {
  var url = URL.createObjectURL(blob), isImg = /^image\//.test(blob.type);
  function anchor() { var a = D.createElement('a'); a.href = url; a.download = filename; a.rel = 'noopener'; a.style.display = 'none'; D.body.appendChild(a); a.click(); setTimeout(function () { a.remove(); }, 1000); }
  function newTab() {
    var w = null; try { w = W.open(url, '_blank'); } catch (e) {}
    if (!w) { try { location.href = url; } catch (e) {} }
    note(noteEl, isImg ? 'Your card opened in a new tab. Touch and hold the picture, then tap Save Image (or Save to Files).' : 'Your recording opened in a new tab. Tap the Share button, then Save to Files.');
  }
  function share() {
    var f = null; try { f = new File([blob], filename, { type: blob.type }); } catch (e) {}
    if (f && navigator.share && navigator.canShare) { var ok = false; try { ok = navigator.canShare({ files: [f] }); } catch (e) {} if (ok) { navigator.share({ files: [f], title: filename }).catch(function () {}); note(noteEl, 'Choose Save to Files (or Google Drive) in the share sheet.'); return; } }
    newTab();
  }
  if (IS_IOS) share();
  else { try { anchor(); note(noteEl, 'Saved to your Downloads folder as ' + filename + '.'); } catch (e) { newTab(); } }
  setTimeout(function () { try { URL.revokeObjectURL(url); } catch (e) {} }, 120000);
}
function extOf(mt) { mt = String(mt || '').toLowerCase(); if (mt.indexOf('mp4') !== -1 || mt.indexOf('m4a') !== -1 || mt.indexOf('aac') !== -1) return 'm4a'; if (mt.indexOf('ogg') !== -1) return 'ogg'; if (mt.indexOf('wav') !== -1) return 'wav'; return 'webm'; }

/* ---------- text matching ---------- */
function norm(s) {
  return String(s || '').normalize('NFC').toLowerCase().replace(/[\u2018\u2019\u02bc\u0060\u00b4]/g, "'")
    .replace(/[.,!?;:"\u00ab\u00bb()…]/g, ' ').replace(/\s+/g, ' ').trim();
}
function noAcc(s) { return norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC'); }

/* ---------- top bar ---------- */
var top = el('header', 'top');
var brand = el('button', 'brand', '<img src="img/icon.png" alt=""><span><b>Na-na-na-na-Natale</b><small>ITALIAN 2 · SONG UNIT</small></span>'); brand.type = 'button';
on(brand, function () { go('home'); });
var tbP = el('button', 'tb', SV.proj + '<span>Projector</span>'); tbP.type = 'button'; tbP.title = 'Bigger text for the projector'; tbP.setAttribute('aria-label', 'Projector mode: bigger text');
var tbM = el('button', 'tb'); tbM.type = 'button'; tbM.setAttribute('aria-label', 'Turn button sounds off or on');
function paintToggles() {
  tbP.setAttribute('aria-pressed', S.proj ? 'true' : 'false'); D.documentElement.classList.toggle('proj', S.proj);
  tbM.innerHTML = (S.mute ? SV.muted : SV.sound) + '<span>' + (S.mute ? 'Sound off' : 'Sound on') + '</span>';
  tbM.setAttribute('aria-pressed', S.mute ? 'true' : 'false');
}
on(tbP, function () { S.proj = !S.proj; save(); paintToggles(); });
on(tbM, function () { S.mute = !S.mute; save(); paintToggles(); if (!S.mute) tone('ok'); });
top.appendChild(brand); top.appendChild(el('div', 'sp')); top.appendChild(tbP); top.appendChild(tbM);
D.body.insertBefore(top, APP);
paintToggles();

/* ---------- routing ---------- */
var timers = [];
function later(fn, ms) { var t = setTimeout(fn, ms); timers.push(t); return t; }
function clearAll() {
  timers.forEach(clearTimeout); timers = [];
  stopClip(); stopSong(); songUI = null;
  if (recEl && recEl._stop) recEl._stop(); recEl = null;
  var m = $('.modal'); if (m) m.remove();
}
function route() {
  var q = new URLSearchParams(location.search);
  var a = q.get('a');
  if (q.get('done') === '1') return doneScreen();
  if (a && /^[1-4]$/.test(a)) return activity(+a);
  return home();
}
function go(where) {
  var url = location.pathname + (where === 'home' ? '' : where === 'done' ? '?done=1' : '?a=' + where);
  try { history.pushState(null, '', url); } catch (e) {}
  route(); W.scrollTo(0, 0);
}
W.addEventListener('popstate', function () { route(); });
function footer() { return el('footer', 'foot', '<span>Made with AI by Asu Sco</span><span><a href="links.html" style="color:inherit">All links</a> · Songs on <a href="https://appuccinohub.github.io/music-hub/" target="_blank" rel="noopener" style="color:inherit">Music Hub</a></span>'); }

/* ---------- home ---------- */
function home() {
  clearAll(); APP.innerHTML = '';
  var w = el('main', 'wrap');
  var hero = el('section', 'hero');
  var left = el('div');
  left.appendChild(el('span', 'kick', 'Italian 2 · Song unit'));
  left.appendChild(el('h1', '', 'Na-na-na-na-<em>Natale!</em>'));
  left.appendChild(el('p', 'lede', 'An urban Italian Christmas song, 2026 style: verbs, speaking, singing, and how Italy does the holidays.'));
  var r = el('div', 'row');
  var st = el('button', 'b g', '<span>Start the unit</span>' + SV.arrow); st.type = 'button';
  on(st, function () { go(1); });
  var wv = el('button', 'b', SV.vid + '<span>Watch the music video</span>'); wv.type = 'button';
  on(wv, function () { openVideo(); });
  r.appendChild(st); r.appendChild(wv); left.appendChild(r);
  var pl = el('div', 'player');
  pl.appendChild(el('h2', '', SV.song + ' Listen to the song'));
  pl.appendChild(el('p', '', 'Plays the song right here. Works offline after your first visit.'));
  var pr = el('div', 'pl-row');
  var back = el('button', 'skip', '−10s'); back.type = 'button'; back.setAttribute('aria-label', 'Back 10 seconds');
  var pb = el('button', 'pbtn', SV.play); pb.type = 'button'; pb.setAttribute('aria-label', 'Play the song');
  var fwd = el('button', 'skip', '+10s'); fwd.type = 'button'; fwd.setAttribute('aria-label', 'Forward 10 seconds');
  var sk = el('div', 'seek');
  var rng = el('input'); rng.type = 'range'; rng.min = 0; rng.max = 238; rng.step = 0.5; rng.value = 0; rng.setAttribute('aria-label', 'Song position');
  var tm = el('div', 'tm', '<span>0:00</span><span>3:58</span>');
  sk.appendChild(rng); sk.appendChild(tm);
  pr.appendChild(back); pr.appendChild(pb); pr.appendChild(fwd); pr.appendChild(sk); pl.appendChild(pr);
  song = song || new Audio('audio/song.mp3'); song.preload = 'metadata';
  function paintSong() {
    pb.innerHTML = song.paused ? SV.play : SV.pause; pb.setAttribute('aria-label', song.paused ? 'Play the song' : 'Pause the song');
    if (D.activeElement !== rng) rng.value = song.currentTime;
    tm.innerHTML = '<span>' + fmt(song.currentTime) + '</span><span>' + fmt(song.duration || 238.4) + '</span>';
  }
  songUI = paintSong;
  song.onpause = paintSong; song.onplay = paintSong; song.ontimeupdate = paintSong; song.onloadedmetadata = paintSong;
  on(pb, function () { if (song.paused) { stopClip(); song.play().catch(function () {}); } else song.pause(); paintSong(); });
  on(back, function () { song.currentTime = Math.max(0, song.currentTime - 10); paintSong(); });
  on(fwd, function () { song.currentTime = Math.min(song.duration || 238, song.currentTime + 10); paintSong(); });
  rng.addEventListener('input', function () { song.currentTime = +rng.value; paintSong(); });
  paintSong();
  hero.appendChild(left); hero.appendChild(pl); w.appendChild(hero);

  var how = el('section', 'sec');
  how.appendChild(el('h2', '', 'How this unit works'));
  var ol = el('ol', 'how');
  ['Watch the music video or play the song.', 'Do Activities 1 to 4. Each one starts with directions.', 'In Activity 2, sing or speak, then download your recording.', 'At the end, download your Ho Finito! card and turn it in on Google Classroom.'].forEach(function (t, i) {
    ol.appendChild(el('li', '', '<span class="n">' + (i + 1) + '</span><span>' + t + '</span>'));
  });
  how.appendChild(ol); w.appendChild(how);

  var acts = el('section', 'sec'); acts.appendChild(el('h2', '', 'The activities'));
  var g = el('div', 'grid');
  for (var n = 1; n <= 4; n++) {
    (function (n) {
      var A = N.acts[n];
      var b = el('button', 'acard'); b.type = 'button';
      var pic = el('div', 'pic'); pic.appendChild(img(A.img, ''));
      pic.appendChild(el('span', 'num', 'Activity ' + n + ' · ' + A.mins));
      if (S.done[n]) pic.appendChild(el('span', 'dn', SV.ok + 'Done'));
      b.appendChild(pic);
      b.appendChild(el('div', 'tx', '<h3>' + esc(A.title) + '</h3><p>' + A.sub + '</p>'));
      on(b, function () { go(n); });
      g.appendChild(b);
    })(n);
  }
  var f = el('button', 'acard fin'); f.type = 'button';
  f.appendChild(el('div', 'pic', '<span>Ho Finito!</span>'));
  var cnt = 0; for (var k = 1; k <= 4; k++) if (S.done[k]) cnt++;
  f.appendChild(el('div', 'tx', '<h3>My completion card</h3><p>' + cnt + ' of 4 activities finished</p>'));
  on(f, function () { go('done'); });
  g.appendChild(f);
  acts.appendChild(g); w.appendChild(acts);
  w.appendChild(footer());
  APP.appendChild(w);
  D.title = 'Na-na-na-na-Natale · Italian 2';
}
function openVideo() {
  stopClip(); stopSong();
  var m = el('div', 'modal'); m.setAttribute('role', 'dialog'); m.setAttribute('aria-label', 'Music video');
  var box = el('div', 'box');
  var v = el('video'); v.src = VIDEO; v.controls = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.preload = 'metadata'; v.poster = 'img/hero.webp';
  var r = el('div', 'row');
  var p = el('p', '', 'If the video does not load (no Wi-Fi), use the song player on this page.');
  var c = el('button', 'b s', 'Close'); c.type = 'button';
  function close() { try { v.pause(); } catch (e) {} m.remove(); }
  on(c, close);
  m.addEventListener('click', function (e) { if (e.target === m) close(); });
  D.addEventListener('keydown', function esc2(e) { if (!D.body.contains(m)) { D.removeEventListener('keydown', esc2); return; } if (e.key === 'Escape') { close(); D.removeEventListener('keydown', esc2); } });
  var o = el('a', 'b s', 'Open in a new tab'); o.href = VIDEO; o.target = '_blank'; o.rel = 'noopener';
  r.appendChild(p); var rr = el('div', 'row'); rr.appendChild(o); rr.appendChild(c); r.appendChild(rr);
  box.appendChild(r); box.appendChild(v); m.appendChild(box); D.body.appendChild(m);
  v.play().catch(function () {});
}

/* ---------- shared activity pieces ---------- */
var R = null;
function actBar(n, i, total, showDots) {
  var b = el('div', 'abar');
  var bk = el('button', 'b s', SV.back + '<span>Unit home</span>'); bk.type = 'button'; on(bk, function () { go('home'); });
  b.appendChild(bk);
  b.appendChild(el('h1', '', 'Activity ' + n + ' · ' + esc(N.acts[n].title)));
  if (showDots) {
    var d = el('div', 'dots'); d.setAttribute('aria-label', (i + 1) + ' of ' + total);
    for (var k = 0; k < total; k++) d.appendChild(el('i', k < i ? 'on' : k === i ? 'cur' : ''));
    b.appendChild(d);
    b.appendChild(el('span', 'sub', (i + 1) + ' / ' + total));
  }
  return b;
}
function dirScreen(n, w) {
  var A = N.acts[n];
  var c = el('section', 'card dirs');
  c.appendChild(img(A.img, ''));
  var t = el('div');
  t.appendChild(el('span', 'kick', 'Activity ' + n + ' · ' + A.mins));
  t.appendChild(el('h2', 'big1', esc(A.title)));
  var ol = el('ol'); A.dir.forEach(function (d) { ol.appendChild(el('li', '', esc(d))); });
  t.appendChild(ol);
  var s = el('button', 'b p', '<span>Start</span>' + SV.arrow); s.type = 'button';
  on(s, function () { R.started = true; render(); });
  t.appendChild(s); c.appendChild(t); w.appendChild(c);
}
function picCard(name, en, wide) {
  var f = el('figure', 'fig');
  var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Picture. Tap to see what it shows in English.');
  b.appendChild(img(name, 'Picture clue'));
  f.appendChild(b);
  var cap = el('figcaption', '', 'Tap the picture to see it in English.');
  var shown = false;
  on(b, function () { shown = !shown; cap.innerHTML = shown ? '<b>' + esc(en) + '</b>' : 'Tap the picture to see it in English.'; });
  return f;
}
function accentBar(inp) {
  var a = el('div', 'acc'); a.setAttribute('aria-label', 'Accent letters');
  ['à', 'è', 'é', 'ì', 'ò', 'ù', "'"].forEach(function (ch) {
    var b = el('button', '', esc(ch)); b.type = 'button'; b.setAttribute('aria-label', 'Insert ' + ch);
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    on(b, function () {
      var s = inp.selectionStart, e2 = inp.selectionEnd;
      if (typeof s === 'number') { inp.value = inp.value.slice(0, s) + ch + inp.value.slice(e2); inp.setSelectionRange(s + 1, s + 1); } else inp.value += ch;
      inp.focus();
    });
    a.appendChild(b);
  });
  return a;
}
function listenBtn(id, label) {
  var b = el('button', 'b s', SV.ear + '<span>' + esc(label || 'Listen') + '</span>'); b.type = 'button';
  on(b, function () { clip(id); });
  return b;
}

/* build/type question engine (Activities 1 and 3) */
function question(it, opts) {
  var wrap = el('div', 'qq');
  var answer = it.t === 'build' ? it.ans : it.ans[0];
  var accepted = it.t === 'build' ? [it.ans] : it.ans;
  var input = null, line = null, bank = null, chosen = [];
  if (opts.header) wrap.appendChild(opts.header(it));
  if (it.t === 'type') {
    var sent = el('div', 'sent');
    if (it.pre != null) sent.appendChild(D.createTextNode((it.pre ? it.pre + ' ' : '')));
    input = el('input', it.pre != null ? 'inp' : 'inpw'); input.type = 'text';
    ['autocorrect', 'autocomplete', 'autocapitalize'].forEach(function (a) { input.setAttribute(a, 'off'); });
    input.spellcheck = false; input.setAttribute('aria-label', 'Type your answer in Italian'); input.setAttribute('lang', 'it');
    sent.appendChild(input);
    if (it.post != null && it.post) sent.appendChild(D.createTextNode(' ' + it.post));
    wrap.appendChild(sent);
    if (it.pre == null) input.placeholder = 'Type in Italian…';
    wrap.appendChild(accentBar(input));
  } else {
    line = el('div', 'line'); line.setAttribute('aria-label', 'Your sentence');
    bank = el('div', 'bank'); bank.setAttribute('aria-label', 'Word chips');
    var all = it.chips.concat(it.extra || []);
    var order = all.map(function (_, i) { return i; });
    for (var j = order.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var tmp = order[j]; order[j] = order[k]; order[k] = tmp; }
    order.forEach(function (i) {
      var b = el('button', 'chip', esc(all[i])); b.type = 'button'; b.setAttribute('lang', 'it');
      b.setAttribute('draggable', 'true');
      b.addEventListener('dragstart', function (e) { try { e.dataTransfer.setData('text/plain', String(i)); } catch (x) {} });
      on(b, function () { if (b.classList.contains('used')) return; b.classList.add('used'); addWord(i, all[i]); });
      bank.appendChild(b); b._i = i;
    });
    line.addEventListener('dragover', function (e) { e.preventDefault(); });
    line.addEventListener('drop', function (e) { e.preventDefault(); var i = +(e.dataTransfer.getData('text/plain') || -1); var b = Array.prototype.filter.call(bank.children, function (x) { return x._i === i; })[0]; if (b && !b.classList.contains('used')) { b.classList.add('used'); addWord(i, all[i]); tone('tap'); } });
    wrap.appendChild(line); wrap.appendChild(bank);
  }
  function addWord(i, txt) {
    var c = el('button', 'chip', esc(txt)); c.type = 'button'; c.title = 'Tap to put it back';
    on(c, function () { if (solved) return; c.remove(); chosen.splice(chosen.indexOf(c), 1); var b = Array.prototype.filter.call(bank.children, function (x) { return x._i === i; })[0]; if (b) b.classList.remove('used'); });
    c._txt = txt; line.appendChild(c); chosen.push(c);
  }
  var acts = el('div', 'row');
  var chk = el('button', 'b p', 'Check'); chk.type = 'button';
  var hint = el('button', 'b s', SV.hint + '<span>Hint</span>'); hint.type = 'button';
  acts.appendChild(chk); acts.appendChild(hint);
  if (opts.extraBtns) opts.extraBtns.forEach(function (b) { acts.appendChild(b); });
  wrap.appendChild(acts);
  var fb = el('div', 'fb'); fb.setAttribute('role', 'status'); fb.setAttribute('aria-live', 'polite');
  wrap.appendChild(fb);
  var solved = false, hints = 0, tries = 0;
  function getVal() { return it.t === 'type' ? input.value : chosen.map(function (c) { return c._txt; }).join(' '); }
  function isRight(v) { var nv = norm(v); return accepted.some(function (a) { return norm(a) === nv; }); }
  function accentOnly(v) { var nv = noAcc(v); return accepted.some(function (a) { return noAcc(a) === nv && norm(a) !== nv; }); }
  function showOk(extra) {
    solved = true; chk.disabled = true; if (input) input.readOnly = true;
    if (bank) Array.prototype.forEach.call(bank.children, function (b) { b.disabled = true; });
    fb.className = 'fb ok show';
    var shownAns = String(it.show || answer);
    fb.innerHTML = '<span class="big">Perfetto! ' + esc(shownAns) + (/[.!?]$/.test(shownAns) ? '' : '.') + '</span>' + (extra || '') + '<span>' + esc(it.why) + '</span>';
    var row = el('div', 'row'); row.appendChild(listenBtn(it.au, 'Listen again'));
    var nx = el('button', 'b', '<span>' + (opts.last ? 'Finish' : 'Next') + '</span>' + SV.arrow); nx.type = 'button';
    on(nx, function () { opts.next(); });
    row.appendChild(nx);
    fb.appendChild(row);
    tone('ok'); clip(it.au);
    opts.solved && opts.solved();
    later(function () { if (R && R.token === opts.token) opts.next(); }, opts.delay || 4200);
  }
  function doCheck() {
    if (solved) return;
    var v = getVal();
    if (!norm(v)) { fb.className = 'fb hint show'; fb.textContent = it.t === 'type' ? 'Type your answer first. Stuck? Tap Hint.' : 'Tap some word chips first. Stuck? Tap Hint.'; return; }
    if (isRight(v)) return showOk('');
    if (accentOnly(v)) {
      fb.className = 'fb try show';
      fb.innerHTML = 'Almost! Check the accent. In Italian the accent changes the word: <b class="it">è</b> = is, <b class="it">e</b> = and. The answer is <b class="it">' + esc(it.show || answer) + '</b>. Use the accent buttons.';
      tone('try'); return;
    }
    tries++;
    var key = norm(v), why = '';
    if (it.miss) { for (var m in it.miss) { if (norm(m) === key) { why = it.miss[m]; break; } } }
    fb.className = 'fb try show';
    fb.innerHTML = '<b>Not yet. Look:</b> ' + (why ? esc(why) : 'The answer is <b class="it">' + esc(it.show || answer) + '</b>. ' + esc(it.why)) + ' <br>Try again: you can do it!';
    if (tries >= 2 && it.t === 'build') fb.innerHTML += '<br>' + hintText(2);
    tone('try');
    if (input) input.select();
  }
  function hintText(level) {
    if (level <= 1) return esc(it.hint || it.why);
    if (it.hint2) return esc(it.hint) + ' → <b class="it">' + esc(it.hint2) + '</b>';
    if (it.t === 'build') { var w = it.ans.split(' ')[0]; return 'It starts with: <b class="it">' + esc(w) + '</b>'; }
    return esc(it.hint || '');
  }
  on(chk, doCheck);
  if (input) input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); doCheck(); } });
  on(hint, function () { hints++; fb.className = 'fb hint show'; fb.innerHTML = '<b>Hint:</b> ' + hintText(hints); });
  setTimeout(function () { if (input && W.innerWidth > 900) input.focus(); }, 50);
  return wrap;
}

/* ---------- activity router ---------- */
function activity(n) {
  clearAll();
  R = { n: n, i: 0, started: false, token: Math.random(), mode: (R && R.mode) || 'sing' };
  render();
  D.title = 'Activity ' + n + ' · Na-na-na-na-Natale';
}
function render() {
  clearAll(); APP.innerHTML = '';
  var n = R.n;
  R.token = Math.random();
  var w = el('main', 'wrap');
  if (!R.started) { w.appendChild(actBar(n)); dirScreen(n, w); }
  else if (n === 1) a1Screen(w);
  else if (n === 2) a2Screen(w);
  else if (n === 3) a3Screen(w);
  else a4Screen(w);
  w.appendChild(footer());
  APP.appendChild(w);
  W.scrollTo(0, 0);
}
function nextItem(total) {
  return function () {
    if (R.i + 1 < total) { R.i++; render(); }
    else finishAct(R.n);
  };
}
function finishAct(n) {
  markDone(n);
  clearAll(); APP.innerHTML = '';
  var w = el('main', 'wrap');
  w.appendChild(actBar(n));
  var c = el('section', 'card center');
  c.appendChild(el('span', 'kick', 'Activity ' + n + ' · Done'));
  c.appendChild(el('h2', 'big1', n === 4 ? 'Bravissimo! You finished the unit.' : 'Bravissimo! Activity ' + n + ' done.'));
  var cnt = 0; for (var k = 1; k <= 4; k++) if (S.done[k]) cnt++;
  c.appendChild(el('p', 'lede2', cnt + ' of 4 activities finished so far.'));
  var row = el('div', 'row');
  if (n < 4) { var nx = el('button', 'b p', '<span>Go to Activity ' + (n + 1) + '</span>' + SV.arrow); nx.type = 'button'; on(nx, function () { go(n + 1); }); row.appendChild(nx); }
  var dn = el('button', 'b' + (n === 4 ? ' p' : ''), '<span>My Ho Finito! card</span>' + SV.arrow); dn.type = 'button'; on(dn, function () { go('done'); }); row.appendChild(dn);
  var ag = el('button', 'b s', 'Do Activity ' + n + ' again'); ag.type = 'button'; on(ag, function () { R = { n: n, i: 0, started: true, token: 0, mode: R.mode }; render(); }); row.appendChild(ag);
  var hm = el('button', 'b s', 'Unit home'); hm.type = 'button'; on(hm, function () { go('home'); }); row.appendChild(hm);
  c.appendChild(row); w.appendChild(c); w.appendChild(footer()); APP.appendChild(w);
  tone('done');
}

/* ---------- Activity 1 & 3 ---------- */
function enOf(it) { return it.en || ''; }
function a1Screen(w) {
  var L = N.a1, it = L[R.i];
  w.appendChild(actBar(1, R.i, L.length, true));
  var c = el('section', 'card task');
  c.appendChild(picCard(it.img, it.en));
  var q = question(it, {
    token: R.token, last: R.i === L.length - 1, next: nextItem(L.length), solved: function () { markOk(1); },
    header: function (it) {
      var h = el('div');
      h.appendChild(el('p', 'q', (it.t === 'build' ? 'Build this sentence:' : 'Type the missing verb:')));
      h.appendChild(el('p', 'sub', esc(it.en) + ' <span class="verb">· verb: <i lang="it">' + esc(it.verb) + '</i></span>'));
      if (it.song) h.appendChild(el('span', 'songtag', esc(it.song)));
      if (it.note) h.appendChild(el('div', 'note', esc(it.note)));
      return h;
    }
  });
  c.appendChild(q); w.appendChild(c);
}
function a3Screen(w) {
  var L = N.a3, it = L[R.i];
  w.appendChild(actBar(3, R.i, L.length, true));
  var c = el('section', 'card task');
  c.appendChild(picCard(it.img, it.en));
  var q = question(it, {
    token: R.token, last: R.i === L.length - 1, next: nextItem(L.length), solved: function () { markOk(3); },
    header: function (it) { var h = el('div'); h.appendChild(el('p', 'q', esc(it.q))); h.appendChild(el('p', 'sub', it.t === 'build' ? 'Use the word chips.' : 'Answer in Italian.')); return h; }
  });
  c.appendChild(q); w.appendChild(c);
}

/* ---------- Activity 2: Karaoke & Speak Studio ---------- */
function recorder(getName) {
  var wrap = el('div', 'recbox');
  var box = el('div', 'row'), st = el('p', 'recst', '');
  var rb = el('button', 'b p', '<span class="recdot"></span>' + SV.mic + '<span>Record me</span>'); rb.type = 'button';
  var pb = el('button', 'b s', SV.play + '<span>Play me back</span>'); pb.type = 'button'; pb.hidden = true;
  var db = el('button', 'b s', SV.dl + '<span>Download recording</span>'); db.type = 'button'; db.hidden = true;
  var dn = el('p', 'recst', ''); dn.hidden = true;
  var mr = null, chunks = [], url = null, stream = null, me = null, blob = null, fn = '';
  function stopAll() { try { if (mr && mr.state !== 'inactive') mr.stop(); } catch (e) {} try { if (me) me.pause(); } catch (e) {} }
  rb.onclick = function () {
    tone('tap');
    if (mr && mr.state === 'recording') { stopAll(); return; }
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !W.MediaRecorder) { st.textContent = 'This device cannot record here. Sing or say it out loud instead.'; return; }
    stopClip();
    navigator.mediaDevices.getUserMedia({ audio: true }).then(function (sm) {
      stream = sm; chunks = [];
      try { mr = new MediaRecorder(sm); } catch (e) { st.textContent = 'This device cannot record here. Sing or say it out loud instead.'; return; }
      mr.ondataavailable = function (ev) { if (ev.data && ev.data.size) chunks.push(ev.data); };
      mr.onstop = function () {
        try { stream.getTracks().forEach(function (t) { t.stop(); }); } catch (e) {}
        try {
          if (url) URL.revokeObjectURL(url);
          var mt = (mr && mr.mimeType) || (chunks[0] && chunks[0].type) || 'audio/webm';
          blob = new Blob(chunks, { type: mt }); url = URL.createObjectURL(blob);
          pb.hidden = false; db.hidden = false; dn.hidden = true; fn = getName() + '.' + extOf(mt);
          rb.classList.remove('recording');
          st.textContent = 'Saved on this device only. Listen back, or download it.';
        } catch (e) { st.textContent = 'Recording stopped.'; }
        rb.querySelector('span:last-child').textContent = 'Record again';
      };
      mr.start(); rb.classList.add('recording'); rb.querySelector('span:last-child').textContent = 'Stop'; st.textContent = 'Recording… sing or say it now!';
      setTimeout(function () { if (mr && mr.state === 'recording') stopAll(); }, 60000);
    }).catch(function () { st.textContent = 'The microphone is off. That is OK: sing or say it out loud to yourself.'; });
  };
  db.onclick = function () { if (!blob) return; tone('tap'); saveFile(blob, fn, dn); };
  pb.onclick = function () { if (!url) return; tone('tap'); stopClip(); try { if (me) me.pause(); me = new Audio(url); me.play().catch(function () {}); } catch (e) {} };
  box.appendChild(rb); box.appendChild(pb); box.appendChild(db);
  wrap.appendChild(box); wrap.appendChild(st); wrap.appendChild(dn);
  wrap.appendChild(el('p', 'tip', 'Upload your downloaded file to Google Classroom.'));
  wrap._stop = stopAll;
  recEl = wrap;
  return wrap;
}
function a2Screen(w) {
  var L = N.a2, k = L[R.i], mode = R.mode || 'sing';
  w.appendChild(actBar(2, R.i, L.length, true));
  var c = el('section', 'card task');
  c.appendChild(picCard(k.img, 'Part ' + (R.i + 1) + ' of the song'));
  var right = el('div');
  var modes = el('div', 'modes'); modes.setAttribute('role', 'group'); modes.setAttribute('aria-label', 'Choose how to practice');
  var ms = el('button', '', SV.song + '<span>Sing Along</span>'); ms.type = 'button';
  var mp = el('button', '', SV.mic + '<span>Speak &amp; Pronounce</span>'); mp.type = 'button';
  ms.setAttribute('aria-pressed', mode === 'sing' ? 'true' : 'false'); mp.setAttribute('aria-pressed', mode === 'speak' ? 'true' : 'false');
  on(ms, function () { if (mode !== 'sing') { R.mode = 'sing'; render(); } });
  on(mp, function () { if (mode !== 'speak') { R.mode = 'speak'; render(); } });
  modes.appendChild(ms); modes.appendChild(mp); right.appendChild(modes);
  right.appendChild(el('p', 'sub', mode === 'sing' ? 'The real song plays. Follow the lines as they light up and sing along!' : 'A clear voice says each line. Listen, then say it out loud, like an echo. Tap any line to hear it again.'));
  var ul = el('ul', 'lyr');
  var lis = k.lines.map(function (ln, idx) {
    var li = el('li', ln.au ? '' : 'skip');
    li.innerHTML = '<span lang="it">' + esc(ln.it) + '</span><small>' + esc(ln.en) + '</small>';
    if (mode === 'speak' && ln.au) { li.style.cursor = 'pointer'; li.setAttribute('tabindex', '0'); li.setAttribute('role', 'button'); li.setAttribute('aria-label', 'Hear this line: ' + ln.it); li.onclick = function () { tone('tap'); lit(idx); clip(ln.au, function () { li.classList.remove('on'); }); }; }
    ul.appendChild(li); return li;
  });
  function lit(idx) { lis.forEach(function (l, j) { l.classList.toggle('on', j === idx); }); }
  function clearLit() { lis.forEach(function (l) { l.classList.remove('on'); }); }
  right.appendChild(ul);
  right.appendChild(el('div', 'note', esc(k.note)));
  var row = el('div', 'row');
  var play = el('button', 'b p', SV.play + '<span>' + (mode === 'sing' ? 'Play the song clip' : 'Listen &amp; echo') + '</span>'); play.type = 'button';
  var slow = el('button', 'b s', 'Slower'); slow.type = 'button'; slow.setAttribute('aria-pressed', 'false');
  row.appendChild(play); if (mode === 'speak') row.appendChild(slow);
  right.appendChild(row);
  var playing = false;
  on(play, function () {
    if (playing) { stopClip(); playing = false; clearLit(); play.querySelector('span:last-child').innerHTML = mode === 'sing' ? 'Play the song clip' : 'Listen &amp; echo'; return; }
    playing = true; play.querySelector('span:last-child').textContent = 'Stop';
    function done() { playing = false; clearLit(); var s = play.querySelector('span:last-child'); if (s) s.innerHTML = mode === 'sing' ? 'Play again' : 'Listen again'; }
    if (mode === 'sing') {
      clip(k.clip, done, function (t) {
        var abs = k.c0 + t, idx = -1;
        k.lines.forEach(function (ln, j) { if (abs >= ln.t - 0.15) idx = j; });
        lit(idx);
      });
    } else {
      var seq = k.lines.map(function (ln, j) { return [j, ln.au]; }).filter(function (x) { return x[1]; });
      var rate = slow.getAttribute('aria-pressed') === 'true' ? 0.8 : 1;
      (function step(s) {
        if (!playing) return;
        if (s >= seq.length) return done();
        lit(seq[s][0]);
        var a = clip(seq[s][1], function () { lis[seq[s][0]].classList.remove('on'); later(function () { step(s + 1); }, 1700); });
        if (a) { try { a.playbackRate = rate; } catch (e) {} }
      })(0);
    }
  });
  on(slow, function () { var onn = slow.getAttribute('aria-pressed') !== 'true'; slow.setAttribute('aria-pressed', onn ? 'true' : 'false'); slow.style.background = onn ? '#F6D58A' : ''; });
  right.appendChild(recorder(function () { return 'na-na-natale-clip' + (R.i + 1); }));
  var nav = el('div', 'row'); nav.style.marginTop = '1rem';
  var nx = el('button', 'b', '<span>' + (R.i === L.length - 1 ? 'Finish Activity 2' : 'Next part') + '</span>' + SV.arrow); nx.type = 'button';
  on(nx, function () { if (R.i + 1 >= L.length) finishAct(2); else { R.i++; render(); } });
  if (R.i > 0) { var pv = el('button', 'b s', SV.back + '<span>Back</span>'); pv.type = 'button'; on(pv, function () { R.i--; render(); }); nav.appendChild(pv); }
  nav.appendChild(nx);
  right.appendChild(nav);
  c.appendChild(right); w.appendChild(c);
}

/* ---------- Activity 4: culture ---------- */
function imgsBlock(list) {
  var d = el('div', 'cimgs' + (list.length > 1 ? ' two' : '') + (list[0] === 'hero' ? ' wide' : ''));
  list.forEach(function (n) { d.appendChild(img(n, '')); });
  return d;
}
function a4Screen(w) {
  var L = N.a4, card = L[R.i];
  w.appendChild(actBar(4, R.i, L.length, true));
  var c = el('section', 'card task');
  c.appendChild(imgsBlock(card.img));
  var right = el('div', 'body');
  right.appendChild(el('span', 'kick', 'Card ' + (R.i + 1) + ' of ' + L.length));
  right.appendChild(el('h2', 'big1', esc(card.title)));
  card.body.forEach(function (p) { right.appendChild(el('p', '', p)); });
  var more = el('details', 'more'); more.appendChild(el('summary', '', 'Learn more'));
  var md = el('div'); card.more.forEach(function (p) { md.appendChild(el('p', '', p)); }); more.appendChild(md);
  right.appendChild(more);
  var ck = el('div', 'check');
  ck.appendChild(el('h3', '', esc(card.check.q)));
  var doneFlag = false;
  function cardDone() {
    if (doneFlag) return; doneFlag = true;
    var row = el('div', 'row'); row.style.marginTop = '.9rem';
    var nx = el('button', 'b p', '<span>' + (R.i === L.length - 1 ? 'Finish Activity 4' : 'Next card') + '</span>' + SV.arrow); nx.type = 'button';
    on(nx, function () { if (R.i + 1 >= L.length) finishAct(4); else { R.i++; render(); } });
    row.appendChild(nx); ck.appendChild(row);
  }
  var ch = card.check;
  if (ch.t === 'type') {
    var it = { t: 'type', pre: ch.pre, post: ch.post, ans: ch.ans, show: ch.show, why: ch.why, hint: ch.hint, hint2: ch.hint2, miss: ch.miss, au: ch.au };
    ck.appendChild(question(it, { token: R.token, solved: cardDone, next: function () { if (R.i + 1 >= L.length) finishAct(4); else { R.i++; render(); } } }));
  } else if (ch.t === 'match') matchCheck(ck, ch, cardDone);
  else if (ch.t === 'truth') truthCheck(ck, ch, cardDone);
  else youCheck(ck, ch, cardDone);
  right.appendChild(ck);
  c.appendChild(right); w.appendChild(c);
}
function shuffle(a) { a = a.slice(); for (var j = a.length - 1; j > 0; j--) { var k = Math.floor(Math.random() * (j + 1)); var t = a[j]; a[j] = a[k]; a[k] = t; } return a; }
function matchCheck(ck, ch, done) {
  var g = el('div', 'match'), cl = el('div', 'col'), cr = el('div', 'col');
  var sel = null, left = ch.pairs.length;
  var fb = el('div', 'fb'); fb.setAttribute('role', 'status'); fb.setAttribute('aria-live', 'polite');
  shuffle(ch.pairs.map(function (_, i) { return i; })).forEach(function (i) {
    var b = el('button', 'mb it2', esc(ch.pairs[i][0])); b.type = 'button'; b._i = i; b.setAttribute('lang', 'it');
    on(b, function () {
      if (b.classList.contains('done')) { clip(ch.pairs[i][2]); return; }
      Array.prototype.forEach.call(cl.children, function (x) { x.classList.remove('sel'); });
      b.classList.add('sel'); sel = b;
    });
    cl.appendChild(b);
  });
  shuffle(ch.pairs.map(function (_, i) { return i; })).forEach(function (i) {
    var b = el('button', 'mb', esc(ch.pairs[i][1])); b.type = 'button'; b._i = i;
    on(b, function () {
      if (b.classList.contains('done')) return;
      if (!sel) { fb.className = 'fb hint show'; fb.textContent = 'Tap a word on the left first, then its description.'; return; }
      if (sel._i === i) {
        sel.classList.remove('sel'); sel.classList.add('done'); b.classList.add('done'); sel = null; left--;
        fb.className = 'fb ok show'; fb.innerHTML = '<b>Nice match!</b> ' + esc(ch.pairs[i][3]);
        tone('ok'); clip(ch.pairs[i][2]);
        if (left === 0) { fb.innerHTML = '<span class="big">Perfetto! All matched.</span>'; done(); }
      } else {
        fb.className = 'fb try show';
        fb.innerHTML = '<b>Not that one.</b> <b class="it">' + esc(sel.textContent) + '</b> goes with: ' + esc(ch.pairs[sel._i][1]) + '. Try again!';
        tone('try');
      }
    });
    cr.appendChild(b);
  });
  g.appendChild(cl); g.appendChild(cr); ck.appendChild(g); ck.appendChild(fb);
}
function truthCheck(ck, ch, done) {
  var box = el('div', 'truth'), left = ch.items.length;
  ch.items.forEach(function (item) {
    var d = el('div', 'tr');
    d.appendChild(el('p', '', esc(item[0])));
    var row = el('div', 'row');
    var ex = el('p', 'ex', ''); ex.hidden = true;
    [['True', true], ['Not quite', false]].forEach(function (o) {
      var b = el('button', 'b s', o[0]); b.type = 'button';
      on(b, function () {
        if (d.classList.contains('done')) return;
        if (o[1] === item[1]) {
          d.classList.add('done'); Array.prototype.forEach.call(row.children, function (x) { x.disabled = true; });
          ex.hidden = false; ex.innerHTML = '<b>' + (item[1] ? 'True.' : 'Not quite.') + '</b> ' + esc(item[2]); tone('ok');
          left--; if (left === 0) done();
        } else {
          ex.hidden = false; ex.innerHTML = '<b>Look again:</b> ' + esc(item[2].replace(/^(True|Not quite)\. /, '')) + ' Try the other button.'; tone('try');
        }
      });
      row.appendChild(b);
    });
    d.appendChild(row); d.appendChild(ex); box.appendChild(d);
  });
  ck.appendChild(box);
}
function youCheck(ck, ch, done) {
  var chips = el('div', 'ychips');
  var line = el('div', 'sent');
  line.appendChild(D.createTextNode(ch.pre + ' '));
  var inp = el('input', 'inp'); inp.type = 'text'; inp.style.width = '14em'; inp.setAttribute('lang', 'it'); inp.setAttribute('aria-label', 'Finish the sentence in Italian');
  ['autocorrect', 'autocomplete', 'autocapitalize'].forEach(function (a) { inp.setAttribute(a, 'off'); }); inp.spellcheck = false;
  inp.placeholder = '…';
  line.appendChild(inp); line.appendChild(D.createTextNode('.'));
  ch.chips.forEach(function (c) {
    var b = el('button', '', '<span lang="it">' + esc(c[0]) + '</span><small>' + esc(c[1]) + '</small>'); b.type = 'button';
    on(b, function () {
      var v = inp.value.trim().replace(/[,.]$/, '');
      if (norm(v).split(' ').indexOf(norm(c[0]).split(' ')[0]) === -1 || !v) inp.value = v ? v + ' e ' + c[0] : c[0];
      clip(c[2]);
    });
    chips.appendChild(b);
  });
  ck.appendChild(chips); ck.appendChild(line); ck.appendChild(accentBar(inp));
  var row = el('div', 'row'); var chk = el('button', 'b p', 'Save my sentence'); chk.type = 'button'; var hint = el('button', 'b s', SV.hint + '<span>Hint</span>'); hint.type = 'button';
  row.appendChild(chk); row.appendChild(hint); ck.appendChild(row);
  var fb = el('div', 'fb'); fb.setAttribute('role', 'status'); fb.setAttribute('aria-live', 'polite'); ck.appendChild(fb);
  var saved = false;
  on(hint, function () { fb.className = 'fb hint show'; fb.innerHTML = 'Tap one or two phrases above, or type your own. Use the <b>io</b> form: <b class="it">mangio</b>, <b class="it">gioco</b>, <b class="it">ballo</b>…'; });
  on(chk, function () {
    var v = norm(inp.value);
    if (!v) { fb.className = 'fb hint show'; fb.textContent = 'Write or tap something first. Anything you do is a good answer!'; return; }
    var words = v.split(' ');
    var inf = words.filter(function (x) { return ch.inf.indexOf(x) !== -1; })[0];
    var hasIo = words.some(function (x) { return ch.io.indexOf(x) !== -1; }) || /\b(mi)\b/.test(v);
    if (inf) { fb.className = 'fb try show'; fb.innerHTML = 'Close! <b class="it">' + esc(inf) + '</b> is the "to" form. After <b>io</b>, change it to end in <b>-o</b>: <b class="it">' + esc(inf === 'dormire' ? 'dormo' : inf.replace(/are$/, 'o')) + '</b>.'; tone('try'); return; }
    if (!hasIo) { fb.className = 'fb try show'; fb.innerHTML = 'Almost! After <b>Durante le vacanze, io</b>… use a verb in the <b>io</b> form (ending in <b>-o</b>), like <b class="it">mangio</b> or <b class="it">gioco</b>. Tap a phrase above to hear one.'; tone('try'); return; }
    saved = true;
    fb.className = 'fb ok show';
    fb.innerHTML = '<span class="big">Bellissimo!</span>Your sentence: <b class="it" lang="it">' + esc(ch.pre + ' ' + inp.value.trim().replace(/\.$/, '') + '.') + '</b><br>Comparing your break with Italian winter holidays is a great way to connect cultures.';
    tone('ok');
    done();
  });
  inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); chk.click(); } });
}

/* ---------- Ho Finito! completion card ---------- */
function todayStr() { try { return new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) { var d = new Date(); return (d.getMonth() + 1) + '/' + d.getDate() + '/' + d.getFullYear(); } }
function todayKey() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function verifyCode() {
  var parts = ['NNNN'];
  for (var n = 1; n <= 4; n++) parts.push(n + '=' + (S.done[n] ? 1 : 0));
  parts.push(todayKey());
  var str = parts.join('|'), h1 = 0x811c9dc5, h2 = 0x5bd1e995;
  for (var i = 0; i < str.length; i++) { h1 ^= str.charCodeAt(i); h1 = Math.imul(h1, 0x01000193) >>> 0; h2 = (Math.imul(h2 ^ str.charCodeAt(i), 0x85ebca6b) + i) >>> 0; }
  var A = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ', out = '';
  for (var j = 0; j < 4; j++) out += A[(h1 >>> (j * 5)) & 31];
  out += '-';
  for (var k = 0; k < 4; k++) out += A[(h2 >>> (k * 5)) & 31];
  return out;
}
function loadImg(src) { return new Promise(function (res) { var im = new Image(); im.onload = function () { res(im); }; im.onerror = function () { res(null); }; im.src = src; }); }
function rr(x, a, b, w, h, r) { x.beginPath(); x.moveTo(a + r, b); x.arcTo(a + w, b, a + w, b + h, r); x.arcTo(a + w, b + h, a, b + h, r); x.arcTo(a, b + h, a, b, r); x.arcTo(a, b, a + w, b, r); x.closePath(); }
function drawCard(name) {
  var ready = D.fonts && D.fonts.load ? Promise.all([D.fonts.load('800 64px "Bricolage Grotesque"'), D.fonts.load('700 36px Manrope'), D.fonts.load('800 36px Manrope')]).catch(function () {}) : Promise.resolve();
  return Promise.all([ready, loadImg('img/hero.webp')]).then(function (r) {
    var cv = D.createElement('canvas'); cv.width = 1200; cv.height = 900; var x = cv.getContext('2d');
    var INK = '#2C1E16';
    if (r[1]) { var iw = r[1].width, ih = r[1].height, s = Math.max(1200 / iw, 900 / ih); x.drawImage(r[1], (1200 - iw * s) / 2, (900 - ih * s) / 2, iw * s, ih * s); }
    x.fillStyle = 'rgba(13,21,48,.55)'; x.fillRect(0, 0, 1200, 900);
    x.fillStyle = '#FAF6EE'; rr(x, 50, 50, 1100, 800, 34); x.fill();
    x.fillStyle = '#0D1530'; rr(x, 50, 50, 1100, 150, 34); x.fill(); x.fillRect(50, 150, 1100, 50);
    if (r[1]) { x.save(); rr(x, 80, 76, 176, 99, 12); x.clip(); x.drawImage(r[1], 80, 76, 176, 99); x.restore(); }
    x.fillStyle = '#F6D58A'; x.font = '800 58px "Bricolage Grotesque", system-ui, sans-serif'; x.textBaseline = 'middle';
    x.fillText('Na-na-na-na-Natale', 282, 112);
    x.fillStyle = '#FFF8EA'; x.font = '800 24px Manrope, system-ui, sans-serif'; x.fillText('ITALIAN 2  ·  SONG UNIT  ·  HO FINITO!', 284, 162);
    x.fillStyle = INK; x.font = '700 30px Manrope, system-ui, sans-serif'; x.fillText('Name:', 96, 256);
    x.font = '800 44px "Bricolage Grotesque", system-ui, sans-serif';
    var nm = name || '', maxW = 800; while (nm.length > 1 && x.measureText(nm).width > maxW) nm = nm.slice(0, -1);
    x.fillText(nm, 196, 254);
    x.strokeStyle = INK; x.lineWidth = 3; x.beginPath(); x.moveTo(192, 284); x.lineTo(1104, 284); x.stroke();
    for (var n = 1; n <= 4; n++) {
      var cy = 312 + (n - 1) * 92;
      x.fillStyle = '#FFFFFF'; rr(x, 96, cy, 1008, 76, 18); x.fill(); x.strokeStyle = '#E2D6C3'; x.lineWidth = 2; rr(x, 96, cy, 1008, 76, 18); x.stroke();
      var done = !!S.done[n];
      x.beginPath(); x.arc(140, cy + 38, 25, 0, Math.PI * 2); x.fillStyle = done ? '#1E6B36' : '#E8E0D2'; x.fill();
      if (done) { x.strokeStyle = '#FFFFFF'; x.lineWidth = 6; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(128, cy + 39); x.lineTo(137, cy + 48); x.lineTo(153, cy + 28); x.stroke(); }
      x.fillStyle = INK; x.font = '800 30px Manrope, system-ui, sans-serif'; x.fillText(n + ' · ' + N.acts[n].title, 184, cy + 39);
      if (!done) { x.fillStyle = '#5A4334'; x.font = '700 24px Manrope, system-ui, sans-serif'; x.textAlign = 'right'; x.fillText('not yet', 1080, cy + 39); x.textAlign = 'left'; }
    }
    x.fillStyle = INK; x.font = '700 28px Manrope, system-ui, sans-serif';
    x.fillText('Date: ' + todayStr(), 96, 728);
    x.fillText('Code: ' + verifyCode(), 96, 776);
    x.fillStyle = '#5A4334'; x.font = '700 22px Manrope, system-ui, sans-serif'; x.textAlign = 'right'; x.fillText('Made with AI by Asu Sco', 1104, 800); x.textAlign = 'left';
    return cv;
  });
}
function doneScreen() {
  clearAll(); APP.innerHTML = '';
  var w = el('main', 'wrap');
  var b = el('div', 'abar'); var bk = el('button', 'b s', SV.back + '<span>Unit home</span>'); bk.type = 'button'; on(bk, function () { go('home'); }); b.appendChild(bk); b.appendChild(el('h1', '', 'Ho Finito! · My completion card')); w.appendChild(b);
  var c = el('section', 'card fin center');
  var cnt = 0; for (var k = 1; k <= 4; k++) if (S.done[k]) cnt++;
  c.appendChild(el('h2', 'big1', cnt === 4 ? 'Ho finito! You finished all 4 activities.' : 'Your Ho Finito! card'));
  c.appendChild(el('p', 'lede2', cnt === 4 ? 'Type your name (optional), make your card, and download it.' : 'You can make your card now. It shows which activities you have finished on this device.'));
  var ul = el('ul', 'clist');
  for (var n = 1; n <= 4; n++) {
    (function (n) {
      var li = el('li', S.done[n] ? 'yes' : '');
      li.appendChild(el('span', 'ck', S.done[n] ? SV.ok : String(n)));
      li.appendChild(el('span', '', 'Activity ' + n + ' · ' + esc(N.acts[n].title)));
      if (!S.done[n]) { var g = el('button', 'b s', 'Go'); g.type = 'button'; on(g, function () { go(n); }); li.appendChild(g); }
      ul.appendChild(li);
    })(n);
  }
  c.appendChild(ul);
  var lab = el('label', 'namel', 'Your name (optional)'); lab.setAttribute('for', 'nm'); c.appendChild(lab);
  var inp = el('input', 'inpw namein'); inp.id = 'nm'; inp.type = 'text'; inp.maxLength = 40; inp.value = '';
  ['autocomplete', 'autocorrect'].forEach(function (a) { inp.setAttribute(a, 'off'); }); inp.setAttribute('spellcheck', 'false');
  c.appendChild(inp);
  c.appendChild(el('p', 'tip', 'Your name is drawn only on the picture. It is never saved or sent anywhere.'));
  var mk = el('button', 'b p', 'Make my card'); mk.type = 'button';
  var row = el('div', 'row'); row.style.justifyContent = 'center'; row.appendChild(mk); c.appendChild(row);
  var prev = el('div', 'cardprev'); prev.hidden = true; c.appendChild(prev);
  var dl = el('button', 'b', SV.dl + '<span>Download my card</span>'); dl.type = 'button'; dl.hidden = true;
  var nt = el('p', 'recst', ''); nt.hidden = true;
  var png = null;
  function make() {
    var nm = inp.value.trim();
    mk.disabled = true;
    drawCard(nm).then(function (cv) {
      cv.toBlob(function (bl) {
        mk.disabled = false;
        if (!bl) { note(nt, 'The card could not be made on this device. Take a screenshot of this page instead.'); return; }
        png = bl; prev.innerHTML = ''; var im = el('img'); im.src = cv.toDataURL('image/png'); im.alt = 'Your Ho Finito! completion card'; prev.appendChild(im); prev.hidden = false;
        dl.hidden = false; nt.hidden = true; tone('done');
      }, 'image/png');
    });
  }
  on(mk, make);
  inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); make(); } };
  on(dl, function () { if (png) saveFile(png, 'na-na-natale-ho-finito.png', nt); });
  var r2 = el('div', 'row'); r2.style.justifyContent = 'center'; r2.appendChild(dl); c.appendChild(r2); c.appendChild(nt);
  c.appendChild(el('p', 'lede2', 'Download this card and turn it in on Google Classroom. Attach your Activity 2 recordings too.'));
  w.appendChild(c); w.appendChild(footer()); APP.appendChild(w);
  D.title = 'Ho Finito! · Na-na-na-na-Natale';
}

route();
if ('serviceWorker' in navigator && location.protocol.indexOf('http') === 0) {
  W.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
}
})();
