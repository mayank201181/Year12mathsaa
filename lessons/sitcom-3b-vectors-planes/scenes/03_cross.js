/* Scene 3: 3B Cross product & planes [HL].
   SHOWPIECE 1: Animated Right-Hand Cross Product Parallelogram Area & Rising Normal n = b x c,
   SHOWPIECE 2: 3x3 Determinant Panel with flashing + - + badges highlighting the MINUS on j,
   Worked Example 3A ((2,-1,3) x (1,4,-2) = (-10,7,9), dot checks, △OAB = 1/2 sqrt(230)),
   CRITICAL Rescaling Area Trap compare card, Three forms of Plane Pi,
   Worked Example 3B + "Cross to Normal, Dot to d" (4x + 3y - 5z = 15),
   Special plane constructions (parallel lines b x (a2 - a1)!), and Shaders/Torque/Scalar Triple Product. */
scene('cross', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. SHOWPIECE 1: Animated Right-Hand Cross Product Parallelogram & Normal ('def')
  const cpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, cpG);
  T(cpG, 0, -182, '[HL] CROSS PRODUCT: NORMAL n = v × w  &  PARALLELOGRAM AREA', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Outer translucent plane Π
  E('polygon', { points: '-310,118 195,118 320,8 -185,8', fill: 'rgba(56,189,248,0.16)', stroke: '#60A5FA', 'stroke-width': 2 }, cpG);
  T(cpG, 265, 34, 'Π', { size: 22, weight: 800, fill: '#93C5FD' });

  // Shaded parallelogram spanned by v and w from A(-110, 86)
  const para = E('polygon', { points: '-110,86 112,86 198,24 -24,24', fill: 'rgba(34,197,94,0.34)', stroke: '#56D69B', 'stroke-width': 2.5, 'stroke-dasharray': '6 4' }, cpG);
  const paraLbl = T(cpG, 44, 60, 'Area = |v × w|', { size: 19, weight: 800, anchor: 'middle', fill: '#86EFAC' });

  // Vector v (green) and vector w (teal)
  const arrV = arrow(cpG, -110, 86, 112, 86, { color: '#56D69B', width: 5, head: 14 });
  T(cpG, 18, 112, 'v', { size: 22, weight: 800, fill: '#56D69B' });
  const arrW = arrow(cpG, -110, 86, -24, 24, { color: '#14B8A6', width: 5, head: 14 });
  T(cpG, -86, 42, 'w', { size: 22, weight: 800, fill: '#2DD4BF' });

  // Rising normal vector n = v x w straight up from (-110, 86) to (-110, -124)
  const arrN = arrow(cpG, -110, 86, -110, -124, { color: '#FF6B6B', width: 5.5, head: 15 });
  const nLbl = T(cpG, -90, -104, 'n = v × w  (right-hand rule)', { size: 20, weight: 800, fill: '#FCA5A5' });
  const nSub = T(cpG, -90, -76, 'n ⊥ v   AND   n ⊥ w', { size: 18, weight: 700, fill: '#FFFFFF', font: FB });
  const rt1 = E('polyline', { points: '-110,64 -88,64 -88,86', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 2.2 }, cpG);
  const rt2 = E('polyline', { points: '-110,68 -93,56 -93,74', fill: 'none', stroke: '#FF6B6B', 'stroke-width': 2 }, cpG);
  E('circle', { cx: -110, cy: 86, r: 5.5, fill: '#FFFFFF' }, cpG);

  // Formula bar
  E('rect', { x: -318, y: 144, width: 636, height: 56, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, cpG);
  T(cpG, 0, 179, '|v × w| = |v||w| sin θ   ·   Triangle ABC area = ½ |AB × AC|', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 2. SHOWPIECE 2: 3x3 Determinant Panel with flashing + - + j-Cofactor Alert ('form')
  const detG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, detG);
  T(detG, 0, -182, '[HL] 3×3 DETERMINANT: WATCH THE MINUS ON j!', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // + - + Sign Badges
  const sPlus1 = chip(detG, '+', { size: 24, w: 56, h: 40, fill: 'rgba(34,197,94,0.22)', stroke: '#56D69B', sw: 2.5, color: '#56D69B' }); tr(sPlus1, -110, -132);
  const sMinus = chip(detG, '−  TRAP!', { size: 21, w: 124, h: 42, fill: 'rgba(239,68,68,0.28)', stroke: '#FF6B6B', sw: 3, color: '#FCA5A5' }); tr(sMinus, 0, -132);
  const sPlus2 = chip(detG, '+', { size: 24, w: 56, h: 40, fill: 'rgba(34,197,94,0.22)', stroke: '#56D69B', sw: 2.5, color: '#56D69B' }); tr(sPlus2, 110, -132);

  // Matrix bars
  E('line', { x1: -175, y1: -98, x2: -175, y2: 26, stroke: '#94A3B8', 'stroke-width': 3.5 }, detG);
  E('line', { x1: 175, y1: -98, x2: 175, y2: 26, stroke: '#94A3B8', 'stroke-width': 3.5 }, detG);
  // Highlight column j
  const jCol = E('rect', { x: -42, y: -98, width: 84, height: 124, rx: 10, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2 }, detG);

  [['i', 'j', 'k'], ['v₁', 'v₂', 'v₃'], ['w₁', 'w₂', 'w₃']].forEach((row, r) => {
    row.forEach((cell, c) => {
      const fill = r === 0 ? (c === 1 ? '#FCA5A5' : '#FFE45C') : '#FFFFFF';
      T(detG, -110 + c * 110, -64 + r * 42, cell, { size: 25, weight: 800, anchor: 'middle', fill });
    });
  });

  // Component expansion box
  E('rect', { x: -322, y: 46, width: 644, height: 60, rx: 12, fill: 'rgba(56,189,248,0.14)', stroke: '#38BDF8', 'stroke-width': 2.5 }, detG);
  T(detG, 0, 84, 'v × w = ( v₂w₃ − v₃w₂ ,  v₃w₁ − v₁w₃ ,  v₁w₂ − v₂w₁ )', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });

  // Bottom properties row
  T(detG, 0, 140, 'Anti-commutative: w × v = −(v × w)   ·   Parallel iff v × w = 0', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });
  T(detG, 0, 174, 'TI-Nspire CX Paper 2: use crossP(u, v) directly!', { size: 18, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // 3. Worked Example 3A ('exarea')
  const ex3a = ibmaaSteps(d.fg, '[HL] WORKED: u = (2, −1, 3)  ×  v = (1, 4, −2)', [
    ['X & Y', 'x: (−1)(−2)−3(4) = **−10** · y: 3(1)−2(−2) = **7**'],
    ['Z COMP', 'z: 2(4)−(−1)(1) = **9**  →  **u × v = (−10, 7, 9)**'],
    ['DOT CHK', 'u·n = −20−7+27 = **0 ✓** · v·n = −10+28−18 = **0 ✓**'],
    ['AREA', '△OAB = ½√(100 + 49 + 81) = **½√230** (≈ 7.58)'],
  ], { w: 725, stroke: IBMAA.gold });

  // 4. Rescaling Area Trap ('scale')
  const cScale = ibmaaCompare(d.fg,
    { title: '✗ NEVER FOR AREA!', col: '#FF6B6B', body: 'Suppose **AB × AC = (2, 4, 4)**.\n• True △ area = ½|(2,4,4)| = **3**\n• Simplifying to (1,2,2) gives **1.5** — WRONG!\nNever rescale before norm!' },
    { title: '✓ OK FOR NORMALS!', col: '#56D69B', body: 'Finding a **plane equation**?\n• Direction is all that matters!\n• Scaling **(−4, −3, 5) → (4, 3, −5)** keeps the exact same plane **Π**!' },
    { w: 725 });

  // 5. Three Forms of a Plane Π ('planes')
  const plSteps = ibmaaSteps(d.fg, '[HL] THREE EQUIVALENT EQUATIONS OF A PLANE Π', [
    ['VECTOR', '**r = a + λb + μc** (non-parallel **b, c** in Π)'],
    ['NORMAL', '**(r − a) · n = 0**  ⇔  **r · n = a · n** (n = b × c)'],
    ['CARTESIAN', '**ax + by + cz = d**  (normal **n = (a, b, c)**!)'],
    ['D VALUE', 'Compute **d = a · n** using any point A on Π'],
  ], { w: 725, stroke: IBMAA.sky });

  // 6. Worked Example 3B + Hook ('explane')
  const ex3b = ibmaaSteps(d.fg, '[HL] CROSS TO NORMAL, DOT TO d: A(1,2,−1), B(3,1,0), C(2,4,1)', [
    ['IN-PLANE', '**AB = (2, −1, 1)**  and  **AC = (1, 2, 2)**'],
    ['CROSS', 'n = AB × AC = **(−4, −3, 5)** → tidy **(4, 3, −5)**'],
    ['DOT TO d', 'd = 4+6+5 = **15**  →  **4x + 3y − 5z = 15**'],
    ['VERIFY', 'B: 12 + 3 − 0 = **15 ✓** · C: 8 + 12 − 5 = **15 ✓**'],
  ], { w: 730, stroke: IBMAA.emerald });

  // 7. Special Plane Constructions ('spec')
  const cSpec = ibmaaCard(d.fg,
    '**[HL] SPECIAL PLANE CONSTRUCTIONS:**\n• **Line + external point P:** cross **n = b × AP**\n• **Two parallel lines:** NEVER **b × b = 0** — cross **n = b × (a₂ − a₁)**!\n• **Cartesian → Vector:** set **y = λ**, **z = μ** and solve for **x**!',
    { w: 705, size: 22, tab: 'HL EXAM STRATEGIES', tabCol: '#1D4ED8', stroke: IBMAA.accent, boldFill: '#FFE45C' });

  // 8. Real-World & Scalar Triple Product ('triple')
  const cTriple = ibmaaCard(d.fg,
    '**[HL] REAL WORLD & SCALAR TRIPLE PRODUCT:**\n• Powers 3D game **lighting shaders** & robotic **torque τ = r × F**\n• **|u · (v × w)|** = volume of parallelepiped (⅙ for tetrahedron)\n• **Coplanar test:** 3 vectors lie in one plane iff **u · (v × w) = 0**!',
    { w: 705, size: 22, tab: 'THINK DEEPER · REAL WORLD', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('form') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'annoyed' } } })
    .shot(at('exarea') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('scale') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 240, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('planes') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('explane') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('spec') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('triple') - 0.05, { conf: 'norm', cast: { norm: { x: 240, y: 440, s: 0.98, mood: 'happy' } } });

  d.pop(cpG, at('def') + 0.05, end('def') + 0.25, 780, 385);
  d.pop(detG, at('form') + 0.05, end('form') + 0.25, 780, 385);
  d.pop(ex3a, at('exarea') + 0.05, end('exarea') + 0.2, 780, 385);
  d.pop(cScale, at('scale') + 0.05, end('scale') + 0.2, 785, 380);
  d.pop(plSteps, at('planes') + 0.05, end('planes') + 0.2, 780, 385);
  d.pop(ex3b, at('explane') + 0.05, end('explane') + 0.2, 780, 385);
  d.pop(cSpec, at('spec') + 0.05, end('spec') + 0.2, 780, 375);
  d.pop(cTriple, at('triple') + 0.05, end('triple') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('def') && t <= end('def') + 0.3) {
      const f = clamp((t - at('def')) / Math.max(1, end('def') - at('def')));
      arrV.set(easeOut(clamp(f * 3.5)));
      arrW.set(easeOut(clamp((f - 0.1) * 3.5)));
      op(para, clamp((f - 0.22) * 3.5)); op(paraLbl, clamp((f - 0.28) * 3.5));
      const np = easeOut(clamp((f - 0.38) * 3.2));
      arrN.set(np); op(nLbl, np); op(nSub, np); op(rt1, np); op(rt2, np);
    }
    if (t >= at('form') && t <= end('form') + 0.3) {
      const pulse = 0.55 + 0.45 * wave(t, 0.9);
      op(jCol, pulse);
      tr(sMinus, 0, -132, 1 + 0.05 * wave(t, 0.9));
    }
    if (t >= at('exarea') && t <= end('exarea') + 0.3) {
      ex3a.step(1 + clamp((t - at('exarea')) / Math.max(1, end('exarea') - at('exarea'))) * 4.2);
    }
    if (t >= at('planes') && t <= end('planes') + 0.3) {
      plSteps.step(1 + clamp((t - at('planes')) / Math.max(1, end('planes') - at('planes'))) * 4.2);
    }
    if (t >= at('explane') && t <= end('explane') + 0.3) {
      ex3b.step(1 + clamp((t - at('explane')) / Math.max(1, end('explane') - at('explane'))) * 4.2);
    }
  };
});
