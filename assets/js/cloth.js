/* كسوة المجسّم: ثوب واسع + أكمام + طاقية/حجاب — شبكة مُسنَّدة على نفس الهيكل */
import * as THREE from 'three';

const CLOTH = 0xefe6d4;
const CLOTH2 = 0xd8c8a8;
const TRIM = 0xb9a37c;
const SKIN = 0xd7ab84;

function mat(c, rough = 0.93) {
  return new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0, side: THREE.DoubleSide });
}

function lathe(profile, seg = 40, x = 0, z = 0) {
  const pts = profile.map(([y, r]) => new THREE.Vector2(Math.max(0.0005, r), y));
  const g = new THREE.LatheGeometry(pts, seg);
  g.translate(x, 0, z);
  return g;
}

export function dressFigure(bodyMesh, skeleton, bones, gender, holder) {
  const made = [];
  const toAuthor = new THREE.Matrix4().copy(holder.matrixWorld).invert();
  const toLocal = new THREE.Matrix4().copy(bodyMesh.matrixWorld).invert().multiply(holder.matrixWorld);

  const A = {};   /* مواضع العظام في فضاء التأليف (متر، y أعلى) */
  for (const k in bones) A[k] = bones[k].getWorldPosition(new THREE.Vector3()).applyMatrix4(toAuthor);

  const hipsY = A.hips.y, headPos = A.head, shPos = A.shL, handPos = A.handL;
  const armX = Math.abs(shPos.x);
  const female = gender === 'female';
  const hemY = hipsY - (female ? 0.66 : 0.64);

  /* أوزان: أقرب ثلاث عظام من مجموعة محددة */
  function skin(geo, boneList) {
    const pos = geo.attributes.position;
    const idx = new Uint16Array(pos.count * 4);
    const wgt = new Float32Array(pos.count * 4);
    const segs = boneList.map(b => {
      const a = A[Object.keys(bones).find(k => bones[k] === b)] || b.getWorldPosition(new THREE.Vector3()).applyMatrix4(toAuthor);
      let child = null;
      b.children.forEach(c => { if (c.isBone && !child) child = c; });
      const bb = child ? child.getWorldPosition(new THREE.Vector3()).applyMatrix4(toAuthor) : a.clone().add(new THREE.Vector3(0, 0.08, 0));
      return { i: skeleton.bones.indexOf(b), a, b: bb };
    });
    const v = new THREE.Vector3(), tmp = new THREE.Vector3(), ab = new THREE.Vector3(), ap = new THREE.Vector3();
    const list = [];
    for (let k = 0; k < pos.count; k++) {
      v.fromBufferAttribute(pos, k);
      list.length = 0;
      for (const s of segs) {
        ab.subVectors(s.b, s.a);
        const len2 = ab.lengthSq() || 1e-9;
        ap.subVectors(v, s.a);
        const t = Math.max(0, Math.min(1, ap.dot(ab) / len2));
        tmp.copy(s.a).addScaledVector(ab, t);
        list.push({ i: s.i, d: tmp.distanceTo(v) });
      }
      list.sort((x, y) => x.d - y.d);
      const top = list.slice(0, 3);
      let sum = 0;
      top.forEach(o => { o.w = 1 / Math.pow(o.d + 0.02, 3); sum += o.w; });
      for (let j = 0; j < 4; j++) {
        const o = top[j];
        idx[k * 4 + j] = o ? Math.max(0, o.i) : 0;
        wgt[k * 4 + j] = o ? o.w / sum : 0;
      }
    }
    geo.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(idx, 4));
    geo.setAttribute('skinWeight', new THREE.Float32BufferAttribute(wgt, 4));
  }

  function piece(geo, material, boneList) {
    skin(geo, boneList);
    geo.applyMatrix4(toLocal);
    const m = new THREE.SkinnedMesh(geo, material);
    m.matrixAutoUpdate = false;
    m.matrix.copy(bodyMesh.matrix);
    m.frustumCulled = false;
    m.castShadow = true; m.receiveShadow = true;
    bodyMesh.parent.add(m);
    m.bind(skeleton, bodyMesh.bindMatrix);
    made.push(m);
    return m;
  }

  const torso = [bones.hips, bones.spine1, bones.spine2, bones.spine3, bones.thL, bones.thR];

  /* الثوب */
  piece(lathe([
    [hipsY + 0.62, 0.072], [hipsY + 0.56, 0.120], [hipsY + 0.50, 0.182],
    [hipsY + 0.42, 0.206], [hipsY + 0.30, 0.200], [hipsY + 0.14, 0.192],
    [hipsY + 0.02, 0.196], [hipsY - 0.08, 0.200], [hipsY - 0.22, 0.208],
    [hipsY - 0.36, 0.220], [hipsY - 0.50, 0.234], [hemY + 0.03, 0.248],
    [hemY, 0.254]
  ], 44), mat(CLOTH), torso);

  const hem = new THREE.CylinderGeometry(0.254, 0.258, 0.05, 44, 1, true);
  hem.translate(0, hemY + 0.02, 0);
  piece(hem, mat(CLOTH2), [bones.hips, bones.thL, bones.thR]);

  const collar = new THREE.CylinderGeometry(0.076, 0.098, 0.06, 26, 1, true);
  collar.translate(0, hipsY + 0.60, 0);
  piece(collar, mat(CLOTH2), [bones.spine3, bones.neck]);

  /* الأكمام — مُسنَّدة على عظمتي الذراع */
  [['L', 1], ['R', -1]].forEach(([side, s]) => {
    const sh = A['sh' + side], el = A['fa' + side], wr = A['hand' + side];
    const ax = Math.abs(sh.x);
    const sleeve = lathe([
      [sh.y + 0.04, 0.060], [sh.y - 0.01, 0.096], [sh.y - 0.07, 0.106],
      [(sh.y + el.y) / 2, 0.114], [el.y, 0.120], [(el.y + wr.y) / 2, 0.130],
      [wr.y + 0.01, 0.140]
    ], 24, s * ax, 0);
    piece(sleeve, mat(CLOTH), [bones['ua' + side], bones['fa' + side]]);
    const cuff = new THREE.CylinderGeometry(0.141, 0.138, 0.035, 24, 1, true);
    cuff.translate(s * Math.abs(el.x), wr.y + 0.015, 0);
    piece(cuff, mat(CLOTH2), [bones['fa' + side]]);
  });

  /* الرأس */
  if (female) {
    const hijab = new THREE.SphereGeometry(0.118, 28, 20);
    hijab.scale(1.02, 1.10, 1.05);
    hijab.translate(headPos.x, headPos.y + 0.05, headPos.z + 0.005);
    piece(hijab, mat(CLOTH2), [bones.head, bones.neck]);

    const drape = new THREE.CylinderGeometry(0.120, 0.200, 0.30, 28, 1, true);
    drape.translate(headPos.x, headPos.y - 0.13, headPos.z);
    piece(drape, mat(CLOTH2), [bones.head, bones.neck, bones.spine3]);

    const face = new THREE.SphereGeometry(0.070, 20, 14);
    face.scale(0.80, 1.02, 0.50);
    face.translate(headPos.x, headPos.y + 0.04, headPos.z + 0.076);
    piece(face, mat(SKIN), [bones.head]);
  } else {
    const cap = new THREE.SphereGeometry(0.106, 24, 14, 0, Math.PI * 2, 0, Math.PI * 0.56);
    cap.translate(headPos.x, headPos.y + 0.048, headPos.z);
    piece(cap, mat(CLOTH2), [bones.head]);
    const band = new THREE.CylinderGeometry(0.107, 0.109, 0.03, 24, 1, true);
    band.translate(headPos.x, headPos.y + 0.042, headPos.z);
    piece(band, mat(TRIM), [bones.head]);
  }

  return made;
}
