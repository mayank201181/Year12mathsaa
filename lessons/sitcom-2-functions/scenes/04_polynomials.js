/* Scene 4: 2D Polynomials, Vieta & oblique [HL].
   Polynomial Division, Remainder & Factor Theorems + Ax+B trap, Complex Conjugate Root Theorem,
   Vieta's Formulas with animated alternating Minus-Plus-Minus-Plus badges, Worked cubic (a=3, b=-18, sum -3/2, prod 9),
   Linear-over-quadratic crossing HA y=0, SHOWPIECE Animated Oblique Asymptote & Forbidden Range Gap plot,
   and Worked (x^2-3x+6)/(x-1) oblique + Discriminant Range Method (y <= -5 or y >= 3). */
scene('polynomials', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler');

  // 1. Remainder & Factor Theorems ('rem1')
  const cRem = ibmaaCard(d.fg,
    '**[HL] DIVISION, REMAINDER & FACTOR THEOREMS:**\n• **P(x) = D(x) Q(x) + R(x)** with **deg(R) < deg(D)**\n• **Remainder Theorem:** dividing by **(ax − b)** leaves **P(b/a)**\n• **Factor Theorem:** **(ax − b)** is a factor iff **P(b/a) = 0**\n• **TRAP:** Dividing by quadratic **(x − r₁)(x − r₂)** leaves linear **Ax + B**!',
    { w: 715, size: 22, tab: 'HL · REMAINDER & FACTOR', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#FFE45C' });

  // 2. Complex Conjugate Root Theorem ('conj1')
  const cConj = ibmaaCard(d.fg,
    '**[HL] COMPLEX CONJUGATE ROOT THEOREM:**\n• If **P(x)** has **real coefficients** and **z = p + qi** (**q ≠ 0**) is a root,\n  then its conjugate **p − qi** is ALSO a root!\n• Pair directly into the real quadratic factor:\n  **(x − (p + qi))(x − (p − qi)) = x² − 2px + (p² + q²)**',
    { w: 715, size: 22, tab: 'HL · CONJUGATE PAIRS', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  // 3. Vieta's Formulas + Alternating Sign Badges ('vie1')
  const vieG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, vieG);
  T(vieG, 0, -168, "[HL] VIETA'S FORMULAS: aₙxⁿ + a_(n−1)xⁿ⁻¹ + … + a₀ = 0", { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -315, y: -136, width: 300, height: 84, rx: 14, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, vieG);
  T(vieG, -165, -104, 'SUM OF ROOTS', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(vieG, -165, -68, '−a_(n−1) / aₙ', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: 15, y: -136, width: 300, height: 84, rx: 14, fill: 'rgba(167,139,250,0.18)', stroke: '#A78BFA', 'stroke-width': 2.5 }, vieG);
  T(vieG, 165, -104, 'PRODUCT OF ROOTS', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(vieG, 165, -68, '(−1)ⁿ · a₀ / aₙ', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  T(vieG, 0, -16, 'HOOK: MINUS · PLUS · MINUS · PLUS  (WATCH MISSING 0 POWERS!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const signBadges = [
    ['n = 2 (QUAD)', 'Prod: +c/a', '#56D69B'],
    ['n = 3 (CUBIC)', 'Prod: −d/a', '#FF6B6B'],
    ['n = 4 (QUARTIC)', 'Prod: +e/a', '#56D69B'],
  ].map(([deg, prod, col], i) => {
    const g = G(vieG); tr(g, -218 + i * 218, 62);
    E('rect', { x: -98, y: -44, width: 196, height: 88, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -10, deg, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 24, prod, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });

  T(vieG, 0, 152, 'Cubic ax³ + bx² + cx + d = 0:   Σα = −b/a,   Σαβ = c/a,   αβγ = −d/a', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(vieG, 0, 184, 'Symmetric identity:  α² + β² + γ² = (Σα)² − 2Σαβ', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. Worked Cubic Factor/Remainder + Vieta ('vie2')
  const vieEx = ibmaaSteps(d.fg, '[HL] CUBIC: P(x) = 2x³ + ax² − 5x + b', [
    ['P(2) = 0', '16 + 4a − 10 + b = 0  →  **4a + b = −6**'],
    ['P(−1)=−12', '−2 + a + 5 + b = −12  →  **a + b = −15**'],
    ['SOLVE', '3a = 9 → **a = 3**, **b = −18** (2x³+3x²−5x−18)'],
    ['VIETA', 'Sum = **−3/2** · Prod = (−1)³(−18)/2 = **+9** ✓'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 5. Linear over Quadratic Crossing HA ('loq1')
  const cLoq = ibmaaCard(d.fg,
    '**[HL] LINEAR OVER QUADRATIC: (ax + b)/(cx² + dx + e)**\n• Degree top < degree bottom  →  **HA is ALWAYS y = 0**\n• **0, 1, or 2 vertical asymptotes** from denominator discriminant\n• **MYTH BUSTED:** Curves **CAN cross** their horizontal asymptote!\n  Example: **(x − 2)/(x² + 1)** crosses **y = 0** right at **x = 2**!',
    { w: 715, size: 22, tab: 'HL · CROSSING THE HA', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  // 6. SHOWPIECE: Animated Oblique Asymptote & Forbidden Range Gap ('obl1')
  const oblG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, oblG);
  T(oblG, 0, -180, '[HL] OBLIQUE ASYMPTOTE & FORBIDDEN RANGE GAP', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-180, 15), 1 unit = 32 px
  const ox = x => -180 + x * 32, oy = y => 15 - y * 32;
  // Excluded band -2 < y < 2 for y = (x^2 - 2x + 2)/(x - 1) = x - 1 + 1/(x - 1)
  const gapBand = E('rect', { x: -328, y: oy(2), width: 326, height: oy(-2) - oy(2), fill: 'rgba(245,183,49,0.16)' }, oblG);
  E('line', { x1: -328, y1: 15, x2: -2, y2: 15, stroke: '#64748B', 'stroke-width': 2 }, oblG);
  E('line', { x1: -180, y1: -140, x2: -180, y2: 152, stroke: '#64748B', 'stroke-width': 2 }, oblG);

  // VA x = 1 -> ox(1) = -148
  const oVA = E('line', { x1: ox(1), y1: -140, x2: ox(1), y2: 152, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, oblG);
  T(oblG, ox(1) - 10, -124, 'VA: x = 1', { size: 15, weight: 800, anchor: 'end', fill: '#FCA5A5' });

  // Oblique y = x - 1: (-3.2, -4.2) -> (-282, 149) to (5.2, 4.2) -> (-14, -119)
  const oOA = E('line', { x1: ox(-3.2), y1: oy(-4.2), x2: ox(5.2), y2: oy(4.2), stroke: '#14B8A6', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, oblG);
  T(oblG, ox(2.5), oy(4.15), 'OA: y = x−1', { size: 15, weight: 800, fill: '#5EEAD4' });

  // Right branch y = x - 1 + 1/(x - 1) for x in [1.26..5.0]
  const rPts = [];
  for (let x = 1.28; x <= 4.9; x += 0.14) rPts.push([ox(x), oy(x - 1 + 1 / (x - 1))]);
  const rCurve = E('path', { d: openPath(rPts), fill: 'none', stroke: '#60A5FA', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, oblG);
  // Left branch for x in [-3.0..0.72]
  const lPts = [];
  for (let x = -3.0; x <= 0.72; x += 0.14) lPts.push([ox(x), oy(x - 1 + 1 / (x - 1))]);
  const lCurve = E('path', { d: openPath(lPts), fill: 'none', stroke: '#60A5FA', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, oblG);

  const minDot = E('circle', { cx: ox(2), cy: oy(2), r: 6, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, oblG);
  const maxDot = E('circle', { cx: ox(0), cy: oy(-2), r: 6, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, oblG);
  T(oblG, ox(2) + 10, oy(2) + 20, 'min (2, 2)', { size: 15, weight: 800, fill: '#FFE45C' });
  T(oblG, ox(0) - 98, oy(-2) - 8, 'max (0, −2)', { size: 15, weight: 800, fill: '#FFE45C' });
  T(oblG, -320, 8, 'Gap: −2<y<2', { size: 14.5, weight: 800, fill: '#FCD34D' });

  // Right-hand rules box
  E('rect', { x: 14, y: -138, width: 318, height: 292, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, oblG);
  T(oblG, 173, -102, 'DIVIDE TO REVEAL OA', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 30, y: -82, width: 286, height: 48, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2 }, oblG);
  T(oblG, 173, -50, 'f(x) = mx + k + R/(dx + e)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(oblG, 32, -4, '• **R ≠ 0:** oblique **y = mx + k**', { size: 17.5, weight: 700, fill: '#5EEAD4', boldFill: '#5EEAD4', font: FB });
  T(oblG, 32, 28, '  and VA **x = −e/d**', { size: 17, weight: 700, fill: '#FCA5A5', boldFill: '#FCA5A5', font: FB });
  T(oblG, 32, 66, '• **R = 0:** NO asymptote —', { size: 17.5, weight: 700, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(oblG, 32, 94, '  straight line + **removable hole**!', { size: 17, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(oblG, 32, 134, '• Fuel cost **C(v) = av + b + k/v**', { size: 17, weight: 700, fill: '#BAE6FD', boldFill: '#38BDF8', font: FB });

  T(oblG, 0, 192, 'Point-symmetric about the intersection of its VA and oblique asymptote!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 7. Worked Oblique + Discriminant Range Method ('obl2')
  const oblEx = ibmaaSteps(d.fg, '[HL] RANGE WITHOUT CALCULUS: f(x) = (x²−3x+6)/(x−1)', [
    ['DIVIDE', 'f(x) = **x − 2 + 4/(x − 1)** → VA **x=1**, OA **y=x−2**'],
    ['QUAD IN x', 'y(x−1) = x²−3x+6 → **x² − (3+y)x + (6+y) = 0**'],
    ['Δ_x(y) ≥ 0', '(3+y)² − 4(6+y) ≥ 0 → **y² + 2y − 15 ≥ 0**'],
    ['RANGE', '**(y + 5)(y − 3) ≥ 0** → **y ≤ −5** or **y ≥ 3** ✓'],
  ], { w: 725, stroke: IBMAA.emerald });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('conj1') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('vie1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('vie2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('loq1') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('obl1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('obl2') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(cRem, at('rem1') + 0.05, end('rem1') + 0.2, 780, 380);
  d.pop(cConj, at('conj1') + 0.05, end('conj1') + 0.2, 785, 375);
  d.pop(vieG, at('vie1') + 0.05, end('vie1') + 0.2, 780, 385);
  d.pop(vieEx, at('vie2') + 0.05, end('vie2') + 0.2, 780, 385);
  d.pop(cLoq, at('loq1') + 0.05, end('loq1') + 0.2, 785, 375);
  d.pop(oblG, at('obl1') + 0.05, end('obl1') + 0.25, 780, 385);
  d.pop(oblEx, at('obl2') + 0.05, S.D + 5, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('vie1') && t <= end('vie1') + 0.3) {
      const f = clamp((t - at('vie1')) / Math.max(1, end('vie1') - at('vie1')));
      signBadges.forEach((g, i) => op(g, clamp((f - 0.2 - i * 0.16) * 5)));
    }
    if (t >= at('vie2') && t <= end('vie2') + 0.3) {
      const f = clamp((t - at('vie2')) / Math.max(1, end('vie2') - at('vie2')));
      vieEx.step(1 + f * 4.2);
    }
    if (t >= at('obl1') && t <= end('obl1') + 0.3) {
      const f = clamp((t - at('obl1')) / Math.max(1, end('obl1') - at('obl1')));
      const pulse = 0.55 + 0.45 * wave(t, 1.2);
      op(oVA, pulse); op(oOA, pulse);
      attr(rCurve, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.1) * 2.5))).toFixed(4));
      attr(lCurve, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.22) * 2.5))).toFixed(4));
      op(gapBand, clamp((f - 0.35) * 3));
      op(minDot, clamp((f - 0.4) * 4)); op(maxDot, clamp((f - 0.4) * 4));
    }
    if (t >= at('obl2')) {
      const f = clamp((t - at('obl2')) / Math.max(1, end('obl2') - at('obl2')));
      oblEx.step(1 + f * 4.2);
    }
  };
});
