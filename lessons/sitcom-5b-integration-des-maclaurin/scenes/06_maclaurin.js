/* Scene 6: 5B Maclaurin series & ODEs [HL].
   SHOWPIECE Animated Maclaurin polynomials P1(x)=x, P3(x)=x-x^3/6, P5(x)=x-x^3/6+x^5/120 progressively hugging y = sin x around x = 0,
   Standard IB Booklet 6-row Maclaurin table + validity intervals + plain-n highlight on ln(1+x) & arctan x,
   Fast shortcuts (substitution, multiplication, term-by-term integration + complex poles +-i) + factoring leading constants,
   Worked multiplication e^x cos x up to x^3 -> 1 + x - x^3/3 + one-line limit (sin x - x)/x^3 -> -1/6,
   ODE Maclaurin 4-step implicit workflow,
   Worked nonlinear ODE dy/dx = y^2 + x, y(0) = 1 -> 1 + x + (3/2)x^2 + (4/3)x^3. */
scene('maclaurin', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('sigma'); d.who('dr_wong'); d.who('euler'); d.who('isha');

  // 1. SHOWPIECE: Animated Maclaurin Polynomials Hugging y = sin x ('mac1')
  const macG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, macG);
  T(macG, 0, -182, '[HL] MACLAURIN SERIES: POLYNOMIALS HUGGING sin x', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left plot (-328..38, -148..126), origin at (-145, -12), x scale 54 px/rad, y scale 78 px/unit
  E('rect', { x: -328, y: -148, width: 374, height: 274, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, macG);
  E('line', { x1: -316, y1: -12, x2: 34, y2: -12, stroke: '#94A3B8', 'stroke-width': 1.8 }, macG);
  E('line', { x1: -145, y1: 114, x2: -145, y2: -136, stroke: '#94A3B8', 'stroke-width': 1.8 }, macG);
  T(macG, 36, -8, 'x', { size: 15, weight: 800, fill: '#E2E8F0' });
  T(macG, -137, -126, 'y', { size: 15, weight: 800, fill: '#E2E8F0' });

  const mkPlot = (fn, xMin, xMax, steps) => {
    let pd = '';
    for (let i = 0; i <= steps; i++) {
      const xv = xMin + (i / steps) * (xMax - xMin);
      const yv = fn(xv);
      const px = -145 + xv * 54;
      const py = -12 - yv * 78;
      if (py >= -138 && py <= 116) pd += (pd ? 'L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1) + ' ';
    }
    return pd;
  };
  // True sin(x)
  E('path', { d: mkPlot(x => Math.sin(x), -3.1, 3.1, 60), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, macG);
  // P1(x) = x
  const p1Path = E('path', { d: mkPlot(x => x, -1.55, 1.55, 30), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 2.6, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, macG);
  // P3(x) = x - x^3/6
  const p3Path = E('path', { d: mkPlot(x => x - x * x * x / 6, -2.55, 2.55, 48), fill: 'none', stroke: '#FFE45C', 'stroke-width': 3, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, macG);
  // P5(x) = x - x^3/6 + x^5/120
  const p5Path = E('path', { d: mkPlot(x => x - x * x * x / 6 + Math.pow(x, 5) / 120, -3.05, 3.05, 56), fill: 'none', stroke: '#56D69B', 'stroke-width': 3.2, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, macG);
  E('circle', { cx: -145, cy: -12, r: 5.5, fill: '#FFFFFF', stroke: '#0F172A', 'stroke-width': 2 }, macG);

  // Legend inside right panel
  E('rect', { x: 60, y: -148, width: 270, height: 274, rx: 14, fill: 'rgba(167,139,250,0.09)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, macG);
  T(macG, 195, -114, 'CURVE MATCH AT x = 0', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(macG, 80, -78, '—  True: y = sin x', { size: 17, weight: 800, fill: '#38BDF8', font: FB });
  T(macG, 80, -44, '—  P₁(x) = x  (tangent)', { size: 17, weight: 800, fill: '#FF6B6B', font: FB });
  T(macG, 80, -10, '—  P₃(x) = x − x³/6', { size: 17, weight: 800, fill: '#FFE45C', font: FB });
  T(macG, 80, 24,  '—  P₅(x) = x − x³/6 + x⁵/120', { size: 16.5, weight: 800, fill: '#56D69B', font: FB });
  E('rect', { x: 76, y: 46, width: 238, height: 64, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#FFE45C', 'stroke-width': 2 }, macG);
  T(macG, 195, 74, 'f(x) = ∑ f^(n)(0) xⁿ / n!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(macG, 195, 98, 'Calculator chips use +, −, ×, ÷!', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(macG, 0, 178, 'Dividing by n! cancels n(n−1)···1 when differentiating xⁿ n times at x = 0!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. Standard IB Booklet 6-Row Table + Validity ('stdm1')
  const stdG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, stdG);
  T(stdG, 0, -182, '[HL] STANDARD IB BOOKLET MACLAURIN SERIES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const mRows = [
    ['eˣ', '1 + x + x²/2! + x³/3! + …', 'all x ∈ ℝ', '#38BDF8'],
    ['sin x', 'x − x³/3! + x⁵/5! − …   (ODD!)', 'all x ∈ ℝ', '#38BDF8'],
    ['cos x', '1 − x²/2! + x⁴/4! − …   (EVEN!)', 'all x ∈ ℝ', '#38BDF8'],
    ['ln(1+x)', 'x − x²/2 + x³/3 − x⁴/4 + …  (NO n!)', '−1 < x ≤ 1', '#FF6B6B'],
    ['arctan x', 'x − x³/3 + x⁵/5 − …   (NO n!)', '|x| ≤ 1', '#FF6B6B'],
    ['(1+x)^p', '1 + px + p(p−1)x²/2! + …', '|x| < 1', '#56D69B'],
  ];
  const mEls = mRows.map(([fn, exp, dom, col], i) => {
    const r = G(stdG); tr(r, 0, -130 + i * 48);
    E('rect', { x: -328, y: -18, width: 102, height: 38, rx: 8, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -277, 7, fn, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(r, -214, 7, exp, { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });
    T(r, 326, 7, dom, { size: 16.5, weight: 800, anchor: 'end', fill: '#FFE45C', font: FB });
    return r;
  });

  E('rect', { x: -328, y: 150, width: 656, height: 48, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.2 }, stdG);
  T(stdG, 0, 181, 'TRAP: ln(1+x) & arctan x use PLAIN n — NEVER n! (from ∫ geometric series)', { size: 15.8, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 3. Fast Exam Shortcuts + Factoring Leading Constants ('comb1')
  const combG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, combG);
  T(combG, 0, -182, '[HL] COMBINING SERIES  &  FACTORING CONSTANTS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const tiles = [
    ['1. SUBSTITUTE', 'Replace x by −x², 2x:\ne^(−x²) = 1 − x² + x⁴/2 − …', '#38BDF8'],
    ['2. MULTIPLY', 'Expand each factor to\ndegree N & drop higher!', '#56D69B'],
    ['3. INTEGRATE', '∫ 1/(1+x²) → arctan x!\nPoles z = ±i cap |x| = 1', '#A78BFA'],
  ];
  const tileEls = tiles.map(([hdr, body, col], i) => {
    const cx = -218 + i * 218;
    const g = G(combG);
    E('rect', { x: cx - 102, y: -144, width: 204, height: 176, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, cx, -110, hdr, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    body.split('\n').forEach((ln, k) => T(g, cx, -64 + k * 34, ln, { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB }));
    return g;
  });

  // Factoring constants rule box
  E('rect', { x: -328, y: 54, width: 656, height: 142, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, combG);
  T(combG, 0, 88, 'MANDATORY LEADING "1" RULE — FACTOR CONSTANTS FIRST!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(combG, 0, 126, '✓  ln(2 + x)  =  ln 2  +  ln(1 + x/2)     (valid for −2 < x ≤ 2)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(combG, 0, 164, '✓  (4 + x)^(1/2)  =  2 (1 + x/4)^(1/2)     (valid for |x| < 4)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 4. Worked Multiplication e^x cos x up to x^3 ('ex7')
  const ex7Steps = ibmaaSteps(d.fg, '[HL] MULTIPLY SERIES: eˣ cos x UP TO x³', [
    ['FACTORS', 'eˣ = **1+x+x²/2+x³/6**  ·  cos x = **1−x²/2**'],
    ['x⁰ & x¹', 'Const: **1·1 = 1**   ·   x-term: **x·1 = x**'],
    ['x² & x³', 'x²: **½ − ½ = 0**  ·  x³: **(1/6 − 1/2)x³ = −x³/3**'],
    ['RESULT', '**1 + x − x³/3** ✓  ·  Bonus: (sin x − x)/x³ → **−1/6**!'],
  ], { w: 735, stroke: IBMAA.teal });

  // 5. ODE Maclaurin 4-Step Implicit Pipeline ('ode1')
  const ode1G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, ode1G);
  T(ode1G, 0, -176, '[HL] MACLAURIN SERIES SOLUTIONS OF ODEs', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const oRows = [
    ['STEP 1', 'Read initial value y(0) from the given condition', '#38BDF8'],
    ['STEP 2', 'Plug x = 0 and y(0) into the ODE to get y′(0)', '#56D69B'],
    ['STEP 3', 'Differentiate ODE implicitly (Product & Chain!) → y″(0), y‴(0)', '#FFE45C'],
    ['STEP 4', 'Assemble y(0) + y′(0)x + y″(0)x²/2! + y‴(0)x³/3! + …', '#A78BFA'],
  ];
  const oEls = oRows.map(([s, desc, col], i) => {
    const r = G(ode1G); tr(r, 0, -108 + i * 68);
    E('rect', { x: -326, y: -22, width: 112, height: 46, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -270, 7, s, { size: 18, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -200, y: -22, width: 526, height: 46, rx: 10, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, r);
    T(r, -182, 7, desc, { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  E('rect', { x: -326, y: 146, width: 652, height: 48, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2 }, ode1G);
  T(ode1G, 0, 177, 'CRITICAL: Coefficient of xⁿ is y^(n)(0) / n! — NEVER forget to divide by n!!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Worked Nonlinear ODE Maclaurin ('ex8')
  const ex8Steps = ibmaaSteps(d.fg, '[HL] ODE MACLAURIN: dy/dx = y² + x, y(0) = 1', [
    ['y & y′', '**y(0) = 1**  ⇒  y′(0) = 1² + 0 = **1**'],
    ['y″(0)', 'y″ = **2y y′ + 1**  ⇒  y″(0) = 2(1)(1) + 1 = **3**'],
    ['y‴(0)', 'y‴ = **2(y′)² + 2y y″**  ⇒  2(1)² + 2(1)(3) = **8**'],
    ['SERIES', '1 + x + (3/2!)x² + (8/3!)x³ = **1 + x + 3x²/2 + 4x³/3** ✓'],
  ], { w: 735, stroke: IBMAA.gold });

  d.shot(0, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('stdm1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('comb1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ex7') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ode1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('ex8') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(macG, at('mac1') + 0.05, end('mac1') + 0.25, 780, 385);
  d.pop(stdG, at('stdm1') + 0.05, end('stdm1') + 0.25, 780, 385);
  d.pop(combG, at('comb1') + 0.05, end('comb1') + 0.25, 780, 385);
  d.pop(ex7Steps, at('ex7') + 0.05, end('ex7') + 0.25, 780, 385);
  d.pop(ode1G, at('ode1') + 0.05, end('ode1') + 0.25, 780, 385);
  d.pop(ex8Steps, at('ex8') + 0.05, end('ex8') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mac1') && t <= end('mac1') + 0.3) {
      const f = clamp((t - at('mac1')) / Math.max(1, end('mac1') - at('mac1')));
      attr(p1Path, 'stroke-dashoffset', 1 - ease(clamp(f * 3.2)));
      attr(p3Path, 'stroke-dashoffset', 1 - ease(clamp((f - 0.26) * 2.8)));
      attr(p5Path, 'stroke-dashoffset', 1 - ease(clamp((f - 0.54) * 2.6)));
    }
    if (t >= at('stdm1') && t <= end('stdm1') + 0.3) {
      const f = clamp((t - at('stdm1')) / Math.max(1, end('stdm1') - at('stdm1')));
      mEls.forEach((el, i) => op(el, clamp(f * 8 - i * 0.75)));
    }
    if (t >= at('comb1') && t <= end('comb1') + 0.3) {
      const f = clamp((t - at('comb1')) / Math.max(1, end('comb1') - at('comb1')));
      tileEls.forEach((el, i) => op(el, clamp(f * 6 - i * 0.9)));
    }
    if (t >= at('ex7') && t <= end('ex7') + 0.3) {
      const f = clamp((t - at('ex7')) / Math.max(1, end('ex7') - at('ex7')));
      ex7Steps.step(1 + f * 4.2);
    }
    if (t >= at('ode1') && t <= end('ode1') + 0.3) {
      const f = clamp((t - at('ode1')) / Math.max(1, end('ode1') - at('ode1')));
      oEls.forEach((el, i) => op(el, clamp(f * 6 - i * 0.85)));
    }
    if (t >= at('ex8')) {
      const f = clamp((t - at('ex8')) / Math.max(1, end('ex8') - at('ex8')));
      ex8Steps.step(1 + f * 4.2);
    }
  };
});
