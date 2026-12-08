/* Scene 0: Cold open (card: False). IB Maths Room A1: Topic 1B (100% HL, FA2029 removed counterexample) ->
   Isha's 4-trap HL warm-up -> Dr Wong 0/4 HL Proof Alert -> Euler's animated Argand Q3 & Im(z) panel ->
   Sigma's Induction & Contradiction gate -> Normal's Row [0 0 0 | 0] Line vs No Solution ->
   Isha's HL Mock Panic -> PROOF OR CONSEQUENCES Episode 2: Complex Planes, Real Proofs! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBMAA.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibmaaRoom(d.bg));
  d.add('title', ibmaaTitle(d.bg, 'Episode 2: Complex Planes, Real Proofs!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const cLoc = pill('IB Maths Room A1 · Singapore · Topic 1B [100% HL · FA2029]', { stroke: IBMAA.accent });

  const cIsha = ibmaaCard(d.fg,
    '1. "Im(3 − 5i) is −5i"\n2. "arg(−1 − i) = arctan(1) = π/4"\n3. "Induction: assume P(k) is true for ALL k"\n4. "Row [0, 0, 0 | 0] means no solution"',
    { w: 695, size: 23.5, tab: "ISHA'S TOPIC 1B [HL] WARM-UP", tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  const stmp = ibmaaStamp(d.fg, '0 / 4  HL PROOF ALERT', '#EF4444');

  // Bespoke animated Argand Quadrant & Im(z) panel for Euler ('eul1')
  const argG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, argG);
  T(argG, 0, -160, 'ARGAND QUADRANT CHECK & REAL Im(z)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Mini Argand Plane centred at (-155, -10)
  const ox = -155, oy = -10;
  E('rect', { x: -315, y: -132, width: 320, height: 245, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, argG);
  E('line', { x1: -295, y1: oy, x2: -15, y2: oy, stroke: '#94A3B8', 'stroke-width': 2.5 }, argG);
  E('line', { x1: ox, y1: -115, x2: ox, y2: 95, stroke: '#94A3B8', 'stroke-width': 2.5 }, argG);
  T(argG, -20, oy - 8, 'Re', { size: 16, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(argG, ox + 10, -98, 'Im', { size: 16, weight: 800, fill: '#CBD5E1' });

  // Wrong Q1 vector (+pi/4) that gets crossed out
  const badVec = G(argG);
  E('line', { x1: ox, y1: oy, x2: ox + 72, y2: oy - 72, stroke: '#FF6B6B', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, badVec);
  E('circle', { cx: ox + 72, cy: oy - 72, r: 6, fill: '#FF6B6B' }, badVec);
  T(badVec, ox + 80, oy - 74, '+π/4?', { size: 17, weight: 800, fill: '#FCA5A5' });
  const badX = cross(argG, 18, '#FF6B6B'); tr(badX, ox + 55, oy - 55);

  // Correct Q3 vector (-1 - i at -3pi/4)
  const q3Line = E('line', { x1: ox, y1: oy, x2: ox - 74, y2: oy + 74, stroke: '#56D69B', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, argG);
  const q3Dot = E('circle', { cx: ox - 74, cy: oy + 74, r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, argG);
  const q3Arc = E('path', { d: `M ${ox + 34} ${oy} A 34 34 0 0 1 ${ox - 24} ${oy + 24}`, fill: 'none', stroke: '#FFE45C', 'stroke-width': 3 }, argG);
  T(argG, ox - 82, oy + 96, '−1 − i (Q3)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(argG, ox + 46, oy + 44, '−3π/4', { size: 18, weight: 800, fill: '#FFE45C' });

  // Right: Real Im(z) box
  E('rect', { x: 24, y: -132, width: 295, height: 245, rx: 14, fill: 'rgba(34,197,94,0.1)', stroke: '#56D69B', 'stroke-width': 2.5 }, argG);
  T(argG, 171, -96, 'z = 3 − 5i', { size: 25, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: 46, y: -74, width: 250, height: 48, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, argG);
  T(argG, 171, -43, '✗  Im(z) = −5i', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  E('rect', { x: 46, y: -10, width: 250, height: 50, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 2.5 }, argG);
  T(argG, 171, 22, '✓  Im(z) = −5  (real!)', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(argG, 171, 82, 'Principal arg ∈ (−π, π]', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Bottom summary bar
  E('rect', { x: -315, y: 128, width: 630, height: 56, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, argG);
  T(argG, 0, 163, 'Sketch quadrant FIRST · Re(z) & Im(z) are strictly REAL!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cSigma = ibmaaCard(d.fg,
    '**FORMAL PROOF [HL · AHL 1.15]:**\n✗  Never assume **P(k) for ALL k** (circular logic!)\n✓  Assume **P(k) for SOME k**, then prove **P(k + 1)**!\n✓  Or **Proof by Contradiction**: assume **¬P** → spark a clash (**⊥**)!',
    { w: 695, size: 22.5, tab: 'SIGMA PROOF GUARD', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#FFE45C' });

  const cNorm = ibmaaCard(d.fg,
    '**3×3 ROW-ECHELON BOTTOM ROW [0, 0, p | q]:**\n✓  **[0, 0, 0 | 0]** → **Infinitely many solutions** (1-parameter line!)\n✗  **[0, 0, 0 | q]** (**q ≠ 0**) → **Inconsistent** (no solution!)\n•  Never divide a row by a parameter like **(k − 3)**!',
    { w: 695, size: 22.5, tab: '3×3 CONSISTENCY CHECK', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#56D69B' });

  const cPanic = ibmaaCard(d.fg,
    '**RESET THE ARGAND AXES!**\nRebuilding **Topic 1B [HL]** cleanly before Paper 1 & Paper 2!',
    { w: 660, size: 26, tab: 'HL MOCK EMERGENCY', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('isha1') - 0.05, { set: 'room', cast: { isha: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('wong1') - 0.05, { set: 'room', cast: { dr_wong: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, isha: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('eul1') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 435, s: 1.0, mood: 'annoyed' } } })
    .shot(at('sig1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 435, s: 1.0, mood: 'smug' } } })
    .shot(at('nrm1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 435, s: 1.0, mood: 'happy' } } })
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
  d.lower('euler', at('eul1') + 0.1, 2.7);
  d.lower('sigma', at('sig1') + 0.1, 2.7);
  d.lower('norm', at('nrm1') + 0.1, 2.7);
  d.shake(at('wong1') + 0.12, 9);
  d.shake(at('eul1') + 0.25, 5);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 555);
  d.pop(cIsha, at('isha1') + 0.08, end('isha1') + 0.2, 775, 360);
  d.pop(stmp, at('wong1') + 0.12, end('wong1') + 0.25, 615, 290);
  d.pop(argG, at('eul1') + 0.06, end('eul1') + 0.2, 785, 380);
  d.pop(cSigma, at('sig1') + 0.08, end('sig1') + 0.2, 785, 365);
  d.pop(cNorm, at('nrm1') + 0.08, end('nrm1') + 0.2, 785, 365);
  d.pop(cPanic, at('isha2') + 0.06, end('isha2') + 0.2, 775, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('wong1') && t < at('eul1')) stmp.set(P(t, at('wong1') + 0.12, 0.35, linear));
    if (t >= at('eul1') && t < at('sig1')) {
      const p = P(t, at('eul1') + 0.4, 0.55, easeOut);
      const q = P(t, at('eul1') + 0.9, 0.65, easeOut);
      op(badVec, 1 - 0.55 * p);
      op(badX, clamp(p * 2));
      tr(badX, ox + 55, oy - 55, 0.5 + 0.6 * clamp(p));
      attr(q3Line, 'x2', lerp(ox, ox - 74, q));
      attr(q3Line, 'y2', lerp(oy, oy + 74, q));
      op(q3Dot, clamp(q * 2));
      op(q3Arc, clamp((q - 0.3) * 2.5));
    } else {
      op(badVec, 1); op(badX, 0); op(q3Dot, 1); op(q3Arc, 1);
    }
  };
});
