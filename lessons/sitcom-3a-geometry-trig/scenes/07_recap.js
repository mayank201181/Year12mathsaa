/* Scene 7: Save yourself some marks (4 Topic 3A memory hooks +
   6 rapid confessional IB examiner traps covering all 8 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const banner = ibmaaCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Topic 3A memory hooks + six Paper 1 & 2 IB examiner traps',
    { w: 720, size: 27, stroke: IBMAA.gold, boldFill: '#FFE45C' });

  const hk1 = ibmaaCard(d.fg, '**All Stations To Changi (ASTC):** Q1 All+ · Q2 Sin+ · Q3 Tan+ · Q4 Cos+', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.sky, boldFill: '#38BDF8' });
  const hk2 = ibmaaCard(d.fg, '**Exact Sine:** √0/2, √1/2, √2/2, √3/2, √4/2  (cosine runs backwards!)', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.gold, boldFill: '#FFE45C' });
  const hk3 = ibmaaCard(d.fg, '**[HL] 3rd-Letter Rule:** **seC** = 1/cos · **coSec** = 1/sin · **coT** = 1/tan', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.teal, boldFill: '#56D69B' });
  const hk4 = ibmaaCard(d.fg, '**[HL] Cos-Cos, Sign-Swap, Sin-Sin:** cos(A ± B) = cos A cos B ∓ sin A sin B', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.violet, boldFill: '#DDD6FE' });

  const TRAPS = [
    ['t1', 'TRAP 1 · GDC MODE & STO→', '✗  Wrong DEG / RAD mode on TI-Nspire CX, or rounding 3D lengths to 2 s.f.\n✓  Check **RAD vs DEG** EVERY question · Store intermediates with **STO→**!'],
    ['t2', 'TRAP 2 · AMBIGUOUS & 3D', '✗  Giving only the acute SSA angle, or measuring 3D slant angle to base edge\n✓  ALWAYS test **180° − θ** in SSA · Use **orthogonal projection** shadow in 3D!'],
    ['t3', 'TRAP 3 · RADIANS & PERIMETER', '✗  Plugging degrees into l = rθ or ½r²θ, or dropping the 2 radii in perimeter\n✓  Convert to **radians FIRST** · Sector perimeter is **P = 2r + rθ**!'],
    ['t4', 'TRAP 4 · SHIFT & QUADRANT SIGN', '✗  Reading 3 sin(2x − π/3) as shifted π/3, or dropping − sign in Q2/Q3\n✓  Factor **2(x − π/6)** (shift **π/6**) · Check **ASTC** after every square root!'],
    ['t5', 'TRAP 5 · ROOTS & SCALING', '✗  Dividing by sin x (losing sin x = 0), or stopping at 2 roots on sin(2x) = k\n✓  Move left & **factorise** · Scale **0 ≤ 2x ≤ 4π** FIRST, divide by 2 LAST!'],
    ['t6', 'TRAP 6 · [HL] INVERSE & PROOF', '✗  sec θ = arccos θ, wrong ranges, sec²−1 = cot², or editing both proof sides\n✓  Memorise ranges · **1 + tan²θ = sec²θ** · Transform strictly **LHS → RHS**!'],
  ].map(([id, tab, text]) => [id, ibmaaCard(d.fg, text, { w: 720, size: 21, tab, tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('t5') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'smug' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 195);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 780, 310);
  d.pop(hk3, mid('hooks', 0.45), end('hooks') + 0.25, 780, 425);
  d.pop(hk4, mid('hooks', 0.68), end('hooks') + 0.25, 780, 540);

  TRAPS.forEach(([id, cardEl], idx) => d.pop(cardEl, at(id) + 0.06, idx === TRAPS.length - 1 ? S.D + 5 : end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
