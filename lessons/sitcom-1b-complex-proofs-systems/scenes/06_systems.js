/* Scene 6: 1B 3x3 systems & 3D planes [HL].
   Toblerone Triangular Prism Paradox, Augmented Matrix & 3 Reversible Row Operations,
   SHOWPIECE Animated 3-Panel 3D Planes & Row-Echelon Classifier ([0 0 p | q]),
   Parameter Trap & det(A) = 0 Misconception compare,
   Worked Example Parametric 3x3 Row Reduction + Complete 3-Case Classification,
   and Verification Check (t=0, t=1 & unique (3,2,1)) + Bridge Trusses & Traffic Flow. */
scene('systems', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('euler'); d.who('norm');

  // 1. Toblerone Triangular Prism Paradox ('tobl1')
  const tobG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, tobG);
  T(tobG, 0, -170, '[HL] 3D PARADOX: NO PARALLEL PLANES, YET NO SOLUTION!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Animated 3D Toblerone triangular prism
  const prismG = G(tobG); tr(prismG, -155, 0);
  // Top-right face, left face, bottom face
  E('polygon', { points: '-88,-72 68,-112 118,8 -38,48', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 3 }, prismG);
  E('polygon', { points: '-88,-72 -38,48 -78,108 -128,-12', fill: 'rgba(167,139,250,0.28)', stroke: '#A78BFA', 'stroke-width': 3 }, prismG);
  E('polygon', { points: '-38,48 118,8 78,68 -78,108', fill: 'rgba(240,106,138,0.28)', stroke: '#F06A8A', 'stroke-width': 3 }, prismG);
  // 3 parallel pairwise intersection edges glowing red-gold
  const edges = [
    [-88, -72, 68, -112],
    [-38, 48, 118, 8],
    [-78, 108, 78, 68],
  ].map(([x1, y1, x2, y2]) => E('line', { x1, y1, x2, y2, stroke: '#FFE45C', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, prismG));

  // Right explanation card
  E('rect', { x: 24, y: -124, width: 300, height: 246, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, tobG);
  T(tobG, 174, -86, 'TRIANGULAR PRISM', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(tobG, 174, -46, '• No two planes are parallel!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(tobG, 174, -12, '• Every PAIR meets in a line', { size: 17.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(tobG, 174, 22, '• All 3 lines stay PARALLEL', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(tobG, 174, 56, '• Zero common points ⇒', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FF6B6B', font: FB });
  T(tobG, 174, 92, 'INCONSISTENT SYSTEM!', { size: 19, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  E('rect', { x: -325, y: 142, width: 650, height: 50, rx: 10, fill: 'rgba(56,189,248,0.14)', stroke: IBMAA.sky, 'stroke-width': 2 }, tobG);
  T(tobG, 0, 174, 'Gaussian elimination detects EVERY 3D plane setup from Row 3!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#7DD3FC', font: FB });

  // 2. Augmented Matrix & 3 Reversible Row Operations ('ops1')
  const opsEx = ibmaaSteps(d.fg, '[HL] AUGMENTED MATRIX [A | d] & ROW OPERATIONS', [
    ['1. SWAP', 'Rᵢ ↔ Rⱼ   (put leading **1** or **−1** into Row 1!)'],
    ['2. SCALE', 'Rᵢ → c Rᵢ   (strictly **c ≠ 0** — reversible!)'],
    ['3. ADD MULT.', 'Rᵢ → Rᵢ + c Rⱼ   (clear Col 1, then Col 2)'],
    ['ANNOTATE!', 'Label EVERY operation for IB method marks (M1)!'],
  ], { w: 725, stroke: IBMAA.accent });

  // 3. SHOWPIECE: Animated 3-Panel 3D Planes & Row-Echelon Classifier ('geom1')
  const geomG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, geomG);
  T(geomG, 0, -182, '[HL] ROW-ECHELON FINAL ROW [0, 0, p | q]  (pz = q)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: Unique Point (x = -224)
  const p1 = G(geomG);
  E('rect', { x: -332, y: -150, width: 210, height: 282, rx: 14, fill: 'rgba(34,197,94,0.1)', stroke: '#56D69B', 'stroke-width': 3 }, p1);
  T(p1, -227, -120, 'UNIQUE POINT', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('polygon', { points: '-296,-30 -227,-68 -158,-30 -227,8', fill: 'rgba(34,197,94,0.3)', stroke: '#56D69B', 'stroke-width': 2 }, p1);
  E('polygon', { points: '-274,-96 -180,-96 -180,-10 -274,-10', fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 2 }, p1);
  E('polygon', { points: '-227,-106 -166,-72 -166,14 -227,-20', fill: 'rgba(245,183,49,0.22)', stroke: '#F5B731', 'stroke-width': 2 }, p1);
  const ptHalo = E('circle', { cx: -227, cy: -34, r: 16, fill: glow('#FF6B6B') }, p1);
  E('circle', { cx: -227, cy: -34, r: 6.5, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, p1);
  T(p1, -227, 46, '[0  0  p | q]', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(p1, -227, 76, 'p ≠ 0', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(p1, -227, 108, '1 point (x, y, z)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel 2: Infinite Line / Sheaf (x = 0)
  const p2 = G(geomG);
  E('rect', { x: -105, y: -150, width: 210, height: 282, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 3 }, p2);
  T(p2, 0, -120, 'INFINITE (LINE)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('polygon', { points: '0,-92 -72,-70 -72,14 0,-8', fill: 'rgba(56,189,248,0.32)', stroke: '#38BDF8', 'stroke-width': 2 }, p2);
  E('polygon', { points: '0,-92 72,-70 72,14 0,-8', fill: 'rgba(167,139,250,0.32)', stroke: '#A78BFA', 'stroke-width': 2 }, p2);
  E('polygon', { points: '0,-92 50,-112 50,-28 0,-8', fill: 'rgba(34,197,94,0.28)', stroke: '#56D69B', 'stroke-width': 2 }, p2);
  const spineL = E('line', { x1: 0, y1: -108, x2: 0, y2: 20, stroke: '#FFE45C', 'stroke-width': 5, 'stroke-linecap': 'round' }, p2);
  T(p2, 0, 46, '[0  0  0 | 0]', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(p2, 0, 76, 'p = 0  and  q = 0', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(p2, 0, 108, 'Sheaf line (t ∈ ℝ)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel 3: Inconsistent (x = +227)
  const p3 = G(geomG);
  E('rect', { x: 122, y: -150, width: 210, height: 282, rx: 14, fill: 'rgba(239,68,68,0.1)', stroke: '#FF6B6B', 'stroke-width': 3 }, p3);
  T(p3, 227, -120, 'INCONSISTENT', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  E('polygon', { points: '182,-76 260,-102 288,-42 210,-16', fill: 'rgba(56,189,248,0.28)', stroke: '#38BDF8', 'stroke-width': 2 }, p3);
  E('polygon', { points: '182,-76 210,-16 190,18 162,-42', fill: 'rgba(167,139,250,0.28)', stroke: '#A78BFA', 'stroke-width': 2 }, p3);
  E('polygon', { points: '210,-16 288,-42 268,-8 190,18', fill: 'rgba(239,68,68,0.34)', stroke: '#FF6B6B', 'stroke-width': 2 }, p3);
  T(p3, 227, 46, '[0  0  0 | q]', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(p3, 227, 76, 'p = 0  and  q ≠ 0', { size: 17, weight: 800, anchor: 'middle', fill: '#FF6B6B' });
  T(p3, 227, 108, 'No solution (0 = q)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Mnemonic footer
  E('rect', { x: -332, y: 148, width: 664, height: 52, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, geomG);
  T(geomG, 0, 181, 'Pivot = Point   ·   Zero-Zero = Line   ·   Zero-NonZero = No Go!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. Parameter Trap & det(A) = 0 Compare ('trap1')
  const cTrap = ibmaaCompare(d.fg,
    { title: 'PARAMETER TRAP ✗', col: '#FF6B6B', body: '• NEVER divide a row by **(k − 3)**!\n• At **k = 3**, dividing by zero **erases** the singular case!\n• Keep **(k − 3)** factored intact until the final Row 3 test!' },
    { title: 'det(A) = 0 REALITY', col: '#38BDF8', body: '• **det(A) = 0** (p = 0) ONLY means **no unique solution**!\n• Inspect RHS **q**:\n  **0 = 0** → infinite line\n  **0 = q ≠ 0** → inconsistent!' },
    { w: 725 });

  // 5. Parametric 3x3 Row Reduction ('par1')
  const par1Ex = ibmaaSteps(d.fg, '[HL] PARAMETRIC 3×3 ROW REDUCTION', [
    ['MATRIX', 'R₁=[1 1 2|4],  R₂=[2 3 5|9],  R₃=[1 2 k|m]'],
    ['R₂ − 2R₁', 'Clear Col 1:  R₂ ← **[0, 1, 1 | 1]**'],
    ['R₃ − R₁', 'Clear Col 1:  R₃ ← **[0, 1, k − 2 | m − 4]**'],
    ['R₃ − R₂', 'Clear Col 2:  R₃ ← **[0, 0, k − 3 | m − 5]**'],
  ], { w: 725, stroke: IBMAA.sky });

  // 6. Complete 3-Case Classification & Parametric Line ('par2')
  const par2Ex = ibmaaSteps(d.fg, '[HL] CLASSIFY (k − 3)z = m − 5 & PARAMETRIC LINE', [
    ['UNIQUE', '**k ≠ 3** (any m ∈ ℝ)  →  1 single point'],
    ['NO SOLN.', '**k = 3, m ≠ 5**  →  0 = m − 5 ≠ 0 (inconsistent!)'],
    ['INFINITE', '**k = 3, m = 5**  →  0 = 0 (let **z = t**, t ∈ ℝ)'],
    ['LINE (t)', 'y = **1 − t**,  x = **3 − t**  →  **(3 − t, 1 − t, t)**'],
  ], { w: 725, stroke: IBMAA.emerald });

  // 7. Verification & Real-World Card ('chk1')
  const cChk = ibmaaCard(d.fg,
    '**[HL] VERIFICATION DISCIPLINE & REAL-WORLD SYSTEMS:**\n• Always sub back into **ALL THREE** original equations!\n• For line **(3 − t, 1 − t, t)**, check **t = 0** **(3, 1, 0)** and **t = 1** **(2, 0, 1)**.\n• Unique check: **x−y+z=2**, **2x+y−z=7**, **x+2y+z=8** → **x = 3, y = 2, z = 1** ✓\n• Real world: **3D bridge trusses** & **city traffic flow** networks!',
    { w: 715, size: 21.5, tab: 'HL · VERIFY ALL 3 EQUATIONS', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('ops1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('geom1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('trap1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('par1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('par2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('chk1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(tobG, at('tobl1') + 0.05, end('tobl1') + 0.2, 780, 380);
  d.pop(opsEx, at('ops1') + 0.05, end('ops1') + 0.2, 780, 385);
  d.pop(geomG, at('geom1') + 0.05, end('geom1') + 0.25, 780, 385);
  d.pop(cTrap, at('trap1') + 0.05, end('trap1') + 0.2, 785, 380);
  d.pop(par1Ex, at('par1') + 0.05, end('par1') + 0.2, 780, 385);
  d.pop(par2Ex, at('par2') + 0.05, end('par2') + 0.2, 780, 385);
  d.pop(cChk, at('chk1') + 0.05, end('chk1') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('tobl1') && t <= end('tobl1') + 0.3) {
      const glowPulse = 0.55 + 0.45 * wave(t, 1.1);
      edges.forEach(ed => op(ed, glowPulse));
    }
    if (t >= at('ops1') && t <= end('ops1') + 0.3) {
      const f = clamp((t - at('ops1')) / Math.max(1, end('ops1') - at('ops1')));
      opsEx.step(1 + f * 4.2);
    }
    if (t >= at('geom1') && t <= end('geom1') + 0.3) {
      const f = clamp((t - at('geom1')) / Math.max(1, end('geom1') - at('geom1')));
      op(p1, clamp(f * 5));
      op(p2, clamp((f - 0.22) * 5));
      op(p3, clamp((f - 0.48) * 5));
      attr(ptHalo, 'r', 14 + 6 * wave(t, 1.2));
      op(spineL, 0.65 + 0.35 * wave(t, 1.0));
    }
    if (t >= at('par1') && t <= end('par1') + 0.3) {
      const f = clamp((t - at('par1')) / Math.max(1, end('par1') - at('par1')));
      par1Ex.step(1 + f * 4.2);
    }
    if (t >= at('par2') && t <= end('par2') + 0.3) {
      const f = clamp((t - at('par2')) / Math.max(1, end('par2') - at('par2')));
      par2Ex.step(1 + f * 4.2);
    }
  };
});
