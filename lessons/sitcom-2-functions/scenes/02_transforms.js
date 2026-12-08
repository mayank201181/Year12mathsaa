/* Scene 2: 2B Graph transformations & HO-VD [SL].
   HO-VD compare (Horizontal Opposite vs Vertical Direct), Why Backwards bx'+c=x card,
   SHOWPIECE Animated Before/After Transformation Curve for y = f(2x - 6) proving BOTH horizontal orders land 0 -> 3,
   Worked Example y = 3f(2x - 6) + 1 tracking (4, -2) -> (5, -5), IB exact wording compare, and TI-Nspire CX discipline. */
scene('transforms', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. HO-VD Compare ('hovd1')
  const cHovd = ibmaaCompare(d.fg,
    { title: 'HO · HORIZONTAL OPPOSITE', col: '#F5B731', body: '**Inside f(bx + c) reverses:**\n• **f(x − h)** → right by **h** (**x + h**)\n• **f(bx)** → stretch **1/|b|** (**x/b**)\n• **b < 0** → reflect in **y-axis**' },
    { title: 'VD · VERTICAL DIRECT', col: '#56D69B', body: '**Outside a f(x) + d is direct:**\n• **a f(x)** → stretch **|a|** (**ay**)\n• **f(x) + d** → up by **d** (**y + d**)\n• **a < 0** → reflect in **x-axis**' },
    { w: 720 });

  // 2. Why Backwards ('why1')
  const cWhyClean = ibmaaCard(d.fg,
    '**[SL] WHY HORIZONTAL TRANSFORMS ACT BACKWARDS:**\n• **y = f(bx\' + c)** asks: which new **x\'** feeds the same old input **x** into **f**?\n• Solve **bx\' + c = x**  →  **x\' = (x − c) / b**\n• Subtract **c** and divide by **b** — the EXACT inverse operations!',
    { w: 710, size: 22.5, tab: 'THE INPUT-TRACKING PROOF', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#FFE45C' });

  // 3. SHOWPIECE: Animated y = f(2x - 6) Before/After Curve + Dual Orders ('para1')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, trG);
  T(trG, 0, -180, '[SL] PARADOX: y = f(2x − 6) = f(2(x − 3)) — BOTH ORDERS WORK!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Coordinate grid: x from -1 to 7 (origin at x = -275, y = 70; 1 x-unit = 75 px, 1 y-unit = 42 px)
  const gx = x => -275 + x * 75, gy = y => 70 - y * 42;
  for (let i = 0; i <= 7; i++) {
    E('line', { x1: gx(i), y1: -125, x2: gx(i), y2: 96, stroke: 'rgba(148,163,184,0.16)', 'stroke-width': 1.5 }, trG);
    T(trG, gx(i), 116, String(i), { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  }
  E('line', { x1: -320, y1: 70, x2: 315, y2: 70, stroke: '#64748B', 'stroke-width': 2.5 }, trG);
  E('line', { x1: gx(0), y1: -135, x2: gx(0), y2: 98, stroke: '#64748B', 'stroke-width': 2.5 }, trG);
  T(trG, 322, 75, 'x', { size: 17, weight: 800, fill: '#94A3B8' });

  // Original curve y = f(x) = 3.2 - 0.8*x^2 (peak at x=0, roots at ±2, drawn x in [-0.7, 2.2])
  const origPts = [];
  for (let x = -0.5; x <= 2.1; x += 0.15) origPts.push([gx(x), gy(3.2 - 0.7 * x * x)]);
  const origPath = E('path', { d: openPath(origPts), fill: 'none', stroke: '#60A5FA', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, trG);
  const origDot = E('circle', { cx: gx(0), cy: gy(3.2), r: 7, fill: '#60A5FA', stroke: '#FFFFFF', 'stroke-width': 2 }, trG);
  T(trG, gx(0) + 10, gy(3.2) - 18, 'f(x) peak (x = 0)', { size: 15.5, weight: 800, fill: '#93C5FD' });

  // Intermediate Path 1 ghost: shifted right 6 (peak at x = 6)
  const ghostPts = [];
  for (let x = 4.2; x <= 7.0; x += 0.15) ghostPts.push([gx(x), gy(3.2 - 0.7 * (x - 6) * (x - 6))]);
  const ghostPath = E('path', { d: openPath(ghostPts), fill: 'none', stroke: '#F59E0B', 'stroke-width': 3, 'stroke-dasharray': '5 5' }, trG);
  const ghostDot = E('circle', { cx: gx(6), cy: gy(3.2), r: 6.5, fill: '#F59E0B', stroke: '#FFFFFF', 'stroke-width': 2 }, trG);
  const ghostLbl = T(trG, gx(6), gy(3.2) - 18, '+6 → x = 6', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCD34D' });

  // Final transformed curve y = f(2x - 6): peak at x = 3, width halved (x in [1.9, 4.1])
  const newPts = [];
  for (let x = 1.9; x <= 4.1; x += 0.1) {
    const u = 2 * x - 6;
    newPts.push([gx(x), gy(3.2 - 0.7 * u * u)]);
  }
  const newPath = E('path', {
    d: openPath(newPts), fill: 'none', stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, trG);
  const newDot = E('circle', { cx: gx(3), cy: gy(3.2), r: 7.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, trG);
  const newLbl = T(trG, gx(3), gy(3.2) - 20, 'f(2x−6) peak (x = 3)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Two bottom equivalence boxes
  E('rect', { x: -332, y: 136, width: 320, height: 68, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: '#F59E0B', 'stroke-width': 2 }, trG);
  T(trG, -172, 164, 'ORDER 1: Right 6, then ×1/2', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(trG, -172, 190, '0  →  0 + 6 = 6  →  6 × ½ = 3 ✓', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 12, y: 136, width: 320, height: 68, rx: 12, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2 }, trG);
  T(trG, 172, 164, 'ORDER 2: ×1/2, then Right 3', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(trG, 172, 190, '0  →  0 × ½ = 0  →  0 + 3 = 3 ✓', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Worked Example Steps ('ex1')
  const exSteps = ibmaaSteps(d.fg, '[SL] COMBINED: y = 3f(2x − 6) + 1 · TRACK (4, −2)', [
    ['FACTOR', 'Rewrite inside: **y = 3f(2(x − 3)) + 1**'],
    ['HORIZ.', 'Stretch scale factor **1/2**, then right **3**'],
    ['VERT.', 'Stretch scale factor **3**, then up **1**'],
    ['POINT', '2x\'−6=4 → **x\'=5** · y\'=3(−2)+1=**−5** → **(5, −5)**'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 5. IB Wording Compare ('ib1')
  const cIb = ibmaaCompare(d.fg,
    { title: '✗ INFORMAL (LOSES MARKS)', col: '#FF6B6B', body: '• "Squish the graph by 2"\n• "Shift it right 3 and up 1"\n• Guessing without checking a single point!' },
    { title: '✓ IB MARK-SCHEME PHRASING', col: '#56D69B', body: '• **Stretch parallel to the x-axis with scale factor 1/b**\n• **Translation by vector (h, k)**\n• Verify with one test point!' },
    { w: 720 });

  // 6. TI-Nspire CX Paper 2 Card ('gdc1')
  const cGdc = ibmaaCard(d.fg,
    '**[SL] PAPER 2 TI-NSPIRE CX GRAPHING DISCIPLINE:**\n• Open **Graphs** page → enter **f₁(x)**\n• **Menu → 6: Analyze Graph** (Zero, Min, Max, Intersection)\n• **Menu → 4: Window/Zoom** to show all turning points & asymptotes\n• **Paper sketch:** label intercepts, extrema, and dashed asymptote equations!',
    { w: 710, size: 22, tab: 'PAPER 2 · TI-NSPIRE CX', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('why1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('para1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ib1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('gdc1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(cHovd, at('hovd1') + 0.05, end('hovd1') + 0.2, 780, 380);
  d.pop(cWhyClean, at('why1') + 0.05, end('why1') + 0.2, 785, 375);
  d.pop(trG, at('para1') + 0.05, end('para1') + 0.25, 780, 385);
  d.pop(exSteps, at('ex1') + 0.05, end('ex1') + 0.2, 780, 385);
  d.pop(cIb, at('ib1') + 0.05, end('ib1') + 0.2, 785, 380);
  d.pop(cGdc, at('gdc1') + 0.05, S.D + 5, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('para1') && t <= end('para1') + 0.3) {
      const f = clamp((t - at('para1')) / Math.max(1, end('para1') - at('para1')));
      op(origPath, clamp(f * 5)); op(origDot, clamp(f * 5));
      const gp = clamp((f - 0.16) * 4);
      op(ghostPath, gp * 0.85); op(ghostDot, gp); op(ghostLbl, gp);
      const np = easeOut(clamp((f - 0.36) / 0.36));
      attr(newPath, 'stroke-dashoffset', (1 - np).toFixed(4));
      op(newDot, clamp((f - 0.5) * 4)); op(newLbl, clamp((f - 0.5) * 4));
    }
    if (t >= at('ex1') && t <= end('ex1') + 0.3) {
      const f = clamp((t - at('ex1')) / Math.max(1, end('ex1') - at('ex1')));
      exSteps.step(1 + f * 4.2);
    }
  };
});
