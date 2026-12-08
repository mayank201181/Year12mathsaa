/* Scene 5: 3B Shortest distances [HL].
   SHOWPIECE: Animated 3D Shortest Perpendicular Drop from P(5,2,-1) onto Plane Pi: 2x+y-2z=5 (D = 3)
   followed by Animated Mirror Reflection through Foot F(3,1,1) to P'(1,0,3) via OP' = 2OF - OP,
   Parallel Planes scaling trap + crystallography Miller indices (D = 1, NOT 11/3),
   Point to Line (Foot F via PF . b = 0 vs Cross-Product Area |AP x b|/|b|),
   Skew Lines shortest distance formula, Parallel Lines 0/0 caution, and Paper 1/2/3 synthesis. */
scene('distances', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('sigma'); d.who('euler'); d.who('norm');

  // 1 & 2. SHOWPIECE: Animated Perpendicular Drop ('ptpl') + Mirror Reflection ('refl')
  const drpG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.emerald, 'stroke-width': 4 }, drpG);
  const drpTitle = T(drpG, 0, -182, '[HL] SHORTEST PERPENDICULAR DROP & REFLECTION ACROSS Π', { size: 19, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Translucent plane Π centred cleanly on the left (right edge x = 32, clear of box at x = 48!)
  E('polygon', { points: '-330,52 -32,52 32,-26 -266,-26', fill: 'rgba(56,189,248,0.22)', stroke: '#38BDF8', 'stroke-width': 2.5 }, drpG);
  T(drpG, -296, 38, 'Π: 2x+y−2z = 5', { size: 16, weight: 800, fill: '#7DD3FC' });

  // Point P(-148, -116) above plane, Foot F(-148, 12) on plane, Reflection P'(-148, 140) below plane
  const dropLine = E('line', { x1: -148, y1: -116, x2: -148, y2: 12, stroke: '#56D69B', 'stroke-width': 5 }, drpG);
  const rtSq = E('rect', { x: -148, y: -6, width: 18, height: 18, fill: 'none', stroke: '#56D69B', 'stroke-width': 2.5 }, drpG);
  E('circle', { cx: -148, cy: -116, r: 7, fill: '#FFE45C', stroke: '#FFFFFF', 'stroke-width': 2 }, drpG);
  T(drpG, -130, -110, 'P(5, 2, −1)', { size: 19, weight: 800, fill: '#FFE45C' });
  const footDot = E('circle', { cx: -148, cy: 12, r: 6.5, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2 }, drpG);
  const footLbl = T(drpG, -126, 18, 'F(3, 1, 1)', { size: 18.5, weight: 800, fill: '#56D69B' });
  const dTag = T(drpG, -164, -52, 'D = 3', { size: 20, weight: 800, anchor: 'end', fill: '#86EFAC' });

  // Reflection segment below plane (appears during 'refl')
  const reflLine = E('line', { x1: -148, y1: 12, x2: -148, y2: 140, stroke: '#F06A8A', 'stroke-width': 4.5, 'stroke-dasharray': '7 5' }, drpG);
  const pPrimeDot = E('circle', { cx: -148, cy: 140, r: 7, fill: '#F06A8A', stroke: '#FFFFFF', 'stroke-width': 2 }, drpG);
  const pPrimeLbl = T(drpG, -128, 146, "P'(1, 0, 3)", { size: 19, weight: 800, fill: '#FDA4AF' });
  const dTag2 = T(drpG, -164, 84, 'D = 3', { size: 19, weight: 800, anchor: 'end', fill: '#FDA4AF' });

  // Right-side formula box for 'ptpl'
  const boxPt = G(drpG);
  E('rect', { x: 48, y: -140, width: 288, height: 274, rx: 14, fill: 'rgba(34,197,94,0.12)', stroke: '#56D69B', 'stroke-width': 2.5 }, boxPt);
  T(boxPt, 192, -106, 'POINT → PLANE FORMULA', { size: 18, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(boxPt, 192, -68, 'D = |ax₀+by₀+cz₀ − d| / |n|', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(boxPt, 68, -26, 'n = (2, 1, −2)  →  |n| = 3', { size: 17.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(boxPt, 68, 8, 'Num: |2(5)+1(2)−2(−1)−5|', { size: 17, weight: 700, fill: '#BAE6FD', font: FB });
  T(boxPt, 68, 40, '     = |10 + 2 + 2 − 5| = 9', { size: 17.5, weight: 800, fill: '#FFFFFF', font: FB });
  E('rect', { x: 68, y: 60, width: 248, height: 54, rx: 10, fill: 'rgba(245,183,49,0.2)', stroke: IBMAA.gold, 'stroke-width': 2 }, boxPt);
  T(boxPt, 192, 95, 'D = 9 / 3 = 3   (÷ |n|!)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Right-side formula box for 'refl'
  const boxRef = G(drpG);
  E('rect', { x: 48, y: -140, width: 288, height: 274, rx: 14, fill: 'rgba(240,106,138,0.14)', stroke: IBMAA.rose, 'stroke-width': 2.5 }, boxRef);
  T(boxRef, 192, -106, 'FOOT F & REFLECTION P\'', { size: 18, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  T(boxRef, 66, -66, '1. Line: r = (5,2,−1) + t(2,1,−2)', { size: 16.5, weight: 700, fill: '#FFFFFF', font: FB });
  T(boxRef, 66, -32, '2. Sub in Π: 14 + 9t = 5 → t = −1', { size: 16.5, weight: 700, fill: '#BAE6FD', font: FB });
  T(boxRef, 66, 2, '3. Foot F = (3, 1, 1)  (midpoint!)', { size: 17, weight: 800, fill: '#56D69B', font: FB });
  E('rect', { x: 66, y: 26, width: 252, height: 88, rx: 10, fill: 'rgba(245,183,49,0.18)', stroke: IBMAA.gold, 'stroke-width': 2 }, boxRef);
  T(boxRef, 192, 58, "OP' = 2 OF − OP", { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(boxRef, 192, 92, "= (6−5, 2−2, 2+1) = (1, 0, 3)", { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFFFFF', font: FB });

  T(drpG, 0, 192, 'ALWAYS divide by |n| for distance · Double the step for reflection P\'!', { size: 18, weight: 800, anchor: 'middle', fill: '#E2E8F0', font: FB });

  // 3. Parallel Planes Scaling Trap & Crystallography ('parpl')
  const cParPl = ibmaaCompare(d.fg,
    { title: '✗ UNMATCHED NORMALS', col: '#FF6B6B', body: 'Π₁: **2x − y + 2z = 5**\nΠ₂: **4x − 2y + 4z = 16**\n• Wrong: |16 − 5| / 3 = **11/3**!\nCoefficients do NOT match!' },
    { title: '✓ SCALE FIRST!', col: '#56D69B', body: 'Divide Π₂ by **2**:\nΠ₂: **2x − y + 2z = 8**\n• **D = |8 − 5| / √(4+1+4) = 3/3 = 1** ✓\nUsed for crystal **Miller indices**!' },
    { w: 725 });

  // 4. Point to Line: Two Weapons ('ptln')
  const cPtLn = ibmaaCompare(d.fg,
    { title: 'METHOD 1: FOOT F', col: '#38BDF8', body: 'Let **OF = a + λb** on line L.\n• Solve **PF · b = 0** for λ\n• Shortest dist **D = |PF|**\n• Best when **F** or reflection **P\'** is asked!' },
    { title: 'METHOD 2: AREA 1-LINER', col: '#FFE45C', body: 'Pick any point **A** on L:\n• **D = |AP × b| / |b|**\n• Parallelogram area ÷ base **|b|**!\n• Fastest if ONLY distance is asked!' },
    { w: 725 });

  // 5. Skew Lines Shortest Distance ('skewd')
  const cSkewD = ibmaaCard(d.fg,
    '**[HL] SHORTEST DISTANCE BETWEEN TWO SKEW LINES:**\n• Common normal direction: **n = b₁ × b₂** (perpendicular to both lines!)\n• Project connecting vector **a₂ − a₁** onto unit normal **n / |n|**:\n  **D = |(a₂ − a₁) · (b₁ × b₂)| / |b₁ × b₂|**\n• To find endpoints **P(λ), Q(μ)**: solve **PQ · b₁ = 0** and **PQ · b₂ = 0**!',
    { w: 715, size: 21.5, tab: 'HL · SKEW LINE DISTANCE', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#FFE45C' });

  // 6. Parallel Lines 0/0 Caution ('parln')
  const cParLn = ibmaaCard(d.fg,
    '**[HL] THINK DEEPER — PARALLEL LINES CAUTION:**\n• For parallel lines **r = a₁ + λb** and **r = a₂ + μb**, NEVER use the skew formula!\n• Why? **b × b = 0**, giving an undefined **0 / 0**!\n• Instead treat **a₂** as a point on L₂: **D = |(a₂ − a₁) × b| / |b|**!',
    { w: 710, size: 22, tab: 'AVOID THE 0 / 0 TRAP', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

  // 7. Topic 3B Mastery Synthesis ('wrap')
  const cWrap = ibmaaCard(d.fg,
    '**[HL] TOPIC 3B COMPLETE TOOLKIT:**\n• **Dot product:** lengths, angles, perpendicularity (**v · w = 0**)\n• **Cross product:** plane normals, areas (never rescale!), intersection dirs\n• **Unit-normal projection:** every 3D distance across Papers 1, 2 & 3!',
    { w: 710, size: 22, tab: 'HL PAPER 1 · 2 · 3 READY', tabCol: '#0E7490', stroke: IBMAA.gold, boldFill: '#56D69B' });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('refl') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'smug' } } })
    .shot(at('parpl') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 240, y: 455, s: 0.98, mood: 'deadpan' } } })
    .shot(at('ptln') - 0.05, { conf: 'sigma', cast: { sigma: { x: 240, y: 440, s: 0.98, mood: 'happy' } } })
    .shot(at('skewd') - 0.05, { set: 'stage', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('parln') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('wrap') - 0.05, { conf: 'euler', cast: { euler: { x: 240, y: 440, s: 0.98, mood: 'happy' } } });

  d.pop(drpG, at('ptpl') + 0.05, end('refl') + 0.25, 780, 385);
  d.pop(cParPl, at('parpl') + 0.05, end('parpl') + 0.2, 785, 380);
  d.pop(cPtLn, at('ptln') + 0.05, end('ptln') + 0.2, 785, 380);
  d.pop(cSkewD, at('skewd') + 0.05, end('skewd') + 0.2, 780, 380);
  d.pop(cParLn, at('parln') + 0.05, end('parln') + 0.2, 780, 375);
  d.pop(cWrap, at('wrap') + 0.05, end('wrap') + 0.3, 785, 375);

  return t => {
    d.upd(t);
    if (t >= at('ptpl') && t <= end('refl') + 0.3) {
      const inRefl = t >= at('refl') - 0.05;
      const f1 = clamp((t - at('ptpl')) / Math.max(1, end('ptpl') - at('ptpl')));
      const dropY = lerp(-116, 12, easeOut(clamp(f1 * 2.8)));
      attr(dropLine, 'y2', inRefl ? 12 : dropY);
      const fd = inRefl ? 1 : clamp((f1 - 0.35) * 4);
      op(footDot, fd); op(footLbl, fd); op(rtSq, fd); op(dTag, fd);

      op(boxPt, inRefl ? 0 : 1);
      op(boxRef, inRefl ? 1 : 0);

      if (inRefl) {
        const f2 = clamp((t - at('refl')) / Math.max(1, end('refl') - at('refl')));
        const refY = lerp(12, 140, easeOut(clamp((f2 - 0.2) * 2.6)));
        op(reflLine, clamp((f2 - 0.15) * 5));
        attr(reflLine, 'y2', refY);
        const pp = clamp((f2 - 0.55) * 4);
        op(pPrimeDot, pp); op(pPrimeLbl, pp); op(dTag2, pp);
      } else {
        op(reflLine, 0); op(pPrimeDot, 0); op(pPrimeLbl, 0); op(dTag2, 0);
      }
    }
  };
});
