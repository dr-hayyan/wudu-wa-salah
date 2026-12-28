/* أوضاع معايرة لمجسّم CesiumMan — اتجاهات عالمية (y أعلى، z أمام، x يسار المجسّم) */
import * as THREE from 'three';
import { POSES5 } from './human.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const cp = (p) => { const o = { aim: {}, drop: p.drop || 0, tweak: p.tweak }; for (const k in p.aim) o.aim[k] = p.aim[k].clone(); return o; };

const base = cp(POSES5.qiyam);
base.aim.shL = V(0.86, -0.40, 0.06); base.aim.shR = V(-0.86, -0.40, 0.06);
base.aim.uaL = V(0.10, -0.98, 0.10); base.aim.uaR = V(-0.10, -0.98, 0.10);
base.aim.faL = V(0.05, -0.97, 0.22); base.aim.faR = V(-0.05, -0.97, 0.22);
base.aim.handL = V(0.04, -0.97, 0.24); base.aim.handR = V(-0.04, -0.97, 0.24);
base.aim.thL = V(0.10, -0.97, 0.20); base.aim.thR = V(-0.10, -0.97, 0.20);
base.aim.snL = V(0.02, -0.99, -0.10); base.aim.snR = V(-0.02, -0.99, -0.10);

export const POSES6 = {
  qiyam: base,
  takbir: cp(POSES5.takbir),
  ruku: cp(POSES5.ruku),
  sujud: (function () {
    const o = cp(POSES5.sujud);
    o.drop = 0; o.tweak = null;
    o.aim.hips = V(0, 0.72, 0.69); o.aim.spine1 = V(0, -0.82, 0.57); o.aim.spine2 = V(0, -1.0, 0.02);
    o.aim.neck = V(0, -1.0, -0.10); o.aim.head = V(0, -0.97, -0.24);
    o.aim.shL = V(0.42, -0.62, 0.66); o.aim.shR = V(-0.42, -0.62, 0.66);
    o.aim.uaL = V(0.16, -0.86, 0.48); o.aim.uaR = V(-0.16, -0.86, 0.48);
    o.aim.faL = V(0.05, -0.60, 0.80); o.aim.faR = V(-0.05, -0.60, 0.80);
    o.aim.thL = V(0.12, -0.95, 0.28); o.aim.thR = V(-0.12, -0.95, 0.28);
    o.aim.snL = V(0.03, -0.02, -1.00); o.aim.snR = V(-0.03, -0.02, -1.00);
    o.aim.ftL = V(0, -0.05, -1.00); o.aim.ftR = V(0, -0.05, -1.00);
    o.aim.toL = V(0, -0.20, -0.98); o.aim.toR = V(0, -0.20, -0.98);
    return o;
  })(),
  jalsa: (function () {
    const o = cp(POSES5.jalsa);
    o.drop = 0; o.tweak = null;
    o.aim.hips = V(0, 1, 0.02); o.aim.spine1 = V(0, 1, 0.03); o.aim.spine2 = V(0, 1, 0.02);
    o.aim.neck = V(0, 0.99, 0.12); o.aim.head = V(0, 0.97, 0.24);
    o.aim.thL = V(0.14, -0.36, 0.92); o.aim.thR = V(-0.14, -0.36, 0.92);
    o.aim.snL = V(0.04, -0.72, -0.69); o.aim.snR = V(-0.04, -0.86, -0.50);
    o.aim.ftL = V(0, -0.90, -0.44); o.aim.ftR = V(0, -0.99, -0.12);
    o.aim.toL = V(0, -0.97, -0.24); o.aim.toR = V(0, -0.99, 0.12);
    return o;
  })()
};
/* وضع اليدين مضمومتين أمام الصدر (تكبيرة الإحرام / دعاء) */
POSES6.takbir.aim.shL = V(0.80, 0.02, 0.30); POSES6.takbir.aim.shR = V(-0.80, 0.02, 0.30);
POSES6.takbir.aim.uaL = V(0.16, -0.30, 0.94); POSES6.takbir.aim.uaR = V(-0.16, -0.30, 0.94);
POSES6.takbir.aim.faL = V(0.10, 0.86, 0.50); POSES6.takbir.aim.faR = V(-0.10, 0.86, 0.50);
/* الوضوء: أوضاع بأهداف صريحة (لا اعتماد على twist) */
function arms(o, sh, ua, fa, hd) {
  o.aim.shL = V(sh[0], sh[1], sh[2]); o.aim.shR = V(-sh[0], sh[1], sh[2]);
  o.aim.uaL = V(ua[0], ua[1], ua[2]); o.aim.uaR = V(-ua[0], ua[1], ua[2]);
  o.aim.faL = V(fa[0], fa[1], fa[2]); o.aim.faR = V(-fa[0], fa[1], fa[2]);
  o.aim.handL = V(hd[0], hd[1], hd[2]); o.aim.handR = V(-hd[0], hd[1], hd[2]);
  return o;
}
const mk = (sh, ua, fa, hd) => arms(cp(base), sh, ua, fa, hd);
POSES6.wStand = cp(base);
POSES6.wHands = mk([0.80, -0.36, 0.20], [0.16, -0.86, 0.48], [0.06, -0.42, 0.90], [0.04, -0.30, 0.95]);
POSES6.wMouth = (function () {
  const o = mk([0.80, -0.36, 0.20], [0.16, -0.86, 0.48], [0.06, -0.42, 0.90], [0.04, -0.30, 0.95]);
  o.aim.shR = V(-0.60, -0.10, 0.50); o.aim.uaR = V(-0.20, -0.82, 0.53);
  o.aim.faR = V(-0.04, 0.93, 0.37); o.aim.handR = V(-0.03, 0.96, 0.28);
  return o;
})();
POSES6.wNose = (function () {
  const o = mk([0.80, -0.36, 0.20], [0.16, -0.86, 0.48], [0.06, -0.42, 0.90], [0.04, -0.30, 0.95]);
  o.aim.shR = V(-0.58, -0.06, 0.52); o.aim.uaR = V(-0.18, -0.72, 0.67);
  o.aim.faR = V(-0.04, 0.95, 0.32); o.aim.handR = V(-0.03, 0.97, 0.24);
  return o;
})();
POSES6.wFace = mk([0.55, -0.35, 0.30], [0.18, -0.94, 0.30], [0.02, 0.94, 0.34], [0.02, 0.97, 0.24]);
POSES6.wArm = (function () {
  const o = cp(base);
  o.aim.shR = V(-0.55, -0.25, 0.55); o.aim.uaR = V(-0.30, -0.60, 0.74);
  o.aim.faR = V(-0.55, 0.30, 0.78); o.aim.handR = V(-0.60, 0.25, 0.76);
  o.aim.shL = V(0.70, -0.30, 0.35); o.aim.uaL = V(0.22, -0.72, 0.66);
  o.aim.faL = V(-0.10, -0.20, 0.97); o.aim.handL = V(-0.20, -0.15, 0.97);
  return o;
})();
POSES6.wHead = mk([0.50, -0.20, 0.30], [0.16, -0.80, 0.58], [0.02, 0.88, 0.47], [0.02, 0.94, 0.34]);
POSES6.wEars = mk([0.58, -0.25, 0.30], [0.22, -0.72, 0.66], [0.06, 0.85, 0.52], [0.05, 0.92, 0.39]);
POSES6.wDua = mk([0.75, -0.25, 0.35], [0.22, -0.55, 0.80], [0.10, 0.60, 0.79], [0.06, 0.80, 0.60]);
POSES6.wFeet = cp(POSES5.ruku);
POSES6.wFeet.drop = 0;
POSES6.wFeet.aim.faL = V(0.06, -0.95, 0.30); POSES6.wFeet.aim.faR = V(-0.06, -0.95, 0.30);
POSES6.wFeet.aim.handL = V(0.05, -0.97, 0.24); POSES6.wFeet.aim.handR = V(-0.05, -0.97, 0.24);

