/* الوضوء والصلاة — مشهد ثلاثي الأبعاد */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { POSES6 } from './poses-cesium.js?v=7';
import { loadFigure, makePoser } from './fig-cesium.js?v=6';
import { POSES, applyPose, lerpPose } from './poses.js';

const C = window.CONTENT;
const SEQ = window.buildSalahSequence;
const STORE = 'ws3d-v1';

const state = {
  lang: 'ar', route: 'home', wuduStep: 0, salahStep: 0,
  prayer: 'fajr', gender: 'male', sound: true, unlocked: false, autoRotate: true
};
try { Object.assign(state, JSON.parse(localStorage.getItem(STORE) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) {} };
const _qs = new URLSearchParams(location.search);
const _qg = _qs.get('g');
if (_qg === 'male' || _qg === 'female') state.gender = _qg;
if (_qs.get('route')) state.route = _qs.get('route');
if (_qs.get('step')) { state.wuduStep = +_qs.get('step'); state.salahStep = +_qs.get('step'); }
if (_qs.get('prayer')) state.prayer = _qs.get('prayer');
if (_qs.get('lang')) state.lang = _qs.get('lang');
const T = () => C[state.lang];

/* ================= المشهد ================= */
const canvas = document.getElementById('scene');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xe8e3d8);
scene.fog = new THREE.Fog(0xe8e3d8, 8, 18);

const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
camera.position.set(1.62, 1.95, 3.75);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0.88, 0);
controls.enableDamping = true;
controls.dampingFactor = 0.07;
controls.enablePan = false;
controls.minDistance = 1.3;
controls.maxDistance = 5.2;
controls.minPolarAngle = 0.12;
controls.maxPolarAngle = 2.36;
controls.rotateSpeed = 0.85;
controls.zoomSpeed = 0.8;
controls.autoRotateSpeed = 0.45;

/* إضاءة */
scene.add(new THREE.HemisphereLight(0xffffff, 0xcfc6b4, 1.35));
const key = new THREE.DirectionalLight(0xfff6ea, 2.1);
key.position.set(2.6, 4.4, 2.8);
key.castShadow = true;
key.shadow.mapSize.set(1024, 1024);
key.shadow.camera.near = 1;
key.shadow.camera.far = 14;
key.shadow.camera.left = -3; key.shadow.camera.right = 3;
key.shadow.camera.top = 3; key.shadow.camera.bottom = -3;
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.035;
scene.add(key);
const rim = new THREE.DirectionalLight(0xe6ddcb, 0.75);
rim.position.set(-3, 2.4, -3);
scene.add(rim);

