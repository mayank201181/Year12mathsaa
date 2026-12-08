/* Scene 7: Save yourself some marks (4 Topic 4 memory hooks +
   6 rapid confessional IB examiner traps covering all 8 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const banner = ibmaaCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Topic 4 memory hooks + six Paper 1 & 2 IB examiner traps',
    { w: 720, size: 27, stroke: IBMAA.gold, boldFill: '#FFE45C' });

  const hk1 = ibmaaCard(d.fg, '**Shift Leaves Spread, Scale Squares Variance:** **σ_Y = |a|σ**, **Var = a²σ²**', { w: 720, size: 18, icon: 'tick', stroke: IBMAA.sky, boldFill: '#38BDF8' });
  const hk2 = ibmaaCard(d.fg, '**Given Goes Under:** **P(A | B) = P(A ∩ B) / P(B)** (condition after | underneath)', { w: 720, size: 18, icon: 'tick', stroke: IBMAA.gold, boldFill: '#FFE45C' });
  const hk3 = ibmaaCard(d.fg, '**B-I-N-S:** **B**inary · **I**ndependent · fixed **N** · **S**ame **p** for **X ~ B(n, p)**', { w: 720, size: 18, icon: 'tick', stroke: IBMAA.teal, boldFill: '#56D69B' });
  const hk4 = ibmaaCard(d.fg, '**[HL] Mean of Squares minus Square of Mean:** **Var(X) = E(X²) − [E(X)]²**', { w: 720, size: 18, icon: 'tick', stroke: IBMAA.violet, boldFill: '#DDD6FE' });

  const TRAPS = [
    ['t1', 'TRAP 1 · STATS & OGIVES', '✗  Reading sample sx on TI-Nspire CX, or plotting ogives at mid-intervals\n✓  ALWAYS read population **σx** · Plot cumulative curves at **upper class boundaries**!'],
    ['t2', 'TRAP 2 · NORMAL & INVNORM', '✗  Entering variance 16 for N(50, 16) into normCdf, or raw right-tail q in invNorm\n✓  Root **σ²** first (**σ = 4**) · Subtract right tail (**1 − q**) for left-tail **invNorm**!'],
    ['t3', 'TRAP 3 · BINOMIAL & GDC', '✗  Writing old 3-arg binomCdf(n, p, 3), or rounding Normal p to 3 s.f. early\n✓  Use **binomCdf(n, p, lower, upper)** (both inclusive) · Store exact **p :=** on GDC!'],
    ['t4', 'TRAP 4 · INDEP & BAYES', '✗  Calling mutually exclusive events independent, or swapping P(A|B) and P(B|A)\n✓  Check **P(A ∩ B) = P(A)P(B)** · Sketch a quick 3-branch tree for **[HL] Bayes**!'],
    ['t5', 'TRAP 5 · [HL] CDF & ROOTS', '✗  Keeping median roots outside support [a, b], or omitting 0 and 1 in piecewise F(x)\n✓  Reject outside roots of **F(m) = 0.5** · Define **F(x)** piecewise across all **ℝ**!'],
    ['t6', 'TRAP 6 · [HL] VAR & MODE', '✗  Stopping at E(X²) without subtracting [E(X)]², or solving f\'(x) = 0 alone for mode\n✓  Compute **Var(X) = E(X²) − [E(X)]² ≥ 0** · Check **endpoints & corners** for mode!'],
  ].map(([id, tab, text]) => [id, ibmaaCard(d.fg, text, { w: 715, size: 21, tab, tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 195);
  d.pop(hk2, mid('hooks', 0.20), end('hooks') + 0.25, 780, 310);
  d.pop(hk3, mid('hooks', 0.38), end('hooks') + 0.25, 780, 425);
  d.pop(hk4, mid('hooks', 0.55), end('hooks') + 0.25, 780, 540);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
