/* Scene 4: 1B Mathematical induction [HL].
   FA2029 scope & finite-check fallacy,
   SHOWPIECE Animated Falling Domino Chain + 4 IB B-H-S-C Marking Gates,
   Induction Traps vs Airtight Method compare, Five Core HL Induction Families,
   Worked example 1 (Divisibility 7^n - 4^n), Worked example 2 (Inequality 2^n > n^2, n0 = 5),
   and Well-Ordering Principle + Software Loop Invariants. */
scene('induction', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('norm');

  // 1. FA2029 Scope & Finite Check Fallacy ('why1')
  const cWhy = ibmaaCard(d.fg,
    '**[HL · AHL 1.15] FORMAL PROOF (FA2029 BRIEF):**\n• Assessed: **Mathematical Induction** & **Proof by Contradiction**\n• Note: **Proof by counterexample** was removed in FA2029!\n• Checking **1 = 1²**, **1+3 = 2²**, **1+3+5 = 3²**, **1+3+5+7 = 4²** tests 4 cases — finite checks NEVER prove all **n ∈ ℤ⁺**!',
    { w: 715, size: 21.5, tab: 'HL · FA2029 FORMAL PROOF', tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated Falling Domino Chain + 4 B-H-S-C Gates ('dom1')
  const domG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, domG);
  T(domG, 0, -182, '[HL] MATHEMATICAL INDUCTION: DOMINO CHAIN & B-H-S-C', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Domino floor line at y = -48
  E('line', { x1: -322, y1: -44, x2: 322, y2: -44, stroke: '#475569', 'stroke-width': 4, 'stroke-linecap': 'round' }, domG);

  const domLabels = ['n₀', 'n₀+1', 'n₀+2', '…', 'k', 'k+1', '∞'];
  const domCols = ['#38BDF8', '#38BDF8', '#38BDF8', '#64748B', '#F5B731', '#56D69B', '#A78BFA'];
  const dominoes = domLabels.map((lbl, i) => {
    const px = -265 + i * 86;
    const pivot = G(domG);
    tr(pivot, px, -44);
    E('rect', { x: -16, y: -96, width: 32, height: 96, rx: 6, fill: 'rgba(30,41,59,0.95)', stroke: domCols[i], 'stroke-width': 3 }, pivot);
    E('line', { x1: -12, y1: -48, x2: 12, y2: -48, stroke: domCols[i], 'stroke-width': 2 }, pivot);
    T(pivot, 0, -64, lbl, { size: 13.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    E('circle', { cx: 0, cy: -24, r: 4.5, fill: domCols[i] }, pivot);
    return { pivot, px };
  });

  // 4 B-H-S-C IB Marking Gates below dominoes
  const gates = [
    ['1. BASE', 'Verify P(n₀): check LHS & RHS', '#38BDF8'],
    ['2. HYPOTHESIS', 'Assume P(k) true for SOME k ≥ n₀', '#F5B731'],
    ['3. STEP', 'Prove P(k+1) explicitly USING P(k)', '#A78BFA'],
    ['4. CONCLUDE', 'Tie Base + Step ⇒ true ∀ n ≥ n₀ (R1)', '#56D69B'],
  ];
  const gateEls = gates.map(([tag, desc, col], i) => {
    const gg = G(domG);
    const gx = (i % 2 === 0) ? -325 : 10, gy = (i < 2) ? -18 : 88;
    E('rect', { x: gx, y: gy, width: 315, height: 90, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: col, 'stroke-width': 3 }, gg);
    T(gg, gx + 18, gy + 32, tag, { size: 19, weight: 800, fill: col });
    T(gg, gx + 18, gy + 66, desc, { size: 15.5, weight: 700, fill: '#F8FAFC', font: FB });
    return gg;
  });

  // 3. Induction Traps vs Airtight Method ('trap1')
  const cTrap = ibmaaCompare(d.fg,
    { title: 'FATAL IB MISTAKES ✗', col: '#FF6B6B', body: '• "Assume P(k) for **ALL** k"\n  (circular logic → loses M1!)\n• Working **both sides** of P(k+1) until 0 = 0\n• Skipping the final **R1** concluding sentence' },
    { title: 'AIRTIGHT IB SCRIPT ✓', col: '#56D69B', body: '• "Assume P(k) for **SOME** k ≥ n₀"\n• Start strictly from **ONE side** of P(k+1) → arrive at the other\n• Explicitly invoke P(k) & write full **R1** conclusion!' },
    { w: 725 });

  // 4. Five Core HL Induction Families ('fam1')
  const famSteps = ibmaaSteps(d.fg, '[HL] FIVE CORE MATHEMATICAL INDUCTION FAMILIES', [
    ['SUMS', 'Split Σ(1..k+1) = Σ(1..k) + u_(k+1), sub P(k)'],
    ['DIVISIBILITY', 'Sub f(k) = dA into f(k+1), factor out d'],
    ['INEQUALITIES', 'Start at n₀ = 4 or 5; apply P(k) + bridge'],
    ['DERIVATIVES', 'Differentiate y⁽ᵏ⁾ once more (product/chain)'],
    ['DE MOIVRE', 'Multiply by (cos θ + i sin θ) + compound angles'],
  ], { w: 725, stroke: IBMAA.teal });

  // 5. Worked Example 1: Divisibility 7^n - 4^n by 3 ('div1')
  const divEx = ibmaaSteps(d.fg, '[HL] INDUCTION: 7ⁿ − 4ⁿ DIVISIBLE BY 3 (n ∈ ℤ⁺)', [
    ['1. BASE n=1', '7¹ − 4¹ = 3 = **3(1)**  →  divisible by 3 ✓'],
    ['2. HYPOTHESIS', 'Assume 7ᵏ − 4ᵏ = **3A** (some k) ⇒ 7ᵏ = 3A + 4ᵏ'],
    ['3. STEP k+1', '7(3A + 4ᵏ) − 4·4ᵏ = 21A + 3·4ᵏ = **3(7A + 4ᵏ)**'],
    ['4. CONCLUDE', '7A + 4ᵏ ∈ ℤ ⇒ P(k+1) true; by PMI **∀ n ∈ ℤ⁺**!'],
  ], { w: 725, stroke: IBMAA.emerald });

  // 6. Worked Example 2: Inequality 2^n > n^2 for n >= 5 ('ineq1')
  const ineqEx = ibmaaSteps(d.fg, '[HL] INDUCTION: 2ⁿ > n² FOR ALL n ≥ 5', [
    ['1. BASE n=5', 'LHS = 2⁵ = **32**,  RHS = 5² = **25**  (32 > 25 ✓)'],
    ['2. HYPOTHESIS', 'Assume **2ᵏ > k²** for **some** integer k ≥ 5'],
    ['3. STEP k+1', '2ᵏ⁺¹ = 2·2ᵏ > **2k²**;  2k² − (k+1)² = **(k−1)² − 2**'],
    ['4. BRIDGE', 'Since k ≥ 5: (k−1)² − 2 ≥ **14 > 0** ⇒ **2ᵏ⁺¹ > (k+1)²**!'],
  ], { w: 725, stroke: IBMAA.violet });

  // 7. Well-Ordering Principle & Software Verification ('wo1')
  const cWo = ibmaaCard(d.fg,
    '**[HL] WHY INDUCTION IS AIRTIGHT (WELL-ORDERING PRINCIPLE):**\n• Suppose a counter-case existed → there must be a **smallest** failure **m > n₀**.\n• Then **P(m − 1)** is true, and the step **P(m − 1) ⇒ P(m)** forces **P(m)** true — a **contradiction**!\n• **Real world:** Computer scientists prove loop invariants and recursive algorithms bug-free using induction!',
    { w: 715, size: 21.5, tab: 'HL · WELL-ORDERING & CODE', tabCol: '#047857', stroke: IBMAA.gold, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('dom1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('trap1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('fam1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('div1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('ineq1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('wo1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(cWhy, at('why1') + 0.05, end('why1') + 0.2, 780, 375);
  d.pop(domG, at('dom1') + 0.05, end('dom1') + 0.25, 780, 385);
  d.pop(cTrap, at('trap1') + 0.05, end('trap1') + 0.2, 785, 380);
  d.pop(famSteps, at('fam1') + 0.05, end('fam1') + 0.2, 780, 385);
  d.pop(divEx, at('div1') + 0.05, end('div1') + 0.2, 780, 385);
  d.pop(ineqEx, at('ineq1') + 0.05, end('ineq1') + 0.2, 780, 385);
  d.pop(cWo, at('wo1') + 0.05, end('wo1') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('dom1') && t <= end('dom1') + 0.3) {
      const f = clamp((t - at('dom1')) / Math.max(1, end('dom1') - at('dom1')));
      dominoes.forEach(({ pivot, px }, i) => {
        const tilt = easeOut(clamp(f * 4.5 - i * 0.32)) * (i === dominoes.length - 1 ? 42 : 54);
        tr(pivot, px, -44, 1, tilt);
      });
      gateEls.forEach((gg, i) => op(gg, clamp(f * 5 - i * 0.65)));
    }
    if (t >= at('fam1') && t <= end('fam1') + 0.3) {
      const f = clamp((t - at('fam1')) / Math.max(1, end('fam1') - at('fam1')));
      famSteps.step(1 + f * 5.2);
    }
    if (t >= at('div1') && t <= end('div1') + 0.3) {
      const f = clamp((t - at('div1')) / Math.max(1, end('div1') - at('div1')));
      divEx.step(1 + f * 4.2);
    }
    if (t >= at('ineq1') && t <= end('ineq1') + 0.3) {
      const f = clamp((t - at('ineq1')) / Math.max(1, end('ineq1') - at('ineq1')));
      ineqEx.step(1 + f * 4.2);
    }
  };
});