/* الأرضية */
scene.background = new THREE.Color(0xe8e3d8);
scene.fog = new THREE.Fog(0xe8e3d8, 9, 26);
const floor = new THREE.Mesh(
  new THREE.CircleGeometry(26, 64),
  new THREE.MeshStandardMaterial({ color: 0xd9d2c1, roughness: 1, metalness: 0 })
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

/* السجادة — نسيج مرسوم إجرائيًا */
function rugTexture() {
  const w = 512, h = 768;
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const x = cv.getContext('2d');
  x.fillStyle = '#a8442f'; x.fillRect(0, 0, w, h);
  x.fillStyle = '#8f3826'; x.fillRect(18, 18, w - 36, h - 36);
  x.strokeStyle = '#efe0c2'; x.lineWidth = 6;
  x.strokeRect(34, 34, w - 68, h - 68);
  x.strokeStyle = '#d8a35c'; x.lineWidth = 2;
  x.strokeRect(52, 52, w - 104, h - 104);
  /* قوس المحراب */
  x.beginPath();
  x.moveTo(w * 0.5 - 110, h * 0.72);
  x.lineTo(w * 0.5 - 110, h * 0.40);
  x.quadraticCurveTo(w * 0.5, h * 0.18, w * 0.5 + 110, h * 0.40);
  x.lineTo(w * 0.5 + 110, h * 0.72);
  x.closePath();
  x.strokeStyle = '#efe0c2'; x.lineWidth = 4; x.stroke();
  /* زخرفة صغيرة */
  x.fillStyle = 'rgba(239,224,194,.16)';
  for (let i = 0; i < 9; i++) {
    for (let j = 0; j < 14; j++) {
      x.beginPath();
      x.arc(70 + i * 46, 70 + j * 46, 3.2, 0, 7);
      x.fill();
    }
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

const rug = new THREE.Mesh(
  new THREE.PlaneGeometry(1.70, 2.40),
  new THREE.MeshStandardMaterial({ map: rugTexture(), roughness: 0.95 })
);
rug.rotation.x = -Math.PI / 2;
rug.position.y = 0.004;
rug.receiveShadow = true;
scene.add(rug);

/* حوض الوضوء — حوض خزفي فاتح بماء جارٍ */
const basin = new THREE.Group();
const ceramic = new THREE.MeshStandardMaterial({ color: 0xf6f3ec, roughness: 0.38, metalness: 0.02 });
const brass = new THREE.MeshStandardMaterial({ color: 0xc9a25c, roughness: 0.26, metalness: 0.9 });
/* حوض مستطيل بسيط */
const BW = 0.64, BD = 0.46, BH = 0.19, BT = 0.032;
function bwall(w, h, d, x, y, z) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), ceramic);
  m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; basin.add(m); return m;
}
bwall(BW, BH, BT, 0, BH / 2 + 0.02, -BD / 2 + BT / 2);
bwall(BW, BH, BT, 0, BH / 2 + 0.02, BD / 2 - BT / 2);
bwall(BT, BH, BD, -BW / 2 + BT / 2, BH / 2 + 0.02, 0);
bwall(BT, BH, BD, BW / 2 - BT / 2, BH / 2 + 0.02, 0);
bwall(BW, BT, BD, 0, 0.035, 0);
const bowlBase = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.25, 0.05, 24), ceramic);
bowlBase.position.y = 0.018; bowlBase.castShadow = true; basin.add(bowlBase);
const water = new THREE.Mesh(
  new THREE.PlaneGeometry(BW - 2 * BT - 0.01, BD - 2 * BT - 0.01),
  new THREE.MeshStandardMaterial({ color: 0x8ec6d0, roughness: 0.05, metalness: 0.25, transparent: true, opacity: 0.88 })
);
water.rotation.x = -Math.PI / 2; water.position.y = 0.195; basin.add(water);
/* حنفية نحاسية */
const tapBase = new THREE.Mesh(new THREE.CylinderGeometry(0.034, 0.042, 0.06, 16), brass);
tapBase.position.set(0, 0.235, -0.145); basin.add(tapBase);
const tap = new THREE.Mesh(new THREE.CylinderGeometry(0.030, 0.032, 0.24, 16), brass);
tap.position.set(0, 0.375, -0.145); tap.castShadow = true; basin.add(tap);
const spout = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.16, 16), brass);
spout.position.set(0, 0.500, -0.070); spout.rotation.x = Math.PI / 2; spout.castShadow = true; basin.add(spout);
const nozzle = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.020, 0.055, 12), brass);
nozzle.position.set(0, 0.478, 0.010); basin.add(nozzle);
const stream = new THREE.Mesh(
  new THREE.CylinderGeometry(0.009, 0.013, 0.29, 10, 1, true),
  new THREE.MeshStandardMaterial({ color: 0xbfe8ea, transparent: true, opacity: 0.6, roughness: 0.05, metalness: 0.1, side: THREE.DoubleSide })
);
stream.position.set(0, 0.335, 0.010); basin.add(stream);
const splash = new THREE.Mesh(new THREE.RingGeometry(0.014, 0.052, 18),
  new THREE.MeshStandardMaterial({ color: 0xd8f2f4, transparent: true, opacity: 0.65, side: THREE.DoubleSide }));
splash.rotation.x = -Math.PI / 2; splash.position.set(0, 0.198, 0.010); basin.add(splash);
basin.scale.setScalar(0.86);
basin.position.set(0.62, 0, 0.30);
basin.visible = false;
scene.add(basin);

/* المجسّم: CesiumMan + ثوب + رأس كرة */
const FIG = { root: null, bones: null, group: new THREE.Group(), ready: false, skinned: [], cloth: [], head: new THREE.Group(), fig: null, poser: null };

function syncHead() {}
scene.add(FIG.group);
const PMAP = {
  qiyam: 'qiyam', takbir: 'takbir', ruku: 'ruku', rise: 'rise', sujud: 'sujud',
  jalsa: 'jalsa', tashahhud: 'tashahhud', salam: 'salamR', salamR: 'salamR', salamL: 'salamL',
  wStand: 'qiyam', wHands: 'qiyam', wMouth: 'wFace', wNose: 'wFace', wFace: 'wFace',
  wArm: 'wArm', wHead: 'wFace', wEars: 'wFace', wFeet: 'wFeet', wDua: 'wDua'
};
const CUR = { aim: {}, drop: 0, tweak: {} };
let wantPose = 'qiyam';

