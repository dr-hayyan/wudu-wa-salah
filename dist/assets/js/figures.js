/* رسوم الشخصية في أوضاع الصلاة — بلا ملامح وجه
   خطوط سميكة مستديرة الأطراف، وتتحرك بين الأوضاع بانتقال ناعم. */

const POSES = {
  qiyam: {
    head: [150, 88], headR: 16,
    neck: [150, 108], shoulder: [150, 113], hip: [150, 182],
    knee: [152, 226], ankle: [150, 268], toe: [170, 272],
    elbow: [167, 151], hand: [146, 139],
    elbowF: [159, 153], handF: [139, 142]
  },
  takbir: {
    head: [150, 88], headR: 16,
    neck: [150, 108], shoulder: [150, 113], hip: [150, 182],
    knee: [152, 226], ankle: [150, 268], toe: [170, 272],
    elbow: [170, 126], hand: [178, 95],
    elbowF: [161, 128], handF: [169, 99]
  },
  rise: {
    head: [150, 88], headR: 16,
    neck: [150, 108], shoulder: [150, 113], hip: [150, 182],
    knee: [152, 226], ankle: [150, 268], toe: [170, 272],
    elbow: [163, 154], hand: [159, 193],
    elbowF: [155, 156], handF: [151, 195]
  },
  ruku: {
    head: [223, 156], headR: 16,
    neck: [207, 159], shoulder: [200, 161], hip: [150, 182],
    knee: [154, 226], ankle: [150, 268], toe: [170, 272],
    elbow: [193, 193], hand: [158, 217],
    elbowF: [185, 196], handF: [151, 220]
  },
  sujud: {
    head: [203, 254], headR: 16,
    neck: [186, 245], shoulder: [179, 241], hip: [140, 215],
    knee: [118, 264], ankle: [86, 270], toe: [74, 272],
    elbow: [201, 253], hand: [223, 270],
    elbowF: [194, 258], handF: [216, 272]
  },
  jalsa: {
    head: [142, 132], headR: 16,
    neck: [137, 152], shoulder: [136, 157], hip: [126, 216],
    knee: [128, 264], ankle: [96, 268], toe: [84, 272],
    elbow: [153, 187], hand: [171, 211],
    elbowF: [146, 189], handF: [164, 213]
  },
  tashahhud: {
    head: [142, 132], headR: 16,
    neck: [137, 152], shoulder: [136, 157], hip: [126, 216],
    knee: [128, 264], ankle: [96, 268], toe: [84, 272],
    elbow: [156, 185], hand: [176, 208],
    elbowF: [148, 188], handF: [168, 211]
  },
  salam: {
    head: [148, 134], headR: 16,
    neck: [139, 153], shoulder: [136, 157], hip: [126, 216],
    knee: [128, 264], ankle: [96, 268], toe: [84, 272],
    elbow: [156, 185], hand: [176, 208],
    elbowF: [148, 188], handF: [168, 211]
  }
};

function lerp(a, b, t) { return a + (b - a) * t; }
function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

function lerpPose(from, to, t) {
  const out = {};
  for (const k in to) {
    if (Array.isArray(to[k])) out[k] = [lerp(from[k][0], to[k][0], t), lerp(from[k][1], to[k][1], t)];
    else out[k] = lerp(from[k], to[k], t);
  }
  return out;
}

/* خط سميك مستدير الطرفين */
function stroke(a, b, w) {
  return `<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke-width="${w}" stroke-linecap="round"/>`;
}

function figurePaths(p, gender) {
  const out = [];
  const farOpacity = 0.45;
  const seg = (a, b, w, op) =>
    `<g ${op ? `opacity="${op}"` : ''}>${stroke(p[a], p[b], w)}</g>`;

  /* الرجلان أو الثوب الطويل */
  if (gender === 'female') {
    const hip = p.hip, an = p.ankle;
    const skirt = [
      [hip[0] - 17, hip[1] - 4],
      [hip[0] + 19, hip[1] - 4],
      [an[0] + 30, an[1] + 4],
      [an[0] - 26, an[1] + 4]
    ];
    out.push(`<path d="M${skirt.map(q => q.map(v => v.toFixed(1)).join(' ')).join(' L')} Z"/>`);
    out.push(`<g>${stroke(p.ankle, p.toe, 15)}</g>`);
  } else {
    out.push(seg('hip', 'knee', 21, farOpacity));
    out.push(seg('knee', 'ankle', 15, farOpacity));
    out.push(`<g>${stroke(p.ankle, p.toe, 12)}</g>`);
  }

  /* الذراع البعيدة */
  out.push(seg('shoulder', 'elbowF', 11, farOpacity));
  out.push(seg('elbowF', 'handF', 9, farOpacity));

  /* الجذع */
  out.push(`<g>${stroke(p.shoulder, p.hip, 34)}</g>`);

  /* الرقبة والرأس */
  out.push(`<g>${stroke(p.neck, p.shoulder, 13)}</g>`);
  out.push(`<circle cx="${p.head[0].toFixed(1)}" cy="${p.head[1].toFixed(1)}" r="${p.headR.toFixed(1)}"/>`);

  if (gender === 'female') {
    /* الحجاب: يغطي الرأس والكتفين */
    const h = p.head, sh = p.shoulder;
    const veil = [
      [h[0] - 3, h[1] - 21],
      [h[0] + 18, h[1] - 8],
      [h[0] + 17, h[1] + 14],
      [sh[0] + 24, sh[1] + 34],
      [sh[0] - 24, sh[1] + 36],
      [h[0] - 19, h[1] + 12],
      [h[0] - 19, h[1] - 8]
    ];
    out.push(`<path d="M${veil.map(q => q.map(v => v.toFixed(1)).join(' ')).join(' L')} Z"/>`);
  }

  /* الذراع القريبة */
  out.push(seg('shoulder', 'elbow', 12));
  out.push(seg('elbow', 'hand', 10));
  out.push(`<circle cx="${p.hand[0].toFixed(1)}" cy="${p.hand[1].toFixed(1)}" r="5.5"/>`);
  return out.join('');
}

class SalahFigure {
  constructor(svg, gender) {
    this.svg = svg;
    this.gender = gender || 'male';
    this.cur = JSON.parse(JSON.stringify(POSES.qiyam));
    this.pose = 'qiyam';
    this.raf = null;
    this.render();
  }
  setGender(g) { this.gender = g; this.render(); }
  setPose(name, animate = true) {
    if (!POSES[name]) return;
    this.pose = name;
    if (!animate) {
      this.cur = JSON.parse(JSON.stringify(POSES[name]));
      this.render();
      return;
    }
    const from = JSON.parse(JSON.stringify(this.cur));
    const to = POSES[name];
    const start = performance.now();
    cancelAnimationFrame(this.raf);
    const step = (now) => {
      const t = Math.min(1, (now - start) / 720);
      this.cur = lerpPose(from, to, ease(t));
      this.render();
      if (t < 1) this.raf = requestAnimationFrame(step);
    };
    this.raf = requestAnimationFrame(step);
  }
  render() {
    const p = this.cur;
    const w = 58 - Math.max(0, (268 - p.hip[1]) / 7);
    this.svg.innerHTML =
      `<ellipse cx="${(p.hip[0] + 6).toFixed(0)}" cy="275" rx="${w.toFixed(0)}" ry="7" fill="rgba(0,0,0,.3)"/>` +
      `<g fill="#f2e6d0" stroke="#f2e6d0">${figurePaths(p, this.gender)}</g>`;
  }
}

if (typeof module !== 'undefined') module.exports = { POSES, SalahFigure, figurePaths };
