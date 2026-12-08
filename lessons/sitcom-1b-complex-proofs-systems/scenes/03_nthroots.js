/* Scene 3: 1B Conjugate & nth roots [HL].
   Fundamental Theorem of Algebra & Conjugate Root Theorem, Real Quadratic Factor vs Non-Real Trap,
   Solving z^n = w with +2kpi (debunking z^3 = 8),
   SHOWPIECE Animated Regular n-gon on Complex Circle with 2pi/n spacing & centroid sum = 0,
   Worked example z^3 = -8i with live equilateral triangle diagram, and Rotate-by-e^(i2pi/n) + FFT. */
scene('nthroots', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('euler'); d.who('sigma');

  // 1. Fundamental Theorem of Algebra & Conjugate Root Theorem ('fta1')
  const cFta = ibmaaCard(d.fg,
    '**[HL] FUNDAMENTAL THEOREM & CONJUGATE ROOT THEOREM:**\n• Every degree-**n** polynomial has exactly **n** complex roots (with multiplicity).\n• If **P(z)** has **REAL COEFFICIENTS**, then **P(w) = 0 ⇒ P(w∗) = 0**!\n• Non-real roots ALWAYS occur in **conjugate pairs** **a ± bi**.\n• Every **odd-degree real polynomial** has **at least one real root**!',
    { w: 715, size: 21.5, tab: 'HL · CONJUGATE ROOT THEOREM', tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  // 2. Real Quadratic Factor vs Non-Real Trap ('quadf')
  const cQuad = ibmaaCompare(d.fg,
    { title: 'REAL COEFFICIENTS ✓', col: '#56D69B', body: '**Conjugate pair w, w∗:**\n• **(z − w)(z − w∗)**\n  = **z² − 2 Re(w) z + |w|²**\n• Always a **real quadratic factor**!\n• Divide **P(z)** by it to find remaining roots.' },
    { title: 'NON-REAL TRAP ✗', col: '#FF6B6B', body: '**Check coefficients first!**\n• **P(z) = z − (2 + i)** has root **2 + i**\n• It has **NO root 2 − i**!\n• Conjugate Root Theorem fails without **real** coefficients!' },
    { w: 725 });

  // 3. +2kpi Formula & z^3 = 8 Misconception ('nth1')
  const cNth = ibmaaCard(d.fg,
    '**[HL] SOLVING zⁿ = r e^(iθ)  (r > 0):**\n• Add **all coterminal angles + 2kπ** BEFORE dividing by **n**:\n  **zₖ = r^(1/n) e^(i(θ + 2kπ) / n)**   for **k = 0, 1, …, n − 1**\n• **TRAP:** In **ℂ**, **z³ = 8** has **THREE** roots (NOT just 2!):\n  **2**,   **2 e^(i·2π/3) = −1 + √3 i**,   **2 e^(−i·2π/3) = −1 − √3 i**!',
    { w: 715, size: 21.5, tab: 'HL · NEVER DROP +2kπ', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  // 4. SHOWPIECE: Animated Regular n-gon on Complex Circle ('poly1')
  const polyG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, polyG);
  T(polyG, 0, -182, '[HL] GEOMETRY OF nth ROOTS: REGULAR n-GON ON RADIUS r^(1/n)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Complex axes centred at (-136, -4), circle radius 106
  const cx = -136, cy = -4, R = 106;
  E('line', { x1: cx - 150, y1: cy, x2: cx + 150, y2: cy, stroke: '#94A3B8', 'stroke-width': 2 }, polyG);
  E('line', { x1: cx, y1: cy - 138, x2: cx, y2: cy + 138, stroke: '#94A3B8', 'stroke-width': 2 }, polyG);
  T(polyG, cx + 146, cy - 10, 'Re', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(polyG, cx + 8, cy - 124, 'Im', { size: 15, weight: 800, fill: '#CBD5E1' });
  E('circle', { cx, cy, r: R, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2.5, 'stroke-dasharray': '7 5' }, polyG);

  // Regular 4-gon vertices rotated by 25 deg
  const baseA = 25 * Math.PI / 180;
  const pts = [0, 1, 2, 3].map(k => {
    const a = baseA + k * Math.PI / 2;
    return [cx + R * Math.cos(a), cy - R * Math.sin(a)];
  });
  const polyShape = E('polygon', {
    points: pts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '),
    fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 3.5,
  }, polyG);
  const spokes = pts.map(([px, py]) => E('line', { x1: cx, y1: cy, x2: px, y2: py, stroke: '#F5B731', 'stroke-width': 2.2, 'stroke-dasharray': '5 4' }, polyG));

  // Angle arc 2pi/n between w0 and w1
  const ar = 46;
  const a0 = baseA, a1 = baseA + Math.PI / 2;
  const stepArc = E('path', {
    d: `M ${(cx + ar * Math.cos(a0)).toFixed(1)} ${(cy - ar * Math.sin(a0)).toFixed(1)} A ${ar} ${ar} 0 0 0 ${(cx + ar * Math.cos(a1)).toFixed(1)} ${(cy - ar * Math.sin(a1)).toFixed(1)}`,
    fill: 'none', stroke: '#FF6B6B', 'stroke-width': 3.5,
  }, polyG);
  T(polyG, cx + 10, cy - 52, '2π/n', { size: 16, weight: 800, fill: '#FF6B6B' });

  const rootLabels = ['w₀ (θ/n)', 'w₁', 'w₂', 'w₃'];
  const lblOff = [[12, -16], [-28, -14], [-34, 18], [16, 18]];
  const rootDots = pts.map(([px, py], i) => {
    const rg = G(polyG);
    E('circle', { cx: px, cy: py, r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, rg);
    T(rg, px + lblOff[i][0], py + lblOff[i][1], rootLabels[i], { size: 15.5, weight: 800, fill: '#FFFFFF' });
    return rg;
  });

  // Glowing centroid at origin
  const centHalo = E('circle', { cx, cy, r: 16, fill: glow('#56D69B') }, polyG);
  E('circle', { cx, cy, r: 5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 1.5 }, polyG);

  // Right summary panel
  E('rect', { x: 86, y: -140, width: 248, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, polyG);
  T(polyG, 210, -106, 'nth ROOTS OF w', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const bullets = [
    ['• Radius:', 'r^(1/n)', '#FFFFFF'],
    ['• First angle:', 'θ / n', '#FFFFFF'],
    ['• Spacing:', '2π / n', '#FF6B6B'],
    ['• Shape:', 'regular n-gon', '#7DD3FC'],
    ['• Sum:', 'Σ wₖ = 0 !', '#56D69B'],
  ];
  bullets.forEach(([k, v, col], i) => {
    const yy = -66 + i * 38;
    T(polyG, 102, yy, k, { size: 16.5, weight: 700, fill: '#CBD5E1', font: FB });
    T(polyG, 320, yy, v, { size: 17.5, weight: 800, anchor: 'end', fill: col });
  });
  T(polyG, 210, 118, 'k = 0, 1, …, n − 1', { size: 16, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Footer
  E('rect', { x: -325, y: 152, width: 650, height: 48, rx: 10, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, polyG);
  T(polyG, 0, 183, 'Coeff of zⁿ⁻¹ in zⁿ − w = 0 is 0  ⇒  centroid is ALWAYS the origin O!', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 5. Worked Example: z^3 = -8i with live Equilateral Triangle ('ex3r')
  const ex3G = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.emerald, 'stroke-width': 4 }, ex3G);
  T(ex3G, 0, -180, '[HL] WORKED EXAMPLE: SOLVE z³ = −8i  (arg ∈ (−π, π])', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left steps
  const exRows = [
    ['SETUP', '−8i = 8 e^(i(−π/2 + 2kπ))'],
    ['CUBE ROOT', 'zₖ = 2 e^(i(−π/6 + 2kπ/3))'],
    ['k = 0', 'z₀ = 2 e^(−iπ/6) = **√3 − i**'],
    ['k = 1', 'z₁ = 2 e^(iπ/2) = **2i**'],
    ['k = 2', '7π/6 − 2π → −5π/6: **−√3 − i**'],
  ];
  const exRowEls = exRows.map(([tag, txt], i) => {
    const rg = G(ex3G); tr(rg, 0, -132 + i * 64);
    E('rect', { x: -332, y: -22, width: 112, height: 42, rx: 9, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2 }, rg);
    T(rg, -276, 6, tag, { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    T(rg, -206, 6, txt, { size: 18, weight: 700, fill: '#FFFFFF', boldFill: '#56D69B', font: FB });
    return rg;
  });

  // Right equilateral triangle on circle radius 84 centred at (218, -10)
  const tx = 218, ty = -10, tR = 84;
  E('line', { x1: tx - 108, y1: ty, x2: tx + 108, y2: ty, stroke: '#64748B', 'stroke-width': 1.8 }, ex3G);
  E('line', { x1: tx, y1: ty - 108, x2: tx, y2: ty + 108, stroke: '#64748B', 'stroke-width': 1.8 }, ex3G);
  E('circle', { cx: tx, cy: ty, r: tR, fill: 'none', stroke: '#38BDF8', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, ex3G);
  const tAngles = [-Math.PI / 6, Math.PI / 2, -5 * Math.PI / 6];
  const tPts = tAngles.map(a => [tx + tR * Math.cos(a), ty - tR * Math.sin(a)]);
  const triPoly = E('polygon', { points: tPts.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' '), fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 3 }, ex3G);
  const tLbls = ['z₀', 'z₁ = 2i', 'z₂'];
  const tOff = [[18, 12], [0, -14], [-22, 12]];
  const tDots = tPts.map(([px, py], i) => {
    const g_ = G(ex3G);
    E('circle', { cx: px, cy: py, r: 7, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, g_);
    T(g_, px + tOff[i][0], py + tOff[i][1], tLbls[i], { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C' });
    return g_;
  });
  T(ex3G, tx, 120, 'Sum: (√3−i)+2i+(−√3−i) = 0!', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // Footer
  E('rect', { x: -332, y: 154, width: 664, height: 46, rx: 10, fill: 'rgba(245,183,49,0.14)', stroke: IBMAA.gold, 'stroke-width': 2 }, ex3G);
  T(ex3G, 0, 184, 'Always shift angles outside (−π, π] by ±2π:  7π/6 − 2π = −5π/6!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 6. Speed Tip & Real-World FFT ('fft1')
  const cFft = ibmaaCard(d.fg,
    '**[HL] ROTATION SHORTCUT & FAST FOURIER TRANSFORM:**\n• **Exam speed tip:** Once you know ONE root **w₀** of **zⁿ = c**, multiply successively by **e^(i·2π/n)** (rotate by **2π/n**) for all remaining roots!\n• **Real world (FFT):** MP3 audio, 5G OFDM wireless, and MRI scans decompose signals using **nth roots of unity** **e^(i·2πk/n)** around the unit circle!',
    { w: 715, size: 21.5, tab: 'HL · SHORTCUT & FFT', tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#56D69B' });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('quadf') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('nth1') - 0.05, { conf: 'euler', cast: { euler: { x: 245, y: 440, s: 1.0, mood: 'annoyed' } } })
    .shot(at('poly1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('ex3r') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('fft1') - 0.05, { set: 'room', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'smug' } } });

  d.pop(cFta, at('fta1') + 0.05, end('fta1') + 0.2, 780, 375);
  d.pop(cQuad, at('quadf') + 0.05, end('quadf') + 0.2, 780, 380);
  d.pop(cNth, at('nth1') + 0.05, end('nth1') + 0.2, 785, 375);
  d.pop(polyG, at('poly1') + 0.05, end('poly1') + 0.25, 780, 385);
  d.pop(ex3G, at('ex3r') + 0.05, end('ex3r') + 0.25, 780, 385);
  d.pop(cFft, at('fft1') + 0.05, end('fft1') + 0.3, 780, 375);

  return t => {
    d.upd(t);
    if (t >= at('poly1') && t <= end('poly1') + 0.3) {
      const f = clamp((t - at('poly1')) / Math.max(1, end('poly1') - at('poly1')));
      rootDots.forEach((rg, i) => op(rg, clamp(f * 7 - i * 0.85)));
      spokes.forEach((sp, i) => op(sp, clamp(f * 7 - i * 0.85)));
      op(polyShape, easeOut(clamp((f - 0.35) * 3)));
      op(stepArc, clamp((f - 0.2) * 3));
      const pulse = 0.85 + 0.3 * wave(t, 1.3);
      tr(centHalo, 0, 0, 1);
      attr(centHalo, 'r', 16 * pulse);
    }
    if (t >= at('ex3r') && t <= end('ex3r') + 0.3) {
      const f = clamp((t - at('ex3r')) / Math.max(1, end('ex3r') - at('ex3r')));
      exRowEls.forEach((rg, i) => op(rg, clamp(f * 8 - i * 0.9)));
      tDots.forEach((g_, i) => op(g_, clamp((f - 0.25) * 6 - i * 0.7)));
      op(triPoly, easeOut(clamp((f - 0.55) * 3)));
    }
  };
});