/* ===== أوضاع الوضوء: الكفّ في نقطة عالمية محددة (IK) ===== */
const H = (x, y, z) => V(x, y, z);
function hands(o, L, R) { if (L) o.handL = H(L[0], L[1], L[2]); if (R) o.handR = H(R[0], R[1], R[2]); return o; }
const W = () => cp(base);
hands(POSES6.wHands = W(), [0.07, 1.12, 0.30], [-0.07, 1.12, 0.30]);
hands(POSES6.wMouth = W(), [0.11, 1.05, 0.20], [-0.02, 1.36, 0.19]);
hands(POSES6.wNose = W(), [0.11, 1.05, 0.20], [-0.01, 1.40, 0.19]);
hands(POSES6.wFace = W(), [0.10, 1.42, 0.16], [-0.10, 1.42, 0.16]);
hands(POSES6.wArm = W(), [-0.03, 1.10, 0.34], [-0.26, 1.02, 0.30]);
hands(POSES6.wHead = W(), [0.10, 1.05, 0.22], [0.0, 1.52, 0.10]);
hands(POSES6.wEars = W(), [0.14, 1.42, 0.02], [-0.14, 1.42, 0.02]);
hands(POSES6.wDua = W(), [0.13, 1.16, 0.30], [-0.13, 1.16, 0.30]);

/* ===== أوضاع الصلاة: قيام بالقراءة، جلوس، تشهد، سلام ===== */
POSES6.rise = cp(base);
POSES6.rise.aim.shL = V(0.86, -0.40, 0.06); POSES6.rise.aim.shR = V(-0.86, -0.40, 0.06);

/* اليدان مضمومتان على الصدر في القيام (القراءة) */
POSES6.qiyam = hands(cp(base), [0.05, 1.24, 0.26], [-0.05, 1.19, 0.28]);

/* جلوس التشهد: اليدان على الفخذين */
function seated(handL_, handR_, headTilt) {
  const o = cp(POSES6.jalsa);
  if (headTilt) { o.aim.head = H(headTilt[0], headTilt[1], headTilt[2]); }
  return o;
}
function sitArms(o) {
  o.aim.shL = V(0.78, -0.55, 0.20); o.aim.shR = V(-0.78, -0.55, 0.20);
  o.aim.uaL = V(0.22, -0.78, 0.58); o.aim.uaR = V(-0.22, -0.78, 0.58);
  o.aim.faL = V(0.08, -0.50, 0.86); o.aim.faR = V(-0.08, -0.50, 0.86);
  o.handL = H(0.16, 0.34, 0.40); o.handR = H(-0.16, 0.34, 0.40);
  return o;
}
sitArms(POSES6.jalsa);
POSES6.tashahhud = sitArms(seated([0.15, 0.46, 0.46], [-0.15, 0.46, 0.46]));
POSES6.salamR = sitArms(seated([0.15, 0.46, 0.46], [-0.15, 0.46, 0.46], [-0.74, -0.10, 0.66]));
POSES6.salamL = sitArms(seated([0.15, 0.46, 0.46], [-0.15, 0.46, 0.46], [0.74, -0.10, 0.66]));
POSES6.salam = POSES6.salamR;
