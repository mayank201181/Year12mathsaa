/* Scene 3: 1A Binomial theorem [SL].
   5-bracket combinatorial choice of a^3 b^2 (5C2 = 10),
   SHOWPIECE Animated Pascal's Triangle (n=0..4) with glowing 3 + 3 = 6 arrows,
   Binomial Theorem + C-D-U Hook, Sign & Coefficient-vs-Term Trap in (2 - 3x)^5 (-1080x^3),
   Worked Example: Term independent of x in (2x^2 - 1/x)^6 (r = 4 -> 60),
   and Paper 1 Selective Expansion Strategy for (1 - 2x)(2 + x)^5. */
scene('binomial', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('norm');

  // 1. 5-Bracket Combinatorial Choice ('comb1')
  const brG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, brG);
  T(brG, 0, -162, '[SL] WHY ⁵C₂ = 10?  CHOOSING b FROM 5 BRACKETS', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const bPicks = ['a', 'b', 'a', 'b', 'a'];
  const brBoxes = bPicks.map((pick, i) => {
    const g = G(brG), bx = -248 + i * 124;
    tr(g, bx, -56);
    const isB = pick === 'b';
    E('rect', { x: -52, y: -44, width: 104, height: 88, rx: 14, fill: isB ? 'rgba(245,183,49,0.22)' : 'rgba(56,189,248,0.16)', stroke: isB ? IBMAA.gold : IBMAA.sky, 'stroke-width': 3 }, g);
    T(g, 0, -6, '(a + b)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 28, 'pick ' + pick, { size: 17, weight: 800, anchor: 'middle', fill: isB ? '#FFE45C' : '#7DD3FC' });
    return g;
  });

  E('rect', { x: -315, y: 26, width: 630, height: 68, rx: 14, fill: 'rgba(34,197,94,0.16)', stroke: '#56D69B', 'stroke-width': 2.5 }, brG);
  T(brG, 0, 68, 'Choose 2 brackets for b out of 5  →  ⁵C₂ = 10  →  10 a³b²', { size: 22, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -315, y: 118, width: 630, height: 58, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, brG);
  T(brG, 0, 154, '✗  NEVER write (a + b)ⁿ = aⁿ + bⁿ — cross-terms matter!', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 2. SHOWPIECE: Animated Pascal's Triangle (n=0..4) ('pasc1')
  const pascG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, pascG);
  T(pascG, 0, -180, "[SL] PASCAL'S TRIANGLE & ADDITIVE IDENTITY", { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rows = [
    [1],
    [1, 1],
    [1, 2, 1],
    [1, 3, 3, 1],
    [1, 4, 6, 4, 1],
  ];
  const rowGs = rows.map((vals, r) => {
    const rg = G(pascG), y = -126 + r * 62;
    T(rg, -322, y + 7, 'n = ' + r, { size: 18, weight: 800, fill: '#94A3B8' });
    vals.forEach((v, c) => {
      const cx = -125 + (c - r / 2) * 66;
      const hi3 = r === 3 && (c === 1 || c === 2);
      const hi6 = r === 4 && c === 2;
      const fill = hi6 ? 'rgba(167,139,250,0.35)' : hi3 ? 'rgba(56,189,248,0.3)' : 'rgba(255,255,255,0.08)';
      const stroke = hi6 ? '#A78BFA' : hi3 ? '#38BDF8' : '#64748B';
      E('circle', { cx, cy: y, r: 22, fill, stroke, 'stroke-width': hi3 || hi6 ? 3.5 : 2 }, rg);
      T(rg, cx, y + 8, String(v), { size: 22, weight: 800, anchor: 'middle', fill: hi6 ? '#FFE45C' : '#FFFFFF' });
    });
    return rg;
  });
  // Glowing additive arrows from 3 + 3 -> 6
  const addArrows = G(pascG);
  arrow(addArrows, -158 + 10, 60 + 20, -125 - 10, 122 - 22, { color: '#38BDF8', width: 3.5, head: 10 });
  arrow(addArrows, -92 - 10, 60 + 20, -125 + 10, 122 - 22, { color: '#38BDF8', width: 3.5, head: 10 });

  // Right-side formula panel
  E('rect', { x: 52, y: -135, width: 280, height: 285, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, pascG);
  T(pascG, 192, -98, 'BINOMIAL COEFFICIENTS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pascG, 192, -52, 'nCr = n! / (r!(n − r)!)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(pascG, 72, -6, '• 0! = 1,   nC0 = nCn = 1', { size: 18, weight: 700, fill: '#E2E8F0', font: FB });
  T(pascG, 72, 30, '• Symmetry: nCr = nC(n−r)', { size: 18, weight: 700, fill: '#56D69B', font: FB });
  T(pascG, 72, 68, "• Pascal's identity:", { size: 18, weight: 800, fill: '#A78BFA', font: FB });
  T(pascG, 192, 102, '(n−1)C(r−1) + (n−1)Cr = nCr', { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pascG, 192, 134, 'e.g.  3 + 3 = 6  (row 3 → 4)', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  T(pascG, 0, 188, 'Every interior Pascal entry equals the sum of the two entries directly above it!', { size: 17.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Binomial Theorem & C-D-U Hook ('thm1')
  const cThm = ibmaaCard(d.fg,
    '**[SL] BINOMIAL THEOREM (n ∈ ℕ):**\n**(a + b)ⁿ = ∑(r = 0 to n) nCr · aⁿ⁻ʳ · bʳ**  (**n + 1** terms!)\n**MEMORY HOOK · C-D-U  for  Tᵣ₊₁ = nCr · aⁿ⁻ʳ · bʳ:**\n• **C**hoose **nCr** · first powers **D**own (**n − r**) · second powers **U**p (**r**)\n• Exponents ALWAYS sum to **n**: **(n − r) + r = n**!',
    { w: 715, size: 22, tab: 'SL · C-D-U FORMULA', tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  // 4. Sign & Coefficient-vs-Term Trap ('trap1')
  const cTrap = ibmaaCard(d.fg,
    '**SIGN & WORDING TRAP IN (2 − 3x)⁵ (r = 3):**\n✗  5C3 · 2² · 3x³  (dropped the minus AND failed to cube 3!)\n✓  **5C3 · 2² · (−3x)³ = 10 · 4 · (−27x³) = −1080x³**\n• Ask for **coefficient** of x³? Write **−1080** (number only!)\n• Ask for **term** in x³? Write **−1080x³** (includes x³!)',
    { w: 710, size: 22, tab: 'SIGN & WORDING TRAP', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#56D69B' });

  // 5. Worked Example: Term Independent of x ('ind1')
  const indSteps = ibmaaSteps(d.fg, '[SL] TERM INDEPENDENT OF x IN (2x² − 1/x)⁶', [
    ['GEN TERM', 'Tᵣ₊₁ = ⁶Cᵣ · (2x²)⁶⁻ʳ · (−x⁻¹)ʳ'],
    ['GROUP x', '⁶Cᵣ · 2⁶⁻ʳ · (−1)ʳ · **x^(12 − 2r − r) = x^(12 − 3r)**'],
    ['SET = 0', '12 − 3r = 0  →  **r = 4**   (integer 0 ≤ 4 ≤ 6 ✓)'],
    ['EVALUATE', '⁶C₄ · 2² · (−1)⁴ = **15 · 4 · 1 = 60**'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 6. Selective Expansion Strategy ('strat1')
  const cStrat = ibmaaCard(d.fg,
    '**PAPER 1 SPEED STRATEGY: (1 − 2x)(2 + x)⁵**\n• Need only the **x²** term? Do NOT expand all 6 terms!\n• Multiply **1** by the **x²** term of **(2 + x)⁵**\n• Multiply **−2x** by the **x¹** term of **(2 + x)⁵**\n• Add those two contributions — fast, clean, zero wasted algebra!',
    { w: 705, size: 22.5, tab: 'EXAM SPEED TIP', tabCol: '#0F766E', stroke: IBMAA.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('pasc1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('thm1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('trap1') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('ind1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('strat1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(brG, at('comb1') + 0.05, end('comb1') + 0.2, 780, 380);
  d.pop(pascG, at('pasc1') + 0.05, end('pasc1') + 0.25, 780, 385);
  d.pop(cThm, at('thm1') + 0.05, end('thm1') + 0.2, 780, 375);
  d.pop(cTrap, at('trap1') + 0.05, end('trap1') + 0.2, 785, 375);
  d.pop(indSteps, at('ind1') + 0.05, end('ind1') + 0.2, 780, 385);
  d.pop(cStrat, at('strat1') + 0.05, end('strat1') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('comb1') && t <= end('comb1') + 0.3) {
      const f = clamp((t - at('comb1')) / Math.max(1, end('comb1') - at('comb1')));
      brBoxes.forEach((b, i) => op(b, clamp(f * 7 - i * 0.6)));
    }
    if (t >= at('pasc1') && t <= end('pasc1') + 0.3) {
      const f = clamp((t - at('pasc1')) / Math.max(1, end('pasc1') - at('pasc1')));
      rowGs.forEach((rg, i) => op(rg, clamp(f * 6.5 - i * 0.8)));
      op(addArrows, easeOut(clamp((f - 0.55) / 0.2)));
    }
    if (t >= at('ind1') && t <= end('ind1') + 0.3) {
      const f = clamp((t - at('ind1')) / Math.max(1, end('ind1') - at('ind1')));
      indSteps.step(1 + f * 4.2);
    }
  };
});
