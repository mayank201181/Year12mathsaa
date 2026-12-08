# Proof Or Consequences — Episode 7 Storyboard
**Topic:** `5a-differentiation` — Topic 5A: Limits, Differentiation, Curve Sketching & Optimization  
**Episode Title:** *Chain Reaction!*  
**Kit:** `["sitcom", "ibmaa"]` · **Cast:** Isha (`isha`), Dr Wong (`dr_wong`), Sigma (`sigma`), Euler (`euler`), Normal (`norm`), Narrator (`narr`)  
**Canvas:** 1200 × 750 · Top-left `x < 560, y < 100` kept clear for chapter tag; cast left (`x ≈ 205–245`), cards/diagrams right (`x ≈ 760–785`).

---

## 00 `cold`: Chain Reaction! (`card: False`)
Set: `ibmaaRoom` → Confessionals (`sigma`, `euler`, `norm`) → `ibmaaTitle`.
- **`open`:** Wide push-in on IB Maths Room A1 with location pill: Topic 5A Calculus — Differentiation, Curve Sketching & Optimization (SL & HL).
- **`isha1`:** Smug Isha on left; card on right lists her 4 Topic 5A blunders (`d/dx(sin 2x) = cos 2x`, `(uv)' = u'v'`, `f''(0) = 0` on `y = x⁴` proves inflection, and blind L'Hôpital on `(x²+1)/(x+1)` at `x = 1`). Lower-third for Isha.
- **`wong1`:** Deadpan Dr Wong + shocked Isha; camera shake + red stamp `0 / 4  CHAIN ALERT`. Lower-third for Dr Wong.
- **`sig1`:** Sigma confessional + **SHOWPIECE MINI-VISUAL**: animated secant chord pivoting into the tangent line as `h → 0` and locking L'Hôpital strictly behind a `0/0` or `∞/∞` gate. Lower-third for Sigma.
- **`eul1`:** Euler confessional + card contrasting perpendicular normal `m_N = −1/m_T` against tangent, plus HL implicit circle `x² + y² = 25` (`dy/dx = −x/y`) and inverse-trig rules. Lower-third for Euler.
- **`nrm1`:** Normal confessional + card showing sign-change inflection proof, optimization verification, `v · a` speeding-up check, and HL related rates `D–E–D–S`. Lower-third for Normal.
- **`isha2`:** Shocked Isha in Room A1; emergency red-tab card before Paper 1 & 2 mock.
- **`title`:** `ibmaaTitle` ("PROOF OR CONSEQUENCES — Episode 7: Chain Reaction!") with all 5 cast lined up along the bottom strip.

---

## 01 `rules`: 5A Limits, rules & tangents [SL]
Set: `ibmaaStageBg` / `ibmaaRoom` / confessionals.
- **`lim1`:** **SHOWPIECE:** Animated curve `y = f(x)` with moving point `Q(x₀ + h)` sliding down toward `P(x₀)` as `h → 0`, rotating dashed secant chords into the solid indigo tangent line (`m_T = f'(x₀)`), alongside the drone average-speed box `(5(2+h)² − 20)/h = 20 + 5h → 20 m s⁻¹`.
- **`std1`:** Standard SL derivatives card (`xⁿ → n xⁿ⁻¹`, rewrite `√x = x^(1/2)` and `1/x² = x⁻²`, `eˣ`, `ln x → 1/x`, `sin x → cos x`, `cos x → −sin x`) with glowing **RADIANS ONLY** lock explaining the awkward `π/180` degree factor.
- **`cpq1`:** Animated growing-rectangle visual (`A = uv`, strips `v du` + `u dv`, vanishing corner `du dv → 0`) + Chain, Product (`u'v + uv'`, NEVER `u'v'`), and Quotient (`(v u' − u v')/v²`, **"Lo-D-Hi minus Hi-D-Lo, square the bottom and away we go!"**) panel.
- **`ex1`:** Animated 4-step Product + Chain worked example for `f(x) = x² e^(3x−1)`: `u' = 2x`, `v' = 3 e^(3x−1)`, factor `x(2 + 3x)e^(3x−1)`, evaluate `f'(1/3) = 1`, plus chain-rule alert on `g(x) = (2x−1)³ → g'(2) = 54`.
- **`ex2`:** Animated 4-step Quotient Rule worked example for `y = (3x − 2)/(x² + 1)` → `(-3x² + 4x + 3)/(x² + 1)²` → `1` at `x = 1`, plus single-term denominator split strategy `(3x² − 5)/x = 3x − 5x⁻¹`.
- **`tan1`:** Animated tangent & perpendicular normal diagram for `y = ln(2x − 3)` at `P(2, 0)` (`m_T = 2 → y = 2x − 4`; `m_N = −1/2 → y = −(1/2)x + 1`; right-angle box `m_T m_N = −1`), horizontal tangent (`m_T = 0 → x = x₀`), optics mirrors note, and red strike-through on leaving `x` inside `m` (`y − 8 = 3x²(x − 2)` vs `12(x − 2)`).

---

## 02 `curves`: 5A Curves, concavity & inflection [SL]
Set: `ibmaaStageBg` / `ibmaaRoom` / confessionals.
- **`stat1`:** `ibmaaCompare`: First Derivative Sign Test (always decisive: `+ → −` max, `− → +` min, same sign = stationary inflection) vs Second Derivative Test (`f''(c) < 0` max frown `∩`, `f''(c) > 0` min cup `∪`, `f''(c) = 0` **INCONCLUSIVE**!).
- **`align1`:** **SHOWPIECE:** Vertically aligned 3-tier animated graphs of `f(x) = x³ − 3x`, `f'(x) = 3x² − 3`, and `f''(x) = 6x` with synchronized animated tracer dots crossing `x = −1` (Max), `x = 0` (Inflection with non-zero steepest gradient `f'(0) = −3`!), and `x = 1` (Min), highlighting the `f''` sign flip `− → +` (Frown `∩` → Cup `∪`).
- **`trap1`:** **SHOWPIECE 2:** Three-panel false-inflection trap comparing `f(x) = x³` (`f'' = 6x` flips sign → TRUE inflection ✓), `g(x) = x⁴` (`g'' = 12x² ≥ 0` no flip → local min ✗), and `h(x) = −x⁴` (`h'' = −12x² ≤ 0` no flip → local max ✗) — all with `y'(0) = 0` AND `y''(0) = 0`!
- **`cub1`:** Worked Example `ibmaaSteps` for `f(x) = x³ − 6x² + 9x + 2`: local max `(1, 6)`, local min `(3, 2)`, verified inflection `(2, 4)` at midpoint `x = −b/(3a) = 2`, plus epidemic daily-cases peak real-world callout.
- **`fprime1`:** Classic Paper 1 trap visual: **Given a graph of `f'(x)` (NOT `f(x)`!)** — x-axis crossings of `f'` give local extrema of `f`, turning points of `f'` give points of inflection of `f`, plus Paper 2 TI-Nspire `Analyze Graph → Zero` to 3 s.f.

---

## 03 `optkin`: 5A Optimization & kinematics [SL]
Set: `ibmaaStageBg` / `ibmaaRoom` / confessionals.
- **`opt1`:** 3-step Optimization card: (1) Express `Q(x)` via constraint + physical domain; (2) Solve `dQ/dx = 0` inside domain; (3) Justify max/min via `d²Q/dx²` or sign chart AND check closed-interval endpoints to secure the R1 mark!
- **`cyl1`:** **SHOWPIECE:** Animated closed cylinder geometry morphing dimensions (`V = π r² h = 128π cm³ → h = 128/r²`) paired with live surface-area curve `A(r) = 2π r² + 256π/r` locking onto its global minimum at `r = 4 cm, h = 8 cm, A = 96π cm²` (`d²A/dr² = 12π > 0`), with 330 mL beverage can optimization callout.
- **`kin1`:** Kinematics chain diagram: `s(t) → v(t) = ds/dt → a(t) = dv/dt = d²s/dt²`, plus `[HL]` `a = v dv/ds`, instantaneous rest (`v = 0`), direction reversal (`v` changes sign; displacement vs distance travelled), and aerospace Max-Q rocket throttling note.
- **`spd1`:** Animated velocity & acceleration sign-grid: **Same sign** (`v · a > 0`: `+,+` or `−,−`) = **SPEEDING UP**; **Opposite signs** (`v · a < 0`) = **SLOWING DOWN** — crossing out the misconception that `a < 0` always slows a particle down!
- **`kin2`:** Worked Kinematics Example `s(t) = t³ − 6t² + 9t` (`t ≥ 0`) with animated dual sign-bar timeline for `v(t) = 3(t−1)(t−3)` and `a(t) = 6(t−2)`: rest at `t = 1 s, 3 s`; speeding up on `1 < t < 2` (both `−`) and `t > 3` (both `+`).

---

## 04 `lhopital`: 5A First principles & L'Hôpital [HL]
Set: `ibmaaStageBg` / confessionals (clear `[HL]` badges on every card!).
- **`fp1`:** `[HL]` First principles definition `f'(x) = lim_(h→0) (f(x+h) − f(x))/h` + 4 algebraic toolkits (expand polynomial, common denominator, conjugate, trig standard limits `sin h / h → 1` and `(cos h − 1)/h → 0`) + zero-mark warning against dropping `lim` early or using L'Hôpital circularly.
- **`fp2`:** `[HL]` Animated 4-step conjugate rationalisation proof of `f(x) = √x` (`x > 0`): multiply by `(√(x+h) + √x)/(√(x+h) + √x)`, cancel `h`, substitute `h = 0` → `1/(2√x)`.
- **`cont1`:** **SHOWPIECE:** `[HL]` Animated 3-panel Continuity vs Differentiability display: (1) Smooth join (`Cont ✓, Diff ✓, f'₋ = f'₊`), (2) Sharp corner `|x|` (`Cont ✓, Diff ✗, m = −1 vs +1`), (3) Jump break (`Cont ✗, Diff ✗`) — locking in `Differentiable ⇒ Continuous`, NOT the converse!
- **`pw1`:** `[HL]` Worked piecewise proof (`a x² + b x` for `x ≤ 1`, `3x + 2` for `x > 1`): continuity `a + b = 5`, matching slopes `2a + b = 3`, solve `a = −2, b = 7`.
- **`lh1`:** `[HL]` L'Hôpital's Rule gate card: state indeterminate `0/0` or `∞/∞` BEFORE EVERY step, differentiate top & bottom SEPARATELY (`f'(x)/g'(x)`, NEVER quotient rule!), tangent-ratio intuition `f'(a)/g'(a)`, and red strike-through on blind L'Hôpital for `lim_(x→1) (x²+1)/(x+1) = 1` (not `2`!).
- **`lh2`:** `[HL]` Animated repeated L'Hôpital worked example `lim_(x→0) (e^(2x) − 1 − 2x)/x²`: `0/0 → (2e^(2x) − 2)/(2x)` → still `0/0 → 4e^(2x)/2 = 2`, plus `(1 − cos x)/x² → 1/2` and `0 · ∞` rewrite `x² ln x = (ln x)/x⁻²`.

---

## 05 `implicit`: 5A Implicit & related rates [HL]
Set: `ibmaaStageBg` / confessionals (clear `[HL]` badges on every card!).
- **`imp1`:** `[HL]` Animated circle `x² + y² = 25` drawing radius `(0,0) → (3,4)` (`m = 4/3`) and perpendicular tangent (`m = −3/4`), pulsing vertical tangents at `(±5, 0)` where `y = 0`, and crossing out the classic blunder `2x + 2y(dy/dx) = 25` (`d/dx(25) = 0`!).
- **`imp2`:** `[HL]` Worked implicit example `x² + xy + y² = 7` at `(1, 2)`: product rule on `xy`, chain rule on `y²`, immediate substitution `(1, 2)` → `4 + 5(dy/dx) = 0 → dy/dx = −4/5`, plus note on differentiating again for `d²y/dx²`.
- **`rr1`:** `[HL]` Animated **D–E–D–S** workflow (`Diagram → Equation → Differentiate w.r.t. t → Substitute`), golden timing warning ("NEVER plug in snapshot numbers before `d/dt`!"), negative sign rule for shrinking/leaking, and roadside LiDAR tracking real-world callout.
- **`cone1`:** **SHOWPIECE:** `[HL]` Animated inverted conical water tank (`R = 3 m, H = 6 m`) filling smoothly as `h(t)` rises! Similar-triangle callout `r/h = 1/2 → V = (π/12)h³`, differentiate `dV/dt = (π/4)h²(dh/dt)`, substitute `dV/dt = 2π` and `h = 4` → `dh/dt = 1/2 m min⁻¹`.
- **`lad1`:** `[HL]` Animated sliding ladder against a vertical wall (`L` constant): top slides down (`dy/dt < 0`), base glides right (`dx/dt > 0`), live equation `x² + y² = L² → x(dx/dt) + y(dy/dt) = 0` showing opposite rate signs.

---

## 06 `extderiv`: 5A Extended trig & inverse [HL]
Set: `ibmaaStageBg` / confessionals (clear `[HL]` badges on every card!).
- **`trig1`:** `[HL]` Four-row reciprocal & tangent trig card (`tan x → sec²x`, `sec x → sec x tan x`, `csc x → −csc x cot x`, `cot x → −csc²x`) with glowing **"Every 'Co-' gets a Minus!"** badge.
- **`exp1`:** `[HL]` General base exponentials & logs (`a > 0, a ≠ 1`): animated rewrite `aˣ = e^(x ln a) → aˣ ln a` and `logₐ x = (ln x)/(ln a) → 1/(x ln a)`, highlighting `e` as the unique base where `ln e = 1`.
- **`inv1`:** `[HL]` Animated 4-step implicit proof of `d/dx(arcsin x) = 1/√(1 − x²)` (`sin y = x`, `cos y > 0` on `(−π/2, π/2)`) paired with full inverse-trig reference box (`arcsin`, `arccos` negative, `arctan`).
- **`inv2`:** `[HL]` Worked chain-rule example `f(x) = arctan(2x) + 3ˣ → 2/(1 + 4x²) + 3ˣ ln 3`, plus red-vs-green trap comparison for `d/dx(arctan(3x))`: crossing out `1/(1 + 3x²)` and locking in `3/(1 + 9x²)`!

---

## 07 `recap`: Save yourself some marks (`short: "★"`)
Set: `ibmaaRoom` → 6 rapid confessionals.
- **`intro`:** Banner card: 4 Topic 5A memory hooks + 6 Paper 1 & 2 IB examiner traps.
- **`hooks`:** 4 stacked ticked cards appearing in sequence (`Lo-D-Hi minus Hi-D-Lo`, `f″ Positive = Cup / Negative = Frown`, `[HL] Every 'Co-' gets a Minus!`, `[HL] D–E–D–S`).
- **`t1`–`t6`:** 6 rapid confessional trap cards (`✗` vs `✓`) covering all 8 `examMistakes` in `guide.ts`: RAD mode & chain inner derivative, quotient rule order & product rule, reading `f'(x)` graphs & false inflection `x⁴`, optimization R1 justification & kinematics `v·a`, HL first-principles circular L'Hôpital & blind L'Hôpital, and HL early related-rates substitution / `d/dx(const) = 0` / `arctan(3x)` squaring trap.

---

## 08 `quiz`: Quick-fire quiz (`short: "?"`)
Uses `ibmaaQuizScene(S, { accent: IBMAA.gold, extra })` (hides `outro` before `sting1`), plus celebratory **CHAIN & CONCAVITY CLUB** stinger panel on `sting1`–`sting2`.
- **`intro`:** Quiz welcome.
- **`q1`–`a5`:** 5 rapid SL + HL questions (`pause: 4.0` on every `q`), timer ring, green ticked answer reveal.
- **`outro`:** Dr Wong sends learners to **Practise** for Quick check, flashcards, drills, and AI-marked IB exam questions.
- **`sting1`–`sting2`:** Callback stinger panel (`5 / 5 · CHAIN & CONCAVITY CLUB`) where Isha starts celebrating `d/dx(sin 3x) = cos 3x` and catches herself mid-sentence (`times 3 — inner derivative locked!`).
