/* المجسّم: CesiumMan ببدن أملس + ثوب مخروطي + كمّين واسعين + رأس كرة + طاقية/حجاب */
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

const MAP = {
  hips: 'Skeleton_torso_joint_1', spine1: 'Skeleton_torso_joint_2', spine2: 'torso_joint_3',
  neck: 'Skeleton_neck_joint_1', head: 'Skeleton_neck_joint_2',
  shL: 'Skeleton_arm_joint_L__4_', uaL: 'Skeleton_arm_joint_L__3_', faL: 'Skeleton_arm_joint_L__2_',
  shR: 'Skeleton_arm_joint_R', uaR: 'Skeleton_arm_joint_R__2_', faR: 'Skeleton_arm_joint_R__3_',
  thL: 'leg_joint_L_1', snL: 'leg_joint_L_2', ftL: 'leg_joint_L_3', toL: 'leg_joint_L_5',
  thR: 'leg_joint_R_1', snR: 'leg_joint_R_2', ftR: 'leg_joint_R_3', toR: 'leg_joint_R_5'
};

const SKIN = 0xe0bb96, CLOTH = 0xf7f2e8, HIJAB = 0xb9c3cc;

export function loadFigure(opts = {}) {
  return new Promise((resolve, reject) => {
    new GLTFLoader().load(opts.url || './assets/models/cesium-man.glb', g => {
      try { resolve(build(g.scene, opts)); } catch (e) { reject(e); }
    }, undefined, reject);
  });
}

