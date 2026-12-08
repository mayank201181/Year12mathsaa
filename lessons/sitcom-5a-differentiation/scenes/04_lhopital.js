/* Scene 4: 5A First principles & L'Hôpital [HL].
   First principles definition + 4 algebra toolkits + circular-L'Hopital zero-mark warning,
   Conjugate rationalisation worked proof for sqrt(x),
   SHOWPIECE 3-panel Continuity vs Differentiability (Smooth Join, Sharp Corner |x|, Jump Break),
   Piecewise differentiability worked example (ax^2 + bx & 3x + 2 -> a = -2, b = 7),
   L'Hopital's Rule 0/0 & inf/inf gate + non-indeterminate (x^2+1)/(x+1) trap,
   Repeated L'Hopital worked example (e^(2x) - 1 - 2x)/x^2 -> 2 & 0*inf rewrite x^2 ln x. */
scene('lhopital', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('sigma'); d.who('isha'); d.who('dr_wong'); d.who('euler');

  // 1. First Principles Definition & Toolkit ('fp1')
  const fp1G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, fp1G);
  T(fp1G, 0, -182, '[HL] DIFFERENTIATION FROM FIRST PRINCIPLES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -315, y: -152, width: 630, height: 58, rx: 12, fill: 'rgba(167,139,250,0.2)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, fp1G);
  T(fp1G, 0, -114, 'f′(x) = lim_(h → 0)  (f(x + h) − f(x)) / h', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const fpRows = [
    ['POLYNOMIAL', 'Expand (x + h)ⁿ, cancel f(x), divide by h, take h → 0'],
    ['RATIONAL', 'Combine over a common denominator so h cancels cleanly'],
    ['ROOTS', 'Multiply top & bottom by conjugate √(x + h) + √x'],
    ['TRIG', 'Use sin h / h → 1  and  (cos h − 1)/h → 0  (h → 0)'],
  ];
  const fpEls = fpRows.map(([k, v], i) => {
    const r = G(fp1G); tr(r, 0, -54 + i * 48);
    E('rect', { x: -315, y: -18, width: 138, height: 36, rx: 8, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 2 }, r);
    T(r, -246, 6, k, { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
    T(r, -162, 6, v, { size: 18, weight: 700, fill: '#E2E8F0', font: FB });
    return r;
  });

  E('rect', { x: -315, y: 142, width: 630, height: 56, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, fp1G);
  T(fp1G, 0, 177, 'Keep lim_(h→0) on every line! NEVER use L′Hôpital here (0 marks)!', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. Conjugate Proof for sqrt(x) ('fp2')
  const fp2Steps = ibmaaSteps(d.fg, '[HL] FIRST PRINCIPLES: f(x) = √x  (x > 0)', [
    ['SET UP', 'f′(x) = lim_(h→0) **(√(x + h) − √x) / h**'],
    ['CONJUGATE', 'Multiply top & bottom by **(√(x + h) + √x)**'],
    ['CANCEL h', 'Cancel h: **lim_(h→0) 1 / (√(x + h) + √x)**'],
    ['LIMIT h→0', 'Sub h = 0: **1 / (√x + √x) = 1 / (2√x)** ✓'],
  ], { w: 730, stroke: IBMAA.sky });

  // 3. SHOWPIECE: 3-Panel Continuity vs Differentiability ('cont1')
  const contG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, contG);
  T(contG, 0, -182, '[HL] CONTINUITY vs DIFFERENTIABILITY AT x = a', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makePanel = (cx, title, col, drawFn, cTxt, dTxt, dCol) => {
    const g = G(contG); tr(g, cx, -4);
    E('rect', { x: -104, y: -144, width: 208, height: 278, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, 0, -112, title, { size: 19, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -86, y1: 42, x2: 86, y2: 42, stroke: '#64748B', 'stroke-width': 1.5 }, g);
    E('line', { x1: 0, y1: -88, x2: 0, y2: 52, stroke: '#94A3B8', 'stroke-width': 1.4, 'stroke-dasharray': '4 4' }, g);
    drawFn(g);
    T(g, 0, 84, cTxt, { size: 17, weight: 800, anchor: 'middle', fill: col === '#FF6B6B' ? '#FCA5A5' : '#56D69B', font: FB });
    T(g, 0, 114, dTxt, { size: 16.5, weight: 800, anchor: 'middle', fill: dCol, font: FB });
    return g;
  };
  const cp1 = makePanel(-224, '1. Smooth Join', '#56D69B', g => {
    E('path', { d: 'M-76,26 Q-36,-14 0,-22 T76,-72', fill: 'none', stroke: '#56D69B', 'stroke-width': 4 }, g);
    E('line', { x1: -48, y1: 0, x2: 48, y2: -44, stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, g);
    E('circle', { cx: 0, cy: -22, r: 6, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, g);
  }, 'Continuous ✓', 'Diff ✓ (f′₋ = f′₊)', '#56D69B');

  const cp2 = makePanel(0, '2. Sharp Corner |x|', '#F59E0B', g => {
    E('polyline', { points: '-72,-68 0,24 72,-68', fill: 'none', stroke: '#F59E0B', 'stroke-width': 4 }, g);
    E('circle', { cx: 0, cy: 24, r: 6, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, -46, 8, 'm=−1', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
    T(g, 46, 8, 'm=+1', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FDE68A' });
  }, 'Continuous ✓', 'Diff ✗ (f′₋ ≠ f′₊)', '#FCA5A5');

  const cp3 = makePanel(224, '3. Jump Break', '#FF6B6B', g => {
    E('path', { d: 'M-76,20 Q-38,4 0,0', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4 }, g);
    E('path', { d: 'M0,-52 Q38,-62 76,-76', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4 }, g);
    E('circle', { cx: 0, cy: 0, r: 5.5, fill: '#FF6B6B' }, g);
    E('circle', { cx: 0, cy: -52, r: 5.5, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 3 }, g);
  }, 'Continuous ✗', 'Differentiable ✗', '#FCA5A5');

  E('rect', { x: -328, y: 148, width: 656, height: 50, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, contG);
  T(contG, 0, 180, 'THEOREM: Differentiable ⇒ Continuous,  but  Continuous ⇏ Differentiable!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Piecewise Worked Example ('pw1')
  const pwSteps = ibmaaSteps(d.fg, '[HL] PIECEWISE JOIN AT x = 1: ax² + bx  &  3x + 2', [
    ['CONT. x=1', 'Equate values: a(1)² + b(1) = 3(1) + 2  ⇒  **a + b = 5**'],
    ['SLOPES', 'Left f′₋ = **2ax + b**  ·  Right f′₊ = **3**'],
    ['AT x = 1', 'Equate gradients: **2a + b = 3**'],
    ['SOLVE', 'Subtract (a + b = 5): **a = −2**, **b = 7** ✓'],
  ], { w: 730, stroke: IBMAA.emerald });

  // 5. L'Hopital's Rule Gate + Non-Indeterminate Trap ('lh1')
  const lh1G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, lh1G);
  T(lh1G, 0, -176, '[HL] L′HÔPITAL′S RULE: ONLY 0/0 OR ∞/∞!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -320, y: -146, width: 640, height: 68, rx: 12, fill: 'rgba(167,139,250,0.18)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, lh1G);
  T(lh1G, 0, -112, 'lim_(x→a) f(x)/g(x)  =  lim_(x→a) f′(x)/g′(x)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lh1G, 0, -86, 'Differentiate top & bottom SEPARATELY (NO quotient rule!) · Ratio f′(a)/g′(a)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#DDD6FE', font: FB });

  // Compare direct sub vs blind L'Hopital on (x^2 + 1)/(x + 1) as x -> 1
  const okBox = G(lh1G); tr(okBox, -162, 22);
  E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, okBox);
  T(okBox, 0, -34, '✓ DIRECT SUB FIRST', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(okBox, 0, 4, 'lim_(x→1) (x² + 1)/(x + 1)', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(okBox, 0, 40, '= 2 / 2 = 1  (VALID!)', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const noBox = G(lh1G); tr(noBox, 162, 22);
  E('rect', { x: -152, y: -68, width: 304, height: 136, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 3 }, noBox);
  T(noBox, 0, -34, '✗ BLIND L′HÔPITAL', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(noBox, 0, 4, 'Differentiates to 2x / 1', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(noBox, 0, 40, '→ 2  (WRONG! NOT 0/0!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const lhStrike = strike(lh1G, 28, 22, 296, '#FF6B6B');

  T(lh1G, 0, 168, 'ALWAYS state the indeterminate form (0/0 or ∞/∞) BEFORE every step!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Repeated L'Hopital + 0*inf Rewrite ('lh2')
  const lh2Steps = ibmaaSteps(d.fg, '[HL] REPEATED L′HÔPITAL & 0 · ∞ REWRITE', [
    ['CHECK 1', 'lim_(x→0) **(e^(2x) − 1 − 2x)/x²** → **0/0** (apply L′H!)'],
    ['STEP 1', 'lim_(x→0) **(2e^(2x) − 2) / (2x)** → still **0/0**!'],
    ['STEP 2', '**lim (4e^(2x))/2 = 2** ✓  ·  (1−cos x)/x² → **1/2**'],
    ['0 · ∞ TIP', 'For **x² ln x** (x→0⁺), keep **ln x** on top: **(ln x)/x⁻²**!'],
  ], { w: 740, stroke: IBMAA.gold });

  d.shot(0, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('fp2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cont1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('pw1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('lh1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('lh2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(fp1G, at('fp1') + 0.05, end('fp1') + 0.25, 780, 385);
  d.pop(fp2Steps, at('fp2') + 0.05, end('fp2') + 0.25, 780, 385);
  d.pop(contG, at('cont1') + 0.05, end('cont1') + 0.25, 780, 385);
  d.pop(pwSteps, at('pw1') + 0.05, end('pw1') + 0.25, 780, 385);
  d.pop(lh1G, at('lh1') + 0.05, end('lh1') + 0.25, 785, 385);
  d.pop(lh2Steps, at('lh2') + 0.05, end('lh2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('fp1') && t <= end('fp1') + 0.3) {
      const f = clamp((t - at('fp1')) / Math.max(1, end('fp1') - at('fp1')));
      fpEls.forEach((el, i) => op(el, clamp(f * 6 - i * 0.8)));
    }
    if (t >= at('fp2') && t <= end('fp2') + 0.3) {
      const f = clamp((t - at('fp2')) / Math.max(1, end('fp2') - at('fp2')));
      fp2Steps.step(1 + f * 4.2);
    }
    if (t >= at('cont1') && t <= end('cont1') + 0.3) {
      const f = clamp((t - at('cont1')) / Math.max(1, end('cont1') - at('cont1')));
      op(cp1, clamp(f * 5)); op(cp2, clamp((f - 0.16) * 5)); op(cp3, clamp((f - 0.32) * 5));
    }
    if (t >= at('pw1') && t <= end('pw1') + 0.3) {
      const f = clamp((t - at('pw1')) / Math.max(1, end('pw1') - at('pw1')));
      pwSteps.step(1 + f * 4.2);
    }
    if (t >= at('lh1') && t <= end('lh1') + 0.3) {
      const f = clamp((t - at('lh1')) / Math.max(1, end('lh1') - at('lh1')));
      op(okBox, clamp((f - 0.2) * 4));
      op(noBox, clamp((f - 0.35) * 4));
      lhStrike.set(clamp((f - 0.62) / 0.18));
    }
    if (t >= at('lh2')) {
      const f = clamp((t - at('lh2')) / Math.max(1, end('lh2') - at('lh2')));
      lh2Steps.step(1 + f * 4.2);
    }
  };
});
