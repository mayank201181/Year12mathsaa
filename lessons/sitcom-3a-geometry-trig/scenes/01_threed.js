/* Scene 1: 3A 3D solids, sine & cosine [SL].
   3D distance/midpoint & solids panel -> SHOWPIECE 1: Animated 3D Right Square-Based Pyramid VABCD
   (orthogonal projection shadow OA = 3√2, slant edge VA = √34, ∠VAO = 43.3°, V = 48 cm³) ->
   Non-right triangle rules -> SHOWPIECE 2: Swinging Ambiguous-Case Arm (A = 30°, b = 10, h = 5, a = 6 ->
   B1 = 56.4° & B2 = 123.6°) -> Elevation/Depression & True Bearings -> Singapore Strait Ferry Cosine Rule. */
scene('threed', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1. 3D Coordinates & Right Solids ('solid1')
  const solidG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, solidG);
  T(solidG, 0, -168, '[SL] 3D COORDINATES & RIGHT SOLIDS (SL 3.1)', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  E('rect', { x: -326, y: -142, width: 652, height: 90, rx: 14, fill: 'rgba(56,189,248,0.12)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, solidG);
  T(solidG, -306, -108, 'Distance:  **d = √((x₂ − x₁)² + (y₂ − y₁)² + (z₂ − z₁)²)**', { size: 20, weight: 700, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(solidG, -306, -70, 'Midpoint:  **M = ((x₁+x₂)/2, (y₁+y₂)/2, (z₁+z₂)/2)**', { size: 20, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });

  const solidTiles = [
    { x: -218, title: 'RIGHT PYRAMID', f1: 'V = ⅓ A h', f2: 'A = base area', f3: 'h = ⊥ height', col: '#F5B731' },
    { x: 0,    title: 'RIGHT CONE',    f1: 'V = ⅓ π r² h', f2: 'Curved SA = π r l', f3: 'l = √(r² + h²)', col: '#38BDF8' },
    { x: 218,  title: 'SPHERE',        f1: 'V = ⁴⁄₃ π r³', f2: 'SA = 4 π r²', f3: 'r = radius', col: '#56D69B' },
  ].map(s => {
    const g = G(solidG); tr(g, s.x, 76);
    E('rect', { x: -102, y: -102, width: 204, height: 212, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: s.col, 'stroke-width': 2.5 }, g);
    T(g, 0, -66, s.title, { size: 17, weight: 800, anchor: 'middle', fill: s.col });
    T(g, 0, -14, s.f1, { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    T(g, 0, 32, s.f2, { size: 17.5, weight: 700, anchor: 'middle', fill: '#BAE6FD', font: FB });
    T(g, 0, 74, s.f3, { size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8', font: FB });
    return g;
  });

  // 2. SHOWPIECE 1: 3D Square-Based Pyramid VABCD ('pyr1' & 'pyr2')
  const pyrG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, pyrG);
  T(pyrG, 0, -182, '[SL] 3D PYRAMID VABCD: ORTHOGONAL PROJECTION & ANGLE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Isometric square base ABCD on left (centred around x=-175, y=68)
  // A(-295, 118), B(-85, 118), C(-35, 32), D(-245, 32), centre O(-165, 75), apex V(-165, -108)
  const basePoly = E('polygon', { points: '-295,118 -85,118 -35,32 -245,32', fill: 'rgba(96,165,250,0.14)', stroke: '#60A5FA', 'stroke-width': 2.5 }, pyrG);
  E('line', { x1: -245, y1: 32, x2: -165, y2: -108, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, pyrG); // VD back
  E('line', { x1: -35, y1: 32, x2: -165, y2: -108, stroke: '#94A3B8', 'stroke-width': 2.2 }, pyrG); // VC
  E('line', { x1: -85, y1: 118, x2: -165, y2: -108, stroke: '#94A3B8', 'stroke-width': 2.2 }, pyrG); // VB
  const diagAC = E('line', { x1: -295, y1: 118, x2: -35, y2: 32, stroke: '#475569', 'stroke-width': 2, 'stroke-dasharray': '5 4' }, pyrG);

  // Highlighted right triangle VOA
  const triVOA = E('polygon', { points: '-165,-108 -165,75 -295,118', fill: 'rgba(20,184,166,0.22)', stroke: 'none' }, pyrG);
  const segVO = E('line', { x1: -165, y1: -108, x2: -165, y2: 75, stroke: '#14B8A6', 'stroke-width': 3.5, 'stroke-dasharray': '6 4' }, pyrG);
  const segOA = E('line', { x1: -165, y1: 75, x2: -295, y2: 118, stroke: '#56D69B', 'stroke-width': 4 }, pyrG);
  const segVA = E('line', { x1: -165, y1: -108, x2: -295, y2: 118, stroke: '#FFE45C', 'stroke-width': 4.5 }, pyrG);
  // Right angle mark at O
  E('path', { d: 'M-165,58 L-180,63 L-180,80', fill: 'none', stroke: '#14B8A6', 'stroke-width': 2.2 }, pyrG);
  // Angle arc at A for ∠VAO
  const angArc = E('path', { d: 'M-255,105 A42,42 0 0 0 -271,76', fill: 'none', stroke: '#F5B731', 'stroke-width': 3.5 }, pyrG);
  // Red cross on wrong edge AB during pyr2
  const wrongAB = E('line', { x1: -295, y1: 118, x2: -85, y2: 118, stroke: '#FF6B6B', 'stroke-width': 4 }, pyrG);
  const wrongABx = cross(pyrG, 11, '#FF6B6B'); tr(wrongABx, -190, 118);

  // Vertex labels
  T(pyrG, -165, -120, 'V', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pyrG, -310, 128, 'A', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pyrG, -74, 134, 'B', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(pyrG, -22, 32, 'C', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(pyrG, -258, 28, 'D', { size: 18, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  T(pyrG, -150, 74, 'O', { size: 18, weight: 800, fill: '#14B8A6' });
  T(pyrG, -142, -16, 'h = 4', { size: 18, weight: 800, fill: '#14B8A6' });
  T(pyrG, -218, 112, '3√2', { size: 16.5, weight: 800, fill: '#56D69B' });
  T(pyrG, -264, -12, '√34', { size: 19, weight: 800, fill: '#FFE45C' });
  T(pyrG, -190, 146, '6 cm', { size: 17, weight: 700, anchor: 'middle', fill: '#93C5FD', font: FB });
  const lblVAO = T(pyrG, -238, 60, '∠VAO', { size: 16.5, weight: 800, anchor: 'middle', fill: '#F5B731' });

  // Right-hand working box (swaps between pyr1 and pyr2)
  E('rect', { x: 8, y: -144, width: 326, height: 312, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, pyrG);
  const pyrStep1 = G(pyrG);
  T(pyrStep1, 171, -108, '1. DROP ⊥ TO FIND SHADOW', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pyrStep1, 28, -68, 'Base **6 × 6** square:', { size: 19, weight: 700, fill: '#E2E8F0', boldFill: '#FFFFFF', font: FB });
  T(pyrStep1, 28, -32, '• Diagonal **AC = √(6²+6²) = 6√2**', { size: 18, weight: 700, fill: '#CBD5E1', boldFill: '#38BDF8', font: FB });
  T(pyrStep1, 28, 6, '• Half-diag **AO = 3√2 cm**', { size: 18.5, weight: 700, fill: '#CBD5E1', boldFill: '#56D69B', font: FB });
  T(pyrStep1, 28, 46, '• Right **△VOA** (**VO = 4**):', { size: 18.5, weight: 700, fill: '#CBD5E1', boldFill: '#14B8A6', font: FB });
  E('rect', { x: 26, y: 68, width: 290, height: 74, rx: 10, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2 }, pyrStep1);
  T(pyrStep1, 171, 98, 'VA = √(4² + (3√2)²)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pyrStep1, 171, 128, '= √(16 + 18) = √34 cm', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const pyrStep2 = G(pyrG);
  T(pyrStep2, 171, -108, '2. LINE–PLANE ANGLE & VOL', { size: 18.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(pyrStep2, 28, -66, 'Use shadow **OA** — NEVER edge **AB**!', { size: 17.5, weight: 700, fill: '#FCA5A5', boldFill: '#56D69B', font: FB });
  E('rect', { x: 26, y: -44, width: 290, height: 82, rx: 10, fill: 'rgba(56,189,248,0.15)', stroke: '#38BDF8', 'stroke-width': 2 }, pyrStep2);
  T(pyrStep2, 171, -12, 'tan(∠VAO) = 4 / (3√2)', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(pyrStep2, 171, 22, '∠VAO ≈ 43.3°  (3 s.f.)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(pyrStep2, 28, 76, '• Volume **V = ⅓(6×6)(4) = 48 cm³**', { size: 18, weight: 700, fill: '#E2E8F0', boldFill: '#56D69B', font: FB });
  T(pyrStep2, 28, 114, '• **Real world:** Esplanade & Jewel', { size: 17, weight: 700, fill: '#94A3B8', boldFill: '#38BDF8', font: FB });
  T(pyrStep2, 28, 140, '  Changi 3D roof trusses!', { size: 17, weight: 700, fill: '#94A3B8', font: FB });

  T(pyrG, 0, 198, 'Always isolate a flat 2D right-angled triangle inside any 3D solid!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Non-Right Triangle Rules ('rules1')
  const rulesG = G(d.fg);
  E('rect', { x: -355, y: -205, width: 710, height: 410, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.violet, 'stroke-width': 4 }, rulesG);
  T(rulesG, 0, -158, '[SL] NON-RIGHT TRIANGLES: SINE, COSINE & AREA (SL 3.2)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const rTiles = [
    { y: -92, tag: 'SINE RULE', eq: 'a / sin A = b / sin B = c / sin C', note: 'Use for AAS, ASA, or SSA (check ambiguous 180° − θ!)', col: '#38BDF8' },
    { y: 16,  tag: 'COSINE RULE', eq: 'c² = a² + b² − 2ab cos C', note: 'SAS / SSS unambiguous! Find LARGEST angle first in SSS', col: '#56D69B' },
    { y: 124, tag: 'AREA', eq: 'A = ½ a b sin C', note: 'C MUST be the included angle between sides a and b', col: '#F5B731' },
  ].map(r => {
    const g = G(rulesG); tr(g, 0, r.y);
    E('rect', { x: -326, y: -42, width: 652, height: 86, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: r.col, 'stroke-width': 2.5 }, g);
    E('rect', { x: -310, y: -26, width: 152, height: 52, rx: 10, fill: 'rgba(15,23,42,0.85)', stroke: r.col, 'stroke-width': 2 }, g);
    T(g, -234, 7, r.tag, { size: 17.5, weight: 800, anchor: 'middle', fill: r.col });
    T(g, -138, -6, r.eq, { size: 22, weight: 800, fill: '#FFFFFF' });
    T(g, -138, 24, r.note, { size: 16.5, weight: 700, fill: '#CBD5E1', font: FB });
    return g;
  });

  // 4. SHOWPIECE 2: Animated Swinging Ambiguous-Case Arm ('ambig1')
  const ambG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: '#EA580C', 'stroke-width': 4 }, ambG);
  T(ambG, 0, -178, '[SL] AMBIGUOUS CASE (SSA): TWO TRIANGLES WHEN h < a < b', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Geometry inside ambG: A(-285, 118), base ray y=118 to +295
  // Fixed side b = 10 -> length 290 px at 30 deg: C = (-285 + 290 cos30, 118 - 290 sin30) = (-33.8, -27)
  // Altitude h = 5 -> 145 px vertical from C(-34, -27) to H(-34, 118)
  // Swinging arm a = 6 -> 174 px: dx = sqrt(174^2 - 145^2) = 96.2 px -> B2 = (-130, 118), B1 = (+62, 118)
  E('line', { x1: -305, y1: 118, x2: 145, y2: 118, stroke: '#64748B', 'stroke-width': 2.5, 'stroke-dasharray': '6 5' }, ambG);
  E('line', { x1: -285, y1: 118, x2: 62, y2: 118, stroke: '#CBD5E1', 'stroke-width': 3 }, ambG);
  E('line', { x1: -285, y1: 118, x2: -34, y2: -27, stroke: '#60A5FA', 'stroke-width': 4.5 }, ambG); // side b
  E('line', { x1: -34, y1: -27, x2: -34, y2: 118, stroke: '#14B8A6', 'stroke-width': 2.5, 'stroke-dasharray': '5 4' }, ambG); // altitude h
  E('rect', { x: -34, y: 102, width: 16, height: 16, fill: 'none', stroke: '#14B8A6', 'stroke-width': 2 }, ambG);
  // Dashed swing arc of radius 174 centred at C(-34, -27)
  E('path', { d: 'M-156,98 A174,174 0 0 0 88,98', fill: 'none', stroke: '#F97316', 'stroke-width': 2.5, 'stroke-dasharray': '6 5', opacity: 0.85 }, ambG);
  // Both static ghost arms + animated swinging arm
  const armB2 = E('line', { x1: -34, y1: -27, x2: -130, y2: 118, stroke: '#F5B731', 'stroke-width': 3.5 }, ambG);
  const armB1 = E('line', { x1: -34, y1: -27, x2: 62, y2: 118, stroke: '#FB923C', 'stroke-width': 3.5 }, ambG);
  const swingArm = E('line', { x1: -34, y1: -27, x2: 62, y2: 118, stroke: '#FFFFFF', 'stroke-width': 5, 'stroke-linecap': 'round' }, ambG);
  const swingTip = E('circle', { cx: 62, cy: 118, r: 7, fill: '#FFE45C', stroke: '#0F172A', 'stroke-width': 2 }, ambG);

  E('circle', { cx: -285, cy: 118, r: 5.5, fill: '#FFFFFF' }, ambG);
  E('circle', { cx: -34, cy: -27, r: 5.5, fill: '#60A5FA' }, ambG);
  const dotB2 = E('circle', { cx: -130, cy: 118, r: 7.5, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, ambG);
  const dotB1 = E('circle', { cx: 62, cy: 118, r: 7.5, fill: '#FB923C', stroke: '#FFFFFF', 'stroke-width': 2 }, ambG);

  T(ambG, -296, 146, 'A', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ambG, -225, 108, '30°', { size: 18, weight: 800, fill: '#93C5FD' });
  T(ambG, -34, -40, 'C', { size: 20, weight: 800, anchor: 'middle', fill: '#60A5FA' });
  T(ambG, -176, 30, 'b = 10', { size: 19, weight: 800, fill: '#60A5FA' });
  T(ambG, -24, 52, 'h = 5', { size: 17, weight: 800, fill: '#14B8A6' });
  T(ambG, -146, 148, 'B₂ (obtuse)', { size: 17, weight: 800, anchor: 'middle', fill: '#F5B731' });
  T(ambG, 66, 148, 'B₁ (acute)', { size: 17, weight: 800, anchor: 'middle', fill: '#FB923C' });
  T(ambG, 36, 26, 'a = 6', { size: 18, weight: 800, fill: '#FB923C' });

  // Right-hand SSA Condition box
  E('rect', { x: 115, y: -132, width: 214, height: 274, rx: 14, fill: 'rgba(255,255,255,0.06)', stroke: '#475569', 'stroke-width': 2 }, ambG);
  T(ambG, 222, -96, 'CHECK h = b sin A', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ambG, 130, -58, 'h = 10 sin 30° = **5**', { size: 17.5, weight: 700, fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(ambG, 130, -18, '• **a < h**:  0 triangles', { size: 16.5, weight: 700, fill: '#FCA5A5', boldFill: '#FCA5A5', font: FB });
  T(ambG, 130, 18, '• **a = h** or **a ≥ b**: 1', { size: 16.5, weight: 700, fill: '#BAE6FD', boldFill: '#BAE6FD', font: FB });
  E('rect', { x: 126, y: 40, width: 192, height: 84, rx: 10, fill: 'rgba(249,115,22,0.2)', stroke: '#FB923C', 'stroke-width': 2.5 }, ambG);
  T(ambG, 222, 72, '5 < 6 < 10', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(ambG, 222, 104, '2 TRIANGLES!', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ambG, 0, 194, 'Isosceles △CB₂B₁ forces ∠B₂ = 180° − ∠B₁!', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. Ambiguous Steps ('ambig2')
  const ambSteps = ibmaaSteps(d.fg, '[SL] AMBIGUOUS SINE RULE: ∠A = 30°, b = 10, a = 6', [
    ['SINE RULE', 'sin B / 10 = sin 30° / 6  →  **sin B = 5/6**'],
    ['ACUTE B₁', 'B₁ = arcsin(5/6) ≈ **56.44° → 56.4°**'],
    ['OBTUSE B₂', 'B₂ = 180° − 56.44° = **123.56° → 123.6°**'],
    ['VERIFY', '30° + 56.4° < 180° ✓  ·  30° + 123.6° = **153.6° < 180°** ✓'],
  ], { w: 720, stroke: '#FB923C' });

  // 6. Elevation, Depression & True Bearings ('bear1')
  const bear1G = ibmaaCompare(d.fg,
    { title: 'ELEVATION & DEPRESSION', col: '#38BDF8', body: '• **Elevation:** looks **UP** from horizontal\n• **Depression:** looks **DOWN** from horizontal\n• Equal by **alternate interior angles** on parallel horizontals!' },
    { title: '3-FIGURE TRUE BEARINGS', col: '#56D69B', body: '• Always **clockwise from North** (**000°–360°**)\n• Draw a **North arrow** at EVERY vertex\n• Back-bearing differs by **±180°**!' },
    { w: 720 });

  // 7. Singapore Strait Ferry Worked Example ('bear2')
  const ferryG = G(d.fg);
  E('rect', { x: -355, y: -222, width: 710, height: 444, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, ferryG);
  T(ferryG, 0, -178, '[SL] SINGAPORE STRAIT FERRY: BEARINGS & COSINE RULE', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Vector map on left: O(-275, 76), A(-136, -40) [bearing 050°, len 180], B(-102, 136) [bearing 170°, len 180]
  // North arrows at O and A
  arrow(ferryG, -275, 76, -275, -44, { color: '#94A3B8', width: 2.5, head: 10 });
  T(ferryG, -275, -56, 'N', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  arrow(ferryG, -136, -40, -136, -138, { color: '#94A3B8', width: 2.5, head: 10 });
  T(ferryG, -136, -148, 'N', { size: 17, weight: 800, anchor: 'middle', fill: '#94A3B8' });
  const legOA = E('line', { x1: -275, y1: 76, x2: -136, y2: -40, stroke: '#38BDF8', 'stroke-width': 4 }, ferryG);
  const legAB = E('line', { x1: -136, y1: -40, x2: -102, y2: 136, stroke: '#56D69B', 'stroke-width': 4 }, ferryG);
  const legOB = E('line', { x1: -275, y1: 76, x2: -102, y2: 136, stroke: '#FFE45C', 'stroke-width': 4, 'stroke-dasharray': '7 5' }, ferryG);
  E('circle', { cx: -275, cy: 76, r: 5.5, fill: '#FFFFFF' }, ferryG);
  E('circle', { cx: -136, cy: -40, r: 5.5, fill: '#38BDF8' }, ferryG);
  E('circle', { cx: -102, cy: 136, r: 5.5, fill: '#56D69B' }, ferryG);
  T(ferryG, -294, 86, 'O', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(ferryG, -118, -42, 'A', { size: 19, weight: 800, fill: '#38BDF8' });
  T(ferryG, -84, 146, 'B', { size: 19, weight: 800, fill: '#56D69B' });
  T(ferryG, -256, -4, '050°', { size: 16, weight: 800, fill: '#FFE45C' });
  T(ferryG, -214, 52, '8 km', { size: 17, weight: 800, fill: '#38BDF8' });
  T(ferryG, -92, 52, '10 km', { size: 17, weight: 800, fill: '#56D69B' });
  T(ferryG, -158, 16, '60°', { size: 18, weight: 800, fill: '#F5B731' });
  T(ferryG, -196, 134, '2√21 km', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right-hand calculation box
  E('rect', { x: -24, y: -136, width: 358, height: 298, rx: 14, fill: 'rgba(255,255,255,0.05)', stroke: '#475569', 'stroke-width': 2 }, ferryG);
  T(ferryG, -10, -100, '1. Back-bearing A → O:', { size: 17, weight: 800, fill: '#94A3B8', font: FB });
  T(ferryG, -10, -70, '   **050° + 180° = 230°**', { size: 18.5, weight: 800, fill: '#38BDF8', boldFill: '#38BDF8', font: FB });
  T(ferryG, -10, -36, '2. Interior **∠OAB = 230° − 170° = 60°**', { size: 17, weight: 800, fill: '#FFFFFF', boldFill: '#FFE45C', font: FB });
  T(ferryG, -10, 4, '3. Cosine rule:', { size: 17, weight: 800, fill: '#94A3B8', font: FB });
  T(ferryG, -10, 34, '   **OB² = 8² + 10² − 2(8)(10) cos 60°**', { size: 16, weight: 700, fill: '#E2E8F0', boldFill: '#FFFFFF', font: FB });
  T(ferryG, -10, 66, '   **= 64 + 100 − 80 = 84 → 2√21 km**', { size: 16.5, weight: 800, fill: '#FFE45C', boldFill: '#FFE45C', font: FB });
  T(ferryG, -10, 104, '4. Area **= ½(8)(10) sin 60° = 20√3 km²**', { size: 16.5, weight: 800, fill: '#56D69B', boldFill: '#56D69B', font: FB });
  T(ferryG, -10, 142, 'GDC tip: Store unrounded values (**STO→**)!', { size: 16, weight: 800, fill: '#BAE6FD', boldFill: '#FFE45C', font: FB });
  T(ferryG, 0, 196, 'Exact answers: OB = 2√21 km (≈ 9.17 km) · Area = 20√3 km² (≈ 34.6 km²)', { size: 16.5, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  d.shot(0, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('pyr1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('pyr2') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('rules1') - 0.05, { set: 'stage', cast: { sigma: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('ambig1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'smug' } } })
    .shot(at('ambig2') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('bear1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('bear2') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'happy' } } });

  d.pop(solidG, at('solid1') + 0.05, end('solid1') + 0.2, 780, 380);
  d.pop(pyrG, at('pyr1') + 0.05, end('pyr2') + 0.2, 780, 385);
  d.pop(rulesG, at('rules1') + 0.05, end('rules1') + 0.2, 780, 380);
  d.pop(ambG, at('ambig1') + 0.05, end('ambig1') + 0.2, 780, 385);
  d.pop(ambSteps, at('ambig2') + 0.05, end('ambig2') + 0.2, 780, 385);
  d.pop(bear1G, at('bear1') + 0.05, end('bear1') + 0.2, 785, 380);
  d.pop(ferryG, at('bear2') + 0.05, S.D + 5, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('solid1') && t <= end('solid1') + 0.3) {
      const f = clamp((t - at('solid1')) / Math.max(1, end('solid1') - at('solid1')));
      solidTiles.forEach((g, i) => op(g, clamp((f - 0.15 - i * 0.22) * 5)));
    }
    if (t >= at('pyr1') && t <= end('pyr2') + 0.3) {
      const in2 = t >= at('pyr2') - 0.05;
      op(pyrStep1, in2 ? 0 : 1);
      op(pyrStep2, in2 ? 1 : 0);
      const p1 = clamp((t - at('pyr1')) / Math.max(1, end('pyr1') - at('pyr1')));
      op(diagAC, clamp(p1 * 4));
      op(segVO, clamp((p1 - 0.12) * 4));
      op(segOA, clamp((p1 - 0.25) * 4));
      op(triVOA, clamp((p1 - 0.32) * 4));
      op(segVA, clamp((p1 - 0.42) * 4));
      op(angArc, in2 ? 1 : 0);
      op(lblVAO, in2 ? 1 : 0);
      const p2 = in2 ? clamp((t - at('pyr2')) / 0.8) : 0;
      op(wrongAB, p2 * 0.85);
      op(wrongABx, p2);
    }
    if (t >= at('rules1') && t <= end('rules1') + 0.3) {
      const f = clamp((t - at('rules1')) / Math.max(1, end('rules1') - at('rules1')));
      rTiles.forEach((g, i) => op(g, clamp((f - i * 0.25) * 5)));
    }
    if (t >= at('ambig1') && t <= end('ambig1') + 0.3) {
      const f = clamp((t - at('ambig1')) / Math.max(1, end('ambig1') - at('ambig1')));
      // Swing angle from B1 (+0.585 rad right of down) to B2 (-0.585 rad left of down) smoothly
      const sway = S.reduce ? 0.5 : (0.5 - 0.5 * Math.cos(f * Math.PI * 2.5));
      const a0 = Math.atan2(145, 96.2), a1 = Math.atan2(145, -96.2);
      const ang = lerp(a0, a1, sway);
      const tx = -34 + 174 * Math.cos(ang), ty = -27 + 174 * Math.sin(ang);
      attr(swingArm, 'x2', tx); attr(swingArm, 'y2', ty);
      attr(swingTip, 'cx', tx); attr(swingTip, 'cy', ty);
      op(armB1, clamp(f * 3)); op(dotB1, clamp(f * 3));
      op(armB2, clamp((f - 0.35) * 3)); op(dotB2, clamp((f - 0.35) * 3));
    }
    if (t >= at('ambig2') && t <= end('ambig2') + 0.3) {
      const f = clamp((t - at('ambig2')) / Math.max(1, end('ambig2') - at('ambig2')));
      ambSteps.step(1 + f * 4.2);
    }
    if (t >= at('bear2') && t <= S.D + 5) {
      const f = clamp((t - at('bear2')) / Math.max(1, end('bear2') - at('bear2')));
      op(legOA, clamp(f * 5));
      op(legAB, clamp((f - 0.22) * 5));
      op(legOB, clamp((f - 0.45) * 5));
    }
  };
});
