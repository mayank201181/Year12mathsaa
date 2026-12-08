/* Scene 5: 4 Normal & inverse normal [SL].
   Normal N(mu, sigma^2) variance trap,
   SHOWPIECE Animated Normal Bell Curve with 68.3-95.4-99.7% Empirical Bands & Maya Z-Score Ruler,
   TI-Nspire normCdf / invNorm left-tail & central 90% rule,
   Unknown mu/sigma standardisation gate, Simultaneous Inverse Normal worked example (mu=52, sigma=12),
   and Nested Normal-into-Binomial precision rule. */
scene('normal', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('euler'); d.who('norm');

  // 1. Normal Notation Trap ('not1')
  const cNot = ibmaaCard(d.fg,
    '**[SL] NORMAL MODEL:  X ~ N(μ, σ²)**\n• Second entry is **VARIANCE σ²**, while GDC asks for **SD σ**!\n• **X ~ N(50, 16)**  →  **σ² = 16**  →  enter **σ = √16 = 4** (NEVER 16!)\n• Symmetric about **μ** (**mean = median = mode**); inflections at **μ ± σ**!',
    { w: 710, size: 22, tab: 'SL · VARIANCE TRAP', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated Normal Bell Curve + Empirical Bands + Maya Z-Score Ruler ('bell1')
  const bellG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, bellG);
  T(bellG, 0, -184, '[SL] NORMAL BELL CURVE (68.3–95.4–99.7%) & Z-SCORES', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Map z in [-3.3, 3.3] -> x in [-300, 300], baseline y = 26, peak height = 144 (clean gap under top band label)
  const zx = z => z * 90;
  const zy = z => 26 - 144 * Math.exp(-0.5 * z * z);
  const bandPath = (z1, z2) => {
    let dStr = `M${zx(z1).toFixed(1)},26 `;
    for (let i = 0; i <= 30; i++) {
      const z = lerp(z1, z2, i / 30);
      dStr += `L${zx(z).toFixed(1)},${zy(z).toFixed(1)} `;
    }
    return dStr + `L${zx(z2).toFixed(1)},26 Z`;
  };
  let curveD = '';
  for (let i = 0; i <= 80; i++) {
    const z = lerp(-3.3, 3.3, i / 80);
    curveD += (i ? 'L' : 'M') + `${zx(z).toFixed(1)},${zy(z).toFixed(1)} `;
  }

  const b3 = E('path', { d: bandPath(-3, 3), fill: 'rgba(96,165,250,0.14)' }, bellG);
  const b2 = E('path', { d: bandPath(-2, 2), fill: 'rgba(96,165,250,0.22)' }, bellG);
  const b1 = E('path', { d: bandPath(-1, 1), fill: 'rgba(56,189,248,0.34)' }, bellG);
  const curveP = E('path', { d: curveD, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3.5, pathLength: 1, 'stroke-dasharray': '1 1', 'stroke-dashoffset': 1 }, bellG);
  E('line', { x1: -312, y1: 26, x2: 312, y2: 26, stroke: '#94A3B8', 'stroke-width': 2.5 }, bellG);
  E('line', { x1: 0, y1: -120, x2: 0, y2: 26, stroke: '#FFE45C', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, bellG);
  [-2, -1, 1, 2].forEach(z => E('line', { x1: zx(z), y1: zy(z), x2: zx(z), y2: 26, stroke: '#60A5FA', 'stroke-width': 1.5, 'stroke-dasharray': '3 3' }, bellG));

  // Labels on x-axis
  [[-3, '−3σ'], [-2, '−2σ'], [-1, '−1σ'], [0, 'μ'], [1, '+1σ'], [2, '+2σ'], [3, '+3σ']].forEach(([z, lb]) => {
    T(bellG, zx(z), 48, lb, { size: 15.5, weight: 800, anchor: 'middle', fill: z === 0 ? '#FFE45C' : '#CBD5E1' });
  });
  T(bellG, 0, -40, '68.3%', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(bellG, 0, -148, '±2σ: 95.4%  ·  ±3σ: 99.7%', { size: 17, weight: 800, anchor: 'middle', fill: '#7DD3FC' });

  // Maya's Z-score pins: Chemistry z=+1.0, Physics z=+1.5 (well clear of bell curve)
  const pinChem = G(bellG), pinPhys = G(bellG);
  E('circle', { cx: zx(1.0), cy: zy(1.0), r: 8, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2 }, pinChem);
  T(pinChem, zx(1.0) + 18, zy(1.0) - 16, 'Chem z=+1.0', { size: 16, weight: 800, fill: '#FDA4AF' });
  E('circle', { cx: zx(1.5), cy: zy(1.5), r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, pinPhys);
  T(pinPhys, zx(1.5) + 18, zy(1.5) - 6, 'Phys z=+1.5!', { size: 16.5, weight: 800, fill: '#56D69B' });

  // Bottom Maya comparison strip
  const mayaBox = G(bellG);
  E('rect', { x: -325, y: 66, width: 650, height: 136, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: IBMAA.gold, 'stroke-width': 2 }, mayaBox);
  T(mayaBox, 0, 96, 'Z = (X − μ) / σ ~ N(0, 1)  —  UNIVERSAL BENCHMARK', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(mayaBox, -300, 132, '• Physics 74 (μ=62, σ=8):   z = (74−62)/8 = +1.5   (top 6.7% ★)', { size: 17.5, weight: 800, fill: '#56D69B', font: FB });
  T(mayaBox, -300, 164, '• Chemistry 82 (μ=70, σ=12): z = (82−70)/12 = +1.0  (top 15.9%)', { size: 17.5, weight: 700, fill: '#FDA4AF', font: FB });
  T(mayaBox, 0, 192, 'Same +12 mark gap — Physics sits 0.5σ higher relative to peers!', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. TI-Nspire normCdf & invNorm Left-Tail Rule ('gdc2')
  const tailG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, tailG);
  T(tailG, 0, -172, '[SL] TI-NSPIRE CX: normCdf & invNorm LEFT-TAIL RULE', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Small bell with left area 1-q vs right tail q
  const tz = z => z * 72, ty = z => -22 - 110 * Math.exp(-0.5 * z * z);
  const tBand = (z1, z2) => {
    let s = `M${tz(z1).toFixed(1)},-22 `;
    for (let i = 0; i <= 24; i++) { const z = lerp(z1, z2, i / 24); s += `L${tz(z).toFixed(1)},${ty(z).toFixed(1)} `; }
    return s + `L${tz(z2).toFixed(1)},-22 Z`;
  };
  let tCur = '';
  for (let i = 0; i <= 60; i++) { const z = lerp(-3.1, 3.1, i / 60); tCur += (i ? 'L' : 'M') + `${tz(z).toFixed(1)},${ty(z).toFixed(1)} `; }
  E('path', { d: tBand(-3.1, 1.25), fill: 'rgba(34,197,94,0.3)' }, tailG);
  E('path', { d: tBand(1.25, 3.1), fill: 'rgba(239,68,68,0.42)' }, tailG);
  E('path', { d: tCur, fill: 'none', stroke: '#FFFFFF', 'stroke-width': 3 }, tailG);
  E('line', { x1: -240, y1: -22, x2: 240, y2: -22, stroke: '#94A3B8', 'stroke-width': 2 }, tailG);
  E('line', { x1: tz(1.25), y1: ty(1.25), x2: tz(1.25), y2: -22, stroke: '#FFE45C', 'stroke-width': 3 }, tailG);
  T(tailG, -20, -64, 'ENTER 1 − q', { size: 20, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 122, y1: -34, x2: 186, y2: -74, stroke: '#FCA5A5', 'stroke-width': 2 }, tailG);
  T(tailG, 212, -80, 'Right tail q', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  T(tailG, tz(1.25), 0, 'a', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  E('rect', { x: -325, y: 20, width: 650, height: 172, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#38BDF8', 'stroke-width': 2 }, tailG);
  T(tailG, -304, 54, '• Probability:  normCdf(lower, upper, μ, σ)  (use −∞ or ∞ for tails)', { size: 17, weight: 700, fill: '#FFFFFF', font: FB });
  T(tailG, -304, 92, '• Reverse:  invNorm(LEFT area, μ, σ)  →  if P(X > a) = q, enter 1 − q!', { size: 17, weight: 800, fill: '#56D69B', font: FB });
  T(tailG, -304, 130, '• Central 90%:  5% in EACH tail  →  left area = 0.95  →  z ≈ 1.645', { size: 17, weight: 700, fill: '#FFE45C', font: FB });
  T(tailG, -304, 168, '• Always sketch & shade a 3-second bell curve first!', { size: 17, weight: 700, fill: '#CBD5E1', font: FB });

  // 4. Unknown mu or sigma Gate ('stdz')
  const cStdz = ibmaaCard(d.fg,
    '**[SL] FINDING UNKNOWN μ OR σ:**\n✗  You CANNOT enter an unknown μ or σ into **invNorm**!\n✓  Standardise FIRST to **Z ~ N(0, 1)**:\n   1. Compute **z = invNorm(left area, 0, 1)**\n   2. Solve **(x − μ) / σ = z** (linear or simultaneous equations)!',
    { w: 710, size: 22, tab: 'SL · STANDARDISE FIRST', tabCol: '#B91C1C', stroke: IBMAA.gold, boldFill: '#FFE45C' });

  // 5. Simultaneous Inverse Normal Worked Example ('sim1')
  const simSteps = ibmaaSteps(d.fg, '[SL] FIND μ & σ: P(X<40)=0.15866, P(X>76)=0.02275', [
    ['EQ 1 (z=−1)', '(40 − μ)/σ = −1  →  **40 − μ = −σ**'],
    ['EQ 2 (z=+2)', 'Left area 0.97725 →  **76 − μ = 2σ**'],
    ['SUBTRACT', '(76 − μ) − (40 − μ) = 3σ  →  **36 = 3σ**'],
    ['SOLVE', '**σ = 12**   and   **μ = 40 + 12 = 52** ✓'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 6. Nested Normal into Binomial ('nest1')
  const cNest = ibmaaCard(d.fg,
    '**[SL] EXAM FAVOURITE — NESTED NORMAL → BINOMIAL:**\n• Part (a): Find single-item Normal probability **p = P(X > c)**\n• **STORE FULL PRECISION** on TI-Nspire (**p :=**)\n• Part (b): Plug unrounded **p** into **Y ~ B(n, p)**!\n✗  Rounding **p** to 3 s.f. early destroys your final 3 s.f. accuracy!',
    { w: 710, size: 21.5, tab: 'SL · STORE FULL p:=', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  d.shot(0, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'annoyed' } } })
    .shot(at('bell1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('gdc2') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('stdz') - 0.05, { conf: 'isha', cast: { isha: { x: 245, y: 455, s: 1.0, mood: 'shock' } } })
    .shot(at('sim1') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('nest1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(cNot, at('not1') + 0.05, end('not1') + 0.2, 780, 380);
  d.pop(bellG, at('bell1') + 0.05, end('bell1') + 0.25, 780, 385);
  d.pop(tailG, at('gdc2') + 0.05, end('gdc2') + 0.2, 780, 380);
  d.pop(cStdz, at('stdz') + 0.05, end('stdz') + 0.2, 785, 380);
  d.pop(simSteps, at('sim1') + 0.05, end('sim1') + 0.2, 780, 385);
  d.pop(cNest, at('nest1') + 0.05, end('nest1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('bell1') && t <= end('bell1') + 0.3) {
      const f = clamp((t - at('bell1')) / Math.max(1, end('bell1') - at('bell1')));
      const cp = easeOut(clamp(f * 3));
      attr(curveP, 'stroke-dashoffset', (1 - cp).toFixed(4));
      op(b1, clamp((f - 0.12) * 5));
      op(b2, clamp((f - 0.24) * 5));
      op(b3, clamp((f - 0.36) * 5));
      op(pinChem, clamp((f - 0.5) * 5));
      op(pinPhys, clamp((f - 0.62) * 5));
      op(mayaBox, clamp((f - 0.45) * 4));
    }
    if (t >= at('sim1') && t <= end('sim1') + 0.3) {
      const f = clamp((t - at('sim1')) / Math.max(1, end('sim1') - at('sim1')));
      simSteps.step(1 + f * 4.2);
    }
  };
});
