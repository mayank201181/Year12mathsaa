/* Scene 3: 5A Optimization & kinematics [SL].
   3-step Optimization blueprint + R1 mark rule,
   SHOWPIECE Animated Closed Cylinder morphing to optimal r = 4 cm, h = 8 cm, A = 96 pi cm^2 + Area curve A(r),
   Kinematics differentiation chain (s -> v -> a + [HL] a = v dv/ds) + Max-Q rocket note,
   Animated Speeding Up (v*a > 0) vs Slowing Down (v*a < 0) sign quadrant visual,
   Worked Kinematics s(t) = t^3 - 6t^2 + 9t with dual sign-bar timeline for v(t) and a(t). */
scene('optkin', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('dr_wong'); d.who('isha'); d.who('sigma'); d.who('norm');

  // 1. Optimization 3-step blueprint ('opt1')
  const optSteps = ibmaaSteps(d.fg, '[SL] OPTIMIZATION MODELLING — 3 MANDATORY STEPS', [
    ['STEP 1', 'Write **Q(x)** via constraint + state **domain**'],
    ['STEP 2', 'Solve **dQ/dx = 0** inside the valid domain'],
    ['STEP 3', '**Justify** via **d²Q/dx²** / sign chart + endpoints!'],
    ['EXAM R1', 'Never stop at dQ/dx = 0 — prove it for **R1**!'],
  ], { w: 735, stroke: IBMAA.gold });

  // 2. SHOWPIECE: Animated Cylinder Optimization ('cyl1')
  const cylG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, cylG);
  T(cylG, 0, -182, '[SL] OPTIMIZATION: CLOSED CYLINDER (V = 128π cm³)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: morphing 3D cylinder
  E('rect', { x: -328, y: -150, width: 254, height: 286, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 2.2 }, cylG);
  const cylBody = E('rect', { x: -245, y: -70, width: 88, height: 140, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, cylG);
  const cylTop  = E('ellipse', { cx: -201, cy: -70, rx: 44, ry: 13, fill: 'rgba(125,211,252,0.42)', stroke: '#38BDF8', 'stroke-width': 3 }, cylG);
  const cylBot  = E('ellipse', { cx: -201, cy: 70, rx: 44, ry: 13, fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', 'stroke-width': 3 }, cylG);
  const cylDim  = T(cylG, -201, 108, 'r = 4.0 cm · h = 8.0 cm', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const cylArea = T(cylG, -201, 128, 'A = 96π cm² (MIN ✓)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right box: equations + A(r) curve
  E('rect', { x: -58, y: -150, width: 388, height: 286, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, cylG);
  T(cylG, -38, -118, 'π r² h = 128π  ⇒  h = 128 / r²  (r > 0)', { size: 17.5, weight: 700, fill: '#BAE6FD', font: FB });
  T(cylG, -38, -86,  'A(r) = 2π r² + 2π r h = 2π r² + 256π r⁻¹', { size: 17.5, weight: 800, fill: '#FFFFFF', font: FB });
  T(cylG, -38, -54,  'dA/dr = 4πr − 256πr⁻² = 0  ⇒  r³ = 64  ⇒  r = 4', { size: 16.5, weight: 800, fill: '#FFE45C', font: FB });
  T(cylG, -38, -22,  'd²A/dr² = 4π + 512πr⁻³ = 12π > 0  (MIN ✓)', { size: 16, weight: 800, fill: '#56D69B', font: FB });

  // Mini plot of A(r) in [-36..308], y in [0..120]
  E('line', { x1: -30, y1: 112, x2: 304, y2: 112, stroke: '#64748B', 'stroke-width': 1.8 }, cylG);
  E('line', { x1: -20, y1: 120, x2: -20, y2: 6, stroke: '#64748B', 'stroke-width': 1.8 }, cylG);
  // Map r in [1.6..7.2] -> x = -20 + (r - 1.2)*52; A/pi = 2r^2 + 256/r in [96..180] -> y = 112 - (A/pi - 80)*1.0
  const arX = rv => -20 + (rv - 1.2) * 52;
  const arY = rv => 112 - clamp((2 * rv * rv + 256 / rv) - 76, 0, 104) * 0.98;
  let arD = '';
  for (let i = 0; i <= 40; i++) {
    const rv = 1.8 + i * (5.2 / 40);
    arD += (i ? 'L' : 'M') + arX(rv).toFixed(1) + ',' + arY(rv).toFixed(1) + ' ';
  }
  E('path', { d: arD, fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5 }, cylG);
  E('circle', { cx: arX(4), cy: arY(4), r: 6, fill: '#FFE45C' }, cylG);
  T(cylG, arX(4) + 12, arY(4) - 8, 'Min (4, 96π)', { size: 15, weight: 800, fill: '#FFE45C' });
  const rDot = E('circle', { cx: arX(2.2), cy: arY(2.2), r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, cylG);

  T(cylG, 0, 184, 'Real-world: 330 mL beverage cans minimise aluminium using dA/dr = 0!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Kinematics Chain Diagram ('kin1')
  const kinG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, kinG);
  T(kinG, 0, -170, '[SL] STRAIGHT-LINE KINEMATICS  (+ [HL] CHAIN LINK)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const kBox = (cx, title, eq, col) => {
    const g = G(kinG); tr(g, cx, -82);
    E('rect', { x: -96, y: -48, width: 192, height: 96, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -14, title, { size: 18, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 22, eq, { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  };
  kBox(-226, 'DISPLACEMENT', 's(t)', '#38BDF8');
  kBox(0,    'VELOCITY', 'v = ds/dt', '#56D69B');
  kBox(226,  'ACCELERATION', 'a = dv/dt', '#FFE45C');
  const a1 = arrow(kinG, -124, -82, -100, -82, { color: '#56D69B', width: 4, head: 14 });
  const a2 = arrow(kinG, 100, -82, 124, -82, { color: '#FFE45C', width: 4, head: 14 });
  T(kinG, -112, -102, 'd/dt', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kinG, 112, -102, 'd/dt', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -322, y: -4, width: 644, height: 54, rx: 12, fill: 'rgba(167,139,250,0.18)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, kinG);
  T(kinG, 0, 30, '[HL] Chain-rule link:   a = dv/dt = (dv/ds)(ds/dt) = v (dv/ds)', { size: 20, weight: 800, anchor: 'middle', fill: '#DDD6FE' });

  T(kinG, -310, 92,  '• Instantaneous rest:  v(t) = 0', { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
  T(kinG, -310, 126, '• Changes direction:  v(t) changes sign → split displacement vs distance!', { size: 18.5, weight: 700, fill: '#BAE6FD', font: FB });
  T(kinG, -310, 162, '• Rockets: flight computers differentiate s(t) to throttle through Max-Q!', { size: 18, weight: 800, fill: '#FFE45C', font: FB });

  // 4. Speeding Up vs Slowing Down Sign Grid ('spd1')
  const spdG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, spdG);
  T(spdG, 0, -170, '[SL] SPEEDING UP vs SLOWING DOWN  (CHECK v · a!)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const qCell = (cx, cy, top, bot, col, ok) => {
    const g = G(spdG); tr(g, cx, cy);
    E('rect', { x: -152, y: -56, width: 304, height: 112, rx: 14, fill: ok ? 'rgba(34,197,94,0.18)' : 'rgba(239,68,68,0.16)', stroke: col, 'stroke-width': 3 }, g);
    T(g, 0, -14, top, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 26, bot, { size: 20, weight: 800, anchor: 'middle', fill: col });
    return g;
  };
  const qc1 = qCell(-164, -76, 'v > 0  AND  a > 0', 'SPEEDING UP  (v·a > 0 ✓)', '#56D69B', true);
  const qc2 = qCell(164,  -76, 'v < 0  AND  a < 0', 'SPEEDING UP  (v·a > 0 ✓)', '#56D69B', true);
  const qc3 = qCell(-164,  58, 'v > 0  AND  a < 0', 'SLOWING DOWN  (v·a < 0)', '#FCA5A5', false);
  const qc4 = qCell(164,   58, 'v < 0  AND  a > 0', 'SLOWING DOWN  (v·a < 0)', '#FCA5A5', false);

  E('rect', { x: -322, y: 136, width: 644, height: 54, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, spdG);
  T(spdG, 0, 170, 'TRAP: a < 0 does NOT always slow down — negative v + negative a = FASTER!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Worked Kinematics Sign-Table Timeline ('kin2')
  const k2G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, k2G);
  T(k2G, 0, -176, '[SL] WORKED KINEMATICS: s(t) = t³ − 6t² + 9t  (t ≥ 0)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(k2G, 0, -138, 'v(t) = 3(t − 1)(t − 3)  (rest: t = 1, 3 s)   ·   a(t) = 6(t − 2)  (zero: t = 2 s)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Timeline axis t = 0, 1, 2, 3, 4+ mapped across x = -220 .. 300 (130 px per sec)
  const tx = tv => -220 + tv * 130;
  [0, 1, 2, 3].forEach(tv => {
    E('line', { x1: tx(tv), y1: -98, x2: tx(tv), y2: 112, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, k2G);
    T(k2G, tx(tv), -106, `t = ${tv}`, { size: 17, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  });

  // Row v(t)
  T(k2G, -326, -54, 'v(t)', { size: 21, weight: 800, fill: '#38BDF8' });
  const seg = (x0, x1, y, txt, fill, stroke, col) => {
    const g = G(k2G);
    E('rect', { x: x0 + 4, y: y - 22, width: x1 - x0 - 8, height: 44, rx: 8, fill, stroke, 'stroke-width': 2 }, g);
    T(g, (x0 + x1) / 2, y + 7, txt, { size: 20, weight: 800, anchor: 'middle', fill: col });
    return g;
  };
  seg(tx(0), tx(1), -60, '+', 'rgba(34,197,94,0.2)', '#56D69B', '#56D69B');
  seg(tx(1), tx(3), -60, '−', 'rgba(239,68,68,0.2)', '#FF6B6B', '#FCA5A5');
  seg(tx(3), 310,   -60, '+', 'rgba(34,197,94,0.2)', '#56D69B', '#56D69B');

  // Row a(t)
  T(k2G, -326, 14, 'a(t)', { size: 21, weight: 800, fill: '#FFE45C' });
  seg(tx(0), tx(2), 8, '−', 'rgba(239,68,68,0.2)', '#FF6B6B', '#FCA5A5');
  seg(tx(2), 310,   8, '+', 'rgba(34,197,94,0.2)', '#56D69B', '#56D69B');

  // Row v*a (Speeding up highlight)
  T(k2G, -326, 82, 'v·a', { size: 21, weight: 800, fill: '#56D69B' });
  const rSlow1 = seg(tx(0), tx(1), 76, 'Slow', 'rgba(100,116,139,0.2)', '#64748B', '#CBD5E1');
  const rFast1 = seg(tx(1), tx(2), 76, 'FAST ✓', 'rgba(34,197,94,0.34)', '#56D69B', '#FFE45C');
  const rSlow2 = seg(tx(2), tx(3), 76, 'Slow', 'rgba(100,116,139,0.2)', '#64748B', '#CBD5E1');
  const rFast2 = seg(tx(3), 310,   76, 'FAST ✓', 'rgba(34,197,94,0.34)', '#56D69B', '#FFE45C');

  E('rect', { x: -322, y: 132, width: 644, height: 58, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, k2G);
  T(k2G, 0, 168, 'Rest: t = 1 s, 3 s  ·  Speeding up: 1 < t < 2 (both −) AND t > 3 (both +)!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('cyl1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('kin1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('spd1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('kin2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(optSteps, at('opt1') + 0.05, end('opt1') + 0.25, 780, 385);
  d.pop(cylG, at('cyl1') + 0.05, end('cyl1') + 0.25, 780, 385);
  d.pop(kinG, at('kin1') + 0.05, end('kin1') + 0.25, 780, 385);
  d.pop(spdG, at('spd1') + 0.05, end('spd1') + 0.25, 785, 385);
  d.pop(k2G, at('kin2') + 0.05, end('kin2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('opt1') && t <= end('opt1') + 0.3) {
      const f = clamp((t - at('opt1')) / Math.max(1, end('opt1') - at('opt1')));
      optSteps.step(1 + f * 4.2);
    }
    if (t >= at('cyl1') && t <= end('cyl1') + 0.3) {
      const f = clamp((t - at('cyl1')) / Math.max(1, end('cyl1') - at('cyl1')));
      // Morph r from 2.4 -> 5.6 -> lock at 4.0
      const rv = f < 0.45 ? lerp(2.4, 5.4, ease(f / 0.45)) : lerp(5.4, 4.0, ease((f - 0.45) / 0.45));
      const hv = 128 / (rv * rv);
      const rxPx = clamp(rv * 12.5, 22, 74);
      const hPx = clamp(hv * 14.5, 42, 186);
      const topY = 8 - hPx / 2, botY = 8 + hPx / 2;
      attr(cylBody, 'x', -201 - rxPx); attr(cylBody, 'y', topY);
      attr(cylBody, 'width', rxPx * 2); attr(cylBody, 'height', hPx);
      attr(cylTop, 'cy', topY); attr(cylTop, 'rx', rxPx);
      attr(cylBot, 'cy', botY); attr(cylBot, 'rx', rxPx);
      attr(rDot, 'cx', arX(rv)); attr(rDot, 'cy', arY(rv));
      const aPi = 2 * rv * rv + 256 / rv;
      setText(cylDim, `r = ${rv.toFixed(1)} cm · h = ${hv.toFixed(1)} cm`);
      setText(cylArea, Math.abs(rv - 4) < 0.12 ? 'A = 96π cm² (MIN ✓)' : `A = ${aPi.toFixed(0)}π cm²`);
    }
    if (t >= at('kin1') && t <= end('kin1') + 0.3) {
      const f = clamp((t - at('kin1')) / Math.max(1, end('kin1') - at('kin1')));
      a1.set(clamp(f * 4)); a2.set(clamp((f - 0.2) * 4));
    }
    if (t >= at('spd1') && t <= end('spd1') + 0.3) {
      const f = clamp((t - at('spd1')) / Math.max(1, end('spd1') - at('spd1')));
      op(qc1, clamp(f * 5)); op(qc2, clamp((f - 0.15) * 5));
      op(qc3, clamp((f - 0.35) * 5)); op(qc4, clamp((f - 0.5) * 5));
    }
    if (t >= at('kin2')) {
      const f = clamp((t - at('kin2')) / Math.max(1, end('kin2') - at('kin2')));
      const pulse = 0.72 + 0.28 * wave(t, 0.9);
      op(rSlow1, clamp(f * 4)); op(rSlow2, clamp(f * 4));
      op(rFast1, clamp((f - 0.3) * 4) * pulse);
      op(rFast2, clamp((f - 0.45) * 4) * pulse);
    }
  };
});
