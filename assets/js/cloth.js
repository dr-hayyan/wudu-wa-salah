/* الكسوة من جسم الموديل نفسه: نسخة مكبّرة على اتجاه النورمال، بنفس الإسناد العظمي */
import * as THREE from 'three';

const CLOTH = 0xf3ece0;
const CLOTH2 = 0x7f9aa6;
const TRIM = 0xb9a37c;

function clothMat(c) {
  return new THREE.MeshStandardMaterial({ color: c, roughness: 0.94, metalness: 0, side: THREE.DoubleSide });
}

const norm = (n) => (n || '').replace(/[.\s_]/g, '').toLowerCase();
const isHead = (n) => /head|neck/.test(n);
const isHandFoot = (n) => /hand|foot|toe/.test(n);

/* جسم الموديل: كل رأس ← العظمة المسيطرة، ثم نكبّر ونحتفظ بالمثلثات المطلوبة */
export function dressFromBody(skinnedMeshes, gender, mainMesh) {
  const female = gender === 'female';
  const made = [];

  for (const src of skinnedMeshes) {
    const geo = src.geometry;
    if (!geo.attributes.skinIndex) continue;
    geo.computeBoundingBox();
    const bb = geo.boundingBox;
    const localH = bb.max.z - bb.min.z || 1;
    const m2l = localH / 1.75;          /* متر ← وحدة محلية */

    const pos = geo.attributes.position, nrm = geo.attributes.normal;
    const si = geo.attributes.skinIndex, sw = geo.attributes.skinWeight;
    const skeleton = src.skeleton;
    const dom = new Uint16Array(pos.count);
    const domName = new Array(pos.count);
    for (let v = 0; v < pos.count; v++) {
      let bi = 0, bw = -1;
      for (let j = 0; j < 4; j++) {
        const w = sw.getComponent(v, j);
        if (w > bw) { bw = w; bi = si.getComponent(v, j); }
      }
      dom[v] = bi;
      const b = skeleton.bones[bi];
      domName[v] = norm(b ? b.name : '');
    }

    /* نُزيح الرؤوس على النورمال: ثوب واسع عند الساقين، أكمام واسعة عند الذراعين */
    const p = pos.clone();
    for (let v = 0; v < pos.count; v++) {
      const z = pos.getComponent(v, 2);
      const h = (z - bb.min.z) / localH;              /* 0 قدم … 1 رأس */
      const n = domName[v];
      let off;
      if (/thigh|shin|leg/.test(n)) off = 0.055 + (0.45 - h) * 0.05;
      else if (/arm|shoulder/.test(n)) off = 0.030;
      else if (/hips|spine/.test(n)) off = 0.030;
      else off = 0.022;
      const d = off * m2l;
      p.setXYZ(v,
        pos.getX(v) + nrm.getX(v) * d,
        pos.getY(v) + nrm.getY(v) * d,
        pos.getZ(v) + nrm.getZ(v) * d);
    }

    /* تصفية المثلثات: الثوب يغطّي الجسم ويترك الرأس والكفّين والقدمين */
    const idx = geo.index;
    const keepBody = [], keepHead = [];
    const tri = [0, 0, 0];
    const count = idx ? idx.count : pos.count;
    for (let t = 0; t < count; t += 3) {
      for (let j = 0; j < 3; j++) tri[j] = idx ? idx.getX(t + j) : t + j;
      const allHead = tri.every(v => isHead(domName[v]));
      const anyHead = tri.some(v => isHead(domName[v]));
      const anyEnd = tri.some(v => isHandFoot(domName[v]));
      if (!anyHead && !anyEnd) keepBody.push(tri[0], tri[1], tri[2]);
      if (allHead) keepHead.push(tri[0], tri[1], tri[2]);
      else if (anyHead) { /* حدود الرقبة: نتركها للجسم */ }
    }

    const base = new THREE.BufferGeometry();
    base.setAttribute('position', p);
    base.setAttribute('normal', nrm);
    base.setAttribute('skinIndex', si);
    base.setAttribute('skinWeight', sw);
    if (geo.attributes.uv) base.setAttribute('uv', geo.attributes.uv);

    const addPiece = (indices, material, inflate, filterFace) => {
      if (!indices.length) return;
      const g2 = base.clone();
      if (inflate) {
        const pp = g2.attributes.position;
        for (let k = 0; k < pp.count; k++) {
          pp.setXYZ(k, pp.getX(k) + nrm.getX(k) * inflate * m2l,
            pp.getY(k) + nrm.getY(k) * inflate * m2l,
            pp.getZ(k) + nrm.getZ(k) * inflate * m2l);
        }
      }
      let list = indices;
      if (filterFace) list = filterFace(indices, g2, bb);
      g2.setIndex(list);
      const m = new THREE.SkinnedMesh(g2, material);
      m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false;
      m.matrixAutoUpdate = false;
      m.matrix.copy(src.matrix);
      src.parent.add(m);
      m.bind(skeleton, src.bindMatrix);
      made.push(m);
      return m;
    };

    addPiece(keepBody, clothMat(CLOTH), 0.012);

    if (src === (mainMesh || skinnedMeshes[0]) && keepHead.length) {
      /* صندوق الرأس وحده (لا صندوق الجسم كله) */
      const hb = new THREE.Box3();
      const tmp = new THREE.Vector3();
      const ph = geo.attributes.position;
      for (const vi of keepHead) { tmp.fromBufferAttribute(ph, vi); hb.expandByPoint(tmp); }
      const hz = hb.max.z - hb.min.z, hx = hb.max.x - hb.min.x;
      if (female) {
        /* حجاب: كل الرأس والرقبة مع فتحة وجه أمامية */
        addPiece(keepHead, clothMat(CLOTH2), 0.030, (list, g) => {
          const pp = g.attributes.position, out = [];
          for (let i = 0; i < list.length; i += 3) {
            let cx = 0, cz = 0;
            for (let k = 0; k < 3; k++) { cx += pp.getX(list[i + k]); cz += pp.getZ(list[i + k]); }
            cx /= 3; cz /= 3;
            const inFace = cx > hb.min.x + hx * 0.30 &&
              cz > hb.min.z + hz * 0.40 && cz < hb.min.z + hz * 0.74;
            if (!inFace) out.push(list[i], list[i + 1], list[i + 2]);
          }
          return out;
        });
      } else {
        /* طاقية: أعلى الرأس فقط */
        addPiece(keepHead, clothMat(CLOTH2), 0.026, (list, g) => {
          const pp = g.attributes.position, out = [];
          const zTop = hb.min.z + hz * 0.74;
          for (let i = 0; i < list.length; i += 3) {
            let cz = 0;
            for (let k = 0; k < 3; k++) cz += pp.getZ(list[i + k]);
            if (cz / 3 > zTop) out.push(list[i], list[i + 1], list[i + 2]);
          }
          return out;
        });
      }
    }
  }
  return made;
}

function isHeadOnly(src) {
  /* مقطع الرأس هو المقطع الذي كل رؤوسه على عظام الرأس/الرقبة */
  const si = src.geometry.attributes.skinIndex, sw = src.geometry.attributes.skinWeight;
  const skeleton = src.skeleton;
  let head = 0, total = 0;
  for (let v = 0; v < si.count; v += 7) {
    let bi = 0, bw = -1;
    for (let j = 0; j < 4; j++) {
      const w = sw.getComponent(v, j);
      if (w > bw) { bw = w; bi = si.getComponent(v, j); }
    }
    const b = skeleton.bones[bi];
    if (isHead(norm(b ? b.name : ''))) head++;
    total++;
  }
  return total > 0 && head / total > 0.6;
}
