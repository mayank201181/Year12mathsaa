/* Scene 1: 3B Vectors & dot product [HL].
   SHOWPIECE 1: Animated 3D coordinate axes with Drone A & B vector triangle △OAB (Pythagoras -> dot = 0),
   Position/Displacement/Unit Vectors & Pythagorean quadruples, Collinearity & Ratio/Centroid,
   SHOWPIECE 2: Animated Dot Product Projection |v| cos theta,
   Worked Example 1A (unit vector + k = -1), Worked Example 1B(a) + vertex-B tail-to-tail trap,
   Rhombus diagonals proof, and TI-Nspire GDC + Singapore space-frame roofs. */
scene('vectors', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. SHOWPIECE 1: Animated 3D Coordinate Axes & Vector Triangle △OAB ('drone')
  const drG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, drG);
  T(drG, 0, -182, '[HL] 3D AXES & DRONE TRIANGLE △OAB  →  DOT PRODUCT', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3D Axes centred at O(-175, 62)
  E('line', { x1: -175, y1: 62, x2: -175, y2: -138, stroke: '#64748B', 'stroke-width': 2.5 }, drG); // z
  T(drG, -162, -126, 'z', { size: 18, weight: 800, fill: '#94A3B8' });
  E('line', { x1: -175, y1: 62, x2: 10, y2: 62, stroke: '#64748B', 'stroke-width': 2.5 }, drG); // y
  T(drG, 18, 68, 'y', { size: 18, weight: 800, fill: '#94A3B8' });
  E('line', { x1: -175, y1: 62, x2: -285, y2: 140, stroke: '#64748B', 'stroke-width': 2.5 }, drG); // x
  T(drG, -304, 146, 'x', { size: 18, weight: 800, fill: '#94A3B8' });
  E('circle', { cx: -175, cy: 62, r: 5, fill: '#FFFFFF' }, drG);
  T(drG, -162, 84, 'O', { size: 18, weight: 800, fill: '#FFFFFF' });

  // Vector OA to A(-252, -8), Vector OB to B(-35, -72), Displacement AB
  const vOA = arrow(drG, -175, 62, -252, -8, { color: '#38BDF8', width: 4.5, head: 13 });
  const lblA = T(drG, -278, -22, 'A(2, 2, −1)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const vOB = arrow(drG, -175, 62, -35, -72, { color: '#56D69B', width: 4.5, head: 13 });
  const lblB = T(drG, -28, -86, 'B(−2, 3, 2)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const vAB = arrow(drG, -252, -8, -35, -72, { color: '#F5B731', width: 3.8, head: 12 });
  const lblAB = T(drG, -158, -72, 'AB = (−4, 1, 3)', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rtMark = E('path', { d: 'M-191,47 L-176,33 L-161,48', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, drG);
  const rtTxt = T(drG, -158, 12, '90°!', { size: 18, weight: 800, fill: '#FFE45C' });

  // Right-side Pythagoras -> Dot Product box
  E('rect', { x: 42, y: -140, width: 292, height: 282, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, drG);
  T(drG, 188, -104, '3D PYTHAGORAS TEST', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const drR1 = T(drG, 62, -66, '|OA|² = 4 + 4 + 1 = 9', { size: 19, weight: 700, fill: '#38BDF8', font: FB });
  const drR2 = T(drG, 62, -32, '|OB|² = 4 + 9 + 4 = 17', { size: 19, weight: 700, fill: '#56D69B', font: FB });
  const drR3 = T(drG, 62, 2, '|AB|² = 16 + 1 + 9 = 26', { size: 19, weight: 700, fill: '#FFE45C', font: FB });
  const drR4 = G(drG);
  E('rect', { x: 58, y: 24, width: 260, height: 98, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, drR4);
  T(drR4, 188, 56, '9 + 17 = 26  ⇒  OA ⊥ OB!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(drR4, 188, 86, '2(−2) + 2(3) + (−1)(2)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(drR4, 188, 110, '= −4 + 6 − 2 = 0 ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  T(drG, 0, 188, 'Right-angle check collapses to one number:  a₁b₁ + a₂b₂ + a₃b₃ = 0!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. Position, Displacement, Magnitude, Unit Vector ('unit')
  const cUnit = ibmaaCard(d.fg,
    '**[HL] POSITION, DISPLACEMENT & UNIT VECTORS:**\n• **Position:** **a = OA**   ·   **Displacement:** **AB = b − a** (head − tail)\n• **Magnitude:** **|v| = √(v₁² + v₂² + v₃²)**   ·   **Unit:** **v̂ = v / |v|** (length 1)\n• **Paper 1 quadruples:** **(1,2,2)→3** · **(2,3,6)→7** · **(1,4,8)→9** · **(3,4,12)→13**',
    { w: 715, size: 22, tab: 'HL · 3D VECTOR BASICS', tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  // 3. Collinearity & Ratio Division ('collin')
  const colSteps = ibmaaSteps(d.fg, '[HL] PARALLEL, COLLINEARITY & RATIO DIVISION', [
    ['PARALLEL', '**u = kv** (k ≠ 0; same dir k > 0, opp k < 0)'],
    ['COLLINEAR', 'Show **AB = kAC** + state **common point A**!'],
    ['RATIO m:n', 'AM:MB = m:n  →  **m = (na + mb) / (m + n)**'],
    ['CENTROID', 'Midpoint **(a + b)/2** · Centroid **(a + b + c)/3**'],
  ], { w: 725, stroke: IBMAA.teal });

  // 4. SHOWPIECE 2: Animated Dot Product Projection ('dot')
  const dotG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, dotG);
  T(dotG, 0, -182, '[HL] SCALAR (DOT) PRODUCT AS SIGNED PROJECTION', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Base vector w from (-295, 42) to (18, 42)
  const wArr = arrow(dotG, -295, 42, 18, 42, { color: '#56D69B', width: 5, head: 14 });
  T(dotG, 2, 74, 'w', { size: 24, weight: 800, fill: '#56D69B' });
  // Vector v from (-295, 42) to (-125, -108)
  const vArr = arrow(dotG, -295, 42, -125, -108, { color: '#38BDF8', width: 5, head: 14 });
  T(dotG, -225, -58, 'v', { size: 24, weight: 800, fill: '#38BDF8' });
  // Animated perpendicular drop from (-125, -108) to (-125, 42)
  const dropL = E('line', { x1: -125, y1: -108, x2: -125, y2: 42, stroke: '#94A3B8', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, dotG);
  const sqDrop = E('rect', { x: -141, y: 26, width: 16, height: 16, fill: 'none', stroke: '#94A3B8', 'stroke-width': 2 }, dotG);
  // Angle theta arc
  const arcT = E('path', { d: 'M-238,42 A57,57 0 0,0 -252,-1', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5 }, dotG);
  T(dotG, -222, 16, 'θ', { size: 22, weight: 800, fill: '#FFE45C' });
  // Projection bracket
  const brkG = G(dotG);
  E('line', { x1: -295, y1: 68, x2: -125, y2: 68, stroke: '#A78BFA', 'stroke-width': 4 }, brkG);
  E('line', { x1: -295, y1: 58, x2: -295, y2: 78, stroke: '#A78BFA', 'stroke-width': 3 }, brkG);
  E('line', { x1: -125, y1: 58, x2: -125, y2: 78, stroke: '#A78BFA', 'stroke-width': 3 }, brkG);
  T(brkG, -210, 102, '|v| cos θ', { size: 21, weight: 800, anchor: 'middle', fill: '#DDD6FE' });

  // Properties box on right
  E('rect', { x: 46, y: -138, width: 286, height: 268, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, dotG);
  T(dotG, 189, -104, 'KEY PROPERTIES', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(dotG, 64, -66, '• Outputs a SCALAR (number)', { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(dotG, 64, -32, '• Self-dot:  v · v = |v|²', { size: 17.5, weight: 700, fill: '#56D69B', font: FB });
  T(dotG, 64, 2, '• v ⊥ w   ⇔   v · w = 0', { size: 17.5, weight: 700, fill: '#38BDF8', font: FB });
  T(dotG, 64, 36, '• > 0 acute · < 0 obtuse', { size: 17.5, weight: 700, fill: '#BAE6FD', font: FB });
  T(dotG, 64, 70, '• Cauchy:  |v · w| ≤ |v||w|', { size: 17.5, weight: 700, fill: '#FFE45C', font: FB });
  T(dotG, 64, 104, '✗ NO cancellation law!', { size: 17.5, weight: 800, fill: '#FCA5A5', font: FB });

  E('rect', { x: -318, y: 145, width: 636, height: 54, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, dotG);
  T(dotG, 0, 180, 'v · w = v₁w₁ + v₂w₂ + v₃w₃ = |v| |w| cos θ   (tail-to-tail!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5. Worked Example 1A ('ex1')
  const ex1Steps = ibmaaSteps(d.fg, '[HL] WORKED: A(1,−1,2), B(3,1,1), C(k,2,4)', [
    ['FIND AB', 'AB = b − a = **(2, 2, −1)**  →  |AB| = √9 = **3**'],
    ['UNIT VEC', 'u = (1/3)(2, 2, −1) = **(2/3, 2/3, −1/3)**'],
    ['FIND AC', 'AC = c − a = **(k − 1, 3, 2)**'],
    ['AB ⊥ AC', '2(k−1)+6−2 = 0  →  2k + 2 = 0  →  **k = −1**'],
  ], { w: 725, stroke: IBMAA.gold });

  // 6. Worked Example 1B(a) + Vertex B Trap ('ex2')
  const cEx2 = ibmaaCompare(d.fg,
    { title: 'WORKED ANGLE (p, q)', col: '#38BDF8', body: '**p = (1, 2, 2)**, **q = (2, −1, 2)**\n• **p · q = 2 − 2 + 4 = 4**\n• **|p| = |q| = 3**\n• **cos θ = 4/9 → θ ≈ 63.6°**' },
    { title: 'TAIL-TO-TAIL TRAP!', col: '#FF6B6B', body: 'Angle at vertex **B** of △ABC:\n✗  Do NOT use **AB** and **BC**!\n✓  Use **BA** and **BC** (both pointing **OUT** of B)!' },
    { w: 725 });

  // 7. Rhombus Diagonals Proof ('rhomb')
  const rhSteps = ibmaaSteps(d.fg, '[HL] VECTOR PROOF: RHOMBUS DIAGONALS ⊥', [
    ['SIDES', 'Let **OA = a**, **OC = c** with **|a| = |c|** (rhombus)'],
    ['DIAGONALS', '**OB = a + c**  and  **CA = a − c**'],
    ['DOT PROD', '(a + c)·(a − c) = a·a − c·c = **|a|² − |c|² = 0**'],
    ['CONCLUDE', 'Both diagonals non-zero  →  **OB ⊥ CA** ✓'],
  ], { w: 725, stroke: IBMAA.emerald });

  // 8. GDC + Singapore Architecture ('gdc')
  const cGdc = ibmaaCard(d.fg,
    '**[HL] TI-NSPIRE CX GDC & SINGAPORE SKYLINE:**\n• Calculator tools: **dotP(u, v)**, **norm(u)**, and **unitV(u)**\n• Real world: **Marina Bay Sands** & **Jewel Changi** diagrid roofs rely on 3D vector lengths and node angles!',
    { w: 705, size: 22.5, tab: 'PAPER 2 GDC · REAL WORLD', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('unit') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('collin') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('dot') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ex2') - 0.05, { conf: 'euler', cast: { euler: { x: 240, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('rhomb') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('gdc') - 0.05, { conf: 'norm', cast: { norm: { x: 240, y: 440, s: 0.98, mood: 'happy' } } });

  d.pop(drG, at('drone') + 0.05, end('drone') + 0.25, 780, 385);
  d.pop(cUnit, at('unit') + 0.05, end('unit') + 0.2, 780, 375);
  d.pop(colSteps, at('collin') + 0.05, end('collin') + 0.2, 780, 385);
  d.pop(dotG, at('dot') + 0.05, end('dot') + 0.25, 780, 385);
  d.pop(ex1Steps, at('ex1') + 0.05, end('ex1') + 0.2, 780, 385);
  d.pop(cEx2, at('ex2') + 0.05, end('ex2') + 0.2, 785, 380);
  d.pop(rhSteps, at('rhomb') + 0.05, end('rhomb') + 0.2, 780, 385);
  d.pop(cGdc, at('gdc') + 0.05, end('gdc') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('drone') && t <= end('drone') + 0.3) {
      const f = clamp((t - at('drone')) / Math.max(1, end('drone') - at('drone')));
      vOA.set(easeOut(clamp(f * 3.5))); op(lblA, clamp(f * 4));
      vOB.set(easeOut(clamp((f - 0.1) * 3.5))); op(lblB, clamp((f - 0.1) * 4));
      vAB.set(easeOut(clamp((f - 0.24) * 3.5))); op(lblAB, clamp((f - 0.24) * 4));
      op(drR1, clamp(f * 4)); op(drR2, clamp((f - 0.18) * 4)); op(drR3, clamp((f - 0.32) * 4));
      const p4 = clamp((f - 0.48) * 4);
      op(drR4, p4); op(rtMark, p4); op(rtTxt, p4);
    }
    if (t >= at('collin') && t <= end('collin') + 0.3) {
      colSteps.step(1 + clamp((t - at('collin')) / Math.max(1, end('collin') - at('collin'))) * 4.2);
    }
    if (t >= at('dot') && t <= end('dot') + 0.3) {
      const f = clamp((t - at('dot')) / Math.max(1, end('dot') - at('dot')));
      wArr.set(easeOut(clamp(f * 4)));
      vArr.set(easeOut(clamp((f - 0.1) * 4)));
      op(arcT, clamp((f - 0.2) * 4));
      const dp = clamp((f - 0.3) * 4);
      op(dropL, dp); op(sqDrop, dp); op(brkG, clamp((f - 0.45) * 4));
    }
    if (t >= at('ex1') && t <= end('ex1') + 0.3) {
      ex1Steps.step(1 + clamp((t - at('ex1')) / Math.max(1, end('ex1') - at('ex1'))) * 4.2);
    }
    if (t >= at('rhomb') && t <= end('rhomb') + 0.3) {
      rhSteps.step(1 + clamp((t - at('rhomb')) / Math.max(1, end('rhomb') - at('rhomb'))) * 4.2);
    }
  };
});
