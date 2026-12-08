/* Scene 0: Cold open (card: False). IB Maths Room A1: Isha's 4-trap Topic 3B HL warm-up ->
   Dr Wong 0/4 3D Vector Alert -> Euler's animated 3D Plane & 90° - theta Laser Angle Preview ->
   Sigma's Cross Product j-Cofactor & Unscaled Area Card -> Normal's Skew & 3-Plane Preview ->
   Isha's Mock Panic -> PROOF OR CONSEQUENCES Episode 5: Skewed Expectations! title card. */
scene('cold', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);
  const pill = (text, o) => {
    o = o || {};
    return chip(d.fg, text, { size: o.size || 23, fill: o.fill || 'rgba(15,23,42,0.92)', stroke: o.stroke || IBMAA.accent, sw: 3, color: '#FFFFFF' });
  };

  d.add('room', ibmaaRoom(d.bg));
  d.add('title', ibmaaTitle(d.bg, 'Episode 5: Skewed Expectations!'), (t, g) => g.set(clamp((t - at('title')) / 1.5)));

  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const cLoc = pill('IB Maths Room A1 · Singapore · HL-Only AHL 3.12–3.18', { stroke: IBMAA.accent });

  const cIsha = ibmaaCard(d.fg,
    '1. "Non-parallel 3D lines always meet with one λ"\n2. "In u × v, skip the minus sign on the j cofactor"\n3. "Halve AB × AC to simplify triangle area"\n4. "Angle between a line and plane uses cosine"',
    { w: 695, size: 23.5, tab: "ISHA'S TOPIC 3B [HL] WARM-UP", tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  const stmp = ibmaaStamp(d.fg, '0 / 4  3D VECTOR ALERT', '#EF4444');

  // Bespoke animated translucent 3D plane + normal n + laser b preview for Euler ('eul1')
  const planeG = G(d.fg);
  E('rect', { x: -350, y: -210, width: 700, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, planeG);
  T(planeG, 0, -165, 'LINE–PLANE ANGLE TRAP:  α = 90° − θ  →  USE ARCSIN!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Translucent 3D plane Π
  E('polygon', { points: '-295,86 115,86 275,-6 -135,-6', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2.5 }, planeG);
  T(planeG, -218, 72, 'Plane Π', { size: 19, weight: 800, fill: '#7DD3FC' });

  // Dashed projection IF inside plane
  const projL = E('line', { x1: -75, y1: 42, x2: 145, y2: 42, stroke: '#94A3B8', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, planeG);

  // Red normal rod n straight up from I(-75, 42) to (-75, -118)
  const normArr = arrow(planeG, -75, 42, -75, -118, { color: '#FF6B6B', width: 4.5, head: 14 });
  T(planeG, -96, -98, 'n', { size: 24, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  E('rect', { x: -75, y: 24, width: 18, height: 18, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 2 }, planeG);

  // Laser beam b from below through I(-75, 42) up-right to (145, -72)
  E('line', { x1: -145, y1: 78, x2: -75, y2: 42, stroke: '#60A5FA', 'stroke-width': 3, 'stroke-dasharray': '6 5' }, planeG);
  const beamArr = arrow(planeG, -75, 42, 155, -78, { color: '#60A5FA', width: 5, head: 15 });
  T(planeG, 128, -90, 'Line dir b', { size: 20, weight: 800, fill: '#93C5FD' });

  // Red theta arc (between n and b) + amber alpha arc (between b and plane)
  const arcTheta = E('path', { d: 'M-75,-20 A62,62 0 0,1 -20,13', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5 }, planeG);
  const lblTheta = T(planeG, -34, -22, 'θ (arccos)', { size: 17, weight: 800, fill: '#FCA5A5' });
  const arcAlpha = E('path', { d: 'M-2,4 A82,82 0 0,1 7,42', fill: 'none', stroke: '#FFE45C', 'stroke-width': 4.5 }, planeG);
  const lblAlpha = T(planeG, 22, 26, 'α = 90° − θ', { size: 19, weight: 800, fill: '#FFE45C' });

  E('circle', { cx: -75, cy: 42, r: 5.5, fill: '#FFFFFF' }, planeG);

  // Formula bar
  E('rect', { x: -315, y: 120, width: 630, height: 64, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, planeG);
  T(planeG, 0, 159, 'sin α = |b · n| / (|b||n|)   —   NEVER arccos for line–plane!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const cSig = ibmaaCard(d.fg,
    '**CROSS PRODUCT RULES [HL]:**\n• Determinant row 1 signs are **+  −  +** — keep the **minus on j**!\n• Run the 5-second dot check: **u · (u × v) = 0** and **v · (u × v) = 0**\n• **NEVER** rescale **AB × AC** before taking a triangle or parallelogram area!',
    { w: 700, size: 22, tab: 'SIGMA CROSS-PRODUCT GUARD', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#FFE45C' });

  const cNorm = ibmaaCard(d.fg,
    '**3D GEOMETRY ROADMAP [HL]:**\n• **Skew lines:** distinct **λ, μ** + always run the **3rd (z) check**\n• **Three planes:** unique point, **sheaf**, **triangular prism**, or parallel\n• **Shortest distances:** point–plane, point–line, parallel planes & skew lines!',
    { w: 700, size: 22, tab: 'HL TOPIC 3B ROADMAP', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#56D69B' });

  const cPanic = ibmaaCard(d.fg,
    '**WIPE THE WHITEBOARD!**\nRebuilding **Topic 3B (HL)** cleanly before Paper 1, 2 & 3!',
    { w: 660, size: 26, tab: 'MOCK EXAM EMERGENCY', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cam: [1, 1.05, 620, 300] })
    .shot(at('isha1') - 0.05, { set: 'room', cast: { isha: { x: 215, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('wong1') - 0.05, { set: 'room', cast: { dr_wong: { x: 215, y: 490, s: 0.95, mood: 'deadpan' }, isha: { x: 1015, y: 500, s: 0.88, mood: 'shock' } } })
    .shot(at('eul1') - 0.05, { conf: 'euler', cast: { euler: { x: 240, y: 435, s: 0.98, mood: 'annoyed' } } })
    .shot(at('sig1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 240, y: 435, s: 0.98, mood: 'annoyed' } } })
    .shot(at('nrm1') - 0.05, { conf: 'norm', cast: { norm: { x: 240, y: 435, s: 0.98, mood: 'happy' } } })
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
  d.shake(at('eul1') + 0.2, 5);

  d.pop(cLoc, at('open') + 0.1, end('open') + 0.25, 600, 555);
  d.pop(cIsha, at('isha1') + 0.08, end('isha1') + 0.2, 775, 365);
  d.pop(stmp, at('wong1') + 0.12, end('wong1') + 0.25, 615, 290);
  d.pop(planeG, at('eul1') + 0.06, end('eul1') + 0.2, 785, 380);
  d.pop(cSig, at('sig1') + 0.08, end('sig1') + 0.2, 785, 370);
  d.pop(cNorm, at('nrm1') + 0.08, end('nrm1') + 0.2, 785, 370);
  d.pop(cPanic, at('isha2') + 0.06, end('isha2') + 0.2, 775, 360);

  const blackout = E('rect', { x: 0, y: 0, width: 1200, height: 750, fill: '#000000' }, d.hud);
  return t => {
    d.upd(t);
    op(blackout, 1 - P(t, 0, 0.45, linear));
    if (t >= at('wong1') && t < at('eul1')) stmp.set(P(t, at('wong1') + 0.12, 0.35, linear));
    if (t >= at('eul1') && t < at('sig1')) {
      const f = clamp((t - at('eul1')) / Math.max(1, end('eul1') - at('eul1')));
      normArr.set(easeOut(clamp(f * 3.2)));
      beamArr.set(easeOut(clamp((f - 0.12) * 3.2)));
      op(projL, clamp((f - 0.2) * 4));
      op(arcTheta, clamp((f - 0.28) * 4));
      op(lblTheta, clamp((f - 0.28) * 4));
      const pa = clamp((f - 0.5) * 4);
      op(arcAlpha, pa); op(lblAlpha, pa);
    } else {
      normArr.set(1); beamArr.set(1);
      op(projL, 1); op(arcTheta, 1); op(lblTheta, 1); op(arcAlpha, 1); op(lblAlpha, 1);
    }
  };
});
