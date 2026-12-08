/* Scene 1: 2A Lines, composites & inverses [SL].
   Straight lines (gradient, 3 forms, parallel/perpendicular), Vertical Line Test + 3 natural domain tiles,
   Composite worked example (f o g)(2) = 11/3, SHOWPIECE Animated Inverse Reflection across y = x
   with (a,b) <-> (b,a) mirror connector & SWAP & SOLVE domain/range box, Worked inverse f^-1(x) = (x+3)/(x-2),
   f^-1 vs 1/f(x) compare + f(x)=k shortcut, and Decreasing off-y=x intersections + Cryptography. */
scene('functions', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('euler'); d.who('norm');

  // 1. Straight Lines ('line1')
  const cLine = ibmaaCard(d.fg,
    '**[SL] STRAIGHT LINES:**\n• Gradient: **m = (y₂ − y₁) / (x₂ − x₁)**\n• Forms: **y = mx + c** · **y − y₁ = m(x − x₁)** · **ax + by + d = 0**\n• **Parallel:** **m₁ = m₂**   ·   **Perpendicular:** **m₁ m₂ = −1** (neither vertical)',
    { w: 710, size: 22.5, tab: 'SL · STRAIGHT LINES', tabCol: '#1D4ED8', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  // 2. Domain Restrictions ('dom1')
  const domG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, domG);
  T(domG, 0, -162, '[SL] FUNCTION (VERTICAL LINE TEST) & NATURAL DOMAINS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(domG, 0, -124, 'Every input x in the domain maps to EXACTLY ONE output y = f(x)', { size: 19, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const domCards = [
    { x: -222, title: 'DENOMINATOR ≠ 0', expr: '1 / (x − 3)', rule: 'x ≠ 3', col: '#FF6B6B' },
    { x: 0,    title: 'EVEN ROOT ≥ 0',   expr: '√(5 − x)',    rule: 'x ≤ 5', col: '#38BDF8' },
    { x: 222,  title: 'LOG ARGUMENT > 0', expr: 'ln(2x + 1)', rule: 'x > −1/2', col: '#56D69B' },
  ].map(b => {
    const g = G(domG); tr(g, b.x, 22);
    E('rect', { x: -102, y: -110, width: 204, height: 220, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: b.col, 'stroke-width': 3 }, g);
    T(g, 0, -72, b.title, { size: 16.5, weight: 800, anchor: 'middle', fill: b.col });
    T(g, 0, -8, b.expr, { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('rect', { x: -76, y: 26, width: 152, height: 48, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: b.col, 'stroke-width': 2 }, g);
    T(g, 0, 58, b.rule, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return g;
  });
  T(domG, 0, 174, 'Check domain BEFORE solving or sketching!', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Composite Worked Example ('comp1')
  const compSteps = ibmaaSteps(d.fg, '[SL] COMPOSITE: (f ∘ g)(x) = f(g(x)) — INNER FIRST!', [
    ['GIVEN', 'f(x) = **(2x + 3)/(x − 1)**,  g(x) = **3x − 2**'],
    ['CONDITION', 'Range(g) ⊆ Domain(f) · f(g(x)) ≠ g(f(x))'],
    ['STEP 1', 'Apply inner **g** first: g(2) = 3(2) − 2 = **4**'],
    ['STEP 2', 'Feed 4 into **f**: f(4) = (8 + 3)/(4 − 1) = **11/3**'],
  ], { w: 720, stroke: IBMAA.accent });

  // 4. SHOWPIECE: Animated Inverse Reflection across y = x ('inv1')
  const refG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, refG);
  T(refG, 0, -182, '[SL] INVERSE REFLECTION ACROSS y = x (ONE-TO-ONE / HLT)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-245, 118), 1 unit = 52 px
  E('line', { x1: -322, y1: 118, x2: -10, y2: 118, stroke: '#64748B', 'stroke-width': 2.5 }, refG);
  E('line', { x1: -245, y1: -145, x2: -245, y2: 158, stroke: '#64748B', 'stroke-width': 2.5 }, refG);
  T(refG, -18, 138, 'x', { size: 17, weight: 800, fill: '#94A3B8' });
  T(refG, -234, -132, 'y', { size: 17, weight: 800, fill: '#94A3B8' });

  // Mirror line y = x: (-285, 158) to (-15, -112)
  const mirLine = E('line', { x1: -285, y1: 158, x2: -15, y2: -112, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, refG);
  T(refG, -42, -116, 'y = x', { size: 17, weight: 800, fill: '#CBD5E1' });

  // f(x) = 0.45x^2 + 0.4 (x >= 0): (0,0.4)->(-245,97), (1,0.85)->(-193,74), (2,2.2)->(-141,4), (2.5,3.21)->(-115,-49), (3,4.45)->(-89,-113)
  const fCurve = E('path', {
    d: 'M-245,97 Q-178,86 -141,4 T-89,-113',
    fill: 'none', stroke: '#60A5FA', 'stroke-width': 4.5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, refG);
  // f^-1(x) swapped: (0.4,0)->(-224,118), (0.85,1)->(-201,66), (2.2,2)->(-131,14), (3.21,2.5)->(-78,-12), (4.45,3)->(-14,-38)
  const invCurve = E('path', {
    d: 'M-224,118 Q-212,52 -131,14 T-14,-38',
    fill: 'none', stroke: '#14B8A6', 'stroke-width': 4.5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, refG);

  // Mirror point connector between (a, b) = (-115, -49) and (b, a) = (-78, -12)
  const swapSeg = E('line', { x1: -115, y1: -49, x2: -78, y2: -12, stroke: '#F5B731', 'stroke-width': 2.5, 'stroke-dasharray': '4 4' }, refG);
  const ptF = E('circle', { cx: -115, cy: -49, r: 6.5, fill: '#60A5FA', stroke: '#FFFFFF', 'stroke-width': 2 }, refG);
  const ptI = E('circle', { cx: -78, cy: -12, r: 6.5, fill: '#14B8A6', stroke: '#FFFFFF', 'stroke-width': 2 }, refG);
  const lblF = T(refG, -158, -56, '(a, b)', { size: 17, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  const lblI = T(refG, -40, 2, '(b, a)', { size: 17, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(refG, -126, -122, 'y = f(x)', { size: 18, weight: 800, fill: '#60A5FA' });
  T(refG, -78, -50, 'y = f⁻¹(x)', { size: 18, weight: 800, fill: '#56D69B' });

  // Right-hand SWAP & SOLVE box
  E('rect', { x: 18, y: -138, width: 314, height: 294, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, refG);
  T(refG, 175, -102, 'HOOK: SWAP & SOLVE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 36, y: -82, width: 278, height: 48, rx: 10, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2 }, refG);
  T(refG, 175, -50, 'f(f⁻¹(x)) = f⁻¹(f(x)) = x', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(refG, 38, -2, '• Needs **Horizontal Line Test**', { size: 18, weight: 700, fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });
  T(refG, 38, 30, '  (one-to-one / injective)', { size: 17, weight: 700, fill: '#94A3B8', font: FB });
  T(refG, 38, 68, '• **Domain(f⁻¹) = Range(f)**', { size: 18.5, weight: 800, fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(refG, 38, 102, '• **Range(f⁻¹) = Domain(f)**', { size: 18.5, weight: 800, fill: '#38BDF8', boldFill: '#38BDF8', font: FB });
  T(refG, 38, 136, '• Reflects **(a, b) ↔ (b, a)**', { size: 18, weight: 700, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  T(refG, 0, 192, 'Always state the domain of f⁻¹ explicitly — it equals the range of f!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Worked Inverse Steps ('inv2')
  const invSteps = ibmaaSteps(d.fg, '[SL] FINDING f⁻¹(x): f(x) = (2x + 3)/(x − 1), x ≠ 1', [
    ['SWAP x,y', 'Write **x = (2y + 3)/(y − 1)**'],
    ['MULTIPLY', 'x(y − 1) = 2y + 3  →  **xy − x = 2y + 3**'],
    ['GROUP y', 'xy − 2y = x + 3  →  **y(x − 2) = x + 3**'],
    ['DOMAIN', '**f⁻¹(x) = (x + 3)/(x − 2)**,  domain **x ≠ 2** ✓'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 6. Inverse vs Reciprocal + Shortcut ('trap1')
  const cTrap = ibmaaCompare(d.fg,
    { title: '✗ f⁻¹(x) ≠ 1 / f(x)', col: '#FF6B6B', body: '• **f⁻¹(x)** = inverse function (undoes **f**)\n• **[f(x)]⁻¹ = 1/f(x)** = reciprocal!\n• Never mix up the two notations!' },
    { title: '✓ NUMERIC SHORTCUT', col: '#56D69B', body: 'To find **f⁻¹(k)**, just solve **f(x) = k**!\n• **h(x) = 4x − 5**: find **h⁻¹(11)**\n• **4x − 5 = 11** → **4x = 16** → **4** ✓' },
    { w: 720 });

  // 7. Off y=x & Cryptography ('deep1')
  const cDeep = ibmaaCard(d.fg,
    '**[SL] THINK DEEPER & REAL WORLD:**\n• Strictly decreasing **f(x) = −x³** meets **f⁻¹** OFF **y = x** at **(1, −1)** and **(−1, 1)**!\n• Every point on **y = x** is shared, yet decreasing curves can add symmetric pairs!\n• **Cryptography:** One-to-one functions easy forward yet hard to invert protect keys!',
    { w: 710, size: 22, tab: 'BEYOND y = x · CRYPTOGRAPHY', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('dom1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('comp1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('inv1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('inv2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('trap1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('deep1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(cLine, at('line1') + 0.05, end('line1') + 0.2, 780, 375);
  d.pop(domG, at('dom1') + 0.05, end('dom1') + 0.2, 780, 380);
  d.pop(compSteps, at('comp1') + 0.05, end('comp1') + 0.2, 780, 385);
  d.pop(refG, at('inv1') + 0.05, end('inv1') + 0.25, 780, 385);
  d.pop(invSteps, at('inv2') + 0.05, end('inv2') + 0.2, 780, 385);
  d.pop(cTrap, at('trap1') + 0.05, end('trap1') + 0.2, 785, 380);
  d.pop(cDeep, at('deep1') + 0.05, S.D + 5, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('dom1') && t <= end('dom1') + 0.3) {
      const f = clamp((t - at('dom1')) / Math.max(1, end('dom1') - at('dom1')));
      domCards.forEach((g, i) => op(g, clamp((f - 0.1 - i * 0.22) * 5)));
    }
    if (t >= at('comp1') && t <= end('comp1') + 0.3) {
      const f = clamp((t - at('comp1')) / Math.max(1, end('comp1') - at('comp1')));
      compSteps.step(1 + f * 4.2);
    }
    if (t >= at('inv1') && t <= end('inv1') + 0.3) {
      const f = clamp((t - at('inv1')) / Math.max(1, end('inv1') - at('inv1')));
      attr(fCurve, 'stroke-dashoffset', (1 - easeOut(clamp(f * 3.2))).toFixed(4));
      op(ptF, clamp(f * 4)); op(lblF, clamp(f * 4));
      op(mirLine, clamp((f - 0.15) * 4));
      const ip = easeOut(clamp((f - 0.28) / 0.34));
      attr(invCurve, 'stroke-dashoffset', (1 - ip).toFixed(4));
      op(swapSeg, clamp((f - 0.38) * 4));
      op(ptI, clamp((f - 0.42) * 4)); op(lblI, clamp((f - 0.42) * 4));
    }
    if (t >= at('inv2') && t <= end('inv2') + 0.3) {
      const f = clamp((t - at('inv2')) / Math.max(1, end('inv2') - at('inv2')));
      invSteps.step(1 + f * 4.2);
    }
  };
});
