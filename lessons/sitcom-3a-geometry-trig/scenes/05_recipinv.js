/* Scene 5: 3E Reciprocal & inverse trig [HL].
   3-Column Reciprocal Grid (seC, coSec, coT) -> sec θ ≠ arccos θ Alarm -> Pythagorean Division Bridge ->
   SHOWPIECE: Animated Dual Principal-Range Semicircles (arcsin/arctan [-π/2, π/2] vs arccos [0, π]) &
   Cancellation Snap (5π/6 -> π/6, -π/3 -> +π/3) -> Q2 Triangle Composite tan(arccos(-5/13)) = -12/5 ->
   arcsin(sin(4π/3)) = -π/3 & Odd/Even Inverse Symmetry. */
scene('recipinv', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. 3rd-Letter Reciprocal Trig Grid ('rec1')
  const recG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, recG);
  T(recG, 0, -168, '[HL] RECIPROCAL TRIG — HOOK: 3RD LETTER (seC, coSec, coT)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rCols = [
    { x: -218, name: 'SECANT',   hook: 'seC',   eq: 'sec θ = 1 / cos θ',   rng: '(−∞,−1] ∪ [1,∞)', va: 'cos θ = 0', col: '#38BDF8' },
    { x: 0,    name: 'COSECANT', hook: 'coSec', eq: 'csc θ = 1 / sin θ',   rng: '(−∞,−1] ∪ [1,∞)', va: 'sin θ = 0', col: '#A78BFA' },
    { x: 218,  name: 'COTANGENT',hook: 'coT',   eq: 'cot θ = cos θ / sin θ', rng: 'ℝ  (period π)',  va: 'sin θ = 0', col: '#56D69B' },
  ].map(c => {
    const g = G(recG); tr(g, c.x, 12);
    E('rect', { x: -102, y: -138, width: 204, height: 274, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: c.col, 'stroke-width': 3 }, g);
    T(g, 0, -100, c.name, { size: 17.5, weight: 800, anchor: 'middle', fill: c.col });
    E('rect', { x: -64, y: -82, width: 128, height: 44, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2 }, g);
    T(g, 0, -52, c.hook, { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(g, 0, 2, c.eq, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 54, 'Range:', { size: 15.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    T(g, 0, 80, c.rng, { size: 16.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });
    T(g, 0, 118, 'VAs: ' + c.va, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
    return g;
  });
  T(recG, 0, 184, 'Each reciprocal pair has EXACTLY ONE "co-"!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Reciprocal vs Inverse Alarm ('rec2')
  const cAlarm = ibmaaCompare(d.fg,
    { title: '✗ sec θ ≠ arccos θ', col: '#FF6B6B', body: '• **sec θ = (cos θ)⁻¹ = 1 / cos θ**\n• It is the **RECIPROCAL** function\n• Range: **(−∞, −1] ∪ [1, ∞)**\n• NEVER call it inverse cosine!' },
    { title: '✓ arccos θ = cos⁻¹(θ)', col: '#56D69B', body: '• **arccos x** undoes **cos**\n• It is the **INVERSE** function\n• Domain **[−1, 1]**, range **[0, π]**\n• Different notation, different job!' },
    { w: 720 });

  // 3. Reciprocal Pythagorean Identities ('pyth1')
  const pythG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, pythG);
  T(pythG, 0, -168, '[HL] PYTHAGOREAN VARIANTS (AHL 3.9)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -220, y: -136, width: 440, height: 64, rx: 14, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3 }, pythG);
  T(pythG, 0, -94, 'sin²θ + cos²θ = 1', { size: 27, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  arrow(pythG, -100, -70, -172, -6, { color: '#56D69B', width: 4, head: 13 });
  arrow(pythG, 100, -70, 172, -6, { color: '#A78BFA', width: 4, head: 13 });
  T(pythG, -196, -40, '÷ cos²θ', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pythG, 196, -40, '÷ sin²θ', { size: 19, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  const pyL = G(pythG);
  E('rect', { x: -326, y: 2, width: 306, height: 112, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, pyL);
  T(pyL, -173, 48, '1 + tan²θ = sec²θ', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pyL, -173, 90, 'so sec²θ − 1 = tan²θ ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const pyR = G(pythG);
  E('rect', { x: 20, y: 2, width: 306, height: 112, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, pyR);
  T(pyR, 173, 48, '1 + cot²θ = csc²θ', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pyR, 173, 90, 'so csc²θ − 1 = cot²θ ✓', { size: 18, weight: 800, anchor: 'middle', fill: '#C4B5FD', font: FB });
  T(pythG, 0, 168, 'Trap: NEVER write sec²θ − 1 = cot²θ — keep tan with sec, cot with csc!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. SHOWPIECE: Animated Dual Principal-Range Semicircles ('inv1' & 'inv2')
  const invG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, invG);
  T(invG, 0, -178, '[HL] PRINCIPAL RANGES — MEMORISE (NOT IN FORMULA BOOKLET!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: arcsin & arctan right semicircle centred at (-175, -8), R = 84
  E('line', { x1: -280, y1: -8, x2: -70, y2: -8, stroke: '#64748B', 'stroke-width': 1.8 }, invG);
  E('line', { x1: -175, y1: -112, x2: -175, y2: 96, stroke: '#64748B', 'stroke-width': 1.8 }, invG);
  E('circle', { cx: -175, cy: -8, r: 84, fill: 'none', stroke: '#334155', 'stroke-width': 2.5 }, invG);
  const arcRight = E('path', { d: 'M-175,-92 A84,84 0 0 1 -175,76', fill: 'none', stroke: '#60A5FA', 'stroke-width': 6, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, invG);
  E('circle', { cx: -175, cy: -92, r: 5.5, fill: '#60A5FA' }, invG);
  E('circle', { cx: -175, cy: 76, r: 5.5, fill: '#60A5FA' }, invG);
  T(invG, -175, -124, 'arcsin x  &  arctan x', { size: 19, weight: 800, anchor: 'middle', fill: '#93C5FD' });
  T(invG, -158, -96, '+π/2', { size: 16, weight: 800, fill: '#93C5FD' });
  T(invG, -158, 92, '−π/2', { size: 16, weight: 800, fill: '#93C5FD' });
  const qLbls = G(invG);
  T(qLbls, -118, -36, 'Q1 (+)', { size: 15, weight: 800, fill: '#56D69B' });
  T(qLbls, -118, 30, 'Q4 (−)', { size: 15, weight: 800, fill: '#FB923C' });
  T(qLbls, 198, -42, 'Q1 (+)', { size: 15, weight: 800, fill: '#56D69B' });
  T(qLbls, 118, -42, 'Q2 (−)', { size: 15, weight: 800, fill: '#FB923C' });

  // Snap animation on left during inv2: 5π/6 (-175 - 72.7, -50) -> π/6 (-175 + 72.7, -50)
  const snapL = G(invG);
  E('circle', { cx: -247.7, cy: -50, r: 6.5, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, snapL);
  T(snapL, -274, -64, '5π/6', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  arrow(snapL, -238, -50, -112, -50, { color: '#FFE45C', width: 3, head: 10 });
  E('circle', { cx: -102.3, cy: -50, r: 7.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, snapL);
  T(snapL, -74, -56, 'π/6 ✓', { size: 16, weight: 800, fill: '#56D69B' });

  // Divider
  E('line', { x1: 0, y1: -140, x2: 0, y2: 102, stroke: '#334155', 'stroke-width': 2 }, invG);

  // Right panel: arccos top semicircle centred at (+175, -8), R = 84
  E('line', { x1: 70, y1: -8, x2: 280, y2: -8, stroke: '#64748B', 'stroke-width': 1.8 }, invG);
  E('line', { x1: 175, y1: -112, x2: 175, y2: 96, stroke: '#64748B', 'stroke-width': 1.8 }, invG);
  E('circle', { cx: 175, cy: -8, r: 84, fill: 'none', stroke: '#334155', 'stroke-width': 2.5 }, invG);
  const arcTop = E('path', { d: 'M259,-8 A84,84 0 0 0 91,-8', fill: 'none', stroke: '#14B8A6', 'stroke-width': 6, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, invG);
  E('circle', { cx: 259, cy: -8, r: 5.5, fill: '#14B8A6' }, invG);
  E('circle', { cx: 91, cy: -8, r: 5.5, fill: '#14B8A6' }, invG);
  T(invG, 175, -124, 'arccos x', { size: 19, weight: 800, anchor: 'middle', fill: '#5EEAD4' });
  T(invG, 274, -4, '0', { size: 16.5, weight: 800, fill: '#5EEAD4' });
  T(invG, 74, -4, 'π', { size: 16.5, weight: 800, fill: '#5EEAD4' });

  // Snap animation on right during inv2: -π/3 (175 + 42, -8 + 72.7) = (217, 64.7) -> +π/3 (217, -80.7)
  const snapR = G(invG);
  E('circle', { cx: 217, cy: 64.7, r: 6.5, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, snapR);
  T(snapR, 250, 74, '−π/3', { size: 15.5, weight: 800, fill: '#FCA5A5' });
  arrow(snapR, 217, 54, 217, -70, { color: '#FFE45C', width: 3, head: 10 });
  E('circle', { cx: 217, cy: -80.7, r: 7.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, snapR);
  T(snapR, 254, -82, '+π/3 ✓', { size: 16, weight: 800, fill: '#56D69B' });

  // Bottom bar switches between inv1 (domain/range summary) and inv2 (cancellation alarm!)
  const invFoot1 = G(invG);
  E('rect', { x: -326, y: 114, width: 652, height: 84, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, invFoot1);
  T(invFoot1, 0, 148, 'arcsin: [−1,1] → [−π/2, π/2]   ·   arccos: [−1,1] → [0, π]', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(invFoot1, 0, 180, 'arctan: ℝ → (−π/2, π/2)  with horizontal asymptotes y = ±π/2', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const invFoot2 = G(invG);
  E('rect', { x: -326, y: 114, width: 652, height: 84, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, invFoot2);
  T(invFoot2, 0, 148, '✗  arcsin(sin 5π/6) ≠ 5π/6   →   ✓  arcsin(½) = π/6!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(invFoot2, 0, 180, '✗  arccos(cos(−π/3)) ≠ −π/3   →   ✓  arccos(½) = +π/3!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. Q2 Composite Triangle: tan(arccos(-5/13)) ('comp1')
  const triG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.emerald, 'stroke-width': 4 }, triG);
  T(triG, 0, -170, '[HL] WORKED COMPOSITE: tan(arccos(−5/13))', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Q2 axes & 5-12-13 triangle: origin (-110, 96), left (-210, 96) [adj = -5], top (-210, -84) [opp = +12]
  E('line', { x1: -310, y1: 96, x2: -40, y2: 96, stroke: '#64748B', 'stroke-width': 2 }, triG);
  E('line', { x1: -110, y1: -120, x2: -110, y2: 126, stroke: '#64748B', 'stroke-width': 2 }, triG);
  E('polygon', { points: '-110,96 -210,96 -210,-84', fill: 'rgba(86,214,155,0.2)', stroke: '#56D69B', 'stroke-width': 3.5 }, triG);
  E('rect', { x: -210, y: 80, width: 16, height: 16, fill: 'none', stroke: '#56D69B', 'stroke-width': 2 }, triG);
  T(triG, -160, 122, 'adj = −5', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(triG, -264, 10, 'opp = +12', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(triG, -138, -8, '13', { size: 20, weight: 800, fill: '#FFE45C' });
  T(triG, -166, -104, 'Quadrant II', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right: steps
  E('rect', { x: -20, y: -130, width: 350, height: 286, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, triG);
  T(triG, 0, -90, '1. Let **α = arccos(−5/13)**', { size: 18.5, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(triG, 0, -48, '2. Range **[0, π]** & **cos α < 0** ⇒ **Q2**!', { size: 18, weight: 700, fill: '#CBD5E1', boldFill: '#38BDF8', font: FB });
  T(triG, 0, -6, '3. In Q2, sine is positive:', { size: 17.5, weight: 700, fill: '#CBD5E1', font: FB });
  T(triG, 18, 26, '**sin α = +√(1 − 25/169) = 12/13**', { size: 18, weight: 800, fill: '#56D69B', boldFill: '#56D69B', font: FB });
  E('rect', { x: 0, y: 58, width: 310, height: 76, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, triG);
  T(triG, 155, 88, 'tan α = (12/13) / (−5/13)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(triG, 155, 120, '= −12 / 5  ✓', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(triG, 0, 190, 'Always name the angle α, lock its quadrant from principal range, then sketch!', { size: 16, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. Second Composite & Inverse Symmetry ('comp2')
  const c2Steps = ibmaaSteps(d.fg, '[HL] arcsin(sin(4π/3)) & NEGATIVE-INPUT SYMMETRY', [
    ['INSIDE', 'Evaluate inside first:  **sin(4π/3) = −√3/2**'],
    ['SNAP', 'Unique angle in **[−π/2, π/2]** is **−π/3**  (NOT 4π/3!)'],
    ['ODD', '**arcsin(−x) = −arcsin x**   ·   **arctan(−x) = −arctan x**'],
    ['ARCCOS', '**arccos(−x) = π − arccos x**  (NOT odd!)'],
  ], { w: 720, stroke: IBMAA.sky });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('rec2') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('pyth1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('inv1') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('inv2') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('comp1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('comp2') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(recG, at('rec1') + 0.05, end('rec1') + 0.2, 780, 380);
  d.pop(cAlarm, at('rec2') + 0.05, end('rec2') + 0.2, 785, 380);
  d.pop(pythG, at('pyth1') + 0.05, end('pyth1') + 0.2, 780, 380);
  d.pop(invG, at('inv1') + 0.05, end('inv2') + 0.2, 780, 385);
  d.pop(triG, at('comp1') + 0.05, end('comp1') + 0.2, 780, 380);
  d.pop(c2Steps, at('comp2') + 0.05, S.D + 5, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('rec1') && t <= end('rec1') + 0.3) {
      const f = clamp((t - at('rec1')) / Math.max(1, end('rec1') - at('rec1')));
      rCols.forEach((g, i) => op(g, clamp((f - i * 0.22) * 5)));
    }
    if (t >= at('pyth1') && t <= end('pyth1') + 0.3) {
      const f = clamp((t - at('pyth1')) / Math.max(1, end('pyth1') - at('pyth1')));
      op(pyL, clamp((f - 0.15) * 4));
      op(pyR, clamp((f - 0.45) * 4));
    }
    if (t >= at('inv1') && t <= end('inv2') + 0.3) {
      const in2 = t >= at('inv2') - 0.05;
      const p1 = clamp((t - at('inv1')) / Math.max(1, end('inv1') - at('inv1')));
      attr(arcRight, 'stroke-dashoffset', (1 - (in2 ? 1 : easeOut(clamp(p1 * 2.2)))).toFixed(4));
      attr(arcTop, 'stroke-dashoffset', (1 - (in2 ? 1 : easeOut(clamp((p1 - 0.25) * 2.2)))).toFixed(4));
      op(invFoot1, in2 ? 0 : 1);
      op(invFoot2, in2 ? 1 : 0);
      op(qLbls, in2 ? 0.18 : 1);
      const p2 = in2 ? clamp((t - at('inv2')) / Math.max(1, end('inv2') - at('inv2'))) : 0;
      op(snapL, in2 ? clamp(p2 * 4) : 0);
      op(snapR, in2 ? clamp((p2 - 0.32) * 4) : 0);
    }
    if (t >= at('comp2') && t <= S.D + 5) {
      const f = clamp((t - at('comp2')) / Math.max(1, end('comp2') - at('comp2')));
      c2Steps.step(1 + f * 4.2);
    }
  };
});
