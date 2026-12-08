/* Scene 6: 5A Extended trig & inverse [HL].
   Reciprocal & tangent trig rules + "Every 'Co-' gets a Minus!" banner,
   General base a^x & log_a(x) derivation via a^x = e^(x ln a),
   Animated implicit proof of d/dx(arcsin x) = 1/sqrt(1 - x^2) + full inverse trig trio,
   Chain-rule worked example f(x) = arctan(2x) + 3^x & arctan(3x) coefficient-squaring trap. */
scene('extderiv', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('euler'); d.who('dr_wong'); d.who('sigma'); d.who('isha');

  // 1. Extended Trig + "Every 'Co-' gets a Minus!" ('trig1')
  const trigG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, trigG);
  T(trigG, 0, -176, '[HL] RECIPROCAL & TANGENT TRIG DERIVATIVES (RADIANS)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const trigRows = [
    ['tan x', 'd/dx (tan x)  =  sec² x', '#56D69B', false],
    ['sec x', 'd/dx (sec x)  =  sec x tan x', '#56D69B', false],
    ['csc x', 'd/dx (csc x)  =  −csc x cot x', '#FCA5A5', true],
    ['cot x', 'd/dx (cot x)  =  −csc² x', '#FCA5A5', true],
  ];
  const trigEls = trigRows.map(([fn, eq, col, isCo], i) => {
    const r = G(trigG); tr(r, 0, -110 + i * 62);
    E('rect', { x: -322, y: -24, width: 120, height: 46, rx: 10, fill: isCo ? 'rgba(239,68,68,0.2)' : 'rgba(34,197,94,0.18)', stroke: col, 'stroke-width': 2 }, r);
    T(r, -262, 7, fn, { size: 21, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -188, y: -24, width: 510, height: 46, rx: 10, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, r);
    T(r, -168, 7, eq, { size: 21, weight: 800, fill: '#FFFFFF', font: FB });
    if (isCo) T(r, 304, 7, 'CO- → −', { size: 16, weight: 800, anchor: 'end', fill: '#FF6B6B' });
    return r;
  });

  E('rect', { x: -322, y: 136, width: 644, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, trigG);
  T(trigG, 0, 171, "HOOK: Every 'Co-' gets a Minus!  (cos, cot, csc, arccos ALL negative!)", { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. General Base Exponentials & Logs ('exp1')
  const expG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, expG);
  T(expG, 0, -170, '[HL] GENERAL BASE EXPONENTIALS & LOGS  (a > 0, a ≠ 1)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const b1 = G(expG); tr(b1, 0, -82);
  E('rect', { x: -322, y: -56, width: 644, height: 112, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, b1);
  T(b1, 0, -18, 'd/dx (aˣ)  =  aˣ ln a', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(b1, 0, 22, 'Why? Rewrite aˣ = e^(x ln a)  →  chain rule pulls out (ln a)!', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  const b2 = G(expG); tr(b2, 0, 48);
  E('rect', { x: -322, y: -54, width: 644, height: 108, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, b2);
  T(b2, 0, -16, 'd/dx (logₐ x)  =  1 / (x ln a)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(b2, 0, 22, 'Why? Change of base: logₐ x = (ln x)/(ln a)  (1/ln a is constant!)', { size: 18, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });

  T(expG, 0, 166, 'Base e is unique: ln e = 1, making eˣ its own derivative!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Implicit Proof of arcsin x + Inverse Trig Trio ('inv1')
  const inv1G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, inv1G);
  T(inv1G, 0, -182, '[HL] INVERSE TRIG DERIVATIVES & IMPLICIT PROOF', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Proof of d/dx(arcsin x)
  E('rect', { x: -328, y: -148, width: 320, height: 294, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, inv1G);
  T(inv1G, -168, -114, 'PROOF: y = arcsin x', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  const prfLines = [
    '1. sin y = x   (−π/2 ≤ y ≤ π/2)',
    '2. Diff implicitly w.r.t. x:',
    '   cos y · (dy/dx) = 1',
    '3. On (−π/2, π/2), cos y > 0:',
    '   cos y = √(1 − sin²y) = √(1 − x²)',
    '4. dy/dx = 1 / √(1 − x²)  ✓',
  ].map((ln, i) => T(inv1G, -312, -76 + i * 38, ln, { size: 15.5, weight: i === 5 ? 800 : 700, fill: i === 5 ? '#56D69B' : '#FFFFFF', font: FB }));

  // Right: 3 Inverse Trig Formulas
  E('rect', { x: 10, y: -148, width: 320, height: 294, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, inv1G);
  T(inv1G, 170, -114, 'FORMULA BOOKLET (AHL 5.15)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const invCards = [
    ['arcsin x', '+ 1 / √(1 − x²)', '#56D69B'],
    ['arccos x', '− 1 / √(1 − x²)', '#FCA5A5'],
    ['arctan x', '+ 1 / (1 + x²)',  '#38BDF8'],
  ].map(([fn, eq, col], i) => {
    const g = G(inv1G); tr(g, 170, -56 + i * 80);
    E('rect', { x: -140, y: -32, width: 280, height: 64, rx: 10, fill: 'rgba(15,23,42,0.8)', stroke: col, 'stroke-width': 2.2 }, g);
    T(g, 0, -4, `d/dx (${fn})`, { size: 16.5, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 21, eq, { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return g;
  });

  T(inv1G, 0, 184, 'Chain rule: d/dx[arctan(g(x))] = g′(x) / (1 + [g(x)]²)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Worked Example + arctan(3x) Squaring Trap ('inv2')
  const inv2G = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, inv2G);
  T(inv2G, 0, -176, '[HL] CHAIN RULE EXAMPLE & ARCTAN SQUARING TRAP', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top worked example box
  E('rect', { x: -322, y: -144, width: 644, height: 124, rx: 14, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, inv2G);
  T(inv2G, 0, -108, 'Differentiate:   f(x) = arctan(2x) + 3ˣ', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(inv2G, 0, -70,  'f′(x) = 2 / (1 + (2x)²)  +  3ˣ ln 3', { size: 20, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(inv2G, 0, -36,  '=  2 / (1 + 4x²)  +  3ˣ ln 3   (at x = ½, arctan part = 2/2 = 1 ✓)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom compare: WRONG vs RIGHT for d/dx(arctan(3x))
  const wBox = G(inv2G); tr(wBox, -164, 72);
  E('rect', { x: -150, y: -64, width: 300, height: 128, rx: 14, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 3 }, wBox);
  T(wBox, 0, -30, '✗ EXAM TRAP', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(wBox, 0, 8, 'd/dx(arctan(3x)) = 1/(1 + 3x²)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(wBox, 0, 42, 'Missed ×3 AND missed 3² = 9!', { size: 16, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  const trapStrike = strike(inv2G, -296, 76, -32, '#FF6B6B');

  const rBox = G(inv2G); tr(rBox, 164, 72);
  E('rect', { x: -150, y: -64, width: 300, height: 128, rx: 14, fill: 'rgba(34,197,94,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, rBox);
  T(rBox, 0, -30, '✓ FULL CHAIN RULE', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rBox, 0, 8, 'd/dx(arctan(3x)) = 3/(1 + 9x²)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(rBox, 0, 42, 'g′(x) = 3 on top · (3x)² = 9x²!', { size: 16, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  T(inv2G, 0, 178, 'Always place g′(x) on top AND square the ENTIRE inside argument [g(x)]²!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('exp1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('inv1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('inv2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(trigG, at('trig1') + 0.05, end('trig1') + 0.25, 780, 385);
  d.pop(expG, at('exp1') + 0.05, end('exp1') + 0.25, 780, 385);
  d.pop(inv1G, at('inv1') + 0.05, end('inv1') + 0.25, 780, 385);
  d.pop(inv2G, at('inv2') + 0.05, end('inv2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('trig1') && t <= end('trig1') + 0.3) {
      const f = clamp((t - at('trig1')) / Math.max(1, end('trig1') - at('trig1')));
      trigEls.forEach((el, i) => op(el, clamp(f * 5.5 - i * 0.85)));
    }
    if (t >= at('exp1') && t <= end('exp1') + 0.3) {
      const f = clamp((t - at('exp1')) / Math.max(1, end('exp1') - at('exp1')));
      op(b1, clamp(f * 4)); op(b2, clamp((f - 0.3) * 4));
    }
    if (t >= at('inv1') && t <= end('inv1') + 0.3) {
      const f = clamp((t - at('inv1')) / Math.max(1, end('inv1') - at('inv1')));
      prfLines.forEach((el, i) => op(el, clamp(f * 7 - i * 0.7)));
      invCards.forEach((el, i) => op(el, clamp((f - 0.35) * 6 - i * 0.8)));
    }
    if (t >= at('inv2')) {
      const f = clamp((t - at('inv2')) / Math.max(1, end('inv2') - at('inv2')));
      op(wBox, clamp((f - 0.3) * 4));
      op(rBox, clamp((f - 0.4) * 4));
      trapStrike.set(clamp((f - 0.58) / 0.18));
    }
  };
});
