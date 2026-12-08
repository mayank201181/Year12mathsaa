/* IB DP Maths AA kit: recurring cast, sets and visual props of PROOF OR CONSEQUENCES, the Claude-inspired
   Sitcom for IB DP Maths AA. Bundled after lib.js, kit.js and sitcom.js when META has "kit": ["sitcom", "ibmaa"].
   Every top-level name here starts with `ibmaa` or `IBMAA`. */

const IBMAA = {
  ink: '#1E293B', navy: "#0C1326",
  gold: '#F5B731', accent: "#60A5FA", accent2: "#F5B731",
  sky: '#38BDF8', teal: '#14B8A6', emerald: '#22C55E', rose: '#F06A8A', violet: '#A78BFA',
  good: '#56D69B', bad: '#FF6B6B',
};

const IBMAA_CAST = {
  isha: { name: "ISHA KAPOOR, 17", role: "IB Maths AA HL student \u00b7 Forgets +C and drops the chain-rule inner derivative." },
  dr_wong: { name: "DR WONG", role: "IB Maths AA Lead \u00b7 Demands airtight induction, domain checks & GDC discipline." },
  sigma: { name: "SIGMA", role: "Calculus & series orb \u00b7 Protects Maclaurin, integration by parts & limits." },
  euler: { name: "EULER", role: "Complex-plane card \u00b7 Rotates r e^(i\u03b8), De Moivre & 3D vector planes." },
  norm: { name: "NORMAL", role: "Probability shield \u00b7 Checks binomial, normal & continuous PDF integrals." },
};

const IBMAA_TINT = {
  isha: ["#10213D", "#1E3E70"],
  dr_wong: ["#122A38", "#204F69"],
  sigma: ["#23163B", "#422A6E"],
  euler: ["#0D2B38", "#185069"],
  norm: ["#102F22", "#1D5940"],
  narr: ["#0C1326", "#18244A"],
};

function ibmaaConf(parent, who) { const c = IBMAA_TINT[who] || IBMAA_TINT.narr; return scConfessional(parent, c[0], c[1]); }
function ibmaaLower(parent, kind) { const c = IBMAA_CAST[kind]; return scLowerThird(parent, c.name, c.role); }

function ibmaaPop(el, t, t0, x, y, s, r) {
  const p = P(t, t0, 0.45, pop);
  op(el, clamp(p * 2.5)); tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return p;
}
function ibmaaOut(el, t, t0, t1, x, y, s, r) {
  const p = P(t, t0, 0.45, pop), v = clamp(p * 2.5) * (1 - P(t, t1, 0.25, linear));
  op(el, v); if (v > 0) tr(el, x, y, Math.max(0.01, (s || 1) * (0.6 + 0.4 * p)), r);
  return v;
}
function ibmaaView(el, k, fx, fy, sx, sy) {
  el.setAttribute('transform', `translate(${sx.toFixed(1)} ${sy.toFixed(1)}) scale(${k.toFixed(4)}) translate(${(-fx).toFixed(1)} ${(-fy).toFixed(1)})`);
}
function ibmaaOutline(t, col, w) {
  t.setAttribute('stroke', col); t.setAttribute('stroke-width', w); t.setAttribute('paint-order', 'stroke'); t.setAttribute('stroke-linejoin', 'round');
  return t;
}
function ibmaaShake(t, t0, amp) {
  const k = t < t0 ? 0 : Math.max(0, 1 - (t - t0) / 0.5) * (amp || 10);
  return [Math.sin(t * 90) * k, Math.cos(t * 77) * k * 0.7];
}

