/* Scene 3: 2C Quadratics, rationals & logs [SL].
   Three quadratic faces + completing the square (-Delta/(4a)),
   SHOWPIECE 1 Animated Discriminant Parabola Family (Delta < 0, = 0, > 0) + a > 0 & k = 0 guard,
   Worked discriminant inequality (-1 < k < 7), SHOWPIECE 2 Linear Rational Asymptote Crosshairs,
   Worked (4x - 5)/(2x + 6) + Optics lens hyperbola, Term-order trap (3x+1)/(5-x) -> y = -3,
   Exponential vs Log inverse asymptotes + Newton's cooling, and Disguised quadratic 5e^(2x)-13e^x-6=0 -> ln 3. */
scene('quadratics', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. Three Quadratic Faces ('q3f')
  const qSteps = ibmaaSteps(d.fg, '[SL] THREE FACES OF f(x) = ax² + bx + c (a ≠ 0)', [
    ['STANDARD', '**ax² + bx + c** → y-int **(0, c)**, axis **x = −b/(2a)**'],
    ['VERTEX', '**a(x − h)² + k** → vertex **(h, k)** & exact range'],
    ['FACTORISED', '**a(x − p)(x − q)** → roots **p, q**, axis **(p+q)/2**'],
    ['PROOF', 'Complete square → vertex height **−Δ/(4a)**!'],
  ], { w: 720, stroke: IBMAA.accent });

  // 2. SHOWPIECE 1: Animated Discriminant Parabola Family ('disc1')
  const discG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, discG);
  T(discG, 0, -180, '[SL] DISCRIMINANT Δ = b² − 4ac (a > 0) & STRICT POSITIVITY', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left axes & axis of symmetry at x = -205, x-axis at y = 55
  E('line', { x1: -332, y1: 55, x2: -32, y2: 55, stroke: '#94A3B8', 'stroke-width': 2.5 }, discG);
  T(discG, -24, 60, 'x', { size: 17, weight: 800, fill: '#94A3B8' });
  E('line', { x1: -205, y1: -135, x2: -205, y2: 148, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, discG);
  T(discG, -205, 168, 'Axis: x = −b/(2a)', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Delta < 0 (floating above x-axis, orange)
  const pNeg = E('path', { d: 'M-298,-118 Q-205,85 -112,-118', fill: 'none', stroke: '#FB923C', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, discG);
  const lNeg = T(discG, -104, -104, 'Δ < 0 (0 roots)', { size: 15, weight: 800, fill: '#FB923C' });

  // Delta = 0 (tangent to x-axis at (-205, 55), teal)
  const pZer = E('path', { d: 'M-312,-95 Q-205,205 -98,-95', fill: 'none', stroke: '#14B8A6', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, discG);
  const dZer = E('circle', { cx: -205, cy: 55, r: 7, fill: '#14B8A6', stroke: '#FFFFFF', 'stroke-width': 2 }, discG);
  const lZer = T(discG, -96, -56, 'Δ = 0 (tangent)', { size: 15, weight: 800, fill: '#5EEAD4' });

  // Delta > 0 (crosses x-axis twice at -258 and -152, blue)
  const pPos = E('path', { d: 'M-322,-68 Q-205,292 -88,-68', fill: 'none', stroke: '#60A5FA', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, discG);
  const dPos1 = E('circle', { cx: -258, cy: 55, r: 6.5, fill: '#60A5FA', stroke: '#FFFFFF', 'stroke-width': 2 }, discG);
  const dPos2 = E('circle', { cx: -152, cy: 55, r: 6.5, fill: '#60A5FA', stroke: '#FFFFFF', 'stroke-width': 2 }, discG);
  const lPos = T(discG, -92, -10, 'Δ > 0 (2 roots)', { size: 15, weight: 800, fill: '#93C5FD' });

  // Right-hand critical exam box
  E('rect', { x: 42, y: -135, width: 290, height: 285, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, discG);
  T(discG, 187, -98, 'STRICTLY POSITIVE TRAP', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 58, y: -78, width: 258, height: 64, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 2.5 }, discG);
  T(discG, 187, -48, 'ax² + bx + c > 0  ∀x', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(discG, 187, -22, 'BOTH  a > 0  AND  Δ < 0!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(discG, 62, 22, '✗ If a < 0 & Δ < 0:', { size: 17, weight: 800, fill: '#FCA5A5', font: FB });
  T(discG, 62, 48, '  parabola is NEGATIVE!', { size: 16.5, weight: 700, fill: '#CBD5E1', font: FB });
  T(discG, 62, 86, '✓ If parameter k leads x²:', { size: 17, weight: 800, fill: '#FFE45C', font: FB });
  T(discG, 62, 114, '  ALWAYS test linear k = 0!', { size: 16.5, weight: 700, fill: '#E2E8F0', font: FB });

  // 3. Discriminant Inequality Worked Example ('disc2')
  const discEx = ibmaaSteps(d.fg, '[SL] NO REAL ROOTS: x² + (k − 1)x + (k + 2) = 0', [
    ['SET Δ < 0', '**(k − 1)² − 4(1)(k + 2) < 0**'],
    ['EXPAND', 'k² − 2k + 1 − 4k − 8 < 0  →  **k² − 6k − 7 < 0**'],
    ['FACTOR', '**(k − 7)(k + 1) < 0**  (roots −1 and 7)'],
    ['SKETCH', 'Upward parabola negative between → **−1 < k < 7**'],
  ], { w: 720, stroke: IBMAA.sky });

  // 4. SHOWPIECE 2: Linear Rational Asymptote Crosshairs ('rat1')
  const ratG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, ratG);
  T(ratG, 0, -180, '[SL] LINEAR RATIONAL HYPERBOLA: f(x) = (ax + b)/(cx + d)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-180, 48)
  E('line', { x1: -328, y1: 48, x2: -10, y2: 48, stroke: '#64748B', 'stroke-width': 2 }, ratG);
  E('line', { x1: -180, y1: -135, x2: -180, y2: 156, stroke: '#64748B', 'stroke-width': 2 }, ratG);
  // VA at x = -140, HA at y = -8
  const vaLine = E('line', { x1: -140, y1: -135, x2: -140, y2: 156, stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, ratG);
  const haLine = E('line', { x1: -328, y1: -8, x2: -10, y2: -8, stroke: '#14B8A6', 'stroke-width': 3.5, 'stroke-dasharray': '7 5' }, ratG);
  const crossDot = E('circle', { cx: -140, cy: -8, r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, ratG);
  T(ratG, -132, -118, 'VA: x = −d/c', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  T(ratG, -322, -18, 'HA: y = a/c', { size: 16.5, weight: 800, fill: '#5EEAD4' });

  // Hyperbola branches
  const br1 = E('path', { d: 'M-126,-132 Q-118,-22 -14,-15', fill: 'none', stroke: '#60A5FA', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, ratG);
  const br2 = E('path', { d: 'M-324,2 Q-162,8 -152,152', fill: 'none', stroke: '#60A5FA', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, ratG);

  // Right-hand rules
  E('rect', { x: 18, y: -135, width: 314, height: 288, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, ratG);
  T(ratG, 175, -98, 'WRITE FULL EQUATIONS!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ratG, 36, -54, '• **VA:** cx + d = 0  →  **x = −d/c**', { size: 18, weight: 700, fill: '#FCA5A5', boldFill: '#FCA5A5', font: FB });
  T(ratG, 36, -16, '  (excluded from domain)', { size: 16.5, weight: 700, fill: '#94A3B8', font: FB });
  T(ratG, 36, 24, '• **HA:** leading ratio → **y = a/c**', { size: 18, weight: 700, fill: '#5EEAD4', boldFill: '#5EEAD4', font: FB });
  T(ratG, 36, 62, '  (excluded from range)', { size: 16.5, weight: 700, fill: '#94A3B8', font: FB });
  T(ratG, 36, 102, '• **Intercepts:** (−b/a, 0), (0, b/d)', { size: 17.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(ratG, 36, 136, '• Shifted copy of **y = 1/x** (ad ≠ bc)', { size: 17, weight: 700, fill: '#BAE6FD', boldFill: '#38BDF8', font: FB });

  T(ratG, 0, 190, 'Asymptotes meet at (−d/c, a/c) — linear rational NEVER crosses its HA!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Worked (4x - 5)/(2x + 6) & Optics ('rat2')
  const cRat2 = ibmaaCard(d.fg,
    '**[SL] WORKED: f(x) = (4x − 5) / (2x + 6)**\n• **VA:** 2x + 6 = 0  →  **x = −3** (domain **x ≠ −3**)\n• Divide by **x**: **(4 − 5/x) / (2 + 6/x) → 4/2 = 2**  →  **HA: y = 2**, range **y ≠ 2**\n• **Optics:** Thin-lens **v(u) = fu/(u − f)** hits a VA right at focal point **u = f**!',
    { w: 710, size: 22, tab: 'SL · RATIONAL & OPTICS', tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  // 6. Term-Order Trap ('rat3')
  const cRat3 = ibmaaCompare(d.fg,
    { title: '✗ TERM-ORDER TRAP', col: '#FF6B6B', body: 'f(x) = **(3x + 1) / (5 − x)**\nReading first numbers gives **3/5** — **WRONG!**\n5 is the constant, NOT the x-term!' },
    { title: '✓ DESCENDING POWERS', col: '#56D69B', body: 'Rewrite as **(3x + 1) / (−x + 5)**\n• Leading x-coefficients: **3 / (−1)**\n• **HA: y = −3** ✓' },
    { w: 720 });

  // 7. Exponential vs Log Inverse Pair ('exp1')
  const cExp1 = ibmaaCompare(d.fg,
    { title: 'y = A e^(kx) + c (A > 0)', col: '#38BDF8', body: '• Domain **ℝ**, Range **y > c**\n• **HA: y = c** (equilibrium)\n• Growth **k > 0**, decay **k < 0**\n• **Cooling coffee:** T → **T_room**' },
    { title: 'y = ln(x − h) + k', col: '#56D69B', body: '• Domain **x > h**, Range **ℝ**\n• **VA: x = h** (swapped!)\n• Reflection of **eˣ** in **y = x**\n• **eˣ** HA y=0 ↔ **ln x** VA x=0' },
    { w: 720 });

  // 8. Disguised Exponential Quadratic with Rejection ('exp2')
  const expG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, expG);
  T(expG, 0, -168, '[SL] DISGUISED QUADRATIC: 5e^(2x) − 13e^x − 6 = 0', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -140, width: 630, height: 46, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, expG);
  T(expG, 0, -109, 'Sub u = e^x  (strictly u > 0):   5u² − 13u − 6 = 0   →   (5u + 2)(u − 3) = 0', { size: 18.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const bRej = G(expG); tr(bRej, -155, -2);
  E('rect', { x: -135, y: -48, width: 270, height: 96, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 3 }, bRej);
  T(bRej, 0, -8, 'u = −2/5', { size: 30, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(bRej, 0, 28, 'e^x > 0 always → REJECT!', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const expStrike = strike(expG, -274, -2, -36, '#FF6B6B');

  const bKeep = G(expG); tr(bKeep, 155, -2);
  E('rect', { x: -135, y: -48, width: 270, height: 96, rx: 14, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, bKeep);
  T(bKeep, 0, -8, 'u = 3', { size: 30, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(bKeep, 0, 28, 'e^x = 3  →  x = ln 3  ✓', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  E('rect', { x: -315, y: 82, width: 630, height: 98, rx: 14, fill: 'rgba(245,183,49,0.12)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, expG);
  T(expG, 0, 118, 'PAPER 2 TRANSCENDENTAL:  e^x = 4 − x²', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(expG, 0, 154, 'No closed form → Graph both on TI-Nspire CX → Intersection (3 s.f.)!', { size: 18, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('disc1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('disc2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rat1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('rat2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rat3') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('exp1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('exp2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(qSteps, at('q3f') + 0.05, end('q3f') + 0.2, 780, 385);
  d.pop(discG, at('disc1') + 0.05, end('disc1') + 0.25, 780, 385);
  d.pop(discEx, at('disc2') + 0.05, end('disc2') + 0.2, 780, 385);
  d.pop(ratG, at('rat1') + 0.05, end('rat1') + 0.25, 780, 385);
  d.pop(cRat2, at('rat2') + 0.05, end('rat2') + 0.2, 780, 375);
  d.pop(cRat3, at('rat3') + 0.05, end('rat3') + 0.2, 785, 380);
  d.pop(cExp1, at('exp1') + 0.05, end('exp1') + 0.2, 780, 380);
  d.pop(expG, at('exp2') + 0.05, S.D + 5, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('q3f') && t <= end('q3f') + 0.3) {
      const f = clamp((t - at('q3f')) / Math.max(1, end('q3f') - at('q3f')));
      qSteps.step(1 + f * 4.2);
    }
    if (t >= at('disc1') && t <= end('disc1') + 0.3) {
      const f = clamp((t - at('disc1')) / Math.max(1, end('disc1') - at('disc1')));
      const p1 = easeOut(clamp(f * 3.5));
      attr(pPos, 'stroke-dashoffset', (1 - p1).toFixed(4));
      op(dPos1, p1); op(dPos2, p1); op(lPos, p1);
      const p2 = easeOut(clamp((f - 0.2) * 3.5));
      attr(pZer, 'stroke-dashoffset', (1 - p2).toFixed(4));
      op(dZer, p2); op(lZer, p2);
      const p3 = easeOut(clamp((f - 0.38) * 3.5));
      attr(pNeg, 'stroke-dashoffset', (1 - p3).toFixed(4));
      op(lNeg, p3);
    }
    if (t >= at('disc2') && t <= end('disc2') + 0.3) {
      const f = clamp((t - at('disc2')) / Math.max(1, end('disc2') - at('disc2')));
      discEx.step(1 + f * 4.2);
    }
    if (t >= at('rat1') && t <= end('rat1') + 0.3) {
      const f = clamp((t - at('rat1')) / Math.max(1, end('rat1') - at('rat1')));
      const pulse = 0.55 + 0.45 * wave(t, 1.2);
      op(vaLine, pulse); op(haLine, pulse); op(crossDot, clamp(f * 4));
      attr(br1, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.12) * 2.5))).toFixed(4));
      attr(br2, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.28) * 2.5))).toFixed(4));
    }
    if (t >= at('exp2')) {
      const f = clamp((t - at('exp2')) / Math.max(1, end('exp2') - at('exp2')));
      op(bRej, clamp(f * 4)); op(bKeep, clamp(f * 4));
      expStrike.set(clamp((f - 0.32) / 0.18));
    }
  };
});