function clonePose(p) {
  const o = { aim: {}, drop: p.drop || 0, tweak: p.tweak || {} };
  for (const k in p.aim) o.aim[k] = p.aim[k].clone();
  if (p.handL) o.handL = p.handL.clone();
  if (p.handR) o.handR = p.handR.clone();
  return o;
}
function applyCur() {
  if (!FIG.ready || !FIG.poser) return;
  FIG.poser({ aim: CUR.aim, drop: CUR.drop, tweak: CUR.tweak, handL: CUR.handL, handR: CUR.handR });
}
const LOW_POSES = { sujud: 1, jalsa: 1, tashahhud: 1, salamR: 1, salamL: 1, ruku: 1 };
function cameraFor(key) {
  const low = LOW_POSES[key];
  controls.target.set(0, low ? 0.45 : 0.88, 0);
  camera.position.set(low ? 2.35 : 1.62, low ? 1.05 : 1.95, low ? 2.65 : 3.75);
  camera.lookAt(controls.target);
  controls.update();
}
function setPose(name) {
  wantPose = name;
  const key = PMAP[name] || 'qiyam';
  const target = POSES6[key] || POSES6.qiyam;
  if (window.__camFor) cameraFor(key);
  if (!FIG.ready) { pendingPose = key; return; }
  if (window.__instantPose) { const c = clonePose(target); CUR.aim = c.aim; CUR.drop = c.drop; CUR.tweak = c.tweak; CUR.handL = c.handL; CUR.handR = c.handR; applyCur(); syncHead(); return; }
  poseFrom = { aim: {}, drop: CUR.drop, tweak: CUR.tweak, handL: CUR.handL ? CUR.handL.clone() : null, handR: CUR.handR ? CUR.handR.clone() : null };
  for (const k in CUR.aim) poseFrom.aim[k] = CUR.aim[k].clone();
  poseTo = clonePose(target);
  poseT = 0;
}
let pendingPose = 'qiyam';
let poseFrom = null, poseTo = null, poseT = 1;
const _v = new THREE.Vector3();

function stepPose(dt) {
  if (!FIG.ready || !poseTo || poseT >= 1) return;
  poseT = Math.min(1, poseT + dt / 0.85);
  const e = poseT < 0.5 ? 4 * poseT * poseT * poseT : 1 - Math.pow(-2 * poseT + 2, 3) / 2;
  for (const k in poseTo.aim) {
    const a = poseFrom.aim[k] || poseTo.aim[k];
    CUR.aim[k] = a.clone().lerp(poseTo.aim[k], e).normalize();
  }
  for (const side of ['handL', 'handR']) {
    if (poseTo[side]) CUR[side] = (poseFrom[side] || poseTo[side]).clone().lerp(poseTo[side], e);
    else CUR[side] = null;
  }
  CUR.drop = poseFrom.drop + (poseTo.drop - poseFrom.drop) * e;
  CUR.tweak = e < 0.5 ? poseFrom.tweak : poseTo.tweak;
  applyCur();
  syncHead();
}

function rebuildFigure() {
  if (!FIG.ready || !FIG.fig) return;
  FIG.fig.setGender(state.gender);
  applyCur();
}

loadFigure({ url: './assets/models/cesium-man.glb', gender: state.gender }).then(fig => {
  FIG.fig = fig;
  FIG.root = fig.root;
  FIG.bones = fig.bones;
  FIG.cloth = fig.garments;
  FIG.skinned = [fig.body];
  FIG.group.add(fig.root);
  FIG.poser = makePoser(fig);
  FIG.ready = true;
  const first = POSES6[pendingPose] || POSES6.qiyam;
  const c = clonePose(first);
  CUR.aim = c.aim; CUR.drop = c.drop; CUR.tweak = c.tweak; CUR.handL = c.handL; CUR.handR = c.handR;
  applyCur();
  framePose(true);
}).catch(e => { console.error('figure', e); document.title = 'ERR ' + (e && e.message ? e.message : e); });

/* حلقة الرسم */
let last = performance.now();
function tick(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  stepPose(dt);
  /* ماء متحرك */
  if (basin.visible) {
    water.position.y = 0.195 + Math.sin(now * 0.004) * 0.003;
    stream.scale.y = 1 + Math.sin(now * 0.006) * 0.06;
    stream.material.opacity = 0.45 + Math.abs(Math.sin(now * 0.004)) * 0.25;
    splash.scale.setScalar(0.85 + Math.abs(Math.sin(now * 0.005)) * 0.35);
  }
  controls.autoRotate = state.autoRotate && state.route !== 'home';
  controls.update();
  renderer.render(scene, camera);
  requestAnimationFrame(tick);
}

