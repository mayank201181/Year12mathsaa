/* Scene 6: Save yourself some marks (4 Topic 1A memory hooks +
   6 rapid confessional IB examiner traps covering all 8 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const banner = ibmaaCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Topic 1A memory hooks + six Paper 1 & 2 IB examiner traps',
    { w: 720, size: 27, stroke: IBMAA.gold, boldFill: '#FFE45C' });

  const hk1 = ibmaaCard(d.fg, '**B-E-A:** **B**ase stays Base, **E**xponent **A**lone (**aʸ = x ⇔ y = logₐ x**)', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.sky, boldFill: '#38BDF8' });
  const hk2 = ibmaaCard(d.fg, '**C-D-U:** **C**hoose **nCr** · power **D**own (**n−r**) · power **U**p (**r**)', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.gold, boldFill: '#FFE45C' });
  const hk3 = ibmaaCard(d.fg, '**[HL] P vs C:** **P** = Position (**nPr**) · **C** = Committee (**nCr**)', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.teal, boldFill: '#56D69B' });
  const hk4 = ibmaaCard(d.fg, '**[HL] P-F-T-S:** **P**roper → **F**actor → **T**emplate → **S**ub & Compare', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.violet, boldFill: '#DDD6FE' });

  const TRAPS = [
    ['t1', 'TRAP 1 · NOTATION & 3 S.F.', '✗  Writing calculator 3.45E-6 on an exam script, or rounding early on Paper 2\n✓  Write **3.45 × 10⁻⁶** · Store exact values on TI-Nspire before rounding to **3 s.f.**!'],
    ['t2', 'TRAP 2 · SERIES & SIGMA', '✗  Using S∞ when |r| ≥ 1, dropping ± on r² = k, or counting n − m terms\n✓  Always verify **|r| < 1** · Check **r = ±√k** · Inclusive count is **n − m + 1**!'],
    ['t3', 'TRAP 3 · LOG LAWS & DOMAIN', '✗  Writing log(x + y) = log x + log y, or keeping roots with log argument ≤ 0\n✓  **log(xy) = log x + log y** ONLY · Always reject extraneous roots failing **x > 0**!'],
    ['t4', 'TRAP 4 · DEDUCTIVE PROOFS', '✗  Manipulating both sides of "Show that", or testing n = 1, 2, 3, 4 as proof\n✓  Work strictly **one-sided (LHS → RHS)** with general integer **n ∈ ℤ**!'],
    ['t5', 'TRAP 5 · BINOMIAL SIGNS', '✗  Giving −1080x³ when asked for coefficient, or dropping minus inside (ax + b)ⁿ\n✓  **Coefficient** = pure number (**−1080**) · Raise FULL **(−3x)³** inside brackets!'],
    ['t6', 'TRAP 6 · [HL] ALGEBRA', '✗  Skipping factor-out on (2+x)⁻¹, skipping division, or dropping B/(x−b)\n✓  Factor **a^q** first (**|x| < 2**) · Divide improper first · Keep **B/(x−b) + C/(x−b)²**!'],
  ].map(([id, tab, text]) => [id, ibmaaCard(d.fg, text, { w: 715, size: 21.5, tab, tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 195);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 780, 310);
  d.pop(hk3, mid('hooks', 0.45), end('hooks') + 0.25, 780, 425);
  d.pop(hk4, mid('hooks', 0.68), end('hooks') + 0.25, 780, 540);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
