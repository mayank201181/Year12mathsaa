/* Scene 3: 3C Identities & sinusoidal waves [SL].
   Pythagorean & Double-Angle Toolkit -> Quadrant-free cos 2θ shortcut -> Q3 Worked Double-Angle ->
   Sinusoid Anatomy -> SHOWPIECE: Rotating Singapore Flyer Capsule synced to Cosine Wave h(t) = -75cos((π/15)t)+90 ->
   Phase-Shift Factoring Trap (3 sin(2x - π/3)) & Harbour Tides -> y = tan x Asymptotes. */
scene('identities', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. Core SL Identities ('id1')
  const idG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, idG);
  T(idG, 0, -170, '[SL] PYTHAGOREAN & DOUBLE-ANGLE IDENTITIES (SL 3.5–3.6)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -140, width: 652, height: 74, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, idG);
  T(idG, 0, -96, 'sin²θ + cos²θ = 1    ·    tan θ = sin θ / cos θ  (cos θ ≠ 0)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -326, y: -46, width: 652, height: 64, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, idG);
  T(idG, 0, -6, 'sin 2θ = 2 sin θ cos θ', { size: 25, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Three forms of cos 2θ
  const cosForms = [
    { x: -218, f: 'cos²θ − sin²θ', note: 'symmetric form', col: '#F5B731' },
    { x: 0,    f: '2 cos²θ − 1',   note: 'use with cos θ', col: '#A78BFA' },
    { x: 218,  f: '1 − 2 sin²θ',   note: 'use with sin θ', col: '#FB923C' },
  ].map(b => {
    const g = G(idG); tr(g, b.x, 108);
    E('rect', { x: -102, y: -66, width: 204, height: 144, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: b.col, 'stroke-width': 2.5 }, g);
    T(g, 0, -32, 'cos 2θ =', { size: 17, weight: 800, anchor: 'middle', fill: b.col });
    T(g, 0, 8, b.f, { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 48, b.note, { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  // 2. Quadrant-Free Shortcut ('disc1')
  const cDisc = ibmaaCard(d.fg,
    '**[SL] QUADRANT-FREE SHORTCUT:**\nGiven ONLY **sin θ = 3/5** (quadrant unknown!):\n• Pick **cos 2θ = 1 − 2 sin²θ** — depends ONLY on **sin²θ**!\n• **cos 2θ = 1 − 2(3/5)² = 1 − 18/25 = 7/25** — sign vanishes!',
    { w: 700, size: 23, tab: 'NO QUADRANT NEEDED!', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#FFE45C' });

  // 3. Q3 Double-Angle Worked Example ('q3ex')
  const q3Steps = ibmaaSteps(d.fg, '[SL] GUARD QUADRANT SIGNS: sin θ = −3/5, π < θ < 3π/2 (Q3)', [
    ['PYTHAG', 'cos²θ = 1 − (−3/5)² = 1 − 9/25 = **16/25**'],
    ['Q3 SIGN', 'In **Q3**, cosine is NEGATIVE → **cos θ = −4/5** ✓'],
    ['sin 2θ', '2 sin θ cos θ = 2(−3/5)(−4/5) = **+24/25**'],
    ['cos 2θ', '1 − 2 sin²θ = 1 − 2(9/25) = **7/25**'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 4. Sinusoidal Wave Anatomy ('wave1')
  const waveG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, waveG);
  T(waveG, 0, -178, '[SL] ANATOMY OF y = a sin(b(x − c)) + d  (b > 0)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes & wave: midline y = 16, amp = 74, period = 270 px, shift c = 56 px from axis x=-275
  E('line', { x1: -290, y1: 126, x2: 320, y2: 126, stroke: '#64748B', 'stroke-width': 2 }, waveG);
  E('line', { x1: -275, y1: -120, x2: -275, y2: 140, stroke: '#64748B', 'stroke-width': 2 }, waveG);
  E('line', { x1: -275, y1: 16, x2: 310, y2: 16, stroke: '#14B8A6', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, waveG);
  T(waveG, 314, 12, 'y = d', { size: 17, weight: 800, anchor: 'end', fill: '#14B8A6' });
  E('line', { x1: -275, y1: -58, x2: 310, y2: -58, stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, waveG);
  E('line', { x1: -275, y1: 90, x2: 310, y2: 90, stroke: '#334155', 'stroke-width': 1.5, 'stroke-dasharray': '4 4' }, waveG);
  T(waveG, -284, -53, 'd+a', { size: 15.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(waveG, -284, 21, 'd', { size: 15.5, weight: 800, anchor: 'end', fill: '#14B8A6' });
  T(waveG, -284, 95, 'd−a', { size: 15.5, weight: 800, anchor: 'end', fill: '#CBD5E1' });

  // Plot crisp sine path from x=-275 to x=305
  let wd = '';
  for (let i = 0; i <= 80; i++) {
    const x = -275 + i * (580 / 80);
    const y = 16 - 74 * Math.sin(TAU * (x - (-219)) / 270);
    wd += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + y.toFixed(1) + ' ';
  }
  const wCurve = E('path', { d: wd, fill: 'none', stroke: '#60A5FA', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, waveG);
  // Amplitude arrow at first crest x = -219 + 67.5 = -151.5
  arrow(waveG, -151.5, 16, -151.5, -56, { color: '#FB923C', width: 3.5, head: 11 });
  E('rect', { x: -144, y: -36, width: 156, height: 30, rx: 8, fill: 'rgba(15,23,42,0.9)', stroke: '#FB923C', 'stroke-width': 1.5 }, waveG);
  T(waveG, -66, -15, '|a| = (max−min)/2', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FB923C' });
  // Period bracket between crests -151.5 and +118.5
  E('line', { x1: -151.5, y1: -96, x2: 118.5, y2: -96, stroke: '#FFE45C', 'stroke-width': 3 }, waveG);
  E('line', { x1: -151.5, y1: -108, x2: -151.5, y2: -84, stroke: '#FFE45C', 'stroke-width': 2.5 }, waveG);
  E('line', { x1: 118.5, y1: -108, x2: 118.5, y2: -84, stroke: '#FFE45C', 'stroke-width': 2.5 }, waveG);
  T(waveG, -16.5, -108, 'Period  T = 2π / b', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Phase shift c from -275 to -219
  arrow(waveG, -275, 42, -219, 42, { color: '#A78BFA', width: 3, head: 10 });
  E('rect', { x: -274, y: 50, width: 66, height: 24, rx: 6, fill: 'rgba(15,23,42,0.9)', stroke: '#A78BFA', 'stroke-width': 1.5 }, waveG);
  T(waveG, -241, 67, 'shift c', { size: 14.5, weight: 800, anchor: 'middle', fill: '#C4B5FD' });

  // Bottom summary bar
  E('rect', { x: -326, y: 146, width: 652, height: 54, rx: 12, fill: 'rgba(20,184,166,0.16)', stroke: '#14B8A6', 'stroke-width': 2 }, waveG);
  T(waveG, 0, 180, 'Midline d = (max+min)/2  ·  |a| = (max−min)/2  ·  b = 2π/T', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. SHOWPIECE: Rotating Singapore Flyer synced to Cosine Model ('flyer1')
  const flyG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, flyG);
  T(flyG, 0, -178, '[SL] SINGAPORE FLYER: h(t) = −75 cos((π/15) t) + 90', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Wheel centred at (-210, 6), R = 96 (bottom y=102 -> 15 m, centre y=6 -> 90 m, top y=-90 -> 165 m)
  E('line', { x1: -210, y1: 6, x2: -242, y2: 132, stroke: '#64748B', 'stroke-width': 5 }, flyG);
  E('line', { x1: -210, y1: 6, x2: -178, y2: 132, stroke: '#64748B', 'stroke-width': 5 }, flyG);
  E('line', { x1: -292, y1: 132, x2: -128, y2: 132, stroke: '#94A3B8', 'stroke-width': 3 }, flyG);
  E('circle', { cx: -210, cy: 6, r: 96, fill: 'rgba(56,189,248,0.08)', stroke: '#38BDF8', 'stroke-width': 4 }, flyG);
  const wheelSpokes = G(flyG); tr(wheelSpokes, -210, 6);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    E('line', { x1: 0, y1: 0, x2: (96 * Math.cos(a)).toFixed(1), y2: (96 * Math.sin(a)).toFixed(1), stroke: '#475569', 'stroke-width': 1.8 }, wheelSpokes);
  }
  const capDot = E('circle', { cx: -210, cy: 102, r: 10, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 3 }, flyG);
  const syncBeam = E('line', { x1: -210, y1: 102, x2: -45, y2: 102, stroke: '#FFE45C', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, flyG);

  // Right: Height vs time graph (x = -45..+315 for t = 0..30 min)
  E('line', { x1: -45, y1: 132, x2: 325, y2: 132, stroke: '#64748B', 'stroke-width': 2 }, flyG);
  E('line', { x1: -45, y1: -112, x2: -45, y2: 138, stroke: '#64748B', 'stroke-width': 2 }, flyG);
  E('line', { x1: -45, y1: 6, x2: 315, y2: 6, stroke: '#14B8A6', 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }, flyG);
  T(flyG, -52, -85, '165', { size: 15.5, weight: 800, anchor: 'end', fill: '#FFE45C' });
  T(flyG, -52, 11, '90', { size: 15.5, weight: 800, anchor: 'end', fill: '#14B8A6' });
  T(flyG, -52, 107, '15', { size: 15.5, weight: 800, anchor: 'end', fill: '#93C5FD' });
  T(flyG, -45, 154, '0', { size: 15, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(flyG, 135, 154, '15 min', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flyG, 315, 154, '30 min', { size: 15.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  let fd = '';
  for (let i = 0; i <= 60; i++) {
    const f = i / 60;
    const gx = -45 + f * 360;
    const gy = 6 + 96 * Math.cos(TAU * f); // at t=0: +102 (15m); t=15: -90 (165m); t=30: +102 (15m)
    fd += (i === 0 ? 'M' : 'L') + gx.toFixed(1) + ',' + gy.toFixed(1) + ' ';
  }
  const flyTrace = E('path', { d: fd, fill: 'none', stroke: '#56D69B', 'stroke-width': 4.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, flyG);
  const traceDot = E('circle', { cx: -45, cy: 102, r: 7.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, flyG);
  T(flyG, 135, -112, 'Peak 165 m (a = −75)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(flyG, 0, 196, 'd = (165+15)/2 = 90 m · |a| = 75 m · b = 2π/30 = π/15 · min at t = 0 → −cos!', { size: 15.8, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 6. Phase-Shift Factoring Trap ('shift1')
  const cShift = ibmaaCompare(d.fg,
    { title: '✗ UNFACTORED SHIFT TRAP', col: '#FF6B6B', body: '• **y = 3 sin(2x − π/3)**\n• Reading shift = **π/3** right is WRONG!\n• **b = 2** compresses the shift too!' },
    { title: '✓ FACTOR b OUT FIRST!', col: '#56D69B', body: '• **y = 3 sin(2(x − π/6))**\n• Shift is **π/6** units right (**k / b**) ✓\n• Same for harbour **tides** **a cos(bt − c) + d**!' },
    { w: 720 });

  // 7. y = tan x Graph & Asymptotes ('tan1')
  const tanG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, tanG);
  T(tanG, 0, -170, '[SL] y = tan x: PERIOD π, RANGE ℝ & ASYMPTOTES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('line', { x1: -315, y1: 12, x2: 315, y2: 12, stroke: '#64748B', 'stroke-width': 2 }, tanG);
  E('line', { x1: -100, y1: -136, x2: -100, y2: 146, stroke: '#64748B', 'stroke-width': 2 }, tanG);
  // Scale: pi = 190 px, so -pi/2=-195, 0=-100, pi/2=-5, pi=90, 3pi/2=185, 2pi=280
  [-195, -5, 185].forEach((ax, idx) => {
    E('line', { x1: ax, y1: -130, x2: ax, y2: 138, stroke: '#FF6B6B', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, tanG);
    T(tanG, ax, 160, ['−π/2', 'π/2', '3π/2'][idx], { size: 16, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  });
  const tanBranches = [-100, 90].map(cx => {
    let td = '';
    for (let i = -36; i <= 36; i++) {
      const ang = (i / 42) * (Math.PI / 2);
      const px = cx + (ang / Math.PI) * 190;
      const py = 12 - Math.tan(ang) * 28;
      if (py < -126 || py > 136) continue;
      td += (td === '' ? 'M' : 'L') + px.toFixed(1) + ',' + py.toFixed(1) + ' ';
    }
    return E('path', { d: td, fill: 'none', stroke: '#A78BFA', 'stroke-width': 4.5, 'stroke-linecap': 'round', pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, tanG);
  });
  T(tanG, -100, 34, '0', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  T(tanG, 90, 34, 'π', { size: 16, weight: 800, anchor: 'middle', fill: '#CBD5E1' });
  E('rect', { x: 204, y: -114, width: 132, height: 186, rx: 12, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2 }, tanG);
  T(tanG, 270, -76, 'Period:', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(tanG, 270, -48, 'T = π', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tanG, 270, -10, 'Range: ℝ', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(tanG, 270, 26, 'VAs where', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(tanG, 270, 52, 'cos x = 0', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tanG, 0, 194, 'Asymptotes at x = π/2 + kπ (k ∈ ℤ) — period is π, NOT 2π!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('disc1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('q3ex') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('wave1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('flyer1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('shift1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('tan1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 465, s: 0.96, mood: 'smug' } } });

  d.pop(idG, at('id1') + 0.05, end('id1') + 0.2, 780, 380);
  d.pop(cDisc, at('disc1') + 0.05, end('disc1') + 0.2, 785, 375);
  d.pop(q3Steps, at('q3ex') + 0.05, end('q3ex') + 0.2, 780, 385);
  d.pop(waveG, at('wave1') + 0.05, end('wave1') + 0.2, 780, 385);
  d.pop(flyG, at('flyer1') + 0.05, end('flyer1') + 0.2, 780, 385);
  d.pop(cShift, at('shift1') + 0.05, end('shift1') + 0.2, 785, 380);
  d.pop(tanG, at('tan1') + 0.05, S.D + 5, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('id1') && t <= end('id1') + 0.3) {
      const f = clamp((t - at('id1')) / Math.max(1, end('id1') - at('id1')));
      cosForms.forEach((g, i) => op(g, clamp((f - 0.28 - i * 0.16) * 5)));
    }
    if (t >= at('q3ex') && t <= end('q3ex') + 0.3) {
      const f = clamp((t - at('q3ex')) / Math.max(1, end('q3ex') - at('q3ex')));
      q3Steps.step(1 + f * 4.2);
    }
    if (t >= at('wave1') && t <= end('wave1') + 0.3) {
      const f = clamp((t - at('wave1')) / Math.max(1, end('wave1') - at('wave1')));
      attr(wCurve, 'stroke-dashoffset', (1 - easeOut(clamp(f * 2.2))).toFixed(4));
    }
    if (t >= at('flyer1') && t <= end('flyer1') + 0.3) {
      const f = S.reduce ? 0.65 : clamp((t - at('flyer1') - 0.1) / Math.max(1, end('flyer1') - at('flyer1') - 0.35));
      const ang = Math.PI / 2 - f * TAU; // starts at bottom (pi/2), rotates clockwise up to top (-pi/2) at f=0.5, back to bottom at f=1
      const cx = -210 + 96 * Math.cos(ang), cy = 6 + 96 * Math.sin(ang);
      tr(wheelSpokes, -210, 6, 1, -f * 360);
      attr(capDot, 'cx', cx); attr(capDot, 'cy', cy);
      const gx = -45 + f * 360;
      attr(syncBeam, 'x1', cx); attr(syncBeam, 'y1', cy); attr(syncBeam, 'x2', gx); attr(syncBeam, 'y2', cy);
      attr(flyTrace, 'stroke-dashoffset', (1 - f).toFixed(4));
      attr(traceDot, 'cx', gx); attr(traceDot, 'cy', cy);
    }
    if (t >= at('tan1') && t <= S.D + 5) {
      const f = clamp((t - at('tan1')) / Math.max(1, end('tan1') - at('tan1')));
      tanBranches.forEach((b, i) => attr(b, 'stroke-dashoffset', (1 - easeOut(clamp((f - i * 0.25) * 2.4))).toFixed(4)));
    }
  };
});
