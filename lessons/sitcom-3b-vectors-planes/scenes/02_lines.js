/* Scene 2: 3B 3D lines & skew test [HL].
   Three forms of a 3D line (not ax+by+cz=d!), Cartesian zero/coefficient cautions + P(8,-5,17),
   SHOWPIECE: Animated 3D Cuboid with Skew Lines L1 (top) & L2 (bottom) + Common Perpendicular,
   Mnemonic "Two Lines, Two Letters, Three Checks", Worked Intersection L1 & L2 -> (3,1,3),
   Acute angle between skew lines, 3D Kinematics (TCAS) & Drone Collision, and Closest Approach. */
scene('lines', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. Three forms of a 3D line ('forms')
  const fSteps = ibmaaSteps(d.fg, '[HL] 3 EQUIVALENT FORMS OF A 3D LINE (NOT ax+by+cz=d!)', [
    ['VECTOR', '**r = a + λb** (λ ∈ ℝ) — NEVER omit **r =**!'],
    ['PARAMETRIC', '**x = a₁ + λb₁**,  **y = a₂ + λb₂**,  **z = a₃ + λb₃**'],
    ['CARTESIAN', '**(x − a₁)/b₁ = (y − a₂)/b₂ = (z − a₃)/b₃**'],
    ['FLEXIBLE', 'Swap **a** for any point on L; scale **b** by k ≠ 0'],
  ], { w: 730, stroke: IBMAA.accent });

  // 2. Cartesian traps + Worked Example 2A ('cart')
  const cCart = ibmaaCompare(d.fg,
    { title: 'CARTESIAN TRAPS', col: '#FF6B6B', body: '• **b₁ = 0** through (5,1,4) → write **x = 5**, never ÷ 0!\n• **(2x−4)/3 = (5−y)/2 = z**: make coeffs **+1** → dir **(3/2, −2, 1)** or **(3, −4, 2)**!' },
    { title: 'POINT ON LINE CHECK', col: '#56D69B', body: '**(x−2)/3 = (y+1)/(−2) = (z−5)/6**\nTest **P(8, −5, 17)**:\n• (8−2)/3 = **2**, (−5+1)/(−2) = **2**, (17−5)/6 = **2**\nAll equal **λ = 2** → **P ∈ L ✓**!' },
    { w: 725 });

  // 3. SHOWPIECE: Animated 3D Cuboid with Skew Lines L1 & L2 + Common Perpendicular ('skew')
  const skG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, skG);
  T(skG, 0, -182, '[HL] SKEW LINES IN 3D: NON-PARALLEL & NEVER MEET', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom parallel plane (cuboid base)
  E('polygon', { points: '-235,68 95,68 235,-2 -95,-2', fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2 }, skG);
  // Top parallel plane (cuboid lid)
  E('polygon', { points: '-235,-68 95,-68 235,-138 -95,-138', fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 2 }, skG);
  // Dashed vertical edges
  [[-235, -68, 68], [95, -68, 68], [235, -138, -2], [-95, -138, -2]].forEach(([x, y1, y2]) => {
    E('line', { x1: x, y1, x2: x, y2, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, skG);
  });

  // Line L2 on bottom plane (blue)
  const arrL2 = arrow(skG, -275, 56, 265, 12, { color: '#38BDF8', width: 5, head: 14 });
  T(skG, 218, 52, 'L₂: r = a₂ + μb₂', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Line L1 on top plane (green, different direction)
  const arrL1 = arrow(skG, -155, -130, 175, -72, { color: '#56D69B', width: 5, head: 14 });
  T(skG, 198, -148, 'L₁: r = a₁ + λb₁', { size: 17, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  // Animated red common perpendicular at x = 0 between y = -103 and y = 33
  const perpL = E('line', { x1: 0, y1: -103, x2: 0, y2: 33, stroke: '#FF6B6B', 'stroke-width': 4.5 }, skG);
  const dotTop = E('circle', { cx: 0, cy: -103, r: 6, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, skG);
  const dotBot = E('circle', { cx: 0, cy: 33, r: 6, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, skG);
  const rtTop = E('polyline', { points: '0,-87 16,-84 16,-100', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 2 }, skG);
  const rtBot = E('polyline', { points: '0,17 16,16 16,32', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 2 }, skG);
  const perpLbl = T(skG, 22, -32, 'Common ⊥ (gap d > 0)', { size: 17, weight: 800, fill: '#FCA5A5' });

  // 4-case classification chips at bottom
  const cases = [
    ['1. Coincident', '#38BDF8'],
    ['2. Parallel', '#A78BFA'],
    ['3. Intersecting', '#56D69B'],
    ['4. SKEW (3D!)', '#FFE45C'],
  ];
  const caseEls = cases.map(([txt, col], i) => {
    const cg = G(skG); tr(cg, -246 + i * 164, 152);
    E('rect', { x: -76, y: -26, width: 152, height: 52, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, cg);
    T(cg, 0, 7, txt, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    return cg;
  });

  // 4. Hook: Two Lines, Two Letters, Three Checks ('hook')
  const cHook = ibmaaCard(d.fg,
    '**MEMORY HOOK: TWO LINES, TWO LETTERS, THREE CHECKS**\n1. Compare directions **b₁, b₂** first (parallel → coincident or parallel & distinct)\n2. Non-parallel? Assign distinct **λ** and **μ** — NEVER the same letter!\n3. Solve **x** and **y**, then **ALWAYS check z**: consistent → **intersect**; contradiction → **skew**!',
    { w: 715, size: 21.5, tab: 'SIGMA CLASSIFICATION RULE', tabCol: '#6D28D9', stroke: IBMAA.gold, boldFill: '#FFE45C' });

  // 5. Worked Intersection Example 2B ('exint')
  const intSteps = ibmaaSteps(d.fg, '[HL] L₁:(1,2,0)+λ(2,−1,3)  &  L₂:(4,0,5)+μ(1,−1,2)', [
    ['DIRS', '(2,−1,3) vs (1,−1,2): **2/1 ≠ 1** → non-parallel'],
    ['X & Y EQ', '1 + 2λ = 4 + μ,  2 − λ = −μ  →  **μ = λ − 2**'],
    ['SOLVE', '1 + 2λ = 4 + (λ − 2)  →  **λ = 1**,  **μ = −1**'],
    ['Z CHECK', '3(1) = **3**,  5 + 2(−1) = **3 ✓** → **(3, 1, 3)**'],
  ], { w: 725, stroke: IBMAA.sky });

  // 6. Acute angle between skew lines ('ang')
  const cAng = ibmaaCard(d.fg,
    '**[HL] ACUTE ANGLE BETWEEN ANY TWO 3D LINES:**\n• Depends **ONLY** on direction vectors **b₁** and **b₂** (even when **skew**!):\n  **cos θ = |b₁ · b₂| / (|b₁| |b₂|)**   (use **| · |** so θ is acute!)\n• Skew lines CAN still be **perpendicular** whenever **b₁ · b₂ = 0**!',
    { w: 705, size: 22.5, tab: 'HL · LINE–LINE ANGLE', tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  // 7. 3D Constant-Velocity Kinematics & Drone Collision ('kin')
  const kinSteps = ibmaaSteps(d.fg, '[HL] 3D KINEMATICS: r(t) = r₀ + tv  (TCAS AVIATION)', [
    ['SPEED', 'Velocity vector **v**  vs  scalar **speed = |v|**'],
    ['CROSSING', 'Paths cross if **r₁(t₁) = r₂(t₂)** (t₁ ≠ t₂ OK)'],
    ['COLLIDE', 'Collision requires **EXACT same time t₁ = t₂**!'],
    ['DRONES', 'r₁(t) = r₂(t) at **t = 3 s** → point **(9, 7, 5)**'],
  ], { w: 730, stroke: IBMAA.teal });

  // 8. Closest Approach ('close')
  const cClose = ibmaaCard(d.fg,
    '**[HL] CLOSEST APPROACH BETWEEN MOVING OBJECTS:**\n• Relative displacement: **d(t) = r₂(t) − r₁(t)**\n• Fastest method — solve **orthogonality**:  **d(t) · (v₂ − v₁) = 0**!\n• Equivalently minimise quadratic **D(t)² = |d(t)|²** (skip differentiating √!)',
    { w: 710, size: 22, tab: 'FASTEST PAPER 1 & 2 METHOD', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('cart') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('skew') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('hook') - 0.05, { conf: 'sigma', cast: { sigma: { x: 240, y: 440, s: 0.98, mood: 'happy' } } })
    .shot(at('exint') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('ang') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 240, y: 455, s: 0.98, mood: 'neutral' } } })
    .shot(at('kin') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('close') - 0.05, { conf: 'sigma', cast: { sigma: { x: 240, y: 440, s: 0.98, mood: 'smug' } } });

  d.pop(fSteps, at('forms') + 0.05, end('forms') + 0.2, 780, 385);
  d.pop(cCart, at('cart') + 0.05, end('cart') + 0.2, 780, 380);
  d.pop(skG, at('skew') + 0.05, end('skew') + 0.25, 780, 385);
  d.pop(cHook, at('hook') + 0.05, end('hook') + 0.2, 785, 375);
  d.pop(intSteps, at('exint') + 0.05, end('exint') + 0.2, 780, 385);
  d.pop(cAng, at('ang') + 0.05, end('ang') + 0.2, 785, 375);
  d.pop(kinSteps, at('kin') + 0.05, end('kin') + 0.2, 780, 385);
  d.pop(cClose, at('close') + 0.05, end('close') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('forms') && t <= end('forms') + 0.3) {
      fSteps.step(1 + clamp((t - at('forms')) / Math.max(1, end('forms') - at('forms'))) * 4.2);
    }
    if (t >= at('skew') && t <= end('skew') + 0.3) {
      const f = clamp((t - at('skew')) / Math.max(1, end('skew') - at('skew')));
      arrL1.set(easeOut(clamp(f * 3.5)));
      arrL2.set(easeOut(clamp((f - 0.1) * 3.5)));
      const pp = clamp((f - 0.25) * 3.5);
      op(perpL, pp); op(dotTop, pp); op(dotBot, pp); op(rtTop, pp); op(rtBot, pp); op(perpLbl, pp);
      caseEls.forEach((ce, i) => op(ce, clamp((f - 0.38) * 10 - i * 1.1)));
    }
    if (t >= at('exint') && t <= end('exint') + 0.3) {
      intSteps.step(1 + clamp((t - at('exint')) / Math.max(1, end('exint') - at('exint'))) * 4.2);
    }
    if (t >= at('kin') && t <= end('kin') + 0.3) {
      kinSteps.step(1 + clamp((t - at('kin')) / Math.max(1, end('kin') - at('kin'))) * 4.2);
    }
  };
});
