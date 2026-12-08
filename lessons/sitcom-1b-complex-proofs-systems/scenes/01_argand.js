/* Scene 1: 1B Complex numbers & Argand [HL].
   Cartesian form & powers of i, Multiplication & Conjugate identities,
   Worked example realising denominator (7 + i)/(1 - 2i) = 1 + 3i & |z| = sqrt(10),
   SHOWPIECE Animated Argand Diagram with rotating vector z, conjugate reflection z∗ & principal arg (-pi, pi],
   4-Quadrant Rule panel, Worked example Q3 (-sqrt(3) - i), and Animated Argand Loci Trio (circle, ray, bisector). */
scene('argand', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('euler'); d.who('norm');

  // 1. Cartesian Form & Powers of i ('cart1')
  const cCart = ibmaaCard(d.fg,
    '**[HL] CARTESIAN FORM:  z = a + bi**\n• **x² + 2x + 5 = 0** → **(x + 1)² = −4** → **x = −1 ± 2i** (**i² = −1**)\n• **Re(z) = a ∈ ℝ** and **Im(z) = b ∈ ℝ** (NEVER include **i**!)\n• Equality: **a + bi = c + di ⇔ a = c** and **b = d**\n• 4-cycle of **i**: **i¹ = i · i² = −1 · i³ = −i · i⁴ = 1** (mod 4!)',
    { w: 710, size: 22, tab: 'HL · CARTESIAN & POWERS OF i', tabCol: '#0E7490', stroke: IBMAA.sky, boldFill: '#FFE45C' });

  // 2. Multiplication & Conjugate Identities ('conj1')
  const cConj = ibmaaCompare(d.fg,
    { title: 'MULTIPLY & CONJUGATE', col: '#38BDF8', body: '**(a+bi)(c+di) = (ac−bd)+(ad+bc)i**\n• Conjugate: **z∗ = a − bi**\n• Real product:\n  **z · z∗ = a² + b² = |z|² ∈ ℝ**\n• **(zw)∗ = z∗w∗**, **(z/w)∗ = z∗/w∗**' },
    { title: 'CONJUGATE IDENTITIES', col: '#56D69B', body: '**Extract real & imag parts:**\n• **Re(z) = (z + z∗) / 2**\n• **Im(z) = (z − z∗) / (2i)**\n• Pure real: **z = z∗**\n• Pure imag: **z = −z∗** (Re = 0)' },
    { w: 725 });

  // 3. Realising Denominator Worked Example ('div1')
  const divEx = ibmaaSteps(d.fg, '[HL] WORKED EXAMPLE: z = (7 + i) / (1 − 2i)', [
    ['CONJUGATE', 'Multiply top & bottom by **1 + 2i**'],
    ['NUMERATOR', '(7 + i)(1 + 2i) = 7 + 15i − 2 = **5 + 15i**'],
    ['DIVIDE', 'Denom 1² + 2² = **5**  →  **z = 1 + 3i**'],
    ['MODULUS', '|z| = √(1² + 3²) = **√10**  (check: √50/√5 = **√10**!)'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 4. SHOWPIECE: Animated Argand Diagram with Rotating Vector & Conjugate Reflection ('arg1')
  const planeG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, planeG);
  T(planeG, 0, -182, '[HL] THE ARGAND PLANE: MODULUS & PRINCIPAL ARGUMENT', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Axes centred at (-95, -5)
  const ax = -95, ay = -5, R = 132;
  for (let k = -2; k <= 2; k++) {
    E('line', { x1: ax + k * 55, y1: ay - 135, x2: ax + k * 55, y2: ay + 135, stroke: '#1E293B', 'stroke-width': 1.5 }, planeG);
    E('line', { x1: ax - 190, y1: ay + k * 55, x2: ax + 185, y2: ay + k * 55, stroke: '#1E293B', 'stroke-width': 1.5 }, planeG);
  }
  E('line', { x1: ax - 195, y1: ay, x2: ax + 190, y2: ay, stroke: '#CBD5E1', 'stroke-width': 2.5 }, planeG);
  E('line', { x1: ax, y1: ay - 140, x2: ax, y2: ay + 140, stroke: '#CBD5E1', 'stroke-width': 2.5 }, planeG);
  E('polygon', { points: `${ax + 194},${ay} ${ax + 182},${ay - 6} ${ax + 182},${ay + 6}`, fill: '#CBD5E1' }, planeG);
  E('polygon', { points: `${ax},${ay - 144} ${ax - 6},${ay - 132} ${ax + 6},${ay - 132}`, fill: '#CBD5E1' }, planeG);
  T(planeG, ax + 184, ay - 12, 'Re(z)', { size: 16, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(planeG, ax + 10, ay - 128, 'Im(z)', { size: 16, weight: 800, fill: '#CBD5E1' });
  E('circle', { cx: ax, cy: ay, r: R, fill: 'none', stroke: 'rgba(96,165,250,0.22)', 'stroke-width': 2, 'stroke-dasharray': '5 5' }, planeG);

  // Negative real axis +pi marker
  E('line', { x1: ax, y1: ay, x2: ax - R, y2: ay, stroke: '#F06A8A', 'stroke-width': 3.5, opacity: 0.7 }, planeG);
  T(planeG, ax - 138, ay - 12, 'arg = +π', { size: 15, weight: 800, anchor: 'middle', fill: '#FDA4AF' });

  // Projections, animated vector z, and conjugate reflection z*
  const projV = E('line', { x1: ax, y1: ay, x2: ax, y2: ay, stroke: '#64748B', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, planeG);
  const arcPos = E('path', { d: '', fill: 'none', stroke: '#38BDF8', 'stroke-width': 3.5 }, planeG);
  const arcNeg = E('path', { d: '', fill: 'none', stroke: '#F5B731', 'stroke-width': 3 }, planeG);
  const vecZ = E('line', { x1: ax, y1: ay, x2: ax + R, y2: ay, stroke: '#38BDF8', 'stroke-width': 4.5, 'stroke-linecap': 'round' }, planeG);
  const dotZ = E('circle', { cx: ax + R, cy: ay, r: 8, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2.5 }, planeG);
  const vecC = E('line', { x1: ax, y1: ay, x2: ax + R, y2: ay, stroke: '#F5B731', 'stroke-width': 3.5, 'stroke-dasharray': '7 4', 'stroke-linecap': 'round' }, planeG);
  const dotC = E('circle', { cx: ax + R, cy: ay, r: 7, fill: '#F5B731', stroke: '#FFFFFF', 'stroke-width': 2 }, planeG);
  const lblZ = T(planeG, ax + 115, ay - 88, 'z = a + bi', { size: 19, weight: 800, fill: '#7DD3FC' });
  const lblC = T(planeG, ax + 115, ay + 95, 'z∗ = a − bi', { size: 19, weight: 800, fill: '#FFE45C' });
  const lblR = T(planeG, ax + 34, ay - 54, 'r = |z|', { size: 17, weight: 800, fill: '#FFFFFF' });
  const lblTh = T(planeG, ax + 54, ay - 14, '+θ', { size: 17, weight: 800, fill: '#38BDF8' });
  const lblMTh = T(planeG, ax + 54, ay + 28, '−θ', { size: 17, weight: 800, fill: '#F5B731' });

  // Right info card inside Argand panel
  E('rect', { x: 112, y: -140, width: 222, height: 274, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: IBMAA.accent, 'stroke-width': 2.5 }, planeG);
  T(planeG, 223, -108, 'MODULUS LAWS', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(planeG, 223, -76, '|z| = √(a² + b²)', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(planeG, 223, -44, '|zw| = |z| |w|', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(planeG, 223, -14, '|z/w| = |z| / |w|', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  T(planeG, 223, 16, '|zⁿ| = |z|ⁿ', { size: 18, weight: 700, anchor: 'middle', fill: '#7DD3FC', font: FB });
  E('line', { x1: 132, y1: 38, x2: 314, y2: 38, stroke: '#475569', 'stroke-width': 2 }, planeG);
  T(planeG, 223, 66, 'PRINCIPAL arg(z)', { size: 17, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(planeG, 223, 96, '−π < arg(z) ≤ π', { size: 19, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(planeG, 223, 122, 'arg(−a) = +π, never −π', { size: 14.5, weight: 700, anchor: 'middle', fill: '#FDA4AF', font: FB });

  // Footer
  E('rect', { x: -325, y: 152, width: 650, height: 48, rx: 10, fill: 'rgba(245,183,49,0.14)', stroke: IBMAA.gold, 'stroke-width': 2 }, planeG);
  T(planeG, 0, 183, 'Apply modulus laws first · e.g. |(3+4i)⁵ / (1−i)⁴| = 5⁵ / 4 = 3125/4!', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // 5. 4-Quadrant Rule Visual ('quad1')
  const quadG = G(d.fg);
  E('rect', { x: -355, y: -215, width: 710, height: 430, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, quadG);
  T(quadG, 0, -172, '[HL] QUADRANT RULE FOR PRINCIPAL arg(z) ∈ (−π, π]', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  T(quadG, 0, -138, 'Sketch z = a + bi first · Acute reference angle α = arctan(|b| / |a|)', { size: 18.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  const qBoxes = [
    [-315, -112, 300, 108, 'Q2  (a < 0, b > 0)', 'θ = π − α', '#38BDF8'],
    [15, -112, 300, 108, 'Q1  (a > 0, b > 0)', 'θ = +α', '#56D69B'],
    [-315, 14, 300, 108, 'Q3  (a < 0, b < 0)', 'θ = −(π − α) = α − π', '#F5B731'],
    [15, 14, 300, 108, 'Q4  (a > 0, b < 0)', 'θ = −α', '#A78BFA'],
  ];
  const qEls = qBoxes.map(([x, y, w, h, top, form, col]) => {
    const qg = G(quadG);
    E('rect', { x, y, width: w, height: h, rx: 14, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 3 }, qg);
    T(qg, x + w / 2, y + 38, top, { size: 19, weight: 800, anchor: 'middle', fill: col });
    T(qg, x + w / 2, y + 80, form, { size: 24, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return qg;
  });
  E('rect', { x: -315, y: 138, width: 630, height: 54, rx: 12, fill: 'rgba(239,68,68,0.16)', stroke: '#FF6B6B', 'stroke-width': 2.5 }, quadG);
  T(quadG, 0, 172, 'TRAP:  z = −1 − i (Q3)  →  arg = −3π/4   (NEVER blind arctan(1) = π/4!)', { size: 18.5, weight: 800, anchor: 'middle', fill: '#FCA5A5', font: FB });

  // 6. Worked Example Q3: z = -sqrt(3) - i ('exq3')
  const q3Ex = ibmaaSteps(d.fg, '[HL] WORKED EXAMPLE (Q3): z = −√3 − i', [
    ['QUADRANT', 'a = −√3 < 0,  b = −1 < 0  →  **Quadrant III**'],
    ['MODULUS', '|z| = √((−√3)² + (−1)²) = √(3 + 1) = **2**'],
    ['ACUTE α', 'α = arctan(|−1| / |−√3|) = arctan(1/√3) = **π/6**'],
    ['ARG (Q3)', 'Measure clockwise: −(π − π/6) = **−5π/6** ∈ (−π, π]'],
  ], { w: 720, stroke: IBMAA.gold });

  // 7. Animated Argand Loci Trio ('loci1')
  const lociG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.teal, 'stroke-width': 4 }, lociG);
  T(lociG, 0, -176, '[HL] ARGAND LOCI: |z − w| = DISTANCE BETWEEN z AND w', { size: 21, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Panel A: Circle
  E('rect', { x: -332, y: -144, width: 208, height: 266, rx: 14, fill: 'rgba(56,189,248,0.1)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, lociG);
  T(lociG, -228, -112, 'CIRCLE', { size: 19, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  const locCirc = E('circle', { cx: -228, cy: -22, r: 54, fill: 'rgba(56,189,248,0.18)', stroke: '#38BDF8', 'stroke-width': 3.5 }, lociG);
  E('circle', { cx: -228, cy: -22, r: 5, fill: '#FFE45C' }, lociG);
  E('line', { x1: -228, y1: -22, x2: -178, y2: -44, stroke: '#FFE45C', 'stroke-width': 2.5 }, lociG);
  T(lociG, -206, -42, 'R', { size: 17, weight: 800, fill: '#FFE45C' });
  T(lociG, -228, 66, '|z − z₀| = R', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lociG, -228, 98, 'Centre z₀, radius R', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel B: Open Ray
  E('rect', { x: -104, y: -144, width: 208, height: 266, rx: 14, fill: 'rgba(167,139,250,0.1)', stroke: IBMAA.violet, 'stroke-width': 2.5 }, lociG);
  T(lociG, 0, -112, 'OPEN HALF-LINE', { size: 19, weight: 800, anchor: 'middle', fill: '#A78BFA' });
  E('line', { x1: -62, y1: 12, x2: 72, y2: 12, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, lociG);
  const locRay = E('line', { x1: -44, y1: 12, x2: 64, y2: -76, stroke: '#A78BFA', 'stroke-width': 4, 'stroke-linecap': 'round' }, lociG);
  E('circle', { cx: -44, cy: 12, r: 7, fill: '#0F172A', stroke: '#FFE45C', 'stroke-width': 3 }, lociG);
  T(lociG, 8, -2, 'α', { size: 18, weight: 800, fill: '#FFE45C' });
  T(lociG, 0, 66, 'arg(z − z₀) = α', { size: 18, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lociG, 0, 98, 'Excludes z₀ (open!)', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Panel C: Perpendicular Bisector
  E('rect', { x: 124, y: -144, width: 208, height: 266, rx: 14, fill: 'rgba(34,197,94,0.1)', stroke: '#56D69B', 'stroke-width': 2.5 }, lociG);
  T(lociG, 228, -112, 'PERP. BISECTOR', { size: 19, weight: 800, anchor: 'middle', fill: '#56D69B' });
  E('line', { x1: 162, y1: -28, x2: 294, y2: -14, stroke: '#64748B', 'stroke-width': 2, 'stroke-dasharray': '4 4' }, lociG);
  E('circle', { cx: 162, cy: -28, r: 6, fill: '#38BDF8' }, lociG);
  E('circle', { cx: 294, cy: -14, r: 6, fill: '#F06A8A' }, lociG);
  T(lociG, 162, -40, 'B', { size: 16, weight: 800, anchor: 'middle', fill: '#7DD3FC' });
  T(lociG, 294, -26, 'A', { size: 16, weight: 800, anchor: 'middle', fill: '#FDA4AF' });
  const locBis = E('line', { x1: 238, y1: -86, x2: 218, y2: 40, stroke: '#56D69B', 'stroke-width': 4, 'stroke-linecap': 'round' }, lociG);
  T(lociG, 228, 66, '|z − z₁| = |z − z₂|', { size: 17.5, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(lociG, 228, 98, 'Equidistant line', { size: 15, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });

  // Worked example footer
  E('rect', { x: -332, y: 140, width: 664, height: 58, rx: 12, fill: 'rgba(245,183,49,0.15)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, lociG);
  T(lociG, 0, 176, 'Example: |z − (2 + i)| = |z − (−4 + 3i)|  →  4y = 12x + 20  →  y = 3x + 5!', { size: 16.5, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  d.shot(0, { set: 'room', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('conj1') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('div1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('arg1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('quad1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'deadpan' } } })
    .shot(at('exq3') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('loci1') - 0.05, { set: 'room', cast: { norm: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(cCart, at('cart1') + 0.05, end('cart1') + 0.2, 780, 375);
  d.pop(cConj, at('conj1') + 0.05, end('conj1') + 0.2, 780, 380);
  d.pop(divEx, at('div1') + 0.05, end('div1') + 0.2, 780, 385);
  d.pop(planeG, at('arg1') + 0.05, end('arg1') + 0.25, 780, 385);
  d.pop(quadG, at('quad1') + 0.05, end('quad1') + 0.2, 785, 385);
  d.pop(q3Ex, at('exq3') + 0.05, end('exq3') + 0.2, 780, 385);
  d.pop(lociG, at('loci1') + 0.05, end('loci1') + 0.3, 780, 385);

  return t => {
    d.upd(t);
    if (t >= at('div1') && t <= end('div1') + 0.3) {
      const f = clamp((t - at('div1')) / Math.max(1, end('div1') - at('div1')));
      divEx.step(1 + f * 4.2);
    }
    if (t >= at('arg1') && t <= end('arg1') + 0.3) {
      const f = clamp((t - at('arg1')) / Math.max(1, end('arg1') - at('arg1')));
      const ang = lerp(0.18, 0.72, easeOut(clamp(f * 1.4))) + (S.reduce ? 0 : 0.08 * Math.sin(t * 2.1));
      const zx = ax + R * Math.cos(ang), zy = ay - R * Math.sin(ang), cy = ay + R * Math.sin(ang);
      attr(vecZ, 'x2', zx); attr(vecZ, 'y2', zy);
      attr(dotZ, 'cx', zx); attr(dotZ, 'cy', zy);
      attr(vecC, 'x2', zx); attr(vecC, 'y2', cy);
      attr(dotC, 'cx', zx); attr(dotC, 'cy', cy);
      attr(projV, 'x1', zx); attr(projV, 'y1', zy); attr(projV, 'x2', zx); attr(projV, 'y2', cy);
      const ar = 44;
      attr(arcPos, 'd', `M ${(ax + ar).toFixed(1)} ${ay} A ${ar} ${ar} 0 0 0 ${(ax + ar * Math.cos(ang)).toFixed(1)} ${(ay - ar * Math.sin(ang)).toFixed(1)}`);
      attr(arcNeg, 'd', `M ${(ax + ar).toFixed(1)} ${ay} A ${ar} ${ar} 0 0 1 ${(ax + ar * Math.cos(ang)).toFixed(1)} ${(ay + ar * Math.sin(ang)).toFixed(1)}`);
      attr(lblZ, 'x', zx + 12); attr(lblZ, 'y', zy - 8);
      attr(lblC, 'x', zx + 12); attr(lblC, 'y', cy + 16);
      attr(lblR, 'x', (ax + zx) / 2 - 22); attr(lblR, 'y', (ay + zy) / 2 - 16);
      op(lblTh, 1); op(lblMTh, 1);
    }
    if (t >= at('quad1') && t <= end('quad1') + 0.3) {
      const f = clamp((t - at('quad1')) / Math.max(1, end('quad1') - at('quad1')));
      qEls.forEach((el, i) => op(el, clamp(f * 6 - i * 0.55)));
    }
    if (t >= at('exq3') && t <= end('exq3') + 0.3) {
      const f = clamp((t - at('exq3')) / Math.max(1, end('exq3') - at('exq3')));
      q3Ex.step(1 + f * 4.2);
    }
    if (t >= at('loci1')) {
      const f = clamp((t - at('loci1')) / Math.max(1, end('loci1') - at('loci1')));
      attr(locCirc, 'r', lerp(12, 54, easeOut(clamp(f * 2.5))));
      const rp = easeOut(clamp((f - 0.2) * 2.5));
      attr(locRay, 'x2', lerp(-44, 64, rp)); attr(locRay, 'y2', lerp(12, -76, rp));
      const bp = easeOut(clamp((f - 0.4) * 2.5));
      attr(locBis, 'x2', lerp(238, 218, bp)); attr(locBis, 'y2', lerp(-86, 40, bp));
    }
  };
});
