/* Scene 3: 5B Parts, partial frac & inv-trig [HL].
   SHOWPIECE Integration by Parts rectangle strip decomposition + animated LIATE priority ladder + 1*ln x trick,
   Worked definite IBP integral_0^1 x e^(2x) dx = (e^2 + 1)/4,
   Repeated IBP vs Cyclic ("boomerang") IBP + electrical RL circuits callout,
   Partial fractions properness gate (polynomial division first!) + 3-second u-sub check,
   Standard HL inverse-trig templates (1/a arctan vs arcsin) + completing the square + trig subs. */
scene('ibppf', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('stage', ibmaaStageBg(d.bg));
  d.add('room', ibmaaRoom(d.bg));
  d.who('sigma'); d.who('isha'); d.who('dr_wong'); d.who('euler');

  // 1. SHOWPIECE: Integration by Parts + Animated LIATE Ladder ('ibp1')
  const ibpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, ibpG);
  T(ibpG, 0, -182, '[HL] INTEGRATION BY PARTS  &  LIATE PRIORITY', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Formula bar across top
  E('rect', { x: -328, y: -152, width: 656, height: 52, rx: 12, fill: 'rgba(167,139,250,0.16)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, ibpG);
  T(ibpG, 0, -118, '∫ u (dv/dx) dx  =  u v  −  ∫ v (du/dx) dx', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Left: Product Rule rectangle area decomposition uv = ∫u dv + ∫v du
  E('rect', { x: -328, y: -84, width: 274, height: 226, rx: 14, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, ibpG);
  T(ibpG, -191, -56, 'Reverse Product Rule', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // Outer rectangle u(b)v(b) with curve dividing ∫u dv (vertical) & ∫v du (horizontal)
  E('rect', { x: -292, y: -36, width: 196, height: 132, fill: 'rgba(56,189,248,0.12)', stroke: '#64748B', 'stroke-width': 2 }, ibpG);
  const regV = E('path', { d: 'M-292,96 Q-204,70 -96,-36 L-96,96 Z', fill: 'rgba(86,214,155,0.34)' }, ibpG);
  const regH = E('path', { d: 'M-292,96 Q-204,70 -96,-36 L-292,-36 Z', fill: 'rgba(245,183,49,0.28)' }, ibpG);
  E('path', { d: 'M-292,96 Q-204,70 -96,-36', fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3.2 }, ibpG);
  T(ibpG, -242, 4, '∫ v du', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ibpG, -148, 62, '∫ u dv', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(ibpG, -191, 124, 'Δ(uv) = ∫ u dv + ∫ v du', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Animated LIATE Priority Ladder
  E('rect', { x: -38, y: -84, width: 366, height: 226, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, ibpG);
  T(ibpG, 145, -56, 'CHOOSE u BY LIATE  (1st → last)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const liate = [
    ['L', 'Logarithmic', 'ln x  (take dv/dx = 1!)', '#38BDF8'],
    ['I', 'Inverse trig', 'arctan x, arcsin x', '#56D69B'],
    ['A', 'Algebraic', 'x, x² (knocks power down!)', '#FFE45C'],
    ['T', 'Trigonometric', 'sin(ax), cos(ax)', '#F06A8A'],
    ['E', 'Exponential', 'e^(ax)  (easy to integrate)', '#A78BFA'],
  ];
  const liateEls = liate.map(([ltr, nm, ex, col], i) => {
    const r = G(ibpG); tr(r, 0, -28 + i * 36);
    E('rect', { x: -20, y: -15, width: 30, height: 28, rx: 7, fill: col }, r);
    T(r, -5, 5, ltr, { size: 18, weight: 800, anchor: 'middle', fill: '#0F172A' });
    T(r, 20, 5, nm, { size: 16.5, weight: 800, fill: col });
    T(r, 140, 5, ex, { size: 15, weight: 700, fill: '#E2E8F0', font: FB });
    return r;
  });

  E('rect', { x: -328, y: 158, width: 656, height: 42, rx: 10, fill: 'rgba(245,183,49,0.14)', stroke: IBMAA.gold, 'stroke-width': 2 }, ibpG);
  T(ibpG, 0, 185, 'Tip: For ln x or arctan x alone, rewrite as 1 · ln x with u = ln x, dv/dx = 1!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 2. Worked Definite IBP ('ex3')
  const ex3Steps = ibmaaSteps(d.fg, '[HL] DEFINITE IBP: ∫₀¹ x e^(2x) dx', [
    ['LIATE', 'u = **x** (u′ = 1) · dv/dx = **e^(2x)** (v = ½e^(2x))'],
    ['APPLY IBP', '**[½x e^(2x)]₀¹** − ½ ∫₀¹ e^(2x) dx'],
    ['ANTIDERIV', '**[½x e^(2x) − ¼e^(2x)]₀¹**  (watch the ÷ 2 again!)'],
    ['LIMITS', '(e²/2 − e²/4) − (0 − 1/4) = **(e² + 1) / 4** ✓'],
  ], { w: 735, stroke: IBMAA.sky });

  // 3. Repeated vs Cyclic ("Boomerang") IBP ('cyc1')
  const cycG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, cycG);
  T(cycG, 0, -182, '[HL] REPEATED  vs  CYCLIC ("BOOMERANG") IBP', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Repeated IBP
  const repBox = G(cycG);
  E('rect', { x: -328, y: -146, width: 316, height: 268, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, repBox);
  T(repBox, -170, -112, 'REPEATED IBP', { size: 19.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(repBox, -170, -76, 'e.g.  ∫ x² eˣ dx   or   ∫ x² cos x dx', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(repBox, -170, -34, 'Pass 1:  u = x²   →   du/dx = 2x', { size: 16.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
  T(repBox, -170, 4,   'Pass 2:  u = 2x   →   du/dx = 2', { size: 16.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });
  T(repBox, -170, 46,  'Polynomial knocks down:', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(repBox, -170, 80,  'x²  →  2x  →  2  →  DONE!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right: Cyclic ("Boomerang") IBP
  const booBox = G(cycG);
  E('rect', { x: 12, y: -146, width: 316, height: 268, rx: 14, fill: 'rgba(240,106,138,0.1)', stroke: IBMAA.rose, 'stroke-width': 2.5 }, booBox);
  T(booBox, 170, -112, 'CYCLIC ("BOOMERANG") IBP', { size: 18.5, weight: 800, anchor: 'middle', fill: '#F06A8A' });
  T(booBox, 170, -76, 'e.g.  I = ∫ e^(ax) sin(bx) dx', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(booBox, 170, -34, '1. Label target integral I on line 1', { size: 16, weight: 700, anchor: 'middle', fill: '#FBCFE8', font: FB });
  T(booBox, 170, 2,   '2. Run IBP TWICE (same u family!)', { size: 16, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(booBox, 170, 38,  '3. Original I returns with minus:', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });
  T(booBox, 170, 76,  'I = [terms] − k·I  ⇒  (1+k)I = …', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Bottom RL circuit note
  E('rect', { x: -328, y: 140, width: 656, height: 58, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, cycG);
  T(cycG, 0, 176, 'Real world: AC RL circuits L(dI/dt) + RI = V₀ sin(ωt) use μ(t) + cyclic IBP!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Partial Fractions Properness Gate ('pf1')
  const pfG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, pfG);
  T(pfG, 0, -176, '[HL] PARTIAL FRACTIONS: PROPERNESS GATE', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pfRows = [
    ['PAUSE 3 s', 'Check u = denominator FIRST — is top ≈ f′(bottom)?', '#38BDF8'],
    ['DEGREE', 'Proper (deg top < deg bot)? If not, divide FIRST!', '#FF6B6B'],
    ['SPLIT', 'Factor Q(x) into linear or repeated-linear fractions', '#FFE45C'],
    ['INTEGRATE', 'Each piece → (1/a) ln|ax + b| or (ax + b)^(-k) + C', '#56D69B'],
  ];
  const pfEls = pfRows.map(([tag, desc, col], i) => {
    const r = G(pfG); tr(r, 0, -108 + i * 70);
    E('rect', { x: -325, y: -24, width: 136, height: 48, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -257, 7, tag, { size: 18, weight: 800, anchor: 'middle', fill: col });
    E('rect', { x: -175, y: -24, width: 500, height: 48, rx: 10, fill: 'rgba(255,255,255,0.04)', stroke: '#334155', 'stroke-width': 2 }, r);
    T(r, -157, 7, desc, { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
    return r;
  });

  E('rect', { x: -325, y: 146, width: 650, height: 48, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2 }, pfG);
  T(pfG, 0, 177, 'Never run partial fractions on an improper fraction — long division FIRST!', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 5. Standard HL Inverse-Trig Integrals + Completing the Square + Trig Sub ('inv1')
  const invG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, invG);
  T(invG, 0, -182, '[HL] INVERSE-TRIG INTEGRALS  &  TRIG SUBSTITUTIONS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Two template cards side-by-side
  E('rect', { x: -328, y: -148, width: 318, height: 130, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: '#38BDF8', 'stroke-width': 2.5 }, invG);
  T(invG, -169, -114, 'INVERSE TANGENT (HAS 1/a!)', { size: 17, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(invG, -169, -74, '∫ 1/(a² + x²) dx', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(invG, -169, -36, '= (1/a) arctan(x/a) + C', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: 10, y: -148, width: 318, height: 130, rx: 14, fill: 'rgba(86,214,155,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, invG);
  T(invG, 169, -114, 'INVERSE SINE (NO 1/a!)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(invG, 169, -74, '∫ 1/√(a² − x²) dx   (|x| < a)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(invG, 169, -36, '= arcsin(x/a) + C', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Mnemonic bar
  E('rect', { x: -328, y: -2, width: 656, height: 50, rx: 12, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, invG);
  T(invG, 0, 30, 'HOOK: "ArcTAN takes a 1/a TAN;  ArcSIN stays SINgle!"', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Bottom two technique tiles: Completing the square & Trig sub
  E('rect', { x: -328, y: 66, width: 318, height: 130, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, invG);
  T(invG, -169, 98, 'COMPLETE THE SQUARE', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(invG, -169, 130, '1 / (x² + 4x + 13)', { size: 17.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(invG, -169, 162, '= 1 / ((x + 2)² + 3²)  →  arctan!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  E('rect', { x: 10, y: 66, width: 318, height: 130, rx: 12, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, invG);
  T(invG, 169, 98, 'TRIG SUBSTITUTIONS', { size: 17, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(invG, 169, 130, '√(a² − x²) → sub x = a sin θ', { size: 16.5, weight: 700, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(invG, 169, 162, 'a² + x² → x = a tan θ (change dx & θ!)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#56D69B', font: FB });

  d.shot(0, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ex3') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('cyc1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pf1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('inv1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(ibpG, at('ibp1') + 0.05, end('ibp1') + 0.25, 780, 385);
  d.pop(ex3Steps, at('ex3') + 0.05, end('ex3') + 0.25, 780, 385);
  d.pop(cycG, at('cyc1') + 0.05, end('cyc1') + 0.25, 780, 385);
  d.pop(pfG, at('pf1') + 0.05, end('pf1') + 0.25, 780, 385);
  d.pop(invG, at('inv1') + 0.05, end('inv1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('ibp1') && t <= end('ibp1') + 0.3) {
      const f = clamp((t - at('ibp1')) / Math.max(1, end('ibp1') - at('ibp1')));
      op(regV, clamp(f * 5));
      op(regH, clamp((f - 0.14) * 5));
      liateEls.forEach((el, i) => op(el, clamp(f * 7 - i * 0.75)));
    }
    if (t >= at('ex3') && t <= end('ex3') + 0.3) {
      const f = clamp((t - at('ex3')) / Math.max(1, end('ex3') - at('ex3')));
      ex3Steps.step(1 + f * 4.2);
    }
    if (t >= at('cyc1') && t <= end('cyc1') + 0.3) {
      const f = clamp((t - at('cyc1')) / Math.max(1, end('cyc1') - at('cyc1')));
      op(repBox, clamp(f * 5));
      op(booBox, clamp((f - 0.28) * 5));
    }
    if (t >= at('pf1') && t <= end('pf1') + 0.3) {
      const f = clamp((t - at('pf1')) / Math.max(1, end('pf1') - at('pf1')));
      pfEls.forEach((el, i) => op(el, clamp(f * 6 - i * 0.85)));
    }
  };
});
