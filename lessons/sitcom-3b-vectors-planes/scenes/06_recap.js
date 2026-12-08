/* Scene 6: Save yourself some marks (3 Topic 3B HL memory hooks +
   6 rapid confessional IB examiner traps covering all 8 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const banner = ibmaaCard(d.fg,
    '**SAVE YOURSELF SOME MARKS [HL]**\nThree Topic 3B memory hooks + six IB Paper 1, 2 & 3 examiner traps',
    { w: 720, size: 26, stroke: IBMAA.gold, boldFill: '#FFE45C' });

  const hk1 = ibmaaCard(d.fg, '**Two Lines, Two Letters, Three Checks:** use **λ & μ**, solve x & y, **ALWAYS check z**!', { w: 720, size: 20, icon: 'tick', stroke: IBMAA.sky, boldFill: '#38BDF8' });
  const hk2 = ibmaaCard(d.fg, '**Cross to Normal, Dot to d:** **n = b × c** → **d = a · n** → **ax + by + cz = d**!', { w: 720, size: 20, icon: 'tick', stroke: IBMAA.teal, boldFill: '#56D69B' });
  const hk3 = ibmaaCard(d.fg, '**Same-Kind = COSINE · Line-to-Plane = SINE:** line–line & plane–plane **arccos**; line–plane **arcsin**!', { w: 720, size: 19.5, icon: 'tick', stroke: IBMAA.gold, boldFill: '#FFE45C' });

  const TRAPS = [
    ['t1', 'TRAP 1 · CROSS PRODUCT SIGN', '✗  Forgetting the minus sign on the middle j cofactor in u × v\n✓  Signs are **+ − +** · Always dot-check **u · n = 0** and **v · n = 0**!'],
    ['t2', 'TRAP 2 · ANGLES & ACUTE |·|', '✗  Using arccos for line–plane, or leaving obtuse 124° instead of acute 56°\n✓  Line–plane uses **arcsin** · Always take **|v · w|** for acute angles!'],
    ['t3', 'TRAP 3 · VECTOR NOTATION', '✗  Omitting r = in line/plane equations, or writing (3, 1, −2) for a vector\n✓  Always write **r = a + λb** and column/i-j-k form when asked for a **vector**!'],
    ['t4', 'TRAP 4 · AREA & SKEW LINES', '✗  Rescaling AB × AC before area, using one λ on 2 lines, or skipping z-check\n✓  Keep **unscaled** cross product for areas · Use **λ, μ** and verify **z**!'],
    ['t5', 'TRAP 5 · DISTANCES & REFLECTION', '✗  Omitting ÷ |n|, unmatched parallel normals, or stopping at foot F\n✓  Always **÷ |n|** · Match **(a, b, c)** first · Reflection **OP\' = 2OF − OP**!'],
    ['t6', 'TRAP 6 · 3 PLANES & GDC 3 S.F.', '✗  Stopping at det(A) = 0, confusing speed with velocity, or rounding early\n✓  Classify **sheaf vs prism/parallel** · Speed = **|v|** · Round final answer to **3 s.f.**!'],
  ].map(([id, tab, text]) => [id, ibmaaCard(d.fg, text, { w: 715, size: 21, tab, tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 240, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t2') - 0.05, { conf: 'euler', cast: { euler: { x: 240, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 240, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('t4') - 0.05, { conf: 'isha', cast: { isha: { x: 240, y: 455, s: 0.98, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'norm', cast: { norm: { x: 240, y: 440, s: 0.98, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 240, y: 455, s: 0.98, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 225);
  d.pop(hk2, mid('hooks', 0.3), end('hooks') + 0.25, 780, 365);
  d.pop(hk3, mid('hooks', 0.6), end('hooks') + 0.25, 780, 505);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
