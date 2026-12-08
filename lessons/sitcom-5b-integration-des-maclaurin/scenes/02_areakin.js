/* Scene 2: 5B Signed area & kinematics [SL].
   SHOWPIECE Animated Signed (+A1, -A2) vs Total Geometric Area (|f(x)| flipped upward) with root c,
   Area between two curves (y_top - y_bottom) + Odd/Even parity shortcut on [-a, a],
   Kinematics v(t) = 2t - 4 live particle animation (0 m displacement vs 8 m distance) + Singapore MRT,
   Worked kinematics v(t) = t^2 - 4t + 3 on [0, 4] (4/3 m vs 4 m),
   Paper 2 TI-Nspire CX nInt(abs(v(t))) + RADIANS + Sign chart checklist. */
scene('areakin', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('norm'); d.who('euler'); d.who('dr_wong'); d.who('isha');

  // 1. SHOWPIECE: Signed (+A1, -A2) vs Total Geometric Area ('sign1')
  const signG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, signG);
  T(signG, 0, -182, '[SL] SIGNED DEFINITE INTEGRAL  vs  TOTAL GEOMETRIC AREA', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Plot box (-328..328, -148..98)
  E('rect', { x: -328, y: -148, width: 656, height: 244, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, signG);
  // x-axis at y = -20
  E('line', { x1: -306, y1: -20, x2: 306, y2: -20, stroke: '#94A3B8', 'stroke-width': 2.2 }, signG);
  E('line', { x1: -252, y1: 82, x2: -252, y2: -134, stroke: '#94A3B8', 'stroke-width': 2.2 }, signG);
  T(signG, 308, -16, 'x', { size: 17, weight: 800, fill: '#E2E8F0' });
  T(signG, -244, -124, 'y', { size: 17, weight: 800, fill: '#E2E8F0' });

  // Positive lobe a(-220) to c(20), Negative lobe c(20) to b(260)
  const lobePos = E('path', { d: 'M-220,-20 Q-100,-138 20,-20 Z', fill: 'rgba(86,214,155,0.34)', stroke: '#56D69B', 'stroke-width': 2 }, signG);
  const lobeNeg = E('path', { d: 'M20,-20 Q140,86 260,-20 Z', fill: 'rgba(255,107,107,0.34)', stroke: '#FF6B6B', 'stroke-width': 2 }, signG);
  const lobeFlip = E('path', { d: 'M20,-20 Q140,-126 260,-20 Z', fill: 'rgba(86,214,155,0.22)', stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, signG);
  E('path', { d: 'M-240,6 Q-100,-156 20,-20 Q140,104 282,-46', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, signG);

  [-220, 20, 260].forEach((x, idx) => {
    E('circle', { cx: x, cy: -20, r: 6, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, signG);
    const lbl = idx === 0 ? 'a' : idx === 1 ? 'c (root)' : 'b';
    T(signG, idx === 1 ? x - 26 : x, idx === 1 ? 6 : 2, lbl, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  });
  T(signG, -100, -56, '+A₁', { size: 24, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const negTxt = T(signG, 140, 26, '−A₂', { size: 24, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const flipTxt = T(signG, 140, -56, '+|−A₂|', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom comparison cards
  E('rect', { x: -328, y: 112, width: 318, height: 84, rx: 12, fill: 'rgba(255,107,107,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, signG);
  T(signG, -169, 144, 'Signed Integral: ∫ₐᵇ f(x) dx', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(signG, -169, 176, '=  A₁ − A₂   (regions cancel!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: 10, y: 112, width: 318, height: 84, rx: 12, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, signG);
  T(signG, 169, 144, 'Total Area: ∫ₐᵇ |f(x)| dx', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(signG, 169, 176, '=  A₁ + A₂   (split at root c!)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 2. Area Between Two Curves + Parity Shortcut ('btwn1')
  const btwnG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, btwnG);
  T(btwnG, 0, -182, '[SL] AREA BETWEEN CURVES  &  PARITY SHORTCUT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Two curves f(x) top, g(x) bottom
  E('rect', { x: -328, y: -148, width: 326, height: 252, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, btwnG);
  E('line', { x1: -312, y1: 72, x2: -18, y2: 72, stroke: '#64748B', 'stroke-width': 2 }, btwnG);
  // Shaded lens between upper concave-down and lower concave-up
  E('path', { d: 'M-276,20 Q-166,-126 -56,-14 Q-166,76 -276,20 Z', fill: 'rgba(56,189,248,0.28)' }, btwnG);
  E('path', { d: 'M-304,52 Q-166,-136 -30,-30', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.8 }, btwnG);
  E('path', { d: 'M-304,2 Q-166,86 -30,-32', fill: 'none', stroke: '#F06A8A', 'stroke-width': 3.8 }, btwnG);
  // Scanning vertical strip (y_top - y_bottom)
  const sliceR = E('rect', { x: -172, y: -50, width: 14, height: 82, fill: 'rgba(245,183,49,0.55)', stroke: '#FFE45C', 'stroke-width': 2 }, btwnG);
  E('circle', { cx: -276, cy: 20, r: 6, fill: '#FFE45C' }, btwnG);
  E('circle', { cx: -56, cy: -14, r: 6, fill: '#FFE45C' }, btwnG);
  T(btwnG, -166, -78, 'y_top = f(x)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(btwnG, -166, 62, 'y_bottom = g(x)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(btwnG, -166, 94, 'Solve f(x) = g(x) for limits a, b!', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: Formula + steps
  E('rect', { x: 14, y: -148, width: 314, height: 252, rx: 14, fill: 'rgba(56,189,248,0.08)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, btwnG);
  T(btwnG, 171, -112, 'TOP MINUS BOTTOM', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: 32, y: -88, width: 278, height: 56, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: '#56D69B', 'stroke-width': 2 }, btwnG);
  T(btwnG, 171, -52, 'A = ∫ₐᵇ (y_top − y_bot) dx', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(btwnG, 171, -2, '1. Solve f(x) = g(x) for intersections', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(btwnG, 171, 30, '2. Check which curve is ON TOP', { size: 16, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(btwnG, 171, 62, '3. Split if curves cross & swap!', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom: Parity shortcut
  E('rect', { x: -328, y: 120, width: 656, height: 74, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, btwnG);
  T(btwnG, 0, 148, 'PAPER 1 PARITY SHORTCUT ON [−a, a]:', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(btwnG, 0, 178, 'Odd f(−x) = −f(x) ⇒ ∫₋ₐᵃ f = 0    ·    Even f(−x) = f(x) ⇒ 2 ∫₀ᵃ f', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 3. Kinematics v(t) = 2t - 4 Live Particle + MRT ('kin1')
  const kinG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, kinG);
  T(kinG, 0, -182, '[SL] KINEMATICS: DISPLACEMENT vs TOTAL DISTANCE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: v(t) = 2t - 4 graph on [0, 4]
  E('rect', { x: -328, y: -148, width: 312, height: 222, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, kinG);
  // t-axis y = -38, t=0 at -284, t=2 at -172, t=4 at -60
  E('line', { x1: -304, y1: -38, x2: -32, y2: -38, stroke: '#94A3B8', 'stroke-width': 2 }, kinG);
  E('line', { x1: -284, y1: 54, x2: -284, y2: -130, stroke: '#94A3B8', 'stroke-width': 2 }, kinG);
  // Negative triangle t in [0,2], v from -4 to 0 -> (-284, 38) to (-172, -38)
  E('polygon', { points: '-284,-38 -284,38 -172,-38', fill: 'rgba(255,107,107,0.34)' }, kinG);
  // Positive triangle t in [2,4], v from 0 to +4 -> (-172, -38) to (-60, -114)
  E('polygon', { points: '-172,-38 -60,-38 -60,-114', fill: 'rgba(86,214,155,0.34)' }, kinG);
  E('line', { x1: -284, y1: 38, x2: -60, y2: -114, stroke: '#38BDF8', 'stroke-width': 4 }, kinG);
  T(kinG, -242, 4, '−4 m', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(kinG, -98, -62, '+4 m', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(kinG, -172, -16, 't = 2', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kinG, -172, -124, 'v(t) = 2t − 4', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });

  // Right: formulas + particle track
  E('rect', { x: 0, y: -148, width: 328, height: 222, rx: 14, fill: 'rgba(245,183,49,0.08)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, kinG);
  T(kinG, 164, -112, 's  →  v = ds/dt  →  a = dv/dt', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(kinG, 164, -76, 'Net displacement = ∫ v(t) dt = 0 m', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(kinG, 164, -44, 'Total distance = ∫ |v(t)| dt = 8 m!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Live 1D particle motion track inside right box
  E('line', { x1: 34, y1: 12, x2: 294, y2: 12, stroke: '#64748B', 'stroke-width': 4, 'stroke-linecap': 'round' }, kinG);
  T(kinG, 34, 42, '−4 m', { size: 15, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(kinG, 294, 42, '0 m (start/end)', { size: 14.5, weight: 800, anchor: 'end', fill: '#56D69B' });
  const pDot = E('circle', { cx: 294, cy: 12, r: 9, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, kinG);
  const pRead = T(kinG, 164, -10, 't = 0.0 s · dist = 0.0 m', { size: 15.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  E('rect', { x: -328, y: 94, width: 656, height: 96, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, kinG);
  T(kinG, 0, 128, 'REAL WORLD: SINGAPORE MRT BRAKING TELEMETRY', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(kinG, 0, 162, 'Onboard computers integrate measured v(t) to hit exact platform stop marks!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // 4. Worked Kinematics Example v(t) = t^2 - 4t + 3 ('ex2')
  const ex2Steps = ibmaaSteps(d.fg, '[SL] KINEMATICS: v(t) = t² − 4t + 3 ON [0, 4]', [
    ['ANTIDERIV', 'F(t) = **t³/3 − 2t² + 3t**  (F(0) = 0)'],
    ['DISPLACE', 'F(4) − F(0) = 64/3 − 32 + 12 = **4/3 m**'],
    ['ROOTS v=0', '(t − 1)(t − 3) = 0  ⇒  turn at **t = 1, 3**'],
    ['DISTANCE', '|4/3−0| + |0−4/3| + |4/3−0| = **4 m** ✓'],
  ], { w: 735, stroke: IBMAA.teal });

  // 5. Paper 2 TI-Nspire CX GDC Speed-Run ('gdc1')
  const gdcG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, gdcG);
  T(gdcG, 0, -172, '[SL] PAPER 2 TI-NSPIRE CX  &  SIGN CHART LOCK', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Mock calculator screen
  E('rect', { x: -315, y: -134, width: 630, height: 158, rx: 14, fill: '#0B132B', stroke: '#475569', 'stroke-width': 3 }, gdcG);
  E('rect', { x: -315, y: -134, width: 630, height: 36, rx: 10, fill: '#1E293B' }, gdcG);
  T(gdcG, -296, -110, 'TI-Nspire CX · Calculator', { size: 17, weight: 700, fill: '#94A3B8', font: FB });
  const radChip = chip(gdcG, 'RAD ✓', { size: 17, fill: '#14532D', stroke: '#56D69B', sw: 2.5, color: '#56D69B' });
  tr(radChip, 258, -116);
  T(gdcG, -290, -56, 'nInt( abs( t² − 4t + 3 ), t, 0, 4 )', { size: 23, weight: 800, fill: '#38BDF8', font: FB });
  T(gdcG, 290, -4, '4', { size: 30, weight: 800, anchor: 'end', fill: '#56D69B' });

  // 3 checklist badges below
  const chk = [
    ['1. RAD MODE', 'ALWAYS verify RAD before trig integrals!', '#56D69B'],
    ['2. SIGN CHART', 'Mark every root of f(x)=0 or v(t)=0 first!', '#FFE45C'],
    ['3. abs( )', 'Wrap integrand in abs() for total area/dist!', '#38BDF8'],
  ];
  chk.forEach(([h, b, col], i) => {
    const cx = -214 + i * 214;
    E('rect', { x: cx - 98, y: 52, width: 196, height: 126, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: col, 'stroke-width': 2.5 }, gdcG);
    T(gdcG, cx, 88, h, { size: 18, weight: 800, anchor: 'middle', fill: col });
    const ls = ibmaaWrap(b, 16, 174, FB, 700);
    ls.forEach((ln, k) => T(gdcG, cx, 120 + k * 24, ln, { size: 16, weight: 700, anchor: 'middle', fill: '#F8FAFC', font: FB }));
  });

  d.shot(0, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('btwn1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('kin1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ex2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gdc1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(signG, at('sign1') + 0.05, end('sign1') + 0.25, 780, 385);
  d.pop(btwnG, at('btwn1') + 0.05, end('btwn1') + 0.25, 780, 385);
  d.pop(kinG, at('kin1') + 0.05, end('kin1') + 0.25, 780, 385);
  d.pop(ex2Steps, at('ex2') + 0.05, end('ex2') + 0.25, 780, 385);
  d.pop(gdcG, at('gdc1') + 0.05, end('gdc1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('sign1') && t <= end('sign1') + 0.3) {
      const f = clamp((t - at('sign1')) / Math.max(1, end('sign1') - at('sign1')));
      op(lobePos, clamp(f * 5));
      op(lobeNeg, clamp((f - 0.16) * 5));
      const fl = clamp((f - 0.56) * 3.5);
      op(lobeFlip, fl);
      op(flipTxt, fl);
      op(negTxt, 1 - 0.55 * fl);
    }
    if (t >= at('btwn1') && t <= end('btwn1') + 0.3) {
      const f = clamp((t - at('btwn1')) / Math.max(1, end('btwn1') - at('btwn1')));
      const u = 0.18 + 0.64 * wave(f * 1.4, 1);
      const sx = lerp(-248, -84, u);
      const topY = -20 - Math.sin(u * Math.PI) * 56;
      const botY = 14 + Math.sin(u * Math.PI) * 24;
      attr(sliceR, 'x', sx); attr(sliceR, 'y', topY); attr(sliceR, 'height', Math.max(10, botY - topY));
    }
    if (t >= at('kin1') && t <= end('kin1') + 0.3) {
      const f = clamp((t - at('kin1')) / Math.max(1, end('kin1') - at('kin1')));
      const tv = f * 4;
      const sPos = tv * tv - 4 * tv; // goes 0 -> -4 at t=2 -> 0 at t=4
      const px = 294 + (sPos / 4) * 260;
      attr(pDot, 'cx', px);
      const dist = tv <= 2 ? -sPos : 4 + (sPos + 4);
      setText(pRead, `t = ${tv.toFixed(1)} s · pos = ${sPos.toFixed(1)} m · dist = ${dist.toFixed(1)} m`);
    }
    if (t >= at('ex2') && t <= end('ex2') + 0.3) {
      const f = clamp((t - at('ex2')) / Math.max(1, end('ex2') - at('ex2')));
      ex2Steps.step(1 + f * 4.2);
    }
  };
});
