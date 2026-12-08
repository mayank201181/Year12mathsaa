/* Scene 1: 5A Limits, rules & tangents [SL].
   SHOWPIECE Animated Secant-to-Tangent convergence on s(t) = 5t^2 (20 + 5h -> 20 m/s),
   Standard SL derivatives + RADIANS ONLY lock,
   Chain/Product/Quotient with animated growing-rectangle area A = uv & Lo-D-Hi hook,
   Product + Chain worked example f(x) = x^2 e^(3x-1),
   Quotient rule worked example y = (3x-2)/(x^2+1),
   Animated Tangent & Perpendicular Normal on y = ln(2x-3) at (2, 0) + never-leave-x-in-slope trap. */
scene('rules', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('sigma'); d.who('dr_wong'); d.who('euler'); d.who('isha');

  // 1. SHOWPIECE: Animated Secant Collapsing to Tangent ('lim1')
  const limG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, limG);
  T(limG, 0, -182, '[SL] INFORMAL LIMIT: SECANT CHORD → TANGENT LINE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate box on left: x in [-320..-10], y in [-145..135]
  E('rect', { x: -328, y: -150, width: 326, height: 292, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, limG);
  // Axes inside left box: origin at (-295, 110)
  E('line', { x1: -310, y1: 110, x2: -18, y2: 110, stroke: '#64748B', 'stroke-width': 2.2 }, limG);
  E('line', { x1: -295, y1: 126, x2: -295, y2: -134, stroke: '#64748B', 'stroke-width': 2.2 }, limG);
  T(limG, -22, 102, 't', { size: 17, weight: 800, anchor: 'end', fill: '#94A3B8' });
  T(limG, -284, -124, 's(t) = 5t²', { size: 17, weight: 800, fill: '#38BDF8' });

  // Parabola s(t) = 5t^2 mapped: t in [0..3.4] -> x = -295 + t*78, y = 110 - 5*t*t*3.7
  const pX = tv => -295 + tv * 78;
  const pY = tv => 110 - 5 * tv * tv * 3.7;
  let curveD = '';
  for (let i = 0; i <= 34; i++) {
    const tv = i * 0.1;
    curveD += (i ? 'L' : 'M') + pX(tv).toFixed(1) + ',' + pY(tv).toFixed(1) + ' ';
  }
  E('path', { d: curveD, fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, limG);

  // True tangent at t = 2: slope in math = 20; in pixels dx = 78*dt, dy = -20*3.7*dt = -74*dt
  const px0 = pX(2), py0 = pY(2);
  E('line', { x1: px0 - 95, y1: py0 + 90.1, x2: px0 + 115, y2: py0 - 109.1, stroke: '#56D69B', 'stroke-width': 3.5, opacity: 0.45 }, limG);
  // Animated secant chord
  const secLine = E('line', { x1: px0 - 70, y1: py0 + 70, x2: px0 + 120, y2: py0 - 140, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '8 5' }, limG);
  // Point P(2, 20) fixed, Q(2+h) moving
  E('circle', { cx: px0, cy: py0, r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, limG);
  T(limG, px0 - 12, py0 - 14, 'P(2, 20)', { size: 16, weight: 800, anchor: 'end', fill: '#56D69B' });
  const qDot = E('circle', { cx: pX(3.2), cy: pY(3.2), r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, limG);
  const qLbl = T(limG, pX(3.2) - 10, pY(3.2) - 10, 'Q(2+h)', { size: 16, weight: 800, anchor: 'end', fill: '#FFE45C' });

  // Right algebra readout box
  E('rect', { x: 14, y: -150, width: 318, height: 292, rx: 14, fill: 'rgba(56,189,248,0.09)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, limG);
  T(limG, 173, -114, 'DRONE HEIGHT: s(t) = 5t²', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(limG, 173, -78, 'Avg speed = (5(2+h)² − 20) / h', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(limG, 173, -44, '= (20h + 5h²) / h  =  20 + 5h', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 34, y: -18, width: 278, height: 68, rx: 12, fill: 'rgba(15,23,42,0.85)', stroke: '#56D69B', 'stroke-width': 2.5 }, limG);
  const hRead = T(limG, 173, 12, 'h = 1.20', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const vRead = T(limG, 173, 40, '20 + 5h = 26.0 m s⁻¹', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(limG, 173, 84, 'h = 0 directly → 0/0 (indeterminate)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(limG, 173, 114, 'Limit as h → 0 locks onto 20 m s⁻¹!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(limG, 0, 186, 'Derivative f′(x) = limiting gradient of the secant chord as h → 0', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. Standard SL Derivatives + Radians Lock ('std1')
  const stdG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, stdG);
  T(stdG, 0, -176, '[SL] STANDARD DERIVATIVES  ·  RADIANS MANDATORY!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const stdRows = [
    ['POWER', 'd/dx (xⁿ) = n xⁿ⁻¹   (rewrite √x = x^(1/2), 1/x² = x⁻²)'],
    ['EXP & LOG', 'd/dx (eˣ) = eˣ     ·     d/dx (ln x) = 1/x   (x > 0)'],
    ['TRIG (RAD)', 'd/dx (sin x) = cos x     ·     d/dx (cos x) = −sin x'],
    ['LINEARITY', 'd/dx [a f + b g] = a f′ + b g′   ·   d/dx (const) = 0'],
  ];
  const stdEls = stdRows.map(([k, v], i) => {
    const r = G(stdG); tr(r, 0, -112 + i * 64);
    E('rect', { x: -325, y: -24, width: 138, height: 46, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2 }, r);
    T(r, -256, 7, k, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, -170, 7, v, { size: 20, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });
  E('rect', { x: -325, y: 132, width: 650, height: 60, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, stdG);
  T(stdG, 0, 169, 'In degrees, d/dx(sin x°) = (π/180) cos((π/180)x) — keep RAD ON!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. Chain, Product & Quotient Rules + Rectangle Strip Visual ('cpq1')
  const cpqG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, cpqG);
  T(cpqG, 0, -182, '[SL] CHAIN, PRODUCT & QUOTIENT RULES', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Growing rectangle A = u*v
  E('rect', { x: -328, y: -145, width: 222, height: 270, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#475569', 'stroke-width': 2 }, cpqG);
  T(cpqG, -217, -114, 'Why (uv)′ ≠ u′v′', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Base rectangle u x v
  E('rect', { x: -302, y: -56, width: 122, height: 112, fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2.5 }, cpqG);
  T(cpqG, -241, 6, 'A = u · v', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const stripR = E('rect', { x: -180, y: -56, width: 34, height: 112, fill: 'rgba(86,214,155,0.38)', stroke: '#56D69B', 'stroke-width': 2 }, cpqG);
  const stripT = E('rect', { x: -302, y: -90, width: 122, height: 34, fill: 'rgba(245,183,49,0.38)', stroke: '#FFE45C', 'stroke-width': 2 }, cpqG);
  const corner = E('rect', { x: -180, y: -90, width: 34, height: 34, fill: 'rgba(239,68,68,0.4)', stroke: '#FF6B6B', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, cpqG);
  T(cpqG, -241, -67, 'u dv', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(cpqG, -163, 4, 'v du', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(cpqG, -217, 84, '2 thin strips + du·dv→0', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(cpqG, -217, 108, '→ dA/dx = u′v + uv′', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: 3 rule boxes
  const rBox = (y, tag, col, eq, sub) => {
    const g = G(cpqG); tr(g, 112, y);
    E('rect', { x: -206, y: -44, width: 422, height: 84, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, -188, -14, tag, { size: 17, weight: 800, fill: col });
    T(g, -188, 13, eq, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(g, -188, 33, sub, { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });
    return g;
  };
  const bChain = rBox(-98, 'CHAIN RULE (nested f(g(x)))', '#38BDF8', 'dy/dx = f′(g(x)) · g′(x)', 'Outer shell untouched inside × inner derivative!');
  const bProd  = rBox(-4,  'PRODUCT RULE (u · v)', '#56D69B', 'd/dx (uv) = u′v + uv′', 'ALWAYS two terms — NEVER write u′v′!');
  const bQuot  = rBox(90,  'QUOTIENT RULE (u / v)', '#FFE45C', 'd/dx (u/v) = (v u′ − u v′) / v²', 'Put unchanged v FIRST so minus never flips!');

  E('rect', { x: -328, y: 148, width: 656, height: 50, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, cpqG);
  T(cpqG, 0, 180, 'HOOK: "Lo-D-Hi minus Hi-D-Lo, square the bottom and away we go!"', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Worked Example 1: Product + Chain ('ex1')
  const ex1Steps = ibmaaSteps(d.fg, '[SL] PRODUCT + CHAIN: f(x) = x² e^(3x − 1)', [
    ['IDENTIFY', 'u = **x²** (u′ = 2x)  ·  v = **e^(3x−1)** (v′ = **3e^(3x−1)**)'],
    ['PRODUCT', 'f′(x) = **2x e^(3x−1) + 3x² e^(3x−1)**  (inner ×3!)'],
    ['FACTOR', 'Pull out e^(3x−1): **f′(x) = x(2 + 3x) e^(3x−1)**'],
    ['AT x=1/3', '3(1/3)−1 = 0 → e⁰ = 1 → **f′(1/3) = (1/3)(3)(1) = 1** ✓'],
  ], { w: 730, stroke: IBMAA.sky });

  // 5. Worked Example 2: Quotient Rule ('ex2')
  const ex2Steps = ibmaaSteps(d.fg, '[SL] QUOTIENT RULE: y = (3x − 2) / (x² + 1)', [
    ['SET u, v', 'u = **3x − 2** (u′ = 3)  ·  v = **x² + 1** (v′ = 2x)'],
    ['LO-D-HI', 'dy/dx = **(3(x² + 1) − (3x − 2)(2x)) / (x² + 1)²**'],
    ['NUMERATOR', '3x² + 3 − (6x² − 4x) = **−3x² + 4x + 3**'],
    ['AT x = 1', '(−3 + 4 + 3) / 4 = **1**  (split 1-term bottoms!)'],
  ], { w: 735, stroke: IBMAA.accent });

  // 6. Tangent & Normal Diagram + Never-Leave-x-in-Slope Trap ('tan1')
  const tanG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.rose, 'stroke-width': 4 }, tanG);
  T(tanG, 0, -182, '[SL] TANGENT & NORMAL: y = ln(2x − 3) AT x = 2', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left mini-plot: curve y = ln(2x-3), tangent slope 2, normal slope -1/2 at P(2, 0)
  E('rect', { x: -328, y: -148, width: 292, height: 268, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, tanG);
  // P(2,0) at (-182, 16)
  E('line', { x1: -312, y1: 16, x2: -48, y2: 16, stroke: '#64748B', 'stroke-width': 2 }, tanG);
  E('line', { x1: -272, y1: 106, x2: -272, y2: -130, stroke: '#64748B', 'stroke-width': 2 }, tanG);
  // ln(2x-3) curve passing through (-182, 16)
  E('path', { d: 'M-218,108 Q-204,48 -182,16 Q-135,-38 -56,-68', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3.5 }, tanG);
  // Tangent m_T = 2 -> in pixels slope -2: through (-182, 16): (-222, 96) to (-122, -104)
  const tanLine = E('line', { x1: -222, y1: 96, x2: -122, y2: -104, stroke: '#38BDF8', 'stroke-width': 4 }, tanG);
  // Normal m_N = -1/2 -> in pixels slope +0.5: through (-182, 16): (-302, -44) to (-62, 76)
  const normLine = E('line', { x1: -302, y1: -44, x2: -62, y2: 76, stroke: '#F06A8A', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, tanG);
  // Right-angle marker at P(-182, 16)
  E('path', { d: 'M-175,2 L-161,9 L-168,23', fill: 'none', stroke: '#FFE45C', 'stroke-width': 2.5 }, tanG);
  E('circle', { cx: -182, cy: 16, r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, tanG);
  T(tanG, -172, 42, 'P(2, 0)', { size: 16, weight: 800, fill: '#FFE45C' });
  T(tanG, -118, -96, 'm_T = 2', { size: 16, weight: 800, fill: '#38BDF8' });
  T(tanG, -298, -54, 'm_N = −½', { size: 16, weight: 800, fill: '#F06A8A' });
  T(tanG, -182, 108, '90° · Optics mirrors!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right steps
  E('rect', { x: -20, y: -148, width: 350, height: 268, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, tanG);
  T(tanG, -6, -116, '1. Point:  y₀ = ln(4 − 3) = 0  →  (2, 0)', { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(tanG, -6, -80,  '2. Derivative:  dy/dx = 2 / (2x − 3)', { size: 16.5, weight: 700, fill: '#BAE6FD', font: FB });
  T(tanG, -6, -44,  '3. Tangent (m_T = 2):  y = 2x − 4', { size: 17.5, weight: 800, fill: '#38BDF8', font: FB });
  T(tanG, -6, -8,   '4. Normal (m_N = −½):  y = −(1/2)x + 1', { size: 17.5, weight: 800, fill: '#F06A8A', font: FB });
  T(tanG, -6, 28,   '• Check: m_T · m_N = 2(−1/2) = −1 ✓', { size: 16, weight: 700, fill: '#56D69B', font: FB });
  T(tanG, -6, 62,   '• Horizontal (m_T = 0) → vertical x = x₀', { size: 15.5, weight: 700, fill: '#CBD5E1', font: FB });
  T(tanG, -6, 96,   '• Plug x₀ into f′(x) FIRST — numeric m_T!', { size: 15.5, weight: 800, fill: '#FFE45C', font: FB });

  // Bottom trap bar
  E('rect', { x: -328, y: 138, width: 658, height: 60, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, tanG);
  T(tanG, 0, 175, '✗ y − 8 = 3x²(x − 2)   →   ✓ Plug x = 2 first: m_T = 12 → y = 12x − 16!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  d.shot(0, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('std1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('cpq1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ex2') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'neutral' } } })
    .shot(at('tan1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(limG, at('lim1') + 0.05, end('lim1') + 0.25, 780, 385);
  d.pop(stdG, at('std1') + 0.05, end('std1') + 0.25, 780, 385);
  d.pop(cpqG, at('cpq1') + 0.05, end('cpq1') + 0.25, 780, 385);
  d.pop(ex1Steps, at('ex1') + 0.05, end('ex1') + 0.25, 780, 385);
  d.pop(ex2Steps, at('ex2') + 0.05, end('ex2') + 0.25, 780, 385);
  d.pop(tanG, at('tan1') + 0.05, end('tan1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('lim1') && t <= end('lim1') + 0.3) {
      const f = clamp((t - at('lim1')) / Math.max(1, end('lim1') - at('lim1')));
      const hv = lerp(1.2, 0.04, ease(clamp(f * 1.15)));
      const qx = pX(2 + hv), qy = pY(2 + hv);
      attr(qDot, 'cx', qx); attr(qDot, 'cy', qy);
      attr(qLbl, 'x', qx - 10); attr(qLbl, 'y', qy - 10);
      const dx = qx - px0, dy = qy - py0, len = Math.hypot(dx, dy) || 1;
      attr(secLine, 'x1', px0 - (dx / len) * 95); attr(secLine, 'y1', py0 - (dy / len) * 95);
      attr(secLine, 'x2', px0 + (dx / len) * 140); attr(secLine, 'y2', py0 + (dy / len) * 140);
      setText(hRead, hv < 0.08 ? 'h → 0' : `h = ${hv.toFixed(2)}`);
      setText(vRead, hv < 0.08 ? 'Limit = 20 m s⁻¹ ✓' : `20 + 5h = ${(20 + 5 * hv).toFixed(1)} m s⁻¹`);
    }
    if (t >= at('std1') && t <= end('std1') + 0.3) {
      const f = clamp((t - at('std1')) / Math.max(1, end('std1') - at('std1')));
      stdEls.forEach((el, i) => op(el, clamp(f * 6 - i * 0.9)));
    }
    if (t >= at('cpq1') && t <= end('cpq1') + 0.3) {
      const f = clamp((t - at('cpq1')) / Math.max(1, end('cpq1') - at('cpq1')));
      op(bChain, clamp(f * 5));
      op(bProd, clamp((f - 0.18) * 5));
      op(bQuot, clamp((f - 0.45) * 5));
      op(stripR, clamp((f - 0.2) * 5));
      op(stripT, clamp((f - 0.25) * 5));
      op(corner, 0.2 + 0.7 * (1 - clamp((f - 0.4) * 3)));
    }
    if (t >= at('ex1') && t <= end('ex1') + 0.3) {
      const f = clamp((t - at('ex1')) / Math.max(1, end('ex1') - at('ex1')));
      ex1Steps.step(1 + f * 4.2);
    }
    if (t >= at('ex2') && t <= end('ex2') + 0.3) {
      const f = clamp((t - at('ex2')) / Math.max(1, end('ex2') - at('ex2')));
      ex2Steps.step(1 + f * 4.2);
    }
    if (t >= at('tan1')) {
      const f = clamp((t - at('tan1')) / Math.max(1, end('tan1') - at('tan1')));
      op(tanLine, clamp(f * 4));
      op(normLine, clamp((f - 0.28) * 4));
    }
  };
});
