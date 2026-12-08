/* Scene 4: 1A Counting & rational binomial [HL].
   [HL] Permutations vs Combinations (P = Position, C = Committee, repeats),
   [HL] Block & Complement for 2 people (7! - 6!*2! = 3600),
   SHOWPIECE [HL] Animated Gap-Method Slot Stage (4 seated + 5 glowing gap slots -> 4! * 5P3 = 1440) + At-least-one (65),
   [HL] Generalised Binomial (1+x)^q for q in Q (|x| < 1),
   [HL] Mandatory Factor-Out Rule (a + bx)^q = a^q(1 + (b/a)x)^q (|x| < |a/b|),
   [HL] Worked Example (4 - x)^(-1/2) = 1/2 + x/16 + 3x^2/256 (|x| < 4),
   and [HL] Real-world Cryptography & Topic 5B Maclaurin Bridge. */
scene('counting', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('norm');

  // 1. [HL] Permutations vs Combinations ('pc1')
  const cPc = ibmaaCompare(d.fg,
    { title: '[HL] PERMUTATIONS (nPr)', col: '#38BDF8', body: '**P = Position matters**\n• Ordered arrangements\n• **nPr = n! / (n − r)!**\n• Podiums, passwords, rows\n• Identical repeats:\n  **n! / (p! q! …)**' },
    { title: '[HL] COMBINATIONS (nCr)', col: '#56D69B', body: '**C = Committee (unordered)**\n• Order does NOT matter\n• **nCr = n! / (r!(n − r)!)**\n• **nCr = nPr / r!**\n• Divide out **r!** internal rearrangements' },
    { w: 725 });

  // 2. [HL] Block & Complement for 2 People ('blk1')
  const blkSteps = ibmaaSteps(d.fg, '[HL] 7 STUDENTS — MAYA & LIAM NOT ADJACENT', [
    ['TOTAL', 'Unrestricted line of 7 distinct students: **7! = 5040**'],
    ['GLUE 1 BLK', 'Treat **{Maya, Liam}** as 1 block → 6 items: **6! = 720**'],
    ['FLIP BLOCK', 'Swap Maya & Liam inside the block: **× 2! = 1440**'],
    ['SUBTRACT', 'Not adjacent = 5040 − 1440  =  **3600 arrangements**'],
  ], { w: 720, stroke: IBMAA.sky });

  // 3. SHOWPIECE: [HL] Animated Gap-Method Stage ('gap1')
  const gapG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, gapG);
  T(gapG, 0, -180, '[HL] SEPARATING 3+ OBJECTS — USE THE GAP METHOD!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Wrong complement warning pill
  const wrongGap = G(gapG);
  E('rect', { x: -315, y: -152, width: 630, height: 44, rx: 10, fill: 'rgba(239,68,68,0.18)', stroke: '#FF6B6B', 'stroke-width': 2 }, wrongGap);
  T(wrongGap, 0, -123, '✗  7! − 5!·3! FAILS for 3 separated (still leaves 2 adjacent!)', { size: 18, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 4 placed students + 5 glowing gap slots
  const gapSlots = [];
  for (let i = 0; i < 5; i++) {
    const gx = -260 + i * 130;
    const gs = G(gapG); tr(gs, gx, -32);
    E('rect', { x: -24, y: -32, width: 48, height: 64, rx: 10, fill: 'rgba(245,183,49,0.22)', stroke: IBMAA.gold, 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, gs);
    T(gs, 0, 8, 'G' + (i + 1), { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    gapSlots.push(gs);
  }
  const stuBoxes = [];
  for (let i = 0; i < 4; i++) {
    const sx = -195 + i * 130;
    const sb = G(gapG); tr(sb, sx, -32);
    E('circle', { r: 28, fill: ball('#38BDF8', '#0369A1'), stroke: '#FFFFFF', 'stroke-width': 2.5 }, sb);
    T(sb, 0, 8, 'S' + (i + 1), { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    stuBoxes.push(sb);
  }

  // Calculation boxes
  E('rect', { x: -315, y: 26, width: 630, height: 66, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, gapG);
  T(gapG, 0, 56, 'Place 4 others (4! = 24)  →  Slot 3 into 5 gaps (⁵P₃ = 60)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });
  T(gapG, 0, 82, 'Gap Method Total  =  4! × ⁵P₃  =  24 × 60  =  1440', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // At-least-one complement footer
  const atlBox = G(gapG);
  E('rect', { x: -315, y: 112, width: 630, height: 84, rx: 14, fill: 'rgba(167,139,250,0.16)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, atlBox);
  T(atlBox, 0, 144, '"AT LEAST ONE" COMPLEMENT (4-person committee, 5 Y12 + 3 Y13):', { size: 17.5, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(atlBox, 0, 178, 'Total − (Zero Y13)  =  ⁸C₄ − ⁵C₄  =  70 − 5  =  65 committees', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 4. [HL] Generalised Binomial for Rational q ('gbin1')
  const cGbin = ibmaaCard(d.fg,
    '**[HL] GENERALISED BINOMIAL EXPANSION (q ∈ ℚ \\ ℕ):**\n**(1 + x)^q = 1 + qx + [q(q − 1)/2!]x² + [q(q − 1)(q − 2)/3!]x³ + …**\n• Negative or fractional **q** → **infinite** non-terminating series!\n• **STRICT VALIDITY:** Converges if and only if **|x| < 1** (**−1 < x < 1**)!',
    { w: 715, size: 21.5, tab: 'HL · RATIONAL BINOMIAL', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#FFE45C' });

  // 5. [HL] Mandatory Factor-Out Rule ('fac1')
  const cFac = ibmaaCard(d.fg,
    '**[HL] CRUCIAL FIRST STEP FOR (a + bx)^q:**\n• ALWAYS **factor out a^q FIRST** so the bracket starts with **1**!\n• **(a + bx)^q = a^q · (1 + (b/a)x)^q**\n• Validity scales too: **|(b/a)x| < 1   ⇔   |x| < |a / b|**\n✗  Never apply **(1 + x)^q** directly to **(2 + x)⁻¹** or claim **|x| < 1**!',
    { w: 715, size: 22, tab: 'HL · FACTOR OUT a^q FIRST', tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#56D69B' });

  // 6. [HL] Worked Example (4 - x)^(-1/2) ('exhl1')
  const exSteps = ibmaaSteps(d.fg, '[HL] EXPAND 1/√(4 − x) = (4 − x)^(−1/2) UP TO x²', [
    ['FACTOR', '4^(−1/2)(1 − x/4)^(−1/2) = **(1/2)(1 − x/4)^(−1/2)**'],
    ['SUB q, u', 'q = −½, u = −x/4 → 1 + (−½)(−x/4) + (3/8)(x²/16)'],
    ['SCALE ×½', '½(1 + x/8 + 3x²/128) = **1/2 + x/16 + 3x²/256**'],
    ['VALIDITY', '|−x/4| < 1   →   **|x| < 4**   (i.e. −4 < x < 4)'],
  ], { w: 725, stroke: IBMAA.emerald });

  // 7. [HL] Real-world & Topic 5B Bridge ('link1')
  const cLink = ibmaaCard(d.fg,
    '**[HL] BEYOND TOPIC 1A:**\n• **Cryptography & networks:** **nPr / nCr** quantify password keyspaces and shortest lattice routing paths\n• **Topic 5B Maclaurin preview:** Rational binomial coefficients **q(q−1)…(q−r+1)/r!** are exact **f⁽ʳ⁾(0)/r!** derivatives of **(1 + x)^q**!',
    { w: 710, size: 22, tab: 'HL · REAL WORLD & TOPIC 5B', tabCol: '#0F766E', stroke: IBMAA.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('blk1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gap1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('gbin1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('fac1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('exhl1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('link1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(cPc, at('pc1') + 0.05, end('pc1') + 0.2, 780, 380);
  d.pop(blkSteps, at('blk1') + 0.05, end('blk1') + 0.2, 780, 385);
  d.pop(gapG, at('gap1') + 0.05, end('gap1') + 0.25, 780, 385);
  d.pop(cGbin, at('gbin1') + 0.05, end('gbin1') + 0.2, 785, 375);
  d.pop(cFac, at('fac1') + 0.05, end('fac1') + 0.2, 785, 375);
  d.pop(exSteps, at('exhl1') + 0.05, end('exhl1') + 0.2, 780, 385);
  d.pop(cLink, at('link1') + 0.05, end('link1') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('blk1') && t <= end('blk1') + 0.3) {
      const f = clamp((t - at('blk1')) / Math.max(1, end('blk1') - at('blk1')));
      blkSteps.step(1 + f * 4.2);
    }
    if (t >= at('gap1') && t <= end('gap1') + 0.3) {
      const f = clamp((t - at('gap1')) / Math.max(1, end('gap1') - at('gap1')));
      stuBoxes.forEach((sb, i) => op(sb, clamp((f - 0.1) * 10 - i * 0.7)));
      gapSlots.forEach((gs, i) => op(gs, clamp((f - 0.28) * 10 - i * 0.6) * (0.72 + 0.28 * wave(t, 0.9, i * 0.15))));
      op(atlBox, easeOut(clamp((f - 0.58) / 0.22)));
    }
    if (t >= at('exhl1') && t <= end('exhl1') + 0.3) {
      const f = clamp((t - at('exhl1')) / Math.max(1, end('exhl1') - at('exhl1')));
      exSteps.step(1 + f * 4.2);
    }
  };
});