const qs0 = new URLSearchParams(location.search);
const stageEl = document.getElementById('stage');
let lastW = 0, lastH = 0;
const _box = new THREE.Box3(), _size = new THREE.Vector3(), _ctr = new THREE.Vector3();

function framePose(instant) {
  const w = Math.max(1, stageEl.clientWidth), h = Math.max(1, stageEl.clientHeight);
  camera.aspect = w / h;
  camera.fov = h < 460 ? 44 : (h < 620 ? 38 : 32);
  camera.updateProjectionMatrix();
  FIG.group.updateMatrixWorld(true);
  _box.setFromObject(FIG.group);
  _box.getSize(_size); _box.getCenter(_ctr);
  const needH = Math.max(1.15, _size.y) * 1.30;
  const needW = Math.max(0.95, Math.max(_size.x, _size.z)) * 1.55;
  const vFov = camera.fov * Math.PI / 180;
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * camera.aspect);
  let d = Math.max((needH / 2) / Math.tan(vFov / 2), (needW / 2) / Math.tan(hFov / 2)) * 1.12;
  d = Math.min(6.2, Math.max(3.95, d));
  controls.minDistance = 1.4;
  controls.maxDistance = 7.0;
  const dir = camera.position.clone().sub(controls.target);
  if (dir.lengthSq() < 1e-6) dir.set(0.45, 0.44, 1);
  dir.normalize().multiplyScalar(d);
  controls.target.set(0, Math.max(0.30, _ctr.y), 0);
  if (qs0.get('dbg')) document.title = 'D='+d.toFixed(2)+' fov='+camera.fov+' asp='+camera.aspect.toFixed(2)+' size='+_size.toArray().map(v=>v.toFixed(2)).join(',')+' ctr='+_ctr.toArray().map(v=>v.toFixed(2)).join(',');
  camera.position.copy(controls.target).add(dir);
  controls.update();
}

function resize(force) {
  const w = Math.max(1, stageEl.clientWidth || innerWidth);
  const h = Math.max(1, stageEl.clientHeight || innerHeight);
  if (!force && Math.abs(w - lastW) < 2 && Math.abs(h - lastH) < 2) return;
  lastW = w; lastH = h;
  renderer.setSize(w, h, false);
  framePose();
}
addEventListener('resize', () => resize(false));

/* ================= الواجهة ================= */
const $ = (id) => document.getElementById(id);
const intro = $('intro'), panel = $('panel'), setup = $('setup');
const player = $('player');
window.__wsAudio = player;

const POSEMAP = {
  niyyah: 'wStand', hands: 'wHands', mouth: 'wMouth', nose: 'wNose', face: 'wFace',
  arms: 'wArm', head: 'wHead', ears: 'wEars', feet: 'wFeet', dua: 'wDua',
  qiyam: 'qiyam', takbir: 'takbir', ruku: 'ruku', rise: 'rise', sujud: 'sujud',
  jalsa: 'jalsa', tashahhud: 'tashahhud', salam: 'salam', salamR: 'salamR', salamL: 'salamL'
};

function sequence() {
  if (state.route === 'wudu') {
    return T().wudu.steps.map(s => ({ id: s.id, step: s, pose: POSEMAP[s.fig] || 'wStand', rak: 0 }));
  }
  const p = T().salah.prayers.find(x => x.id === state.prayer) || T().salah.prayers[0];
  return SEQ(p.rakaat).map(it => {
    const st = T().salah.steps[it.key];
    return { id: st.id, step: st, pose: POSEMAP[st.fig] || 'qiyam', rak: it.rak, rakaat: p.rakaat, key: it.key };
  });
}

function idx() { return state.route === 'wudu' ? state.wuduStep : state.salahStep; }
function setIdx(v) { if (state.route === 'wudu') state.wuduStep = v; else state.salahStep = v; save(); render(); }

let audioOK = [];
fetch('assets/audio/manifest.json').then(r => r.ok ? r.json() : []).catch(() => []).then(l => { audioOK = Array.isArray(l) ? l : []; });

