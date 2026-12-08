/* Scene 5: 1A Partial fractions [HL].
   [HL] Why reverse fraction addition (HL binomial, calculus ln/arctan, aerospace Laplace),
   SHOWPIECE [HL] Animated P-F-T-S 3-Branch Decision Flowchart (Properness Step 0 -> 3 templates),
   [HL] Distinct Linear worked example (A=2, B=3),
   [HL] Repeated Linear worked example (#1 HL trap: A=2, B=1, C=3),
   [HL] Irreducible Quadratic worked example (A=3, B=1, C=-2),
   and [HL] Validity Intersection + 5-second Sanity Check + Telescoping Series Link. */
scene('partials', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler');

  // 1. [HL] Why Split P(x)/Q(x) ('why1')
  const whyG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, whyG);
  T(whyG, 0, -162, '[HL] PARTIAL FRACTIONS — REVERSING FRACTION ADDITION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Split animation boxes
  const combinedBox = G(whyG); tr(combinedBox, -165, -52);
  E('rect', { x: -145, y: -48, width: 290, height: 96, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 3 }, combinedBox);
  T(combinedBox, 0, -8, '(5x + 1)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('line', { x1: -110, y1: 4, x2: 110, y2: 4, stroke: '#94A3B8', 'stroke-width': 2.5 }, combinedBox);
  T(combinedBox, 0, 34, '(x − 1)(x + 2)', { size: 22, weight: 800, anchor: 'middle', fill: '#BAE6FD' });

  const splitArr = arrow(whyG, -8, -52, 48, -52, { color: IBMAA.gold, width: 5, head: 14 });

  const splitBox = G(whyG); tr(splitBox, 190, -52);
  E('rect', { x: -135, y: -48, width: 270, height: 96, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, splitBox);
  T(splitBox, 0, 8, '2/(x − 1)  +  3/(x + 2)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 3 payoff cards at bottom
  const payData = [
    ['TOPIC 1A', 'Expand via (1 + u)⁻¹\nin seconds!', '#A78BFA'],
    ['TOPIC 5B', 'Integrate cleanly to\nln|ax+b| & arctan!', '#38BDF8'],
    ['AEROSPACE', 'Split coupled Laplace\ncontrol modes!', '#F5B731'],
  ];
  payData.forEach(([hd, desc, col], i) => {
    const px = -215 + i * 215;
    E('rect', { x: px - 96, y: 36, width: 192, height: 136, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, whyG);
    T(whyG, px, 72, hd, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(whyG, px, 112, desc, { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB, lh: 24 });
  });

  // 2. SHOWPIECE: [HL] Animated P-F-T-S 3-Branch Decision Flowchart ('pfts1')
  const flowG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, flowG);
  T(flowG, 0, -182, '[HL] CHECKLIST P-F-T-S: PROPER → FACTOR → TEMPLATE → SUB', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Step 0 box
  const step0 = G(flowG);
  E('rect', { x: -320, y: -154, width: 640, height: 64, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 3 }, step0);
  T(step0, 0, -124, 'STEP 0 · CHECK PROPERNESS:  deg(numerator) < deg(denominator)!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(step0, 0, -100, 'Improper? Divide first! e.g. (2x²+3x+1)/((x−1)(x+2)) = 2 + A/(x−1) + B/(x+2)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FEF3C7', font: FB });

  // Connecting branches
  E('path', { d: 'M0,-90 L0,-66 M-218,-66 L218,-66 M-218,-66 L-218,-44 M0,-66 L0,-44 M218,-66 L218,-44', fill: 'none', stroke: '#94A3B8', 'stroke-width': 2.5 }, flowG);

  const bSpecs = [
    [-218, 'DISTINCT LINEAR', '(x − a)(x − b)', 'A/(x−a) + B/(x−b)', 'Sub x = a, x = b', '#38BDF8'],
    [0, 'REPEATED LINEAR', '(x − a)(x − b)²', 'A/(x−a) + B/(x−b)\n+ C/(x−b)²', 'Keep single power!', '#A78BFA'],
    [218, 'IRREDUCIBLE QUAD', '(x − a)(x² + c), c > 0', 'A/(x−a) +\n(Bx + C)/(x² + c)', 'Linear Bx + C!', '#56D69B'],
  ];
  const branches = bSpecs.map(([bx, hd, den, tmpl, note, col]) => {
    const bg = G(flowG); tr(bg, bx, 64);
    E('rect', { x: -100, y: -108, width: 200, height: 216, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 3 }, bg);
    T(bg, 0, -76, hd, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(bg, 0, -44, den, { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    E('line', { x1: -80, y1: -26, x2: 80, y2: -26, stroke: '#475569', 'stroke-width': 1.5 }, bg);
    T(bg, 0, 8, tmpl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', lh: 25 });
    T(bg, 0, 84, note, { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
    return bg;
  });
  T(flowG, 0, 200, 'Degrees of freedom always match: degree-n denominator → exactly n constants!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. [HL] Distinct Linear Worked Example ('dist1')
  const distSteps = ibmaaSteps(d.fg, '[HL] DISTINCT LINEAR: (5x + 1) / ((x − 1)(x + 2))', [
    ['TEMPLATE', 'Proper (deg 1 < 2)  →  **A/(x − 1) + B/(x + 2)**'],
    ['CLEAR', '5x + 1  ≡  **A(x + 2) + B(x − 1)**'],
    ['x = 1', '5(1) + 1 = 3A   →   6 = 3A   →   **A = 2**'],
    ['x = −2', '5(−2) + 1 = −3B  →  −9 = −3B  →  **B = 3**'],
  ], { w: 720, stroke: IBMAA.sky });

  // 4. [HL] Repeated Linear Worked Example ('rep1')
  const repSteps = ibmaaSteps(d.fg, '[HL] REPEATED LINEAR (#1 TRAP): (3x²−x+4)/((x+1)(x−1)²)', [
    ['TEMPLATE', '**A/(x+1) + B/(x−1) + C/(x−1)²** (keep B!)'],
    ['x = −1', '3 + 1 + 4 = A(−2)²  →  8 = 4A  →  **A = 2**'],
    ['x = 1', '3 − 1 + 4 = C(2)    →  6 = 2C  →  **C = 3**'],
    ['x² COEFF', '3 = A + B  →  3 = 2 + B  →  **B = 1**'],
  ], { w: 725, stroke: IBMAA.violet });

  // 5. [HL] Irreducible Quadratic Worked Example ('quad1')
  const quadSteps = ibmaaSteps(d.fg, '[HL] IRREDUCIBLE QUAD: (4x²−3x+8)/((x−1)(x²+2))', [
    ['TEMPLATE', 'Δ = −8 < 0  →  **A/(x − 1) + (Bx + C)/(x² + 2)**'],
    ['x = 1', '4 − 3 + 8 = 3A   →   9 = 3A   →   **A = 3**'],
    ['x² COEFF', '4 = A + B   →   4 = 3 + B   →   **B = 1**'],
    ['x = 0', '8 = 6 − C → **C = −2**  (x-check: −1−2 = −3 ✓)'],
  ], { w: 725, stroke: IBMAA.emerald });

  // 6. [HL] Sanity Check, Validity Intersection & Telescoping ('val1')
  const cVal = ibmaaCard(d.fg,
    '**[HL] THREE PARTIAL-FRACTION POWER MOVES:**\n• **5-second sanity check:** Plug **x = 0** or **x = 2** into LHS & RHS!\n• **Link to HL Binomial:** Expand each piece and take the **INTERSECTION (narrower range)** of validity intervals!\n• **Telescoping series:** **∑ 1/(k(k + 1)) = ∑(1/k − 1/(k + 1)) = 1 − 1/(n + 1)**!',
    { w: 715, size: 21.5, tab: 'HL · VERIFY & CONNECT', tabCol: '#0F766E', stroke: IBMAA.gold, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('pfts1') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('dist1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rep1') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('quad1') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('val1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(whyG, at('why1') + 0.05, end('why1') + 0.2, 780, 380);
  d.pop(flowG, at('pfts1') + 0.05, end('pfts1') + 0.25, 780, 385);
  d.pop(distSteps, at('dist1') + 0.05, end('dist1') + 0.2, 780, 385);
  d.pop(repSteps, at('rep1') + 0.05, end('rep1') + 0.2, 785, 385);
  d.pop(quadSteps, at('quad1') + 0.05, end('quad1') + 0.2, 780, 385);
  d.pop(cVal, at('val1') + 0.05, end('val1') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('why1') && t <= end('why1') + 0.3) {
      const f = clamp((t - at('why1')) / Math.max(1, end('why1') - at('why1')));
      splitArr.set(easeOut(clamp((f - 0.15) * 3)));
      op(splitBox, easeOut(clamp((f - 0.3) * 3)));
    }
    if (t >= at('pfts1') && t <= end('pfts1') + 0.3) {
      const f = clamp((t - at('pfts1')) / Math.max(1, end('pfts1') - at('pfts1')));
      branches.forEach((bg, i) => op(bg, clamp((f - 0.18) * 5 - i * 0.7)));
    }
    if (t >= at('dist1') && t <= end('dist1') + 0.3) {
      const f = clamp((t - at('dist1')) / Math.max(1, end('dist1') - at('dist1')));
      distSteps.step(1 + f * 4.2);
    }
    if (t >= at('rep1') && t <= end('rep1') + 0.3) {
      const f = clamp((t - at('rep1')) / Math.max(1, end('rep1') - at('rep1')));
      repSteps.step(1 + f * 4.2);
    }
    if (t >= at('quad1') && t <= end('quad1') + 0.3) {
      const f = clamp((t - at('quad1')) / Math.max(1, end('quad1') - at('quad1')));
      quadSteps.step(1 + f * 4.2);
    }
  };
});
