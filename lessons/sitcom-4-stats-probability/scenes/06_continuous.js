/* Scene 6: 4 Continuous PDFs & CDFs [HL].
   Animated Uniform Density f(x)=2 on [0, 0.5] (area = 1),
   Piecewise CDF & Median Worked Example (f(x)=kx on [0,4] -> k=1/8, m=2*sqrt(2)),
   SHOWPIECE Dual Skewed PDF Area-Split (Mode < Median < Mean) & Piecewise Triangle (Mode=2, m=sqrt(3)),
   Mode Endpoints & Quartiles Warning, Expectation/Variance & Linear Scaling,
   Quadratic PDF Worked Example (f(x)=(3/8)x^2 on [0,2] -> E=3/2, Var=3/20, Var(4X-7)=12/5),
   and Paper 2 M1 Limit Hygiene + Heavy-Tailed Pareto Infinite Mean. */
scene('continuous', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma');

  // 1. Uniform Density f(x) = 2 on [0, 0.5] ('dens1')
  const densG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, densG);
  T(densG, 0, -172, '[HL] PDF IS DENSITY (PER WIDTH), NOT PROBABILITY!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left axes: f(x) = 2 on [0, 0.5]
  E('line', { x1: -295, y1: 68, x2: -15, y2: 68, stroke: '#94A3B8', 'stroke-width': 2.5 }, densG);
  E('line', { x1: -265, y1: -120, x2: -265, y2: 88, stroke: '#94A3B8', 'stroke-width': 2.5 }, densG);
  T(densG, -276, -110, 'f(x)', { size: 17, weight: 800, anchor: 'end', fill: '#94A3B8' });
  T(densG, -15, 92, 'x', { size: 17, weight: 800, fill: '#94A3B8' });

  // Reference dashed line at height 1
  E('line', { x1: -265, y1: -10, x2: -45, y2: -10, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '5 4' }, densG);
  T(densG, -276, -4, '1', { size: 16, weight: 700, anchor: 'end', fill: '#94A3B8' });
  T(densG, -276, -82, '2', { size: 18, weight: 800, anchor: 'end', fill: '#A78BFA' });
  T(densG, -265, 94, '0', { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(densG, -135, 94, '0.5', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const uRect = E('rect', { x: -265, y: -88, width: 130, height: 156, fill: 'rgba(167,139,250,0.34)', stroke: '#A78BFA', 'stroke-width': 3.5 }, densG);
  const uLbl = T(densG, -200, -4, 'Area = 1\n(2 × 0.5)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right rules box
  E('rect', { x: 12, y: -124, width: 318, height: 222, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#56D69B', 'stroke-width': 2.5 }, densG);
  T(densG, 171, -90, 'VALID PDF AXIOMS:', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(densG, 30, -52, '1.  f(x) ≥ 0  for all real x', { size: 18, weight: 800, fill: '#FFFFFF', font: FB });
  T(densG, 30, -14, '2.  ∫(−∞ to ∞) f(x) dx = 1', { size: 18, weight: 800, fill: '#FFE45C', font: FB });
  T(densG, 30, 26, '• P(a ≤ X ≤ b) = ∫ₐᵇ f(x) dx', { size: 17.5, weight: 700, fill: '#E2E8F0', font: FB });
  T(densG, 30, 66, '• P(X = c) = 0  →  ≤ and < match!', { size: 17.5, weight: 800, fill: '#7DD3FC', font: FB });

  // Bottom bar
  E('rect', { x: -325, y: 120, width: 650, height: 66, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, densG);
  T(densG, 0, 160, 'Tall, narrow PDFs CAN exceed 1 — only AREA must equal 1!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. CDF Calculus Bridge & Linear PDF Worked Example ('cdf1')
  const cdfSteps = ibmaaSteps(d.fg, '[HL] PDF f(x) = kx ON [0, 4]: FIND k, CDF F(x) & MEDIAN', [
    ['AREA = 1', '∫₀⁴ kx dx = [kx²/2]₀⁴ = 8k = 1  →  **k = 1/8**'],
    ['CDF F(x)', 'F(x) = ∫₀ˣ (t/8) dt  =  **x² / 16**  on [0, 4]'],
    ['PIECEWISE', '**0** (x < 0),  **x²/16** (0 ≤ x ≤ 4),  **1** (x > 4)!'],
    ['MEDIAN m', 'm²/16 = 1/2 → m² = 8 → **m = 2√2** (reject −2√2)'],
  ], { w: 720, stroke: IBMAA.violet });

  // 3. SHOWPIECE: Dual Skewed PDF Area-Split & Piecewise Triangle Mode/Median ('skew1')
  const skewG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, skewG);
  T(skewG, 0, -184, '[HL] MODE, MEDIAN (AREA = 0.5) & MEAN (BALANCE POINT)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left Panel: Smooth right-skewed PDF (Mode < Median < Mean)
  E('rect', { x: -332, y: -154, width: 318, height: 278, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#38BDF8', 'stroke-width': 2 }, skewG);
  T(skewG, -173, -124, 'RIGHT-SKEWED PDF', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const skFill = E('path', { d: 'M-304,58 C-284,-6 -262,-68 -232,-68 C-210,-68 -195,-44 -184,-30 L-184,58 Z', fill: 'rgba(96,165,250,0.34)' }, skewG);
  E('path', { d: 'M-304,58 C-284,-6 -262,-68 -232,-68 C-202,-68 -178,-18 -138,16 C-100,46 -62,55 -34,58', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3 }, skewG);
  E('line', { x1: -312, y1: 58, x2: -28, y2: 58, stroke: '#94A3B8', 'stroke-width': 2 }, skewG);
  // Mode (-232), Median (-184), Mean (-154)
  E('line', { x1: -232, y1: -68, x2: -232, y2: 58, stroke: '#F06A8A', 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }, skewG);
  E('circle', { cx: -232, cy: -68, r: 5, fill: '#F06A8A' }, skewG);
  E('line', { x1: -184, y1: -30, x2: -184, y2: 58, stroke: '#FFE45C', 'stroke-width': 2.6 }, skewG);
  E('line', { x1: -154, y1: 2, x2: -154, y2: 58, stroke: '#56D69B', 'stroke-width': 2.2, 'stroke-dasharray': '4 3' }, skewG);
  T(skewG, -238, 22, '0.5', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(skewG, -242, 80, 'Mode', { size: 14.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(skewG, -184, 80, 'Med', { size: 14.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(skewG, -138, 80, 'Mean', { size: 14.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(skewG, -173, 108, 'Mode < Median < Mean', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right Panel: Piecewise Triangle [0,2] x/3 and (2,3] (2/3)(3-x)
  E('rect', { x: 14, y: -154, width: 318, height: 278, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#A78BFA', 'stroke-width': 2 }, skewG);
  T(skewG, 173, -124, 'PIECEWISE TRIANGLE [0, 3]', { size: 18, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Map x in [0, 3] -> px = 46 + x * 84; y = 58 - f * 175 (peak 2/3 -> 58 - 117 = -59)
  const tx = x => 46 + x * 84;
  const ty = f => 58 - f * 175;
  const xM = tx(Math.sqrt(3)), yM = ty(Math.sqrt(3) / 3);
  const triArea = E('polygon', { points: `${tx(0)},58 ${xM.toFixed(1)},${yM.toFixed(1)} ${xM.toFixed(1)},58`, fill: 'rgba(34,197,94,0.34)' }, skewG);
  E('polyline', { points: `${tx(0)},58 ${tx(2)},${ty(2 / 3).toFixed(1)} ${tx(3)},58`, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3 }, skewG);
  E('line', { x1: 36, y1: 58, x2: 312, y2: 58, stroke: '#94A3B8', 'stroke-width': 2 }, skewG);
  E('line', { x1: tx(2), y1: ty(2 / 3), x2: tx(2), y2: 58, stroke: '#F06A8A', 'stroke-width': 2, 'stroke-dasharray': '4 3' }, skewG);
  E('circle', { cx: tx(2), cy: ty(2 / 3), r: 5.5, fill: '#F06A8A' }, skewG);
  const triMed = E('line', { x1: xM, y1: yM, x2: xM, y2: 58, stroke: '#56D69B', 'stroke-width': 2.8 }, skewG);
  T(skewG, tx(2), ty(2 / 3) - 14, 'Mode = 2 (2/3)', { size: 15, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(skewG, tx(0), 80, '0', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(skewG, xM - 6, 80, '√3', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(skewG, tx(2) + 8, 80, '2', { size: 15, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(skewG, tx(3), 80, '3', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(skewG, 173, 108, 'Area[0,2] = 2/3 > 1/2 → m = √3!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom bar
  E('rect', { x: -332, y: 140, width: 664, height: 60, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, skewG);
  T(skewG, 0, 177, 'Check first-piece area BEFORE solving F(m) = 0.5 on piecewise PDFs!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Mode Endpoints & Quartiles Warning ('mode1')
  const cMode = ibmaaCard(d.fg,
    '**[HL] MODE & QUARTILE TRAPS:**\n• **Mode** = **global maximum** of **f(x)** on support — NOT just **f\'(x) = 0**!\n• ALWAYS check **endpoints & corners** (e.g. **f(x) = 2x** on **[0, 1]** peaks at **x = 1**!)\n• **Quartiles:** solve **F(Q₁) = 0.25** and **F(Q₃) = 0.75**\n• Explicitly **reject** any quadratic/cubic root outside the support!',
    { w: 710, size: 21.5, tab: 'HL · CHECK ENDPOINTS', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

  // 5. Expectation, Variance & Linear Transformations ('ev1')
  const cEv = ibmaaCard(d.fg,
    '**[HL] EXPECTATION, VARIANCE & LINEAR SCALING:**\n• **E(X) = ∫ x f(x) dx**   ·   **E(g(X)) = ∫ g(x) f(x) dx**\n• **Var(X) = E(X²) − [E(X)]² ≥ 0**   (NEVER negative!)\n  Hook: **Mean of the Squares minus Square of the Mean!**\n• All RVs: **E(aX + b) = a E(X) + b**  ·  **Var(aX + b) = a² Var(X)**!',
    { w: 715, size: 21.5, tab: 'HL · AHL 4.14 FORMULAS', tabCol: '#6D28D9', stroke: IBMAA.gold, boldFill: '#FFE45C' });

  // 6. Quadratic PDF Worked Example ('exhl2')
  const qSteps = ibmaaSteps(d.fg, '[HL] f(x) = (3/8)x² ON [0, 2]: E(X), Var(X), Var(4X − 7)', [
    ['E(X)', '(3/8) ∫₀² x³ dx = (3/8)[x⁴/4]₀²  =  **3/2**'],
    ['E(X²)', '(3/8) ∫₀² x⁴ dx = (3/8)[x⁵/5]₀²  =  **12/5**'],
    ['Var(X)', '12/5 − (3/2)² = 12/5 − 9/4  =  **3/20**'],
    ['SCALE', 'Var(4X − 7) = 4² × (3/20) = 16 × 3/20 = **12/5**'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 7. Paper 2 M1 Limit Tip & Heavy-Tailed Pareto ('pareto')
  const cPar = ibmaaCompare(d.fg,
    { title: 'PAPER 2 (GDC) M1 TIP', col: '#38BDF8', body: '**Evaluating E(X) & E(X²):**\n• Use TI-Nspire numerical integration\n• ALWAYS write the **exact integral & limits** for Method (M1) marks!' },
    { title: 'PARETO HEAVY TAIL', col: '#FFE45C', body: '**f(x) = 1/x² on [1, ∞):**\n• Total area = **1**, median **m = 2**\n• Yet **E(X) = ∫ (1/x) dx = ∞**!\n• Famous finance & actuary caution!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { sigma: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('cdf1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('skew1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('mode1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('ev1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('exhl2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pareto') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(densG, at('dens1') + 0.05, end('dens1') + 0.2, 780, 380);
  d.pop(cdfSteps, at('cdf1') + 0.05, end('cdf1') + 0.2, 780, 385);
  d.pop(skewG, at('skew1') + 0.05, end('skew1') + 0.25, 780, 385);
  d.pop(cMode, at('mode1') + 0.05, end('mode1') + 0.2, 785, 380);
  d.pop(cEv, at('ev1') + 0.05, end('ev1') + 0.2, 780, 380);
  d.pop(qSteps, at('exhl2') + 0.05, end('exhl2') + 0.2, 780, 385);
  d.pop(cPar, at('pareto') + 0.05, end('pareto') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('dens1') && t <= end('dens1') + 0.3) {
      const f = clamp((t - at('dens1')) / Math.max(1, end('dens1') - at('dens1')));
      const hp = easeOut(clamp(f * 3.5));
      attr(uRect, 'y', 68 - 156 * hp);
      attr(uRect, 'height', 156 * hp);
      op(uLbl, clamp((hp - 0.5) * 3));
    }
    if (t >= at('cdf1') && t <= end('cdf1') + 0.3) {
      const f = clamp((t - at('cdf1')) / Math.max(1, end('cdf1') - at('cdf1')));
      cdfSteps.step(1 + f * 4.2);
    }
    if (t >= at('skew1') && t <= end('skew1') + 0.3) {
      const f = clamp((t - at('skew1')) / Math.max(1, end('skew1') - at('skew1')));
      op(skFill, clamp(f * 3.5));
      op(triArea, clamp((f - 0.42) * 3.5));
      op(triMed, clamp((f - 0.5) * 4));
    }
    if (t >= at('exhl2') && t <= end('exhl2') + 0.3) {
      const f = clamp((t - at('exhl2')) / Math.max(1, end('exhl2') - at('exhl2')));
      qSteps.step(1 + f * 4.2);
    }
  };
});
