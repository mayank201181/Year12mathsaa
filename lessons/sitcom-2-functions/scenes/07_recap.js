/* Scene 7: Save yourself some marks (4 Topic 2 memory hooks +
   6 rapid confessional IB examiner traps covering all 8 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const banner = ibmaaCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Topic 2 memory hooks + six Paper 1 & 2 IB examiner traps',
    { w: 720, size: 27, stroke: IBMAA.gold, boldFill: '#FFE45C' });

  const hk1 = ibmaaCard(d.fg, '**HO-VD:** **H**orizontal **O**pposite (inside f) · **V**ertical **D**irect (outside f)', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.sky, boldFill: '#38BDF8' });
  const hk2 = ibmaaCard(d.fg, '**SWAP & SOLVE:** Swap x & y, solve for y, and swap **Domain ↔ Range**', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.gold, boldFill: '#FFE45C' });
  const hk3 = ibmaaCard(d.fg, '**[HL] Minus, Plus, Minus, Plus:** Vieta signs down to **(−1)ⁿ a₀/aₙ**', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.teal, boldFill: '#56D69B' });
  const hk4 = ibmaaCard(d.fg, '**[HL] Z-A-I-E:** **Z**eros→VAs · **A**symptotes · **I**nvariants ±1 · **E**xtrema', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.violet, boldFill: '#DDD6FE' });

  const TRAPS = [
    ['t1', 'TRAP 1 · WORDING & f⁻¹', '✗  Writing "shift"/"squish", or calling f⁻¹(x) the reciprocal 1/f(x)\n✓  Say **translation by vector (h, k)** & **stretch parallel to axis** · **f⁻¹ ≠ 1/f**!'],
    ['t2', 'TRAP 2 · ASYMPTOTES & GDC', '✗  Writing bare numbers, reading (3x+1)/(5−x) as 3/5, or unlabelled GDC sketches\n✓  Write full **x = / y =** equations · Rewrite **−x + 5** (**y = −3**) · Label all features!'],
    ['t3', 'TRAP 3 · QUADRATICS & LOGS', '✗  Using Δ < 0 without a > 0, skipping k = 0, or keeping e^x ≤ 0 / invalid logs\n✓  Require **BOTH a > 0 AND Δ < 0** · Test linear **k = 0** · Reject **e^x ≤ 0**!'],
    ['t4', 'TRAP 4 · [HL] INVERSE & PARITY', '✗  Dropping domain of f⁻¹, wrong ± sign on quadratic inverse, or testing x = 2\n✓  State **Domain(f⁻¹) = Range(f)** · Match ± sign · Simplify **f(−x)** for all **x**!'],
    ['t5', 'TRAP 5 · [HL] POLYNOMIALS', '✗  Constant remainder R for quadratic divisor, or +d/a for cubic Vieta product\n✓  Quadratic divisor → linear **Ax + B** · Cubic Vieta product is **−d/a**!'],
    ['t6', 'TRAP 6 · [HL] GRAPHS & INEQS', '✗  Sharp corners on [f(x)]², multiplying by (x + 3), or skipping B ≥ 0 / VAs\n✓  **[f(x)]²** has smooth tangent minima · Use **sign chart** · Exclude denominator zeros!'],
  ].map(([id, tab, text]) => [id, ibmaaCard(d.fg, text, { w: 720, size: 21, tab, tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 195);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 780, 310);
  d.pop(hk3, mid('hooks', 0.45), end('hooks') + 0.25, 780, 425);
  d.pop(hk4, mid('hooks', 0.68), end('hooks') + 0.25, 780, 540);

  TRAPS.forEach(([id, cardEl], idx) => d.pop(cardEl, at(id) + 0.06, idx === TRAPS.length - 1 ? S.D + 5 : end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
