/* Scene 5: 2E Parity & restricted inverses [HL].
   Even vs Odd compare (f(-x) = f(x) vs -f(x)), Algebraic parity proof x^3/(x^2+4) + x=2 counterexample,
   Self-inverse f(f(x))=x & linear rational a+d=0, Restricted-domain HLT monotonicity card,
   SHOWPIECE Animated Restricted-Domain Parabola (x-3)^2 - 4 dimming x<3 & reflecting x>=3 across y=x,
   and Sign-lock panel choosing g^-1(x) = 3 + sqrt(x + 4) (x >= -4) vs minus branch. */
scene('parity', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. Even vs Odd Compare ('par1')
  const cPar = ibmaaCompare(d.fg,
    { title: 'EVEN: f(−x) = f(x)', col: '#38BDF8', body: '• **y-axis mirror symmetry**\n• Examples: **x², cos x, |x|**\n• Needs a **symmetric domain**\n• Most functions (e.g. **eˣ**) are neither!' },
    { title: 'ODD: f(−x) = −f(x)', col: '#56D69B', body: '• **180° origin rotational symmetry**\n• Examples: **x³, sin x, 1/x**\n• If **0** in domain, **f(0) = 0**!\n• Needs a **symmetric domain**' },
    { w: 720 });

  // 2. Algebraic Proof & x=2 Trap ('par2')
  const prfSteps = ibmaaSteps(d.fg, '[HL] PARITY PROOF: f(x) = x³/(x² + 4) — NEVER TEST x = 2!', [
    ['TRAP', '**x³ + x² − 4** has f(2)=8=−f(−2) yet is **NEITHER**!'],
    ['SUB −x', 'f(−x) = **(−x)³ / ((−x)² + 4)**  for ALL x'],
    ['SIMPLIFY', 'f(−x) = **−x³ / (x² + 4) = −f(x)**'],
    ['VERDICT', 'Holds for all x ∈ ℝ → **f is strictly ODD** ✓'],
  ], { w: 720, stroke: IBMAA.violet });

  // 3. Self-Inverse Card ('self1')
  const cSelf = ibmaaCard(d.fg,
    '**[HL] SELF-INVERSE FUNCTIONS:**\n• Defined by **f⁻¹(x) = f(x)**, equivalently **f(f(x)) = x** on its domain\n• Graph is **symmetric across the mirror line y = x**\n• **Linear rational shortcut:** **f(x) = (ax + b)/(cx + d)** (**ad ≠ bc**) is self-inverse\n  if and only if **a + d = 0** (so VA **x = −d/c** equals HA **y = a/c**)!',
    { w: 715, size: 22, tab: 'HL · SELF-INVERSE TEST', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#FFE45C' });

  // 4. Restricted Domain Monotonicity ('rest1')
  const cRest1 = ibmaaCard(d.fg,
    '**[HL] RESTRICTING A MANY-TO-ONE DOMAIN:**\n• Full quadratics fail the **horizontal line test** on **ℝ**\n• Restrict domain to ONE **monotonic** branch (strictly increasing OR decreasing)\n• Cut right at the **vertex (turning point)** so the inverse exists on the largest branch!',
    { w: 710, size: 22.5, tab: 'HL · MONOTONIC BRANCHES', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#FFE45C' });

  // 5. SHOWPIECE: Animated Restricted Parabola g(x) = (x - 3)^2 - 4 ('rest2')
  const rpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, rpG);
  T(rpG, 0, -180, '[HL] RESTRICTED INVERSE: g(x) = x² − 6x + 5 = (x − 3)² − 4', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-200, 35), 1 unit = 25 px
  const rx = x => -200 + x * 25, ry = y => 35 - y * 25;
  E('line', { x1: -328, y1: 35, x2: -6, y2: 35, stroke: '#64748B', 'stroke-width': 2 }, rpG);
  E('line', { x1: -200, y1: -135, x2: -200, y2: 158, stroke: '#64748B', 'stroke-width': 2 }, rpG);
  // Mirror line y = x
  E('line', { x1: rx(-4.6), y1: ry(-4.6), x2: rx(6.6), y2: ry(6.6), stroke: '#94A3B8', 'stroke-width': 2, 'stroke-dasharray': '6 5' }, rpG);
  T(rpG, rx(4.7), ry(6.1), 'y = x', { size: 15.5, weight: 800, fill: '#CBD5E1' });

  // Left discarded branch x in [0..3]
  const leftB = [];
  for (let x = 0.0; x <= 3.01; x += 0.2) leftB.push([rx(x), ry((x - 3) * (x - 3) - 4)]);
  const leftPath = E('path', { d: openPath(leftB), fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-dasharray': '6 5' }, rpG);
  const leftLbl = T(rpG, rx(-1.3), ry(4.7), 'drop x<3', { size: 14.5, weight: 800, fill: '#FCA5A5' });

  // Kept right branch x in [3..6]
  const rightB = [];
  for (let x = 3.0; x <= 6.05; x += 0.2) rightB.push([rx(x), ry((x - 3) * (x - 3) - 4)]);
  const rightPath = E('path', { d: openPath(rightB), fill: 'none', stroke: '#60A5FA', 'stroke-width': 4.5 }, rpG);
  const vertDot = E('circle', { cx: rx(3), cy: ry(-4), r: 6.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, rpG);
  T(rpG, rx(3) + 10, ry(-4) + 16, 'vertex (3, −4)', { size: 15, weight: 800, fill: '#FFE45C' });
  T(rpG, rx(4.95), ry(0.8), 'g(x), x≥3', { size: 15, weight: 800, fill: '#60A5FA' });

  // Inverse g^-1(x) = 3 + sqrt(x + 4) for x in [-4..5]
  const invB = [];
  for (let x = -4.0; x <= 5.05; x += 0.25) invB.push([rx(x), ry(3 + Math.sqrt(Math.max(0, x + 4)))]);
  const invPath = E('path', { d: openPath(invB), fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, rpG);
  const invDot = E('circle', { cx: rx(-4), cy: ry(3), r: 6.5, fill: '#56D69B', stroke: '#0F172A', 'stroke-width': 2 }, rpG);
  const invLbl = T(rpG, rx(-4.6), ry(4.0), '(−4, 3)', { size: 15, weight: 800, fill: '#56D69B' });

  // Right-hand algebra box
  E('rect', { x: 16, y: -136, width: 316, height: 294, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, rpG);
  T(rpG, 174, -100, 'COMPLETE SQUARE & SWAP', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(rpG, 32, -60, '1. **g(x) = (x − 3)² − 4**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#38BDF8', font: FB });
  T(rpG, 32, -26, '2. Largest x ≥ k: **x ≥ 3**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
  T(rpG, 32, 8, '   Range of g: **y ≥ −4**', { size: 17.5, weight: 700, fill: '#CBD5E1', boldFill: '#FFE45C', font: FB });
  T(rpG, 32, 46, '3. Swap: **x = (y − 3)² − 4**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#BAE6FD', font: FB });
  T(rpG, 32, 82, '4. **(y − 3)² = x + 4**', { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#BAE6FD', font: FB });
  T(rpG, 32, 118, '   **y = 3 ± √(x + 4)**', { size: 20, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });

  T(rpG, 0, 192, 'Vertex (3, −4) swaps cleanly to start point (−4, 3) on g⁻¹!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. Sign Lock Compare ('rest3')
  const cSign = ibmaaCompare(d.fg,
    { title: '✓ DOMAIN x ≥ 3 → PLUS', col: '#56D69B', body: 'Range of **g⁻¹** must match **y ≥ 3**:\n• Pick **+√**: **g⁻¹(x) = 3 + √(x + 4)**\n• Domain of **g⁻¹**: **x ≥ −4** ✓' },
    { title: 'IF DOMAIN x ≤ 3 → MINUS', col: '#F5B731', body: 'Range of **g⁻¹** must match **y ≤ 3**:\n• Pick **−√**: **g⁻¹(x) = 3 − √(x + 4)**\n• Domain of **g⁻¹**: **x ≥ −4** ✓' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('par2') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('self1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('rest1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('rest2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rest3') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(cPar, at('par1') + 0.05, end('par1') + 0.2, 780, 380);
  d.pop(prfSteps, at('par2') + 0.05, end('par2') + 0.2, 780, 385);
  d.pop(cSelf, at('self1') + 0.05, end('self1') + 0.2, 785, 375);
  d.pop(cRest1, at('rest1') + 0.05, end('rest1') + 0.2, 785, 375);
  d.pop(rpG, at('rest2') + 0.05, end('rest2') + 0.25, 780, 385);
  d.pop(cSign, at('rest3') + 0.05, S.D + 5, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('par2') && t <= end('par2') + 0.3) {
      const f = clamp((t - at('par2')) / Math.max(1, end('par2') - at('par2')));
      prfSteps.step(1 + f * 4.2);
    }
    if (t >= at('rest2') && t <= end('rest2') + 0.3) {
      const f = clamp((t - at('rest2')) / Math.max(1, end('rest2') - at('rest2')));
      const dim = 1 - 0.65 * clamp((f - 0.15) * 3);
      op(leftPath, dim); op(leftLbl, dim);
      op(vertDot, clamp(f * 4));
      const ip = easeOut(clamp((f - 0.35) / 0.4));
      attr(invPath, 'stroke-dashoffset', (1 - ip).toFixed(4));
      op(invDot, clamp((f - 0.35) * 4)); op(invLbl, clamp((f - 0.35) * 4));
    }
  };
});
