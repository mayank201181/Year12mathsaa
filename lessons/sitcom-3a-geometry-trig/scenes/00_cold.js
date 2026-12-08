/* Scene 0: Cold open (card: False). IB Maths Room A1: Isha's 4-disaster Topic 3A warm-up ->
   Dr Wong 0/4 WRONG MODE! stamp -> SHOWPIECE Sigma Animated Degree-vs-Radian Sector Danger Gate ->
   Euler Ambiguous SSA & HL Preview -> Normal Divide-by-sin x & Waves/Proofs Preview ->
   Isha Mock Panic -> PROOF OR CONSEQUENCES Episode 4: Degrees of Disaster! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBMAA.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibmaaRoom(d.bg));
  d.add('title', ibmaaTitle(d.bg, 'Episode 4: Degrees of Disaster!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const cLoc = pill('IB Maths Room A1 · Singapore · Topic 3A: Geometry & Trig (SL & HL)', { stroke: IBMAA.accent });

  const cIsha = ibmaaCard(d.fg,
    '1. "Sector r = 6, 60°: A = ½(6²)(60) = 1080 cm²"\n2. "Ambiguous sine rule gives just B = 56.4°"\n3. "Divide sin x cos x = sin x by sin x → cos x = 1"\n4. "sin(A + B) = sin A + sin B"',
    { w: 700, size: 23, tab: "ISHA'S TOPIC 3A WARM-UP", tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  const stmp = ibmaaStamp(d.fg, '0 / 4  WRONG MODE!', '#EF4444');

  // SHOWPIECE: Animated Degree-vs-Radian Sector Danger Gate for Sigma ('sig1')
  const gateG = G(d.fg);
  E('rect', { x: -348, y: -210, width: 696, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, gateG);
  T(gateG, 0, -162, 'RADIANS ONLY IN l = rθ AND A = ½r²θ!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: wrong degree calculation crossed out
  E('rect', { x: -320, y: -128, width: 304, height: 226, rx: 14, fill: 'rgba(239,68,68,0.12)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, gateG);
  T(gateG, -168, -94, '✗ DEGREE TRAP', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const badSec = G(gateG);
  T(badSec, -168, -44, 'r = 6 cm,  θ = 60°', { size: 20, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(badSec, -168, 2, 'A = ½(6²)(60)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(badSec, -168, 48, '= 1080 cm²  ?!', { size: 25, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  const badX = cross(gateG, 26, '#FF6B6B'); tr(badX, -168, 12);

  // Right: right radian conversion + live swept 60 deg sector
  E('rect', { x: 12, y: -128, width: 308, height: 226, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, gateG);
  T(gateG, 166, -94, '✓ CONVERT TO RADIANS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const goodSec = G(gateG);
  T(goodSec, 166, -64, '60° = π/3 rad', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(goodSec, 166, -30, 'A = ½(36)(π/3)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(goodSec, 166, 4, '= 6π ≈ 18.8 cm²', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Mini animated 60-degree wedge inside right panel (below text!)
  const wedge = E('path', { d: 'M128,84 L178,84 A50,50 0 0 0 153,40.7 Z', fill: 'rgba(86,214,155,0.32)', stroke: '#56D69B', 'stroke-width': 2.5 }, goodSec);
  T(goodSec, 206, 76, 'π/3', { size: 17, weight: 800, fill: '#FFE45C' });

  // Bottom pulsing GDC mode bar
  const modeBar = E('rect', { x: -320, y: 122, width: 640, height: 58, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, gateG);
  T(gateG, 0, 158, 'CHECK TI-NSPIRE CX MODE:  RAD vs DEG  ON EVERY QUESTION!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  const cEuler = ibmaaCard(d.fg,
    '**AMBIGUOUS SSA & HL AHEAD:**\n✓  When **h < a < b**, the arm hits TWICE: **56.4°** AND **123.6°**!\n**[HL] RECIPROCAL:** **sec, csc, cot** & Pythagorean variants\n**[HL] INVERSE & COMPOUND:** principal ranges + **sin/cos/tan(A ± B)**!',
    { w: 700, size: 22, tab: 'EULER SSA & HL PREVIEW', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  const cNorm = ibmaaCard(d.fg,
    '**ZERO-ROOT GUARD & WAVES:**\n✗  NEVER divide **sin x cos x = sin x** by **sin x**!\n✓  Factor **sin x(cos x − 1) = 0** so no roots vanish!\n**ALSO:** Unit-circle exact values · **Sinusoidal waves** · **LHS → RHS** proofs!',
    { w: 700, size: 22, tab: 'ROOTS, WAVES & PROOFS', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#56D69B' });

  const cPanic = ibmaaCard(d.fg,
    '**SWITCH TO RADIANS & GRAB THE COMPASS!**\nRebuilding **Topic 3A (SL & HL)** before Paper 1 & 2!',
    { w: 660, size: 25.5, tab: 'MOCK EXAM EMERGENCY', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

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
  d.pop(gateG, at('sig1') + 0.06, end('sig1') + 0.2, 785, 378);
  d.pop(cEuler, at('eul1') + 0.08, end('eul1') + 0.2, 785, 365);
  d.pop(cNorm, at('nrm1') + 0.08, end('nrm1') + 0.2, 785, 365);
  d.pop(cPanic, at('isha2') + 0.06, end('isha2') + 0.2, 775, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('wong1') && t < at('sig1')) stmp.set(P(t, at('wong1') + 0.12, 0.35, linear));
    if (t >= at('sig1') && t < at('eul1')) {
      const p = P(t, at('sig1') + 0.35, 0.55, easeOut);
      op(badSec, 1 - 0.52 * p);
      op(badX, clamp(p * 2));
      tr(badX, -168, 12, 0.5 + 0.55 * clamp(p));
      op(goodSec, clamp((p - 0.15) * 2.5));
      const ang = lerp(0.05, Math.PI / 3, easeOut(clamp((t - at('sig1') - 0.55) / 0.8)));
      const r = 48, cx = 128, cy = 84;
      const ex = cx + r * Math.cos(-ang), ey = cy + r * Math.sin(-ang);
      attr(wedge, 'd', `M${cx},${cy} L${cx + r},${cy} A${r},${r} 0 0 0 ${ex.toFixed(1)},${ey.toFixed(1)} Z`);
      attr(modeBar, 'stroke-opacity', (0.65 + 0.35 * wave(t, 1.0)).toFixed(3));
    } else {
      op(badSec, 1); op(badX, 0); op(goodSec, 1);
    }
  };
});
