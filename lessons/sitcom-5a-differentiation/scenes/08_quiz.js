/* Scene 8: Quick-fire quiz + callback stinger.
   Uses ibmaaQuizScene (which cleanly hides outro before sting1) plus bespoke
   Chain & Concavity Club stinger panel where Isha catches herself on d/dx(sin 3x)! */
scene('quiz', S => {
  const { at, mid } = S;
  const stg = G(S.root);
  const panel = G(stg);
  E('rect', { x: -345, y: -185, width: 690, height: 370, rx: 24, fill: 'rgba(15,23,42,0.96)', stroke: IBMAA.accent, 'stroke-width': 4 }, panel);
  T(panel, 0, -124, 'TOPIC 5A LOCKED DOWN  ·  IB MATHS ROOM A1', { size: 21, weight: 800, anchor: 'middle', fill: IBMAA.gold, ls: 0.8 });
  const pass = T(panel, 0, -24, 'CHAIN & CONCAVITY CLUB', { size: 42, weight: 800, anchor: 'middle', fill: '#56D69B' });
  const score = chip(panel, '5 / 5  ·  RADIANS  ·  SIGN CHANGE  ·  D–E–D–S!', { size: 19.5, fill: '#14532D', stroke: '#56D69B', sw: 3, color: '#FFFFFF' });
  tr(score, 0, 44);
  const sub = T(panel, 0, 128, '"d/dx(sin 3x) = cos 3x — WAIT, × 3! Locked!" — Isha', { size: 21.5, weight: 700, anchor: 'middle', fill: '#FFE45C', font: FB });

  const base = ibmaaQuizScene(S, {
    accent: IBMAA.gold,
    extra: t => {
      if (stg.parentNode.lastChild !== stg) stg.parentNode.appendChild(stg);
      const on = t >= at('sting1') - 0.05;
      op(stg, on ? 1 : 0);
      if (!on) return;
      ibmaaPop(panel, t, at('sting1'), 760, 395);
      op(pass, 0.35 + 0.65 * P(t, at('sting1') + 0.25, 0.35, pop));
      op(score, P(t, mid('sting1', 0.4), 0.3, pop));
      op(sub, P(t, mid('sting2', 0.3), 0.35, linear));
    },
  });
  return base;
});
