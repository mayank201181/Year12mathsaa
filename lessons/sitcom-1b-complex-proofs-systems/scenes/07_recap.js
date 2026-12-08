/* Scene 7: Save yourself some marks (4 Topic 1B memory hooks +
   6 rapid confessional IB HL examiner traps covering all 8 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const banner = ibmaaCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Topic 1B [HL] memory hooks + six IB examiner traps',
    { w: 720, size: 27, stroke: IBMAA.gold, boldFill: '#FFE45C' });

  const hk1 = ibmaaCard(d.fg, '**MM-AA:** **M**oduli **M**ultiply, **A**rguments **A**dd (Divide/Sub)', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.sky, boldFill: '#38BDF8' });
  const hk2 = ibmaaCard(d.fg, '**B-H-S-C:** **B**ase · **H**ypothesis (some k) · **S**tep (use H) · **C**onclude', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.violet, boldFill: '#DDD6FE' });
  const hk3 = ibmaaCard(d.fg, '**N-D-C-C:** **N**egate (¬P) · **D**educe · **C**lash (⊥) · **C**onclude', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.rose, boldFill: '#FDA4AF' });
  const hk4 = ibmaaCard(d.fg, '**3×3 Row 3:** **Pivot = Point** · **Zero-Zero = Line** · **Zero-NonZero = No Go**', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.teal, boldFill: '#56D69B' });

  const TRAPS = [
    ['t1', 'TRAP 1 · Im(z) & PRINCIPAL ARG', '✗  Writing Im(3 − 5i) = −5i, or leaving arg as 7π/6 or 5π/3\n✓  **Im(z) = −5** (real!) · Sketch quadrant & shift ±2π into **(−π, π]**!'],
    ['t2', 'TRAP 2 · DE MOIVRE FORM GATE', '✗  Applying De Moivre directly to (sin θ + i cos θ)ⁿ or cos θ − i sin θ\n✓  Rewrite to **r(cos α + i sin α)** with **r > 0** and **+** FIRST!'],
    ['t3', 'TRAP 3 · nth ROOTS & CONJUGATES', '✗  Dropping +2kπ before dividing by n, or assuming w∗ without real coeffs\n✓  Keep **θ + 2kπ** (all n roots!) · Verify **real coefficients** first!'],
    ['t4', 'TRAP 4 · MATHEMATICAL INDUCTION', '✗  "For all k", working both sides to 0 = 0, or dropping the R1 conclusion\n✓  Assume **some k** · Check LHS/RHS base · Work **one-sided** · Write R1!'],
    ['t5', 'TRAP 5 · CONTRADICTION PROOFS', '✗  Jumping from p | a² to p | a without proof, or mis-negating if A then B\n✓  Justify **primality/parity** · Negate to **A true AND B false**!'],
    ['t6', 'TRAP 6 · 3×3 ROW REDUCTION', '✗  Dividing a row by (k − 3), or calling [0, 0, 0 | 0] "no solution"\n✓  Keep **(k − 3)** factored · **[0, 0, 0 | 0]** = **line**; **[0, 0, 0 | q≠0]** = none!'],
  ].map(([id, tab, text]) => [id, ibmaaCard(d.fg, text, { w: 715, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t3') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t4') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 195);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 780, 310);
  d.pop(hk3, mid('hooks', 0.45), end('hooks') + 0.25, 780, 425);
  d.pop(hk4, mid('hooks', 0.68), end('hooks') + 0.25, 780, 540);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
