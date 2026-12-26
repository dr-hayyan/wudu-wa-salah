/* مجسّم إنسان بلا ملامح وجه — ثوب واسع وأكمام واسعة وطاقية/حجاب — three.js */
import * as THREE from 'three';

const CLOTH = 0xf2ead9;   /* الثوب */
const CLOTH2 = 0xd9c9ac;  /* الطاقية / الحجاب / الحاشية */
const CLOTH3 = 0xc8b593;  /* خطوط الثوب */
const SKIN = 0xd7ab84;    /* الكفّان والقدمان والوجه */

function mat(c, r = 0.94, side = THREE.FrontSide) {
  return new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0, side });
}
const CLOTHM = () => mat(CLOTH, 0.95, THREE.DoubleSide);

function mesh(g, m, cast = true) {
  const o = new THREE.Mesh(g, m);
  o.castShadow = cast; o.receiveShadow = true;
  return o;
}

/* جسم دوران من مقطع (نصف قطر، ارتفاع) */
function lathe(profile, seg = 44) {
  const pts = profile.map(([y, r]) => new THREE.Vector2(r, y));
  return new THREE.LatheGeometry(pts, seg);
}

export function buildFigure(gender) {
  const female = gender === 'female';
  const root = new THREE.Group();

  /* ===== الحوض ===== */
  const hips = new THREE.Group();
  hips.position.y = 1.0;
  root.add(hips);

  /* ===== الجذع ===== */
  const spine = new THREE.Group();
  spine.position.y = 0.02;
  hips.add(spine);

  const chest = new THREE.Group();
  chest.position.y = 0.26;
  spine.add(chest);

  /* الثوب — النصف العلوي (من الكتف إلى الخصر) */
  const upperProfile = [
    [0.240, 0.100], [0.215, 0.168], [0.190, 0.232], [0.150, 0.238],
    [0.090, 0.222], [0.010, 0.203], [-0.090, 0.196], [-0.300, 0.192]
  ];
  const upper = mesh(lathe(upperProfile), CLOTHM());
  chest.add(upper);

  /* ياقة */
  const collar = mesh(new THREE.CylinderGeometry(0.104, 0.112, 0.055, 28, 1, true), mat(CLOTH2, 0.95, THREE.DoubleSide));
  collar.position.y = 0.222;
  chest.add(collar);

  /* فتحة الصدر (خط الثوب) */
  const placket = mesh(new THREE.BoxGeometry(0.028, 0.30, 0.012), mat(CLOTH3));
  placket.position.set(0, 0.055, 0.201);
  chest.add(placket);
  const btn = mesh(new THREE.SphereGeometry(0.012, 10, 8), mat(CLOTH3));
  btn.position.set(0, 0.185, 0.211);
  chest.add(btn);

  /* كتفان دائريان تحت الكم */
  [1, -1].forEach(s => {
    const sh = mesh(new THREE.SphereGeometry(0.078, 18, 14), mat(CLOTH));
    sh.position.set(s * 0.168, 0.180, 0);
    chest.add(sh);
  });

  /* ===== الثوب — النصف السفلي ===== */
  const skirt = new THREE.Group();
  hips.add(skirt);
  const hemY = female ? 0.235 : 0.275;
  const lowerProfile = [
    [0.065, 0.196], [0.000, 0.202], [-0.120, 0.210], [-0.260, 0.220],
    [-0.400, 0.232], [-0.520, 0.244], [-0.620, 0.254], [hemY - 1.0, 0.262]
  ];
  const lower = mesh(lathe(lowerProfile), CLOTHM());
  skirt.add(lower);

  /* حاشية الثوب */
  const hem = mesh(new THREE.CylinderGeometry(0.262, 0.268, 0.040, 40, 1, true), mat(CLOTH2, 0.95, THREE.DoubleSide));
  hem.position.y = hemY - 1.0 + 0.012;
  skirt.add(hem);

  /* ===== الذراعان بأكمام واسعة ===== */
  function arm(side) {
    const s = side === 'L' ? 1 : -1;
    const shoulder = new THREE.Group();
    shoulder.position.set(s * 0.165, 0.185, 0);
    chest.add(shoulder);

    const upSleeve = mesh(lathe([
      [0.045, 0.020], [0.020, 0.058], [-0.020, 0.076], [-0.100, 0.080],
      [-0.200, 0.084], [-0.290, 0.088]
    ], 24), CLOTHM());
    shoulder.add(upSleeve);

    const elbow = new THREE.Group();
    elbow.position.y = -0.28;
    shoulder.add(elbow);

    const loSleeve = mesh(new THREE.CylinderGeometry(0.086, 0.106, 0.27, 22, 1, false), CLOTHM());
    loSleeve.position.y = -0.135;
    elbow.add(loSleeve);

    const cuff = mesh(new THREE.CylinderGeometry(0.107, 0.104, 0.032, 22, 1, true), mat(CLOTH2, 0.95, THREE.DoubleSide));
    cuff.position.y = -0.265;
    elbow.add(cuff);

    /* الكفّ */
    const hand = mesh(new THREE.SphereGeometry(0.052, 16, 12), mat(SKIN, 0.9));
    hand.scale.set(0.85, 1.22, 0.6);
    hand.position.y = -0.315;
    elbow.add(hand);
    /* الأصابع */
    const fingers = mesh(new THREE.BoxGeometry(0.062, 0.055, 0.028), mat(SKIN, 0.9));
    fingers.position.set(0, -0.355, 0.008);
    elbow.add(fingers);

    return { shoulder, elbow };
  }
  const A = arm('L'), B = arm('R');

  /* ===== الرقبة والرأس ===== */
  const neck = new THREE.Group();
  neck.position.y = 0.235;
  chest.add(neck);
  const neckMesh = mesh(new THREE.CylinderGeometry(0.056, 0.064, 0.115, 18), mat(SKIN, 0.9));
  neckMesh.position.y = 0.03;
  neck.add(neckMesh);

  const head = new THREE.Group();
  head.position.y = 0.115;
  neck.add(head);

  const skull = mesh(new THREE.SphereGeometry(0.104, 28, 20), mat(SKIN, 0.94));
  skull.scale.set(0.95, 1.08, 0.98);
  skull.position.y = 0.083;
  head.add(skull);
  /* استدارة الذقن */
  const jaw = mesh(new THREE.SphereGeometry(0.072, 20, 14), mat(SKIN, 0.94));
  jaw.scale.set(0.92, 0.9, 0.95);
  jaw.position.set(0, 0.012, 0.008);
  head.add(jaw);

  if (female) {
    /* حجاب يغطّي الرأس والرقبة */
    const hijab = mesh(new THREE.SphereGeometry(0.124, 30, 22), mat(CLOTH2, 0.96));
    hijab.scale.set(1.02, 1.06, 1.05);
    hijab.position.set(0, 0.085, -0.006);
    head.add(hijab);
    /* فتحة الوجه */
    const face = mesh(new THREE.SphereGeometry(0.078, 22, 16), mat(SKIN, 0.94));
    face.scale.set(0.86, 1.02, 0.80);
    face.position.set(0, 0.066, 0.098);
    head.add(face);
    /* طرف الحجاب على الكتفين */
    const drape = mesh(new THREE.CylinderGeometry(0.126, 0.216, 0.30, 30, 1, true), mat(CLOTH2, 0.96, THREE.DoubleSide));
    drape.position.y = 0.03;
    chest.add(drape);
    const drapeEdge = mesh(new THREE.TorusGeometry(0.212, 0.011, 8, 30), mat(CLOTH3, 0.95));
    drapeEdge.rotation.x = Math.PI / 2;
    drapeEdge.position.y = -0.115;
    chest.add(drapeEdge);
  } else {
    /* طاقية بسيطة */
    const cap = mesh(new THREE.SphereGeometry(0.111, 26, 16, 0, Math.PI * 2, 0, Math.PI * 0.56), mat(CLOTH2, 0.96));
    cap.position.y = 0.086;
    head.add(cap);
    const band = mesh(new THREE.CylinderGeometry(0.112, 0.114, 0.032, 26, 1, true), mat(CLOTH2, 0.96, THREE.DoubleSide));
    band.position.y = 0.078;
    head.add(band);
  }

  /* ===== الساقان ===== */
  function leg(side) {
    const s = side === 'L' ? 1 : -1;
    const thigh = new THREE.Group();
    thigh.position.set(s * 0.092, -0.06, 0);
    hips.add(thigh);
    const thighMesh = mesh(new THREE.CylinderGeometry(0.084, 0.072, 0.46, 16), mat(CLOTH2));
    thighMesh.position.y = -0.225;
    thigh.add(thighMesh);

    const shin = new THREE.Group();
    shin.position.y = -0.45;
    thigh.add(shin);
    const shinMesh = mesh(new THREE.CylinderGeometry(0.068, 0.052, 0.46, 16), mat(CLOTH2));
    shinMesh.position.y = -0.225;
    shin.add(shinMesh);

    /* القدم */
    const foot = mesh(new THREE.CapsuleGeometry(0.046, 0.145, 6, 14), mat(SKIN, 0.9));
    foot.rotation.x = Math.PI / 2;
    foot.position.set(0, -0.435, 0.055);
    foot.scale.set(1, 1, 0.82);
    shin.add(foot);
    const ankle = mesh(new THREE.SphereGeometry(0.05, 14, 10), mat(SKIN, 0.9));
    ankle.position.y = -0.415;
    shin.add(ankle);
    return { thigh, shin };
  }
  const L = leg('L'), R = leg('R');

  const joints = {
    root, hips, spine, chest, neck, head, skirt,
    shoulderL: A.shoulder, elbowL: A.elbow,
    shoulderR: B.shoulder, elbowR: B.elbow,
    thighL: L.thigh, shinL: L.shin,
    thighR: R.thigh, shinR: R.shin
  };
  root.userData.joints = joints;
  root.userData.gender = gender;
  return { group: root, joints };
}