function playStepAudio() {
  if (!state.unlocked || !state.sound) return;
  const seq = sequence();
  const it = seq[Math.min(idx(), seq.length - 1)];
  if (!it || audioOK.indexOf(it.id) === -1) return;
  player.src = `assets/audio/${state.lang}/${it.id}.mp3`;
  player.play().catch(() => {});
}

player.addEventListener('ended', () => { $('listenLbl').textContent = T().ui.listen; $('btnListen').classList.remove('playing'); });

function render() {
  const t = T();
  document.documentElement.lang = t.htmlLang;
  document.documentElement.dir = t.dir;
  document.documentElement.dataset.lang = state.lang;
  $('brandName').textContent = t.brand;
  $('brandSub').textContent = t.brandSub;
  $('langLabel').textContent = t.switchLabel;

  $('iKicker').textContent = t.hero.kicker;
  $('iTitle').textContent = t.hero.title;
  $('iLead').textContent = t.ui.hero3d || t.hero.lead;
  $('iNote').textContent = t.ui.hintRotate || t.hero.note;
  $('btnStartWudu').textContent = t.choose.wudu.title;
  $('btnStartSalah').textContent = t.choose.salah.title;
  $('btnPrev').textContent = t.ui.prev;
  $('btnNext').textContent = t.ui.next;
  $('listenLbl').textContent = t.ui.listen;
  $('duaLbl').textContent = t.ui.dua;
  $('setupTitle').textContent = t.salah.choosePrayer;
  $('figTitle').textContent = t.ui.figTitle;
  $('gMale').textContent = t.ui.male;
  $('gFemale').textContent = t.ui.female;
  $('btnBegin').textContent = t.ui.start;
  $('autoRotBtn').textContent = t.ui.autoRotate || 'لفّ تلقائي';
  $('hint').textContent = t.ui.hintRotate || '';

  const onHome = state.route === 'home';
  const hasPanel = true;
  if (document.body.classList.contains('has-panel') !== hasPanel) {
    document.body.classList.toggle('has-panel', hasPanel);
    requestAnimationFrame(() => resize(true));
  }
  intro.hidden = !onHome;
  panel.hidden = onHome || state.route === 'setup';
  setup.hidden = state.route !== 'setup';
  $('hint').style.opacity = (onHome || state.route === 'setup') ? '1' : '0';

  if (state.route === 'setup') {
    framePose();
    const list = $('prayerList');
    list.innerHTML = t.salah.prayers.map(p =>
      `<button class="prayer ${p.id === state.prayer ? 'sel' : ''}" data-p="${p.id}"><b>${p.name}</b><span>${p.note}</span></button>`
    ).join('');
    list.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { state.prayer = b.dataset.p; save(); render(); });
    $('gMale').classList.toggle('sel', state.gender === 'male');
    $('gFemale').classList.toggle('sel', state.gender === 'female');
    setPose('qiyam');
    basin.visible = false;
    return;
  }

  if (onHome) {
    basin.visible = false;
    setPose('qiyam');
    framePose();
    return;
  }

  const seq = sequence();
  const i = Math.min(idx(), seq.length - 1);
  const it = seq[i];
  basin.visible = state.route === 'wudu';
  rug.visible = true;
  setPose(it.pose);
  framePose();

  $('chipStep').textContent = t.ui.stepOf(i + 1, seq.length);
  const rakChip = $('chipRak');
  if (state.route === 'salah') {
    rakChip.hidden = false;
    rakChip.textContent = t.ui.rakAhOf(it.rak, it.rakaat);
  } else rakChip.hidden = true;

  $('stepTitle').textContent = it.step.title;
  $('stepText').textContent = it.step.text;
  $('stepDua').hidden = !it.step.dua;
  $('duaText').textContent = it.step.dua || '';
  $('stepTip').hidden = !it.step.tip;
  $('tipText').textContent = it.step.tip || '';
  $('bar').style.width = Math.round(((i + 1) / seq.length) * 100) + '%';
  $('btnPrev').disabled = i === 0;
  $('btnNext').textContent = i === seq.length - 1 ? (t.ui.finish || t.ui.next) : t.ui.next;

  if (state.unlocked) playStepAudio();
}

