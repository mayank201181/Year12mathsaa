/* Scene 0: Cold open (card: False). IB Maths Room A1: Isha's 4-trap Topic 2 warm-up ->
   Dr Wong 0/4 Domain & Flip Alert -> Sigma's animated Backwards Transform & Inverse Gate ->
   Euler's Asymptote Term-Order & HL Polynomials Card -> Normal's Inequality Sign-Flip & HL Preview ->
   Isha's Mock Panic -> PROOF OR CONSEQUENCES Episode 3: Inside Out & Upside Down! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBMAA.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibmaaRoom(d.bg));
  d.add('title', ibmaaTitle(d.bg, 'Episode 3: Inside Out & Upside Down!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const cLoc = pill('IB Maths Room A1 · Singapore · Topic 2: Functions (SL & HL)', { stroke: IBMAA.accent });

  const cIsha = ibmaaCard(d.fg,
    '1. "y = f(2x − 6) stretches by 2 and shifts right 6"\n2. "f⁻¹(x) means the reciprocal 1/f(x)"\n3. "HA of (3x + 1)/(5 − x) is y = 3/5"\n4. "Multiply (2x − 1)/(x + 3) > 1 by (x + 3)"',
    { w: 695, size: 23.5, tab: "ISHA'S TOPIC 2 WARM-UP", tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  const stmp = ibmaaStamp(d.fg, '0 / 4  INSIDE OUT!', '#EF4444');

  // Bespoke animated Transform & Inverse Gate for Sigma ('sig1')
  const gateG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, gateG);
  T(gateG, 0, -158, 'HORIZONTAL OPPOSITE & INVERSE ≠ RECIPROCAL', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left box: f(2x - 6) = f(2(x - 3))
  E('rect', { x: -315, y: -126, width: 300, height: 228, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, gateG);
  T(gateG, -165, -92, 'y = f(2x − 6)', { size: 23, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const badTr = G(gateG);
  E('rect', { x: -292, y: -70, width: 254, height: 46, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, badTr);
  T(badTr, -165, -40, '✗ Stretch 2, Right 6', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const badX = cross(gateG, 18, '#FF6B6B'); tr(badX, -165, -47);
  const goodTr = G(gateG);
  E('rect', { x: -292, y: -6, width: 254, height: 84, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 2.5 }, goodTr);
  T(goodTr, -165, 24, '✓ Factor: f(2(x − 3))', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(goodTr, -165, 58, 'Stretch 1/2 · Right 3', { size: 18, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });

  // Right box: f^-1(x) vs 1/f(x)
  E('rect', { x: 10, y: -126, width: 305, height: 228, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, gateG);
  T(gateG, 162, -92, 'f⁻¹(x)  vs  1 / f(x)', { size: 23, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('rect', { x: 30, y: -70, width: 265, height: 68, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 2 }, gateG);
  T(gateG, 162, -40, 'f⁻¹(x) = INVERSE', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gateG, 162, -14, 'Reflect across y = x', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  E('rect', { x: 30, y: 12, width: 265, height: 68, rx: 10, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2 }, gateG);
  T(gateG, 162, 42, '[f(x)]⁻¹ = 1 / f(x)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(gateG, 162, 68, 'Reciprocal of y-values', { size: 17, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // Bottom bar
  E('rect', { x: -315, y: 122, width: 630, height: 56, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, gateG);
  T(gateG, 0, 157, 'Inside f acts BACKWARDS · f⁻¹ undoes f, never 1/f(x)!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cEuler = ibmaaCard(d.fg,
    '**ASYMPTOTE TERM-ORDER GUARD:**\n✗  (3x + 1)/(5 − x)  ≠  HA 3/5!\n✓  Rewrite **(3x + 1)/(−x + 5)** → HA **y = 3/(−1) = −3**!\n**[HL] ALSO AHEAD:** Remainder/Factor, **Vieta**, & **oblique asymptotes**!',
    { w: 695, size: 22.5, tab: 'EULER ASYMPTOTE CHECK', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  const cNorm = ibmaaCard(d.fg,
    '**INEQUALITY SIGN-FLIP GUARD:**\n✗  NEVER multiply **(2x − 1)/(x + 3) > 1** by **(x + 3)**!\n✓  Sign reverses when **x < −3** — subtract **1** into one fraction!\n**[HL] GRAPHS:** Odd/even parity · **|f(x)|** · **f(|x|)** · **1/f(x)** · **[f(x)]²**!',
    { w: 695, size: 22, tab: 'HL GRAPHS & INEQUALITIES', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#56D69B' });

  const cPanic = ibmaaCard(d.fg,
    '**GRAB THE ERASER!**\nRebuilding **Topic 2 (SL & HL)** right side up before Paper 1 & 2!',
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
  d.pop(cIsha, at('isha1') + 0.08, end('isha1') + 0.2, 775, 365);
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
      const p = P(t, at('sig1') + 0.45, 0.55, easeOut);
      op(badTr, 1 - 0.55 * p);
      op(badX, clamp(p * 2));
      tr(badX, -165, -47, 0.5 + 0.55 * clamp(p));
      op(goodTr, clamp((p - 0.2) * 2.5));
    } else {
      op(badTr, 1); op(badX, 0); op(goodTr, 1);
    }
  };
});
