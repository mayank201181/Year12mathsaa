/* Scene 1: 5B Antiderivatives & u-sub [SL].
   Parallel family of curves F(x) + C pinned by boundary condition (x0, y0),
   Standard SL integral table + RADIANS lock + 1/(2x+3) inner-factor trap,
   Inspection patterns + animated u-substitution limit transform x=a,b -> u=g(a),g(b),
   Worked boundary condition f'(x) = 6x(x^2+1)^2 through (0, 5),
   SHOWPIECE Animated Riemann Sum rectangles refining (N = 4 -> 8 -> 16 -> 32) into FTC F(b) - F(a). */
scene('antideriv', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('sigma'); d.who('dr_wong'); d.who('euler'); d.who('isha');

  // 1. Vertical family of parallel curves F(x) + C ('def1')
  const defG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, defG);
  T(defG, 0, -182, '[SL] ANTIDERIVATIVES: VERTICAL FAMILY F(x) + C', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Coordinate plot of parallel parabolas y = 0.5x^2 + C
  E('rect', { x: -328, y: -150, width: 316, height: 290, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, defG);
  E('line', { x1: -312, y1: 68, x2: -28, y2: 68, stroke: '#64748B', 'stroke-width': 2 }, defG);
  E('line', { x1: -170, y1: 126, x2: -170, y2: -134, stroke: '#64748B', 'stroke-width': 2 }, defG);
  T(defG, -34, 60, 'x', { size: 16, weight: 800, anchor: 'end', fill: '#94A3B8' });
  T(defG, -162, -124, 'y', { size: 16, weight: 800, fill: '#94A3B8' });

  const famCs = [-32, 0, 32, 64];
  const famPaths = famCs.map((shift, idx) => {
    let pd = '';
    for (let i = -20; i <= 20; i++) {
      const xv = i * 0.14;
      const px = -170 + xv * 46;
      const py = 68 - (0.45 * xv * xv * 28) - shift;
      if (py >= -132 && py <= 122) pd += (pd ? 'L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1) + ' ';
    }
    const isTarget = idx === 2;
    return E('path', { d: pd, fill: 'none', stroke: isTarget ? '#56D69B' : '#38BDF8', 'stroke-width': isTarget ? 4.2 : 2.4, opacity: isTarget ? 1 : 0.45 }, defG);
  });
  // Boundary condition dot at x = 1.2 -> px = -170 + 55.2 = -114.8, py = 68 - 0.45*1.44*28 - 32 = 17.9
  const bcDot = E('circle', { cx: -114.8, cy: 17.9, r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, defG);
  const bcLbl = T(defG, -104, 12, '(x₀, y₀)', { size: 17, weight: 800, fill: '#FFE45C' });
  T(defG, -170, 124, 'Same slope f(x) at every x!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right: explanation box
  E('rect', { x: 4, y: -150, width: 326, height: 290, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, defG);
  T(defG, 167, -112, 'REVERSE DIFFERENTIATION', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(defG, 167, -72, 'F′(x) = f(x)  ⇔  ∫ f(x) dx = F(x) + C', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 24, y: -44, width: 286, height: 64, rx: 10, fill: 'rgba(15,23,42,0.8)', stroke: '#38BDF8', 'stroke-width': 2 }, defG);
  T(defG, 167, -16, 'd/dx (any constant C) = 0', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });
  T(defG, 167, 8, '→ infinitely many shifted curves!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 24, y: 38, width: 286, height: 80, rx: 10, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2 }, defG);
  T(defG, 167, 68, 'BOUNDARY CONDITION (x₀, y₀)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(defG, 167, 98, 'Pins down the ONE unique C!', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(defG, 0, 186, 'Never drop + C on an indefinite integral until a point pins it down!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Core SL Table + 1/(2x+3) Trap ('tbl1')
  const tblG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, tblG);
  T(tblG, 0, -182, '[SL] CORE INDEFINITE INTEGRALS  ·  RADIANS ONLY!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const tblRows = [
    ['POWER', '∫ xⁿ dx = xⁿ⁺¹/(n + 1) + C     (n ≠ −1)'],
    ['1 / x', '∫ (1/x) dx = ln|x| + C     (x ≠ 0 · keep |x|!)'],
    ['EXP', '∫ e^(ax+b) dx = (1/a) e^(ax+b) + C     (a ≠ 0)'],
    ['TRIG', '∫ sin(ax+b) = −(1/a)cos(ax+b)+C  ·  cos → +(1/a)sin'],
  ];
  const tblEls = tblRows.map(([k, v], i) => {
    const r = G(tblG); tr(r, 0, -118 + i * 62);
    E('rect', { x: -326, y: -23, width: 112, height: 46, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2 }, r);
    T(r, -270, 7, k, { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(r, -198, 7, v, { size: 19, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });
  E('rect', { x: -326, y: 126, width: 652, height: 68, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, tblG);
  T(tblG, 0, 154, '✗  ∫ 1/(2x + 3) dx = ln|2x + 3| + C    (dropped ÷ 2!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(tblG, 0, 181, '✓  Divide by inner derivative a = 2:   (1/2) ln|2x + 3| + C !', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 3. Inspection & u-Substitution Limit Transform ('sub1')
  const subG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, subG);
  T(subG, 0, -182, '[SL] INSPECTION  &  u-SUBSTITUTION', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top: two inspection patterns
  const pBox1 = G(subG);
  E('rect', { x: -328, y: -146, width: 318, height: 112, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pBox1);
  T(pBox1, -169, -114, 'INSPECTION PATTERN 1', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pBox1, -169, -82, '∫ [f′(x) / f(x)] dx = ln|f(x)| + C', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pBox1, -169, -52, 'Top is derivative of bottom!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const pBox2 = G(subG);
  E('rect', { x: 10, y: -146, width: 318, height: 112, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, pBox2);
  T(pBox2, 169, -114, 'INSPECTION PATTERN 2', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pBox2, 169, -82, '∫ f′(x)[f(x)]ⁿ dx = [f(x)]ⁿ⁺¹/(n+1) + C', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(pBox2, 169, -52, 'Reverse chain rule directly!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  // Middle: u-sub pipeline with definite limit conversion
  const uPipe = G(subG);
  E('rect', { x: -328, y: -14, width: 656, height: 150, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, uPipe);
  T(uPipe, 0, 18, 'u-SUBSTITUTION PIPELINE  (u = g(x),  du = g′(x) dx)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Left x-box
  E('rect', { x: -302, y: 38, width: 256, height: 78, rx: 10, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2 }, uPipe);
  T(uPipe, -174, 68, 'x-limits:  x = a  →  x = b', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(uPipe, -174, 98, '∫ₐᵇ f(g(x)) g′(x) dx', { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  const uArr = arrow(uPipe, -34, 77, 34, 77, { color: '#FFE45C', width: 5 });
  // Right u-box
  E('rect', { x: 46, y: 38, width: 256, height: 78, rx: 10, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 2 }, uPipe);
  T(uPipe, 174, 68, 'u-limits:  u = g(a) → g(b)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(uPipe, 174, 98, '∫_{g(a)}^{g(b)} f(u) du  ✓', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(subG, 0, 178, 'Convert BOTH limits immediately so you never mix x-limits with u!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. Worked Example 1: Boundary Condition ('ex1')
  const ex1Steps = ibmaaSteps(d.fg, '[SL] BOUNDARY CONDITION: f′(x) = 6x(x² + 1)², (0, 5)', [
    ['SET u', 'u = **x² + 1**  ⇒  du/dx = 2x  ⇒  **6x dx = 3 du**'],
    ['INTEGRATE', '∫ 3u² du = **u³ + C**  =  **(x² + 1)³ + C**'],
    ['SUB (0, 5)', 'f(0) = (0 + 1)³ + C = 5  ⇒  1 + C = 5  ⇒  **C = 4**'],
    ['VERIFY', '**f(x) = (x² + 1)³ + 4**  ·  d/dx check: 6x(x²+1)² ✓'],
  ], { w: 735, stroke: IBMAA.sky });

  // 5. SHOWPIECE: Animated Riemann Sums -> FTC ('ftc1')
  const ftcG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.accent, 'stroke-width': 4 }, ftcG);
  T(ftcG, 0, -182, '[SL] RIEMANN SUMS → FUNDAMENTAL THEOREM OF CALCULUS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: live Riemann plot box (-328..-12, -148..134)
  E('rect', { x: -328, y: -148, width: 320, height: 282, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, ftcG);
  // Axes inside: x in [-294..-30] (width 264), y base at 96
  const curveVal = u => 35 + 115 * Math.sin(u * Math.PI * 0.78 + 0.25) + 25 * u;
  // Smooth shaded area under curve (revealed as N -> inf)
  let smoothD = 'M-294,96 ';
  let topCurveD = '';
  for (let i = 0; i <= 40; i++) {
    const u = i / 40, px = -294 + u * 264, py = 96 - curveVal(u);
    smoothD += `L${px.toFixed(1)},${py.toFixed(1)} `;
    topCurveD += (i ? 'L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1) + ' ';
  }
  smoothD += 'L-30,96 Z';
  const smoothFill = E('path', { d: smoothD, fill: 'rgba(86,214,155,0.32)' }, ftcG);

  // Prebuild 4 Riemann layers (N = 4, 8, 16, 32) — zero per-frame DOM creation!
  const mkRiemann = n => {
    const g = G(ftcG);
    const bw = 264 / n;
    for (let i = 0; i < n; i++) {
      const h = curveVal((i + 0.5) / n);
      E('rect', { x: -294 + i * bw, y: 96 - h, width: bw - 0.8, height: h, fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', 'stroke-width': n > 16 ? 0.9 : 1.8 }, g);
    }
    return g;
  };
  const rLayers = [mkRiemann(4), mkRiemann(8), mkRiemann(16), mkRiemann(32)];
  E('path', { d: topCurveD, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.8, 'stroke-linecap': 'round' }, ftcG);
  E('line', { x1: -310, y1: 96, x2: -18, y2: 96, stroke: '#94A3B8', 'stroke-width': 2.2 }, ftcG);
  E('line', { x1: -294, y1: 112, x2: -294, y2: -130, stroke: '#94A3B8', 'stroke-width': 2.2 }, ftcG);
  T(ftcG, -294, 120, 'a', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(ftcG, -30, 120, 'b', { size: 17, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  const nRead = T(ftcG, -162, -118, 'N = 4  (coarse Δx)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right: FTC card
  E('rect', { x: 10, y: -148, width: 320, height: 282, rx: 14, fill: 'rgba(86,214,155,0.08)', stroke: '#56D69B', 'stroke-width': 2.5 }, ftcG);
  T(ftcG, 170, -110, 'WHY FTC WORKS', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ftcG, 170, -74, '1. Sum thin strips: ∑ f(xᵢ) Δx', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(ftcG, 170, -40, '2. Let Δx → 0  (N → ∞)', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(ftcG, 170, -6,  '3. Area rate A′(x) = f(x)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  E('rect', { x: 28, y: 18, width: 284, height: 64, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#FFE45C', 'stroke-width': 2.5 }, ftcG);
  T(ftcG, 170, 58, '∫ₐᵇ f(x) dx = F(b) − F(a)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ftcG, 170, 112, '(F(b)+C) − (F(a)+C) → +C cancels!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  T(ftcG, 0, 184, 'The Fundamental Theorem turns an infinite sum into ONE clean subtraction!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('tbl1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('sub1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ftc1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(defG, at('def1') + 0.05, end('def1') + 0.25, 780, 385);
  d.pop(tblG, at('tbl1') + 0.05, end('tbl1') + 0.25, 780, 385);
  d.pop(subG, at('sub1') + 0.05, end('sub1') + 0.25, 780, 385);
  d.pop(ex1Steps, at('ex1') + 0.05, end('ex1') + 0.25, 780, 385);
  d.pop(ftcG, at('ftc1') + 0.05, end('ftc1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('def1') && t <= end('def1') + 0.3) {
      const f = clamp((t - at('def1')) / Math.max(1, end('def1') - at('def1')));
      famPaths.forEach((p, i) => op(p, clamp(f * 5 - i * 0.45) * (i === 2 ? 1 : (f > 0.6 ? 0.32 : 0.65))));
      const lock = clamp((f - 0.52) * 3.5);
      op(bcDot, lock); op(bcLbl, lock);
    }
    if (t >= at('tbl1') && t <= end('tbl1') + 0.3) {
      const f = clamp((t - at('tbl1')) / Math.max(1, end('tbl1') - at('tbl1')));
      tblEls.forEach((el, i) => op(el, clamp(f * 6 - i * 0.85)));
    }
    if (t >= at('sub1') && t <= end('sub1') + 0.3) {
      const f = clamp((t - at('sub1')) / Math.max(1, end('sub1') - at('sub1')));
      op(pBox1, clamp(f * 5));
      op(pBox2, clamp((f - 0.16) * 5));
      op(uPipe, clamp((f - 0.36) * 4));
      uArr.set(clamp((f - 0.5) * 3.5));
    }
    if (t >= at('ex1') && t <= end('ex1') + 0.3) {
      const f = clamp((t - at('ex1')) / Math.max(1, end('ex1') - at('ex1')));
      ex1Steps.step(1 + f * 4.2);
    }
    if (t >= at('ftc1')) {
      const f = clamp((t - at('ftc1')) / Math.max(1, end('ftc1') - at('ftc1')));
      const stage = f < 0.22 ? 0 : f < 0.44 ? 1 : f < 0.66 ? 2 : f < 0.85 ? 3 : 4;
      rLayers.forEach((g, i) => op(g, i === stage ? 1 : 0));
      op(smoothFill, stage === 4 ? 1 : clamp((f - 0.72) * 4));
      const labels = ['N = 4  (coarse Δx)', 'N = 8  (finer Δx)', 'N = 16  (sharpening!)', 'N = 32  (Δx → 0)', 'Exact Area = F(b) − F(a) ✓'];
      setText(nRead, labels[stage]);
    }
  };
});
