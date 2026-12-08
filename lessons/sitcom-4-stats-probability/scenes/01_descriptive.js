/* Scene 1: 4 Descriptive stats & coding [SL].
   Sampling methods bias grid, Histograms vs Ogives compare,
   SHOWPIECE Animated Box-and-Whisker Plot with 1.5 x IQR Outlier Fences (210, 232, 258 -> 330 vs 335 ms),
   Class A vs Class B spread comparison & TI-Nspire sigma_x rule,
   Summary-total variance worked example (n=10, sum=1700, sum2=289360 -> var=36, sd=6),
   Animated Linear Data Coding Shift vs Scale panel, Coding worked example (Y = -2X + 15),
   and Merging Groups + Finance Volatility coda. */
scene('descriptive', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('euler'); d.who('norm');

  // 1. Sampling Methods Grid ('samp1')
  const sampG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, sampG);
  T(sampG, 0, -170, '[SL] POPULATIONS, SAMPLES & SAMPLING BIAS', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const methods = [
    ['Simple Random', 'Equal chance for all (RNG)', 'UNBIASED', '#56D69B', 'rgba(34,197,94,0.16)'],
    ['Systematic', 'Random start, every kth item', 'PERIOD RISK', '#38BDF8', 'rgba(56,189,248,0.14)'],
    ['Stratified', 'Proportional random in strata', 'FAIR GROUPS', '#56D69B', 'rgba(34,197,94,0.16)'],
    ['Quota', 'Non-random fixed group counts', 'BIAS RISK', '#FF6B6B', 'rgba(239,68,68,0.16)'],
    ['Convenience', 'Easiest people to reach', 'HIGH BIAS', '#FF6B6B', 'rgba(239,68,68,0.16)'],
  ];
  const mRows = methods.map(([name, desc, tag, col, bg], i) => {
    const r = G(sampG), y = -114 + i * 66;
    tr(r, 0, y);
    E('rect', { x: -325, y: -24, width: 650, height: 52, rx: 12, fill: bg, stroke: col, 'stroke-width': 2 }, r);
    T(r, -305, 8, name, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(r, -125, 8, desc, { size: 19, weight: 600, fill: '#E2E8F0', font: FB });
    E('rect', { x: 185, y: -16, width: 128, height: 34, rx: 8, fill: 'rgba(15,23,42,0.8)', stroke: col, 'stroke-width': 2 }, r);
    T(r, 249, 7, tag, { size: 15.5, weight: 800, anchor: 'middle', fill: col });
    return r;
  });

  // 2. Histograms vs Ogives Compare ('hist1')
  const cHist = ibmaaCompare(d.fg,
    { title: 'GROUPED ESTIMATES', col: '#38BDF8', body: '**Histogram:** continuous, no gaps\n• Mean & variance use **mid-interval** values\n• Raw data lost → ALWAYS state it is an **estimate**!' },
    { title: 'OGIVES (CUMULATIVE)', col: '#56D69B', body: '**Plot at UPPER class boundaries!**\n• Start at **(first lower, 0)**\n• NEVER plot at midpoints\n• Read **Q₁ (25%)**, **Med (50%)**, **Q₃ (75%)**' },
    { w: 720 });

  // 3. SHOWPIECE: Animated Box-and-Whisker Plot & 1.5 x IQR Outlier Fences ('box1')
  const boxG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, boxG);
  T(boxG, 0, -182, '[SL] BOX PLOT & 1.5 × IQR OUTLIER FENCES (ms)', { size: 21.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axis: map reaction time [120 .. 350] -> x [-300 .. 300] (scale: 600/230 = 2.6087 px/ms)
  const mx = v => -300 + (v - 120) * (600 / 230);
  E('line', { x1: -315, y1: 72, x2: 315, y2: 72, stroke: '#94A3B8', 'stroke-width': 2.5 }, boxG);
  [138, 175, 210, 232, 258, 305, 330, 335].forEach(v => {
    const x = mx(v);
    E('line', { x1: x, y1: 66, x2: x, y2: 78, stroke: '#94A3B8', 'stroke-width': 2 }, boxG);
  });

  // Fences (138 and 330)
  const fLow = G(boxG), fHigh = G(boxG);
  const xLow = mx(138), xHigh = mx(330);
  E('line', { x1: xLow, y1: -110, x2: xLow, y2: 72, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, fLow);
  T(fLow, xLow + 6, -118, 'Lower fence: 138', { size: 16.5, weight: 800, fill: '#FCA5A5' });
  T(fLow, xLow, 102, 'Q₁ − 1.5·IQR', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  E('line', { x1: xHigh, y1: -110, x2: xHigh, y2: 72, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '7 5' }, fHigh);
  T(fHigh, xHigh - 10, -118, 'Upper fence: 330', { size: 16.5, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  T(fHigh, xHigh - 14, 102, 'Q₃ + 1.5·IQR', { size: 15.5, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // Box and whiskers: Min(175), Q1(210), Med(232), Q3(258), Max non-outlier(305)
  const xMin = mx(175), xQ1 = mx(210), xMed = mx(232), xQ3 = mx(258), xMax = mx(305), xOut = mx(335);
  const whiskG = G(boxG);
  E('line', { x1: xMin, y1: -16, x2: xQ1, y2: -16, stroke: '#F8FAFC', 'stroke-width': 4 }, whiskG);
  E('line', { x1: xMin, y1: -40, x2: xMin, y2: 8, stroke: '#F8FAFC', 'stroke-width': 4 }, whiskG);
  E('line', { x1: xQ3, y1: -16, x2: xMax, y2: -16, stroke: '#F8FAFC', 'stroke-width': 4 }, whiskG);
  E('line', { x1: xMax, y1: -40, x2: xMax, y2: 8, stroke: '#F8FAFC', 'stroke-width': 4 }, whiskG);
  T(whiskG, xMin, 38, 'Min', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1' });
  T(whiskG, xMax - 12, 38, 'Max (non-out.)', { size: 14.5, weight: 700, anchor: 'middle', fill: '#CBD5E1' });

  const iqrBox = G(boxG);
  E('rect', { x: xQ1, y: -56, width: xQ3 - xQ1, height: 80, rx: 6, fill: 'rgba(96,165,250,0.28)', stroke: '#60A5FA', 'stroke-width': 3.5 }, iqrBox);
  E('line', { x1: xMed, y1: -56, x2: xMed, y2: 24, stroke: '#FFE45C', 'stroke-width': 4.5 }, iqrBox);
  T(iqrBox, xQ1, 46, 'Q₁=210', { size: 16, weight: 800, anchor: 'middle', fill: '#60A5FA' });
  T(iqrBox, xMed, -68, 'Med=232', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(iqrBox, xQ3, 46, 'Q₃=258', { size: 16, weight: 800, anchor: 'middle', fill: '#60A5FA' });

  // IQR bracket
  const iqrBr = G(boxG);
  E('line', { x1: xQ1, y1: -96, x2: xQ3, y2: -96, stroke: '#14B8A6', 'stroke-width': 3 }, iqrBr);
  E('line', { x1: xQ1, y1: -104, x2: xQ1, y2: -88, stroke: '#14B8A6', 'stroke-width': 3 }, iqrBr);
  E('line', { x1: xQ3, y1: -104, x2: xQ3, y2: -88, stroke: '#14B8A6', 'stroke-width': 3 }, iqrBr);
  T(iqrBr, (xQ1 + xQ3) / 2, -110, 'IQR = 48 ms', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Pulsing Outlier at 335 ms (label placed strictly right of the 330 fence!)
  const outG = G(boxG);
  const outRing = E('circle', { cx: xOut, cy: -16, r: 18, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3 }, outG);
  E('circle', { cx: xOut, cy: -16, r: 8, fill: '#EF4444', stroke: '#FFFFFF', 'stroke-width': 2 }, outG);
  T(outG, xOut + 36, -46, '335 ms!', { size: 18, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Bottom equation bar
  E('rect', { x: -325, y: 126, width: 650, height: 74, rx: 12, fill: 'rgba(245,183,49,0.14)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, boxG);
  T(boxG, 0, 156, 'Upper fence = 258 + 1.5(48) = 258 + 72 = 330 ms', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(boxG, 0, 186, '335 > 330  →  OUTLIER (mark × past non-outlier whisker!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 4. Class A vs Class B Spread & TI-Nspire sigma_x ('var1')
  const spG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.accent, 'stroke-width': 4 }, spG);
  T(spG, 0, -170, '[SL] SAME MEAN (74) & MEDIAN (74) — WILDLY DIFFERENT σ!', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const sx = v => -290 + (v - 20) * (580 / 110);
  // Class A row
  T(spG, -315, -108, 'Class A: 70, 72, 74, 76, 78', { size: 19, weight: 800, fill: '#56D69B' });
  T(spG, 315, -108, 'σ ≈ 2.83', { size: 21, weight: 800, anchor: 'end', fill: '#56D69B' });
  E('line', { x1: -295, y1: -70, x2: 295, y2: -70, stroke: '#475569', 'stroke-width': 2.5 }, spG);
  const dotsA = [70, 72, 74, 76, 78].map(v => E('circle', { cx: sx(v), cy: -70, r: 9, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, spG));

  // Class B row
  T(spG, -315, -6, 'Class B: 30, 72, 74, 76, 118', { size: 19, weight: 800, fill: '#FF6B6B' });
  T(spG, 315, -6, 'σ ≈ 27.9!', { size: 21, weight: 800, anchor: 'end', fill: '#FF6B6B' });
  E('line', { x1: -295, y1: 32, x2: 295, y2: 32, stroke: '#475569', 'stroke-width': 2.5 }, spG);
  const dotsB = [30, 72, 74, 76, 118].map(v => E('circle', { cx: sx(v), cy: 32, r: 9, fill: '#FF6B6B', stroke: '#FFFFFF', 'stroke-width': 2 }, spG));
  E('line', { x1: sx(74), y1: -98, x2: sx(74), y2: 58, stroke: '#FFE45C', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, spG);
  T(spG, sx(74), 78, 'μ = Median = 74', { size: 17, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // TI-Nspire badge
  E('rect', { x: -315, y: 102, width: 630, height: 86, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, spG);
  T(spG, 0, 136, 'TI-NSPIRE CX ONE-VARIABLE STATISTICS RULE', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(spG, 0, 170, '✓  ALWAYS read population  σx     |     ✗  NEVER sample  sx!', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // 5. Summary Totals Variance Worked Example ('var2')
  const varSteps = ibmaaSteps(d.fg, '[SL] VARIANCE FROM TOTALS: n=10, ∑x=1700, ∑x²=289360', [
    ['MEAN μ', 'μ = 1700 / 10  =  **170 cm**'],
    ['FORMULA', 'σ² = **(∑x²)/n − μ²**  =  289360/10 − 170²'],
    ['VARIANCE', 'σ² = 28936 − 28900  =  **36**'],
    ['STD DEV', 'σ = √36  =  **6 cm**   (positive root!)'],
  ], { w: 720, stroke: IBMAA.accent });

  // 6. Linear Data Coding Shift vs Scale ('code1')
  const codeG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, codeG);
  T(codeG, 0, -164, '[SL] LINEAR DATA CODING:  Y = aX + b  (a ≠ 0)', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(codeG, 0, -126, 'Hook: Shift Leaves Spread, Scale Squares Variance!', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  const cRows = [
    ['Mean, Med, Q₁, Q₃', 'aμ + b', 'Shifts AND scales with every point', '#38BDF8'],
    ['Range, IQR, SD (σ)', '|a| · σ', 'Ignore +b · Spread stays ≥ 0!', '#FFE45C'],
    ['Variance (σ²)', 'a² · σ²', 'Ignore +b · Squared distances scale by a²', '#F06A8A'],
  ];
  const codeBoxes = cRows.map(([stat, rule, why, col], i) => {
    const r = G(codeG), y = -64 + i * 86;
    tr(r, 0, y);
    E('rect', { x: -325, y: -32, width: 650, height: 68, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: col, 'stroke-width': 2.5 }, r);
    T(r, -305, -2, stat, { size: 20, weight: 800, fill: '#FFFFFF' });
    T(r, -305, 24, why, { size: 16.5, weight: 600, fill: '#CBD5E1', font: FB });
    E('rect', { x: 140, y: -22, width: 170, height: 44, rx: 10, fill: 'rgba(15,23,42,0.9)', stroke: col, 'stroke-width': 2 }, r);
    T(r, 225, 8, rule, { size: 23, weight: 800, anchor: 'middle', fill: col });
    return r;
  });

  // 7. Linear Coding Worked Example ('code2')
  const codeEx = ibmaaSteps(d.fg, '[SL] CODING EXAMPLE: μ = 14, σ² = 9, Y = −2X + 15', [
    ['MEAN ȳ', '−2(14) + 15 = −28 + 15  =  **−13**'],
    ['ORIG SD', 'σ_X = √9  =  **3**'],
    ['NEW SD', 'σ_Y = |−2| × 3  =  **6**   (ignore +15!)'],
    ['NEW VAR', 'σ_Y² = (−2)² × 9 = 4 × 9  =  **36**'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 8. Merging Groups & Finance Volatility ('merge1')
  const cMerge = ibmaaCard(d.fg,
    '**[SL] EXAM GEMS & REAL-WORLD RISK:**\n• Comparing box plots: comment on BOTH **median** & **IQR** with units!\n• Merging groups: **μ = (n₁μ₁ + n₂μ₂)/(n₁ + n₂)** (never average means!)\n• Recover **∑x² = n(σ² + μ²)** for exact combined variance\n• Finance: leverage scales volatility via **Var(aX) = a² Var(X)**!',
    { w: 710, size: 21.5, tab: 'SL · MERGE & RISK', tabCol: '#0E7490', stroke: IBMAA.teal, boldFill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('hist1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('box1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('var1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'shock' } } })
    .shot(at('var2') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('code1') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('code2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('merge1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(sampG, at('samp1') + 0.05, end('samp1') + 0.2, 780, 380);
  d.pop(cHist, at('hist1') + 0.05, end('hist1') + 0.2, 780, 380);
  d.pop(boxG, at('box1') + 0.05, end('box1') + 0.25, 780, 385);
  d.pop(spG, at('var1') + 0.05, end('var1') + 0.2, 780, 380);
  d.pop(varSteps, at('var2') + 0.05, end('var2') + 0.2, 780, 385);
  d.pop(codeG, at('code1') + 0.05, end('code1') + 0.2, 785, 380);
  d.pop(codeEx, at('code2') + 0.05, end('code2') + 0.2, 780, 385);
  d.pop(cMerge, at('merge1') + 0.05, end('merge1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('samp1') && t <= end('samp1') + 0.3) {
      const f = clamp((t - at('samp1')) / Math.max(1, end('samp1') - at('samp1')));
      mRows.forEach((r, i) => op(r, clamp(f * 8 - i * 0.8)));
    }
    if (t >= at('box1') && t <= end('box1') + 0.3) {
      const f = clamp((t - at('box1')) / Math.max(1, end('box1') - at('box1')));
      op(iqrBox, clamp(f * 5));
      op(whiskG, clamp((f - 0.1) * 5));
      op(iqrBr, clamp((f - 0.2) * 5));
      op(fLow, clamp((f - 0.35) * 5));
      op(fHigh, clamp((f - 0.42) * 5));
      op(outG, clamp((f - 0.62) * 5));
      const pulse = 1 + 0.22 * wave(t, 0.9);
      attr(outRing, 'r', 16 * pulse);
      op(outRing, 0.4 + 0.6 * wave(t, 0.9));
    }
    if (t >= at('var1') && t <= end('var1') + 0.3) {
      const f = clamp((t - at('var1')) / Math.max(1, end('var1') - at('var1')));
      dotsA.forEach((c, i) => op(c, clamp(f * 10 - i * 0.5)));
      dotsB.forEach((c, i) => op(c, clamp((f - 0.2) * 10 - i * 0.5)));
    }
    if (t >= at('var2') && t <= end('var2') + 0.3) {
      const f = clamp((t - at('var2')) / Math.max(1, end('var2') - at('var2')));
      varSteps.step(1 + f * 4.2);
    }
    if (t >= at('code1') && t <= end('code1') + 0.3) {
      const f = clamp((t - at('code1')) / Math.max(1, end('code1') - at('code1')));
      codeBoxes.forEach((r, i) => op(r, clamp(f * 6 - i * 1.1)));
    }
    if (t >= at('code2') && t <= end('code2') + 0.3) {
      const f = clamp((t - at('code2')) / Math.max(1, end('code2') - at('code2')));
      codeEx.step(1 + f * 4.2);
    }
  };
});
