/* Scene 7: Save yourself some marks (4 Topic 5B memory hooks +
   6 rapid confessional IB examiner traps covering all 8 examMistakes and 7 misconceptions in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const banner = ibmaaCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Topic 5B memory hooks + six Paper 1 & 2 IB examiner traps',
    { w: 720, size: 27, stroke: IBMAA.gold, boldFill: '#FFE45C' });

  const hk1 = ibmaaCard(d.fg, '**[HL] Parts:** **LIATE** — Logs, Inverse trig, Algebraic, Trig, Exponential', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.sky, boldFill: '#38BDF8' });
  const hk2 = ibmaaCard(d.fg, "**[HL] Inv-Trig:** **ArcTAN takes a '1/a' TAN; ArcSIN stays SINgle!**", { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.gold, boldFill: '#FFE45C' });
  const hk3 = ibmaaCard(d.fg, '**[HL] Volumes:** **Square First, Subtract Second, Multiply by Pi!**', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.teal, boldFill: '#56D69B' });
  const hk4 = ibmaaCard(d.fg, '**[HL] Linear ODE:** **1-P-Mu-Product-C** — Standardise, P, μ, (μy)′, +C FIRST!', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.violet, boldFill: '#DDD6FE' });

  const TRAPS = [
    ['t1', 'TRAP 1 · +C, INNER FACTOR & RAD', '✗  Dropping + C, missing ÷ 2 on 1/(2x + 3), or TI-Nspire in DEG mode\n✓  **+ C** ALWAYS · **∫ 1/(2x+3) dx = (1/2) ln|2x+3| + C** · Lock **RAD**!'],
    ['t2', 'TRAP 2 · ROOTS & u-LIMITS', '✗  Integrating signed v(t) for total distance, or keeping x-limits in u\n✓  Split at **EVERY root** of **f(x)=0 / v(t)=0** · Convert limits **x → u**!'],
    ['t3', 'TRAP 3 · [HL] VOLUMES & WASHERS', '✗  π∫(R − r)² dx, dropping π, not squaring y, or x-limits on y-axis\n✓  **π ∫ (R² − r²) dx** · About **y**-axis: rewrite **x²(y)** & use **y-limits**!'],
    ['t4', 'TRAP 4 · [HL] INV-TRIG & PARTIAL FRAC', '✗  Writing (1/a) arcsin(x/a), or splitting an improper fraction directly\n✓  **NO 1/a** on **arcsin(x/a)** · If **deg(top) ≥ deg(bot)**, divide FIRST!'],
    ['t5', 'TRAP 5 · [HL] FIRST-ORDER ODEs', '✗  Dropping v in dy/dx = v + x(dv/dx), coeff ≠ 1, or +C after ÷ μ(x)\n✓  Keep **+ v** · Divide to **1·dy/dx + Py = Q** · Add **+ C BEFORE ÷ μ**!'],
    ['t6', 'TRAP 6 · [HL] MACLAURIN SERIES', '✗  Factorials in ln(1+x), forgetting ÷ n!, or not factoring out constants\n✓  Plain **n** on **ln(1+x)** · Coeff = **f^(n)(0)/n!** · **ln 2 + ln(1 + x/2)**!'],
  ].map(([id, tab, text]) => [id, ibmaaCard(d.fg, text, { w: 715, size: 20.5, tab, tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t5') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('t6') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 195);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 780, 310);
  d.pop(hk3, mid('hooks', 0.45), end('hooks') + 0.25, 780, 425);
  d.pop(hk4, mid('hooks', 0.68), end('hooks') + 0.25, 780, 540);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
