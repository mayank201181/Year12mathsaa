/* Scene 2: 4 Probability & conditioning [SL].
   Complement & Addition Law, SHOWPIECE Animated Venn Diagram: Mutually Exclusive vs Independent Clash,
   Conditional Probability & Given Goes Under, Independence & P(A|B') Worked Example,
   Animated Without-Replacement Tree (4 red, 6 blue -> 7/15),
   Reverse Conditioning P(R1|R2) = 1/3 & Symmetry, and Venn vs Tree compare. */
scene('probability', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('euler'); d.who('norm');

  // 1. Complement & Addition Law ('add1')
  const cAdd = ibmaaCard(d.fg,
    '**[SL] COMBINED EVENTS IN SAMPLE SPACE U:**\n• **Complement:** **P(A\') = 1 − P(A)**\n• **Addition Law:** **P(A ∪ B) = P(A) + P(B) − P(A ∩ B)**\n• Subtract **P(A ∩ B)** so the overlap is never double-counted!\n• **At least one shortcut:** **P(at least 1) = 1 − P(none)**!',
    { w: 710, size: 22, tab: 'SL · ADDITION LAW', tabCol: '#047857', stroke: IBMAA.teal, boldFill: '#FFE45C' });

  // 2. SHOWPIECE: Animated Venn Diagram — Mutually Exclusive vs Independent Clash ('clash1')
  const clashG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.rose, 'stroke-width': 4 }, clashG);
  T(clashG, 0, -182, '[SL] MUTUALLY EXCLUSIVE  vs  INDEPENDENT', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Left half: Mutually Exclusive (disjoint)
  E('rect', { x: -328, y: -150, width: 312, height: 272, rx: 14, fill: 'rgba(239,68,68,0.1)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, clashG);
  T(clashG, -172, -118, 'MUTUALLY EXCLUSIVE', { size: 19, weight: 800, anchor: 'middle', fill: '#FCA5A5' });
  const cME_A = E('circle', { cx: -242, cy: -34, r: 54, fill: 'rgba(240,106,138,0.3)', stroke: '#F06A8A', 'stroke-width': 3.5 }, clashG);
  const cME_B = E('circle', { cx: -102, cy: -34, r: 54, fill: 'rgba(96,165,250,0.3)', stroke: '#60A5FA', 'stroke-width': 3.5 }, clashG);
  T(clashG, -242, -26, 'A', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(clashG, -102, -26, 'B', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  const meX = cross(clashG, 24, '#FF6B6B'); tr(meX, -102, -34);
  T(clashG, -172, 48, 'P(A ∩ B) = 0', { size: 21, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(clashG, -172, 78, 'If A occurs → P(B | A) = 0!', { size: 17, weight: 700, anchor: 'middle', fill: '#FCA5A5', font: FB });
  T(clashG, -172, 104, 'MAXIMALLY DEPENDENT', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FF6B6B' });

  // Right half: Independent (overlapping)
  E('rect', { x: 16, y: -150, width: 312, height: 272, rx: 14, fill: 'rgba(34,197,94,0.1)', stroke: '#56D69B', 'stroke-width': 2.5 }, clashG);
  T(clashG, 172, -118, 'INDEPENDENT EVENTS', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('circle', { cx: 136, cy: -34, r: 58, fill: 'rgba(56,189,248,0.25)', stroke: '#38BDF8', 'stroke-width': 3.5 }, clashG);
  E('circle', { cx: 208, cy: -34, r: 58, fill: 'rgba(34,197,94,0.25)', stroke: '#56D69B', 'stroke-width': 3.5 }, clashG);
  const indGlow = E('ellipse', { cx: 172, cy: -34, rx: 22, ry: 44, fill: 'rgba(255,228,92,0.45)', stroke: '#FFE45C', 'stroke-width': 2.5 }, clashG);
  T(clashG, 108, -26, 'A', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(clashG, 236, -26, 'B', { size: 26, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(clashG, 172, -28, 'A∩B', { size: 15, weight: 800, anchor: 'middle', fill: '#1E293B' });
  T(clashG, 172, 48, 'P(A ∩ B) = P(A) · P(B)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(clashG, 172, 78, 'P(A | B) = P(A) = P(A | B\')', { size: 17, weight: 700, anchor: 'middle', fill: '#A7F3D0', font: FB });
  T(clashG, 172, 104, 'MUST OVERLAP (> 0)!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#56D69B' });

  // Bottom warning bar
  E('rect', { x: -328, y: 140, width: 656, height: 60, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, clashG);
  T(clashG, 0, 176, 'If P(A) > 0 and P(B) > 0, NEVER mutually exclusive AND independent!', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 3. Conditional Probability & Given Goes Under ('cond1')
  const cCond = ibmaaCard(d.fg,
    '**[SL] CONDITIONAL PROBABILITY (P(B) > 0):**\n• **P(A | B) = P(A ∩ B) / P(B)**   ⇒   **P(A ∩ B) = P(B) · P(A | B)**\n• Hook: **GIVEN GOES UNDER** — the condition after **|** is the denominator!\n• English cues: **"given that"**, **"knowing that"**, **"of those who…"**',
    { w: 710, size: 22, tab: 'HOOK: GIVEN GOES UNDER', tabCol: '#047857', stroke: IBMAA.gold, boldFill: '#FFE45C' });

  // 4. Worked Example: Addition, Independence & P(A|B') ('ex1')
  const exSteps = ibmaaSteps(d.fg, '[SL] EXAMPLE: P(A)=0.5, P(B)=0.4, P(A ∪ B)=0.7', [
    ['INTERSECT', 'P(A ∩ B) = 0.5 + 0.4 − 0.7  =  **0.2**'],
    ['INDEP TEST', 'P(A)P(B) = 0.5 × 0.4 = **0.2**  →  **Independent!**'],
    ['CRESCENT', 'P(A ∩ B\') = 0.5 − 0.2 = **0.3** · P(B\') = **0.6**'],
    ['DIVIDE', 'P(A | B\') = 0.3 / 0.6  =  **0.5 = P(A)** ✓'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 5. Animated Without-Replacement Tree (4 red, 6 blue) ('tree1')
  const treeG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, treeG);
  T(treeG, 0, -182, '[SL] WITHOUT REPLACEMENT: 4 RED, 6 BLUE (2 DRAWS)', { size: 20.5, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Root -> Stage 1 -> Stage 2
  const r0 = [-295, -16], nR1 = [-115, -86], nB1 = [-115, 54];
  const nRR = [90, -124], nRB = [90, -48], nBR = [90, 16], nBB = [90, 92];
  E('circle', { cx: r0[0], cy: r0[1], r: 7, fill: '#FFFFFF' }, treeG);
  const ln = (a, b, col, sw, dash) => E('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: col, 'stroke-width': sw || 3, 'stroke-dasharray': dash || null }, treeG);
  ln(r0, nR1, '#F06A8A', 3.5); ln(r0, nB1, '#38BDF8', 3.5);
  T(treeG, -218, -68, '4/10', { size: 18, weight: 800, fill: '#FDA4AF' });
  T(treeG, -218, 42, '6/10', { size: 18, weight: 800, fill: '#7DD3FC' });

  const brRR = ln(nR1, nRR, '#56D69B', 4);
  const brRB = ln(nR1, nRB, '#64748B', 2, '5 4');
  const brBR = ln(nB1, nBR, '#64748B', 2, '5 4');
  const brBB = ln(nB1, nBB, '#56D69B', 4);

  const nd = (p, lbl, bg, st) => {
    E('circle', { cx: p[0], cy: p[1], r: 22, fill: bg, stroke: st, 'stroke-width': 2.5 }, treeG);
    T(treeG, p[0], p[1] + 7, lbl, { size: 17, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  };
  nd(nR1, 'R₁', '#881337', '#F06A8A'); nd(nB1, 'B₁', '#0C4A6E', '#38BDF8');
  nd(nRR, 'R₂', '#14532D', '#56D69B'); nd(nRB, 'B₂', '#1E293B', '#64748B');
  nd(nBR, 'R₂', '#1E293B', '#64748B'); nd(nBB, 'B₂', '#14532D', '#56D69B');

  T(treeG, -18, -116, '3/9', { size: 18, weight: 800, fill: '#56D69B' });
  T(treeG, -18, -50, '6/9', { size: 16, weight: 700, fill: '#94A3B8' });
  T(treeG, -18, 22, '4/9', { size: 16, weight: 700, fill: '#94A3B8' });
  T(treeG, -18, 92, '5/9', { size: 18, weight: 800, fill: '#56D69B' });

  const outRR = G(treeG), outBB = G(treeG);
  E('rect', { x: 126, y: -144, width: 204, height: 40, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 2 }, outRR);
  T(outRR, 228, -117, 'R₁R₂ = 12/90', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(treeG, 228, -42, 'R₁B₂ = 24/90', { size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  T(treeG, 228, 22, 'B₁R₂ = 24/90', { size: 16.5, weight: 700, anchor: 'middle', fill: '#94A3B8' });
  E('rect', { x: 126, y: 72, width: 204, height: 40, rx: 10, fill: 'rgba(34,197,94,0.2)', stroke: '#56D69B', 'stroke-width': 2 }, outBB);
  T(outBB, 228, 99, 'B₁B₂ = 30/90', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });

  E('rect', { x: -325, y: 136, width: 650, height: 64, rx: 12, fill: 'rgba(245,183,49,0.16)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, treeG);
  T(treeG, 0, 175, 'P(same colour) = 12/90 + 30/90 = 42/90 = 7/15!', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // 6. Reverse Conditioning P(R1 | R2) & Symmetry ('rev1')
  const revSteps = ibmaaSteps(d.fg, '[SL] REVERSE CONDITIONING: FIND P(R₁ | R₂)', [
    ['TWO R₂ PATHS', 'P(R₁R₂) = **12/90**   and   P(B₁R₂) = **24/90**'],
    ['TOTAL P(R₂)', '12/90 + 24/90 = **36/90 = 4/10**  (= P(R₁)!)'],
    ['CONDITION', 'P(R₁ | R₂) = P(R₁ ∩ R₂) / P(R₂)'],
    ['EXACT ANS', '(12/90) / (36/90) = 12/36  =  **1/3** ✓'],
  ], { w: 720, stroke: IBMAA.violet });

  // 7. Venn vs Tree Compare ('tool1')
  const cTool = ibmaaCompare(d.fg,
    { title: 'VENN DIAGRAMS', col: '#38BDF8', body: '**Simultaneous traits (A, B)**\n• Fill **P(A ∩ B)** FIRST!\n• Subtract for crescents\n• Check all regions sum to **1**' },
    { title: 'TREE DIAGRAMS', col: '#56D69B', body: '**Sequential experiments**\n• Update fractions without replacement\n• **Multiply** along branches\n• **Add** across disjoint paths' },
    { w: 720 });

  d.shot(0, { set: 'stage', cast: { norm: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('clash1') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'annoyed' } } })
    .shot(at('cond1') - 0.05, { conf: 'norm', cast: { norm: { x: 245, y: 440, s: 1.0, mood: 'smug' } } })
    .shot(at('ex1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tree1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 465, s: 0.96, mood: 'happy' } } })
    .shot(at('rev1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('tool1') - 0.05, { set: 'room', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } });

  d.pop(cAdd, at('add1') + 0.05, end('add1') + 0.2, 780, 380);
  d.pop(clashG, at('clash1') + 0.05, end('clash1') + 0.25, 780, 385);
  d.pop(cCond, at('cond1') + 0.05, end('cond1') + 0.2, 785, 380);
  d.pop(exSteps, at('ex1') + 0.05, end('ex1') + 0.2, 780, 385);
  d.pop(treeG, at('tree1') + 0.05, end('tree1') + 0.25, 780, 385);
  d.pop(revSteps, at('rev1') + 0.05, end('rev1') + 0.2, 780, 385);
  d.pop(cTool, at('tool1') + 0.05, end('tool1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('clash1') && t <= end('clash1') + 0.3) {
      const f = clamp((t - at('clash1')) / Math.max(1, end('clash1') - at('clash1')));
      const pX = P(t, at('clash1') + 2.4, 0.5, easeOut);
      op(meX, clamp(pX * 2));
      op(cME_B, 1 - 0.55 * pX);
      op(cME_A, 0.8 + 0.2 * wave(t, 1.4));
      op(indGlow, 0.5 + 0.5 * wave(t, 1.1));
    }
    if (t >= at('ex1') && t <= end('ex1') + 0.3) {
      const f = clamp((t - at('ex1')) / Math.max(1, end('ex1') - at('ex1')));
      exSteps.step(1 + f * 4.2);
    }
    if (t >= at('tree1') && t <= end('tree1') + 0.3) {
      const f = clamp((t - at('tree1')) / Math.max(1, end('tree1') - at('tree1')));
      op(brRR, clamp(f * 5)); op(brRB, clamp(f * 5));
      op(brBR, clamp((f - 0.15) * 5)); op(brBB, clamp((f - 0.15) * 5));
      op(outRR, clamp((f - 0.32) * 5));
      op(outBB, clamp((f - 0.52) * 5));
    }
    if (t >= at('rev1') && t <= end('rev1') + 0.3) {
      const f = clamp((t - at('rev1')) / Math.max(1, end('rev1') - at('rev1')));
      revSteps.step(1 + f * 4.2);
    }
  };
});
