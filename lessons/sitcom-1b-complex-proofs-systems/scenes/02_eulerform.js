/* Scene 2: 1B Polar, Euler & De Moivre [HL].
   Three forms & (1 + i)^n spiral predicting (1 + i)^8 = 16, Strict polar sign gates,
   SHOWPIECE Animated Polar Multiplication & Rotation (MM-AA), De Moivre's Theorem,
   Worked example (1 - sqrt(3)i)^6 = 64, Triple-angle cos(3theta) proof,
   and Power-reduction identities + AC phasors & quantum amplitudes. */
scene('eulerform', S => {
  const { at, end } = S;
  const d = ibmaaDirector(S);

  d.add('room', ibmaaRoom(d.bg));
  d.add('stage', ibmaaStageBg(d.bg));
  d.who('isha'); d.who('dr_wong'); d.who('euler'); d.who('sigma');

  // 1. Three Forms & (1 + i)^n Spiral Panel ('form1')
  const formG = G(d.fg);
  E('rect', { x: -355, y: -220, width: 710, height: 440, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.sky, 'stroke-width': 4 }, formG);
  T(formG, 0, -176, '[HL] THREE EQUIVALENT FORMS OF z  (a = r cos θ, b = r sin θ)', { size: 20, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  const forms = [
    ['CARTESIAN', 'z = a + bi', 'Add, subtract, Re & Im', '#94A3B8'],
    ['POLAR', 'z = r(cos θ + i sin θ) = r cis θ', 'Trig identities & Cartesian', '#38BDF8'],
    ['EULER', 'z = r e^(iθ)   (e^(iθ) = cos θ + i sin θ)', 'Multiply, powers & roots!', '#56D69B'],
  ];
  forms.forEach(([tag, eq, use, col], i) => {
    const y = -132 + i * 74;
    E('rect', { x: -328, y, width: 656, height: 60, rx: 12, fill: 'rgba(30,41,59,0.9)', stroke: col, 'stroke-width': 2.5 }, formG);
    T(formG, -310, y + 37, tag, { size: 17, weight: 800, fill: col });
    T(formG, -178, y + 37, eq, { size: 18, weight: 800, fill: '#FFFFFF' });
    T(formG, 314, y + 37, use, { size: 15, weight: 700, anchor: 'end', fill: '#CBD5E1', font: FB });
  });

  // Bottom spiral discovery strip: (1+i)^1 -> 2i -> -2+2i -> -4 -> (1+i)^8 = 16
  E('rect', { x: -328, y: 98, width: 656, height: 96, rx: 14, fill: 'rgba(245,183,49,0.14)', stroke: IBMAA.gold, 'stroke-width': 2.5 }, formG);
  T(formG, 0, 128, 'DISCOVERY: Each ×(1 + i) scales by √2 and rotates by +π/4!', { size: 18, weight: 800, anchor: 'middle', fill: '#FFE45C' });
  const powNodes = ['(1+i)¹', '(1+i)²=2i', '(1+i)³', '(1+i)⁴=−4', '(1+i)⁸ = 16!'];
  const powEls = powNodes.map((lbl, i) => {
    const pg = G(formG); tr(pg, -252 + i * 126, 166);
    E('rect', { x: -56, y: -18, width: 112, height: 34, rx: 8, fill: i === 4 ? 'rgba(34,197,94,0.28)' : 'rgba(56,189,248,0.2)', stroke: i === 4 ? '#56D69B' : '#38BDF8', 'stroke-width': 2 }, pg);
    T(pg, 0, 6, lbl, { size: 15, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
    return pg;
  });

  // 2. Strict Polar Sign Gates ('sign1')
  const cSign = ibmaaCard(d.fg,
    '**[HL] STRICT POLAR SIGN GATES (BEFORE DE MOIVRE!):**\n• Require **r > 0** AND a **+** sign between **cos θ** and **i sin θ**!\n• **2(cos θ − i sin θ)** = **2(cos(−θ) + i sin(−θ)) = 2 e^(−iθ)**\n• **−3 e^(iπ/4)** = **3 e^(i(π/4 − π)) = 3 e^(−3iπ/4)**\n• **(sin θ + i cos θ)ⁿ** → rewrite as **[cos(π/2 − θ) + i sin(π/2 − θ)]ⁿ** FIRST!',
    { w: 715, size: 21.5, tab: 'HL · POLAR SIGN GATES', tabCol: '#B91C1C', stroke: IBMAA.rose, boldFill: '#FFE45C' });

  // 3. SHOWPIECE: Animated Polar Multiplication & Rotation (MM-AA) ('mult1')
  const rotG = G(d.fg);
  E('rect', { x: -355, y: -225, width: 710, height: 450, rx: 22, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.gold, 'stroke-width': 4 }, rotG);
  T(rotG, 0, -182, '[HL] MM-AA: MODULI MULTIPLY, ARGUMENTS ADD', { size: 22, weight: 800, anchor: 'middle', fill: '#FFE45C' });

  // Polar diagram on left centred at (-115, -5)
  const rx = -115, ry = -5;
  [48, 96, 138].forEach(rad => E('circle', { cx: rx, cy: ry, r: rad, fill: 'none', stroke: 'rgba(148,163,184,0.22)', 'stroke-width': 1.8, 'stroke-dasharray': '4 4' }, rotG));
  E('line', { x1: rx - 165, y1: ry, x2: rx + 165, y2: ry, stroke: '#94A3B8', 'stroke-width': 2 }, rotG);
  E('line', { x1: rx, y1: ry - 145, x2: rx, y2: ry + 145, stroke: '#94A3B8', 'stroke-width': 2 }, rotG);
  T(rotG, rx + 158, ry - 10, 'Re', { size: 15, weight: 800, anchor: 'end', fill: '#CBD5E1' });
  T(rotG, rx + 8, ry - 130, 'Im', { size: 15, weight: 800, fill: '#CBD5E1' });

  // Fixed z1 at angle pi/6 (30 deg), r1 = 80
  const a1 = Math.PI / 6, r1 = 82;
  const x1 = rx + r1 * Math.cos(a1), y1 = ry - r1 * Math.sin(a1);
  E('line', { x1: rx, y1: ry, x2: x1, y2: y1, stroke: '#38BDF8', 'stroke-width': 4, 'stroke-linecap': 'round' }, rotG);
  E('circle', { cx: x1, cy: y1, r: 7, fill: '#38BDF8', stroke: '#FFFFFF', 'stroke-width': 2 }, rotG);
  T(rotG, x1 + 12, y1 - 8, 'z₁ (r₁, θ₁)', { size: 16, weight: 800, fill: '#7DD3FC' });

  // Animated product vector sweeping from z1 to z1*z2 at angle 2pi/3 (120 deg), r1*r2 = 136
  const sweepArc = E('path', { d: '', fill: 'none', stroke: '#56D69B', 'stroke-width': 3.5 }, rotG);
  const vecP = E('line', { x1: rx, y1: ry, x2: x1, y2: y1, stroke: '#56D69B', 'stroke-width': 5, 'stroke-linecap': 'round' }, rotG);
  const dotP = E('circle', { cx: x1, cy: y1, r: 8, fill: '#56D69B', stroke: '#FFFFFF', 'stroke-width': 2.5 }, rotG);
  const lblP = T(rotG, rx - 82, ry - 136, 'z₁z₂ (r₁r₂, θ₁+θ₂)', { size: 15, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const lblRot = T(rotG, rx + 4, ry - 70, '+α', { size: 18, weight: 800, fill: '#FFE45C' });

  // Right formulas box
  E('rect', { x: 88, y: -140, width: 246, height: 274, rx: 14, fill: 'rgba(30,41,59,0.92)', stroke: IBMAA.sky, 'stroke-width': 2.5 }, rotG);
  T(rotG, 211, -106, 'MULTIPLY (MM-AA)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#56D69B' });
  T(rotG, 211, -74, 'r₁r₂ e^(i(θ₁ + θ₂))', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rotG, 211, -42, 'Scale ×r, rotate +α', { size: 16, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  E('line', { x1: 108, y1: -20, x2: 314, y2: -20, stroke: '#475569', 'stroke-width': 2 }, rotG);
  T(rotG, 211, 12, 'DIVIDE (MD-AS)', { size: 17.5, weight: 800, anchor: 'middle', fill: '#38BDF8' });
  T(rotG, 211, 44, '(r₁/r₂) e^(i(θ₁ − θ₂))', { size: 20, weight: 800, anchor: 'middle', fill: '#FFFFFF' });
  T(rotG, 211, 76, 'Divide moduli, sub angles', { size: 15.5, weight: 700, anchor: 'middle', fill: '#CBD5E1', font: FB });
  T(rotG, 211, 114, 'Adjust ±2π into (−π, π]', { size: 16, weight: 800, anchor: 'middle', fill: '#FFE45C', font: FB });

  // Footer
  E('rect', { x: -325, y: 152, width: 650, height: 48, rx: 10, fill: 'rgba(34,197,94,0.14)', stroke: '#56D69B', 'stroke-width': 2 }, rotG);
  T(rotG, 0, 183, 'Multiplying by w = r e^(iα) enlarges by r and rotates anticlockwise by α!', { size: 16, weight: 800, anchor: 'middle', fill: '#56D69B', font: FB });

  // 4. De Moivre's Theorem ('dmv1')
  const cDmv = ibmaaCard(d.fg,
    "**[HL] DE MOIVRE'S THEOREM (FOR EVERY INTEGER n ∈ ℤ):**\n• **[r(cos θ + i sin θ)]ⁿ = rⁿ(cos(nθ) + i sin(nθ))**\n• Equivalently: **(r e^(iθ))ⁿ = rⁿ e^(inθ)**\n• **Why it works:** Multiplying by **cos θ + i sin θ** is a pure rotation by **θ** — repeating it **n** times rotates by **nθ**!",
    { w: 715, size: 22.5, tab: "HL · DE MOIVRE'S THEOREM", tabCol: '#6D28D9', stroke: IBMAA.violet, boldFill: '#FFE45C' });

  // 5. Worked Example: (1 - sqrt(3)i)^6 = 64 ('pow1')
  const powEx = ibmaaSteps(d.fg, '[HL] WORKED EXAMPLE: EVALUATE (1 − √3 i)⁶', [
    ['QUADRANT', 'a = 1 > 0, b = −√3 < 0  →  **Q4**'],
    ['EULER FORM', 'r = √(1 + 3) = **2**,  θ = −arctan(√3) = **−π/3**'],
    ['DE MOIVRE', 'z⁶ = 2⁶ e^(6(−iπ/3)) = **64 e^(−2iπ)**'],
    ['CARTESIAN', '64(cos(−2π) + i sin(−2π)) = 64(1 + 0i) = **64**'],
  ], { w: 720, stroke: IBMAA.emerald });

  // 6. Worked Example: Triple-angle cos(3theta) ('trig1')
  const trigEx = ibmaaSteps(d.fg, '[HL] PROVE: cos(3θ) = 4 cos³θ − 3 cos θ', [
    ['DE MOIVRE', 'cos(3θ) + i sin(3θ) = **(cos θ + i sin θ)³**'],
    ['EXPAND', 'cos³θ + 3i cos²θ sin θ − 3 cos θ sin²θ − i sin³θ'],
    ['REAL PART', 'Equate Re:  **cos(3θ) = cos³θ − 3 cos θ sin²θ**'],
    ['SUB sin²θ', 'Use 1 − cos²θ  →  **4 cos³θ − 3 cos θ**  (Q.E.D.!)'],
  ], { w: 720, stroke: IBMAA.sky });

  // 7. Power-Reduction & Real-World Compare ('red1')
  const cRed = ibmaaCompare(d.fg,
    { title: 'POWER REDUCTION (z = e^iθ)', col: '#A78BFA', body: '**Unit modulus: z⁻¹ = e^(−iθ)**\n• **z + z⁻¹ = 2 cos θ**\n• **z − z⁻¹ = 2i sin θ**\n• **zⁿ + z⁻ⁿ = 2 cos(nθ)**\n• **zⁿ − z⁻ⁿ = 2i sin(nθ)**' },
    { title: 'REAL-WORLD EULER FORM', col: '#56D69B', body: '**AC Circuits & Phasors:**\n• **V = V₀ e^(iωt)** keeps Ohm linear!\n**Quantum Amplitudes:**\n• **ψ = r e^(iφ)** gives probability **|ψ|² = ψ · ψ∗**!' },
    { w: 725 });

  d.shot(0, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'happy' } } })
    .shot(at('sign1') - 0.05, { conf: 'dr_wong', cast: { dr_wong: { x: 245, y: 455, s: 1.0, mood: 'annoyed' } } })
    .shot(at('mult1') - 0.05, { set: 'stage', cast: { euler: { x: 205, y: 470, s: 0.96, mood: 'smug' } } })
    .shot(at('dmv1') - 0.05, { conf: 'sigma', cast: { sigma: { x: 245, y: 440, s: 1.0, mood: 'happy' } } })
    .shot(at('pow1') - 0.05, { set: 'stage', cast: { isha: { x: 205, y: 495, s: 0.95, mood: 'happy' } } })
    .shot(at('trig1') - 0.05, { set: 'stage', cast: { dr_wong: { x: 205, y: 495, s: 0.95, mood: 'neutral' } } })
    .shot(at('red1') - 0.05, { set: 'room', cast: { sigma: { x: 205, y: 470, s: 0.96, mood: 'happy' } } });

  d.pop(formG, at('form1') + 0.05, end('form1') + 0.2, 780, 385);
  d.pop(cSign, at('sign1') + 0.05, end('sign1') + 0.2, 785, 375);
  d.pop(rotG, at('mult1') + 0.05, end('mult1') + 0.25, 780, 385);
  d.pop(cDmv, at('dmv1') + 0.05, end('dmv1') + 0.2, 785, 375);
  d.pop(powEx, at('pow1') + 0.05, end('pow1') + 0.2, 780, 385);
  d.pop(trigEx, at('trig1') + 0.05, end('trig1') + 0.2, 780, 385);
  d.pop(cRed, at('red1') + 0.05, end('red1') + 0.3, 780, 380);

  return t => {
    d.upd(t);
    if (t >= at('form1') && t <= end('form1') + 0.3) {
      const f = clamp((t - at('form1')) / Math.max(1, end('form1') - at('form1')));
      powEls.forEach((pg, i) => op(pg, clamp(f * 8 - i * 0.8)));
    }
    if (t >= at('mult1') && t <= end('mult1') + 0.3) {
      const f = clamp((t - at('mult1')) / Math.max(1, end('mult1') - at('mult1')));
      const p = easeOut(clamp(f * 1.35));
      const ang = lerp(a1, 2.05, p), rad = lerp(r1, 134, p);
      const px = rx + rad * Math.cos(ang), py = ry - rad * Math.sin(ang);
      attr(vecP, 'x2', px); attr(vecP, 'y2', py);
      attr(dotP, 'cx', px); attr(dotP, 'cy', py);
      const sr = 58;
      attr(sweepArc, 'd', `M ${(rx + sr * Math.cos(a1)).toFixed(1)} ${(ry - sr * Math.sin(a1)).toFixed(1)} A ${sr} ${sr} 0 0 0 ${(rx + sr * Math.cos(ang)).toFixed(1)} ${(ry - sr * Math.sin(ang)).toFixed(1)}`);
      op(lblP, clamp((p - 0.35) * 2.5));
      op(lblRot, clamp((p - 0.15) * 3));
    }
    if (t >= at('pow1') && t <= end('pow1') + 0.3) {
      const f = clamp((t - at('pow1')) / Math.max(1, end('pow1') - at('pow1')));
      powEx.step(1 + f * 4.2);
    }
    if (t >= at('trig1') && t <= end('trig1') + 0.3) {
      const f = clamp((t - at('trig1')) / Math.max(1, end('trig1') - at('trig1')));
      trigEx.step(1 + f * 4.2);
    }
  };
});
