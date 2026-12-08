/* Scene 1: 1A Sequences, sigma & S∞ [SL].
   Standard form & TI-Nspire E-notation rule, Arithmetic vs Geometric compare,
   Arithmetic threshold worked example (u3=11, u8=31 -> d=4, u1=3, least n=18),
   Geometric telescoping & dual-root trap (r = ±1/2), Sigma term count (n-m+1) & recovery (u_n = S_n - S_{n-1}),
   SHOWPIECE Animated Dual Sequence & Convergent S∞ Asymptote Plot,
   Alternating infinite sigma (36/5 = 7.2), and Convergence Interval + Standard Form (0 < x < 1, 4 × 10⁵). */
scene('sequences', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma');

  // 1. Standard Form ('std1')
  const cStd = ibmaaCard(d.fg,
    '**[SL] STANDARD FORM:  a × 10ᵏ**\n• Strictly **1 ≤ a < 10** and integer **k ∈ ℤ**\n• Multiply/divide powers, then **re-normalise** if ab ≥ 10 or < 1\n✗  TI-Nspire display **4.2E-5** on an exam script\n✓  Write **4.2 × 10⁻⁵** to keep the accuracy mark (A1)!',
    { w: 700, size: 22.5, tab: 'SL · STANDARD FORM', tabCol: '#1D4ED8', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  // 2. Arithmetic vs Geometric Compare ('ap1')
  const cAp = ibmaaCompare(d.fg,
    { title: 'ARITHMETIC (+d)', col: '#38BDF8', body: '**Constant difference d**\n• **uₙ = u₁ + (n − 1)d**\n• **Sₙ = (n/2)(2u₁ + (n−1)d)**\n• **Sₙ = (n/2)(u₁ + uₙ)**\n• Mean rule: **2b = a + c**' },
    { title: 'GAUSS PAIRING PROOF', col: '#56D69B', body: '**Write Sₙ forwards & back:**\n• Each column sums to **u₁ + uₙ**\n• **n** identical pairs → halve!\n• Linear growth: straight line of dots with slope **+d**' },
    { w: 720 });

  // 3. Arithmetic Threshold Worked Example ('ap2')
  const apEx = ibmaaSteps(d.fg, '[SL] WORKED EXAMPLE: u₃ = 11, u₈ = 31 → Sₙ > 600', [
    ['STEP 1', '(u₁+7d) − (u₁+2d) = 20  →  **5d = 20, d = 4**'],
    ['STEP 2', 'Sub back: u₁ = 11 − 2(4)  →  **u₁ = 3**'],
    ['STEP 3', 'Sₙ = (n/2)[6 + 4(n − 1)]  =  **2n² + n > 600**'],
    ['STEP 4', 'S₁₇ = **595** (≤ 600),  S₁₈ = **666** (> 600)  →  **n = 18**'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 4. Geometric + Dual Root Trap ('gp1')
  const cGp = ibmaaCard(d.fg,
    '**[SL] GEOMETRIC SEQUENCE (× r, r ≠ 0):**\n• **uₙ = u₁ rⁿ⁻¹**  and  **b² = ac**  (three consecutive terms)\n• Telescoping **Sₙ − rSₙ** → **Sₙ = u₁(1 − rⁿ) / (1 − r)**  (r ≠ 1)\n• **DUAL-ROOT TRAP:** If **r² = 1/4**, BOTH **r = +1/2** and **r = −1/2** are valid!',
    { w: 710, size: 22.5, tab: 'SL · GEOMETRIC & ±r', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#FFE45C' });

  // 5. Sigma Notation & Recovery Identity ('sig1')
  const sigG = G(d.fg);
  E('rect', { x: -355, y: -210, width: 710, height: 420, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, sigG);
  T(sigG, 0, -162, '[SL] SIGMA TERM COUNT & UNIVERSAL RECOVERY', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(sigG, 0, -122, '∑ (k = m to n) f(k)  has  n − m + 1  terms  (inclusive!)', { size: 21, weight: 800, anchor: 'middle', fill: '#38BDF8', font: FB });

  // 8 animated tiles k = 3..10
  const tiles = [];
  for (let i = 0; i < 8; i++) {
    const tg = G(sigG), tx = -280 + i * 80;
    tr(tg, tx, -58);
    E('rect', { x: -32, y: -26, width: 64, height: 52, rx: 10, fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2.5 }, tg);
    T(tg, 0, 8, 'k=' + (3 + i), { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    tiles.push(tg);
  }
  T(sigG, 0, 12, 'k = 3 to 10  →  10 − 3 + 1 = 8 terms  (NOT 7!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Universal recovery box
  const recBox = G(sigG);
  E('rect', { x: -315, y: 42, width: 630, height: 138, rx: 14, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 3 }, recBox);
  T(recBox, 0, 78, 'UNIVERSAL RECOVERY (NOT IN FORMULA BOOKLET!)', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(recBox, 0, 122, 'u₁ = S₁     and     uₙ = Sₙ − Sₙ₋₁   (for n ≥ 2)', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(recBox, 0, 160, 'True for ANY sequence — arithmetic, geometric, or neither!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 6. SHOWPIECE: Animated Dual Sequence & Infinite Geometric Convergence Plot ('inf1')
  const plotG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, plotG);
  T(plotG, 0, -180, 'ARITHMETIC LINEAR vs GEOMETRIC CONVERGENCE (|r| < 1)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left axes: Arithmetic linear growth
  T(plotG, -180, -142, 'Arithmetic: uₙ = u₁ + (n − 1)d', { size: 18, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  E('line', { x1: -322, y1: 112, x2: -36, y2: 112, stroke: '#64748B', 'stroke-width': 2.5 }, plotG);
  E('line', { x1: -322, y1: -115, x2: -322, y2: 112, stroke: '#64748B', 'stroke-width': 2.5 }, plotG);
  const apLine = E('line', { x1: -292, y1: 80, x2: -68, y2: -88, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, plotG);
  const apDots = [];
  for (let i = 0; i < 5; i++) {
    const cx = -292 + i * 56, cy = 80 - i * 42;
    const dot = E('circle', { cx, cy, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, plotG);
    T(plotG, cx, 134, String(i + 1), { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    apDots.push(dot);
  }
  T(plotG, -140, 18, '+d each step', { size: 17, weight: 800, fill: '#56D69B' });

  // Divider
  E('line', { x1: -8, y1: -146, x2: -8, y2: 146, stroke: '#334155', 'stroke-width': 2, 'stroke-dasharray': '6 6' }, plotG);

  // Right axes: Geometric convergence (u_n bars + partial sum S_n climbing to S_inf)
  T(plotG, 175, -142, 'Geometric: |r| < 1 → S∞ = u₁/(1 − r)', { size: 18, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  E('line', { x1: 24, y1: 112, x2: 332, y2: 112, stroke: '#64748B', 'stroke-width': 2.5 }, plotG);
  E('line', { x1: 24, y1: -115, x2: 24, y2: 112, stroke: '#64748B', 'stroke-width': 2.5 }, plotG);
  const asym = E('line', { x1: 24, y1: -96, x2: 332, y2: -96, stroke: '#FF6B6B', 'stroke-width': 3, 'stroke-dasharray': '8 6' }, plotG);
  T(plotG, 326, -104, 'S∞ limit', { size: 17, weight: 800, anchor: 'end', fill: '#FF6B6B' });

  const gBars = [], gHeights = [104, 52, 26, 13, 7];
  const sPts = [[58, 8], [116, -44], [174, -70], [232, -83], [290, -90]];
  for (let i = 0; i < 5; i++) {
    const bx = 42 + i * 58, bh = gHeights[i];
    const bar = E('rect', { x: bx, y: 112 - bh, width: 32, height: bh, rx: 4, fill: 'rgba(56,189,248,0.45)', stroke: '#38BDF8', 'stroke-width': 2 }, plotG);
    T(plotG, bx + 16, 134, String(i + 1), { size: 16, weight: 700, anchor: 'middle', fill: '#94A3B8' });
    gBars.push(bar);
  }
  const sPoly = E('polyline', {
    points: sPts.map(p => p.join(',')).join(' '),
    fill: 'none', stroke: '#A78BFA', 'stroke-width': 4, 'stroke-linecap': 'round', 'stroke-linejoin': 'round',
    pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1,
  }, plotG);
  const sDots = sPts.map(([cx, cy]) => E('circle', { cx, cy, r: 6, fill: '#A78BFA', stroke: '#FFFFFF', 'stroke-width': 2 }, plotG));
  T(plotG, 210, -28, 'Partial sums Sₙ → S∞', { size: 17, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  T(plotG, 215, 72, 'Terms uₙ → 0', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Footer
  E('rect', { x: -325, y: 152, width: 650, height: 48, rx: 10, fill: 'rgba(245,183,49,0.14)', stroke: IBMAA.gold, 'stroke-width': 2 }, plotG);
  T(plotG, 0, 183, 'rⁿ → 0 iff −1 < r < 1  ·  Bouncing ball (8 m, ×3/4) & Koch snowflake!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 7. Alternating Infinite Sigma Worked Example ('inf2')
  const altSteps = ibmaaSteps(d.fg, '[SL] ALTERNATING INFINITE SIGMA: ∑(k=1..∞) 12(−2/3)ᵏ⁻¹', [
    ['k = 1', 'First term: u₁ = 12(−2/3)⁰  =  **12**'],
    ['RATIO r', 'Common ratio: **r = −2/3**'],
    ['CHECK', 'Modulus |r| = **2/3 < 1**  →  converges!'],
    ['S∞ VALUE', '12 / (1 − (−2/3)) = 12 / (5/3) = **36/5 = 7.2**'],
  ], { w: 720, stroke: IBMAA.violet });

  // 8. Convergence Interval & Standard Form ('inf3')
  const intSteps = ibmaaSteps(d.fg, '[SL] CONVERGENCE INTERVAL: u₁ = 2.4 × 10⁵, r = 2x − 1', [
    ['CONDITION', 'Require |r| < 1  →  **−1 < 2x − 1 < 1**'],
    ['SOLVE x', 'Add 1, divide by 2  →  **0 < x < 1**'],
    ['AT x = 0.7', 'r = 2(0.7) − 1 = **0.4**  (|r| < 1 valid ✓)'],
    ['STD FORM', 'S∞ = (2.4 × 10⁵) / 0.6  =  **4 × 10⁵**'],
  ], { w: 720, stroke: IBMAA.teal });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('ap1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ap2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('gp1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('sig1') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'deadpan' } } })
    .shot(at('inf1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('inf2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('inf3') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } });

  d.pop(cStd, at('std1') + 0.05, end('std1') + 0.2, 780, 375);
  d.pop(cAp, at('ap1') + 0.05, end('ap1') + 0.2, 780, 380);
  d.pop(apEx, at('ap2') + 0.05, end('ap2') + 0.2, 780, 385);
  d.pop(cGp, at('gp1') + 0.05, end('gp1') + 0.2, 785, 375);
  d.pop(sigG, at('sig1') + 0.05, end('sig1') + 0.2, 780, 380);
  d.pop(plotG, at('inf1') + 0.05, end('inf1') + 0.25, 780, 385);
  d.pop(altSteps, at('inf2') + 0.05, end('inf2') + 0.2, 780, 385);
  d.pop(intSteps, at('inf3') + 0.05, end('inf3') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('ap2') && t <= end('ap2') + 0.3) {
      const f = clamp((t - at('ap2')) / Math.max(1, end('ap2') - at('ap2')));
      apEx.step(1 + f * 4.2);
    }
    if (t >= at('sig1') && t <= end('sig1') + 0.3) {
      const f = clamp((t - at('sig1')) / Math.max(1, end('sig1') - at('sig1')));
      tiles.forEach((tg, i) => op(tg, clamp(f * 12 - i * 0.7)));
      op(recBox, easeOut(clamp((f - 0.45) / 0.25)));
    }
    if (t >= at('inf1') && t <= end('inf1') + 0.3) {
      const f = clamp((t - at('inf1')) / Math.max(1, end('inf1') - at('inf1')));
      op(apLine, clamp(f * 3));
      apDots.forEach((dot, i) => op(dot, clamp(f * 8 - i * 0.6)));
      gBars.forEach((bar, i) => op(bar, clamp((f - 0.15) * 8 - i * 0.6)));
      const sp = easeOut(clamp((f - 0.25) / 0.5));
      attr(sPoly, 'stroke-dashoffset', (1 - sp).toFixed(4));
      sDots.forEach((dot, i) => op(dot, clamp(sp * 6 - i)));
      op(asym, 0.55 + 0.45 * wave(t, 1.2));
    }
    if (t >= at('inf2') && t <= end('inf2') + 0.3) {
      const f = clamp((t - at('inf2')) / Math.max(1, end('inf2') - at('inf2')));
      altSteps.step(1 + f * 4.2);
    }
    if (t >= at('inf3')) {
      const f = clamp((t - at('inf3')) / Math.max(1, end('inf3') - at('inf3')));
      intSteps.step(1 + f * 4.2);
    }
  };
});