function build(root, opts) {
  const box = new THREE.Box3().setFromObject(root);
  const size = box.getSize(new THREE.Vector3());
  root.scale.setScalar(1.75 / size.y);
  root.traverse(o => { if (o.isMesh) { o.frustumCulled = false; o.castShadow = true; o.receiveShadow = true; } });

  const byName = {};
  root.traverse(o => { if (o.isBone) byName[o.name] = o; });
  const bones = {};
  for (const k in MAP) bones[k] = byName[MAP[k]];
  if (bones.head) bones.head.scale.setScalar(0.02);

  let body = null;
  root.traverse(o => { if (o.isSkinnedMesh && !body) body = o; });
  const skinMat = new THREE.MeshStandardMaterial({ color: SKIN, roughness: 0.85, metalness: 0 });
  body.material = skinMat;
  root.updateMatrixWorld(true);

  const bodyWorld = body.matrixWorld.clone();
  const invBody = bodyWorld.clone().invert();
  const restQuats = new Map();
  root.traverse(o => { if (o.isBone) restQuats.set(o, o.quaternion.clone()); });

  /* رؤوس الجسم في وضع الراحة — تُنسخ منها أوزان الجلد */
  const bodyVerts = (function () {
    const P = body.geometry.attributes.position, SI = body.geometry.attributes.skinIndex, SW = body.geometry.attributes.skinWeight;
    const arr = []; const v = new THREE.Vector3();
    for (let i = 0; i < P.count; i++) {
      v.set(P.getX(i), P.getY(i), P.getZ(i)).applyMatrix4(bodyWorld);
      arr.push({ x: v.x, y: v.y, z: v.z,
        si: [SI.getX(i), SI.getY(i), SI.getZ(i), SI.getW(i)],
        sw: [SW.getX(i), SW.getY(i), SW.getZ(i), SW.getW(i)] });
    }
    return arr;
  })();

  function skinGeo(worldPositions, index) {
    const n = worldPositions.length;
    const p = new Float32Array(n * 3), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
    const v = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      v.copy(worldPositions[i]);
      let best = 0, bd = Infinity;
      for (let k = 0; k < bodyVerts.length; k++) {
        const b = bodyVerts[k];
        const d = (b.x - v.x) ** 2 + (b.y - v.y) ** 2 + (b.z - v.z) ** 2;
        if (d < bd) { bd = d; best = k; }
      }
      const s = bodyVerts[best];
      for (let j = 0; j < 4; j++) { si[i * 4 + j] = s.si[j]; sw[i * 4 + j] = s.sw[j]; }
      const lp = v.clone().applyMatrix4(invBody);
      p[i * 3] = lp.x; p[i * 3 + 1] = lp.y; p[i * 3 + 2] = lp.z;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
    geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    geo.setIndex(index);
    geo.computeVertexNormals();
    return geo;
  }

  function skinGeoW(worldPositions, index, wfn) {
    const n = worldPositions.length;
    const p = new Float32Array(n * 3), si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
    const bones_ = body.skeleton.bones;
    for (let i = 0; i < n; i++) {
      const v = worldPositions[i];
      const ws = wfn(i, v);
      let tot = 0; for (const w of ws) tot += w[1];
      for (let j = 0; j < 4; j++) {
        const w = ws[j];
        si[i * 4 + j] = w ? Math.max(0, bones_.indexOf(bones[w[0]])) : 0;
        sw[i * 4 + j] = w ? w[1] / (tot || 1) : 0;
      }
      const lp = v.clone().applyMatrix4(invBody);
      p[i * 3] = lp.x; p[i * 3 + 1] = lp.y; p[i * 3 + 2] = lp.z;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(p, 3));
    geo.setAttribute('skinIndex', new THREE.BufferAttribute(si, 4));
    geo.setAttribute('skinWeight', new THREE.BufferAttribute(sw, 4));
    geo.setIndex(index);
    geo.computeVertexNormals();
    return geo;
  }

  /* تلوين بدن واحد: الذراعان قماش، الباقي جلد — لا يمكن أن ينفصل الكمّ */
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.9, metalness: 0, vertexColors: true });
  body.material = bodyMat;
  (function bodyColors() {
    const geo = body.geometry;
    const SI = geo.attributes.skinIndex, SW = geo.attributes.skinWeight;
    const n = geo.attributes.position.count;
    const col = new Float32Array(n * 3);
    const skinC = new THREE.Color(SKIN), clothC = new THREE.Color(CLOTH);
    const sb = body.skeleton.bones;
    const armSet = new Set(['shL', 'uaL', 'shR', 'uaR'].map(k => sb.indexOf(bones[k])).filter(i => i >= 0));
    for (let i = 0; i < n; i++) {
      let best = 0, bw = -1;
      for (let j = 0; j < 4; j++) { const w = SW.getComponent(i, j); if (w > bw) { bw = w; best = SI.getComponent(i, j); } }
      const c = armSet.has(best) ? clothC : skinC;
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  })();

  const clothMat = new THREE.MeshStandardMaterial({ color: CLOTH, roughness: 0.96, metalness: 0, side: THREE.DoubleSide });
  const garments = [];
  function garment(geo) {
    const m = new THREE.SkinnedMesh(geo, clothMat);
    m.bind(body.skeleton, body.bindMatrix);
    m.matrixAutoUpdate = false; m.matrix.copy(body.matrix);
    m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
    body.parent.add(m);
    garments.push(m);
    return m;
  }
  const ring = (n, r, y, zs, cz) => {
    const a = [];
    for (let i = 0; i < n; i++) { const t = i / n * Math.PI * 2; a.push(V(Math.sin(t) * r, y, Math.cos(t) * r * zs + (cz || 0))); }
    return a;
  };
  const stitch = (idx, base, n) => {
    for (let i = 0; i < n; i++) {
      const a = base + i, b = base + (i + 1) % n, c = base + n + i, d = base + n + (i + 1) % n;
      idx.push(a, c, b, b, c, d);
    }
  };
  const bpos = k => { const v = new THREE.Vector3(); bones[k].getWorldPosition(v); return v; };

  /* صدر الثوب */
  (function torso() {
    const N = 20, RINGS = [[1.44, 0.130, 0.72], [1.40, 0.192, 0.74], [1.34, 0.208, 0.76], [1.26, 0.210, 0.78], [1.18, 0.196, 0.79], [1.10, 0.152, 0.80], [1.02, 0.140, 0.80]];
    const pos = [], idx = [];
    RINGS.forEach(r => { ring(N, r[1], r[0], r[2], 0.01).forEach(p => pos.push(p)); });
    for (let i = 0; i < RINGS.length - 1; i++) stitch(idx, i * N, N);
    /* أوزان العمود الفقري فقط: لا تنجرف أكتاف الثوب مع الذراعين */
    garment(skinGeoW(pos, idx, (i, v) => {
      const y = v.y, t = (a, b) => Math.min(1, Math.max(0, (y - a) / (b - a)));
      const s1 = t(1.04, 1.18), s2 = t(1.22, 1.34);
      return [['hips', 1 - s1], ['spine1', s1 * (1 - s2)], ['spine2', s2]];
    }));
  })();

  /* التنّورة */
  (function skirt() {
    const N = 16, RINGS = [[1.07, 0.152, 0.80], [0.94, 0.188, 0.82], [0.74, 0.215, 0.85], [0.52, 0.235, 0.88], [0.30, 0.252, 0.90], [0.13, 0.258, 0.92], [0.09, 0.250, 0.92]];
    const pos = [], idx = [];
    RINGS.forEach(r => { ring(N, r[1], r[0], r[2], 0).forEach(p => pos.push(p)); });
    for (let i = 0; i < RINGS.length - 1; i++) stitch(idx, i * N, N);
    garment(skinGeo(pos, idx));
  })();

  /* لا كمّ منفصل: ذراعا البدن نفسه يتلوّنان بلون القماش (انظر bodyColors) */

  /* ياقة */
  (function collar() {
    const n = bpos('neck'), c = V(n.x, n.y - 0.055, n.z), pos = [], idx = [], N = 16;
    [0.055, 0.085].forEach((r, k) => {
      for (let i = 0; i < N; i++) { const t = i / N * Math.PI * 2; pos.push(V(c.x + Math.sin(t) * r, c.y + k * 0.045, c.z + Math.cos(t) * r * 0.85)); }
    });
    stitch(idx, 0, N);
    garment(skinGeo(pos, idx));
  })();

  /* الرأس */
  const headB = bones.head;
  const headWorld = new THREE.Vector3(); headB.getWorldPosition(headWorld);
  const headCenter = headWorld.clone().add(V(0, 0.095, 0.005));
  const headGrp = new THREE.Group();
  headGrp.quaternion.copy(headB.getWorldQuaternion(new THREE.Quaternion()).invert());
  headGrp.position.copy(headB.worldToLocal(headCenter.clone()));
  headGrp.scale.setScalar(1 / (headB.scale.x || 1));
  headB.add(headGrp);

  const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.108, 36, 26), skinMat);
  sphere.castShadow = true; headGrp.add(sphere);
  const neckTube = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.062, 0.20, 20, 1, true), skinMat);
  neckTube.position.y = -0.11; neckTube.castShadow = true; headGrp.add(neckTube);

  let acc = [];
  function setGender(g) {
    for (const m of acc) { headGrp.remove(m); m.geometry.dispose(); }
    acc = [];
    if (g === 'female') {
      const hij = new THREE.Mesh(new THREE.SphereGeometry(0.126, 36, 26),
        new THREE.MeshStandardMaterial({ color: HIJAB, roughness: 0.98, metalness: 0 }));
      hij.scale.set(1.02, 1.14, 1.06); hij.position.set(0, 0.012, -0.022); hij.castShadow = true;
      const face = new THREE.Mesh(new THREE.SphereGeometry(0.080, 28, 20), skinMat);
      face.scale.set(1, 1.20, 0.52); face.position.set(0, 0.0, 0.090);
      const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.070, 0.142, 0.22, 24, 1, true),
        new THREE.MeshStandardMaterial({ color: HIJAB, roughness: 0.98, metalness: 0, side: THREE.DoubleSide }));
      drape.position.set(0, -0.160, -0.02); drape.scale.z = 0.88; drape.castShadow = true;
      acc = [hij, face, drape];
    } else {
      const cap = new THREE.Mesh(new THREE.SphereGeometry(0.110, 32, 18, 0, Math.PI * 2, 0, Math.PI * 0.34),
        new THREE.MeshStandardMaterial({ color: 0xf2efe6, roughness: 0.95, metalness: 0 }));
      cap.position.y = 0.006; cap.castShadow = true;
      acc = [cap];
    }
    acc.forEach(m => headGrp.add(m));
  }
  setGender(opts.gender || 'male');

  function resetPose() {
    for (const [b, q] of restQuats) b.quaternion.copy(q);
    root.position.set(0, 0, 0);
    root.updateMatrixWorld(true);
  }
  resetPose();

  /* كفّان وقدمان بسيطان في آخر الذراعين والرجلين */
  const _wp = k => bones[k].getWorldPosition(new THREE.Vector3());
  function blobAt(bone, center, sx, sy, sz) {
    const grp = new THREE.Group();
    grp.quaternion.copy(bone.getWorldQuaternion(new THREE.Quaternion()).invert());
    grp.position.copy(bone.worldToLocal(center.clone()));
    const ws = new THREE.Vector3(); bone.getWorldScale(ws);
    grp.scale.setScalar(1 / (ws.x || 1));
    const m = new THREE.Mesh(new THREE.SphereGeometry(1, 22, 16), skinMat);
    m.scale.set(sx, sy, sz); m.castShadow = true; m.receiveShadow = true;
    grp.add(m); bone.add(grp);
    return m;
  }
  function limbTip(a, b, ext) {
    const A = _wp(a), B = _wp(b);
    const d = B.clone().sub(A);
    if (d.lengthSq() < 1e-9) return B.clone();
    return B.clone().add(d.normalize().multiplyScalar(ext));
  }
  for (const [sh, ua, fa] of [['shL', 'uaL', 'faL'], ['shR', 'uaR', 'faR']]) {
    if (bones[sh] && bones[ua] && bones[fa]) {
      blobAt(bones[fa], limbTip(ua, fa, 0.055), 0.050, 0.072, 0.033);
    }
  }
  for (const [sn, ft, to] of [['snL', 'ftL', 'toL'], ['snR', 'ftR', 'toR']]) {
    if (bones[ft] && bones[to]) {
      blobAt(bones[to], limbTip(ft, to, 0.030), 0.052, 0.030, 0.080);
    }
  }

  return { root, bones, body, garments, headGrp, setGender, resetPose, bodyWorld, invBody };
}

