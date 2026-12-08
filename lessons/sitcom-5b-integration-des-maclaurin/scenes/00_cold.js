/* Scene 0: Cold open (card: False). IB Maths Room A1: Isha's 4 Topic 5B blunders ->
   Dr Wong 0/4 +C ALERT + Degree Mode shock -> Sigma's animated Riemann rectangles & Maclaurin n! vs plain n ->
   Euler's Volumes & First-Order ODEs lock -> Normal's Signed Area & real-world stakes ->
   Isha's +C / Radian Panic -> PROOF OR CONSEQUENCES Episode 8: Plus C or Bust! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBMAA.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibmaaRoom(d.bg));
  d.add('title', ibmaaTitle(d.bg, 'Episode 8: Plus C or Bust!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const cLoc = pill('IB Maths Room A1 · Singapore · Topic 5B: Integration, ODEs & Maclaurin', { stroke: IBMAA.accent });

  const cIsha = ibmaaCard(d.fg,
    '1. "∫ 1/(2x + 3) dx = ln(2x + 3)"  (no ×½, no +C!)\n2. "v = 2t − 4 on [0, 4] → distance = 0 m!"\n3. "Washer volume = π ∫ (R − r)² dx"\n4. "ln(1 + x) = x − x²/2! + x³/3! − …"',
    { w: 695, size: 23, tab: "ISHA'S TOPIC 5B WARM-UP", tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  const stmp = ibmaaStamp(d.fg, '0 / 4   +C ALERT', '#EF4444');
  const degPill = chip(d.fg, 'TI-Nspire Mode: DEG  ✗  →  SWITCH TO RAD!', { size: 22, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 3, color: '#FFFFFF' });

  // Mini-showpiece for Sigma ('sig1'): Animated Riemann bars + Maclaurin ln(1+x) trap
  const sigG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, sigG);
  T(sigG, 0, -160, 'RIEMANN SUMS  &  [HL] MACLAURIN PRECISION', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Animated Riemann rectangles under curve
  E('rect', { x: -318, y: -130, width: 310, height: 235, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, sigG);
  T(sigG, -163, -98, 'Riemann Sum → Exact Area', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -296, y1: 62, x2: -28, y2: 62, stroke: '#64748B', 'stroke-width': 2 }, sigG);
  E('line', { x1: -284, y1: 76, x2: -284, y2: -74, stroke: '#64748B', 'stroke-width': 2 }, sigG);
  const rBars = [];
  const fnY = u => 0.28 + 0.58 * Math.sin(u * Math.PI * 0.85) + 0.14 * u;
  for (let i = 0; i < 12; i++) {
    const bx = -276 + i * 20;
    const h = fnY((i + 0.5) / 12) * 110;
    rBars.push(E('rect', { x: bx, y: 62 - h, width: 18, height: h, fill: 'rgba(56,189,248,0.38)', stroke: '#38BDF8', 'stroke-width': 1.5 }, sigG));
  }
  let cPath = '';
  for (let i = 0; i <= 24; i++) {
    const u = i / 24, px = -276 + u * 240, py = 62 - fnY(u) * 110;
    cPath += (i ? 'L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1) + ' ';
  }
  E('path', { d: cPath, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3.5, 'stroke-linecap': 'round' }, sigG);
  T(sigG, -163, 92, '∑ f(xᵢ) Δx  →  ∫ₐᵇ f(x) dx = F(b)−F(a)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right: HL IBP + Maclaurin ln(1+x) plain-n gate
  E('rect', { x: 10, y: -130, width: 308, height: 235, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, sigG);
  T(sigG, 164, -98, '[HL] BY PARTS & MACLAURIN', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  E('rect', { x: 30, y: -76, width: 268, height: 46, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 2 }, sigG);
  T(sigG, 164, -46, 'ln(1+x) = x − x²/2 + x³/3 − …', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const badMac = G(sigG);
  E('rect', { x: 30, y: -14, width: 268, height: 50, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, badMac);
  T(badMac, 164, 17, 'x − x²/2! + x³/3!  (NO n!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const macCross = cross(sigG, 19, '#FF6B6B'); tr(macCross, 164, 11);
  T(sigG, 164, 78, 'Plain n on ln(1+x) & arctan x!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -318, y: 122, width: 636, height: 56, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, sigG);
  T(sigG, 0, 157, 'Always add + C on indefinite integrals · Pick u by LIATE in [HL] parts!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cEuler = ibmaaCard(d.fg,
    '**[HL] VOLUMES & FIRST-ORDER ODEs:**\n✓  **Washer:** **π ∫ (R² − r²) dx** — square FIRST, subtract SECOND!\n✓  **y-axis:** **π ∫ x² dy** with **y-limits**!\n✓  **ODE toolkit:** Separation · Homogeneous **y = vx** · Factor **μ(x)**',
    { w: 695, size: 22.5, tab: 'EULER GEOMETRY & ODEs', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  const cNorm = ibmaaCard(d.fg,
    '**SIGNED TOTALS & REAL-WORLD STAKES:**\n• **Displacement** = **∫ v dt**  vs  **Total distance** = **∫ |v| dt** (split at roots!)\n• Powers **Singapore MRT** braking, **rocket nozzles**, **IV drips** & **chips**\n• SL core + HL mastery in **nine crisp scenes**!',
    { w: 695, size: 22, tab: 'SL + HL ROADMAP', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#56D69B' });

  const cPanic = ibmaaCard(d.fg,
    '**RADIANS LOCKED · + C ON MY SLEEVE!**\nWipe the board and rebuild **Topic 5B (SL & HL)** before the mock!',
    { w: 660, size: 24.5, tab: 'MOCK EXAM EMERGENCY', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('isha1') - 0.05, { set: 'room', cast: { isha: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('wong1') - 0.05, { set: 'room', cast: { dr_wong: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, isha: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('sig1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('eul1') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('nrm1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
    .shot(at('isha2') - 0.05, { set: 'room', cast: { isha: { x: 215, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('title') - 0.05, { set: 'title', cast: {
      isha: { x: 200, y: 635, s: 0.44, mood: 'happy' },
      dr_wong: { x: 400, y: 635, s: 0.44, mood: 'deadpan' },
      sigma: { x: 600, y: 635, s: 0.46, mood: 'happy' },
      euler: { x: 800, y: 635, s: 0.44, mood: 'smug' },
      norm: { x: 1000, y: 635, s: 0.44, mood: 'happy' },
    } });

  d.lower('isha', at('isha1') + 0.1, 2.7);
  d.lower('dr_wong', at('wong1') + 0.1, 2.6);
  d.lower('sigma', at('sig1') + 0.1, 2.7);
  d.lower('euler', at('eul1') + 0.1, 2.7);
  d.lower('norm', at('nrm1') + 0.1, 2.7);
  d.shake(at('wong1') + 0.12, 9);
  d.shake(at('sig1') + 0.25, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 555);
  d.pop(cIsha, at('isha1') + 0.08, end('isha1') + 0.2, 775, 360);
  d.pop(stmp, at('wong1') + 0.12, end('wong1') + 0.25, 615, 275);
  d.pop(degPill, at('wong1') + 0.55, end('wong1') + 0.25, 615, 395);
  d.pop(sigG, at('sig1') + 0.06, end('sig1') + 0.2, 785, 375);
  d.pop(cEuler, at('eul1') + 0.08, end('eul1') + 0.2, 785, 365);
  d.pop(cNorm, at('nrm1') + 0.08, end('nrm1') + 0.2, 785, 365);
  d.pop(cPanic, at('isha2') + 0.06, end('isha2') + 0.2, 775, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('wong1') && t < at('sig1')) stmp.set(P(t, at('wong1') + 0.12, 0.35, linear));
    if (t >= at('sig1') && t < at('eul1')) {
      const f = clamp((t - at('sig1')) / Math.max(1, end('sig1') - at('sig1')));
      rBars.forEach((b, i) => op(b, clamp(f * 16 - i * 0.65)));
      const p = P(t, at('sig1') + 1.2, 0.55, easeOut);
      op(badMac, 1 - 0.55 * p);
      op(macCross, clamp(p * 2));
      tr(macCross, 164, 11, 0.5 + 0.55 * clamp(p));
    } else {
      op(badMac, 1); op(macCross, 0);
    }
  };
});