function ibmaaWrap(text, size, maxW, font, weight) {
  const out = [];
  String(text).split('\n').forEach(para => {
    const words = [];
    para.split(/(\*\*[^*]+\*\*)/).forEach(seg => {
      if (!seg) return;
      const bold = seg.startsWith('**');
      (bold ? seg.slice(2, -2) : seg).split(/\s+/).forEach((w, i) => {
        if (w) words.push({ w, bold, glue: !bold && i === 0 && !/^\s/.test(seg) && words.length > 0 });
      });
    });
    const str = ws => {
      let s = '', inB = false;
      ws.forEach((x, i) => {
        const sp = i === 0 || x.glue ? '' : ' ';
        if (x.bold && !inB) { s += sp + '**'; inB = true; s += x.w; }
        else if (!x.bold && inB) { s += '**' + sp + x.w; inB = false; }
        else s += sp + x.w;
      });
      return inB ? s + '**' : s;
    };
    let cur = [];
    words.forEach(x => {
      const tryL = cur.concat([x]);
      if (cur.length && textWidth(str(tryL), size, font || FD, weight || 700) > maxW && !x.glue) { out.push(str(cur)); cur = [x]; }
      else cur = tryL;
    });
    if (cur.length) out.push(str(cur));
  });
  return out;
}

