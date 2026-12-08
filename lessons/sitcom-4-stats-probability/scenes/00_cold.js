/* Scene 0: Cold open (card: False). IB Maths Room A1: FA2029 scope (no bivariate r/regression) ->
   Isha's 4-trap Topic 4 warm-up -> Dr Wong 0/4 Stat Alert ->
   Normal's animated Variance vs Dependence Shield -> Euler's Linear Coding Card ->
   Sigma's HL Density & Bayes Card -> Isha's Mock Panic ->
   PROOF OR CONSEQUENCES Episode 6: Out of Bounds! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 22, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBMAA.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibmaaRoom(d.bg));
  d.add('title', ibmaaTitle(d.bg, 'Episode 6: Out of Bounds!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const cLoc = pill('IB Maths Room A1 · FA2029 Topic 4 (No Bivariate r or Regression)', { stroke: IBMAA.accent });

  const cIsha = ibmaaCard(d.fg,
    '1. "In N(50, 16), type σ = 16 into normCdf"\n2. "Mutually exclusive events are independent"\n3. "Adding +5 to every score adds 5 to σ"\n4. "A continuous PDF f(x) = 2 is impossible"',
    { w: 695, size: 23.5, tab: "ISHA'S TOPIC 4 WARM-UP", tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  const stmp = ibmaaStamp(d.fg, '0 / 4  STAT ALERT', '#EF4444');

  // Bespoke animated Variance & Dependence Shield Panel for Normal ('nrm1')
  const shieldG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, shieldG);
  T(shieldG, 0, -158, 'NORMAL NOTATION & INDEPENDENCE GUARD', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left panel: N(50, 16) variance vs SD
  E('rect', { x: -315, y: -128, width: 300, height: 228, rx: 14, fill: 'rgba(20,184,166,0.12)', stroke: IBMAA.teal, 'stroke-width': 2.5 }, shieldG);
  T(shieldG, -165, -92, 'X ~ N(μ, σ²)  =  N(50, 16)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const badSig = G(shieldG);
  E('rect', { x: -290, y: -68, width: 250, height: 48, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, badSig);
  T(badSig, -165, -36, 'σ = 16  (VARIANCE!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const badX = cross(shieldG, 18, '#FF6B6B'); tr(badX, -165, -44);
  const goodSig = G(shieldG);
  E('rect', { x: -290, y: -2, width: 250, height: 50, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 2.5 }, goodSig);
  T(goodSig, -165, 31, '✓  σ = √16 = 4', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(shieldG, -165, 78, 'Always root σ² for GDC!', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right panel: Mutually exclusive ≠ independent
  E('rect', { x: 10, y: -128, width: 305, height: 228, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, shieldG);
  T(shieldG, 162, -92, 'DISJOINT ≠ INDEPENDENT', { size: 20, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('circle', { cx: 104, cy: -18, r: 44, fill: 'rgba(240,106,138,0.25)', stroke: '#F06A8A', 'stroke-width': 3 }, shieldG);
  E('circle', { cx: 220, cy: -18, r: 44, fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 3 }, shieldG);
  T(shieldG, 104, -10, 'A', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(shieldG, 220, -10, 'B', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(shieldG, 162, 54, 'P(A ∩ B) = 0 ≠ P(A)P(B)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(shieldG, 162, 80, 'Non-zero disjoint → DEPENDENT!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Bottom bar
  E('rect', { x: -315, y: 120, width: 630, height: 56, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, shieldG);
  T(shieldG, 0, 154, 'Take σ = √σ² for normCdf · Check P(A ∩ B) = P(A)P(B) for independence!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cEuler = ibmaaCard(d.fg,
    '**LINEAR CODING:  Y = aX + b**\n✓  Adding **+5** shifts every score together — **σ stays FIXED!**\n✓  Scaling by **a** scales SD by **|a|** and variance by **a²**!\n•  Hook: **Shift Leaves Spread, Scale Squares Variance!**',
    { w: 695, size: 23, tab: 'EULER SPREAD GUARD', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  const cSigma = ibmaaCard(d.fg,
    '**[HL] CONTINUOUS PDFs & BAYES:**\n✓  **f(x) = 2** on **[0, 0.5]** is valid **density** — area **∫₀^(0.5) 2 dx = 1**!\n✓  Only **area** is a probability (**f(x) ≥ 0**, total integral **= 1**)\n✓  Plus **[HL]** 3-branch **Bayes\' theorem** & **Var(X) = E(X²) − [E(X)]²**!',
    { w: 700, size: 22, tab: 'HL EXTENSIONS PREVIEW', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#56D69B' });

  const cPanic = ibmaaCard(d.fg,
    '**WIPE THE WHITEBOARD!**\nRebuilding **Topic 4 (SL & HL)** cleanly before Paper 1 & 2!',
    { w: 660, size: 26, tab: 'MOCK EXAM EMERGENCY', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('isha1') - 0.05, { set: 'room', cast: { isha: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('wong1') - 0.05, { set: 'room', cast: { dr_wong: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, isha: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('nrm1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 430, s: 1.0, mood: 'annoyed' } } })
    .shot(at('eul1') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 430, s: 1.0, mood: 'smug' } } })
    .shot(at('sig1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 430, s: 1.0, mood: 'happy' } } })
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
  d.lower('norm', at('nrm1') + 0.1, 2.7);
  d.lower('euler', at('eul1') + 0.1, 2.7);
  d.lower('sigma', at('sig1') + 0.1, 2.7);
  d.shake(at('wong1') + 0.12, 9);
  d.shake(at('nrm1') + 0.25, 6);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 555);
  d.pop(cIsha, at('isha1') + 0.08, end('isha1') + 0.2, 775, 360);
  d.pop(stmp, at('wong1') + 0.12, end('wong1') + 0.25, 615, 290);
  d.pop(shieldG, at('nrm1') + 0.06, end('nrm1') + 0.2, 785, 375);
  d.pop(cEuler, at('eul1') + 0.08, end('eul1') + 0.2, 785, 365);
  d.pop(cSigma, at('sig1') + 0.08, end('sig1') + 0.2, 785, 365);
  d.pop(cPanic, at('isha2') + 0.06, end('isha2') + 0.2, 775, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('wong1') && t < at('nrm1')) stmp.set(P(t, at('wong1') + 0.12, 0.35, linear));
    if (t >= at('nrm1') && t < at('eul1')) {
      const p = P(t, at('nrm1') + 0.55, 0.55, easeOut);
      op(badSig, 1 - 0.55 * p);
      op(badX, clamp(p * 2));
      tr(badX, -165, -44, 0.5 + 0.6 * clamp(p));
      op(goodSig, P(t, at('nrm1') + 0.9, 0.45, pop));
    } else {
      op(badSig, 1); op(badX, 0); op(goodSig, 1);
    }
  };
});
