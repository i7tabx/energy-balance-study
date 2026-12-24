// Uchiha theme engine: arc switching, animated eyes, VFX, particles, sound capsule, focus mode.
(function () {
  const E = window.EB, root = document.documentElement, A = 'assets/sasuke/';
  const $ = (s, el) => (el || document).querySelector(s);
  const EYES = { 1: 'eye_arc1_sharingan.png', 2: 'eye_arc2_mangekyou.png', 3: 'eye_arc3_rinnegan.png' };
  const HERO = { 1: 'hero_arc1_chidori.jpg', 2: 'hero_arc2_susanoo_amaterasu.jpg', 3: 'hero_arc3_rinnegan_portal.jpg' };
  E.asset = f => new URL(A + f, document.baseURI).href;
  E.HERO = HERO; E.EYES = EYES;

  // Optional soundtrack files: drop arc1.mp3 / arc2.mp3 / arc3.mp3 into assets/audio/ and list them here.
  // Empty list = procedural ambient tones (no network requests, no console errors).
  const AUDIO_TRACKS = [];

  const store = { get: (k, d) => E.store.get(k, d), set: (k, v) => E.store.set(k, v) };
  let arc = +store.get('arc', 1) || 1;
  root.dataset.arc = arc;
  if (store.get('focus', false)) root.dataset.focusMode = 'true';
  const reduced = () => root.dataset.focusMode === 'true' || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  // ---------- eye markup ----------
  E.eyeHTML = (n, cls) => `<span class="sasuke-eye-stage ${cls || ''}" data-eye><img class="sasuke-eye-img eye-${n}" src="${E.asset(EYES[n])}" alt="" draggable="false"></span>`;
  const activateEyes = () => document.querySelectorAll('[data-eye]').forEach(s => { s.classList.remove('eye-activating'); void s.offsetWidth; s.classList.add('eye-activating'); setTimeout(() => s.classList.remove('eye-activating'), 900); });

  // ---------- chrome: crest, top eye, flames, capsule, canvas ----------
  function mountChrome() {
    const brand = $('.brand');
    if (brand && !$('.crest', brand)) brand.insertAdjacentHTML('afterbegin', `<img class="crest" src="${E.asset('logo_uchiha_crest.png')}" alt="">`);
    const theme = $('#themeBtn');
    if (theme && !$('.topeye')) theme.insertAdjacentHTML('beforebegin', E.eyeHTML(arc, 'topeye'));
    document.body.insertAdjacentHTML('beforeend', `<canvas id="fxCanvas" aria-hidden="true"></canvas><div class="amaterasu-edge" aria-hidden="true"></div>
<div class="capsule" role="group" aria-label="الصوت والتركيز">
  <button type="button" id="sndBtn" aria-pressed="false" title="تشغيل/كتم الصوت">🔇 الصوت</button>
  <input type="range" id="sndVol" min="0" max="100" value="${store.get('vol', 40)}" aria-label="مستوى الصوت">
  <button type="button" id="focusBtn" aria-pressed="${root.dataset.focusMode === 'true'}" title="يقلل الحركة وقت حل المعادلات">🎯 تركيز</button>
</div>`);
    $('.topeye').addEventListener('click', () => { activateEyes(); sfx('eye'); });
    const lyr = $('.layout'); if (lyr) document.body.insertBefore($('#fxCanvas'), lyr);
  }

  // ---------- arc switching ----------
  function setArc(n, announce) {
    n = +n || 1;
    const changed = n !== arc;
    arc = n; root.dataset.arc = n; store.set('arc', n);
    document.querySelectorAll('.topeye img').forEach(i => { i.src = E.asset(EYES[n]); i.className = 'sasuke-eye-img eye-' + n; });
    particles.setArc(n);
    audio.setArc(n);
    if (changed || announce) { activateEyes(); if (changed) sfx('arc'); }
  }

  // ---------- page art for the five portrait pages ----------
  const ART = {
    final: ['gallery_think.jpg', 'قبل أي معركة: خطة. اقرا شكل الامتحان وشنو يتكرر، وبعدين ادخل الأركات بالترتيب.'],
    exams: ['gallery_snow.jpg', 'أسئلة السنين هي ساحة التدريب الحقيقية: الدكتورة تعيد أمثلة الكتاب بأرقام ووحدات ثانية.'],
    quizbank: ['gallery_drink.jpg', 'استراحة قصيرة، وبعدها جولة أسئلة سريعة. الهدف 90% أو أكثر.'],
    review: ['gallery_cloak.jpg', 'آخر نظرة قبل الامتحان: ورقة القوانين والفخاخ. لا تبدي شي جديد هسه.'],
    s16: ['gallery_rest.jpg', 'هذا القسم خفيف: تعاريف تحفظها، وتجي فراغات بكل فاينل. اقراه وانت مرتاح.']
  };

  // ---------- route hook ----------
  E.onRoute = (page, main) => {
    const a = page.arc || (/^arc(\d)$/.exec(page.id) || [])[1];
    if (a) setArc(a, /^arc\d$/.test(page.id));
    if (ART[page.id]) {
      const h1 = $('h1', main), art = `<div class="page-art"><blockquote>${ART[page.id][1]}</blockquote><img src="${E.asset(ART[page.id][0])}" alt="" loading="lazy"></div>`;
      const strat = $('.strat', main);
      (strat || h1) ? (strat || h1).insertAdjacentHTML('afterend', art) : main.insertAdjacentHTML('afterbegin', art);
    }
    const strat = $('.strat', main);
    if (strat) { if (strat.querySelector('.lvl.l3')) strat.classList.add('hard'); strat.insertAdjacentHTML('afterend', '<div class="sword-div" aria-hidden="true"></div>'); }
    if (+root.dataset.arc === 3 && !reduced()) { main.classList.remove('amenotejikara-warp'); void main.offsetWidth; main.classList.add('amenotejikara-warp'); }
    main.querySelectorAll('.arccard, .arc-hero, .mission a').forEach(el => el.classList.add('tilt'));
  };

  // ---------- 3D tilt + cursor-reactive eye shadow ----------
  document.addEventListener('pointermove', e => {
    if (reduced()) return;
    const x = (e.clientX / innerWidth - .5) * 2, y = (e.clientY / innerHeight - .5) * 2;
    root.style.setProperty('--mx', (x * 10).toFixed(1) + 'px'); root.style.setProperty('--my', (y * 10).toFixed(1) + 'px');
    const t = e.target.closest && e.target.closest('.tilt');
    document.querySelectorAll('.tilt.tilting').forEach(el => { if (el !== t) { el.classList.remove('tilting'); el.style.transform = ''; } });
    if (t) {
      const r = t.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
      t.classList.add('tilting'); t.style.transform = `perspective(900px) rotateY(${(px * 6).toFixed(2)}deg) rotateX(${(-py * 6).toFixed(2)}deg)`;
    }
  }, { passive: true });

  // ---------- answer feedback: bursts and shakes ----------
  let lastPt = { x: innerWidth / 2, y: innerHeight / 2 };
  document.addEventListener('pointerdown', e => { lastPt = { x: e.clientX, y: e.clientY }; audio.unlock(); }, { capture: true, passive: true });
  function burst() {
    if (reduced()) return;
    const b = document.createElement('div'); b.className = 'fx-burst b' + arc;
    b.style.left = lastPt.x + 'px'; b.style.top = lastPt.y + 'px';
    document.body.appendChild(b); setTimeout(() => b.remove(), 750);
  }
  const fbObserver = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => {
    if (n.nodeType !== 1) return;
    const fb = n.matches('.feedback') ? n : n.querySelector && n.querySelector('.feedback');
    if (!fb) return;
    if (fb.classList.contains('ok')) { burst(); sfx('ok'); }
    else if (fb.classList.contains('no')) { const card = fb.closest('.qcard, .model, .ex') || fb; card.classList.remove('answer-wrong-shake'); void card.offsetWidth; card.classList.add('answer-wrong-shake'); sfx('no'); }
  })));
  document.addEventListener('change', e => { if (e.target.matches('[data-done], [data-p3]') && e.target.checked) { burst(); sfx('ok'); } });

  // ---------- particles (Canvas 2D, capped DPR, pauses when hidden or in focus mode) ----------
  const particles = (() => {
    let cv, ctx, w, h, dpr, ps = [], mode = 1, raf = 0;
    const COL = { 1: ['56,189,248', '125,211,252'], 2: ['239,68,68', '168,85,247'], 3: ['192,132,252', '147,197,253'] };
    function size() { dpr = Math.min(window.devicePixelRatio || 1, 1.5); w = innerWidth; h = innerHeight; cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function spawn(i) {
      const c = COL[mode][i % 2];
      if (mode === 1) return { x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * 1.6, vy: (Math.random() - .5) * 1.6, r: Math.random() * 1.6 + .4, c, life: Math.random() * 60 + 20 };
      if (mode === 2) return { x: Math.random() * w, y: h + Math.random() * 40, vx: (Math.random() - .5) * .4, vy: -(Math.random() * .9 + .3), r: Math.random() * 2.2 + .6, c, life: Math.random() * 400 + 200 };
      const a = Math.random() * Math.PI * 2, d = Math.random() * Math.max(w, h) * .6;
      return { a, d, s: (Math.random() * .0015 + .0004) * (Math.random() < .5 ? 1 : -1), r: Math.random() * 1.4 + .3, c, tw: Math.random() * 6 };
    }
    function reset() { const n = Math.round(Math.min(90, (w * h) / 16000)); ps = Array.from({ length: n }, (_, i) => spawn(i)); }
    function frame() {
      raf = 0;
      if (document.hidden) return;
      ctx.clearRect(0, 0, w, h);
      const cx = w * .62, cy = h * .35;
      ps.forEach((p, i) => {
        let x, y, al;
        if (mode === 3) { p.a += p.s; p.tw += .03; x = cx + Math.cos(p.a) * p.d; y = cy + Math.sin(p.a) * p.d * .55; al = .35 + .35 * Math.sin(p.tw); }
        else {
          p.x += p.vx; p.y += p.vy; p.life--;
          if (mode === 1 && Math.random() < .02) { p.vx = (Math.random() - .5) * 2.4; p.vy = (Math.random() - .5) * 2.4; }
          if (p.life <= 0 || p.y < -20 || p.x < -20 || p.x > w + 20 || p.y > h + 60) ps[i] = spawn(i);
          x = p.x; y = p.y; al = mode === 1 ? .55 : .5;
        }
        ctx.beginPath(); ctx.fillStyle = `rgba(${p.c},${al})`; ctx.shadowColor = `rgba(${p.c},.9)`; ctx.shadowBlur = mode === 3 ? 6 : 10;
        ctx.arc(x, y, p.r, 0, Math.PI * 2); ctx.fill();
      });
      if (!reduced() && root.dataset.theme !== 'light') raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && cv && !reduced() && root.dataset.theme !== 'light') raf = requestAnimationFrame(frame); else if (cv && (reduced() || root.dataset.theme === 'light')) ctx.clearRect(0, 0, w, h); }
    return {
      init() { cv = $('#fxCanvas'); if (!cv || !cv.getContext) return; ctx = cv.getContext('2d'); size(); reset(); addEventListener('resize', () => { size(); reset(); }); document.addEventListener('visibilitychange', kick); kick(); },
      setArc(n) { mode = n; if (ctx) { reset(); kick(); } },
      kick
    };
  })();

  // ---------- audio: procedural ambient + UI sfx (Web Audio), optional mp3 crossfade ----------
  const audio = (() => {
    let ac, master, amb = null, on = store.get('sound', false), vol = store.get('vol', 40) / 100, cur = arc, tracks = {};
    const PAD = { 1: [110, 164.81, 0.18], 2: [73.42, 110, 0.1], 3: [164.81, 246.94, 0.3] };
    function ensure() {
      if (ac) return true;
      const C = window.AudioContext || window.webkitAudioContext; if (!C) return false;
      ac = new C(); master = ac.createGain(); master.gain.value = on ? vol : 0; master.connect(ac.destination); return true;
    }
    function startPad(n) {
      if (!ac) return;
      const old = amb, t = ac.currentTime;
      if (old) { old.g.gain.cancelScheduledValues(t); old.g.gain.setTargetAtTime(0, t, .5); setTimeout(() => old.nodes.forEach(o => { try { o.stop(); } catch (e) { /* stopped */ } }), 2500); }
      if (AUDIO_TRACKS.includes('arc' + n + '.mp3')) { playTrack(n); amb = null; return; }
      const [f1, f2, lfoRate] = PAD[n], g = ac.createGain(), lp = ac.createBiquadFilter();
      lp.type = 'lowpass'; lp.frequency.value = n === 3 ? 1400 : 700; g.gain.value = 0; g.gain.setTargetAtTime(.05, t, 1.2);
      const o1 = ac.createOscillator(), o2 = ac.createOscillator(), lfo = ac.createOscillator(), lg = ac.createGain();
      o1.type = 'sine'; o1.frequency.value = f1; o2.type = n === 2 ? 'sawtooth' : 'triangle'; o2.frequency.value = f2; o2.detune.value = 6;
      lfo.frequency.value = lfoRate; lg.gain.value = n === 2 ? 220 : 380; lfo.connect(lg); lg.connect(lp.frequency);
      const o2g = ac.createGain(); o2g.gain.value = n === 2 ? .12 : .35;
      o1.connect(lp); o2.connect(o2g); o2g.connect(lp); lp.connect(g); g.connect(master);
      [o1, o2, lfo].forEach(o => o.start());
      amb = { g, nodes: [o1, o2, lfo] };
    }
    function playTrack(n) {
      Object.values(tracks).forEach(a => fade(a, 0));
      const a = tracks[n] || (tracks[n] = Object.assign(new Audio('assets/audio/arc' + n + '.mp3'), { loop: true, volume: 0 }));
      a.play().then(() => fade(a, vol)).catch(() => { /* blocked until a click */ });
    }
    function fade(a, to) { const st = a.volume, t0 = performance.now(); (function step(t) { const k = Math.min(1, (t - t0) / 1200); a.volume = st + (to - st) * k; if (k < 1) requestAnimationFrame(step); else if (!to) a.pause(); })(t0); }
    function tone(freq, dur, type, gain, slide) {
      if (!ac || !on) return;
      const t = ac.currentTime, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(freq, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(gain, t + .01); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
    }
    return {
      unlock() { if (on && ensure() && ac.state === 'suspended') ac.resume(); if (on && ac && !amb && !Object.keys(tracks).length) startPad(cur); },
      toggle() {
        on = !on; store.set('sound', on);
        if (on && ensure()) { if (ac.state === 'suspended') ac.resume(); master.gain.setTargetAtTime(vol, ac.currentTime, .2); if (!amb) startPad(cur); }
        else if (ac) { master.gain.setTargetAtTime(0, ac.currentTime, .2); Object.values(tracks).forEach(a => fade(a, 0)); }
        return on;
      },
      setVol(v) { vol = v; store.set('vol', Math.round(v * 100)); if (ac && on) master.gain.setTargetAtTime(v, ac.currentTime, .1); Object.values(tracks).forEach(a => { if (!a.paused) a.volume = v; }); },
      setArc(n) { if (n === cur) return; cur = n; if (ac && on) startPad(n); },
      isOn: () => on, tone
    };
  })();
  function sfx(kind) {
    const t = audio.tone;
    if (kind === 'ok') { t(880, .18, 'triangle', .12); setTimeout(() => t(1320, .22, 'triangle', .1), 70); }
    else if (kind === 'no') t(140, .28, 'sine', .2, 70);
    else if (kind === 'arc') { t(220, .5, 'sawtooth', .05, 660); setTimeout(() => t(990, .25, 'triangle', .07), 180); }
    else if (kind === 'eye') t(520, .35, 'sine', .08, 1040);
  }

  // ---------- wire up once the shell exists ----------
  function init() {
    mountChrome();
    particles.init();
    const sb = $('#sndBtn'), fb = $('#focusBtn'), vr = $('#sndVol');
    const paintSnd = () => { sb.textContent = audio.isOn() ? '🔊 الصوت' : '🔇 الصوت'; sb.setAttribute('aria-pressed', audio.isOn()); };
    paintSnd();
    sb.addEventListener('click', () => { audio.toggle(); paintSnd(); sfx('eye'); });
    vr.addEventListener('input', () => audio.setVol(vr.value / 100));
    fb.addEventListener('click', () => {
      const f = root.dataset.focusMode !== 'true';
      if (f) root.dataset.focusMode = 'true'; else delete root.dataset.focusMode;
      store.set('focus', f); fb.setAttribute('aria-pressed', f); particles.kick();
    });
    const th = $('#themeBtn'); if (th) th.addEventListener('click', () => setTimeout(particles.kick, 0));
    fbObserver.observe(document.getElementById('main'), { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
