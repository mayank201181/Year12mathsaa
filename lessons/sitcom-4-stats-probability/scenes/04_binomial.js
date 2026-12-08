/* Scene 4: 4 Discrete RVs & Binomial [SL].
   Discrete RV axioms & Fair Game, Fair Game Worked Example (k=1/6, £4),
   Binomial B-I-N-S 4-badge panel & E(X)=np, Var(X)=np(1-p),
   SHOWPIECE Animated Binomial Bar Chart X ~ B(5, 0.4) with Complement P(X>=1) = 0.92224,
   Animated Discrete Integer Number-Line Inequality Selector,
   and TI-Nspire binomPdf/binomCdf + Binomial-Conditional. */
scene('binomial', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('norm');

  // 1. Discrete RV & Fair Game ('drv1')
  const cDrv = ibmaaCard(d.fg,
    '**[SL] DISCRETE RANDOM VARIABLES (COUNTABLE VALUES):**\n• Every probability satisfies **0 ≤ P(X = xᵢ) ≤ 1** and **∑ P(X = xᵢ) = 1**\n• **Expected value (long-run mean):** **E(X) = μ = ∑ xᵢ · P(X = xᵢ)**\n• **Fair game:** **E(net gain) = 0**  ⟺  **E(payout) = cost to play**!',
    { w: 710, size: 22, tab: 'SL · DISCRETE RVs', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#FFE45C' });

  // 2. Fair Game Worked Example ('fair1')
  const fairSteps = ibmaaSteps(d.fg, '[SL] FAIR GAME: £0 (0.5), £4 (k), £10 (2k)', [
    ['SUM TO 1', '0.5 + k + 2k = 1  →  3k = 0.5  →  **k = 1/6**'],
    ['E(X) SETUP', '0(1/2) + 4(1/6) + 10(2/6)'],
    ['EVALUATE', '0 + 4/6 + 20/6  =  24/6  =  **£4**'],
    ['FAIR FEE', 'Set entry cost = expected payout  =  **£4** ✓'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 3. Binomial B-I-N-S Card ('bins1')
  const binsG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, binsG);
  T(binsG, 0, -172, '[SL] BINOMIAL X ~ B(n, p)  —  CHECK B-I-N-S!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const badges = [
    ['B', 'Binary', 'Success or failure', '#38BDF8'],
    ['I', 'Independent', 'Trials do not affect', '#56D69B'],
    ['N', 'Fixed N', 'Fixed trial count n', '#A78BFA'],
    ['S', 'Same p', 'Constant success prob', '#F06A8A'],
  ];
  const bCards = badges.map(([ltr, title, desc, col], i) => {
    const bx = -246 + i * 164, g = G(binsG);
    tr(g, bx, -78);
    E('rect', { x: -74, y: -62, width: 148, height: 124, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, g);
    T(g, 0, -14, ltr, { size: 38, weight: 800, anchor: 'middle', fill: col });
    T(g, 0, 20, title, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 44, desc, { size: 13.5, weight: 600, anchor: 'middle', fill: '#CBD5E1', font: FB });
    return g;
  });

  E('rect', { x: -322, y: 12, width: 644, height: 76, rx: 12, fill: 'rgba(56,189,248,0.13)', stroke: '#38BDF8', 'stroke-width': 2 }, binsG);
  T(binsG, 0, 46, 'P(X = r) = nCr · pʳ (1 − p)ⁿ⁻ʳ     (r = 0, 1, …, n)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(binsG, 0, 74, 'Sum of n independent indicators Y₁ + … + Yₙ:', { size: 16.5, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });

  E('rect', { x: -322, y: 108, width: 644, height: 78, rx: 12, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2.5 }, binsG);
  T(binsG, 0, 144, 'E(X) = np      ·      Var(X) = np(1 − p)', { size: 23, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(binsG, 0, 173, 'σ = √(np(1 − p))   (In IB Formula Booklet SL 4.8)', { size: 16.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 4. SHOWPIECE: Animated Binomial Bar Chart X ~ B(5, 0.4) ('bars1')
  const chartG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, chartG);
  T(chartG, 0, -182, '[SL] X ~ B(5, 0.4): E(X) = 2,  Var(X) = 1.2', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes
  const yBase = 88, maxH = 166; // maps p = 0.35 -> 166 px so 0.346 label stays cleanly below E(X)
  E('line', { x1: -305, y1: yBase, x2: 310, y2: yBase, stroke: '#94A3B8', 'stroke-width': 2.5 }, chartG);
  E('line', { x1: -305, y1: -125, x2: -305, y2: yBase, stroke: '#94A3B8', 'stroke-width': 2.5 }, chartG);
  T(chartG, -318, -118, 'P', { size: 18, weight: 800, anchor: 'end', fill: '#94A3B8' });

  const probs = [0.07776, 0.2592, 0.3456, 0.2304, 0.0768, 0.01024];
  const pLabels = ['0.078', '0.259', '0.346', '0.230', '0.077', '0.010'];
  const barEls = probs.map((p, r) => {
    const bx = -268 + r * 98, bh = Math.max(8, (p / 0.35) * maxH);
    const col = r === 0 ? '#FF6B6B' : '#56D69B';
    const fill = r === 0 ? 'rgba(239,68,68,0.42)' : 'rgba(34,197,94,0.38)';
    const rect = E('rect', { x: bx, y: yBase, width: 64, height: 0, rx: 6, fill, stroke: col, 'stroke-width': 2.5 }, chartG);
    const lbl = T(chartG, bx + 32, yBase - bh - 10, pLabels[r], { size: 16, weight: 800, anchor: 'middle', fill: col });
    T(chartG, bx + 32, yBase + 26, 'r=' + r, { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
    return { rect, lbl, bh, r };
  });

  // Mean marker at r = 2 (center x = -268 + 2*98 + 32 = -40), cleanly above 0.346 label (-86)
  const muLine = G(chartG);
  E('line', { x1: -40, y1: -128, x2: -40, y2: yBase, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, muLine);
  T(muLine, -40, -138, 'E(X) = np = 2', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Complement summary bar
  const compBox = G(chartG);
  E('rect', { x: -325, y: 132, width: 650, height: 68, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, compBox);
  T(compBox, 0, 160, 'P(X ≥ 1) = 1 − P(X = 0) = 1 − 0.6⁵ = 1 − 0.07776', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(compBox, 0, 188, '= 0.92224  (0.922 to 3 s.f.) — Complement saves 5 terms!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Discrete Integer Number-Line Inequality Selector ('ineq1')
  const ineqG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.rose, 'stroke-width': 4 }, ineqG);
  T(ineqG, 0, -170, '[SL] DISCRETE INEQUALITY TRAP — DRAW THE INTEGERS!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Integer number line 0..6 for P(X > 4) vs P(X <= 4)
  E('line', { x1: -290, y1: -88, x2: 290, y2: -88, stroke: '#64748B', 'stroke-width': 3 }, ineqG);
  const intDots = [];
  for (let i = 0; i <= 6; i++) {
    const cx = -270 + i * 90;
    const isGt4 = i > 4;
    const dot = E('circle', { cx, cy: -88, r: 22, fill: isGt4 ? 'rgba(34,197,94,0.35)' : 'rgba(239,68,68,0.22)', stroke: isGt4 ? '#56D69B' : '#FF6B6B', 'stroke-width': 3 }, ineqG);
    T(ineqG, cx, -80, String(i), { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    intDots.push(dot);
  }
  T(ineqG, -90, -40, 'Excluded: X ≤ 4  (includes 4!)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(ineqG, 225, -40, 'Target: X > 4', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  const rules = [
    ['P(X < k)', '=  P(X ≤ k − 1)', 'Strictly below k drops k'],
    ['P(X ≥ k)', '=  1 − P(X ≤ k − 1)', 'At least k keeps k'],
    ['P(X > 4)', '=  1 − P(X ≤ 4)', 'NEVER 1 − P(X < 4)!'],
  ];
  const rEls = rules.map(([lhs, rhs, note], i) => {
    const g = G(ineqG), y = 16 + i * 64;
    tr(g, 0, y);
    E('rect', { x: -325, y: -24, width: 650, height: 50, rx: 12, fill: 'rgba(255,255,255,0.06)', stroke: i === 2 ? '#FFE45C' : '#38BDF8', 'stroke-width': 2 }, g);
    T(g, -300, 8, lhs, { size: 21, weight: 800, fill: '#38BDF8' });
    T(g, -172, 8, rhs, { size: 21, weight: 800, fill: '#56D69B' });
    T(g, 305, 8, note, { size: 17, weight: 700, anchor: 'end', fill: i === 2 ? '#FFE45C' : '#CBD5E1', font: FB });
    return g;
  });

  // 6. TI-Nspire CX binomPdf/binomCdf & Conditional ('gdc1')
  const cGdc = ibmaaCard(d.fg,
    '**[SL] TI-NSPIRE CX BINOMIAL & CONDITIONAL:**\n• Exact: **binomPdf(n, p, r)**  for **P(X = r)**\n• Range: **binomCdf(n, p, lower, upper)** — BOTH bounds inclusive!\n  ✗  NEVER write old 3-arg TI-84 syntax **binomCdf(n, p, 3)**\n• Binomial + Conditional: **P(X = 4 | X ≥ 2) = P(X = 4) / P(X ≥ 2)**!',
    { w: 715, size: 21.5, tab: 'SL · TI-NSPIRE CX', tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('fair1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bins1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('bars1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ineq1') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('gdc1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(cDrv, at('drv1') + 0.05, end('drv1') + 0.2, 780, 380);
  d.pop(fairSteps, at('fair1') + 0.05, end('fair1') + 0.2, 780, 385);
  d.pop(binsG, at('bins1') + 0.05, end('bins1') + 0.2, 780, 380);
  d.pop(chartG, at('bars1') + 0.05, end('bars1') + 0.25, 780, 385);
  d.pop(ineqG, at('ineq1') + 0.05, end('ineq1') + 0.2, 785, 380);
  d.pop(cGdc, at('gdc1') + 0.05, end('gdc1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('fair1') && t <= end('fair1') + 0.3) {
      const f = clamp((t - at('fair1')) / Math.max(1, end('fair1') - at('fair1')));
      fairSteps.step(1 + f * 4.2);
    }
    if (t >= at('bins1') && t <= end('bins1') + 0.3) {
      const f = clamp((t - at('bins1')) / Math.max(1, end('bins1') - at('bins1')));
      bCards.forEach((c, i) => op(c, clamp(f * 8 - i * 0.8)));
    }
    if (t >= at('bars1') && t <= end('bars1') + 0.3) {
      const f = clamp((t - at('bars1')) / Math.max(1, end('bars1') - at('bars1')));
      barEls.forEach(({ rect, lbl, bh, r }) => {
        const bp = easeOut(clamp(f * 5 - r * 0.35));
        attr(rect, 'y', yBase - bh * bp);
        attr(rect, 'height', bh * bp);
        op(lbl, clamp((bp - 0.6) * 3));
      });
      op(muLine, clamp((f - 0.25) * 4));
      op(compBox, clamp((f - 0.5) * 4));
    }
    if (t >= at('ineq1') && t <= end('ineq1') + 0.3) {
      const f = clamp((t - at('ineq1')) / Math.max(1, end('ineq1') - at('ineq1')));
      intDots.forEach((dot, i) => op(dot, clamp(f * 10 - i * 0.4)));
      rEls.forEach((r, i) => op(r, clamp((f - 0.22) * 5 - i * 0.8)));
    }
  };
});
