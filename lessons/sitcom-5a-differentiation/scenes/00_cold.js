/* Scene 0: Cold open (card: False). IB Maths Room A1: Isha's 4 calculus blunders ->
   Dr Wong 0/4 CHAIN ALERT + Degree Mode shock -> Sigma's animated Secant->Tangent & L'Hopital 0/0 gate ->
   Euler's Chain/Normal/Implicit card -> Normal's Inflection/Optimization/D-E-D-S card ->
   Isha's Radian Panic -> PROOF OR CONSEQUENCES Episode 7: Chain Reaction! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBMAA.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibmaaRoom(d.bg));
  d.add('title', ibmaaTitle(d.bg, 'Episode 7: Chain Reaction!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const cLoc = pill('IB Maths Room A1 · Singapore · Topic 5A: Differentiation (SL & HL)', { stroke: IBMAA.accent });

  const cIsha = ibmaaCard(d.fg,
    '1. "d/dx (sin 2x) = cos 2x"  (dropped ×2!)\n2. "(uv)′ = u′ · v′"  (no product rule!)\n3. "f″(0) = 0 on y = x⁴ proves inflection!"\n4. "L′Hôpital: (x²+1)/(x+1) → 2 at x = 1"',
    { w: 695, size: 23.5, tab: "ISHA'S TOPIC 5A WARM-UP", tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  const stmp = ibmaaStamp(d.fg, '0 / 4  CHAIN ALERT', '#EF4444');
  const degPill = chip(d.fg, 'TI-Nspire Mode: DEG  ✗  →  SWITCH TO RAD!', { size: 22, fill: '#7F1D1D', stroke: '#FCA5A5', sw: 3, color: '#FFFFFF' });

  // Bespoke animated mini-visual for Sigma ('sig1'): Secant -> Tangent + L'Hopital 0/0 Gate
  const sigG = G(d.fg);
  E('rect', { x: -345, y: -205, width: 690, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, sigG);
  T(sigG, 0, -160, 'DERIVATIVE LIMIT  &  [HL] L′HÔPITAL GATE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left mini-graph: secant pivoting to tangent
  E('rect', { x: -318, y: -130, width: 310, height: 235, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, sigG);
  T(sigG, -163, -98, 'Secant → Tangent (h → 0)', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -292, y1: 62, x2: -32, y2: 62, stroke: '#64748B', 'stroke-width': 2 }, sigG);
  E('line', { x1: -272, y1: 78, x2: -272, y2: -74, stroke: '#64748B', 'stroke-width': 2 }, sigG);
  E('path', { d: 'M-266,54 Q-175,44 -60,-68', fill: 'none', stroke: '#E2E8F0', 'stroke-width': 3.5 }, sigG);
  const sigSec = E('line', { x1: -260, y1: 58, x2: -48, y2: -72, stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '7 4' }, sigG);
  E('circle', { cx: -210, cy: 36, r: 6, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, sigG);
  const sigQ = E('circle', { cx: -86, cy: -44, r: 5.5, fill: '#FFE45C' }, sigG);
  T(sigG, -210, 56, 'P', { size: 16, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(sigG, -163, 92, 'm_T = lim_(h→0) (f(x+h)−f(x))/h', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Right box: L'Hopital 0/0 or inf/inf gate
  E('rect', { x: 10, y: -130, width: 308, height: 235, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, sigG);
  T(sigG, 164, -98, '[HL] L′HÔPITAL GATE', { size: 20, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  E('rect', { x: 34, y: -76, width: 260, height: 46, rx: 10, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 2 }, sigG);
  T(sigG, 164, -46, 'ONLY:  0 / 0   or   ∞ / ∞', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const badLH = G(sigG);
  E('rect', { x: 34, y: -14, width: 260, height: 52, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, badLH);
  T(badLH, 164, 18, '(x²+1)/(x+1) at x=1 → 2/2!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const lhCross = cross(sigG, 19, '#FF6B6B'); tr(lhCross, 164, 12);
  T(sigG, 164, 78, 'NOT indeterminate → direct sub = 1!', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -318, y: 122, width: 636, height: 56, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, sigG);
  T(sigG, 0, 157, 'Check direct substitution FIRST · Differentiate top & bottom separately!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cEuler = ibmaaCard(d.fg,
    '**CHAIN, NORMALS & [HL] GEOMETRY:**\n✓  **Chain rule:** multiply by inner derivative **g′(x)**!\n✓  **Normal gradient:** **m_N = −1 / m_T**  (90° to tangent)\n✓  **[HL]:** Implicit circles (**dy/dx = −x/y**) & inverse trig!',
    { w: 695, size: 23, tab: 'EULER SLOPE LOCK', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  const cNorm = ibmaaCard(d.fg,
    '**CONCAVITY, MOTION & [HL] RATES:**\n• **Inflection** needs **f″(x)** to CHANGE SIGN (not just **f″ = 0**!)\n• Verify **optimization** mins & check **v · a** for speeding up\n• **[HL] Related rates:** follow **D–E–D–S** in strict order!',
    { w: 695, size: 22.5, tab: 'SL + HL ROADMAP', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#56D69B' });

  const cPanic = ibmaaCard(d.fg,
    '**RADIAN MODE ON · WIPE THE BOARD!**\nRebuilding **Topic 5A (SL & HL)** cleanly before Paper 1 & 2!',
    { w: 660, size: 25, tab: 'MOCK EXAM EMERGENCY', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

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
      const qP = ease(clamp(f * 1.6));
      // Slide Q along quadratic curve towards P(-210, 36)
      const u = lerp(0.88, 0.30, qP);
      const qx = (1 - u) * (1 - u) * (-266) + 2 * (1 - u) * u * (-175) + u * u * (-60);
      const qy = (1 - u) * (1 - u) * 54 + 2 * (1 - u) * u * 44 + u * u * (-68);
      attr(sigQ, 'cx', qx); attr(sigQ, 'cy', qy);
      const dx = qx - (-210), dy = qy - 36, len = Math.hypot(dx, dy) || 1;
      attr(sigSec, 'x1', -210 - (dx / len) * 60); attr(sigSec, 'y1', 36 - (dy / len) * 60);
      attr(sigSec, 'x2', -210 + (dx / len) * 155); attr(sigSec, 'y2', 36 + (dy / len) * 155);
      const p = P(t, at('sig1') + 1.2, 0.55, easeOut);
      op(badLH, 1 - 0.55 * p);
      op(lhCross, clamp(p * 2));
      tr(lhCross, 164, 12, 0.5 + 0.55 * clamp(p));
    } else {
      op(badLH, 1); op(lhCross, 0);
    }
  };
});
