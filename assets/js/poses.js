/* أوضاع الجسم لكل خطوة (بالراديان) — تُطبّق على مفاصل المجسّم
   القاعدة: العظام المتجهة لأعلى (الجذع/الرقبة/الرأس) موجبة = انحناء للأمام،
   والعظام المتجهة لأسفل (الذراع/الفخذ) سالبة = تأرجح للأمام،
   وz سالبة للذراع اليسرى وموجبة لليمين = ضمّ الذراع إلى الداخل. */

const P = (o) => o;

export const POSES = {
  /* ================= الصلاة ================= */
  /* قيام: اليدان مضمومتان على الصدر */
  qiyam: P({
    rootY: 0, hips: [0, 0, 0],
    spine: [0.02, 0, 0], chest: [0.02, 0, 0], neck: [0, 0, 0], head: [0.03, 0, 0],
    shoulderL: [-0.48, 0, -0.26], elbowL: [-1.12, 0, -0.86],
    shoulderR: [-0.42, 0, 0.30], elbowR: [-1.18, 0, 0.92],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* تكبيرة الإحرام: الكفّان حذو الأذنين */
  takbir: P({
    rootY: 0, hips: [0, 0, 0],
    spine: [0.02, 0, 0], chest: [0.01, 0, 0], neck: [0, 0, 0], head: [0.02, 0, 0],
    shoulderL: [-1.52, 0, -0.30], elbowL: [-1.32, 0, -0.14],
    shoulderR: [-1.52, 0, 0.30], elbowR: [-1.32, 0, 0.14],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* ركوع: الظهر مستوٍ واليدان على الركبتين */
  ruku: P({
    rootY: 0, hips: [0.06, 0, 0],
    spine: [1.44, 0, 0], chest: [0.10, 0, 0], neck: [0.05, 0, 0], head: [0.12, 0, 0],
    shoulderL: [-1.44, 0, -0.12], elbowL: [-0.18, 0, 0],
    shoulderR: [-1.44, 0, 0.12], elbowR: [-0.18, 0, 0],
    thighL: [0.03, 0, 0.02], shinL: [0.02, 0, 0],
    thighR: [0.03, 0, -0.02], shinR: [0.02, 0, 0],
    skirt: [0.02, 0, 0]
  }),
  /* الرفع من الركوع */
  rise: P({
    rootY: 0, hips: [0, 0, 0],
    spine: [0.02, 0, 0], chest: [0, 0, 0], neck: [0, 0, 0], head: [0.02, 0, 0],
    shoulderL: [-0.10, 0, -0.08], elbowL: [-0.14, 0, 0],
    shoulderR: [-0.10, 0, 0.08], elbowR: [-0.14, 0, 0],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* سجود: الجبهة والكفّان على الأرض */
  sujud: P({
    rootY: -0.60, hips: [0.12, 0, 0],
    spine: [1.80, 0, 0], chest: [0.10, 0, 0], neck: [0.10, 0, 0], head: [0.34, 0, 0],
    shoulderL: [-1.16, 0, -0.18], elbowL: [0.56, 0, -0.10],
    shoulderR: [-1.16, 0, 0.18], elbowR: [0.56, 0, 0.10],
    thighL: [-0.34, 0, 0.05], shinL: [2.24, 0, 0],
    thighR: [-0.34, 0, -0.05], shinR: [2.24, 0, 0],
    skirt: [-0.30, 0, 0]
  }),
  /* جلوس بين السجدتين */
  jalsa: P({
    rootY: -0.56, hips: [0.04, 0, 0],
    spine: [0.06, 0, 0], chest: [0.02, 0, 0], neck: [0, 0, 0], head: [0.04, 0, 0],
    shoulderL: [-0.34, 0, -0.10], elbowL: [-1.00, 0, -0.06],
    shoulderR: [-0.34, 0, 0.10], elbowR: [-1.00, 0, 0.06],
    thighL: [-0.30, 0, 0.05], shinL: [1.90, 0, 0],
    thighR: [-0.30, 0, -0.05], shinR: [1.90, 0, 0],
    skirt: [-0.55, 0, 0]
  }),
  /* التشهّد */
  tashahhud: P({
    rootY: -0.56, hips: [0.04, 0, 0],
    spine: [0.05, 0, 0], chest: [0.02, 0, 0], neck: [0, 0, 0], head: [0.04, 0, 0],
    shoulderL: [-0.36, 0, -0.12], elbowL: [-1.02, 0, -0.06],
    shoulderR: [-0.46, 0, 0.16], elbowR: [-1.30, 0, 0.10],
    thighL: [-0.30, 0, 0.05], shinL: [1.90, 0, 0],
    thighR: [-0.30, 0, -0.05], shinR: [1.90, 0, 0],
    skirt: [-0.55, 0, 0]
  }),
  /* التسليم */
  salam: P({
    rootY: -0.56, hips: [0.04, 0, 0],
    spine: [0.05, 0.10, 0], chest: [0.02, 0.18, 0], neck: [0, 0.14, 0], head: [0.04, 0.30, 0],
    shoulderL: [-0.36, 0, -0.12], elbowL: [-1.02, 0, -0.06],
    shoulderR: [-0.46, 0, 0.16], elbowR: [-1.30, 0, 0.10],
    thighL: [-0.30, 0, 0.05], shinL: [1.90, 0, 0],
    thighR: [-0.30, 0, -0.05], shinR: [1.90, 0, 0],
    skirt: [-0.55, 0, 0]
  }),

  /* ================= الوضوء ================= */
  wStand: P({
    rootY: 0, hips: [0, 0, 0],
    spine: [0.04, 0, 0], chest: [0.02, 0, 0], neck: [0.04, 0, 0], head: [0.06, 0, 0],
    shoulderL: [-0.06, 0, -0.08], elbowL: [-0.10, 0, 0],
    shoulderR: [-0.06, 0, 0.08], elbowR: [-0.10, 0, 0],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* غسل الكفّين */
  wHands: P({
    rootY: 0, hips: [0.02, 0, 0],
    spine: [0.12, 0, 0], chest: [0.04, 0, 0], neck: [0.04, 0, 0], head: [0.14, 0, 0],
    shoulderL: [-0.38, 0, -0.18], elbowL: [-1.30, 0, -0.20],
    shoulderR: [-0.38, 0, 0.18], elbowR: [-1.30, 0, 0.20],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* المضمضة */
  wMouth: P({
    rootY: 0, hips: [0, 0, 0],
    spine: [0.06, 0, 0], chest: [0.02, 0, 0], neck: [0.04, 0, 0], head: [0.10, 0, 0],
    shoulderL: [-0.06, 0, -0.08], elbowL: [-0.10, 0, 0],
    shoulderR: [-0.58, 0, 0.52], elbowR: [-1.95, 0, 0.22],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* الاستنشاق */
  wNose: P({
    rootY: 0, hips: [0, 0, 0],
    spine: [0.05, 0, 0], chest: [0.02, 0, 0], neck: [0.04, 0, 0], head: [0.02, 0, 0],
    shoulderL: [-0.06, 0, -0.08], elbowL: [-0.10, 0, 0],
    shoulderR: [-0.66, 0, 0.48], elbowR: [-2.05, 0, 0.20],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* غسل الوجه */
  wFace: P({
    rootY: 0, hips: [0, 0, 0],
    spine: [0.05, 0, 0], chest: [0.02, 0, 0], neck: [0.03, 0, 0], head: [0.04, 0, 0],
    shoulderL: [-0.72, 0, -0.46], elbowL: [-2.00, 0, -0.16],
    shoulderR: [-0.72, 0, 0.46], elbowR: [-2.00, 0, 0.16],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* غسل الذراع */
  wArm: P({
    rootY: 0, hips: [0.02, 0, 0],
    spine: [0.08, 0, 0], chest: [0.03, 0, 0], neck: [0.03, 0, 0], head: [0.10, 0, 0],
    shoulderL: [-0.86, 0, -0.52], elbowL: [-1.45, 0, -0.10],
    shoulderR: [-1.32, 0, 0.10], elbowR: [-0.26, 0, 0],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* مسح الرأس */
  wHead: P({
    rootY: 0, hips: [0, 0, 0],
    spine: [0.05, 0, 0], chest: [0.02, 0, 0], neck: [0.02, 0, 0], head: [0.06, 0, 0],
    shoulderL: [-1.58, 0, -0.26], elbowL: [-1.55, 0, -0.12],
    shoulderR: [-1.58, 0, 0.26], elbowR: [-1.55, 0, 0.12],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* مسح الأذنين */
  wEars: P({
    rootY: 0, hips: [0, 0, 0],
    spine: [0.05, 0, 0], chest: [0.02, 0, 0], neck: [0.02, 0, 0], head: [0.05, 0, 0],
    shoulderL: [-1.46, 0, -0.60], elbowL: [-2.02, 0, -0.20],
    shoulderR: [-1.46, 0, 0.60], elbowR: [-2.02, 0, 0.20],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  }),
  /* غسل القدمين */
  wFeet: P({
    rootY: -0.02, hips: [0.10, 0, 0],
    spine: [0.86, 0, 0], chest: [0.20, 0, 0], neck: [0.04, 0, 0], head: [0.30, 0, 0],
    shoulderL: [-1.00, 0, -0.22], elbowL: [-0.20, 0, 0],
    shoulderR: [-1.16, 0, 0.22], elbowR: [-0.34, 0, 0],
    thighL: [-0.12, 0, 0.04], shinL: [0.18, 0, 0],
    thighR: [-0.02, 0, -0.04], shinR: [0.24, 0, 0],
    skirt: [-0.30, 0, 0]
  }),
  /* دعاء بعد الوضوء */
  wDua: P({
    rootY: 0, hips: [0, 0, 0],
    spine: [0.03, 0, 0], chest: [0.01, 0, 0], neck: [0.06, 0, 0], head: [0.10, 0, 0],
    shoulderL: [-1.05, 0, -0.38], elbowL: [-1.32, 0, -0.14],
    shoulderR: [-1.05, 0, 0.38], elbowR: [-1.32, 0, 0.14],
    thighL: [0, 0, 0.02], shinL: [0, 0, 0],
    thighR: [0, 0, -0.02], shinR: [0, 0, 0],
    skirt: [0, 0, 0]
  })
};

const NAMES = ['hips', 'spine', 'chest', 'neck', 'head', 'skirt',
  'shoulderL', 'elbowL', 'shoulderR', 'elbowR',
  'thighL', 'shinL', 'thighR', 'shinR'];

export function blankPose() {
  const p = { rootY: 0 };
  NAMES.forEach(n => { p[n] = [0, 0, 0]; });
  return p;
}

export function lerpPose(a, b, t) {
  const out = { rootY: a.rootY + (b.rootY - a.rootY) * t };
  NAMES.forEach(n => {
    const av = a[n] || [0, 0, 0], bv = b[n] || [0, 0, 0];
    out[n] = [av[0] + (bv[0] - av[0]) * t, av[1] + (bv[1] - av[1]) * t, av[2] + (bv[2] - av[2]) * t];
  });
  return out;
}

export function applyPose(joints, pose) {
  joints.root.position.y = pose.rootY || 0;
  NAMES.forEach(n => {
    const j = joints[n];
    if (!j) return;
    const v = pose[n] || [0, 0, 0];
    j.rotation.set(v[0], v[1], v[2]);
  });
}
