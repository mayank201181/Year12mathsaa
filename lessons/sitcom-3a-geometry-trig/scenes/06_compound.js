/* Scene 6: 3F Compound angles & proofs [HL].
   Nonlinearity Myth-Buster (sin(π/3) ≈ 0.866 ≠ 1) -> SHOWPIECE 1: Unit-Vector Rotation &
   Compound Identities ("Cos-Cos, Sign-Swap, Sin-Sin!") -> tan(A ± B), tan 2θ & Signal Modulation ->
   Exact π/12 Workbench (cos 5π/12, tan π/12) -> SHOWPIECE 2: Strict One-Sided LHS -> RHS Proof Conveyor
   proving (sin 3θ)/(sin θ) - (cos 3θ)/(cos θ) = 2 + Machin bonus arctan(1/2) + arctan(1/3) = π/4. */
scene('compound', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler');

  // 1. Nonlinearity Myth-Buster ('myth1')
  const mythG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EF4444', 'stroke-width': 4 }, mythG);
  T(mythG, 0, -160, '[HL] MYTH BUSTED: sin(A + B) ≠ sin A + sin B', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -324, y: -120, width: 286, height: 196, rx: 14, fill: 'rgba(86,214,155,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, mythG);
  T(mythG, -181, -80, 'TRUE VALUE', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(mythG, -181, -34, 'sin(π/6 + π/6)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mythG, -181, 10, '= sin(π/3) = √3 / 2', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mythG, -181, 52, '≈ 0.866', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const neqT = T(mythG, 0, -4, '≠', { size: 58, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  E('rect', { x: 38, y: -120, width: 286, height: 196, rx: 14, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, mythG);
  T(mythG, 181, -80, 'FAKE LINEAR SPLIT', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mythG, 181, -34, 'sin(π/6) + sin(π/6)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(mythG, 181, 10, '= 1/2 + 1/2', { size: 21, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(mythG, 181, 52, '= 1.000  ✗', { size: 23, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  T(mythG, 0, 140, 'Rotating a unit vector first by A, then by B, mixes sines AND cosines!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 2. SHOWPIECE 1: Unit-Vector Rotation + Compound Identities ('form1')
  const formG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, formG);
  T(formG, 0, -178, '[HL] COMPOUND-ANGLE IDENTITIES (AHL 3.10)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Unit-circle rotation arc A then +B centred at (-228, 36), R = 104
  E('line', { x1: -332, y1: 36, x2: -104, y2: 36, stroke: '#64748B', 'stroke-width': 2 }, formG);
  E('line', { x1: -228, y1: -96, x2: -228, y2: 64, stroke: '#64748B', 'stroke-width': 2 }, formG);
  E('path', { d: 'M-124,36 A104,104 0 0 0 -228,-68', fill: 'none', stroke: '#475569', 'stroke-width': 2.5 }, formG);
  const rayA = E('line', { x1: -228, y1: 36, x2: -140, y2: -18, stroke: '#38BDF8', 'stroke-width': 3.5 }, formG);
  const rayAB = E('line', { x1: -228, y1: 36, x2: -178, y2: -56, stroke: '#FFE45C', 'stroke-width': 4.5 }, formG);
  const rotDot = E('circle', { cx: -178, cy: -56, r: 6.5, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, formG);
  T(formG, -158, 22, 'A', { size: 17, weight: 800, fill: '#38BDF8' });
  T(formG, -162, -38, '+B', { size: 17, weight: 800, fill: '#FFE45C' });
  T(formG, -228, 92, 'Rotate A, then +B', { size: 16.5, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  // Right: Formula cards + Cos-Cos Sign-Swap Sin-Sin hook
  E('rect', { x: -86, y: -136, width: 416, height: 84, rx: 12, fill: 'rgba(56,189,248,0.16)', stroke: '#38BDF8', 'stroke-width': 2.5 }, formG);
  T(formG, 122, -104, 'sin(A ± B) = sin A cos B ± cos A sin B', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(formG, 122, -70, 'same sign:  + stays +,  − stays −', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });

  E('rect', { x: -86, y: -32, width: 416, height: 92, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, formG);
  T(formG, 122, 2, 'cos(A ± B) = cos A cos B ∓ sin A sin B', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(formG, 122, 38, 'SIGN FLIPS!  + becomes −,  − becomes +', { size: 17, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  const hookBox = E('rect', { x: -86, y: 80, width: 416, height: 64, rx: 12, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, formG);
  T(formG, 122, 120, 'HOOK:  Cos-Cos, Sign-Swap, Sin-Sin!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(formG, 0, 194, 'Setting A = B = θ immediately spawns sin 2θ and cos 2θ!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Tangent Compound & Double-Angle ('tanf1')
  const tanfG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, tanfG);
  T(tanfG, 0, -168, '[HL] COMPOUND & DOUBLE-ANGLE TANGENT (AHL 3.10)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tanfG, 0, -124, 'Divide top & bottom of  sin(A ± B) / cos(A ± B)  by  cos A cos B:', { size: 18, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  E('rect', { x: -316, y: -96, width: 632, height: 84, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: '#A78BFA', 'stroke-width': 3 }, tanfG);
  T(tanfG, 0, -44, 'tan(A ± B) = (tan A ± tan B) / (1 ∓ tan A tan B)', { size: 22.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  E('rect', { x: -316, y: 12, width: 632, height: 84, rx: 14, fill: 'rgba(86,214,155,0.16)', stroke: '#56D69B', 'stroke-width': 3 }, tanfG);
  T(tanfG, 0, 44, 'Set A = B = θ:', { size: 17, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(tanfG, 0, 78, 'tan 2θ = (2 tan θ) / (1 − tan²θ)', { size: 24, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tanfG, 0, 152, 'Real world: Radio receivers multiply carrier & message waves via', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(tanfG, 0, 180, 'compound-angle identities to split frequencies cleanly into sidebands!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 4. Exact cos(5π/12) ('ex1')
  const ex1Steps = ibmaaSteps(d.fg, '[HL] EXACT PAPER 1 VALUE: cos(5π/12)', [
    ['SPLIT', 'Write **5π/12 = π/4 + π/6**  (45° + 30° = 75°)'],
    ['EXPAND', '**cos(π/4) cos(π/6) − sin(π/4) sin(π/6)**  (sign swaps!)'],
    ['SUBSTITUTE', '(√2/2)(√3/2) − (√2/2)(1/2) = **√6/4 − √2/4**'],
    ['EXACT', '**cos(5π/12) = (√6 − √2) / 4** ✓'],
  ], { w: 720, stroke: IBMAA.sky });

  // 5. Exact tan(π/12) ('ex2')
  const ex2Steps = ibmaaSteps(d.fg, '[HL] EXACT PAPER 1 VALUE: tan(π/12)', [
    ['SPLIT', 'Write **π/12 = π/4 − π/6**  (45° − 30° = 15°)'],
    ['EXPAND', '(1 − 1/√3) / (1 + 1/√3) = **(√3 − 1) / (√3 + 1)**'],
    ['RATIONALISE', 'Multiply by **(√3 − 1)**: **(3 − 2√3 + 1) / (3 − 1)**'],
    ['SIMPLIFY', '(4 − 2√3) / 2 = **2 − √3** ✓'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 6. SHOWPIECE 2: Strict One-Sided LHS -> RHS Proof Conveyor ('prf1' & 'prf2')
  const prfG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, prfG);
  T(prfG, 0, -178, '[HL] DEDUCTIVE PROOF (STRICTLY LHS → RHS, sin 2θ ≠ 0)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top target equation + one-way rule badge
  E('rect', { x: -326, y: -148, width: 652, height: 50, rx: 12, fill: 'rgba(239,68,68,0.14)', stroke: '#FF6B6B', 'stroke-width': 2 }, prfG);
  T(prfG, 0, -115, 'Prove:  (sin 3θ)/(sin θ) − (cos 3θ)/(cos θ) = 2   ·   ✗ NO cross-multiplying!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  const pBox1 = G(prfG);
  E('rect', { x: -326, y: -76, width: 652, height: 62, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2 }, pBox1);
  T(pBox1, -306, -38, '1. LHS =', { size: 18, weight: 800, fill: '#38BDF8' });
  T(pBox1, -210, -38, '(sin 3θ cos θ − cos 3θ sin θ) / (sin θ cos θ)', { size: 19, weight: 800, fill: '#FFFFFF' });

  const pBox2 = G(prfG);
  E('rect', { x: -326, y: 2, width: 652, height: 62, rx: 12, fill: 'rgba(167,139,250,0.14)', stroke: '#A78BFA', 'stroke-width': 2 }, pBox2);
  T(pBox2, -306, 40, '2. SPOT', { size: 18, weight: 800, fill: '#C4B5FD' });
  T(pBox2, -210, 40, 'Top = sin(3θ − θ) = sin 2θ   ·   Bottom = ½ sin 2θ', { size: 19, weight: 800, fill: '#FFE45C' });

  const pBox3 = G(prfG);
  E('rect', { x: -326, y: 80, width: 652, height: 64, rx: 12, fill: 'rgba(86,214,155,0.18)', stroke: '#56D69B', 'stroke-width': 3 }, pBox3);
  T(pBox3, 0, 120, '3. LHS = sin 2θ / (½ sin 2θ) = 2 = RHS   (Q.E.D. ✓)', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const bonusBar = T(prfG, 0, 188, 'Bonus via tan(A+B):  arctan(1/2) + arctan(1/3) = π/4  (Machin formula for π!)', { size: 15.8, weight: 800, anchor: 'middle', fill: '#BAE6FD', font: FB });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('form1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('tanf1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ex2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('prf1') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('prf2') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(mythG, at('myth1') + 0.05, end('myth1') + 0.2, 780, 380);
  d.pop(formG, at('form1') + 0.05, end('form1') + 0.2, 780, 385);
  d.pop(tanfG, at('tanf1') + 0.05, end('tanf1') + 0.2, 780, 380);
  d.pop(ex1Steps, at('ex1') + 0.05, end('ex1') + 0.2, 780, 385);
  d.pop(ex2Steps, at('ex2') + 0.05, end('ex2') + 0.2, 780, 385);
  d.pop(prfG, at('prf1') + 0.05, S.D + 5, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('myth1') && t <= end('myth1') + 0.3) {
      const s = 1 + 0.1 * wave(t, 1.0);
      tr(neqT, 0, -4, s);
    }
    if (t >= at('form1') && t <= end('form1') + 0.3) {
      const f = clamp((t - at('form1')) / Math.max(1, end('form1') - at('form1')));
      const angA = 0.52, angB = lerp(0.05, 0.56, easeOut(clamp(f * 2.0)));
      const tot = angA + angB;
      const ex = -228 + 104 * Math.cos(-tot), ey = 36 + 104 * Math.sin(-tot);
      attr(rayAB, 'x2', ex); attr(rayAB, 'y2', ey);
      attr(rotDot, 'cx', ex); attr(rotDot, 'cy', ey);
      attr(hookBox, 'stroke-opacity', (0.65 + 0.35 * wave(t, 1.0)).toFixed(3));
    }
    if (t >= at('ex1') && t <= end('ex1') + 0.3) {
      const f = clamp((t - at('ex1')) / Math.max(1, end('ex1') - at('ex1')));
      ex1Steps.step(1 + f * 4.2);
    }
    if (t >= at('ex2') && t <= end('ex2') + 0.3) {
      const f = clamp((t - at('ex2')) / Math.max(1, end('ex2') - at('ex2')));
      ex2Steps.step(1 + f * 4.2);
    }
    if (t >= at('prf1') && t <= S.D + 5) {
      const in2 = t >= at('prf2') - 0.05;
      op(pBox1, clamp((t - at('prf1') - 0.1) * 3));
      const p2 = in2 ? clamp((t - at('prf2')) / Math.max(1, end('prf2') - at('prf2'))) : 0;
      op(pBox2, in2 ? clamp(p2 * 4.5) : 0);
      op(pBox3, in2 ? clamp((p2 - 0.3) * 4.5) : 0);
      op(bonusBar, in2 ? clamp((p2 - 0.6) * 4) : 0);
    }
  };
});