/* ===== محرّك الأوضاع: توجيه العظام بمحور السلسلة الحقيقي (CesiumMan محوره X لا Y) ===== */
const ORDER = ['hips', 'spine1', 'spine2', 'neck', 'head',
  'shL', 'uaL', 'faL', 'shR', 'uaR', 'faR',
  'thL', 'snL', 'ftL', 'toL', 'thR', 'snR', 'ftR', 'toR'];
const CHAIN = { hips: 'spine1', spine1: 'spine2', spine2: 'neck', neck: 'head',
  shL: 'uaL', uaL: 'faL', shR: 'uaR', uaR: 'faR',
  thL: 'snL', snL: 'ftL', ftL: 'toL', thR: 'snR', snR: 'ftR', ftR: 'toR' };

export function makePoser(fig) {
  const { root, bones } = fig;
  const AX = {};      /* محور السلسلة في إطار العظمة */
  const _v = new THREE.Vector3(), _q = new THREE.Quaternion();
  fig.resetPose();
  root.updateMatrixWorld(true);
  const geo = fig.body.geometry, P = geo.attributes.position;
  const SI = geo.attributes.skinIndex, SW = geo.attributes.skinWeight;
  const sb = fig.body.skeleton.bones;
  const wv = new THREE.Vector3();
  for (const k in CHAIN) {
    const b = bones[k], c = bones[CHAIN[k]];
    if (!b || !c) continue;
    const bp = new THREE.Vector3(), cp = new THREE.Vector3();
    b.getWorldPosition(bp); c.getWorldPosition(cp);
    const dir = cp.sub(bp).normalize();
    const iq = b.getWorldQuaternion(new THREE.Quaternion()).invert();
    AX[k] = dir.applyQuaternion(iq).normalize();
  }
  /* العظام الطرفية (الساعد مثلًا) لا ابن لها: محورها = امتداد محور الأب في إطارها */
  for (const k of ORDER) {
    if (AX[k]) continue;
    const b = bones[k]; if (!b) continue;
    const pk = Object.keys(CHAIN).find(k2 => CHAIN[k2] === k);
    if (!pk || !bones[pk]) continue;
    const bp0 = new THREE.Vector3(), pp0 = new THREE.Vector3();
    b.getWorldPosition(bp0); bones[pk].getWorldPosition(pp0);
    const d2 = bp0.sub(pp0).normalize();
    const iq2 = b.getWorldQuaternion(new THREE.Quaternion()).invert();
    AX[k] = d2.applyQuaternion(iq2).normalize();
  }
  /* العظام الطرفية (الساعد مثلًا) لا ابن لها: نأخذ محورها من أبعد رأس يتبعها في الشبكة */
  for (const k of ORDER) {
    if (AX[k]) continue;
    const b = bones[k]; if (!b) continue;
    const bi = sb.indexOf(b); if (bi < 0) continue;
    const bp = new THREE.Vector3(); b.getWorldPosition(bp);
    let far = null, fd = -1;
    for (let i = 0; i < P.count; i++) {
      let hit = false;
      for (let j = 0; j < 4; j++) { if (SI.getComponent(i, j) === bi && SW.getComponent(i, j) > 0.2) { hit = true; break; } }
      if (!hit) continue;
      wv.fromBufferAttribute(P, i).applyMatrix4(fig.body.matrixWorld);
      const d = wv.distanceToSquared(bp);
      if (d > fd) { fd = d; far = wv.clone(); }
    }
    if (!far) continue;
    const dir = far.sub(bp).normalize();
    const iq = b.getWorldQuaternion(new THREE.Quaternion()).invert();
    AX[k] = dir.applyQuaternion(iq).normalize();
  }

  function aim(k, target) {
    const b = bones[k]; if (!b || !AX[k]) return;
    b.updateWorldMatrix(true, false);
    const wq = b.getWorldQuaternion(new THREE.Quaternion());
    const cur = AX[k].clone().applyQuaternion(wq).normalize();
    const dq = new THREE.Quaternion().setFromUnitVectors(cur, target.clone().normalize());
    const pq = b.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
    b.quaternion.copy(pq.multiply(dq.multiply(wq)));
    root.updateMatrixWorld(true);
  }

  /* IK بسيط ذراعين: نضع الكف في نقطة عالمية محددة (لأوضاع الوضوء) */
  function ikArm(side, target) {
    const sh = bones['sh' + side], ua = bones['ua' + side], fa = bones['fa' + side];
    if (!sh || !ua || !fa) return;
    root.updateMatrixWorld(true);
    const S = sh.getWorldPosition(new THREE.Vector3());
    const E = ua.getWorldPosition(new THREE.Vector3());
    const H = fa.getWorldPosition(new THREE.Vector3());
    const L1 = S.distanceTo(E), L2 = E.distanceTo(H);
    const tgt = target.clone();
    let D = S.distanceTo(tgt);
    const lo = Math.abs(L1 - L2) + 1e-3, hi = L1 + L2 - 1e-3;
    if (D > hi) { tgt.sub(S).setLength(hi).add(S); D = hi; }
    if (D < lo) { tgt.sub(S).setLength(lo).add(S); D = lo; }
    const dir = tgt.clone().sub(S).normalize();
    const a = (L1 * L1 - L2 * L2 + D * D) / (2 * D);
    const h = Math.sqrt(Math.max(0, L1 * L1 - a * a));
    const sgn = side === 'L' ? 1 : -1;
    const pole = new THREE.Vector3(sgn * 0.55, -1, -0.35).normalize();
    const perp = pole.clone().addScaledVector(dir, -pole.dot(dir)).normalize();
    const elbow = S.clone().addScaledVector(dir, a).addScaledVector(perp, h);
    aim('sh' + side, elbow.clone().sub(S));
    aim('ua' + side, tgt.clone().sub(elbow));
    const fd = tgt.clone().sub(elbow).normalize();
    aim('fa' + side, fd);
    root.updateMatrixWorld(true);
  }

  const _bv = new THREE.Vector3();
  function minSkinnedY() {
    const b = fig.body, geo = b.geometry, pos = geo.attributes.position;
    const fn = b.applyBoneTransform ? 'applyBoneTransform' : 'boneTransform';
    let min = Infinity;
    for (let i = 0; i < pos.count; i++) {
      _bv.fromBufferAttribute(pos, i);
      b[fn](i, _bv);
      _bv.applyMatrix4(b.matrixWorld);
      if (_bv.y < min) min = _bv.y;
    }
    return min;
  }

  return function applyPose(pose) {
    fig.resetPose();
    for (const k of ORDER) { const t = pose.aim && pose.aim[k]; if (t) aim(k, t); }
    if (pose.handL) ikArm('L', pose.handL);
    if (pose.handR) ikArm('R', pose.handR);
    if (pose.tweak) {
      for (const k in pose.tweak) {
        const b = bones[k]; if (!b) continue;
        const ax = new THREE.Vector3(0, 0, 1);
        b.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(ax, pose.tweak[k]));
      }
      root.updateMatrixWorld(true);
    }
    root.position.y = pose.drop || 0;
    root.updateMatrixWorld(true);
    /* إنزال المجسّم حتى تلمس القدمان الأرض بالظبط */
    const y0 = minSkinnedY();
    if (isFinite(y0)) { root.position.y -= y0; root.updateMatrixWorld(true); }
  };
}
