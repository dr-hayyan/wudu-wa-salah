/* محرّك أوضاع لمجسّم Quaternius المرخّص CC0 — توجيه العظام باتجاهات عالمية */
import * as THREE from 'three';

const B = {
  hips: 'DEF-hips', spine1: 'DEF-spine.001', spine2: 'DEF-spine.002', spine3: 'DEF-spine.003',
  neck: 'DEF-neck', head: 'DEF-head',
  shL: 'DEF-shoulder.L', uaL: 'DEF-upper_arm.L', faL: 'DEF-forearm.L', handL: 'DEF-hand.L',
  shR: 'DEF-shoulder.R', uaR: 'DEF-upper_arm.R', faR: 'DEF-forearm.R', handR: 'DEF-hand.R',
  thL: 'DEF-thigh.L', snL: 'DEF-shin.L', ftL: 'DEF-foot.L', toL: 'DEF-toe.L',
  thR: 'DEF-thigh.R', snR: 'DEF-shin.R', ftR: 'DEF-foot.R', toR: 'DEF-toe.R'
};

/* اتجاهات في إطار المجسّم: +y أعلى، +z أمامه، +x يساره */
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const DOWN = V(0, -1, 0), UP = V(0, 1, 0), FWD = V(0, 0, 1);

export const POSES5 = {
  qiyam: {
    aim: {
      hips: V(0, 1, 0), spine1: V(0, 1, 0.015), spine2: V(0, 1, 0.015), spine3: V(0, 1, 0.01),
      neck: V(0, 0.99, 0.12), head: V(0, 0.97, 0.22),
      shL: V(0.95, -0.10, 0.10), shR: V(-0.95, -0.10, 0.10),
      uaL: V(0.25, -0.93, 0.26), uaR: V(-0.25, -0.93, 0.26),
      faL: V(-0.55, 0.25, 0.79), faR: V(0.55, 0.35, 0.76),
      handL: V(-0.65, 0.30, 0.70), handR: V(0.65, 0.36, 0.66),
      thL: V(0.05, -1, 0), thR: V(-0.05, -1, 0),
      snL: V(0, -1, -0.02), snR: V(0, -1, -0.02),
      ftL: V(0, -0.25, 0.97), ftR: V(0, -0.25, 0.97),
      toL: V(0, -0.20, 0.98), toR: V(0, -0.20, 0.98)
    }
  },
  takbir: {
    aim: {
      hips: V(0, 1, 0), spine1: V(0, 1, 0.01), spine2: V(0, 1, 0.01), spine3: V(0, 1, 0),
      neck: V(0, 0.99, 0.12), head: V(0, 0.97, 0.22),
      shL: V(0.85, 0.10, 0.40), shR: V(-0.85, 0.10, 0.40),
      uaL: V(0.26, 0.10, 0.96), uaR: V(-0.26, 0.10, 0.96),
      faL: V(0.12, 0.97, 0.20), faR: V(-0.12, 0.97, 0.20),
      handL: V(0.06, 0.99, 0.12), handR: V(-0.06, 0.99, 0.12),
      thL: V(0.05, -1, 0), thR: V(-0.05, -1, 0),
      snL: V(0, -1, -0.02), snR: V(0, -1, -0.02),
      ftL: V(0, -0.25, 0.97), ftR: V(0, -0.25, 0.97),
      toL: V(0, -0.20, 0.98), toR: V(0, -0.20, 0.98)
    }
  },
  ruku: {
    aim: {
      hips: V(0, 0.06, 1), spine1: V(0, 0.02, 1), spine2: V(0, 0.0, 1), spine3: V(0, 0.0, 1),
      neck: V(0, 0.05, 1), head: V(0, 0.22, 0.98),
      shL: V(0.86, -0.48, 0.16), shR: V(-0.86, -0.48, 0.16),
      uaL: V(0.12, -0.95, 0.26), uaR: V(-0.12, -0.95, 0.26),
      faL: V(0.02, -0.99, 0.12), faR: V(-0.02, -0.99, 0.12),
      handL: V(0.0, -0.99, 0.14), handR: V(0.0, -0.99, 0.14),
      thL: V(0.05, -1, 0.01), thR: V(-0.05, -1, 0.01),
      snL: V(0, -1, -0.02), snR: V(0, -1, -0.02),
      ftL: V(0, -0.25, 0.97), ftR: V(0, -0.25, 0.97),
      toL: V(0, -0.20, 0.98), toR: V(0, -0.20, 0.98)
    }
  },
  sujud: {
    drop: -0.45,
    tweak: { uaL: -0.35, faL: 0.4, uaR: -0.35, faR: 0.4 },
    aim: {
      hips: V(0, -0.45, 0.89), spine1: V(0, -0.50, 0.87), spine2: V(0, -0.52, 0.85), spine3: V(0, -0.52, 0.85),
      neck: V(0, -0.62, 0.78), head: V(0, -0.86, 0.51),
      shL: V(0.80, -0.15, 0.58), shR: V(-0.80, -0.15, 0.58),
      uaL: V(0.22, -0.18, 0.96), uaR: V(-0.22, -0.18, 0.96),
      faL: V(0.10, -0.60, 0.79), faR: V(-0.10, -0.60, 0.79),
      handL: V(0.05, -0.78, 0.62), handR: V(-0.05, -0.78, 0.62),
      thL: V(0.10, -0.83, 0.55), thR: V(-0.10, -0.83, 0.55),
      snL: V(0.03, -0.04, -0.99), snR: V(-0.03, -0.04, -0.99),
      ftL: V(0, -0.70, -0.71), ftR: V(0, -0.70, -0.71),
      toL: V(0, -0.55, -0.83), toR: V(0, -0.55, -0.83)
    }
  },
  jalsa: {
    drop: -0.57,
    aim: {
      hips: V(0, 1, 0.04), spine1: V(0, 1, 0.02), spine2: V(0, 1, 0.01), spine3: V(0, 1, 0),
      neck: V(0, 0.99, 0.12), head: V(0, 0.97, 0.22),
      shL: V(0.95, -0.12, 0.10), shR: V(-0.95, -0.12, 0.10),
      uaL: V(0.18, -0.90, 0.40), uaR: V(-0.18, -0.90, 0.40),
      faL: V(0.06, -0.55, 0.83), faR: V(-0.06, -0.55, 0.83),
      handL: V(0.02, -0.62, 0.78), handR: V(-0.02, -0.62, 0.78),
      thL: V(0.30, -0.05, 0.95), thR: V(-0.20, 0.38, 0.90),
      snL: V(0.25, -0.05, -0.97), snR: V(-0.05, -0.90, 0.43),
      ftL: V(0, -0.30, -0.95), ftR: V(0, -0.35, 0.94),
      toL: V(0, -0.30, -0.95), toR: V(0, -0.35, 0.94)
    }
  }
};

