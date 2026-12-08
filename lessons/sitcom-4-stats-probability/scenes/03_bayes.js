/* Scene 3: 4 Bayes' theorem [HL].
   Base-rate fallacy medical screening puzzle, Animated 10,000-Person Natural-Frequency Funnel,
   Law of Total Probability & 3-Event Bayes Formula,
   SHOWPIECE Animated 3-Branch Bayes Probability Tree (Singapore Microchip Factories B1, B2, B3 -> 10/29),
   Paper 1 Exact Fraction Polish, and Real-World Confirmatory Testing & Wafer Fabs. */
scene('bayes', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. Base-Rate Puzzle ('base1')
  const cBase = ibmaaCard(d.fg,
    '**[HL] THE DIAGNOSTIC TEST PARADOX:**\n• Rare condition affects **1%** of population  (**P(D) = 0.01**)\n• Sensitivity: **95%** of infected test positive  (**P(+ | D) = 0.95**)\n• False-positive rate: **5%** of healthy test positive  (**P(+ | D\') = 0.05**)\n• Random person tests **+** → why is **P(D | +) ≈ 16.1%**, NOT 95%?',
    { w: 710, size: 21.5, tab: 'HL · BASE-RATE PUZZLE', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#FFE45C' });

  // 2. Animated 10,000-Person Natural-Frequency Funnel ('grid1')
  const gridG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, gridG);
  T(gridG, 0, -176, '[HL] 10,000-PERSON FUNNEL — WHY P(D | +) ≈ 16.1%!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Top box: 10,000 people
  E('rect', { x: -135, y: -148, width: 270, height: 48, rx: 12, fill: 'rgba(96,165,250,0.2)', stroke: '#60A5FA', 'stroke-width': 2.5 }, gridG);
  T(gridG, 0, -116, '10,000 PEOPLE', { size: 22, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Two branches down
  E('line', { x1: -65, y1: -100, x2: -175, y2: -54, stroke: '#56D69B', 'stroke-width': 3.5 }, gridG);
  E('line', { x1: 65, y1: -100, x2: 175, y2: -54, stroke: '#FF6B6B', 'stroke-width': 3.5 }, gridG);

  const gInf = G(gridG), gHlt = G(gridG), gTot = G(gridG);
  // Left: 100 Infected -> 95 test +
  E('rect', { x: -320, y: -54, width: 290, height: 146, rx: 14, fill: 'rgba(34,197,94,0.13)', stroke: '#56D69B', 'stroke-width': 2.5 }, gInf);
  T(gInf, -175, -20, '1% INFECTED = 100', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(gInf, -175, 14, '95% sensitivity →', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: -292, y: 30, width: 234, height: 46, rx: 10, fill: 'rgba(34,197,94,0.28)', stroke: '#56D69B', 'stroke-width': 2 }, gInf);
  T(gInf, -175, 61, '95 TRUE POSITIVES', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Right: 9,900 Healthy -> 495 false +
  E('rect', { x: 30, y: -54, width: 290, height: 146, rx: 14, fill: 'rgba(239,68,68,0.13)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, gHlt);
  T(gHlt, 175, -20, '99% HEALTHY = 9,900', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(gHlt, 175, 14, '5% false-positive rate →', { size: 17, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('rect', { x: 58, y: 30, width: 234, height: 46, rx: 10, fill: 'rgba(239,68,68,0.28)', stroke: '#FF6B6B', 'stroke-width': 2 }, gHlt);
  T(gHlt, 175, 61, '495 FALSE POSITIVES!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Bottom bar: proportion bar 95 / 590
  E('rect', { x: -320, y: 112, width: 640, height: 86, rx: 14, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, gTot);
  E('rect', { x: -290, y: 126, width: 93, height: 22, rx: 5, fill: '#56D69B' }, gTot);
  E('rect', { x: -193, y: 126, width: 483, height: 22, rx: 5, fill: '#FF6B6B', opacity: 0.78 }, gTot);
  T(gTot, 0, 180, 'P(D | +) = 95 / (95 + 495) = 95/590 = 19/118 ≈ 16.1%!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Law of Total Probability & 3-Event Bayes Formula ('form1')
  const cForm = ibmaaCard(d.fg,
    '**[HL] PARTITION B₁, B₂, B₃ (SUM = 1) & BAYES\' THEOREM:**\n• **Law of Total Probability:**\n  **P(A) = P(B₁)P(A|B₁) + P(B₂)P(A|B₂) + P(B₃)P(A|B₃)**\n• **Bayes\' Theorem (flip conditioning):**\n  **P(Bᵢ | A) = [P(Bᵢ)P(A | Bᵢ)] / [sum of ALL A-branches]**',
    { w: 715, size: 21, tab: 'HL · AHL 4.13 FORMULA', tabCol: '#6D28D9', stroke: IBMAA.gold, boldFill: '#FFE45C' });

  // 4. SHOWPIECE: Animated 3-Branch Bayes Probability Tree (Microchip Factories) ('tree3')
  const bTree = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, bTree);
  T(bTree, 0, -184, '[HL] 3-BRANCH BAYES TREE: SINGAPORE MICROCHIP FABS', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const rootPt = [-305, -24];
  const branches = [
    { name: 'B₁', y: -116, p1: '0.50', p2: '0.02', prod: '0.010', col: '#60A5FA', fill: '#1E3A8A' },
    { name: 'B₂', y: -24,  p1: '0.30', p2: '0.03', prod: '0.009', col: '#14B8A6', fill: '#115E59' },
    { name: 'B₃', y: 68,   p1: '0.20', p2: '0.05', prod: '0.010', col: '#FFE45C', fill: '#854D0E' },
  ];
  E('circle', { cx: rootPt[0], cy: rootPt[1], r: 7, fill: '#FFFFFF' }, bTree);

  const bEls = branches.map(b => {
    const g = G(bTree);
    const midPt = [-145, b.y], endD = [55, b.y - 16], endNot = [45, b.y + 24];
    E('line', { x1: rootPt[0], y1: rootPt[1], x2: midPt[0], y2: midPt[1], stroke: b.col, 'stroke-width': 3.5 }, g);
    T(g, -238, (rootPt[1] + b.y) / 2 - 8, b.p1, { size: 17, weight: 800, fill: b.col });
    E('line', { x1: midPt[0], y1: midPt[1], x2: endD[0], y2: endD[1], stroke: b.col, 'stroke-width': 3.5 }, g);
    E('line', { x1: midPt[0], y1: midPt[1], x2: endNot[0], y2: endNot[1], stroke: '#475569', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, g);
    E('circle', { cx: midPt[0], cy: midPt[1], r: 22, fill: b.fill, stroke: b.col, 'stroke-width': 2.5 }, g);
    T(g, midPt[0], midPt[1] + 7, b.name, { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, -46, b.y - 20, 'D: ' + b.p2, { size: 17, weight: 800, anchor: 'middle', fill: b.col });
    T(g, 58, b.y + 30, 'D\'', { size: 14.5, weight: 700, fill: '#64748B' });
    const pillBox = E('rect', { x: 74, y: b.y - 36, width: 256, height: 38, rx: 10, fill: 'rgba(255,255,255,0.08)', stroke: b.col, 'stroke-width': 2.2 }, g);
    T(g, 202, b.y - 10, `P(${b.name} ∩ D) = ${b.prod}`, { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    const pulse = E('circle', { cx: rootPt[0], cy: rootPt[1], r: 7, fill: b.col }, g);
    return { g, b, midPt, endD, pillBox, pulse };
  });

  // Bottom result box
  const bRes = G(bTree);
  E('rect', { x: -325, y: 122, width: 650, height: 80, rx: 14, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, bRes);
  T(bRes, 0, 152, 'Total P(D) = 0.010 + 0.009 + 0.010 = 0.029', { size: 19, weight: 800, anchor: 'middle', fill: '#E2E8F0' });
  T(bRes, 0, 186, 'P(B₃ | D) = 0.010 / 0.029 = 10/29 ≈ 0.345!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 5. Paper 1 Exact Fraction Polish ('p1tip')
  const cTip = ibmaaCard(d.fg,
    '**[HL] PAPER 1 NON-GDC POLISH:**\n✓  Clear decimals cleanly: **0.010 / 0.029 → 10/29** (exact!)\n✗  NEVER confuse **P(A | B)** with **P(B | A)**\n✓  A 10-second 3-branch tree guarantees zero denominator slips!',
    { w: 700, size: 22, tab: 'HL · PAPER 1 HYGIENE', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#56D69B' });

  // 6. Real-World Bayes ('real1')
  const cReal = ibmaaCompare(d.fg,
    { title: 'MEDICAL SCREENING', col: '#38BDF8', body: '**Rare diseases (low prior):**\n• One positive test yields many false alarms\n• Doctors run a **second independent test** before diagnosing!' },
    { title: 'WAFER FABS (SG)', col: '#56D69B', body: '**Semiconductor QC:**\n• Binomial counts defects per batch\n• **3-branch Bayes** traces faulty chips back to the exact lithography line!' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('grid1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('form1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('tree3') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('p1tip') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('real1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'happy' } } });

  d.pop(cBase, at('base1') + 0.05, end('base1') + 0.2, 780, 380);
  d.pop(gridG, at('grid1') + 0.05, end('grid1') + 0.25, 780, 385);
  d.pop(cForm, at('form1') + 0.05, end('form1') + 0.2, 780, 380);
  d.pop(bTree, at('tree3') + 0.05, end('tree3') + 0.25, 780, 385);
  d.pop(cTip, at('p1tip') + 0.05, end('p1tip') + 0.2, 785, 380);
  d.pop(cReal, at('real1') + 0.05, end('real1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('grid1') && t <= end('grid1') + 0.3) {
      const f = clamp((t - at('grid1')) / Math.max(1, end('grid1') - at('grid1')));
      op(gInf, clamp(f * 5));
      op(gHlt, clamp((f - 0.22) * 5));
      op(gTot, clamp((f - 0.52) * 5));
    }
    if (t >= at('tree3') && t <= end('tree3') + 0.3) {
      const f = clamp((t - at('tree3')) / Math.max(1, end('tree3') - at('tree3')));
      bEls.forEach(({ g, midPt, endD, pillBox, pulse }, i) => {
        op(g, clamp(f * 6 - i * 0.8));
        const pf = clamp((f - i * 0.14) / 0.38);
        if (pf > 0 && pf < 1) {
          op(pulse, 1);
          const x = pf < 0.5 ? lerp(rootPt[0], midPt[0], pf * 2) : lerp(midPt[0], endD[0], (pf - 0.5) * 2);
          const y = pf < 0.5 ? lerp(rootPt[1], midPt[1], pf * 2) : lerp(midPt[1], endD[1], (pf - 0.5) * 2);
          attr(pulse, 'cx', x); attr(pulse, 'cy', y);
        } else op(pulse, 0);
        if (i === 2 && f > 0.65) {
          attr(pillBox, 'fill', 'rgba(255,228,92,0.24)');
          attr(pillBox, 'stroke-width', 3.5);
        } else {
          attr(pillBox, 'fill', 'rgba(255,255,255,0.08)');
          attr(pillBox, 'stroke-width', 2.2);
        }
      });
      op(bRes, clamp((f - 0.56) * 4));
    }
  };
});
