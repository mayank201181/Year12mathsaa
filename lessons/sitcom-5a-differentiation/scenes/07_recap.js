/* Scene 7: Save yourself some marks (4 Topic 5A memory hooks +
   6 rapid confessional IB examiner traps covering all 8 examMistakes in guide.ts). */
scene('recap', S => {
  const { at, end, mid } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  const banner = ibmaaCard(d.fg,
    '**SAVE YOURSELF SOME MARKS**\nFour Topic 5A memory hooks + six Paper 1 & 2 IB examiner traps',
    { w: 720, size: 27, stroke: IBMAA.gold, boldFill: '#FFE45C' });

  const hk1 = ibmaaCard(d.fg, '**Quotient:** **Lo-D-Hi minus Hi-D-Lo**, square the bottom and away we go!', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.sky, boldFill: '#38BDF8' });
  const hk2 = ibmaaCard(d.fg, '**Concavity:** **f″ Positive = Cup (∪)**  ·  **f″ Negative = Frown (∩)**', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.gold, boldFill: '#FFE45C' });
  const hk3 = ibmaaCard(d.fg, "**[HL] Signs:** **Every 'Co-' gets a Minus!** (**cos, cot, csc, arccos**)", { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.teal, boldFill: '#56D69B' });
  const hk4 = ibmaaCard(d.fg, '**[HL] Rates:** **D–E–D–S**: Diagram → Equation → Differentiate → Substitute', { w: 720, size: 18.5, icon: 'tick', stroke: IBMAA.violet, boldFill: '#DDD6FE' });

  const TRAPS = [
    ['t1', 'TRAP 1 · RADIANS & CHAIN RULE', '✗  TI-Nspire in DEGREE mode on Paper 2, or dropping inner g′(x)\n✓  ALL calculus uses **RAD** mode · Multiply by **g′(x)** on **ln(3x−1)**, **sin(2x)**!'],
    ['t2', 'TRAP 2 · RULES & TANGENT SLOPE', '✗  Reversing (uv′−u′v)/v², writing (uv)′ = u′v′, or leaving x inside m_T\n✓  **Lo-D-Hi minus Hi-D-Lo** · **u′v + uv′** · Evaluate **m_T = f′(x₀)** as a number!'],
    ['t3', 'TRAP 3 · INFLECTION & f′ GRAPHS', '✗  Claiming f″(c) = 0 alone proves inflection, or reading f′(x) as f(x)\n✓  Verify a **SIGN CHANGE** in **f″** (fails on **x⁴**!) · Turning pts of **f′** = inflections of **f**!'],
    ['t4', 'TRAP 4 · OPTIMIZATION & SPEED', '✗  Stopping at dQ/dx = 0 (loses R1!), or thinking a < 0 always slows down\n✓  **Justify** via **d²Q/dx²** / endpoints · **Speeding up** whenever **v · a > 0** (same sign)!'],
    ['t5', 'TRAP 5 · [HL] PROOFS & L′HÔPITAL', '✗  Using L′Hôpital in first principles, dropping lim, or blind L′Hôpital\n✓  Keep **lim_(h→0)** until sub · State **0/0** or **∞/∞** BEFORE every L′Hôpital step!'],
    ['t6', 'TRAP 6 · [HL] RATES & INVERSE TRIG', '✗  Subbing h = 4 before d/dt, d/dx(25) = 25, or arctan(3x) → 1/(1+3x²)\n✓  Follow **D–E–D–S** · **d/dx(const) = 0** · **d/dx(arctan(3x)) = 3/(1 + 9x²)**!'],
  ].map(([id, tab, text]) => [id, ibmaaCard(d.fg, text, { w: 715, size: 21, tab, tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#56D69B' })]);

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('hooks') - 0.05, { set: 'room', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('t1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('t2') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t3') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t4') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'smug' } } })
    .shot(at('t5') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('t6') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } });

  d.pop(banner, at('intro') + 0.06, end('intro') + 0.2, 775, 360);
  d.pop(hk1, at('hooks') + 0.05, end('hooks') + 0.25, 780, 195);
  d.pop(hk2, mid('hooks', 0.22), end('hooks') + 0.25, 780, 310);
  d.pop(hk3, mid('hooks', 0.45), end('hooks') + 0.25, 780, 425);
  d.pop(hk4, mid('hooks', 0.68), end('hooks') + 0.25, 780, 540);

  TRAPS.forEach(([id, cardEl]) => d.pop(cardEl, at(id) + 0.06, end(id) + 0.2, 785, 380));

  return t => { d.upd(t); };
});
