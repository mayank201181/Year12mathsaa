/* Scene 4: 5B Volumes of revolution [HL].
   SHOWPIECE Animated 3D Solid of Revolution with glowing circular wafer scanning a -> b + x-axis vs y-axis cards + rocket nozzle,
   Hollow Washer cross-section contrasting R^2 - r^2 vs (R - r)^2 + bounding cylinder check,
   Worked volume + inverse-trig y = 1/sqrt(4 + x^2) on [0, 2] -> pi^2 / 8,
   Split y-axis rotation of y = sqrt(x) (32pi/5) & Gabriel's Horn paradox (infinite area, finite volume pi). */
scene('volumes', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('euler'); d.who('dr_wong'); d.who('isha'); d.who('sigma');

  // 1. SHOWPIECE: Animated 3D Solid of Revolution + x/y Axis Cards ('disk1')
  const diskG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, diskG);
  T(diskG, 0, -182, '[HL] VOLUMES OF REVOLUTION: DISK METHOD (2π TURN)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top 3D solid viewport (-328..328, -150..62)
  E('rect', { x: -328, y: -150, width: 656, height: 214, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, diskG);
  // Central x-axis at y = -44
  E('line', { x1: -300, y1: -44, x2: 300, y2: -44, stroke: '#94A3B8', 'stroke-width': 1.8, 'stroke-dasharray': '6 4' }, diskG);
  E('line', { x1: -264, y1: 50, x2: -264, y2: -136, stroke: '#94A3B8', 'stroke-width': 1.8 }, diskG);
  T(diskG, 306, -40, 'x', { size: 16, weight: 800, fill: '#E2E8F0' });
  T(diskG, -256, -126, 'y', { size: 16, weight: 800, fill: '#E2E8F0' });

  // Smooth profile radius r(u) for u in [0, 1], x from -210 to 190 (len 400)
  const radAt = u => 30 + 52 * Math.sqrt(u + 0.08);
  let topP = '', botP = '', fillP = 'M-210,' + (-44 - radAt(0)).toFixed(1) + ' ';
  for (let i = 0; i <= 32; i++) {
    const u = i / 32, x = -210 + u * 400, r = radAt(u);
    topP += (i ? 'L' : 'M') + x.toFixed(1) + ',' + (-44 - r).toFixed(1) + ' ';
    botP += (i ? 'L' : 'M') + x.toFixed(1) + ',' + (-44 + r).toFixed(1) + ' ';
    fillP += `L${x.toFixed(1)},${(-44 - r).toFixed(1)} `;
  }
  for (let i = 32; i >= 0; i--) {
    const u = i / 32, x = -210 + u * 400, r = radAt(u);
    fillP += `L${x.toFixed(1)},${(-44 + r).toFixed(1)} `;
  }
  fillP += 'Z';
  E('path', { d: fillP, fill: 'rgba(56,189,248,0.14)' }, diskG);
  E('ellipse', { cx: -210, cy: -44, rx: 12, ry: radAt(0), fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 1.8 }, diskG);
  E('ellipse', { cx: 190, cy: -44, rx: 22, ry: radAt(1), fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.2 }, diskG);
  E('path', { d: topP, fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5 }, diskG);
  E('path', { d: botP, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, diskG);

  // Scanning glowing disk slice
  const sliceG = G(diskG);
  const sRect = E('rect', { x: -10, y: -112, width: 20, height: 136, fill: 'rgba(245,183,49,0.34)' }, sliceG);
  const sEllL = E('ellipse', { cx: -10, cy: -44, rx: 16, ry: 68, fill: 'rgba(245,183,49,0.26)', stroke: '#FFE45C', 'stroke-width': 2.2 }, sliceG);
  const sEllR = E('ellipse', { cx: 10, cy: -44, rx: 16, ry: 68, fill: 'rgba(245,183,49,0.42)', stroke: '#FFE45C', 'stroke-width': 2.5 }, sliceG);
  const sRad = E('line', { x1: 10, y1: -44, x2: 10, y2: -112, stroke: '#FFFFFF', 'stroke-width': 2.5 }, sliceG);
  const sLbl = T(sliceG, 32, -78, 'r = f(x)', { size: 16, weight: 800, fill: '#FFE45C' });
  T(diskG, -210, 44, 'a', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(diskG, 190, 56, 'b', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(diskG, -222, -126, 'dV = π [f(x)]² dx · Rocket nozzles!', { size: 15.5, weight: 800, fill: '#BAE6FD', font: FB });

  // Bottom side-by-side x-axis vs y-axis formulas
  E('rect', { x: -328, y: 80, width: 318, height: 118, rx: 12, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, diskG);
  T(diskG, -169, 110, 'ABOUT THE x-AXIS', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(diskG, -169, 146, 'V = π ∫ₐᵇ y² dx', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(diskG, -169, 178, 'Radius y · thickness dx · x-limits', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: 10, y: 80, width: 318, height: 118, rx: 12, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, diskG);
  T(diskG, 169, 110, 'ABOUT THE y-AXIS', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(diskG, 169, 146, 'V = π ∫_c^d x² dy', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(diskG, 169, 178, 'Rewrite x² in y · CONVERT to y-limits!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Hollow Washer Cross-Section & Trap ('wash1')
  const washG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, washG);
  T(washG, 0, -182, '[HL] HOLLOW WASHER (RING) BETWEEN TWO CURVES', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Washer ring graphic
  E('rect', { x: -328, y: -148, width: 256, height: 268, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, washG);
  E('circle', { cx: -200, cy: -18, r: 92, fill: 'rgba(56,189,248,0.34)', stroke: '#38BDF8', 'stroke-width': 3.5 }, washG);
  E('circle', { cx: -200, cy: -18, r: 46, fill: '#0F172A', stroke: '#F06A8A', 'stroke-width': 3 }, washG);
  E('line', { x1: -200, y1: -18, x2: -135, y2: -83, stroke: '#38BDF8', 'stroke-width': 3 }, washG);
  E('line', { x1: -200, y1: -18, x2: -154, y2: -18, stroke: '#F06A8A', 'stroke-width': 3 }, washG);
  E('circle', { cx: -200, cy: -18, r: 4, fill: '#FFFFFF' }, washG);
  T(washG, -154, -64, 'R', { size: 20, weight: 800, fill: '#38BDF8' });
  T(washG, -172, -24, 'r', { size: 19, weight: 800, fill: '#F06A8A' });
  T(washG, -200, 102, 'Area = πR² − πr² = π(R² − r²)', { size: 15.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Right: Right vs Wrong + Cylinder sanity check
  const wGood = G(washG);
  E('rect', { x: -56, y: -148, width: 384, height: 102, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, wGood);
  T(wGood, 136, -116, '✓  TRUE WASHER VOLUME', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(wGood, 136, -80, 'V = π ∫ₐᵇ (y_outer² − y_inner²) dx', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(wGood, 136, -54, 'Outer solid minus inner hole!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  const wBad = G(washG);
  E('rect', { x: -56, y: -28, width: 384, height: 92, rx: 14, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, wBad);
  T(wBad, 136, 4, '✗  NEVER SQUARE THE DIFFERENCE!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wBad, 136, 38, 'π ∫ (R − r)² dx  ≠  π ∫ (R² − r²) dx', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -56, y: 80, width: 384, height: 42, rx: 10, fill: 'rgba(255,255,255,0.06)', stroke: '#475569', 'stroke-width': 1.8 }, washG);
  T(washG, 136, 107, 'Sanity check: V < bounding cylinder π R² h!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -328, y: 140, width: 656, height: 56, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, washG);
  T(washG, 0, 175, 'HOOK: "Square First, Subtract Second, Multiply by Pi!"', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Worked Volume + Inverse-Trig ('ex4')
  const ex4Steps = ibmaaSteps(d.fg, '[HL] VOLUME: y = 1/√(4 + x²) ON [0, 2] ABOUT x-AXIS', [
    ['FORMULA', 'V = **π ∫₀² y² dx**  (don’t drop **π**!)'],
    ['SQUARE y', 'y² = 1/(4 + x²) = **1 / (2² + x²)**   (**a = 2**)'],
    ['ARCTAN', 'V = π **[(1/2) arctan(x/2)]₀²**  (carries **1/2**!)'],
    ['EVALUATE', 'π[(1/2)(π/4) − 0] = (π/2)(π/4) = **π² / 8** ✓'],
  ], { w: 735, stroke: IBMAA.sky });

  // 4. Split y-axis Check (y = sqrt(x)) & Gabriel's Horn ('horn1')
  const hornG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, hornG);
  T(hornG, 0, -182, '[HL] y-AXIS VOLUME CHECK  &  GABRIEL’S HORN PARADOX', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: y = sqrt(x) rotated about y-axis, y in [0, 2]
  E('rect', { x: -328, y: -146, width: 318, height: 332, rx: 14, fill: 'rgba(86,214,155,0.1)', stroke: '#56D69B', 'stroke-width': 2.5 }, hornG);
  T(hornG, -169, -112, 'ABOUT THE y-AXIS: y = √x', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hornG, -169, -76, 'Region: y = √x, y-axis, y = 2', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(hornG, -169, -40, '1. Rewrite x in y:  x = y²', { size: 17, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(hornG, -169, -4,  '2. Square radius:  x² = y⁴', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(hornG, -169, 32,  '3. Use y-limits  y = 0  to  y = 2:', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  E('rect', { x: -306, y: 54, width: 274, height: 56, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#56D69B', 'stroke-width': 2 }, hornG);
  T(hornG, -169, 89, 'V = π [y⁵/5]₀² = 32π / 5 ✓', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(hornG, -169, 146, 'Trap: NEVER plug x-limits into dy!', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Right: Gabriel's Horn funnel y = 1/x, x >= 1
  E('rect', { x: 10, y: -146, width: 318, height: 332, rx: 14, fill: 'rgba(167,139,250,0.1)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, hornG);
  T(hornG, 169, -112, 'GABRIEL’S HORN  (y = 1/x, x ≥ 1)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  // Draw tapered horn along y = -16
  E('line', { x1: 32, y1: -16, x2: 310, y2: -16, stroke: '#64748B', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, hornG);
  E('path', { d: 'M58,-76 Q116,-30 304,-22 L304,-10 Q116,-2 58,44 Z', fill: 'rgba(167,139,250,0.28)', stroke: '#A78BFA', 'stroke-width': 2.5 }, hornG);
  E('ellipse', { cx: 58, cy: -16, rx: 14, ry: 60, fill: 'rgba(167,139,250,0.24)', stroke: '#DDD6FE', 'stroke-width': 2 }, hornG);
  T(hornG, 169, 76, 'Area:  ∫₁^∞ (1/x) dx = ∞  (ln x → ∞)', { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(hornG, 169, 112, 'Vol:  π ∫₁^∞ (1/x²) dx = π  (FINITE!)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(hornG, 169, 148, '1/x² shrinks fast enough to converge!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('wash1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('ex4') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('horn1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(diskG, at('disk1') + 0.05, end('disk1') + 0.25, 780, 385);
  d.pop(washG, at('wash1') + 0.05, end('wash1') + 0.25, 780, 385);
  d.pop(ex4Steps, at('ex4') + 0.05, end('ex4') + 0.25, 780, 385);
  d.pop(hornG, at('horn1') + 0.05, end('horn1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('disk1') && t <= end('disk1') + 0.3) {
      const f = clamp((t - at('disk1')) / Math.max(1, end('disk1') - at('disk1')));
      const u = 0.08 + 0.80 * wave(f * 1.15, 1);
      const sx = -210 + u * 400;
      const r = radAt(u);
      const rx = 10 + 11 * u;
      attr(sRect, 'x', sx - 9); attr(sRect, 'y', -44 - r); attr(sRect, 'width', 18); attr(sRect, 'height', 2 * r);
      attr(sEllL, 'cx', sx - 9); attr(sEllL, 'rx', rx); attr(sEllL, 'ry', r);
      attr(sEllR, 'cx', sx + 9); attr(sEllR, 'rx', rx); attr(sEllR, 'ry', r);
      attr(sRad, 'x1', sx + 9); attr(sRad, 'x2', sx + 9); attr(sRad, 'y1', -44); attr(sRad, 'y2', -44 - r);
      attr(sLbl, 'x', sx + rx + 18); attr(sLbl, 'y', -44 - r * 0.52);
    }
    if (t >= at('ex4') && t <= end('ex4') + 0.3) {
      const f = clamp((t - at('ex4')) / Math.max(1, end('ex4') - at('ex4')));
      ex4Steps.step(1 + f * 4.2);
    }
  };
});