/* ---------- recurring cast ---------- */
function ibmaaCast(parent, kind, o) {
  o = o || {};
  const S = { s: o.s, mood: o.mood };
  let c;
  if (kind === "isha") {
    c = scMake(parent, Object.assign(S, { seed: 13, bob: 2, mood: o.mood || "happy",
      draw: g => {
        const skin = "#C68B59", hair = "#16131A";
        E('path', { d: 'M-100,140 Q-96,60 -40,50 L40,50 Q96,60 100,140 Z', fill: "#2563EB", stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-26,50 L0,116 L26,50 Z', fill: '#F8FAFC', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('polygon', { points: '-7,54 7,54 11,114 0,126 -11,114', fill: "#F59E0B", stroke: SC_INK, 'stroke-width': 2.5 }, g);
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -30, rx: 72, ry: 78, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-34 Q-78,-112 0,-116 Q78,-112 74,-34 Q46,-80 0,-76 Q-48,-80 -74,-34 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
      },
      face: { x: 0, y: -22, eye: 14, gap: 50, mouthW: 34, mouthY: 32, lidCol: '#C89B74' },
      sweat: [[-72, -68], [72, -64]],
    }));
  }
  else if (kind === "dr_wong") {
    c = scMake(parent, Object.assign(S, { seed: 24, bob: 2, mood: o.mood || "neutral",
      draw: g => {
        const skin = "#EBC09C", hair = "#202026";
        E('path', { d: 'M-82,-22 Q-88,42 -66,64 L66,64 Q88,42 82,-22 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
        E('path', { d: 'M-104,140 Q-100,58 -42,48 L42,48 Q100,58 104,140 Z', fill: "#1E3A8A", stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-30,48 L0,120 L30,48 Z', fill: '#FEF3C7', stroke: SC_INK, 'stroke-width': 3 }, g);
        E('rect', { x: -18, y: 26, width: 36, height: 28, fill: skin }, g);
        E('ellipse', { cx: 0, cy: -32, rx: 72, ry: 80, fill: skin, stroke: SC_INK, 'stroke-width': 4 }, g);
        E('path', { d: 'M-74,-34 Q-76,-110 0,-114 Q76,-110 74,-34 Q52,-76 0,-74 Q-52,-76 -74,-34 Z', fill: hair, stroke: SC_INK, 'stroke-width': 3.5 }, g);
      },
      face: { x: 0, y: -24, eye: 13.5, gap: 50, mouthW: 34, mouthY: 36, lidCol: '#C4926B' },
      sweat: [[-72, -68], [72, -64]],
    }));
    const gl = G(c.firstChild); tr(gl, 0, -22);
    [-25, 25].forEach(x => E('circle', { cx: x, cy: 0, r: 19, fill: 'rgba(255,255,255,0.12)', stroke: '#F5B731', 'stroke-width': 4 }, gl));
    E('line', { x1: -6, y1: 0, x2: 6, y2: 0, stroke: '#F5B731', 'stroke-width': 4 }, gl);
  }
  else if (kind === "sigma") {
    c = scMake(parent, Object.assign(S, { seed: 35, bob: 6, mood: o.mood || "happy",
      draw: g => {
        E('circle', { cx: 0, cy: 0, r: 92, fill: ball("#8B5CF6", "#5B21B6"), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('circle', { cx: 0, cy: 0, r: 78, fill: 'none', stroke: 'rgba(255,255,255,0.28)', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, g);
        T(g, 0, -52, "\u222b f(x) dx", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      },
      face: { x: 0, y: 2, eye: 15.5, gap: 54, mouthW: 36, mouthY: 38, lidCol: '#5B21B6' },
      sweat: [[-72, -68], [72, -64]],
    }));
  }
  else if (kind === "euler") {
    c = scMake(parent, Object.assign(S, { seed: 46, bob: 6, mood: o.mood || "happy",
      draw: g => {
        E('rect', { x: -84, y: -102, width: 168, height: 204, rx: 18, fill: linGrad("#06B6D4", "#0E7490", true), stroke: SC_INK, 'stroke-width': 5 }, g);
        E('rect', { x: -84, y: -102, width: 168, height: 34, rx: 14, fill: 'rgba(0,0,0,0.28)' }, g);
        T(g, 0, -78, "r e^(i\u03b8)", { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
      },
      face: { x: 0, y: -2, eye: 15, gap: 54, mouthW: 36, mouthY: 42, lidCol: '#0E7490' },
      sweat: [[-72, -68], [72, -64]],
    }));
  }
  else if (kind === "norm") {
    c = scMake(parent, Object.assign(S, { seed: 57, bob: 6, mood: o.mood || "happy",
      draw: g => {
        E('path', { d: 'M0,-108 L88,-58 L76,58 L0,108 L-76,58 L-88,-58 Z', fill: ball("#10B981", "#047857"), stroke: SC_INK, 'stroke-width': 5 }, g);
        T(g, 0, -64, "P(A|B)", { size: 22, weight: 800, anchor: 'middle', fill: '#FFF7E8' });
      },
      face: { x: 0, y: -4, eye: 15, gap: 52, mouthW: 34, mouthY: 40, lidCol: '#047857' },
      sweat: [[-72, -68], [72, -64]],
    }));
  }
  else throw new Error('ibmaaCast: unknown kind ' + kind);
  return c;
}

/* ---------- title card ---------- */
function ibmaaTitle(parent, epLine) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad("#18244A", "#0C1326", true) }, g);
  const logo = G(g); tr(logo, 600, 290);
  const kTag = chip(logo, "CLAUDE-INSPIRED SITCOM \u00b7 IB DP MATHS AA", { size: 22, fill: 'rgba(0,0,0,0.45)', stroke: IBMAA.gold, sw: 3, color: IBMAA.gold });
  tr(kTag, 0, -112);
  const t1 = T(logo, 0, -10, "PROOF OR CONSEQUENCES", { size: 86, weight: 800, anchor: 'middle', fill: '#FFE45C', ls: 2 });
  ibmaaOutline(t1, "#0C1326", 14);
  const ep = T(logo, 0, 74, epLine || 'Episode 1', { size: 36, weight: 700, anchor: 'middle', fill: '#F8FAFC' });
  g.logo = logo; g.ep = ep;
  g.set = p => { const q = pop(clamp(p)); op(logo, clamp(p * 2.5)); tr(logo, 600, 280, Math.max(0.01, 0.72 + 0.28 * q)); };
  g.set(1);
  return g;
}

/* ---------- sets ---------- */
function ibmaaRoom(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad("#EEF2FA", "#D8E0F2", true) }, g);
  E('rect', { x: 0, y: 590, width: 1200, height: 160, fill: '#64748B' }, g);
  E('rect', { x: 0, y: 582, width: 1200, height: 10, fill: '#475569' }, g);
  E('rect', { x: 320, y: 96, width: 660, height: 356, rx: 10, fill: '#334155', stroke: '#0F172A', 'stroke-width': 4 }, g);
  E('rect', { x: 334, y: 110, width: 632, height: 328, rx: 4, fill: "#101A36" }, g);
  T(g, 946, 144, "IB Maths Room A1 \u00b7 IB MATHS AA", { size: 22, weight: 800, anchor: 'end', fill: "#60A5FA" });
  const post = (x, y, w, h, col, lines) => {
    const p_ = G(g); tr(p_, x, y, 1, -2);
    E('rect', { x: 0, y: 0, width: w, height: h, rx: 8, fill: col, stroke: SC_INK, 'stroke-width': 3 }, p_);
    lines.forEach((l, k) => T(p_, w / 2, 38 + k * 30, l, { size: 20, weight: 800, anchor: 'middle', fill: SC_INK }));
  };
  post(56, 154, 212, 114, "#BFDBFE", ["+ C ON EVERY", "INDEFINITE \u222b"]);
  post(68, 300, 198, 120, "#FDE68A", ["BASE + STEP", "INDUCTION"]);
  const desk = G(g); tr(desk, 180, 560);
  E('rect', { x: -145, y: -20, width: 290, height: 26, rx: 4, fill: '#475569', stroke: '#0F172A', 'stroke-width': 4 }, desk);
  E('rect', { x: -135, y: 6, width: 270, height: 110, fill: '#334155', stroke: '#0F172A', 'stroke-width': 4 }, desk);
  g.upd = () => {};
  return g;
}

function ibmaaStageBg(parent) {
  const g = G(parent);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad("#18244A", "#0C1326", true) }, g);
  E('rect', { x: 0, y: 615, width: 1200, height: 135, fill: 'rgba(0,0,0,0.35)' }, g);
  E('line', { x1: 0, y1: 615, x2: 1200, y2: 615, stroke: IBMAA.accent, 'stroke-width': 3, opacity: 0.5 }, g);
  g.upd = () => {};
  return g;
}

/* ---------- on-screen props ---------- */
function ibmaaCard(parent, text, o) {
  o = o || {};
  const w = o.w || 660, size = o.size || 30, padL = o.icon ? 86 : 38, padTop = o.tab ? 42 : 24;
  const lines = ibmaaWrap(text, size, w - padL - 36, FD, 700);
  const h = Math.max(o.minH || 0, lines.length * size * 1.28 + padTop + 26);
  const g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: o.fill || 'rgba(15,23,42,0.96)', stroke: o.stroke || IBMAA.gold, 'stroke-width': 4 }, g);
  lines.forEach((l, k) => T(g, -w / 2 + padL, -h / 2 + padTop + size * 0.92 + k * size * 1.28, l, { size, weight: 700, fill: o.color || '#FFFFFF', boldFill: o.boldFill || '#FFE45C' }));
  if (o.icon) tr(o.icon === 'tick' ? tick(g, 18) : cross(g, 15), -w / 2 + 46, 0);
  if (o.tab) { const tb = chip(g, o.tab, { size: 24, fill: o.tabCol || '#B91C1C', color: '#FFFFFF', stroke: '#FFFFFF', sw: 2.5 }); tr(tb, -w / 2 + 26 + tb.w / 2, -h / 2, 1, -2); }
  g.w = w; g.h = h;
  return g;
}

function ibmaaSteps(parent, title, rows, o) {
  o = o || {};
  const w = o.w || 720, rowH = 66, h = 76 + rows.length * rowH + 16, g = G(parent);
  E('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: o.stroke || IBMAA.accent, 'stroke-width': 4 }, g);
  T(g, 0, -h / 2 + 42, title, { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const items = rows.map(([tag, desc], i) => {
    const r = G(g), y = -h / 2 + 92 + i * rowH;
    tr(r, 0, y);
    E('rect', { x: -w / 2 + 24, y: -22, width: 138, height: 42, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2 }, r);
    T(r, -w / 2 + 93, 7, tag, { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, -w / 2 + 182, 7, desc, { size: 22, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return r;
  });
  g.step = n => items.forEach((r, i) => op(r, clamp(n - i)));
  g.step(rows.length);
  return g;
}

function ibmaaCompare(parent, left, right, o) {
  o = o || {};
  const w = o.w || 740, half = w / 2 - 10, g = G(parent);
  const drawCol = (cx, colData, stroke, defaultCol) => {
    const lines = ibmaaWrap(colData.body, 23, half - 40, FB, 700);
    const h = Math.max(225, 76 + lines.length * 33 + 22);
    E('rect', { x: cx - half / 2, y: -h / 2, width: half, height: h, rx: 18, fill: 'rgba(15,23,42,0.96)', stroke, 'stroke-width': 3.5 }, g);
    T(g, cx, -h / 2 + 40, colData.title, { size: 24, weight: 800, anchor: 'middle', fill: stroke });
    lines.forEach((l, i) => T(g, cx - half / 2 + 20, -h / 2 + 78 + i * 33, l, { size: 22, weight: 700, fill: '#F8FAFC', boldFill: defaultCol, font: FB }));
  };
  drawCol(-w / 4 - 4, left, left.col || IBMAA.bad, '#FCA5A5');
  drawCol(w / 4 + 4, right, right.col || IBMAA.good, '#56D69B');
  return g;
}

function ibmaaStamp(parent, text, col) {
  col = col || '#EF4444';
  const g = G(parent), inner = G(g);
  const w = textWidth(text, 48, FD, 800) + 60;
  E('rect', { x: -w / 2, y: -42, width: w, height: 84, rx: 12, fill: 'rgba(15,23,42,0.8)', stroke: col, 'stroke-width': 7 }, inner);
  T(inner, 0, 16, text, { size: 48, weight: 800, anchor: 'middle', fill: col, ls: 2 });
  g.set = p => { p = clamp(p); op(g, p > 0 ? 1 : 0); const k = p < 0.6 ? lerp(2.0, 0.94, p / 0.6) : lerp(0.94, 1, (p - 0.6) / 0.4); tr(inner, 0, 0, k, -7); inner.style.opacity = clamp(p * 3).toFixed(3); };
  g.set(1);
  return g;
}

/* ---------- quick-fire quiz chapter ---------- */
function ibmaaQuizScene(S, o) {
  o = o || {};
  const { at, end, mid } = S, root = S.root, lines = S.ch.lines;
  const strip = c => c.replace(/^\*\*[^*]+:\*\*\s*/, '');
  const has = id => lines.some(l => l.id === id);
  const Lbg = G(root), Lcast = G(root), Lfg = G(root);
  E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: linGrad("#18244A", "#0C1326", true) }, Lbg);
  let rays = '';
  for (let i = 0; i < 18; i++) { const a0 = i / 18 * TAU, a1 = a0 + TAU / 44; rays += `M0,0 L${(Math.cos(a0) * 1300).toFixed(0)},${(Math.sin(a0) * 1300).toFixed(0)} L${(Math.cos(a1) * 1300).toFixed(0)},${(Math.sin(a1) * 1300).toFixed(0)} Z `; }
  const rayP = E('path', { d: rays, fill: o.accent || IBMAA.gold, opacity: 0.1 }, Lbg);
  E('ellipse', { cx: 260, cy: 640, rx: 260, ry: 70, fill: glow('#FFE6A8'), opacity: 0.3 }, Lbg);
  E('rect', { x: 120, y: 600, width: 280, height: 40, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: IBMAA.gold, 'stroke-width': 4 }, Lbg);
  const headG = G(Lfg), head = T(headG, 0, 0, o.title || 'QUICK-FIRE QUIZ', { size: 70, weight: 800, anchor: 'middle', fill: IBMAA.gold });
  ibmaaOutline(head, "#0C1326", 12);
  const sub = T(Lfg, 720, 410, 'Say each answer out loud before it appears.', { size: 28, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const counter = T(Lfg, 1150, 70, '', { size: 30, weight: 800, anchor: 'end', fill: IBMAA.gold });
  const people = {};
  lines.forEach(l => { if (l.who && l.who !== 'narr' && !people[l.who]) { try { people[l.who] = ibmaaCast(Lcast, l.who); } catch (e) {} } });
  const Q = [];
  for (let k = 1; k <= 9; k++) {
    if (!has('q' + k)) break;
    const ql = lines.find(l => l.id === 'q' + k), al = lines.find(l => l.id === 'a' + k);
    const qc = ibmaaCard(Lfg, strip(ql.cap), { w: 690, size: 31, tab: 'QUESTION ' + k, tabCol: '#B91C1C', stroke: IBMAA.gold });
    const ac = al ? ibmaaCard(Lfg, strip(al.cap), { w: 690, size: 29, icon: 'tick', stroke: C.good, boldFill: C.good }) : null;
    const rg = ring(Lfg, 46, IBMAA.gold);
    Q.push({ k, qc, ac, rg });
  }
  const outroC = has('outro') ? ibmaaCard(Lfg, strip(lines.find(l => l.id === 'outro').cap), { w: 700, size: 32, stroke: IBMAA.gold }) : null;
  return t => {
    tr(rayP, 600, 400, 1, (t * 4) % 360);
    const pIntro = P(t, at(lines[0].id), 0.5, pop);
    const qStart = Q.length ? at('q1') : 1e9;
    const small = t >= qStart - 0.05;
    op(headG, clamp(pIntro * 2)); tr(headG, small ? 760 : 720, small ? 140 : 325, small ? 0.6 : 0.9);
    op(sub, t < qStart ? P(t, mid(lines[0].id, 0.4), 0.4, linear) : 0);
    let who = '';
    for (const l of lines) if (t >= l.start - S.ch.start - 0.05) who = l.who || who;
    for (const k in people) {
      const on = k === who && k !== 'narr';
      op(people[k], on ? 1 : 0);
      if (on) { tr(people[k], 255, 465, 1.02); people[k].set({ t, talk: scTalk(S, t, k), mood: 'happy', look: 0.5 }); }
    }
    let shown = '';
    Q.forEach(({ k, qc, ac, rg }) => {
      const qid = 'q' + k, aid = 'a' + k;
      const nextQ = has('q' + (k + 1)) ? at('q' + (k + 1)) : (has('outro') ? at('outro') : S.D + 5);
      const vis = t >= at(qid) - 0.05 && t < nextQ - 0.05;
      op(qc, 0); if (ac) op(ac, 0); op(rg, 0);
      if (!vis) return;
      shown = `${k} / ${Q.length}`;
      ibmaaPop(qc, t, at(qid), 760, 315);
      const think0 = end(qid), think1 = ac ? at(aid) : think0 + 4;
      if (t >= think0 && t < think1 + 0.3) { op(rg, 1 - P(t, think1, 0.3, linear)); tr(rg, 760, 560); rg.set(clamp((t - think0) / Math.max(0.1, think1 - think0))); }
      if (ac && t >= at(aid) - 0.02) ibmaaPop(ac, t, at(aid), 760, 535);
    });
    setText(counter, shown);
    if (outroC) {
      const outroEnd = has('sting1') ? at('sting1') - 0.05 : S.D + 5;
      if (t >= at('outro') - 0.05 && t < outroEnd) ibmaaPop(outroC, t, at('outro'), 750, 395); else op(outroC, 0);
    }
    if (o.extra) o.extra(t);
  };
}

/* ---------- director ---------- */
function ibmaaDirector(S) {
  const root = S.root;
  const world = G(root), bg = G(world), castL = G(world), fg = G(root), hud = G(root);
  const sets = {}, people = {}, shots = [], cues = [], lowers = [], pops = [], shakes = [], confs = {};
  const d = { world, bg, cast: castL, fg, hud, people };
  d.add = (name, g, upd) => { sets[name] = { g, upd }; op(g, 0); return g; };
  d.who = (kind, o) => { const g = ibmaaCast(castL, kind, o || {}); people[kind] = g; op(g, 0); return g; };
  d.shot = (t0, spec) => { shots.push({ t0, spec }); shots.sort((a, b) => a.t0 - b.t0); return d; };
  d.mood = (who, t0, mood) => { cues.push({ who, t0, k: 'mood', v: mood }); return d; };
  d.look = (who, t0, look) => { cues.push({ who, t0, k: 'look', v: look }); return d; };
  d.x = (who, t0, extras) => { cues.push({ who, t0, k: 'x', v: extras }); return d; };
  d.lower = (who, t0, dur) => {
    const g = Array.isArray(who) ? scLowerThird(hud, who[0], who[1]) : ibmaaLower(hud, who);
    lowers.push({ g, t0, dur: dur || 3.2 }); g.set(0); return g;
  };
  d.pop = (el, t0, t1, x, y, s, r) => { pops.push({ el, t0, t1: t1 === undefined ? Infinity : t1, x, y, s, r }); op(el, 0); return el; };
  d.shake = (t0, amp) => { shakes.push({ t0, amp }); return d; };
  const conf = who => { if (!confs[who]) { confs[who] = ibmaaConf(bg, who); bg.insertBefore(confs[who], bg.firstChild); } return confs[who]; };
  d.upd = t => {
    let i = 0; shots.forEach((s, k) => { if (t >= s.t0) i = k; });
    const sh = shots[i] || { t0: 0, spec: {} }, spec = sh.spec, t1 = shots[i + 1] ? shots[i + 1].t0 : S.D + 2;
    for (const n in sets) { const on = n === spec.set; op(sets[n].g, on ? 1 : 0); if (on) { if (sets[n].upd) sets[n].upd(t, sets[n].g); else if (sets[n].g.upd) sets[n].g.upd(t); } }
    if (spec.conf) conf(spec.conf);
    for (const w in confs) confs[w].set(w === spec.conf ? 1 : 0, t);
    let k = 1, fx = 600, fy = 375;
    if (spec.cam) { const p_ = clamp((t - sh.t0) / Math.max(0.1, t1 - sh.t0)); k = lerp(spec.cam[0], spec.cam[1], ease(p_)); fx = spec.cam[2] || 600; fy = spec.cam[3] || 375; }
    let sx = 0, sy = 0;
    shakes.forEach(({ t0, amp }) => { const v = ibmaaShake(t, t0, amp); sx += v[0]; sy += v[1]; });
    ibmaaView(world, k, fx, fy, fx + sx, fy + sy);
    const placed = spec.cast || (spec.conf ? { [spec.conf]: [320, 415, 1.35] } : {});
    const speaker = scWho(S, t), pos = {};
    for (const w in placed) { const v = placed[w]; pos[w] = Array.isArray(v) ? v[0] : v.x; }
    for (const w in people) {
      const g = people[w], v = placed[w];
      if (!v) { op(g, 0); continue; }
      op(g, 1);
      const o = Array.isArray(v) ? { x: v[0], y: v[1], s: v[2] } : v;
      tr(g, o.x, o.y, o.s || 1);
      const st = Object.assign({}, o, { t, talk: scTalk(S, t, w) });
      delete st.x; delete st.y; delete st.s;
      let look = null, mood = o.mood;
      cues.forEach(c => { if (c.who === w && t >= c.t0) { if (c.k === 'mood') mood = c.v === null ? o.mood : c.v; else if (c.k === 'look') look = c.v; else Object.assign(st, c.v); } });
      if (mood) st.mood = mood; else delete st.mood;
      if (look !== null) st.look = look;
      else if (o.look === undefined) st.look = speaker && speaker !== w && pos[speaker] !== undefined ? clamp((pos[speaker] - o.x) / 260, -1, 1) * 0.9 : 0;
      g.set(st);
    }
    lowers.forEach(({ g, t0, dur }) => g.set(win(t, t0, t0 + dur, 0.3)));
    pops.forEach(({ el, t0, t1, x, y, s, r }) => { if (t < t0 - 0.02 || t > t1 + 0.3) op(el, 0); else ibmaaOut(el, t, t0, t1, x, y, s, r); });
    return { i, spec, t0: sh.t0, t1 };
  };
  return d;
}
