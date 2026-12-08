/* Scene 5: 5A Implicit & related rates [HL].
   Animated circle x^2 + y^2 = 25 (tangent perp to radius at (3,4), vertical tangents at (+-5, 0), d/dx(25) = 0),
   Worked implicit example x^2 + xy + y^2 = 7 at (1, 2) -> dy/dx = -4/5,
   D-E-D-S Related Rates flowchart + LiDAR real-world callout,
   SHOWPIECE Animated Inverted Conical Water Tank rising live (R=3, H=6, r=h/2 -> dh/dt = 1/2 m/min at h=4),
   Animated Sliding Ladder against wall (x^2 + y^2 = L^2 -> x dx/dt + y dy/dt = 0). */
scene('implicit', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('euler'); d.who('dr_wong'); d.who('norm'); d.who('isha'); d.who('sigma');

  // 1. Animated Circle x^2 + y^2 = 25 ('imp1')
  const imp1G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, imp1G);
  T(imp1G, 0, -182, '[HL] IMPLICIT DIFFERENTIATION: CIRCLE x² + y² = 25', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: circle centred at (-190, 4), radius 105 (so 1 unit = 21 px; (3,4) -> (-190+63, 4-84) = (-127, -80))
  E('rect', { x: -328, y: -148, width: 276, height: 286, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, imp1G);
  E('line', { x1: -316, y1: 4, x2: -64, y2: 4, stroke: '#64748B', 'stroke-width': 1.8 }, imp1G);
  E('line', { x1: -190, y1: -130, x2: -190, y2: 126, stroke: '#64748B', 'stroke-width': 1.8 }, imp1G);
  E('circle', { cx: -190, cy: 4, r: 105, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 3.5 }, imp1G);
  // Radius (0,0) -> (3,4)
  const radL = E('line', { x1: -190, y1: 4, x2: -127, y2: -80, stroke: '#56D69B', 'stroke-width': 3.5 }, imp1G);
  // Tangent at (3,4): slope -3/4 -> pixel dy/dx = +3/4 -> through (-127, -80): (-207, -140) to (-59, -29)
  const cirTan = E('line', { x1: -207, y1: -140, x2: -59, y2: -29, stroke: '#FFE45C', 'stroke-width': 3.8 }, imp1G);
  E('circle', { cx: -127, cy: -80, r: 6, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, imp1G);
  T(imp1G, -118, -94, '(3, 4)', { size: 16, weight: 800, fill: '#FFE45C' });
  // Vertical tangents at (+-5, 0) -> x = -295 and x = -85
  const vtL = E('line', { x1: -295, y1: -80, x2: -295, y2: 88, stroke: '#F06A8A', 'stroke-width': 2.8, 'stroke-dasharray': '5 4' }, imp1G);
  const vtR = E('line', { x1: -85,  y1: -80, x2: -85,  y2: 88, stroke: '#F06A8A', 'stroke-width': 2.8, 'stroke-dasharray': '5 4' }, imp1G);
  T(imp1G, -190, 128, 'Vert. tangents at (±5, 0)', { size: 15, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // Right: implicit rules & steps
  E('rect', { x: -34, y: -148, width: 364, height: 286, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, imp1G);
  T(imp1G, -14, -114, 'Chain rule on y:  d/dx[g(y)] = g′(y) · dy/dx', { size: 17.5, weight: 800, fill: '#38BDF8', font: FB });
  T(imp1G, -14, -76,  '1. Differentiate:  2x + 2y (dy/dx) = 0', { size: 18, weight: 800, fill: '#FFFFFF', font: FB });
  T(imp1G, -14, -40,  '2. Isolate:  dy/dx = −x / y', { size: 19, weight: 800, fill: '#56D69B', font: FB });
  T(imp1G, -14, -4,   '3. At (3, 4):  m_T = −3/4  ⊥  radius 4/3!', { size: 17.5, weight: 700, fill: '#FFE45C', font: FB });
  T(imp1G, -14, 32,   '4. Vertical tangent: denominator y = 0', { size: 17, weight: 700, fill: '#FDA4AF', font: FB });
  E('rect', { x: -16, y: 56, width: 328, height: 64, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, imp1G);
  T(imp1G, 148, 84, '✗ 2x + 2y(dy/dx) = 25', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(imp1G, 148, 108, '✓ d/dx(constant 25) = 0 ALWAYS!', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  T(imp1G, 0, 184, 'Every y-term spawns a dy/dx factor — and constants ALWAYS vanish to 0!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. Worked Implicit Example x^2 + xy + y^2 = 7 ('imp2')
  const imp2Steps = ibmaaSteps(d.fg, '[HL] IMPLICIT GRADIENT: x² + xy + y² = 7 AT (1, 2)', [
    ['PRODUCT', 'On **xy**: d/dx(xy) = **y + x(dy/dx)** (product rule!)'],
    ['DIFF ALL', '**2x + y + x(dy/dx) + 2y(dy/dx) = 0**   (d/dx(7) = 0)'],
    ['SUB (1,2)', 'Plug in NOW: **2(1) + 2 + 1(dy/dx) + 4(dy/dx) = 0**'],
    ['SOLVE', '4 + 5(dy/dx) = 0  ⇒  **dy/dx = −4/5** ✓'],
  ], { w: 735, stroke: IBMAA.gold });

  // 3. Related Rates D-E-D-S Workflow ('rr1')
  const rrG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, rrG);
  T(rrG, 0, -176, '[HL] RELATED RATES WORKFLOW: D – E – D – S', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const deds = [
    ['D', 'DIAGRAM', 'Label variables & signs (leaking/shrinking = −)', '#38BDF8'],
    ['E', 'EQUATION', 'Write general link (Pythagoras, similar △, V)', '#56D69B'],
    ['D', 'DIFF d/dt', 'Differentiate via chain rule BEFORE numbers!', '#FFE45C'],
    ['S', 'SUB IN', 'Plug snapshot numbers ONLY AFTER d/dt!', '#A78BFA'],
  ];
  const dedsEls = deds.map(([ltr, hdr, desc, col], i) => {
    const r = G(rrG); tr(r, 0, -112 + i * 68);
    E('rect', { x: -322, y: -24, width: 54, height: 48, rx: 10, fill: col }, r);
    T(r, -295, 10, ltr, { size: 28, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -256, y: -24, width: 578, height: 48, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -238, 7, hdr + ':', { size: 17.5, weight: 800, fill: col });
    T(r, -102, 7, desc, { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  E('rect', { x: -322, y: 142, width: 644, height: 54, rx: 12, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2 }, rrG);
  T(rrG, 0, 176, 'Real-world: Roadside LiDAR converts dθ/dt into vehicle speed dx/dt!', { size: 18, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // 4. SHOWPIECE: Animated Conical Water Tank ('cone1')
  const coneG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, coneG);
  T(coneG, 0, -182, '[HL] RELATED RATES: CONICAL TANK  (R = 3 m, H = 6 m)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Animated inverted cone (apex at (-200, 114), top at y = -114, top half-width 102 -> R/H = 1/2)
  E('rect', { x: -328, y: -148, width: 256, height: 292, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, coneG);
  const waterPoly = E('polygon', { points: '-200,114 -268,-38 -132,-38', fill: 'rgba(56,189,248,0.38)' }, coneG);
  const waterTop  = E('ellipse', { cx: -200, cy: -38, rx: 68, ry: 12, fill: 'rgba(125,211,252,0.58)', stroke: '#38BDF8', 'stroke-width': 2.2 }, coneG);
  // Cone wireframe
  E('line', { x1: -302, y1: -114, x2: -200, y2: 114, stroke: '#E2E8F0', 'stroke-width': 3 }, coneG);
  E('line', { x1: -98,  y1: -114, x2: -200, y2: 114, stroke: '#E2E8F0', 'stroke-width': 3 }, coneG);
  E('ellipse', { cx: -200, cy: -114, rx: 102, ry: 16, fill: 'none', stroke: '#E2E8F0', 'stroke-width': 2.8 }, coneG);
  // Dashed central height axis
  E('line', { x1: -200, y1: -114, x2: -200, y2: 114, stroke: '#94A3B8', 'stroke-width': 1.6, 'stroke-dasharray': '5 4' }, coneG);
  E('line', { x1: -200, y1: -114, x2: -98, y2: -114, stroke: '#A78BFA', 'stroke-width': 2.4 }, coneG);
  T(coneG, -150, -122, 'R = 3', { size: 15, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(coneG, -310, 4, 'H=6', { size: 15, weight: 800, anchor: 'start', fill: '#DDD6FE' });
  const hLbl = T(coneG, -200, 134, 'h = 4.0 m · r = 2.0 m', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right: 5 clean steps
  E('rect', { x: -56, y: -148, width: 386, height: 292, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, coneG);
  const cSteps = [
    ['Given:', 'dV/dt = 2π m³ min⁻¹  ·  Find dh/dt at h = 4', '#BAE6FD'],
    ['Similar △:', 'r / h = 3 / 6 = 1/2   ⇒   r = h / 2', '#38BDF8'],
    ['Volume:', 'V = (1/3)π r² h = (1/3)π (h/2)² h = (π/12) h³', '#FFFFFF'],
    ['Diff d/dt:', 'dV/dt = (π/4) h² (dh/dt)', '#FFE45C'],
    ['NOW Sub:', '2π = 4π(dh/dt)  ⇒  dh/dt = 1/2 m min⁻¹ ✓', '#56D69B'],
  ].map(([k, v, col], i) => {
    const g = G(coneG); tr(g, -40, -112 + i * 56);
    T(g, 0, 0, k, { size: 16.5, weight: 800, fill: col });
    T(g, 0, 22, v, { size: 16.5, weight: 700, fill: '#F8FAFC', font: FB });
    return g;
  });

  T(coneG, 0, 184, 'Eliminate r via similar triangles BEFORE differentiating — then sub h = 4!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Animated Sliding Ladder ('lad1')
  const ladG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.rose, 'stroke-width': 4 }, ladG);
  T(ladG, 0, -176, '[HL] RELATED RATES: SLIDING LADDER (CONSTANT LENGTH L)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: wall + floor + animated ladder of constant pixel length L = 210
  E('rect', { x: -328, y: -144, width: 300, height: 278, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, ladG);
  // Corner at (-278, 92)
  E('line', { x1: -278, y1: -124, x2: -278, y2: 92, stroke: '#94A3B8', 'stroke-width': 5 }, ladG);
  E('line', { x1: -278, y1: 92, x2: -46, y2: 92, stroke: '#94A3B8', 'stroke-width': 5 }, ladG);
  E('rect', { x: -278, y: 76, width: 16, height: 16, fill: 'none', stroke: '#64748B', 'stroke-width': 2 }, ladG);
  const ladLine = E('line', { x1: -278, y1: -90, x2: -172, y2: 92, stroke: '#F06A8A', 'stroke-width': 6, 'stroke-linecap': 'round' }, ladG);
  const ladTop = E('circle', { cx: -278, cy: -90, r: 6.5, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2 }, ladG);
  const ladBot = E('circle', { cx: -172, cy: 92, r: 6.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, ladG);
  T(ladG, -304, -10, 'y(t)', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ladG, -162, 118, 'x(t)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const ladMid = T(ladG, -206, -12, 'L (const)', { size: 16, weight: 800, fill: '#FFE45C' });

  // Right: Pythagoras & sign physics
  E('rect', { x: -12, y: -144, width: 342, height: 278, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, ladG);
  T(ladG, 10, -106, '1. Pythagoras (L constant):', { size: 18, weight: 800, fill: '#FFE45C' });
  T(ladG, 10, -72,  '   x² + y² = L²', { size: 22, weight: 800, fill: '#FFFFFF' });
  T(ladG, 10, -28,  '2. Differentiate w.r.t. t:', { size: 18, weight: 800, fill: '#38BDF8' });
  T(ladG, 10, 6,    '   2x(dx/dt) + 2y(dy/dt) = 0', { size: 18.5, weight: 800, fill: '#FFFFFF', font: FB });
  T(ladG, 10, 38,   '   ⇒  x(dx/dt) + y(dy/dt) = 0', { size: 19, weight: 800, fill: '#56D69B', font: FB });
  T(ladG, 10, 82,   '• Top slides down  ⇒  dy/dt < 0 ↓', { size: 17.5, weight: 800, fill: '#FCA5A5', font: FB });
  T(ladG, 10, 112,  '• Base glides right ⇒  dx/dt > 0 →', { size: 17.5, weight: 800, fill: '#56D69B', font: FB });

  T(ladG, 0, 174, 'Because L is constant, d(L²)/dt = 0 — opposite signs balance the equation!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('imp2') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('rr1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('cone1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('lad1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(imp1G, at('imp1') + 0.05, end('imp1') + 0.25, 780, 385);
  d.pop(imp2Steps, at('imp2') + 0.05, end('imp2') + 0.25, 780, 385);
  d.pop(rrG, at('rr1') + 0.05, end('rr1') + 0.25, 785, 385);
  d.pop(coneG, at('cone1') + 0.05, end('cone1') + 0.25, 780, 385);
  d.pop(ladG, at('lad1') + 0.05, end('lad1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('imp1') && t <= end('imp1') + 0.3) {
      const f = clamp((t - at('imp1')) / Math.max(1, end('imp1') - at('imp1')));
      op(radL, clamp(f * 4));
      op(cirTan, clamp((f - 0.22) * 4));
      const vp = clamp((f - 0.55) * 4) * (0.55 + 0.45 * wave(t, 1.0));
      op(vtL, vp); op(vtR, vp);
    }
    if (t >= at('imp2') && t <= end('imp2') + 0.3) {
      const f = clamp((t - at('imp2')) / Math.max(1, end('imp2') - at('imp2')));
      imp2Steps.step(1 + f * 4.2);
    }
    if (t >= at('rr1') && t <= end('rr1') + 0.3) {
      const f = clamp((t - at('rr1')) / Math.max(1, end('rr1') - at('rr1')));
      dedsEls.forEach((el, i) => op(el, clamp(f * 5 - i * 0.85)));
    }
    if (t >= at('cone1') && t <= end('cone1') + 0.3) {
      const f = clamp((t - at('cone1')) / Math.max(1, end('cone1') - at('cone1')));
      const hVal = lerp(1.5, 4.0, ease(clamp(f * 1.15)));
      const frac = hVal / 6.0;
      const wy = 114 - frac * 228;
      const wrx = frac * 102;
      attr(waterPoly, 'points', `-200,114 ${(-200 - wrx).toFixed(1)},${wy.toFixed(1)} ${(-200 + wrx).toFixed(1)},${wy.toFixed(1)}`);
      attr(waterTop, 'cy', wy); attr(waterTop, 'rx', Math.max(4, wrx)); attr(waterTop, 'ry', Math.max(2, frac * 16));
      setText(hLbl, `h = ${hVal.toFixed(1)} m · r = ${(hVal / 2).toFixed(1)} m`);
      cSteps.forEach((el, i) => op(el, clamp(f * 6.5 - i * 0.9)));
    }
    if (t >= at('lad1')) {
      const f = clamp((t - at('lad1')) / Math.max(1, end('lad1') - at('lad1')));
      const L = 196;
      const dx = lerp(74, 174, ease(clamp(f * 1.05)));
      const dy = Math.sqrt(Math.max(100, L * L - dx * dx));
      const xB = -278 + dx, yT = 92 - dy;
      attr(ladLine, 'x1', -278); attr(ladLine, 'y1', yT); attr(ladLine, 'x2', xB); attr(ladLine, 'y2', 92);
      attr(ladTop, 'cy', yT); attr(ladBot, 'cx', xB);
      attr(ladMid, 'x', (-278 + xB) / 2 + 10); attr(ladMid, 'y', (yT + 92) / 2 - 8);
    }
  };
});
