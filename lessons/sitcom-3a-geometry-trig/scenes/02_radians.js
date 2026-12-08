/* Scene 2: 3B Radians, sectors & unit circle [SL].
   Radian definition & wrap animation -> Arc/Sector/Perimeter/Segment formulas -> 60° Trap Comparator ->
   SHOWPIECE 1: Animated Radian Sector & Minor Segment Sweep (r=6, θ=2π/3 -> arc 4π, sector 12π,
   triangle 9√3, segment 12π − 9√3) -> Unit Circle (cos θ, sin θ) -> Exact Special-Angle Table (√0/2..√4/2) ->
   SHOWPIECE 2: Rotating ASTC ("All Stations To Changi") Quadrant Wheel -> Non-GDC Quadrant Workout. */
scene('radians', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. Radian Definition & Conversions ('rad1')
  const radG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, radG);
  T(radG, 0, -168, '[SL] WHAT IS ONE RADIAN? (CIRCULAR MEASURE)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: circle showing 1 radian arc = r (centred at -190, 12, radius 108)
  E('circle', { cx: -190, cy: 12, r: 108, fill: 'rgba(56,189,248,0.08)', stroke: '#475569', 'stroke-width': 2.5 }, radG);
  E('line', { x1: -190, y1: 12, x2: -82, y2: 12, stroke: '#38BDF8', 'stroke-width': 3.5 }, radG);
  const radRay = E('line', { x1: -190, y1: 12, x2: -132, y2: -79, stroke: '#38BDF8', 'stroke-width': 3.5 }, radG);
  const radArc = E('path', { d: 'M-82,12 A108,108 0 0 0 -132,-79', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5.5, 'stroke-linecap': 'round' }, radG);
  T(radG, -134, 34, 'r', { size: 20, weight: 800, fill: '#38BDF8' });
  T(radG, -90, -52, 'arc = r', { size: 19, weight: 800, fill: '#FFE45C' });
  T(radG, -152, -4, '1 rad', { size: 18, weight: 800, fill: '#56D69B' });

  // Right: conversions + calculus note
  E('rect', { x: -24, y: -130, width: 356, height: 286, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, radG);
  T(radG, 154, -92, '2π rad = 360°   ·   π rad = 180°', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -4, y: -66, width: 316, height: 56, rx: 10, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2 }, radG);
  T(radG, 154, -31, 'Deg → Rad:  multiply by  π / 180', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -4, y: 6, width: 316, height: 56, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2 }, radG);
  T(radG, 154, 41, 'Rad → Deg:  multiply by  180 / π', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(radG, 154, 102, 'Why? Keeps calculus clean:', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(radG, 154, 134, 'd/dx (sin x) = cos x  (in radians!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(radG, 0, 190, '1 radian ≈ 57.3° · Full circumference 2πr wraps 2π radii!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. Arc, Sector, Perimeter & Segment Formulas ('sec1')
  const secSteps = ibmaaSteps(d.fg, '[SL] CIRCULAR MEASURE — θ STRICTLY IN RADIANS! (SL 3.4)', [
    ['ARC LENGTH', '**l = r θ**  (linear in θ!)'],
    ['SECTOR AREA', '**A = ½ r² θ**  (from (θ / 2π) × πr² — π cancels!)'],
    ['PERIMETER', '**P = 2r + r θ**  (NEVER drop the 2 straight radii!)'],
    ['SEGMENT', '**A_seg = ½ r² (θ − sin θ)**  (sector minus triangle)'],
  ], { w: 720, stroke: IBMAA.violet });

  // 3. 60-degree Trap Comparator ('trap1')
  const cTrap = ibmaaCompare(d.fg,
    { title: '✗ DEGREES IN ½r²θ', col: '#FF6B6B', body: '• Radius **6 cm**, angle **60°**\n• **½(6²)(60) = 1080 cm²**  ✗\n• Huge nonsense — bigger than the whole circle (**36π ≈ 113**)!'},
    { title: '✓ CONVERT TO RADIANS!', col: '#56D69B', body: '• **60° × (π/180) = π/3 rad**\n• **A = ½(36)(π/3) = 6π**\n• **≈ 18.8 cm²** (exact ⅙ of **36π**) ✓' },
    { w: 720 });

  // 4. SHOWPIECE 1: Animated Sector & Minor Segment Sweep ('seg1')
  const segG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, segG);
  T(segG, 0, -178, '[SL] WORKED SEGMENT: r = 6 cm,  θ = 2π/3 rad (120°)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Circle centred at (-185, 22), radius R = 118
  E('circle', { cx: -185, cy: 22, r: 118, fill: 'rgba(255,255,255,0.03)', stroke: '#475569', 'stroke-width': 2 }, segG);
  const sectorPath = E('path', { d: '', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3 }, segG);
  const segFill = E('path', { d: '', fill: 'rgba(245,183,49,0.42)', stroke: '#FFE45C', 'stroke-width': 3.5 }, segG);
  const chordLine = E('line', { x1: -67, y1: 22, x2: -244, y2: -80.2, stroke: '#56D69B', 'stroke-width': 3.5 }, segG);
  E('circle', { cx: -185, cy: 22, r: 4.5, fill: '#FFFFFF' }, segG);
  T(segG, -198, 44, 'O', { size: 18, weight: 800, fill: '#FFFFFF' });
  T(segG, -54, 28, 'A', { size: 18, weight: 800, fill: '#38BDF8' });
  T(segG, -262, -84, 'B', { size: 18, weight: 800, fill: '#38BDF8' });
  T(segG, -124, 44, 'r = 6', { size: 17, weight: 800, fill: '#93C5FD' });
  const lblSeg = T(segG, -124, -104, 'minor segment', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right-hand calculation steps
  E('rect', { x: -16, y: -136, width: 348, height: 298, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, segG);
  const sRows = [
    T(segG, 4, -96, '• Arc **l = 6 × (2π/3) = 4π cm**', { size: 18.5, weight: 700, fill: '#E2E8F0', boldFill: '#38BDF8', font: FB }),
    T(segG, 4, -46, '• Sector **½(36)(2π/3) = 12π cm²**', { size: 18.5, weight: 700, fill: '#E2E8F0', boldFill: '#38BDF8', font: FB }),
    T(segG, 4, 4, '• △OAB **½(36) sin(2π/3) = 9√3 cm²**', { size: 18, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB }),
  ];
  const segAns = G(segG);
  E('rect', { x: 4, y: 46, width: 308, height: 92, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, segAns);
  T(segAns, 158, 82, 'Minor Segment = Sector − △', { size: 17.5, weight: 800, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(segAns, 158, 120, '12π − 9√3 cm²  (≈ 22.1)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(segG, 0, 196, 'Notice sin(2π/3) = √3/2 cleanly without a calculator!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 5. Unit Circle Definition ('unit1')
  const unitG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, unitG);
  T(unitG, 0, -176, '[SL] THE UNIT CIRCLE: x² + y² = 1', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Circle at (-165, 16), R = 128
  E('line', { x1: -322, y1: 16, x2: -8, y2: 16, stroke: '#64748B', 'stroke-width': 2 }, unitG);
  E('line', { x1: -165, y1: -136, x2: -165, y2: 168, stroke: '#64748B', 'stroke-width': 2 }, unitG);
  E('circle', { cx: -165, cy: 16, r: 128, fill: 'rgba(96,165,250,0.08)', stroke: '#60A5FA', 'stroke-width': 3 }, unitG);
  const uCos = E('line', { x1: -165, y1: 16, x2: -80, y2: 16, stroke: '#38BDF8', 'stroke-width': 4.5 }, unitG);
  const uSin = E('line', { x1: -80, y1: 16, x2: -80, y2: -79, stroke: '#56D69B', 'stroke-width': 4.5 }, unitG);
  const uRay = E('line', { x1: -165, y1: 16, x2: -80, y2: -79, stroke: '#FFE45C', 'stroke-width': 4 }, unitG);
  const uDot = E('circle', { cx: -80, cy: -79, r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, unitG);
  const uLbl = T(unitG, -64, -92, 'P(cos θ, sin θ)', { size: 17.5, weight: 800, fill: '#FFE45C' });
  T(unitG, -12, 38, 'x = cos θ', { size: 16, weight: 800, anchor: 'end', fill: '#38BDF8' });
  T(unitG, -155, -124, 'y = sin θ', { size: 16, weight: 800, fill: '#56D69B' });

  // Right definitions box
  E('rect', { x: 16, y: -132, width: 316, height: 288, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, unitG);
  T(unitG, 174, -92, 'COORDINATES = RATIOS', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(unitG, 34, -46, '• Rotate **θ** anticlockwise', { size: 18, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(unitG, 34, -14, '  from positive x-axis', { size: 17, weight: 700, fill: '#94A3B8', font: FB });
  T(unitG, 34, 28, '• **x = cos θ** (horizontal)', { size: 19, weight: 800, fill: '#38BDF8', boldFill: '#38BDF8', font: FB });
  T(unitG, 34, 66, '• **y = sin θ** (vertical)', { size: 19, weight: 800, fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(unitG, 34, 108, '• Slope of OP = **tan θ**', { size: 18.5, weight: 800, fill: '#F5B731', boldFill: '#F5B731', font: FB });
  T(unitG, 50, 138, '**tan θ = sin θ / cos θ**', { size: 19, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C' });
  T(unitG, 0, 194, 'Radius r = 1 immediately links every angle to coordinates!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. Exact Special-Angle Table ('spec1')
  const specG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, specG);
  T(specG, 0, -170, '[SL] PAPER 1 EXACT SPECIAL ANGLES — HOOK: √0/2 → √4/2', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const cols = [-260, -148, -32, 84, 196, 294];
  const hdrs = ['θ', '0 (0°)', 'π/6 (30°)', 'π/4 (45°)', 'π/3 (60°)', 'π/2 (90°)'];
  E('rect', { x: -328, y: -144, width: 656, height: 48, rx: 10, fill: 'rgba(245,183,49,0.2)', stroke: IBMAA.gold, 'stroke-width': 2 }, specG);
  hdrs.forEach((h, i) => T(specG, cols[i], -112, h, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' }));
  const tRows = [
    { y: -62,  col: '#56D69B', vals: ['sin θ', '0', '1/2', '√2/2', '√3/2', '1'], hook: '√0/2 · √1/2 · √2/2 · √3/2 · √4/2' },
    { y: 12,   col: '#38BDF8', vals: ['cos θ', '1', '√3/2', '√2/2', '1/2', '0'], hook: 'counts backwards: √4/2 → √0/2' },
    { y: 86,   col: '#F5B731', vals: ['tan θ', '0', '√3/3', '1', '√3', 'undef.'], hook: 'sin θ / cos θ (asymptote at π/2)' },
  ].map(r => {
    const g = G(specG);
    E('rect', { x: -328, y: r.y - 30, width: 656, height: 62, rx: 10, fill: 'rgba(255,255,255,0.05)', stroke: r.col, 'stroke-width': 2 }, g);
    r.vals.forEach((v, i) => T(g, cols[i], r.y + 8, v, { size: i === 0 ? 19 : 20, weight: 800, anchor: 'middle', fill: i === 0 ? r.col : '#FFFFFF' }));
    return g;
  });
  E('rect', { x: -328, y: 136, width: 656, height: 54, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, specG);
  T(specG, 0, 170, 'Sine climbs √0/2, √1/2, √2/2, √3/2, √4/2 · Cosine runs backwards!', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 7. SHOWPIECE 2: Rotating ASTC Quadrant Wheel ('astc1')
  const astcG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.emerald, 'stroke-width': 4 }, astcG);
  T(astcG, 0, -178, '[SL] ALL FOUR QUADRANTS: ALL STATIONS TO CHANGI (ASTC)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Wheel centred at (-150, 16), R = 132
  const qWedges = [
    { d: 'M-150,16 L-18,16 A132,132 0 0 0 -150,-116 Z', fill: 'rgba(34,197,94,0.28)', stroke: '#22C55E', lx: -84, ly: -52, letter: 'A', sub: 'Q1: All +' },
    { d: 'M-150,16 L-150,-116 A132,132 0 0 0 -282,16 Z', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', lx: -216, ly: -52, letter: 'S', sub: 'Q2: Sin +' },
    { d: 'M-150,16 L-282,16 A132,132 0 0 0 -150,148 Z', fill: 'rgba(245,183,49,0.28)', stroke: '#F5B731', lx: -216, ly: 82, letter: 'T', sub: 'Q3: Tan +' },
    { d: 'M-150,16 L-150,148 A132,132 0 0 0 -18,16 Z', fill: 'rgba(167,139,250,0.28)', stroke: '#A78BFA', lx: -84, ly: 82, letter: 'C', sub: 'Q4: Cos +' },
  ].map(q => {
    const g = G(astcG);
    E('path', { d: q.d, fill: q.fill, stroke: q.stroke, 'stroke-width': 2.5 }, g);
    T(g, q.lx, q.ly, q.letter, { size: 36, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, q.lx, q.ly + 26, q.sub, { size: 15.5, weight: 800, anchor: 'middle', fill: q.stroke });
    return g;
  });
  E('line', { x1: -306, y1: 16, x2: 6, y2: 16, stroke: '#94A3B8', 'stroke-width': 2 }, astcG);
  E('line', { x1: -150, y1: -136, x2: -150, y2: 168, stroke: '#94A3B8', 'stroke-width': 2 }, astcG);
  const sweepRay = E('line', { x1: -150, y1: 16, x2: -18, y2: 16, stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, astcG);

  // Right-hand Reference Angle Cheat Box
  E('rect', { x: 24, y: -136, width: 308, height: 296, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, astcG);
  T(astcG, 178, -98, '3-STEP EXACT METHOD', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(astcG, 40, -58, '1. Find quadrant (add/sub **2π**)', { size: 17.5, weight: 700, fill: '#E2E8F0', boldFill: '#FFE45C', font: FB });
  T(astcG, 40, -20, '2. Acute ref angle **α** to x-axis:', { size: 17.5, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  E('rect', { x: 40, y: -2, width: 276, height: 84, rx: 10, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, astcG);
  T(astcG, 178, 28, '/6 → 30° · /4 → 45° · /3 → 60°', { size: 16, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(astcG, 178, 62, 'Q2: π−θ · Q3: θ−π · Q4: 2π−θ', { size: 15.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(astcG, 40, 120, '3. Attach **ASTC** quadrant sign!', { size: 18, weight: 800, fill: '#56D69B', boldFill: '#FFE45C', font: FB });
  T(astcG, 0, 196, 'All Stations To Changi: anticlockwise Q1 → Q2 → Q3 → Q4!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 8. Non-GDC Quadrant Workout ('quad1')
  const quadSteps = ibmaaSteps(d.fg, '[SL] NON-GDC EXACT VALUES & EVEN / ODD SYMMETRY', [
    ['sin(5π/6)', 'Q2 (sin +), ref π/6  →  **+sin(π/6) = +1/2**'],
    ['cos(4π/3)', 'Q3 (cos −), ref π/3  →  **−cos(π/3) = −1/2**'],
    ['tan(−π/4)', 'Q4 (tan −), ref π/4  →  **−tan(π/4) = −1**'],
    ['SYMMETRY', '**cos(−θ) = cos θ** (even) · **sin(−θ) = −sin θ**, **tan** odd'],
  ], { w: 720, stroke: IBMAA.sky });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('sec1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('trap1') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('seg1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('unit1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('spec1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('astc1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('quad1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(radG, at('rad1') + 0.05, end('rad1') + 0.2, 780, 380);
  d.pop(secSteps, at('sec1') + 0.05, end('sec1') + 0.2, 780, 385);
  d.pop(cTrap, at('trap1') + 0.05, end('trap1') + 0.2, 785, 380);
  d.pop(segG, at('seg1') + 0.05, end('seg1') + 0.2, 780, 385);
  d.pop(unitG, at('unit1') + 0.05, end('unit1') + 0.2, 780, 385);
  d.pop(specG, at('spec1') + 0.05, end('spec1') + 0.2, 780, 380);
  d.pop(astcG, at('astc1') + 0.05, end('astc1') + 0.2, 780, 385);
  d.pop(quadSteps, at('quad1') + 0.05, S.D + 5, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('rad1') && t <= end('rad1') + 0.3) {
      const a = lerp(0.08, 1.0, easeOut(clamp((t - at('rad1') - 0.1) / 1.4)));
      const ex = -190 + 108 * Math.cos(-a), ey = 12 + 108 * Math.sin(-a);
      attr(radRay, 'x2', ex); attr(radRay, 'y2', ey);
      attr(radArc, 'd', `M-82,12 A108,108 0 0 0 ${ex.toFixed(1)},${ey.toFixed(1)}`);
    }
    if (t >= at('sec1') && t <= end('sec1') + 0.3) {
      const f = clamp((t - at('sec1')) / Math.max(1, end('sec1') - at('sec1')));
      secSteps.step(1 + f * 4.2);
    }
    if (t >= at('seg1') && t <= end('seg1') + 0.3) {
      const f = clamp((t - at('seg1')) / Math.max(1, end('seg1') - at('seg1')));
      const ang = lerp(0.08, 2 * Math.PI / 3, easeOut(clamp(f * 2.2)));
      const cx = -185, cy = 22, R = 118;
      const ex = cx + R * Math.cos(-ang), ey = cy + R * Math.sin(-ang);
      attr(sectorPath, 'd', `M${cx},${cy} L${cx + R},${cy} A${R},${R} 0 0 0 ${ex.toFixed(1)},${ey.toFixed(1)} Z`);
      const showSeg = clamp((f - 0.45) * 4);
      op(chordLine, clamp((f - 0.35) * 4));
      attr(segFill, 'd', `M${cx + R},${cy} A${R},${R} 0 0 0 ${ex.toFixed(1)},${ey.toFixed(1)} Z`);
      op(segFill, showSeg);
      op(lblSeg, showSeg);
      sRows.forEach((r, i) => op(r, clamp((f - i * 0.2) * 5)));
      op(segAns, clamp((f - 0.55) * 4));
    }
    if (t >= at('unit1') && t <= end('unit1') + 0.3) {
      const f = clamp((t - at('unit1')) / Math.max(1, end('unit1') - at('unit1')));
      const ang = S.reduce ? 0.85 : lerp(0.35, 1.15, ease(f));
      const cx = -165, cy = 16, R = 128;
      const px = cx + R * Math.cos(-ang), py = cy + R * Math.sin(-ang);
      attr(uCos, 'x2', px);
      attr(uSin, 'x1', px); attr(uSin, 'x2', px); attr(uSin, 'y2', py);
      attr(uRay, 'x2', px); attr(uRay, 'y2', py);
      attr(uDot, 'cx', px); attr(uDot, 'cy', py);
      attr(uLbl, 'x', px + 14); attr(uLbl, 'y', py - 8);
    }
    if (t >= at('spec1') && t <= end('spec1') + 0.3) {
      const f = clamp((t - at('spec1')) / Math.max(1, end('spec1') - at('spec1')));
      tRows.forEach((r, i) => op(r, clamp((f - i * 0.24) * 5)));
    }
    if (t >= at('astc1') && t <= end('astc1') + 0.3) {
      const f = clamp((t - at('astc1')) / Math.max(1, end('astc1') - at('astc1')));
      const ang = S.reduce ? 2.35 : lerp(0.4, TAU - 0.5, f);
      attr(sweepRay, 'x2', -150 + 132 * Math.cos(-ang));
      attr(sweepRay, 'y2', 16 + 132 * Math.sin(-ang));
      const qi = Math.floor((ang % TAU) / (Math.PI / 2));
      qWedges.forEach((g, i) => op(g, i === qi ? 1 : 0.48));
    }
    if (t >= at('quad1') && t <= S.D + 5) {
      const f = clamp((t - at('quad1')) / Math.max(1, end('quad1') - at('quad1')));
      quadSteps.step(1 + f * 4.2);
    }
  };
});
