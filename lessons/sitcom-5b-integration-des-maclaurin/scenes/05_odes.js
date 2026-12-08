/* Scene 5: 5B First-order ODEs [HL].
   SHOWPIECE Live animated Slope Field with two particular solution curves threading from y(0) = y1 & y2,
   3-step ODE decision tree + Separation of Variables pipeline (lost roots h(y)=0, ln A trick),
   Homogeneous ODE scale-invariant rays from origin + Product Rule y = vx -> dy/dx = v + x(dv/dx),
   Worked homogeneous ODE dy/dx = (x^2 + y^2)/(xy), y(1) = 2 -> y = x sqrt(2 ln x + 4),
   Linear ODE Integrating Factor 1-P-Mu-Product-C workflow + IV drip dosing callout,
   Worked linear ODE x(dy/dx) + 2y = 4x^2, y(1) = 3 -> y = x^2 + 2/x^2. */
scene('odes', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('norm'); d.who('dr_wong'); d.who('euler'); d.who('isha'); d.who('sigma');

  // 1. SHOWPIECE: Animated Slope Field + Two Particular Solutions ('sf1')
  const sfG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, sfG);
  T(sfG, 0, -182, '[HL] SLOPE FIELDS: GENERAL FAMILY  vs  PARTICULAR SOLUTION', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Slope field plot box (-328..38, -146..136)
  E('rect', { x: -328, y: -146, width: 374, height: 282, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, sfG);
  E('line', { x1: -312, y1: 108, x2: 30, y2: 108, stroke: '#94A3B8', 'stroke-width': 2 }, sfG);
  E('line', { x1: -278, y1: 124, x2: -278, y2: -130, stroke: '#94A3B8', 'stroke-width': 2 }, sfG);
  T(sfG, 32, 112, 'x', { size: 15, weight: 800, fill: '#E2E8F0' });
  T(sfG, -270, -120, 'y', { size: 15, weight: 800, fill: '#E2E8F0' });

  // Grid of slope dashes for dy/dx = 0.55 * y (exponential growth field)
  const dashes = [];
  for (let gx = 0; gx < 7; gx++) {
    for (let gy = 0; gy < 5; gy++) {
      const cx = -246 + gx * 44;
      const cy = 84 - gy * 48;
      const yMath = (108 - cy) / 56;
      const slope = 0.52 * yMath;
      const ang = Math.atan(slope);
      const len = 11;
      const dx = Math.cos(ang) * len, dy = -Math.sin(ang) * len;
      dashes.push(E('line', { x1: (cx - dx).toFixed(1), y1: (cy - dy).toFixed(1), x2: (cx + dx).toFixed(1), y2: (cy + dy).toFixed(1), stroke: '#64748B', 'stroke-width': 2.2, 'stroke-linecap': 'round' }, sfG));
    }
  }
  // Curve 1: y(0) = y1 (higher), Curve 2: y(0) = y2 (lower) — progressive draw via pathLength=1
  const curve1 = E('path', { d: 'M-278,66 C-190,54 -116,12 -46,-116', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, sfG);
  const curve2 = E('path', { d: 'M-278,90 C-170,84 -74,56 18,-62', fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.6, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, sfG);
  E('circle', { cx: -278, cy: 66, r: 6.5, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, sfG);
  E('circle', { cx: -278, cy: 90, r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, sfG);
  T(sfG, -264, 62, 'y₁', { size: 16, weight: 800, fill: '#38BDF8' });
  T(sfG, -264, 98, 'y₂', { size: 16, weight: 800, fill: '#FFE45C' });

  // Right: explanation card
  E('rect', { x: 62, y: -146, width: 268, height: 282, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, sfG);
  T(sfG, 196, -110, 'dy/dx = F(x, y)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sfG, 196, -72, 'Each dash shows local slope', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 78, y: -44, width: 236, height: 68, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#38BDF8', 'stroke-width': 2 }, sfG);
  T(sfG, 196, -16, 'GENERAL SOLUTION', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sfG, 196, 10, 'Whole family with constant C', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: 78, y: 40, width: 236, height: 76, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: '#FFE45C', 'stroke-width': 2 }, sfG);
  T(sfG, 196, 68, 'PARTICULAR SOLUTION', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sfG, 196, 94, 'Initial condition y(x₀) = y₀', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(sfG, 0, 184, 'Solution curves glide tangent to every dash — an initial point picks ONE curve!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. 3-Step ODE Decision Tree + Separation of Variables ('sep1')
  const sepG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, sepG);
  T(sepG, 0, -182, '[HL] 3-STEP ODE DECISION TREE  &  SEPARATION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top 3-step decision tree pills
  const tree = [
    ['1. SEPARABLE?', 'dy/dx = g(x) h(y)', '#56D69B'],
    ['2. LINEAR?', 'dy/dx + P(x)y = Q(x)', '#38BDF8'],
    ['3. HOMOGENEOUS?', 'dy/dx = F(y/x)', '#A78BFA'],
  ];
  tree.forEach(([h, sub, col], i) => {
    const cx = -216 + i * 216;
    E('rect', { x: cx - 100, y: -148, width: 200, height: 82, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, sepG);
    T(sepG, cx, -114, h, { size: 17, weight: 800, anchor: 'middle', fill: col });
    T(sepG, cx, -82, sub, { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  });

  // Separation steps below
  E('rect', { x: -328, y: -44, width: 656, height: 236, rx: 14, fill: 'rgba(86,214,155,0.09)', stroke: '#56D69B', 'stroke-width': 2.5 }, sepG);
  T(sepG, 0, -10, 'METHOD 1: SEPARATION OF VARIABLES', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(sepG, -300, 28, '1. Separate:  [1 / h(y)] dy = g(x) dx  (all y left, all x right)', { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(sepG, -300, 64, '2. Integrate both sides — add ONE + C on the x-side!', { size: 17.5, weight: 700, fill: '#BAE6FD', font: FB });
  T(sepG, -300, 100, '3. Apply initial condition early & check lost roots h(y) = 0!', { size: 17.5, weight: 700, fill: '#FFE45C', font: FB });
  T(sepG, -300, 138, 'Tip: For dy/y = k dx, write + ln A  ⇒  y = A e^(kx) cleanly!', { size: 17.5, weight: 800, fill: '#56D69B', font: FB });

  // 3. Homogeneous ODE Scale-Invariant Rays + Product Rule y = vx ('hom1')
  const homG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, homG);
  T(homG, 0, -182, '[HL] METHOD 2: HOMOGENEOUS ODEs  (y = vx)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Rays from origin cutting parallel slopes
  E('rect', { x: -328, y: -148, width: 256, height: 268, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, homG);
  E('line', { x1: -310, y1: 88, x2: -86, y2: 88, stroke: '#94A3B8', 'stroke-width': 2 }, homG);
  E('line', { x1: -292, y1: 104, x2: -292, y2: -130, stroke: '#94A3B8', 'stroke-width': 2 }, homG);
  // Rays y = 0.5x, y = x, y = 2x from (-292, 88)
  [[190, -80], [180, -170], [95, -195]].forEach(([dx, dy]) => {
    E('line', { x1: -292, y1: 88, x2: -292 + dx, y2: 88 + dy, stroke: '#A78BFA', 'stroke-width': 2, 'stroke-dasharray': '5 4', opacity: 0.7 }, homG);
  });
  // Equal-slope dashes along ray y = x
  for (let k = 1; k <= 4; k++) {
    const px = -292 + k * 38, py = 88 - k * 36;
    E('line', { x1: px - 12, y1: py + 5, x2: px + 12, y2: py - 5, stroke: '#FFE45C', 'stroke-width': 3.2, 'stroke-linecap': 'round' }, homG);
  }
  T(homG, -200, -120, 'Ratio y/x constant on ray', { size: 15, weight: 800, anchor: 'middle', fill: '#DDD6FE', font: FB });
  T(homG, -200, 108, 'Same angle on every ray!', { size: 15, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Product rule substitution
  E('rect', { x: -56, y: -148, width: 384, height: 268, rx: 14, fill: 'rgba(167,139,250,0.09)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, homG);
  T(homG, 136, -112, 'RECOGNISING HOMOGENEOUS', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(homG, 136, -78, 'Every term shares the SAME total degree', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -34, y: -52, width: 340, height: 84, rx: 12, fill: 'rgba(15,23,42,0.88)', stroke: '#56D69B', 'stroke-width': 2.5 }, homG);
  T(homG, 136, -20, 'Sub:   y = v x', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(homG, 136, 16, 'dy/dx = v + x (dv/dx)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(homG, 136, 66, 'Then cancel & separate in v and x!', { size: 17, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(homG, 136, 98, 'Finally substitute back v = y/x.', { size: 17, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -328, y: 138, width: 656, height: 56, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, homG);
  T(homG, 0, 173, '✗ dy/dx = x(dv/dx)   →   ✓ PRODUCT RULE: ALWAYS keep the + v term!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4. Worked Homogeneous ODE ('ex5')
  const ex5Steps = ibmaaSteps(d.fg, '[HL] HOMOGENEOUS: dy/dx = (x² + y²)/(xy), y(1) = 2', [
    ['SUB y=vx', '**v + x(dv/dx) = 1/v + v**   (divide top/bot by x²)'],
    ['SEPARATE', 'Cancel v: **x(dv/dx) = 1/v**  ⇒  **v dv = (1/x) dx**'],
    ['INTEGRATE', 'v²/2 = **ln x + C**  ⇒  **y²/(2x²) = ln x + C**'],
    ['y(1) = 2', '4/2 = 0 + C ⇒ **C = 2** ⇒ **y = x √(2 ln x + 4)** ✓'],
  ], { w: 735, stroke: IBMAA.violet });

  // 5. Integrating Factor 1-P-Mu-Product-C + IV Drips ('if1')
  const ifG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, ifG);
  T(ifG, 0, -182, '[HL] METHOD 3: INTEGRATING FACTOR (1-P-Mu-Product-C)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const ifRows = [
    ['1', 'STANDARDISE', 'Make dy/dx coeff = 1: dy/dx + P(x)y = Q(x)', '#38BDF8'],
    ['P', 'READ P(x)', 'Include sign! Watch out for −P(x)', '#56D69B'],
    ['μ', 'BUILD μ(x)', 'μ = e^(∫P dx) (simplify e^(k ln x) = x^k!)', '#FFE45C'],
    ['×', 'COLLAPSE', 'Multiply by μ ⇒ d/dx[μ(x) y] = μ Q(x)', '#A78BFA'],
    ['+C', 'ADD C FIRST', 'μy = ∫ μQ dx + C — divide by μ AFTER +C!', '#F06A8A'],
  ];
  const ifEls = ifRows.map(([badge, hdr, desc, col], i) => {
    const r = G(ifG); tr(r, 0, -124 + i * 56);
    E('rect', { x: -326, y: -20, width: 52, height: 40, rx: 9, fill: col }, r);
    T(r, -300, 8, badge, { size: 21, weight: 800, anchor: 'middle', fill: '#0F172A' });
    E('rect', { x: -262, y: -20, width: 588, height: 40, rx: 9, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -244, 6, hdr + ':', { size: 16, weight: 800, fill: col });
    T(r, -104, 6, desc, { size: 15.8, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  E('rect', { x: -326, y: 146, width: 652, height: 50, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, ifG);
  T(ifG, 0, 178, 'Real world: IV drip dosing dC/dt + kC = R uses μ(t) = e^(kt)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 6. Worked Linear ODE ('ex6')
  const ex6Steps = ibmaaSteps(d.fg, '[HL] LINEAR ODE: x(dy/dx) + 2y = 4x² (x > 0), y(1) = 3', [
    ['DIVIDE x', '**dy/dx + (2/x) y = 4x**   ⇒   P(x) = **2/x**'],
    ['BUILD μ', 'μ(x) = e^(2 ln x) = **x²**   (simplify logs!)'],
    ['PRODUCT', '**d/dx (x² y) = 4x³**   ⇒   **x² y = x⁴ + C**'],
    ['SOLVE y', 'y(1) = 3 ⇒ 3 = 1 + C ⇒ **C = 2** ⇒ **y = x² + 2/x²** ✓'],
  ], { w: 735, stroke: IBMAA.gold });

  d.shot(0, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('sep1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('hom1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ex5') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('if1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ex6') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(sfG, at('sf1') + 0.05, end('sf1') + 0.25, 780, 385);
  d.pop(sepG, at('sep1') + 0.05, end('sep1') + 0.25, 780, 385);
  d.pop(homG, at('hom1') + 0.05, end('hom1') + 0.25, 780, 385);
  d.pop(ex5Steps, at('ex5') + 0.05, end('ex5') + 0.25, 780, 385);
  d.pop(ifG, at('if1') + 0.05, end('if1') + 0.25, 780, 385);
  d.pop(ex6Steps, at('ex6') + 0.05, end('ex6') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sf1') && t <= end('sf1') + 0.3) {
      const f = clamp((t - at('sf1')) / Math.max(1, end('sf1') - at('sf1')));
      dashes.forEach((el, i) => op(el, clamp(f * 10 - (i % 7) * 0.25)));
      const p1 = ease(clamp((f - 0.25) * 1.9));
      const p2 = ease(clamp((f - 0.45) * 1.9));
      attr(curve1, 'stroke-dashoffset', 1 - p1);
      attr(curve2, 'stroke-dashoffset', 1 - p2);
    }
    if (t >= at('ex5') && t <= end('ex5') + 0.3) {
      const f = clamp((t - at('ex5')) / Math.max(1, end('ex5') - at('ex5')));
      ex5Steps.step(1 + f * 4.2);
    }
    if (t >= at('if1') && t <= end('if1') + 0.3) {
      const f = clamp((t - at('if1')) / Math.max(1, end('if1') - at('if1')));
      ifEls.forEach((el, i) => op(el, clamp(f * 7 - i * 0.85)));
    }
    if (t >= at('ex6')) {
      const f = clamp((t - at('ex6')) / Math.max(1, end('ex6') - at('ex6')));
      ex6Steps.step(1 + f * 4.2);
    }
  };
});
