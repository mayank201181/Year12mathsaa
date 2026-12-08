/* Scene 6: 2F |f(x)|, 1/f(x) & inequalities [HL].
   SHOWPIECE 1 Animated Dual-Mode Modulus Flip: y = |f(x)| (bottom loop bounces up, cusps at -1, 3)
   and y = f(|x|) (left half erased, right mirrored across y-axis, roots ±3 & cusp at (0, -3)),
   SHOWPIECE 2 Animated Reciprocal y = 1/f(x) with Z-A-I-E checklist & same-sign extremum flip (a, -2) -> (a, -1/2),
   y = [f(x)]^2 smooth tangent minima compare, Rational inequality trap (never multiply by x+3),
   Animated Sign Chart (+ | - | + -> x < -3 or x > 4), and Modulus inequality |2x-5| < x+1 -> 4/3 < x < 6. */
scene('modulus', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. SHOWPIECE 1A: Animated y = |f(x)| on f(x) = x^2 - 2x - 3 ('mod1')
  const m1G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, m1G);
  T(m1G, 0, -180, '[HL] y = |f(x)| ON f(x) = x² − 2x − 3 = (x − 3)(x + 1)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-185, 35), 1 x-unit = 36 px, 1 y-unit = 26 px
  const m1x = x => -185 + x * 36, m1y = y => 35 - y * 26;
  E('line', { x1: -325, y1: 35, x2: -8, y2: 35, stroke: '#94A3B8', 'stroke-width': 2 }, m1G);
  E('line', { x1: -185, y1: -130, x2: -185, y2: 152, stroke: '#94A3B8', 'stroke-width': 2 }, m1G);

  // Dashed negative loop below x-axis for x in [-1..3]
  const negLoop = [];
  for (let x = -1; x <= 3.01; x += 0.2) negLoop.push([m1x(x), m1y(x * x - 2 * x - 3)]);
  E('path', { d: openPath(negLoop), fill: 'none', stroke: '#64748B', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, m1G);

  // Outer arms (x <= -1 and x >= 3)
  const armL = [], armR = [];
  for (let x = -2.1; x <= -1.0; x += 0.15) armL.push([m1x(x), m1y(x * x - 2 * x - 3)]);
  for (let x = 3.0; x <= 4.1; x += 0.15) armR.push([m1x(x), m1y(x * x - 2 * x - 3)]);
  E('path', { d: openPath(armL), fill: 'none', stroke: '#60A5FA', 'stroke-width': 4.5 }, m1G);
  E('path', { d: openPath(armR), fill: 'none', stroke: '#60A5FA', 'stroke-width': 4.5 }, m1G);

  // Dynamic bouncing middle arc (morphs from negative loop y to reflected -y)
  const flipArc = E('path', { d: openPath(negLoop), fill: 'none', stroke: '#38BDF8', 'stroke-width': 4.5 }, m1G);
  const cusp1 = E('circle', { cx: m1x(-1), cy: 35, r: 6.5, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, m1G);
  const cusp2 = E('circle', { cx: m1x(3), cy: 35, r: 6.5, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, m1G);
  T(m1G, m1x(-1) - 18, 60, '−1', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(m1G, m1x(3) + 16, 60, '3', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(m1G, m1x(1), m1y(4.55), 'peak (1, 4)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Right-hand explanation box
  E('rect', { x: 14, y: -135, width: 318, height: 290, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, m1G);
  T(m1G, 173, -98, 'OUTSIDE MODULUS: |f(x)|', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(m1G, 32, -56, '• Keep parts with **f(x) ≥ 0**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(m1G, 32, -20, '• Reflect **f(x) < 0** above x-axis', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(m1G, 32, 18, '• Roots **−1** and **3** stay as', { size: 18, weight: 700, fill: '#FCA5A5', boldFill: '#FCA5A5', font: FB });
  T(m1G, 32, 46, '  **sharp corners (cusps)**!', { size: 18, weight: 700, fill: '#FCA5A5', boldFill: '#FFE45C', font: FB });
  T(m1G, 32, 86, '• Negative min → positive max', { size: 17.5, weight: 700, fill: '#BAE6FD', font: FB });
  T(m1G, 32, 122, '• Audio **full-wave rectifier**!', { size: 17.5, weight: 700, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  T(m1G, 0, 192, 'y = |f(x)| is NEVER negative — every dip below the x-axis bounces up!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. SHOWPIECE 1B: Animated y = f(|x|) ('mod2')
  const m2G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, m2G);
  T(m2G, 0, -180, '[HL] y = f(|x|) ON f(x) = x² − 2x − 3 — ERASE LEFT, MIRROR RIGHT!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-170, 28), 1 x-unit = 33 px, 1 y-unit = 26 px
  const m2x = x => -170 + x * 33, m2y = y => 28 - y * 26;
  E('line', { x1: -325, y1: 28, x2: -10, y2: 28, stroke: '#94A3B8', 'stroke-width': 2 }, m2G);
  E('line', { x1: -170, y1: -130, x2: -170, y2: 152, stroke: '#94A3B8', 'stroke-width': 2 }, m2G);

  // Discarded original x < 0
  const oldL = [];
  for (let x = -2.0; x <= 0.01; x += 0.15) oldL.push([m2x(x), m2y(x * x - 2 * x - 3)]);
  const oldLPath = E('path', { d: openPath(oldL), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, m2G);

  // Kept right x >= 0
  const keepR = [];
  for (let x = 0.0; x <= 4.05; x += 0.15) keepR.push([m2x(x), m2y(x * x - 2 * x - 3)]);
  E('path', { d: openPath(keepR), fill: 'none', stroke: '#14B8A6', 'stroke-width': 4.5 }, m2G);

  // Mirrored left x <= 0
  const mirL = [];
  for (let x = 0.0; x <= 4.05; x += 0.15) mirL.push([m2x(-x), m2y(x * x - 2 * x - 3)]);
  const mirLPath = E('path', { d: openPath(mirL), fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, m2G);

  const yCusp = E('circle', { cx: m2x(0), cy: m2y(-3), r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, m2G);
  const rPos = E('circle', { cx: m2x(3), cy: 28, r: 6, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, m2G);
  const rNeg = E('circle', { cx: m2x(-3), cy: 28, r: 6, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, m2G);
  T(m2G, m2x(3) + 12, 18, '+3', { size: 16, weight: 800, fill: '#56D69B' });
  const rNegLbl = T(m2G, m2x(-3) - 24, 18, '−3', { size: 16, weight: 800, fill: '#56D69B' });
  T(m2G, m2x(0), m2y(-3) + 24, 'cusp (0, −3)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right-hand explanation box
  E('rect', { x: 14, y: -135, width: 318, height: 290, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, m2G);
  T(m2G, 173, -98, 'INSIDE MODULUS: f(|x|)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(m2G, 32, -56, '• **Erase** all of **x < 0**!', { size: 18, weight: 700, fill: '#FCA5A5', boldFill: '#FF6B6B', font: FB });
  T(m2G, 32, -20, '• **Mirror x ≥ 0** across y-axis', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(m2G, 32, 18, '• Always an **EVEN** function!', { size: 18, weight: 700, fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(m2G, 32, 56, '• Root **−1** vanishes; **3** → **±3**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(m2G, 32, 94, '• y-int **(0, −3)** stays fixed as', { size: 17.5, weight: 700, fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(m2G, 32, 122, '  a y-axis cusp (unless f\'(0)=0)!', { size: 17, weight: 700, fill: '#CBD5E1', font: FB });

  T(m2G, 0, 192, '|f(x)| has roots −1 & 3;  f(|x|) has symmetric roots −3 & +3!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. SHOWPIECE 2: Animated Reciprocal y = 1/f(x) + Z-A-I-E ('rec1')
  const recG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, recG);
  T(recG, 0, -180, '[HL] RECIPROCAL y = 1/f(x) · HOOK: Z-A-I-E (SAME SIGN!)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-195, 22), 1 x-unit = 36 px, 1 y-unit = 42 px
  // Parent f(x) = 0.5(x - 1)^2 - 2 (roots at -1, 3; min at (1, -2))
  const rx = x => -195 + x * 36, ry = y => 22 - y * 42;
  E('line', { x1: -328, y1: 22, x2: -10, y2: 22, stroke: '#94A3B8', 'stroke-width': 2 }, recG);
  E('line', { x1: -195, y1: -132, x2: -195, y2: 152, stroke: '#94A3B8', 'stroke-width': 2 }, recG);

  // VAs at x = -1 (-231) and x = 3 (-87)
  const rVA1 = E('line', { x1: rx(-1), y1: -132, x2: rx(-1), y2: 152, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, recG);
  const rVA2 = E('line', { x1: rx(3), y1: -132, x2: rx(3), y2: 152, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, recG);

  // Three reciprocal branches
  const bLeft = E('path', { d: `M-324,14 Q-250,8 -240,-126`, fill: 'none', stroke: '#A78BFA', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, recG);
  const bMid = E('path', { d: `M-220,148 C-212,68 -184,43 -159,43 C-134,43 -106,68 -98,148`, fill: 'none', stroke: '#A78BFA', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, recG);
  const bRight = E('path', { d: `M-78,-126 Q-68,8 -14,15`, fill: 'none', stroke: '#A78BFA', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, recG);

  const maxPt = E('circle', { cx: rx(1), cy: ry(-0.5), r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, recG);
  T(recG, rx(1), ry(-0.5) + 28, 'max (a, −½)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(recG, rx(-1) - 18, -118, 'VA', { size: 15, weight: 800, fill: '#FCA5A5' });
  T(recG, rx(3) + 6, -118, 'VA', { size: 15, weight: 800, fill: '#FCA5A5' });

  // Right-hand Z-A-I-E checklist
  E('rect', { x: 14, y: -135, width: 318, height: 290, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, recG);
  T(recG, 173, -98, 'Z-A-I-E CHECKLIST', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const zaie = [
    ['Z', 'Zeros of f  →  VAs', '#FF6B6B'],
    ['A', 'VAs → zeros · HA c → 1/c', '#38BDF8'],
    ['I', 'Invariant points: y = ±1', '#56D69B'],
    ['E', 'Extrema flip: (a, 1/b)', '#FFE45C'],
  ].map(([ch, txt, col], i) => {
    const g = G(recG); tr(g, 32, -54 + i * 54);
    E('rect', { x: 0, y: -20, width: 34, height: 34, rx: 8, fill: 'rgba(255,255,255,0.1)', stroke: col, 'stroke-width': 2 }, g);
    T(g, 17, 4, ch, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(g, 46, 4, txt, { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
    return g;
  });

  T(recG, 0, 192, 'Sign NEVER changes: negative min (a, −2) flips to negative max (a, −1/2)!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. Squared Graph Compare ('sq1')
  const cSq = ibmaaCompare(d.fg,
    { title: 'y = |f(x)|  (MODULUS)', col: '#38BDF8', body: '• Simple zeros become **sharp corners (cusps)**\n• Height preserved: **|−2| = +2**\n• Reflects negative region directly' },
    { title: 'y = [f(x)]²  (SQUARED)', col: '#56D69B', body: '• Simple zeros become **SMOOTH tangent minima**!\n• **0** & **1** fixed · **(0,1)** shrinks · **>1** grows\n• Always **≥ 0** (NEVER sharp corners!)' },
    { w: 720 });

  // 5. Rational Inequality Trap ('ineq1')
  const cIneq1 = ibmaaCompare(d.fg,
    { title: '✗ NEVER MULTIPLY BY (x+3)', col: '#FF6B6B', body: '**(2x − 1)/(x + 3) > 1**\nMultiplying by **(x + 3)** fails!\nWhen **x < −3**, **(x + 3) < 0** and **FLIPS** the sign!' },
    { title: '✓ SUBTRACT 1 & COMBINE', col: '#56D69B', body: '**(2x − 1)/(x + 3) − (x + 3)/(x + 3) > 0**\nSimplify to ONE fraction:\n**(x − 4) / (x + 3) > 0** ✓' },
    { w: 720 });

  // 6. Animated Sign Chart ('ineq2')
  const scG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, scG);
  T(scG, 0, -162, '[HL] SIGN CHART: (x − 4)/(x + 3) > 0', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scG, 0, -122, 'Criticals: x = −3 (denominator zero → EXCLUDED!) and x = 4', { size: 18.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Number line
  E('line', { x1: -305, y1: -10, x2: 305, y2: -10, stroke: '#94A3B8', 'stroke-width': 4 }, scG);
  // Two open circles at -110 (-3) and +110 (4)
  E('circle', { cx: -110, cy: -10, r: 10, fill: '#0F172A', stroke: '#FF6B6B', 'stroke-width': 4 }, scG);
  E('circle', { cx: 110, cy: -10, r: 10, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 4 }, scG);
  T(scG, -110, 34, 'x = −3 (excl.)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(scG, 110, 34, 'x = 4', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const reg1 = G(scG); tr(reg1, -210, -56);
  E('rect', { x: -75, y: -28, width: 150, height: 56, rx: 12, fill: 'rgba(34,197,94,0.22)', stroke: '#56D69B', 'stroke-width': 2.5 }, reg1);
  T(reg1, 0, 8, '(−)/(−) =  + ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const reg2 = G(scG); tr(reg2, 0, -56);
  E('rect', { x: -75, y: -28, width: 150, height: 56, rx: 12, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, reg2);
  T(reg2, 0, 8, '(−)/(+) =  − ✗', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  const reg3 = G(scG); tr(reg3, 210, -56);
  E('rect', { x: -75, y: -28, width: 150, height: 56, rx: 12, fill: 'rgba(34,197,94,0.22)', stroke: '#56D69B', 'stroke-width': 2.5 }, reg3);
  T(reg3, 0, 8, '(+)/(+) =  + ✓', { size: 21, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -275, y: 78, width: 550, height: 92, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, scG);
  T(scG, 0, 118, 'SOLUTION:   x < −3   or   x > 4', { size: 27, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(scG, 0, 152, 'Even for ≥ 0, denominator zeros are ALWAYS excluded!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 7. Modulus Inequality Steps ('modin')
  const modSteps = ibmaaSteps(d.fg, '[HL] MODULUS RULES & SOLVING |2x − 5| < x + 1', [
    ['RULES', '**|A|<B ⇔ −B<A<B** (B>0) · **|A|<|B| ⇔ A²<B²**'],
    ['LEFT', '−(x + 1) < 2x − 5  →  4 < 3x  →  **x > 4/3**'],
    ['RIGHT', '2x − 5 < x + 1  →  **x < 6**  (with x > −1)'],
    ['CHECK', 'Combined: **4/3 < x < 6** · Always verify **B ≥ 0**!'],
  ], { w: 735, stroke: IBMAA.emerald });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('mod2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('rec1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('sq1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('ineq1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('ineq2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('modin') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(m1G, at('mod1') + 0.05, end('mod1') + 0.25, 780, 385);
  d.pop(m2G, at('mod2') + 0.05, end('mod2') + 0.25, 780, 385);
  d.pop(recG, at('rec1') + 0.05, end('rec1') + 0.25, 780, 385);
  d.pop(cSq, at('sq1') + 0.05, end('sq1') + 0.2, 785, 380);
  d.pop(cIneq1, at('ineq1') + 0.05, end('ineq1') + 0.2, 785, 380);
  d.pop(scG, at('ineq2') + 0.05, end('ineq2') + 0.2, 780, 380);
  d.pop(modSteps, at('modin') + 0.05, S.D + 5, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('mod1') && t <= end('mod1') + 0.3) {
      const f = clamp((t - at('mod1')) / Math.max(1, end('mod1') - at('mod1')));
      const p = easeOut(clamp((f - 0.12) / 0.45));
      const pts = [];
      for (let x = -1; x <= 3.01; x += 0.2) {
        const yOrig = x * x - 2 * x - 3;
        pts.push([m1x(x), m1y(lerp(yOrig, -yOrig, p))]);
      }
      attr(flipArc, 'd', openPath(pts));
      op(cusp1, clamp((f - 0.3) * 4)); op(cusp2, clamp((f - 0.3) * 4));
    }
    if (t >= at('mod2') && t <= end('mod2') + 0.3) {
      const f = clamp((t - at('mod2')) / Math.max(1, end('mod2') - at('mod2')));
      op(oldLPath, 1 - 0.72 * clamp(f * 3));
      const mp = easeOut(clamp((f - 0.22) / 0.42));
      attr(mirLPath, 'stroke-dashoffset', (1 - mp).toFixed(4));
      op(rNeg, clamp((f - 0.48) * 4)); op(rNegLbl, clamp((f - 0.48) * 4));
      op(yCusp, clamp(f * 4)); op(rPos, clamp(f * 4));
    }
    if (t >= at('rec1') && t <= end('rec1') + 0.3) {
      const f = clamp((t - at('rec1')) / Math.max(1, end('rec1') - at('rec1')));
      const pulse = 0.55 + 0.45 * wave(t, 1.2);
      op(rVA1, pulse); op(rVA2, pulse);
      attr(bLeft, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.1) * 3))).toFixed(4));
      attr(bMid, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.24) * 3))).toFixed(4));
      attr(bRight, 'stroke-dashoffset', (1 - easeOut(clamp((f - 0.36) * 3))).toFixed(4));
      op(maxPt, clamp((f - 0.45) * 4));
      zaie.forEach((g, i) => op(g, clamp((f - 0.08 - i * 0.18) * 5)));
    }
    if (t >= at('ineq2') && t <= end('ineq2') + 0.3) {
      const f = clamp((t - at('ineq2')) / Math.max(1, end('ineq2') - at('ineq2')));
      op(reg1, clamp(f * 5));
      op(reg2, clamp((f - 0.22) * 5));
      op(reg3, clamp((f - 0.42) * 5));
    }
    if (t >= at('modin')) {
      const f = clamp((t - at('modin')) / Math.max(1, end('modin') - at('modin')));
      modSteps.step(1 + f * 4.2);
    }
  };
});
