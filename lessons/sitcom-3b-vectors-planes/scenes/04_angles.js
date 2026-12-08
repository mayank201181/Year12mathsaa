/* Scene 4: 3B Angles & 3 planes [HL].
   Line-plane intersection 3 cases,
   SHOWPIECE 1: Animated Translucent 3D Plane & Laser Angle Trap (theta = 70° vs alpha = 20°, sin alpha!),
   Mnemonic "Same-Kind = COSINE; Line-to-Plane = SINE", Worked Example 4A (I(3,-1,4), 38.2°),
   Plane-plane dihedral angle & n1 x n2 (+ GDC rref), Worked Example 4B (r=(2,1,0)+λ(1,-3,-5), 80.4°),
   SHOWPIECE 2a & 2b: Animated 3-Plane Configurations Gallery (Unique corner / Sheaf / Coincident vs Prism / Parallel). */
scene('angles', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. Line-Plane Intersection ('lpint')
  const lpSteps = ibmaaSteps(d.fg, '[HL] LINE–PLANE INTERSECTION: SUB (x,y,z) INTO Π', [
    ['STEP 1', 'Write L as **x = a₁+λb₁, y = a₂+λb₂, z = a₃+λb₃**'],
    ['PIERCES', 'Unique **λ** (b · n ≠ 0) → **1 intersection point**'],
    ['PARALLEL', '**0λ = k ≠ 0** (b · n = 0, A ∉ Π) → **no solution**'],
    ['INSIDE Π', '**0λ = 0** (b · n = 0, A ∈ Π) → **L lies in Π**'],
  ], { w: 725, stroke: IBMAA.accent });

  // 2. SHOWPIECE 1: Animated Translucent 3D Plane & Laser Angle Trap ('trap')
  const trG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, trG);
  T(trG, 0, -182, '[HL] LASER–MIRROR TRAP: α = 90° − θ  →  SIN α = COS θ!', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Translucent plane Π
  E('polygon', { points: '-315,105 175,105 315,2 -175,2', fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 2.5 }, trG);
  T(trG, -206, 42, 'Mirror Π', { size: 18, weight: 800, fill: '#7DD3FC' });

  // Intersection point I(-105, 58) & dashed projection IF to (175, 58)
  const projIF = E('line', { x1: -105, y1: 58, x2: 175, y2: 58, stroke: '#94A3B8', 'stroke-width': 2.8, 'stroke-dasharray': '7 5' }, trG);
  E('circle', { cx: -105, cy: 58, r: 6, fill: '#FFFFFF' }, trG);
  T(trG, -124, 82, 'I', { size: 19, weight: 800, fill: '#FFFFFF' });

  // Red Normal n up from (-105, 58) to (-105, -128)
  const normN = arrow(trG, -105, 58, -105, -128, { color: '#FF6B6B', width: 5, head: 14 });
  T(trG, -126, -108, 'Normal n', { size: 18, weight: 800, anchor: 'end', fill: '#FCA5A5' });
  E('rect', { x: -105, y: 38, width: 20, height: 20, fill: 'none', stroke: '#FF6B6B', 'stroke-width': 2.2 }, trG);

  // Laser L from below through I(-105, 58) up-right to (185, -48) (roughly 20° above horizontal!)
  E('line', { x1: -195, y1: 91, x2: -105, y2: 58, stroke: '#60A5FA', 'stroke-width': 3, 'stroke-dasharray': '6 4' }, trG);
  const laserB = arrow(trG, -105, 58, 195, -51, { color: '#60A5FA', width: 5, head: 15 });
  T(trG, 165, -70, 'Laser dir b', { size: 19, weight: 800, fill: '#93C5FD' });

  // Perpendicular drop PF from (155, -36) to F(155, 58)
  const dropPF = E('line', { x1: 155, y1: -36, x2: 155, y2: 58, stroke: '#56D69B', 'stroke-width': 3, 'stroke-dasharray': '5 4' }, trG);
  E('rect', { x: 139, y: 42, width: 16, height: 16, fill: 'none', stroke: '#56D69B', 'stroke-width': 2 }, trG);

  // Red theta = 70° arc (between normal up and laser)
  const arcTh = E('path', { d: 'M-105,-14 A72,72 0 0,1 -37,33', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 4 }, trG);
  const lblTh = T(trG, -64, -22, 'θ = 70° (normal!)', { size: 17, weight: 800, fill: '#FCA5A5' });

  // Glowing amber alpha = 20° arc (between laser and horizontal projection)
  const arcAl = E('path', { d: 'M5,18 A116,116 0 0,1 11,58', fill: 'none', stroke: '#FFE45C', 'stroke-width': 5 }, trG);
  const lblAl = T(trG, 24, 46, 'α = 20° ✓', { size: 20, weight: 800, fill: '#FFE45C' });

  // Bottom formula bar
  E('rect', { x: -322, y: 138, width: 644, height: 60, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, trG);
  T(trG, 0, 175, 'sin α = |b · n| / (|b| |n|)   →   α = arcsin( |b · n| / (|b||n|) )', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 3. Mnemonic Comparison ('hook')
  const cHook = ibmaaCompare(d.fg,
    { title: 'SAME-KIND = COSINE', col: '#38BDF8', body: '• **Line–Line** (dir vs dir):\n  **cos θ = |b₁ · b₂| / (|b₁||b₂|)**\n• **Plane–Plane** (n₁ vs n₂):\n  **cos φ = |n₁ · n₂| / (|n₁||n₂|)**\nUse **arccos** + **| · |** for acute!' },
    { title: 'LINE–PLANE = SINE', col: '#FFE45C', body: '• **Line–Plane** (dir vs normal):\n  **sin α = |b · n| / (|b||n|)**\n• Mixes direction + normal → **arcsin**!\n• Always check **degrees vs radians**!' },
    { w: 725 });

  // 4. Worked Example 4A ('exlp')
  const ex4a = ibmaaSteps(d.fg, '[HL] L:(1,0,2)+λ(2,−1,2)  &  Π: 2x + 3y + 6z = 27', [
    ['SUB IN', '2(1+2λ) + 3(−λ) + 6(2+2λ) = 27 → **13λ = 13**'],
    ['POINT I', '**λ = 1**  →  **I(3, −1, 4)**  (check: 6−3+24 = 27 ✓)'],
    ['DOT/NORM', 'b·n = 4−3+12 = **13** · |b| = **3** · |n| = **7**'],
    ['ANGLE α', '**sin α = 13 / 21**  →  **α ≈ 38.2°** (0.668 rad)'],
  ], { w: 725, stroke: IBMAA.gold });

  // 5. Plane-Plane Dihedral Angle & Intersection Line ('pp')
  const cPp = ibmaaCard(d.fg,
    '**[HL] TWO PLANES Π₁ & Π₂ — ANGLE & INTERSECTION:**\n• **Dihedral angle φ:** rotating Π rotates **n** equally → **cos φ = |n₁ · n₂| / (|n₁||n₂|)**\n• **Intersection line direction:** lies in both planes → **b = n₁ × n₂**!\n• Find 1 point by setting **z = 0** (or Paper 2 TI-Nspire **rref** on 2×4 matrix!)',
    { w: 710, size: 21.5, tab: 'HL · TWO PLANES', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  // 6. Worked Example 4B ('expp')
  const ex4b = ibmaaSteps(d.fg, '[HL] Π₁: x+2y−z = 4  &  Π₂: 2x−y+z = 3', [
    ['DIR b', 'n₁ × n₂ = **(1, −3, −5)**  (both dots = 0 ✓)'],
    ['SET z=0', 'x + 2y = 4, 2x − y = 3 → 5x = 10 → **(2, 1, 0)**'],
    ['LINE L', '**r = (2, 1, 0) + λ(1, −3, −5)**'],
    ['DIHEDRAL', 'n₁·n₂ = −1, |n₁|=|n₂|=√6 → **cos φ = 1/6 → 80.4°**'],
  ], { w: 725, stroke: IBMAA.emerald });

  // 7. SHOWPIECE 2a: Consistent 3-Plane Configurations Gallery ('three1')
  const th1G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.emerald, 'stroke-width': 4 }, th1G);
  T(th1G, 0, -182, '[HL] 3 PLANES (CONSISTENT): UNIQUE POINT · SHEAF · COINCIDENT', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel 1: Unique Point (Corner of a room)
  const pUniq = G(th1G); tr(pUniq, -215, 6);
  E('rect', { x: -112, y: -145, width: 224, height: 292, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pUniq);
  T(pUniq, 0, -112, '1. UNIQUE POINT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  // 3 corner walls meeting at (0, 8)
  E('polygon', { points: '0,8 -74,-34 -74,-88 0,-46', fill: 'rgba(56,189,248,0.32)', stroke: '#38BDF8', 'stroke-width': 2 }, pUniq);
  E('polygon', { points: '0,8 74,-34 74,-88 0,-46', fill: 'rgba(167,139,250,0.32)', stroke: '#A78BFA', 'stroke-width': 2 }, pUniq);
  E('polygon', { points: '0,8 -74,44 0,72 74,44', fill: 'rgba(34,197,94,0.32)', stroke: '#56D69B', 'stroke-width': 2 }, pUniq);
  E('circle', { cx: 0, cy: 8, r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, pUniq);
  T(pUniq, 0, 102, 'det(A) ≠ 0', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pUniq, 0, 128, 'Corner of a room', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel 2: Sheaf of Planes (Open book spine)
  const pSheaf = G(th1G); tr(pSheaf, 0, 6);
  E('rect', { x: -102, y: -145, width: 204, height: 292, rx: 14, fill: 'rgba(34,197,94,0.1)', stroke: '#56D69B', 'stroke-width': 2.5 }, pSheaf);
  T(pSheaf, 0, -112, '2. SHEAF (∞)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  // Spine + 3 book leaves
  E('polygon', { points: '0,-68 -74,-44 -74,38 0,54', fill: 'rgba(56,189,248,0.3)', stroke: '#38BDF8', 'stroke-width': 2 }, pSheaf);
  E('polygon', { points: '0,-68 74,-44 74,38 0,54', fill: 'rgba(167,139,250,0.3)', stroke: '#A78BFA', 'stroke-width': 2 }, pSheaf);
  E('polygon', { points: '0,-68 38,-82 38,8 0,54', fill: 'rgba(34,197,94,0.34)', stroke: '#56D69B', 'stroke-width': 2 }, pSheaf);
  E('line', { x1: 0, y1: -78, x2: 0, y2: 66, stroke: '#FFE45C', 'stroke-width': 4.5 }, pSheaf);
  T(pSheaf, 0, 102, '[0 0 0 | 0]', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pSheaf, 0, 128, 'Open book (1 line)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel 3: Coincident Planes
  const pCoin = G(th1G); tr(pCoin, 215, 6);
  E('rect', { x: -112, y: -145, width: 224, height: 292, rx: 14, fill: 'rgba(245,183,49,0.1)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, pCoin);
  T(pCoin, 0, -112, '3. COINCIDENT', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('polygon', { points: '-72,22 44,22 76,-34 -40,-34', fill: 'rgba(245,183,49,0.28)', stroke: '#FFE45C', 'stroke-width': 2.5 }, pCoin);
  E('polygon', { points: '-66,28 50,28 82,-28 -34,-28', fill: 'rgba(56,189,248,0.2)', stroke: '#38BDF8', 'stroke-width': 2 }, pCoin);
  T(pCoin, 0, 102, 'Scalar multiples', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pCoin, 0, 128, '2 free parameters', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  T(th1G, 0, 188, 'det(A) ≠ 0 → 1 unique point  ·  det(A) = 0 & consistent → sheaf or coincident!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 8. SHOWPIECE 2b: Inconsistent 3-Plane Configurations Gallery ('three2')
  const th2G = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.rose, 'stroke-width': 4 }, th2G);
  T(th2G, 0, -182, '[HL] 3 PLANES (NO SOLUTION: [0 0 0 | k], k ≠ 0)', { size: 19.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left: Triangular Prism
  const pPrism = G(th2G); tr(pPrism, -162, -6);
  E('rect', { x: -152, y: -135, width: 304, height: 274, rx: 14, fill: 'rgba(240,106,138,0.12)', stroke: IBMAA.rose, 'stroke-width': 2.5 }, pPrism);
  T(pPrism, 0, -102, 'TRIANGULAR PRISM', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  // 3D Triangular prism
  E('polygon', { points: '-84,22 -24,-54 36,22', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2.5 }, pPrism);
  E('polygon', { points: '-36,-2 24,-78 84,-2', fill: 'rgba(167,139,250,0.2)', stroke: '#A78BFA', 'stroke-width': 2 }, pPrism);
  [[-84, 22, -36, -2], [-24, -54, 24, -78], [36, 22, 84, -2]].forEach(([x1, y1, x2, y2]) => {
    E('line', { x1, y1, x2, y2, stroke: '#FFE45C', 'stroke-width': 3.5 }, pPrism);
  });
  T(pPrism, 0, 66, 'NO two normals parallel!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pPrism, 0, 96, '3 parallel distinct lines', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pPrism, 0, 120, '(never share 1 common point)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Right: Parallel Planes
  const pPar = G(th2G); tr(pPar, 162, -6);
  E('rect', { x: -152, y: -135, width: 304, height: 274, rx: 14, fill: 'rgba(167,139,250,0.12)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, pPar);
  T(pPar, 0, -102, 'PARALLEL PLANES', { size: 19, weight: 800, anchor: 'middle', fill: '#DDD6FE' });
  [-48, -10, 28].forEach((yy, idx) => {
    const col = idx === 2 ? '#56D69B' : '#38BDF8';
    E('polygon', { points: `-92,${yy + 18} 38,${yy + 18} 92,${yy - 16} -38,${yy - 16}`, fill: 'rgba(56,189,248,0.2)', stroke: col, 'stroke-width': 2.2 }, pPar);
  });
  T(pPar, 0, 66, '2 or 3 normals PROPORTIONAL!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pPar, 0, 96, 'Check pairwise nᵢ = k nⱼ', { size: 16.5, weight: 700, anchor: 'middle', fill: '#E2E8F0', font: FB });
  T(pPar, 0, 120, '(distinct parallel sheets)', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  E('rect', { x: -322, y: 150, width: 644, height: 50, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, th2G);
  T(th2G, 0, 182, 'NEVER stop at det(A) = 0 — row-reduce AND check pairwise normals!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('trap') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('hook') - 0.05, { conf: 'sigma', cast: { sigma: { x: 240, y: 440, s: 0.98, mood: 'smug' } } })
    .shot(at('exlp') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pp') - 0.05, { conf: 'euler', cast: { euler: { x: 240, y: 440, s: 0.98, mood: 'happy' } } })
    .shot(at('expp') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('three1') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('three2') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } });

  d.pop(lpSteps, at('lpint') + 0.05, end('lpint') + 0.2, 780, 385);
  d.pop(trG, at('trap') + 0.05, end('trap') + 0.25, 780, 385);
  d.pop(cHook, at('hook') + 0.05, end('hook') + 0.2, 785, 380);
  d.pop(ex4a, at('exlp') + 0.05, end('exlp') + 0.2, 780, 385);
  d.pop(cPp, at('pp') + 0.05, end('pp') + 0.2, 785, 375);
  d.pop(ex4b, at('expp') + 0.05, end('expp') + 0.2, 780, 385);
  d.pop(th1G, at('three1') + 0.05, end('three1') + 0.2, 780, 385);
  d.pop(th2G, at('three2') + 0.05, end('three2') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('lpint') && t <= end('lpint') + 0.3) {
      lpSteps.step(1 + clamp((t - at('lpint')) / Math.max(1, end('lpint') - at('lpint'))) * 4.2);
    }
    if (t >= at('trap') && t <= end('trap') + 0.3) {
      const f = clamp((t - at('trap')) / Math.max(1, end('trap') - at('trap')));
      normN.set(easeOut(clamp(f * 3.5)));
      laserB.set(easeOut(clamp((f - 0.1) * 3.5)));
      op(projIF, clamp((f - 0.2) * 4)); op(dropPF, clamp((f - 0.25) * 4));
      op(arcTh, clamp((f - 0.3) * 4)); op(lblTh, clamp((f - 0.3) * 4));
      const pa = clamp((f - 0.52) * 4);
      op(arcAl, pa); op(lblAl, pa);
    }
    if (t >= at('exlp') && t <= end('exlp') + 0.3) {
      ex4a.step(1 + clamp((t - at('exlp')) / Math.max(1, end('exlp') - at('exlp'))) * 4.2);
    }
    if (t >= at('expp') && t <= end('expp') + 0.3) {
      ex4b.step(1 + clamp((t - at('expp')) / Math.max(1, end('expp') - at('expp'))) * 4.2);
    }
    if (t >= at('three1') && t <= end('three1') + 0.3) {
      const f = clamp((t - at('three1')) / Math.max(1, end('three1') - at('three1')));
      op(pUniq, clamp(f * 4)); op(pSheaf, clamp((f - 0.25) * 4)); op(pCoin, clamp((f - 0.55) * 4));
    }
    if (t >= at('three2')) {
      const f = clamp((t - at('three2')) / Math.max(1, end('three2') - at('three2')));
      op(pPrism, clamp(f * 4)); op(pPar, clamp((f - 0.32) * 4));
    }
  };
});