const ORDER = ['hips', 'spine1', 'spine2', 'spine3', 'neck', 'head',
  'shL', 'uaL', 'faL', 'handL', 'shR', 'uaR', 'faR', 'handR',
  'thL', 'snL', 'ftL', 'toL', 'thR', 'snR', 'ftR', 'toR'];

const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _v = new THREE.Vector3();

function boneDir(bone) {
  bone.getWorldQuaternion(_q1);
  return _v.set(0, 1, 0).applyQuaternion(_q1).normalize();
}

const norm = (n) => n.replace(/[.\s_]/g, '').toLowerCase();

export function collectBones(root) {
  const out = {};
  root.traverse(o => { if (o.isBone) out[norm(o.name)] = o; });
  const map = {};
  for (const k in B) { const b = out[norm(B[k])]; if (b) map[k] = b; }
  return map;
}

export function aimBone(root, bone, target) {
  const cur = boneDir(bone).clone();
  const dq = new THREE.Quaternion().setFromUnitVectors(cur, target.clone().normalize());
  const wq = bone.getWorldQuaternion(new THREE.Quaternion()).premultiply(dq);
  const pq = bone.parent.getWorldQuaternion(new THREE.Quaternion()).invert();
  bone.quaternion.copy(pq.multiply(wq));
  root.updateMatrixWorld(true);
}

export function applyHumanPose(root, bones, pose) {
  root.position.y = 0;
  root.updateMatrixWorld(true);
  for (const k of ORDER) {
    const b = bones[k], t = pose.aim[k];
    if (!b || !t) continue;
    aimBone(root, b, t);
  }
  if (pose.tweak) {
    const AX = new THREE.Vector3(1, 0, 0);
    for (const k in pose.tweak) {
      const b = bones[k]; if (!b) continue;
      b.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(AX, pose.tweak[k]));
    }
  }
  root.position.y = pose.drop || 0;
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  pose._minY = box.min.y;
  if (!pose.drop && box.min.y < -0.005) root.position.y -= box.min.y;
}

/* أوضاع الوضوء: معايرة رقمية (solve.html) — دوران موضعي للعضد والساعد */
const STAND = { aim: {}, drop: 0, tweak: {} };
for (const k in POSES5.qiyam.aim) STAND.aim[k] = POSES5.qiyam.aim[k].clone();
STAND.aim.faL = STAND.aim.handL = new THREE.Vector3(0.06, -0.99, 0.10);
STAND.aim.faR = STAND.aim.handR = new THREE.Vector3(-0.06, -0.99, 0.10);

function derive(base, tweak) {
  const o = { aim: {}, drop: base.drop || 0, tweak };
  for (const k in base.aim) o.aim[k] = base.aim[k].clone();
  return o;
}
POSES5.wStand = derive(STAND, { uaL: -0.4, faL: 0.8, uaR: -0.4, faR: 0.8 });
POSES5.wHands = derive(STAND, { uaL: 0.4, faL: 0.8, uaR: 0.5, faR: 0.8 });
POSES5.wMouth = derive(STAND, { uaL: -2.6, faL: -2.5, uaR: -0.3, faR: 0.8 });
POSES5.wNose = derive(STAND, { uaL: -2.6, faL: -2.3, uaR: -0.3, faR: 0.8 });
POSES5.wFace = derive(STAND, { uaL: -2.6, faL: -2.3, uaR: -2.6, faR: -2.4 });
POSES5.wArm = derive(STAND, { uaL: 0.8, faL: 0.4, uaR: 0.8, faR: 0.8 });
POSES5.wHead = derive(STAND, { uaL: -2.6, faL: -1.7, uaR: -2.6, faR: -1.7 });
POSES5.wEars = derive(STAND, { uaL: -2.4, faL: -2.5, uaR: -2.6, faR: -2.5 });
POSES5.wDua = derive(STAND, { uaL: 0.6, faL: 0.8, uaR: 0.7, faR: 0.8 });
POSES5.wFeet = derive(POSES5.ruku, { uaL: -0.2, faL: 0.7, uaR: -0.1, faR: -2.6 });
