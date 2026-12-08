/* Scene 0: Cold open (card: False). IB Maths Room A1: Isha's 4-trap Topic 1A warm-up ->
   Dr Wong 0/4 Domain & Sign Alert -> Sigma's animated |r| < 1 Convergence Gate & Sigma Count ->
   Euler's Log Product vs Sum & Domain Card -> Normal's Sign Trap & HL Preview ->
   Isha's Mock Panic -> PROOF OR CONSEQUENCES Episode 1: Check Your Domain! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBMAA.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibmaaRoom(d.bg));
  d.add('title', ibmaaTitle(d.bg, 'Episode 1: Check Your Domain!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const cLoc = pill('IB Maths Room A1 · Singapore · FA2029 Pure Algebra (No TVM)', { stroke: IBMAA.accent });

  const cIsha = ibmaaCard(d.fg,
    '1. "log(x + y) = log x + log y"\n2. "Sigma from k = 3 to 10 has 7 terms"\n3. "In (2 − 3x)⁵, drop the minus sign"\n4. "S∞ = u₁/(1 − r) works when r = 2"',
    { w: 690, size: 24, tab: "ISHA'S TOPIC 1A WARM-UP", tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  const stmp = ibmaaStamp(d.fg, '0 / 4  DOMAIN ALERT', '#EF4444');

  // Bespoke animated Convergence Gate & Sigma Count panel for Sigma ('sig1')
  const gateG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, gateG);
  T(gateG, 0, -158, 'CONVERGENCE GATE & INCLUSIVE SIGMA COUNT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: |r| < 1 gate
  E('rect', { x: -315, y: -128, width: 300, height: 225, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, gateG);
  T(gateG, -165, -94, 'S∞ = u₁ / (1 − r)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -290, y: -74, width: 250, height: 44, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 2 }, gateG);
  T(gateG, -165, -44, 'VALID ONLY:  |r| < 1', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const badR = G(gateG);
  E('rect', { x: -290, y: -14, width: 250, height: 48, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, badR);
  T(badR, -165, 17, 'r = 2  →  DIVERGES!', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const badX = cross(gateG, 20, '#FF6B6B'); tr(badX, -165, 10);
  T(gateG, -165, 72, 'rⁿ explodes when |r| ≥ 1', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right box: k = 3..10 has 8 terms
  E('rect', { x: 10, y: -128, width: 305, height: 225, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, gateG);
  T(gateG, 162, -94, '∑ (k = 3 to 10)', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const kBoxes = [];
  for (let i = 0; i < 8; i++) {
    const bx = 30 + (i % 4) * 68, by = -68 + Math.floor(i / 4) * 56;
    const kb = G(gateG); tr(kb, bx + 26, by + 22);
    E('rect', { x: -26, y: -22, width: 52, height: 44, rx: 8, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2 }, kb);
    T(kb, 0, 8, String(3 + i), { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    kBoxes.push(kb);
  }
  T(gateG, 162, 72, '10 − 3 + 1 = 8 terms (NOT 7!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom summary bar
  E('rect', { x: -315, y: 118, width: 630, height: 60, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, gateG);
  T(gateG, 0, 155, 'Check |r| < 1 first · Count sigma terms inclusively: n − m + 1!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cEuler = ibmaaCard(d.fg,
    '**LOGARITHM LAWS & DOMAIN:**\n✓  **logₐ(xy) = logₐ x + logₐ y**  (products → sums)\n✗  **logₐ(x + y)** does NOT split!\n✓  Strict domain: argument **x > 0**, base **a > 0, a ≠ 1**!',
    { w: 695, size: 23, tab: 'EULER DOMAIN CHECK', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  const cNorm = ibmaaCard(d.fg,
    '**SL BINOMIAL SIGN LOCK:**\n• Keep **(−3x)** inside the bracket before raising to any power!\n**[HL] EXTENSIONS IN THIS EPISODE:**\n• Counting (**nPr / nCr**, Gap method) · **(1 + x)^q** (**|x| < 1**) · Partial fractions!',
    { w: 695, size: 22.5, tab: 'SL + HL ROADMAP', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#56D69B' });

  const cPanic = ibmaaCard(d.fg,
    '**WIPE THE WHITEBOARD!**\nRebuilding **Topic 1A (SL & HL)** cleanly before Paper 1 & 2!',
    { w: 660, size: 26, tab: 'MOCK EXAM EMERGENCY', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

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
  d.pop(stmp, at('wong1') + 0.12, end('wong1') + 0.25, 615, 290);
  d.pop(gateG, at('sig1') + 0.06, end('sig1') + 0.2, 785, 375);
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
      const p = P(t, at('sig1') + 0.5, 0.6, easeOut);
      op(badR, 1 - 0.55 * p);
      op(badX, clamp(p * 2));
      tr(badX, -165, 10, 0.5 + 0.6 * clamp(p));
      kBoxes.forEach((kb, i) => op(kb, clamp((f - 0.25) * 14 - i * 0.8)));
    } else {
      op(badR, 1); op(badX, 0);
      kBoxes.forEach(kb => op(kb, 1));
    }
  };
});
