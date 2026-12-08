/* Scene 2: 1A Exponents, logs & proofs [SL].
   Rational exponents (root first: 27^(2/3)=9),
   SHOWPIECE Animated Mirror Reflection of y = a^x across y = x into y = log_a(x) with B-E-A,
   Core log laws table + pitfall warnings, Change of base worked example (log_4 x + log_2 x = 9 -> x = 64),
   Exponential equations toolkit (same base, ln, hidden quadratic, TI-Nspire 3 s.f.),
   Log equation worked example with animated domain rejection (x = -7 crossed out -> x = 5),
   Deductive proof rules (LHS -> RHS only), and Consecutive Odd Squares proof (8n^2 + 2). */
scene('logs', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('euler');

  // 1. Rational Exponents ('exp1')
  const cExp = ibmaaCard(d.fg,
    '**[SL] RATIONAL EXPONENTS (a > 0):**\n• **a⁰ = 1**   ·   **a⁻ⁿ = 1 / aⁿ**   ·   **a^(p/q) = (q√a)ᵖ**\n• **ROOT FIRST:** **27^(2/3) = (³√27)² = 3² = 9**!\n✗  NEVER split roots across sums: **(a + b)^(1/2) ≠ a^(1/2) + b^(1/2)**!',
    { w: 705, size: 22.5, tab: 'SL · RATIONAL INDICES', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated y = a^x <-> y = log_a(x) Reflection across y = x ('def1')
  const refG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, refG);
  T(refG, 0, -180, 'EXPONENTIAL & LOGARITHM — INVERSE REFLECTION ACROSS y = x', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-185, 55)
  E('line', { x1: -325, y1: 55, x2: -15, y2: 55, stroke: '#64748B', 'stroke-width': 2.5 }, refG);
  E('line', { x1: -185, y1: -145, x2: -185, y2: 150, stroke: '#64748B', 'stroke-width': 2.5 }, refG);
  const asymX = E('line', { x1: -185, y1: -145, x2: -185, y2: 150, stroke: '#FF6B6B', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, refG);
  // Mirror line y = x
  const mirLine = E('line', { x1: -285, y1: 155, x2: -15, y2: -115, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, refG);
  T(refG, -35, -118, 'y = x', { size: 17, weight: 800, fill: '#CBD5E1' });

  // Curve y = a^x (blue) passing through (-185, 19) = (0, 1)
  const expCurve = E('path', {
    d: 'M-315,49 C-260,46 -220,38 -185,19 C-152,-2 -128,-46 -104,-138',
    fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, refG);
  const ptExp = E('circle', { cx: -185, cy: 19, r: 6.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, refG);
  const lblExp = T(refG, -236, 12, '(0, 1)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(refG, -100, -122, 'y = aˣ', { size: 19, weight: 800, fill: '#38BDF8' });

  // Curve y = log_a(x) (teal) passing through (-149, 55) = (1, 0)
  const logCurve = E('path', {
    d: 'M-178,148 C-173,104 -164,74 -149,55 C-126,28 -84,4 -16,-18',
    fill: 'none', stroke: '#14B8A6', 'stroke-width': 4.5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, refG);
  const ptLog = E('circle', { cx: -149, cy: 55, r: 6.5, fill: '#14B8A6', stroke: '#FFFFFF', 'stroke-width': 2 }, refG);
  const lblLog = T(refG, -138, 82, '(1, 0)', { size: 17, weight: 800, anchor: 'start', fill: '#56D69B' });
  T(refG, -88, -22, 'y = logₐ(x)', { size: 19, weight: 800, fill: '#56D69B' });
  T(refG, -252, 138, 'Asymptote x = 0', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Right-hand B-E-A & domain box
  E('rect', { x: 14, y: -135, width: 318, height: 280, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, refG);
  T(refG, 173, -98, 'HOOK: B-E-A', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: 34, y: -80, width: 278, height: 50, rx: 10, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2 }, refG);
  T(refG, 173, -47, 'aʸ = x   ⇔   y = logₐ(x)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(refG, 173, -2, 'Base stays Base, Exponent Alone', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(refG, 36, 36, '• Base:  a > 0  and  a ≠ 1', { size: 18, weight: 700, fill: '#56D69B', font: FB });
  T(refG, 36, 68, '• Domain:  x > 0  strictly!', { size: 18, weight: 700, fill: '#56D69B', font: FB });
  T(refG, 36, 100, '• log(x) = log₁₀,  ln(x) = logₑ', { size: 18, weight: 700, fill: '#CBD5E1', font: FB });
  T(refG, 36, 130, '• Decibels & radioactive half-life', { size: 17, weight: 700, fill: '#FFE45C', font: FB });

  T(refG, 0, 188, 'Domain & range swap: aˣ > 0  forces  logₐ(x) defined ONLY for x > 0!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Log Laws Steps ('laws1')
  const lawSteps = ibmaaSteps(d.fg, '[SL] LAWS OF LOGARITHMS (x, y > 0) & PITFALLS', [
    ['PRODUCT', '**logₐ(xy) = logₐ x + logₐ y**  (NOT log(x+y)!)'],
    ['QUOTIENT', '**logₐ(x/y) = logₐ x − logₐ y**  (NOT log x ÷ log y!)'],
    ['POWER', '**logₐ(xᵏ) = k logₐ x**  (k on argument only)'],
    ['IDENTITY', '**logₐ a = 1**,  **logₐ 1 = 0**,  **a^(logₐ x) = x**'],
  ], { w: 730, stroke: IBMAA.accent });

  // 4. Change of Base Worked Example ('cob1')
  const cobSteps = ibmaaSteps(d.fg, '[SL] CHANGE OF BASE: log₄(x) + log₂(x) = 9', [
    ['FORMULA', '**logₐ(x) = ln(x)/ln(a)** · log_(aᵏ) x = (1/k)logₐ x'],
    ['REWRITE', '4 = 2²  →  log₄(x) = **log₂(x)/log₂(4) = ½ log₂(x)**'],
    ['COMBINE', '(1/2) log₂(x) + log₂(x) = **(3/2) log₂(x) = 9**'],
    ['SOLVE', 'log₂(x) = 6  →  **x = 2⁶ = 64**  (valid: 64 > 0 ✓)'],
  ], { w: 720, stroke: IBMAA.sky });

  // 5. Exponential Equations Toolkit ('eqexp')
  const cEqExp = ibmaaCard(d.fg,
    '**[SL] SOLVING EXPONENTIAL EQUATIONS:**\n• **Same base:** **8ˣ = 4ˣ⁺¹** → **2³ˣ = 2²ˣ⁺²** → **x = 2**\n• **Unlike bases (Paper 1):** Take **ln** both sides, group **x**\n• **Hidden quadratic:** **2²ˣ − 5(2ˣ) + 4 = 0** → sub **u = 2ˣ > 0**\n• **Paper 2 (TI-Nspire CX):** Graph Intersection → **3 s.f.**!',
    { w: 710, size: 22, tab: 'SL · EXPONENTIAL TOOLKIT', tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  // 6. Log Equation with Extraneous Root Rejection ('eqlog')
  const eqG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, eqG);
  T(eqG, 0, -168, '[SL] LOG EQUATION + DOMAIN CHECK: log₂(x+3) + log₂(x−1) = 5', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -315, y: -140, width: 630, height: 46, rx: 10, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, eqG);
  T(eqG, 0, -109, 'STEP 1 · DOMAIN FIRST:  x + 3 > 0  AND  x − 1 > 0   →   x > 1', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const eqS2 = T(eqG, 0, -52, 'Product law:  log₂((x + 3)(x − 1)) = 5   →   (x + 3)(x − 1) = 2⁵ = 32', { size: 20, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  const eqS3 = T(eqG, 0, -6, 'Expand:  x² + 2x − 3 = 32   →   x² + 2x − 35 = 0   →   (x + 7)(x − 5) = 0', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Two candidate boxes
  const boxKeep = G(eqG); tr(boxKeep, -155, 86);
  E('rect', { x: -135, y: -44, width: 270, height: 88, rx: 14, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, boxKeep);
  T(boxKeep, 0, -6, 'x = 5', { size: 32, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(boxKeep, 0, 28, '5 > 1  →  KEEP! ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const boxRej = G(eqG); tr(boxRej, 155, 86);
  E('rect', { x: -135, y: -44, width: 270, height: 88, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 3 }, boxRej);
  T(boxRej, 0, -6, 'x = −7', { size: 32, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(boxRej, 0, 28, 'Fails x > 1  →  REJECT!', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const rejStrike = strike(eqG, 36, 86, 274, '#FF6B6B');

  T(eqG, 0, 178, 'Product (−4)(−8) = +32 hides two NEGATIVE log arguments — ALWAYS check!', { size: 18, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Deductive Proof Rules ('prf1')
  const cPrf1 = ibmaaCompare(d.fg,
    { title: '✗ NEVER DO THIS', col: '#FF6B6B', body: '• Working BOTH sides as if LHS = RHS is already true!\n• Testing **n = 1, 2, 3, 4** and claiming it works for all **n**!' },
    { title: '✓ DEDUCTIVE PROOF', col: '#56D69B', body: '• Start strictly from **ONE side** (LHS → RHS)\n• Define general **n ∈ ℤ** (e.g. odd = **2n ± 1**)\n• **Factor out** the target divisor!' },
    { w: 720 });

  // 8. Consecutive Odd Squares Proof ('prf2')
  const prfSteps = ibmaaSteps(d.fg, '[SL] DEDUCTIVE PROOF: TWO CONSECUTIVE ODD SQUARES', [
    ['DEFINE', 'Let **n ∈ ℤ**; consecutive odds: **(2n − 1), (2n + 1)**'],
    ['EXPAND', '(4n² − 4n + 1) + (4n² + 4n + 1)   (±4n cancel!)'],
    ['COLLECT', 'Sum of squares = **8n² + 2**'],
    ['CONCLUDE', 'n² ∈ ℤ → 8n² is mult. of 8 → **2 more than 8k** ✓'],
  ], { w: 720, stroke: IBMAA.emerald });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('def1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('laws1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('cob1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('eqexp') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('eqlog') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('prf1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('prf2') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(cExp, at('exp1') + 0.05, end('exp1') + 0.2, 780, 375);
  d.pop(refG, at('def1') + 0.05, end('def1') + 0.25, 780, 385);
  d.pop(lawSteps, at('laws1') + 0.05, end('laws1') + 0.2, 780, 385);
  d.pop(cobSteps, at('cob1') + 0.05, end('cob1') + 0.2, 780, 385);
  d.pop(cEqExp, at('eqexp') + 0.05, end('eqexp') + 0.2, 785, 375);
  d.pop(eqG, at('eqlog') + 0.05, end('eqlog') + 0.25, 780, 385);
  d.pop(cPrf1, at('prf1') + 0.05, end('prf1') + 0.2, 785, 380);
  d.pop(prfSteps, at('prf2') + 0.05, end('prf2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('def1') && t <= end('def1') + 0.3) {
      const f = clamp((t - at('def1')) / Math.max(1, end('def1') - at('def1')));
      attr(expCurve, 'stroke-dashoffset', (1 - easeOut(clamp(f * 3))).toFixed(4));
      op(ptExp, clamp(f * 4)); op(lblExp, clamp(f * 4));
      op(mirLine, clamp((f - 0.15) * 4));
      const lp = easeOut(clamp((f - 0.25) / 0.35));
      attr(logCurve, 'stroke-dashoffset', (1 - lp).toFixed(4));
      op(ptLog, lp); op(lblLog, lp);
      op(asymX, 0.45 + 0.55 * wave(t, 1.1));
    }
    if (t >= at('laws1') && t <= end('laws1') + 0.3) {
      const f = clamp((t - at('laws1')) / Math.max(1, end('laws1') - at('laws1')));
      lawSteps.step(1 + f * 4.2);
    }
    if (t >= at('cob1') && t <= end('cob1') + 0.3) {
      const f = clamp((t - at('cob1')) / Math.max(1, end('cob1') - at('cob1')));
      cobSteps.step(1 + f * 4.2);
    }
    if (t >= at('eqlog') && t <= end('eqlog') + 0.3) {
      const f = clamp((t - at('eqlog')) / Math.max(1, end('eqlog') - at('eqlog')));
      op(eqS2, clamp(f * 4));
      op(eqS3, clamp((f - 0.22) * 4));
      op(boxKeep, clamp((f - 0.45) * 4));
      op(boxRej, clamp((f - 0.45) * 4));
      rejStrike.set(clamp((f - 0.68) / 0.18));
    }
    if (t >= at('prf2')) {
      const f = clamp((t - at('prf2')) / Math.max(1, end('prf2') - at('prf2')));
      prfSteps.step(1 + f * 4.2);
    }
  };
});
