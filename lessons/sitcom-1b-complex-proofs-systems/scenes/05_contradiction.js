/* Scene 5: 1B Proof by contradiction [HL].
   N-D-C-C 4-stage pipeline, Exact Negation & Lowest-Terms Gate,
   SHOWPIECE Animated sqrt(2) Contradiction Flow across rt2a & rt2b with glowing CLASH (⊥) badge,
   Prime Justification vs Why sqrt(4) Breaks, and log2(3) + Euclid's Infinitude of Primes (RSA). */
scene('contradiction', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('norm');

  // 1. N-D-C-C 4-Stage Contradiction Pipeline ('ndcc1')
  const pipeG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.accent, 'stroke-width': 4 }, pipeG);
  T(pipeG, 0, -172, '[HL] PROOF BY CONTRADICTION: N-D-C-C PIPELINE', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const stages = [
    ['1. NEGATE (¬P)', 'Assume for contradiction that claim P is FALSE', '#F5B731'],
    ['2. DEDUCE', 'Apply valid algebra, parity, or divisibility steps', '#38BDF8'],
    ['3. CLASH (⊥)', 'Reach a contradiction with truth or assumption', '#FF6B6B'],
    ['4. CONCLUDE', 'Assumption ¬P is false ⇒ P MUST be true!', '#56D69B'],
  ];
  const stEls = stages.map(([tag, desc, col], i) => {
    const sg = G(pipeG);
    const y = -132 + i * 82;
    E('rect', { x: -322, y, width: 644, height: 64, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, sg);
    E('rect', { x: -308, y: y + 11, width: 176, height: 42, rx: 9, fill: 'rgba(15,23,42,0.85)', stroke: col, 'stroke-width': 2 }, sg);
    T(sg, -220, y + 39, tag, { size: 17.5, weight: 800, anchor: 'middle', fill: col });
    T(sg, -116, y + 39, desc, { size: 17, weight: 700, fill: '#F8FAFC', font: FB });
    if (i < 3) {
      E('line', { x1: 0, y1: y + 64, x2: 0, y2: y + 78, stroke: '#94A3B8', 'stroke-width': 3 }, sg);
      E('polygon', { points: `0,${y + 82} -6,${y + 73} 6,${y + 73}`, fill: '#94A3B8' }, sg);
    }
    return sg;
  });

  // 2. Exact Negation & Lowest-Terms Gate ('neg1')
  const cNeg = ibmaaCompare(d.fg,
    { title: "NEGATING 'IF A THEN B'", col: '#F5B731', body: '✗  NEVER write "if not A then not B"\n✓  Logical negation is:\n   **A is TRUE  AND  B is FALSE!**\n• State exact **¬P** before any algebra!' },
    { title: 'LOWEST-TERMS GATE', col: '#56D69B', body: '**For √p irrationality proofs:**\n• Assume **√p = a/b** (**a, b ∈ ℤ, b ≠ 0**)\n• Require **gcd(a, b) = 1** (reduced)\n• Sets up the direct **clash**!' },
    { w: 725 });

  // 3. SHOWPIECE: Animated sqrt(2) Contradiction Flow (persists across rt2a & rt2b!)
  const rt2G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.rose, 'stroke-width': 4 }, rt2G);
  T(rt2G, 0, -182, '[HL] WORKED PROOF: √2 IS IRRATIONAL (CONTRADICTION)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rtRows = [
    ['1. NEGATE', 'Assume √2 = a/b  (a, b ∈ ℤ, b ≠ 0) with **gcd(a, b) = 1**', '#F5B731'],
    ['2. a EVEN', 'a² = 2b² ⇒ a² even. Since (2m+1)² is odd, **a = 2m**', '#38BDF8'],
    ['3. b EVEN', 'Sub a = 2m: 4m² = 2b² ⇒ b² = 2m² ⇒ **b is even too!**', '#A78BFA'],
  ];
  const rtEls = rtRows.map(([tag, desc, col], i) => {
    const rg = G(rt2G);
    const y = -142 + i * 74;
    E('rect', { x: -328, y, width: 656, height: 60, rx: 13, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 2.5 }, rg);
    T(rg, -310, y + 37, tag, { size: 17, weight: 800, fill: col });
    T(rg, -182, y + 37, desc, { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
    return rg;
  });

  // Clash banner (rt2b)
  const clashBox = G(rt2G);
  E('rect', { x: -328, y: 84, width: 656, height: 58, rx: 13, fill: 'rgba(239,68,68,0.22)', stroke: '#FF6B6B', 'stroke-width': 3.5 }, clashBox);
  T(clashBox, 0, 120, '⚡ CLASH (⊥):  2 divides BOTH a and b  ⇒  gcd(a, b) ≥ 2 ≠ 1!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });

  // Conclusion banner (rt2b)
  const concBox = G(rt2G);
  E('rect', { x: -328, y: 152, width: 656, height: 52, rx: 13, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, concBox);
  T(concBox, 0, 185, '✓  Assumption false  ⇒  Therefore √2 IS IRRATIONAL! (Q.E.D.)', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // 4. Prime Justification vs Why sqrt(4) Breaks ('prime1')
  const cPrime = ibmaaCompare(d.fg,
    { title: 'PRIME p (√2, √3, √5) ✓', col: '#56D69B', body: '**MUST justify: p | a² ⇒ p | a**\n• For **p = 2**: odd squared is odd\n• For **p = 3, 5**: prime factorisation (or test remainders)\n• Example **√5**: a = 5m ⇒ 25m² = 5b² ⇒ **b² = 5m²**!' },
    { title: 'WHY √4 BREAKS ✗', col: '#FF6B6B', body: '**Try copying the proof for √4:**\n• a² = 4b² ⇒ 4 divides a²\n• **BREAKS HERE:** **4 | 2²** yet **4 ∤ 2**!\n• Because **4 is NOT prime**, a need not be a multiple of 4!' },
    { w: 725 });

  // 5. Classic HL Templates: log2(3) & Euclid's Infinite Primes ('more1')
  const cMore = ibmaaCompare(d.fg,
    { title: 'IRRATIONALITY OF log₂(3)', col: '#38BDF8', body: '• Assume **log₂(3) = a/b** (**a, b ∈ ℤ⁺**)\n• Exponentiate: **2^(a/b) = 3**\n  ⇒ **2ᵃ = 3ᵇ**\n• **CLASH (⊥):** **2ᵃ** is even while **3ᵇ** is odd!' },
    { title: "EUCLID'S INFINITE PRIMES", col: '#A78BFA', body: '• Assume finite primes **p₁, p₂, …, pₖ**\n• Form **N = p₁p₂…pₖ + 1 > 1**\n• Every **pᵢ** leaves **remainder 1**!\n• **CLASH (⊥):** No listed prime divides N (powers **RSA**!)' },
    { w: 725 });

  d.shot(0, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('neg1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('rt2a') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('rt2b') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('prime1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('more1') - 0.05, { set: 'room', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.shake(at('rt2b') + 0.55, 6);

  d.pop(pipeG, at('ndcc1') + 0.05, end('ndcc1') + 0.2, 780, 380);
  d.pop(cNeg, at('neg1') + 0.05, end('neg1') + 0.2, 785, 380);
  d.pop(rt2G, at('rt2a') + 0.05, end('rt2b') + 0.25, 780, 385);
  d.pop(cPrime, at('prime1') + 0.05, end('prime1') + 0.2, 785, 380);
  d.pop(cMore, at('more1') + 0.05, end('more1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('ndcc1') && t <= end('ndcc1') + 0.3) {
      const f = clamp((t - at('ndcc1')) / Math.max(1, end('ndcc1') - at('ndcc1')));
      stEls.forEach((sg, i) => op(sg, clamp(f * 6 - i * 0.75)));
    }
    if (t >= at('rt2a') && t <= end('rt2b') + 0.3) {
      const fa = clamp((t - at('rt2a')) / Math.max(1, end('rt2a') - at('rt2a')));
      const fb = t < at('rt2b') ? 0 : clamp((t - at('rt2b')) / Math.max(1, end('rt2b') - at('rt2b')));
      op(rtEls[0], clamp(fa * 4));
      op(rtEls[1], clamp((fa - 0.32) * 4));
      op(rtEls[2], clamp(fb * 4.5));
      op(clashBox, clamp((fb - 0.24) * 4.5));
      op(concBox, clamp((fb - 0.45) * 4.5));
    }
  };
});
