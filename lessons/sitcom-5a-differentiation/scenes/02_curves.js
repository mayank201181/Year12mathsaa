/* Scene 2: 5A Curves, concavity & inflection [SL].
   First vs Second Derivative Test compare card,
   SHOWPIECE Vertically Aligned f(x) = x^3 - 3x, f'(x) = 3x^2 - 3, f''(x) = 6x with sweeping tracer dot,
   SHOWPIECE 2 False Inflection Trap comparing x^3 vs x^4 vs -x^4 (all have y'(0)=0 and y''(0)=0!),
   Worked Cubic f(x) = x^3 - 6x^2 + 9x + 2 + epidemic inflection peak,
   Paper 1 Reading f'(x) Graph Trap + Paper 2 TI-Nspire Zero to 3 s.f. */
scene('curves', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('norm'); d.who('sigma'); d.who('dr_wong'); d.who('isha');

  // 1. First vs Second Derivative Test ('stat1')
  const cStat = ibmaaCompare(d.fg,
    { title: '1ST DERIVATIVE TEST ✓', col: '#56D69B', body: 'Always decisive around **f′(c) = 0**:\n• **+ → −** : Local **Maximum**\n• **− → +** : Local **Minimum**\n• **+ → +** or **− → −** : Stationary **Inflection**' },
    { title: '2ND DERIVATIVE SHORTCUT', col: '#FFE45C', body: 'At stationary point **f′(c) = 0**:\n• **f″(c) < 0** : Local Max (**∩**)\n• **f″(c) > 0** : Local Min (**∪**)\n• **f″(c) = 0** : **INCONCLUSIVE!**' },
    { w: 725 });

  // 2. SHOWPIECE: Stacked f / f' / f'' Alignment ('align1')
  const alG = G(d.fg);
  E('rect', { x: -355, y: -230, width: 710, height: 460, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, alG);
  T(alG, 0, -190, '[SL] ALIGNED f(x) = x³ − 3x,  f′(x) = 3x² − 3,  f″(x) = 6x', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vertical guide x coordinates: x = -1 -> -105, x = 0 -> 25, x = 1 -> 155 (scale: 130 px per unit, origin x = 25)
  const gx = xv => 25 + xv * 130;
  [[-1, '#94A3B8', 'x=−1 (Max)'], [0, '#F5B731', 'x=0 (Inflection)'], [1, '#94A3B8', 'x=1 (Min)']].forEach(([xv, col, lbl]) => {
    E('line', { x1: gx(xv), y1: -162, x2: gx(xv), y2: 196, stroke: col, 'stroke-width': 1.8, 'stroke-dasharray': '5 4', opacity: 0.7 }, alG);
    T(alG, gx(xv), -166, lbl, { size: 15, weight: 800, anchor: 'middle', fill: col });
  });

  // Three panels: y centres at -108, 12, 132 (each height 100)
  const panelBox = (cy, lbl, sub, col) => {
    E('rect', { x: -245, y: cy - 48, width: 560, height: 96, rx: 10, fill: 'rgba(255,255,255,0.05)', stroke: '#334155', 'stroke-width': 1.8 }, alG);
    E('line', { x1: -235, y1: cy, x2: 305, y2: cy, stroke: '#64748B', 'stroke-width': 1.5 }, alG);
    T(alG, -335, cy - 4, lbl, { size: 20, weight: 800, fill: col });
    T(alG, -335, cy + 18, sub, { size: 14, weight: 700, fill: '#94A3B8', font: FB });
  };
  panelBox(-108, 'f(x)', 'Curve', '#60A5FA');
  panelBox(12,   'f′(x)', 'Slope', '#38BDF8');
  panelBox(132,  'f″(x)', 'Concav.', '#F5B731');

  // Build exact curves for x in [-1.85..1.85]
  const fY  = xv => -108 - (xv * xv * xv - 3 * xv) * 16;
  const fpY = xv => 12 - (3 * xv * xv - 3) * 7.5;
  const fppY = xv => 132 - (6 * xv) * 3.8;
  const buildPath = fn => {
    let s = '';
    for (let i = 0; i <= 50; i++) {
      const xv = -1.8 + i * (3.6 / 50);
      s += (i ? 'L' : 'M') + gx(xv).toFixed(1) + ',' + clamp(fn(xv), -215, 215).toFixed(1) + ' ';
    }
    return s;
  };
  E('path', { d: buildPath(fY), fill: 'none', stroke: '#60A5FA', 'stroke-width': 4 }, alG);
  E('path', { d: buildPath(fpY), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, alG);
  E('path', { d: buildPath(fppY), fill: 'none', stroke: '#F5B731', 'stroke-width': 4 }, alG);

  // Key dots
  E('circle', { cx: gx(-1), cy: fY(-1), r: 5.5, fill: '#60A5FA' }, alG);
  E('circle', { cx: gx(0), cy: fY(0), r: 6, fill: '#F5B731' }, alG);
  E('circle', { cx: gx(1), cy: fY(1), r: 5.5, fill: '#60A5FA' }, alG);
  E('circle', { cx: gx(-1), cy: 12, r: 5, fill: '#38BDF8' }, alG);
  E('circle', { cx: gx(0), cy: fpY(0), r: 5.5, fill: '#F5B731' }, alG);
  E('circle', { cx: gx(1), cy: 12, r: 5, fill: '#38BDF8' }, alG);
  E('circle', { cx: gx(0), cy: 132, r: 6, fill: '#F5B731' }, alG);

  // Region labels
  T(alG, gx(-1.45), -4, 'f′>0 (+)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(alG, gx(0), 54, 'f′(0)=−3 (steepest!)', { size: 14, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(alG, gx(1.45), -4, 'f′>0 (+)', { size: 14, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(alG, gx(-0.95), 118, 'f″<0 Frown (∩)', { size: 15, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(alG, gx(1.0), 160, 'f″>0 Cup (∪)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Synchronized sweeping tracer bar + 3 glowing dots
  const sweepLine = E('line', { x1: gx(-1.6), y1: -158, x2: gx(-1.6), y2: 185, stroke: '#FFFFFF', 'stroke-width': 2, opacity: 0.45 }, alG);
  const tr1 = E('circle', { cx: gx(-1.6), cy: fY(-1.6), r: 7.5, fill: '#FFFFFF', stroke: '#60A5FA', 'stroke-width': 3 }, alG);
  const tr2 = E('circle', { cx: gx(-1.6), cy: fpY(-1.6), r: 7.5, fill: '#FFFFFF', stroke: '#38BDF8', 'stroke-width': 3 }, alG);
  const tr3 = E('circle', { cx: gx(-1.6), cy: fppY(-1.6), r: 7.5, fill: '#FFFFFF', stroke: '#F5B731', 'stroke-width': 3 }, alG);

  T(alG, 0, 212, 'Hook: f″ Positive = Cup (∪)  ·  f″ Negative = Frown (∩)  ·  Sign flip = Inflection!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. SHOWPIECE 2: False Inflection Trap (x^3 vs x^4 vs -x^4) ('trap1')
  const trpG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, trpG);
  T(trpG, 0, -176, '[SL] FALSE INFLECTION TRAP: ALL HAVE y′(0) = 0 AND y″(0) = 0!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const makeSub = (cx, title, col, pathD, fppTxt, verdict, ok) => {
    const g = G(trpG); tr(g, cx, -8);
    E('rect', { x: -102, y: -138, width: 204, height: 268, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.8 }, g);
    T(g, 0, -106, title, { size: 21, weight: 800, anchor: 'middle', fill: col });
    E('line', { x1: -84, y1: -10, x2: 84, y2: -10, stroke: '#64748B', 'stroke-width': 1.8 }, g);
    E('line', { x1: 0, y1: -80, x2: 0, y2: 52, stroke: '#64748B', 'stroke-width': 1.8 }, g);
    E('path', { d: pathD, fill: 'none', stroke: col, 'stroke-width': 4, 'stroke-linecap': 'round' }, g);
    E('circle', { cx: 0, cy: -10, r: 5.5, fill: '#FFFFFF', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, 76, fppTxt, { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
    E('rect', { x: -88, y: 88, width: 176, height: 32, rx: 8, fill: ok ? 'rgba(34,197,94,0.22)' : 'rgba(239,68,68,0.22)', stroke: ok ? '#56D69B' : '#FF6B6B', 'stroke-width': 1.8 }, g);
    T(g, 0, 110, verdict, { size: 15.5, weight: 800, anchor: 'middle', fill: ok ? '#56D69B' : '#FCA5A5' });
    return g;
  };
  const pX3  = makeSub(-222, 'f(x) = x³',  '#56D69B', 'M-64,44 C-28,40 -14,-10 0,-10 C14,-10 28,-60 64,-64', 'f″ = 6x (− → +)', 'INFLECTION ✓', true);
  const pX4  = makeSub(0,    'g(x) = x⁴',  '#FF6B6B', 'M-64,-66 C-42,-14 -24,-10 0,-10 C24,-10 42,-14 64,-66', 'g″ = 12x² ≥ 0', 'LOCAL MIN ✗', false);
  const pNX4 = makeSub(222,  'h(x) = −x⁴', '#F59E0B', 'M-64,46 C-42,-6 -24,-10 0,-10 C24,-10 42,-6 64,46', 'h″ = −12x² ≤ 0', 'LOCAL MAX ✗', false);

  T(trpG, 0, 166, 'MORAL: f″(c) = 0 is ONLY a candidate — ALWAYS prove f″(x) changes sign!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Worked Cubic Example ('cub1')
  const cubSteps = ibmaaSteps(d.fg, '[SL] CUBIC ANALYSIS: f(x) = x³ − 6x² + 9x + 2', [
    ['DERIVE', 'f′ = **3(x−1)(x−3)** (roots **1, 3**) · f″ = **6x − 12**'],
    ['EXTREMA', 'f″(1)=−6 → **max (1, 6)** · f″(3)=6 → **min (3, 2)**'],
    ['INFLECT', 'f″ = 0 at **x = 2** (**−b/(3a)**): flips **−→+** → **(2, 4)** ✓'],
    ['REAL USE', 'Epidemic curves: inflection = **peak daily cases**!'],
  ], { w: 735, stroke: IBMAA.sky });

  // 5. Reading a Graph of f'(x) Trap ('fprime1')
  const cFp = ibmaaCard(d.fg,
    '**PAPER 1 CLASSIC TRAP — GIVEN A GRAPH OF f′(x):**\n• Ask FIRST: **"Am I looking at f(x) or f′(x)?"**\n• **Zeros** where **f′(x)** crosses x-axis  ⇒  **Local extrema** of **f(x)**\n• **Turning points** of **f′(x)**  ⇒  **Points of inflection** of **f(x)**\n• **Paper 2 (TI-Nspire):** Graph **f′(x)** → **Analyze Graph → Zero** (**3 s.f.**)!',
    { w: 715, size: 22, tab: "READING f'(x) GRAPHS", tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('align1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('trap1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('cub1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('fprime1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'smug' } } });

  d.pop(cStat, at('stat1') + 0.05, end('stat1') + 0.25, 780, 380);
  d.pop(alG, at('align1') + 0.05, end('align1') + 0.25, 780, 385);
  d.pop(trpG, at('trap1') + 0.05, end('trap1') + 0.25, 780, 385);
  d.pop(cubSteps, at('cub1') + 0.05, end('cub1') + 0.25, 780, 385);
  d.pop(cFp, at('fprime1') + 0.05, end('fprime1') + 0.3, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('align1') && t <= end('align1') + 0.3) {
      const f = clamp((t - at('align1')) / Math.max(1, end('align1') - at('align1')));
      const xv = lerp(-1.55, 1.55, ease(f));
      const sx = gx(xv);
      attr(sweepLine, 'x1', sx); attr(sweepLine, 'x2', sx);
      attr(tr1, 'cx', sx); attr(tr1, 'cy', fY(xv));
      attr(tr2, 'cx', sx); attr(tr2, 'cy', fpY(xv));
      attr(tr3, 'cx', sx); attr(tr3, 'cy', fppY(xv));
    }
    if (t >= at('trap1') && t <= end('trap1') + 0.3) {
      const f = clamp((t - at('trap1')) / Math.max(1, end('trap1') - at('trap1')));
      op(pX3, clamp(f * 5));
      op(pX4, clamp((f - 0.14) * 5));
      op(pNX4, clamp((f - 0.28) * 5));
    }
    if (t >= at('cub1') && t <= end('cub1') + 0.3) {
      const f = clamp((t - at('cub1')) / Math.max(1, end('cub1') - at('cub1')));
      cubSteps.step(1 + f * 4.2);
    }
  };
});
