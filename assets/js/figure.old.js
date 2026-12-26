/* مجسّم إنسان إجرائي بلا ملامح وجه — three.js */
import * as THREE from 'three';

const CLOTH = 0xf4ecdc;   /* الثوب */
const CLOTH2 = 0xded0b6;  /* البنطال / غطاء الرأس */
const SKIN = 0xd6ac89;    /* الكفّان والقدمان والوجه */

function mat(c, r = 0.92) {
  return new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: 0 });
}

function capsule(r, len, color) {
  const g = new THREE.CapsuleGeometry(r, Math.max(0.004, len - r * 2), 6, 18);
  const m = new THREE.Mesh(g, mat(color));
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

function ball(parent, x, y, z, r, color = CLOTH) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), mat(color));
  m.position.set(x, y, z);
  m.castShadow = true;
  parent.add(m);
  return m;
}

function bone(parent, x, y, z, len, r, color) {
  const g = new THREE.Group();
  g.position.set(x, y, z);
  parent.add(g);
  const m = capsule(r, len, color);
  m.position.y = -len / 2;
  g.add(m);
  g.userData.len = len;
  return g;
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
  const belly = capsule(0.145, 0.28, CLOTH);
  belly.position.y = 0.10;
  spine.add(belly);

  const chest = new THREE.Group();
  chest.position.y = 0.26;
  spine.add(chest);
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.118, 0.10, 18, 1, false), mat(CLOTH));
  collar.position.y = 0.245;
  collar.castShadow = true;
  chest.add(collar);
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.182, 0.148, 0.40, 22, 1, false), mat(CLOTH));
  torso.position.y = 0.02;
  torso.castShadow = true; torso.receiveShadow = true;
  chest.add(torso);
  ball(chest, 0.152, 0.185, 0, 0.074, CLOTH);
  ball(chest, -0.152, 0.185, 0, 0.074, CLOTH);

  /* ===== الثوب (من الحوض إلى ما فوق الركبة) ===== */
  const skirt = new THREE.Group();
  hips.add(skirt);
  const hemLen = female ? 0.50 : 0.37;
  const dress = new THREE.Mesh(
    new THREE.CylinderGeometry(0.168, female ? 0.255 : 0.212, hemLen, 26, 1, false),
    mat(CLOTH)
  );
  dress.position.y = -hemLen / 2 + 0.02;
  dress.castShadow = true; dress.receiveShadow = true;
  skirt.add(dress);

  /* ===== الذراعان ===== */
  const shoulderL = bone(chest, 0.165, 0.185, 0, 0.28, 0.057, CLOTH);
  const elbowL = bone(shoulderL, 0, -0.28, 0, 0.26, 0.047, SKIN);
  ball(shoulderL, 0, -0.28, 0, 0.052, SKIN);
  const handL = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), mat(SKIN));
  handL.scale.set(0.92, 1.25, 0.62);
  handL.position.y = -0.272;
  handL.castShadow = true;
  elbowL.add(handL);

  const shoulderR = bone(chest, -0.165, 0.185, 0, 0.28, 0.057, CLOTH);
  const elbowR = bone(shoulderR, 0, -0.28, 0, 0.26, 0.047, SKIN);
  ball(shoulderR, 0, -0.28, 0, 0.052, SKIN);
  const handR = new THREE.Mesh(new THREE.SphereGeometry(0.056, 14, 12), mat(SKIN));
  handR.scale.set(0.92, 1.25, 0.62);
  handR.position.y = -0.272;
  handR.castShadow = true;
  elbowR.add(handR);

  /* ===== الرقبة والرأس ===== */
  const neck = new THREE.Group();
  neck.position.y = 0.255;
  chest.add(neck);
  const neckMesh = capsule(0.05, 0.13, SKIN);
  neckMesh.position.y = 0.04;
  neck.add(neckMesh);

  const head = new THREE.Group();
  head.position.y = 0.115;
  neck.add(head);
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.10, 24, 18), mat(SKIN, 0.96));
  skull.scale.set(0.94, 1.07, 0.99);
  skull.position.y = 0.085;
  skull.castShadow = true;
  head.add(skull);

  if (female) {
    const hijab = new THREE.Mesh(new THREE.SphereGeometry(0.116, 24, 18), mat(CLOTH2));
    hijab.scale.set(1.04, 1.10, 1.06);
    hijab.position.set(0, 0.086, -0.014);
    hijab.castShadow = true;
    head.add(hijab);
    /* فتحة الوجه */
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.072, 18, 14), mat(SKIN, 0.96));
    face.scale.set(0.86, 1.08, 0.48);
    face.position.set(0, 0.070, 0.070);
    head.add(face);
    /* الطرحة على الكتفين */
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(0.104, 0.180, 0.32, 22, 1, true), mat(CLOTH2));
    drape.position.y = -0.115;
    drape.castShadow = true;
    head.add(drape);
  } else {
    const cap = new THREE.Mesh(
      new THREE.SphereGeometry(0.104, 20, 12, 0, Math.PI * 2, 0, Math.PI * 0.54),
      mat(CLOTH2)
    );
    cap.position.y = 0.086;
    cap.castShadow = true;
    head.add(cap);
  }

  /* ===== الساقان ===== */
  ball(hips, 0.095, -0.06, 0, 0.082, CLOTH2);
  ball(hips, -0.095, -0.06, 0, 0.082, CLOTH2);
  const thighL = bone(hips, 0.095, -0.06, 0, 0.45, 0.085, CLOTH2);
  const shinL = bone(thighL, 0, -0.45, 0, 0.45, 0.068, CLOTH2);
  ball(shinL, 0, 0, 0, 0.072, CLOTH2);
  const footL = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.055, 0.235), mat(SKIN));
  footL.position.set(0, -0.462, 0.062);
  footL.castShadow = true;
  shinL.add(footL);

  const thighR = bone(hips, -0.095, -0.06, 0, 0.45, 0.085, CLOTH2);
  const shinR = bone(thighR, 0, -0.45, 0, 0.45, 0.068, CLOTH2);
  ball(shinR, 0, 0, 0, 0.072, CLOTH2);
  const footR = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.055, 0.235), mat(SKIN));
  footR.position.set(0, -0.462, 0.062);
  footR.castShadow = true;
  shinR.add(footR);

  const joints = {
    root, hips, spine, chest, neck, head, skirt,
    shoulderL, elbowL, shoulderR, elbowR,
    thighL, shinL, thighR, shinR
  };
  root.userData.joints = joints;
  root.userData.gender = gender;
  return { group: root, joints };
}
