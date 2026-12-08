/* Scene 4: 3D Solving trig equations [SL].
   Divide-by-sin x Trap Comparator -> Quadratic cos 2x + sin x = 0 Steps & Unit-Circle Roots ->
   SHOWPIECE: Animated Domain-Scaling Sine Cycles for sin(2x) = 1/2 (u = 2x in [0, 4π] -> 4 roots!) ->
   Paper 2 TI-Nspire CX RAD vs DEG Guard & Zero-Crossing Check. */
scene('equations', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. Divide-by-sin x Trap Comparator ('div1')
  const cDiv = ibmaaCompare(d.fg,
    { title: '✗ NEVER DIVIDE BY sin x!', col: '#FF6B6B', body: '• **sin x cos x = sin x**\n• Dividing by **sin x** leaves **cos x = 1**\n• THROWS AWAY all roots where **sin x = 0** (**0, π, 2π**)!'},
    { title: '✓ MOVE LEFT & FACTOR!', col: '#56D69B', body: '• **sin x cos x − sin x = 0**\n• **sin x (cos x − 1) = 0**\n• Keeps **sin x = 0** AND **cos x = 1** ✓' },
    { w: 720 });

  // 2. Quadratic Trig Equation Step 1 ('quad1')
  const q1Steps = ibmaaSteps(d.fg, '[SL] SOLVE cos 2x + sin x = 0  FOR  0 ≤ x ≤ 2π', [
    ['MATCH', 'Use **cos 2x = 1 − 2 sin²x** to match **sin x**!'],
    ['SUBSTITUTE', '(1 − 2 sin²x) + sin x = 0'],
    ['REARRANGE', 'Multiply by −1:  **2 sin²x − sin x − 1 = 0**'],
    ['FACTORISE', '**(2 sin x + 1)(sin x − 1) = 0**'],
  ], { w: 720, stroke: IBMAA.sky });

  // 3. Quadratic Trig Equation Step 2 + Unit Circle Roots ('quad2')
  const q2G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.emerald, 'stroke-width': 4 }, q2G);
  T(q2G, 0, -176, '[SL] TWO BRANCHES ON [0, 2π] → THREE EXACT ROOTS', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: mini unit circle at (-182, 16), R = 114
  E('line', { x1: -316, y1: 16, x2: -48, y2: 16, stroke: '#64748B', 'stroke-width': 2 }, q2G);
  E('line', { x1: -182, y1: -116, x2: -182, y2: 148, stroke: '#64748B', 'stroke-width': 2 }, q2G);
  E('circle', { cx: -182, cy: 16, r: 114, fill: 'rgba(56,189,248,0.06)', stroke: '#60A5FA', 'stroke-width': 2.5 }, q2G);
  // Horizontal level y = -1/2 (16 + 57 = 73)
  E('line', { x1: -306, y1: 73, x2: -58, y2: 73, stroke: '#F5B731', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, q2G);
  T(q2G, -310, 68, '−½', { size: 15, weight: 800, fill: '#F5B731' });
  // Roots: pi/2 (-182, -98), 7pi/6 (-182 - 98.7, 73) = (-280.7, 73), 11pi/6 (-182 + 98.7, 73) = (-83.3, 73)
  const rootDots = [
    { x: -182, y: -98, lx: -182, ly: -112, lbl: 'π/2', col: '#56D69B' },
    { x: -280.7, y: 73, lx: -294, ly: 102, lbl: '7π/6', col: '#FFE45C' },
    { x: -83.3, y: 73, lx: -70, ly: 102, lbl: '11π/6', col: '#FFE45C' },
  ].map(r => {
    const g = G(q2G);
    E('line', { x1: -182, y1: 16, x2: r.x, y2: r.y, stroke: r.col, 'stroke-width': 3 }, g);
    E('circle', { cx: r.x, cy: r.y, r: 7.5, fill: r.col, stroke: '#FFFFFF', 'stroke-width': 2 }, g);
    T(g, r.lx, r.ly, r.lbl, { size: 17.5, weight: 800, anchor: 'middle', fill: r.col });
    return g;
  });

  // Right: branch summary
  E('rect', { x: -18, y: -134, width: 348, height: 294, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, q2G);
  E('rect', { x: 0, y: -114, width: 312, height: 84, rx: 10, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2 }, q2G);
  T(q2G, 156, -80, 'Branch 1:  sin x = 1', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(q2G, 156, -46, 'x = π/2', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 0, y: -12, width: 312, height: 96, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: '#F5B731', 'stroke-width': 2 }, q2G);
  T(q2G, 156, 20, 'Branch 2:  sin x = −1/2', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(q2G, 156, 50, 'Q3 & Q4 (ref π/6):', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(q2G, 156, 76, 'x = 7π/6,  11π/6', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(q2G, 156, 128, 'Answer:  x = π/2, 7π/6, 11π/6', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(q2G, 0, 194, 'Always choose the cos 2x form matching the linear trig term!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 4. SHOWPIECE: Animated Domain-Scaling Two-Cycle Sine Wave ('scale1' & 'scale2')
  const scG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, scG);
  T(scG, 0, -178, '[SL] DOMAIN SCALING: sin(2x) = 1/2  ON  0 ≤ x ≤ 2π', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Domain scaling pill header
  E('rect', { x: -326, y: -148, width: 652, height: 50, rx: 12, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2 }, scG);
  T(scG, 0, -115, '0 ≤ x ≤ 2π    ⇒    u = 2x  spans  0 ≤ u ≤ 4π  (TWO FULL CYCLES!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Two cycles of sin(u) across x = -290..+290 (width 580 -> 4π, so 1π = 145 px), y centre = -4, amp = 68
  E('line', { x1: -304, y1: -4, x2: 304, y2: -4, stroke: '#64748B', 'stroke-width': 2 }, scG);
  E('line', { x1: -290, y1: -84, x2: -290, y2: 76, stroke: '#64748B', 'stroke-width': 2 }, scG);
  // Highlight 2nd cycle region (2π..4π -> x = 0..+290)
  const cyc2Box = E('rect', { x: 0, y: -78, width: 290, height: 150, rx: 8, fill: 'rgba(245,183,49,0.1)', stroke: '#F5B731', 'stroke-width': 1.5, 'stroke-dasharray': '5 4' }, scG);
  T(scG, -145, 72, 'Cycle 1 (0 → 2π)', { size: 15, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  T(scG, 145, 72, 'Cycle 2 (2π → 4π)', { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  // Target horizontal line y = 1/2 -> py = -4 - 34 = -38
  E('line', { x1: -290, y1: -38, x2: 300, y2: -38, stroke: '#56D69B', 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }, scG);
  T(scG, -300, -33, '½', { size: 16, weight: 800, anchor: 'end', fill: '#56D69B' });

  let sd = '';
  for (let i = 0; i <= 96; i++) {
    const f = i / 96;
    const gx = -290 + f * 580;
    const gy = -4 - 68 * Math.sin(4 * Math.PI * f);
    sd += (i === 0 ? 'M' : 'L') + gx.toFixed(1) + ',' + gy.toFixed(1) + ' ';
  }
  const scCurve = E('path', { d: sd, fill: 'none', stroke: '#60A5FA', 'stroke-width': 4, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, scG);

  // 4 root dots at u = pi/6, 5pi/6, 13pi/6, 17pi/6 (labels cleanly offset outside each crest)
  const uVals = [1 / 6, 5 / 6, 13 / 6, 17 / 6];
  const uLbls = ['π/6', '5π/6', '13π/6', '17π/6'];
  const uOff = [-22, 26, -26, 28];
  const scDots = uVals.map((u, idx) => {
    const gx = -290 + (u / 4) * 580;
    const g = G(scG);
    E('circle', { cx: gx, cy: -38, r: 7.5, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2.5 }, g);
    T(g, gx + uOff[idx], -48, uLbls[idx], { size: 15, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return g;
  });

  // Bottom box: switches from scale1 cue to scale2 divide-by-2 final answer!
  const scFoot1 = G(scG);
  E('rect', { x: -326, y: 102, width: 652, height: 92, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, scFoot1);
  T(scFoot1, 0, 138, 'NEVER stop at just 2 roots from Cycle 1!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(scFoot1, 0, 172, 'Expand u = 2x to [0, 4π] FIRST, list ALL roots, divide by 2 LAST!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  const scFoot2 = G(scG);
  E('rect', { x: -326, y: 102, width: 652, height: 92, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, scFoot2);
  T(scFoot2, 0, 136, 'u = π/6,  5π/6,  13π/6,  17π/6    (÷ 2 at the very end)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(scFoot2, 0, 174, 'x = π/12,  5π/12,  13π/12,  17π/12   →  4 DISTINCT ROOTS ✓', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 5. Paper 2 TI-Nspire CX Mode & Zero-Crossing Guard ('gdc1')
  const gdcG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, gdcG);
  T(gdcG, 0, -160, '[SL] PAPER 2 TI-NSPIRE CX DISCIPLINE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  // Calculator screen frame
  E('rect', { x: -316, y: -130, width: 632, height: 226, rx: 14, fill: '#0B1220', stroke: '#475569', 'stroke-width': 3 }, gdcG);
  // Top status bar with glowing RAD badge
  E('rect', { x: -316, y: -130, width: 632, height: 40, rx: 12, fill: '#1E293B' }, gdcG);
  T(gdcG, -294, -104, 'f₁(x) = LHS − RHS   ·   Window: [0, 2π]', { size: 17, weight: 700, fill: '#CBD5E1', font: FB });
  const radBadge = G(gdcG);
  E('rect', { x: 214, y: -124, width: 88, height: 28, rx: 8, fill: '#15803D', stroke: '#56D69B', 'stroke-width': 2 }, radBadge);
  T(radBadge, 258, -104, 'RAD ✓', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  // Zero crossings plot
  E('line', { x1: -286, y1: -12, x2: 286, y2: -12, stroke: '#64748B', 'stroke-width': 2 }, gdcG);
  E('path', { d: 'M-280,44 C-210,-94 -120,-94 -60,-12 C0,64 90,64 150,-12 C210,-82 250,-44 280,18', fill: 'none', stroke: '#38BDF8', 'stroke-width': 4 }, gdcG);
  [-242, -60, 150, 266].forEach(zx => E('circle', { cx: zx, cy: -12, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, gdcG));
  T(gdcG, 0, 74, 'Graph LHS − RHS over exact domain & count EVERY zero!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(gdcG, 0, 148, 'Check RAD vs DEG in the top-right status bar on EVERY question!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('quad1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('quad2') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('scale1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('scale2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gdc1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'happy' } } });

  d.pop(cDiv, at('div1') + 0.05, end('div1') + 0.2, 785, 380);
  d.pop(q1Steps, at('quad1') + 0.05, end('quad1') + 0.2, 780, 385);
  d.pop(q2G, at('quad2') + 0.05, end('quad2') + 0.2, 780, 385);
  d.pop(scG, at('scale1') + 0.05, end('scale2') + 0.2, 780, 385);
  d.pop(gdcG, at('gdc1') + 0.05, S.D + 5, 785, 380);

  return t => {
    d.upd(t);
    if (t >= at('quad1') && t <= end('quad1') + 0.3) {
      const f = clamp((t - at('quad1')) / Math.max(1, end('quad1') - at('quad1')));
      q1Steps.step(1 + f * 4.2);
    }
    if (t >= at('quad2') && t <= end('quad2') + 0.3) {
      const f = clamp((t - at('quad2')) / Math.max(1, end('quad2') - at('quad2')));
      rootDots.forEach((g, i) => op(g, clamp((f - 0.1 - i * 0.24) * 5)));
    }
    if (t >= at('scale1') && t <= end('scale2') + 0.3) {
      const in2 = t >= at('scale2') - 0.05;
      op(scFoot1, in2 ? 0 : 1);
      op(scFoot2, in2 ? 1 : 0);
      const p1 = clamp((t - at('scale1')) / Math.max(1, end('scale1') - at('scale1')));
      const drawP = in2 ? 1 : easeOut(clamp(p1 * 1.5));
      attr(scCurve, 'stroke-dashoffset', (1 - drawP).toFixed(4));
      op(cyc2Box, in2 ? 1 : clamp((p1 - 0.35) * 3));
      scDots.forEach((g, i) => {
        const thresh = i < 2 ? 0.2 + i * 0.15 : 0.55 + (i - 2) * 0.14;
        op(g, in2 ? 1 : clamp((p1 - thresh) * 5));
      });
    }
    if (t >= at('gdc1') && t <= S.D + 5) {
      op(radBadge, 0.72 + 0.28 * wave(t, 0.9));
    }
  };
});
