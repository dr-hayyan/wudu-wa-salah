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
    rootY: 0,
    aim: {
      spine1: V(0, 1, 0.02), spine2: V(0, 1, 0.02), spine3: V(0, 1, 0.01),
      neck: V(0, 0.99, 0.14), head: V(0, 0.96, 0.26),
      shL: V(0.95, -0.12, 0.1), shR: V(-0.95, -0.12, 0.1),
      uaL: V(0.22, -0.93, 0.28), uaR: V(-0.22, -0.93, 0.28),
      faL: V(-0.62, 0.18, 0.76), faR: V(0.62, 0.28, 0.73),
      handL: V(-0.72, 0.30, 0.62), handR: V(0.72, 0.36, 0.59),
      thL: V(0.05, -1, 0), thR: V(-0.05, -1, 0),
      snL: V(0, -1, -0.02), snR: V(0, -1, -0.02),
      ftL: V(0, -0.25, 0.97), ftR: V(0, -0.25, 0.97),
      toL: V(0, -0.2, 0.98), toR: V(0, -0.2, 0.98)
    }
  },
  takbir: {
    rootY: 0,
    aim: {
      spine1: V(0, 1, 0.01), spine2: V(0, 1, 0.01), spine3: V(0, 1, 0),
      neck: V(0, 0.99, 0.12), head: V(0, 0.97, 0.22),
      shL: V(0.9, -0.05, 0.42), shR: V(-0.9, -0.05, 0.42),
      uaL: V(0.34, 0.02, 0.94), uaR: V(-0.34, 0.02, 0.94),
      faL: V(0.10, 0.96, 0.26), faR: V(-0.10, 0.96, 0.26),
      handL: V(0.06, 0.98, 0.18), handR: V(-0.06, 0.98, 0.18),
      thL: V(0.05, -1, 0), thR: V(-0.05, -1, 0),
      snL: V(0, -1, -0.02), snR: V(0, -1, -0.02),
      ftL: V(0, -0.25, 0.97), ftR: V(0, -0.25, 0.97),
      toL: V(0, -0.2, 0.98), toR: V(0, -0.2, 0.98)
    }
  },
  ruku: {
    rootY: 0,
    aim: {
      spine1: V(0, 0.30, 0.95), spine2: V(0, 0.26, 0.96), spine3: V(0, 0.20, 0.98),
      neck: V(0, 0.30, 0.95), head: V(0, 0.52, 0.85),
      shL: V(0.86, -0.5, 0.1), shR: V(-0.86, -0.5, 0.1),
      uaL: V(0.10, -0.94, 0.32), uaR: V(-0.10, -0.94, 0.32),
      faL: V(0.02, -0.99, 0.12), faR: V(-0.02, -0.99, 0.12),
      handL: V(0.02, -0.98, 0.2), handR: V(-0.02, -0.98, 0.2),
      thL: V(0.06, -1, 0.02), thR: V(-0.06, -1, 0.02),
      snL: V(0, -1, -0.02), snR: V(0, -1, -0.02),
      ftL: V(0, -0.25, 0.97), ftR: V(0, -0.25, 0.97),
      toL: V(0, -0.2, 0.98), toR: V(0, -0.2, 0.98)
    }
  },
  sujud: {
    rootY: 0,
    aim: {
      spine1: V(0, 0.26, 0.97), spine2: V(0, 0.14, 0.99), spine3: V(0, 0.06, 1),
      neck: V(0, -0.2, 0.98), head: V(0, -0.62, 0.79),
      shL: V(0.88, -0.42, 0.2), shR: V(-0.88, -0.42, 0.2),
      uaL: V(0.16, -0.96, 0.22), uaR: V(-0.16, -0.96, 0.22),
      faL: V(0.04, -0.99, 0.1), faR: V(-0.04, -0.99, 0.1),
      handL: V(0.02, -0.99, 0.14), handR: V(-0.02, -0.99, 0.14),
      thL: V(0.18, -0.62, 0.76), thR: V(-0.18, -0.62, 0.76),
      snL: V(0.04, -0.04, -1), snR: V(-0.04, -0.04, -1),
      ftL: V(0, -0.72, -0.7), ftR: V(0, -0.72, -0.7),
      toL: V(0, -0.5, -0.87), toR: V(0, -0.5, -0.87)
    }
  },
  jalsa: {
    rootY: 0,
    aim: {
      spine1: V(0, 1, 0.02), spine2: V(0, 1, 0.01), spine3: V(0, 1, 0),
      neck: V(0, 0.99, 0.12), head: V(0, 0.97, 0.22),
      shL: V(0.95, -0.12, 0.1), shR: V(-0.95, -0.12, 0.1),
      uaL: V(0.20, -0.90, 0.38), uaR: V(-0.20, -0.90, 0.38),
      faL: V(0.10, -0.62, 0.78), faR: V(-0.10, -0.62, 0.78),
      handL: V(0.05, -0.72, 0.69), handR: V(-0.05, -0.72, 0.69),
      thL: V(0.34, -0.10, 0.93), thR: V(-0.26, -0.30, 0.92),
      snL: V(0.30, -0.18, -0.94), snR: V(-0.06, -0.90, 0.43),
      ftL: V(0, -0.30, -0.95), ftR: V(0, -0.35, 0.94),
      toL: V(0, -0.25, -0.97), toR: V(0, -0.25, 0.97)
    }
  }
};

const ORDER = ['spine1', 'spine2', 'spine3', 'neck', 'head',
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
  root.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(root);
  root.position.y = -box.min.y + (pose.rootY || 0);
  root.updateMatrixWorld(true);
  const box2 = new THREE.Box3().setFromObject(root);
  if (box2.min.y < 0) root.position.y -= box2.min.y;
}
