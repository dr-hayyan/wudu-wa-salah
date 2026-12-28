/* منطق الموقع */
(function () {
  const view = document.getElementById('view');
  const langBtn = document.getElementById('langBtn');
  const STORE = 'ws-v1';
  let AUDIO_OK = [];

  const state = {
    lang: 'ar',
    route: 'home',
    wuduStep: 0,
    salahStep: 0,
    prayer: 'fajr',
    gender: 'male',
    done: false
  };

  /* ---------- التخزين ---------- */
  function save() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {}
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE);
      if (!raw) return;
      const s = JSON.parse(raw);
      Object.assign(state, s);
      if (!CONTENT[state.lang]) state.lang = 'ar';
    } catch (e) {}
  }

  const T = () => CONTENT[state.lang];
  const isRTL = () => T().dir === 'rtl';

  /* ---------- الصوت ---------- */
  const audio = new Audio();
  audio.preload = 'none';
  window.__wsAudio = audio;
  let playingId = null;

  function audioAvailable(id) { return AUDIO_OK.indexOf(id) !== -1; }

  function stopAudio() {
    if (!audio.paused) audio.pause();
    audio.removeAttribute('src');
    playingId = null;
    document.querySelectorAll('.btn.listen').forEach(b => {
      b.classList.remove('playing');
      b.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-sound"/></svg>`;
    });
  }

  function playAudio(id, btn) {
    if (!audioAvailable(id)) return;
    if (playingId === id && !audio.paused) { stopAudio(); return; }
    stopAudio();
    audio.src = `assets/audio/${state.lang}/${id}.mp3`;
    playingId = id;
    btn.classList.add('playing');
    btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-stop"/></svg>`;
    audio.play().catch(() => { stopAudio(); });
    audio.onended = () => stopAudio();
  }

  /* ---------- المسارات ---------- */
  const HASH = { home: '#/', wudu: '#/wudu', salah: '#/salah', 'salah-setup': '#/salah', sources: '#/sources' };

  function go(route, opts) {
    stopAudio();
    state.route = route;
    if (opts) Object.assign(state, opts);
    save();
    const h = HASH[route] || '#/';
    if (location.hash !== h) history.pushState(null, '', h);
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function fromHash() {
    const h = (location.hash || '').replace(/^#\/?/, '');
    if (h.indexOf('wudu') === 0) state.route = 'wudu';
    else if (h.indexOf('salah') === 0) state.route = 'salah';
    else if (h.indexOf('sources') === 0) state.route = 'sources';
    else state.route = 'home';
  }
  window.addEventListener('popstate', () => { fromHash(); render(); });

  /* ---------- عناصر مشتركة ---------- */
  function icon(id, cls) { return `<svg class="${cls || ''}" viewBox="0 0 24 24" aria-hidden="true"><use href="#${id}"/></svg>`; }

  function topbar() {
    document.documentElement.lang = T().htmlLang;
    document.documentElement.dir = T().dir;
    document.documentElement.dataset.lang = state.lang;
    document.getElementById('brandName').textContent = T().brand;
    document.getElementById('brandSub').textContent = T().brandSub;
    document.getElementById('langLabel').textContent = T().switchLabel;
    document.getElementById('footLeft').textContent = T().brand + ' — ' + T().brandSub;
    document.getElementById('footSrc').textContent = T().sources.title;
    document.title = T().brand + ' — ' + T().brandSub;
  }

  /* ---------- الرئيسية ---------- */
  function renderHome() {
    const t = T();
    const hasProgress = (state.route === 'wudu' && state.wuduStep > 0) || state.done;
    view.innerHTML = `
      <section class="hero">
        <div class="pattern"></div>
        <div class="hero-inner">
          <span class="kicker">${t.hero.kicker}</span>
          <h1 class="hero-title">${t.hero.title}</h1>
          <p class="hero-lead">${t.hero.lead}</p>
          <span class="hero-note">${icon('i-lock')} ${t.hero.note}</span>
        </div>
      </section>

      <div class="cards">
        <button class="card wudu" data-action="start-wudu">
          <div class="ct">
            <h2>${t.choose.wudu.title}</h2>
            <p>${t.choose.wudu.desc}</p>
            <span class="go">${t.ui.start} ${icon('i-arrow')}</span>
          </div>
          <span class="art">${icon('i-drop')}</span>
        </button>
        <button class="card salah" data-action="start-salah">
          <div class="ct">
            <h2>${t.choose.salah.title}</h2>
            <p>${t.choose.salah.desc}</p>
            <span class="go">${t.ui.start} ${icon('i-arrow')}</span>
          </div>
          <span class="art">${icon('i-rug')}</span>
        </button>
      </div>

      ${hasProgress ? `<div class="resume-bar">
        <span>${t.ui.resume}</span>
        <button data-action="resume">${state.done ? t.ui.restart : t.ui.resume}</button>
      </div>` : ''}

      <div class="home-foot">
        <div class="mini-notes">
          <div class="mini">${icon('i-check')}<span>${t.sources.lead}</span></div>
          <div class="mini">${icon('i-sound')}<span>${t.ui.audioNote}</span></div>
          <div class="mini">${icon('i-info')}<span>${t.sources.warn}</span></div>
          <div class="mini">${icon('i-lock')}<span>${t.sources.privacy}</span></div>
        </div>
      </div>`;
  }

  /* ---------- الوضوء ---------- */
  const REPEAT = { 'wudu-02': 3, 'wudu-03': 3, 'wudu-04': 3, 'wudu-05': 3, 'wudu-06': 3, 'wudu-09': 3 };

  function progressHTML(i, n) {
    const t = T();
    const pct = Math.round(((i + 1) / n) * 100);
    let dots = '';
    if (n <= 24) {
      for (let k = 0; k < n; k++) {
        dots += `<button class="dot ${k === i ? 'on' : (k < i ? 'done' : '')}" data-action="goto" data-i="${k}" aria-label="${t.ui.stepOf(k + 1, n)}"></button>`;
      }
    }
    return `<div class="progress">
      <span class="cnt">${t.ui.stepOf(i + 1, n)}</span>
      <span class="bar"><i style="width:${pct}%"></i></span>
    </div>${dots ? `<div class="dots">${dots}</div>` : ''}`;
  }

  function renderWudu() {
    const t = T();
    const steps = t.wudu.steps;
    const i = Math.min(state.wuduStep, steps.length - 1);
    const s = steps[i];
    const num = (state.lang === 'ar') ? toArabicNum(i + 1) : String(i + 1);
    const rep = REPEAT[s.id] || 0;

    view.innerHTML = `
      <section class="screen">
        <div class="crumb">
          <button data-nav="home">${icon('i-back')} ${t.ui.home}</button>
          <span>/</span><span>${t.wudu.title}</span>
        </div>
        <div class="player">
          <div class="stage-col">
            <div class="stage" id="stage">
              <img id="stageImg" src="assets/img/wudu.webp" alt="" style="transform:scale(${s.zoom || 1});transition:transform .6s cubic-bezier(.2,.8,.2,1)">
              <div class="veil"></div>
              <span class="badge">${t.ui.stepOf(i + 1, steps.length)}</span>
              ${rep ? `<span class="rakbadge">${rep}×</span>` : ''}
              <div class="watermark">${num}</div>
              <div class="drops">${rep ? repeat(rep) : ''}</div>
            </div>
          </div>
          <div class="pane">
            <span class="stepnum">${t.wudu.title}</span>
            <h2>${s.title}</h2>
            <p class="body">${s.text}</p>
            ${s.dua ? `<div class="dua"><div class="lbl">${icon('i-quote')}${t.ui.dua}</div><p>${s.dua}</p></div>` : ''}
            ${s.tip ? `<div class="tip">${icon('i-info')}<span>${s.tip}</span></div>` : ''}
            ${progressHTML(i, steps.length)}
            <div class="controls-inline"></div>
          </div>
        </div>
      </section>
      <div class="controls"><div class="inner">
        <button class="btn ghost" data-action="prev" ${i === 0 ? 'disabled' : ''} aria-label="${t.ui.prev}">${icon('i-back', 'arr')}</button>
        <button class="btn listen" data-action="listen" data-id="${s.id}" ${audioAvailable(s.id) ? '' : 'disabled title="' + t.ui.audioPending + '"'}>${icon('i-sound')}</button>
        <button class="btn primary" data-action="next">${i === steps.length - 1 ? t.ui.done : t.ui.next} ${icon('i-arrow', 'arr')}</button>
      </div></div>`;
  }

  function repeat(n) {
    let out = '';
    for (let k = 0; k < n; k++) out += '<i style="animation-delay:' + (k * 0.35) + 's"></i>';
    return out;
  }

  /* أسماء صور بديلة: خطوات بلا صورة مستقلة تستخدم أقرب صورة موجودة */
  const FIG_ALIAS = { rise: 'qiyam', salamR: 'salam', salamL: 'salam' };
  const FIG_MIRROR = { salamL: 1 };
  const figFile = (prefix, fig) => `assets/img/${prefix}-${FIG_ALIAS[fig] || fig}.webp`;

  function toArabicNum(n) {
    return String(n).replace(/[0-9]/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
  }

  /* ---------- الصلاة: الاختيار ---------- */
  function renderSalahSetup() {
    const t = T();
    const sel = t.salah.prayers.find(p => p.id === state.prayer) || t.salah.prayers[0];
    view.innerHTML = `
      <section class="screen setup">
        <div class="crumb">
          <button data-nav="home">${icon('i-back')} ${t.ui.home}</button>
          <span>/</span><span>${t.salah.title}</span>
        </div>
        <h1>${t.salah.title}</h1>
        <p class="lead">${t.salah.lead}</p>

        <div class="field">
          <div class="lab">${t.salah.choosePrayer}</div>
          <div class="prayers">
            ${t.salah.prayers.map(p => `
              <button class="prayer ${p.id === state.prayer ? 'sel' : ''}" data-action="pick-prayer" data-id="${p.id}">
                <b>${p.name}</b><span>${p.note}</span>
              </button>`).join('')}
          </div>
        </div>

        <div class="field">
          <div class="lab">${t.ui.figTitle}</div>
          <div class="genders">
            <button class="gender ${state.gender === 'male' ? 'sel' : ''}" data-action="pick-gender" data-id="male">${icon('i-man')} ${t.ui.male}</button>
            <button class="gender ${state.gender === 'female' ? 'sel' : ''}" data-action="pick-gender" data-id="female">${icon('i-woman')} ${t.ui.female}</button>
          </div>
        </div>

        <div class="controls"><div class="inner">
          <button class="btn primary" data-action="begin-salah">${t.ui.start} ${icon('i-arrow', 'arr')}</button>
        </div></div>
      </section>`;
  }

  /* ---------- الصلاة: الخطوات ---------- */
  function salahSequence() {
    const t = T();
    const p = t.salah.prayers.find(x => x.id === state.prayer) || t.salah.prayers[0];
    return { prayer: p, seq: buildSalahSequence(p.rakaat) };
  }

  function renderSalah() {
    const t = T();
    const { prayer, seq } = salahSequence();
    const i = Math.min(state.salahStep, seq.length - 1);
    const item = seq[i];
    const step = t.salah.steps[item.key];
    const prefix = state.gender === 'female' ? 'f' : 'm';
    const img = figFile(prefix, step.fig);

    view.innerHTML = `
      <section class="screen">
        <div class="crumb">
          <button data-action="salah-setup">${icon('i-back')} ${t.salah.title}</button>
          <span>/</span><span>${prayer.name}</span>
        </div>
        <div class="player">
          <div class="stage-col">
            <div class="stage" id="stage">
              <img id="stageImg" src="${img}" alt=""${FIG_MIRROR[step.fig] ? ' style="transform:scaleX(-1)"' : ''}>
              <div class="veil"></div>
              <span class="badge">${t.ui.stepOf(i + 1, seq.length)}</span>
              <span class="rakbadge">${t.ui.rakAhOf(item.rak, prayer.rakaat)}</span>
              <div class="fig-label">${icon(state.gender === 'female' ? 'i-woman' : 'i-man')} ${state.gender === 'female' ? t.ui.female : t.ui.male}</div>
            </div>
          </div>
          <div class="pane">
            <span class="stepnum">${prayer.name} · ${t.ui.rakAhOf(item.rak, prayer.rakaat)}</span>
            <h2>${step.title}</h2>
            <p class="body">${step.text}</p>
            ${step.dua ? `<div class="dua"><div class="lbl">${icon('i-quote')}${t.ui.dua}</div><p>${step.dua}</p></div>` : ''}
            ${step.tip ? `<div class="tip">${icon('i-info')}<span>${step.tip}</span></div>` : ''}
            ${progressHTML(i, seq.length)}
          </div>
        </div>
      </section>
      <div class="controls"><div class="inner">
        <button class="btn ghost" data-action="prev" ${i === 0 ? 'disabled' : ''} aria-label="${t.ui.prev}">${icon('i-back', 'arr')}</button>
        <button class="btn listen" data-action="listen" data-id="${step.id}" ${audioAvailable(step.id) ? '' : 'disabled title="' + t.ui.audioPending + '"'}>${icon('i-sound')}</button>
        <button class="btn primary" data-action="next">${i === seq.length - 1 ? t.ui.done : t.ui.next} ${icon('i-arrow', 'arr')}</button>
      </div></div>`;

    /* تحميل الصورة التالية مسبقًا */
    const nx = seq[i + 1];
    if (nx) {
      const nStep = t.salah.steps[nx.key];
      const im = new Image();
      im.src = figFile(prefix, nStep.fig);
    }
  }

  /* ---------- المصادر ---------- */
  function renderSources() {
    const t = T();
    view.innerHTML = `
      <section class="screen">
        <div class="crumb"><button data-nav="home">${icon('i-back')} ${t.ui.home}</button></div>
        <h1 style="font-family:var(--font-d);font-size:clamp(26px,7vw,38px);margin:6px 0 6px">${t.sources.title}</h1>
        <p class="lead" style="color:#c3d3ca;max-width:60ch">${t.sources.lead}</p>
        ${t.sources.items.map(x => `<div class="src-item"><b>${x.t}</b><p>${x.d}</p></div>`).join('')}
        <div class="warn-box">${icon('i-info')}<span>${t.sources.warn}</span></div>
        <div class="warn-box" style="background:rgba(131,183,163,.07);border-color:rgba(131,183,163,.3);color:#bcd3c9">${icon('i-lock')}<span>${t.sources.privacy}</span></div>
        <div class="field" style="margin-top:22px">
          <div class="lab">${t.ui.menu}</div>
          <div class="prayers">
            <button class="prayer" data-nav="home"><b>${t.ui.home}</b></button>
            <button class="prayer" data-action="start-wudu"><b>${t.choose.wudu.title}</b></button>
            <button class="prayer" data-action="start-salah"><b>${t.choose.salah.title}</b></button>
          </div>
        </div>
      </section>`;
  }

  /* ---------- النهاية ---------- */
  function renderFinish() {
    const t = T();
    const wasSalah = state.route === 'salah';
    let sub = t.ui.doneSub;
    if (wasSalah) {
      const { prayer } = salahSequence();
      sub = `${prayer.name} — ${t.ui.rakAhOf(prayer.rakaat, prayer.rakaat).replace(/^[^0-9\u0660-\u0669]*/, '')} · ${t.ui.doneSub}`;
    }
    view.innerHTML = `
      <section class="screen finish">
        <div class="tick">${icon('i-check')}</div>
        <h2>${t.ui.done}</h2>
        <p>${sub}</p>
        <div class="row">
          <button class="btn primary" data-action="restart">${icon('i-refresh')} ${t.ui.again}</button>
          <button class="btn ghost" data-nav="home">${t.ui.home}</button>
        </div>
      </section>`;
  }

  /* ---------- الرسم ---------- */
  function render() {
    topbar();
    if (state.done) { renderFinish(); return; }
    if (state.route === 'wudu') return renderWudu();
    if (state.route === 'salah') return renderSalah();
    if (state.route === 'salah-setup') return renderSalahSetup();
    if (state.route === 'sources') return renderSources();
    return renderHome();
  }

  /* ---------- الأحداث ---------- */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-action],[data-nav]');
    if (!el) return;
    const nav = el.dataset.nav;
    if (nav) { go(nav === 'home' ? 'home' : nav); return; }
    const a = el.dataset.action;

    if (a === 'start-wudu') { go('wudu', { wuduStep: 0, done: false }); }
    else if (a === 'start-salah') { go('salah-setup', { done: false }); }
    else if (a === 'salah-setup') { go('salah-setup'); }
    else if (a === 'pick-prayer') { state.prayer = el.dataset.id; state.salahStep = 0; save(); render(); }
    else if (a === 'pick-gender') { state.gender = el.dataset.id; save(); render(); }
    else if (a === 'begin-salah') { go('salah', { salahStep: 0 }); }
    else if (a === 'next') { next(); }
    else if (a === 'prev') { prev(); }
    else if (a === 'goto') { setIdx(parseInt(el.dataset.i, 10) || 0); }
    else if (a === 'listen') { playAudio(el.dataset.id, el); }
    else if (a === 'restart') { go('home', { wuduStep: 0, salahStep: 0, done: false }); }
    else if (a === 'resume') {
      if (state.route === 'wudu') go('wudu');
      else go('salah');
    }
  });

  function total() {
    if (state.route === 'wudu') return T().wudu.steps.length;
    const { seq } = salahSequence();
    return seq.length;
  }
  function idx() { return state.route === 'wudu' ? state.wuduStep : state.salahStep; }
  function setIdx(v) {
    if (state.route === 'wudu') state.wuduStep = v; else state.salahStep = v;
    save(); render();
  }
  function next() {
    const n = total();
    if (idx() >= n - 1) { state.done = true; save(); render(); window.scrollTo({ top: 0 }); return; }
    setIdx(idx() + 1);
  }
  function prev() { if (idx() > 0) setIdx(idx() - 1); }

  document.addEventListener('keydown', (e) => {
    if (state.done || (state.route !== 'wudu' && state.route !== 'salah')) return;
    if (e.key === 'ArrowRight') { isRTL() ? prev() : next(); }
    if (e.key === 'ArrowLeft') { isRTL() ? next() : prev(); }
    if (e.key === 'Escape') go('home');
  });

  /* سحب بالإصبع */
  let tx = 0, ty = 0;
  document.addEventListener('touchstart', (e) => {
    tx = e.touches[0].clientX; ty = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', (e) => {
    if (state.done || (state.route !== 'wudu' && state.route !== 'salah')) return;
    const dx = e.changedTouches[0].clientX - tx;
    const dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) < 60 || Math.abs(dy) > 50) return;
    if (dx < 0) { isRTL() ? prev() : next(); } else { isRTL() ? next() : prev(); }
  }, { passive: true });

  langBtn.addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'es' : 'ar';
    save(); render();
  });

  /* ---------- البدء ---------- */
  load();
  const qLang = (location.search.match(/[?&]lang=(ar|es)/) || [])[1];
  if (qLang) state.lang = qLang;
  if (location.hash && location.hash.length > 2) fromHash();
  if (state.done) state.done = false;
  fetch('assets/audio/manifest.json')
    .then(r => r.ok ? r.json() : [])
    .catch(() => [])
    .then(list => { AUDIO_OK = Array.isArray(list) ? list : []; render(); });

  render();
})();