/* أحداث */
function go(route) { state.route = route; save(); render(); }
$('btnStartWudu').onclick = () => { unlock(); state.wuduStep = 0; go('wudu'); };
$('btnStartSalah').onclick = () => { unlock(); go('setup'); };
$('btnBegin').onclick = () => { unlock(); state.salahStep = 0; go('salah'); };
$('btnNext').onclick = () => { const n = sequence().length; if (idx() < n - 1) setIdx(idx() + 1); else { go('home'); } };
$('btnPrev').onclick = () => { if (idx() > 0) setIdx(idx() - 1); };
$('btnClose').onclick = () => go('home');
$('langBtn').onclick = () => { state.lang = state.lang === 'ar' ? 'es' : 'ar'; save(); render(); };
$('gMale').onclick = () => { state.gender = 'male'; save(); rebuildFigure(); render(); };
$('gFemale').onclick = () => { state.gender = 'female'; save(); rebuildFigure(); render(); };
$('btnSound').onclick = () => {
  state.sound = !state.sound; save();
  if (!state.sound) player.pause(); else { state.unlocked = true; playStepAudio(); }
  $('btnSound').classList.toggle('off', !state.sound);
};
$('btnListen').onclick = () => {
  if (!player.paused) { player.pause(); $('listenLbl').textContent = T().ui.listen; $('btnListen').classList.remove('playing'); return; }
  state.unlocked = true;
  const seq = sequence(); const it = seq[Math.min(idx(), seq.length - 1)];
  player.src = `assets/audio/${state.lang}/${it.id}.mp3`;
  player.play().then(() => { $('listenLbl').textContent = T().ui.stop; $('btnListen').classList.add('playing'); }).catch(() => {});
};
$('autoRotBtn').onclick = () => { state.autoRotate = !state.autoRotate; save(); $('autoRotBtn').classList.toggle('on', state.autoRotate); };

function unlock() {
  state.unlocked = true;
  player.src = `assets/audio/${state.lang}/${audioOK[0] || 'wudu-01'}.mp3`;
  player.play().catch(() => {});
  player.pause();
}

addEventListener('keydown', (e) => {
  if (state.route === 'home' || state.route === 'setup') return;
  if (e.key === 'ArrowLeft') { state.dir === 'rtl' ? $('btnNext').click() : $('btnPrev').click(); }
  if (e.key === 'ArrowRight') { state.dir === 'rtl' ? $('btnPrev').click() : $('btnNext').click(); }
});

/* المشهد يأخذ المساحة الحرة فوق اللوحة بالضبط */
function syncStage() {
  if (innerWidth >= 900) { document.documentElement.style.setProperty('--stage-bottom', '0px'); resize(true); return; }
  const el = state.route === 'home' ? intro.querySelector('.intro-card') : (state.route === 'setup' ? setup : panel);
  const h = el ? Math.round(el.getBoundingClientRect().height) + 14 : 0;
  document.documentElement.style.setProperty('--stage-bottom', h + 'px');
  resize(true);
}
if (window.ResizeObserver) {
  const ro = new ResizeObserver(() => syncStage());
  ro.observe(panel); ro.observe(setup);
}

/* البداية */
const qs = new URLSearchParams(location.search);
window.__instantPose = qs.get('instant') === '1';
window.__camFor = true;
if (qs.get('audit')) {
  setTimeout(() => {
    try { document.getElementById('btnListen').click(); } catch (e) {}
    setTimeout(() => {
      const de = document.documentElement, a = window.__wsAudio;
      document.title = 'AUDIT sw=' + de.scrollWidth + ' cw=' + de.clientWidth + ' bodySW=' + document.body.scrollWidth +
        ' paused=' + (a ? a.paused : 'none') + ' src=' + (a && a.src ? a.src.split('/').slice(-2).join('/') : '') +
        ' lang=' + state.lang + ' route=' + state.route + ' t=' + (a ? a.currentTime.toFixed(2) : '');
    }, 1800);
  }, 1500);
}
if (qs.get('rot') === '0') { state.autoRotate = false; }
if (qs.get('lang') === 'ar' || qs.get('lang') === 'es') state.lang = qs.get('lang');
if (qs.get('g') === 'male' || qs.get('g') === 'female') state.gender = qs.get('g');
if (qs.get('p')) state.prayer = qs.get('p');
if (qs.get('r') === 'wudu') { state.route = 'wudu'; state.wuduStep = parseInt(qs.get('s') || '0', 10) || 0; }
else if (qs.get('r') === 'salah') { state.route = 'salah'; state.salahStep = parseInt(qs.get('s') || '0', 10) || 0; }
else if (qs.get('r') === 'setup') state.route = 'setup';
resize();
$('autoRotBtn').classList.toggle('on', state.autoRotate);
$('btnSound').classList.toggle('off', !state.sound);
render();
syncStage();
requestAnimationFrame(tick);
