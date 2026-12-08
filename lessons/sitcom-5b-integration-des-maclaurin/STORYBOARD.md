# Storyboard — Proof Or Consequences · Episode 8: Plus C or Bust!
**Topic:** `5b-integration-des-maclaurin` — Topic 5B: Integration, Volumes, Differential Equations & Maclaurin (IB DP Maths AA SL & HL)
**Cast:** Isha Kapoor (`isha`), Dr Wong (`dr_wong`), Sigma (`sigma`), Euler (`euler`), Normal (`norm`), Narrator (`narr`)
**Structure:** 9 scenes (`cold`, 6 teaching scenes, `recap`, `quiz`) · ~1,900 spoken words · ~12.0–13.0 min

---

## 0. `cold`: Plus C or Bust! (`card: False`)
Layout: IB Maths Room A1 (`ibmaaRoom`), cast confessionals (`ibmaaConf`), closing title card (`ibmaaTitle`).
- `open` (narr): Wide shot of IB Maths Room A1 with location pill: "IB Maths Room A1 · Singapore · Topic 5B: Integration, ODEs & Maclaurin (SL & HL)".
- `isha1` (isha): Smug Isha at board with warm-up card displaying 4 classic Topic 5B disasters (`∫ 1/(2x+3) dx = ln(2x+3)`, distance `0 m` on `v = 2t − 4`, washer `π∫(R − r)² dx`, `ln(1+x)` with `n!` denominators).
- `wong1` (dr_wong): Camera shakes; deadpan Dr Wong slams red stamp `0 / 4  +C ALERT` and red pill `TI-Nspire Mode: DEG ✗ → SWITCH TO RAD!`; shocked Isha right.
- `sig1` (sigma): **Mini-showpiece** in Sigma confessional — dual panel: animated Riemann bars refining under a curve (left) + HL LIATE & Maclaurin `xⁿ/n!` badge (right), crossing out `n!` on `ln(1+x)`.
- `eul1` (euler): Euler confessional with Volume & ODE lock card (`π∫y² dx`, `π∫x² dy`, washer `R² − r²`, separation / `y = vx` / integrating factor `μ(x)`).
- `nrm1` (norm): Normal confessional with SL+HL stakes card (displacement vs total distance, Singapore MRT braking, rocket nozzles, IV drips, calculator chips).
- `isha2` (isha): Shocked Isha grabs marker with panic card `+C LOCKED ON · RADIANS ON · WIPE THE BOARD!`.
- `title` (narr): `ibmaaTitle('Episode 8: Plus C or Bust!')` with all 5 cast lined up along the stage floor.

---

## 1. `antideriv`: 5B Antiderivatives & u-sub [SL]
Layout: Alternating `ibmaaStageBg` and `ibmaaRoom`, speaker left (`x = 205`), large animated visual panels right (`x = 780`).
- `def1` (sigma): Animated family of parallel parabolas `y = x² + C` vertically shifting for `C = −2, 0, +2, +4`, locking onto a single glowing curve once boundary point `(x₀, y₀)` lights up.
- `tbl1` (dr_wong): Standard SL integral table (power rule `n ≠ −1`, `1/x → ln|x|`, `e^(ax+b)`, `sin`, `cos`, RADIANS ONLY) + red misconception strip `∫ 1/(2x+3) dx = (1/2) ln|2x+3| + C` (divide by `2`!).
- `sub1` (euler): Inspection patterns (`f′/f → ln|f|`, `f′·fⁿ → fⁿ⁺¹/(n+1)`) + animated u-substitution arrow pipeline showing definite limits transforming `x = a, b → u = g(a), g(b)`.
- `ex1` (isha): `ibmaaSteps` walkthrough of `f′(x) = 6x(x² + 1)²` through `(0, 5)` → `u = x² + 1`, `6x dx = 3 du`, `u³ + C`, `f(0) = 5 ⇒ C = 4`, mental differentiation check.
- `ftc1` (sigma): **SHOWPIECE** — Live animated Riemann sum bars doubling in count (`N = 4 → 8 → 16 → 32`, `Δx → 0`) under a smooth curve, seamlessly filling into exact area `F(b) − F(a)` via the Fundamental Theorem of Calculus (`+C` cancels!).

---

## 2. `areakin`: 5B Signed area & kinematics [SL]
Layout: `ibmaaStageBg`, `ibmaaRoom`, and `dr_wong` confessional.
- `sign1` (norm): **SHOWPIECE** — Animated curve crossing the `x`-axis at root `c`; green `+A₁` fills above and red `−A₂` fills below, then flips upward as absolute value `|f(x)|` to show Signed (`A₁ − A₂`) vs Total Geometric Area (`A₁ + A₂`).
- `btwn1` (euler): Shaded region between upper `y = f(x)` and lower `y = g(x)` with glowing intersection dots and vertical `(y_top − y_bottom)` slice + bottom parity shortcut banner (odd on `[−a, a] → 0`, even `→ 2∫₀ᵃ`).
- `kin1` (dr_wong): Animated velocity-time graph `v(t) = 2t − 4` on `[0, 4]` with sliding particle dot moving left `4 m` then right `4 m` (displacement `0 m`, distance `8 m`) + Singapore MRT braking badge.
- `ex2` (isha): `ibmaaSteps` walkthrough of `v(t) = t² − 4t + 3` on `[0, 4]` → `F(t) = t³/3 − 2t² + 3t`, displacement `4/3 m`, roots `t = 1, 3`, total distance `4/3 + 4/3 + 4/3 = 4 m`.
- `gdc1` (norm): TI-Nspire CX Paper 2 screen mock displaying `nInt(abs(v(t)), t, t1, t2)` with bold green `RAD` indicator and sign-chart checklist.

---

## 3. `ibppf`: 5B Parts, partial frac & inv-trig [HL]
Layout: `ibmaaStageBg` and `ibmaaRoom`.
- `ibp1` (sigma): **SHOWPIECE** — Animated Product-Rule rectangle decomposition (`Δ(uv) = v du + u dv`) paired with interactive LIATE priority stack (`L → I → A → T → E`) lighting up in sequence, plus `1 · ln x` trick.
- `ex3` (isha): `ibmaaSteps` walkthrough of `∫₀¹ x e^(2x) dx` → `u = x`, `dv/dx = e^(2x)`, `[(1/2)x e^(2x) − (1/4)e^(2x)]₀¹ = (e² + 1)/4`.
- `cyc1` (dr_wong): Dual panel comparing Repeated IBP (`x² eˣ` knocking power `2 → 1 → 0`) and Cyclic "Boomerang" IBP (`e^(ax) sin(bx)` looping back to `−k·I`, collecting like `I` terms) with electrical RL circuit note.
- `pf1` (euler): Partial fractions decision flowchart: check degree(top) vs degree(bottom) → if improper, polynomial division FIRST → split into linear/repeated-linear pieces → `ln|ax+b|` or power rule, plus 3-second `u`-sub check.
- `inv1` (sigma): Split card for the two HL inverse-trig templates (`(1/a) arctan(x/a)` vs `arcsin(x/a)` with NO `1/a`!), mnemonic banner "ArcTAN takes a '1/a' TAN; ArcSIN stays SINgle", completing-the-square example `1/((x+2)² + 3²)`, and trig-sub quick reference (`a sin θ`, `a tan θ`).

---

## 4. `volumes`: 5B Volumes of revolution [HL]
Layout: `ibmaaStageBg` and `ibmaaRoom`.
- `disk1` (euler): **SHOWPIECE** — Animated 3D solid of revolution around the `x`-axis with a glowing circular wafer (`dV = π [f(x)]² dx`) scanning smoothly from `a` to `b`, paired with side-by-side `x`-axis (`π∫ y² dx`) vs `y`-axis (`π∫ x² dy` with `y`-limits!) formulas and rocket nozzle callout.
- `wash1` (dr_wong): Hollow washer cross-section (outer ring `R` minus inner hole `r`) contrasting `✓ π∫(R² − r²) dx` vs `✗ π∫(R − r)² dx`, mnemonic "Square First, Subtract Second, Multiply by Pi", and bounding-cylinder sanity check.
- `ex4` (isha): `ibmaaSteps` walkthrough rotating `y = 1/√(4 + x²)` on `[0, 2]` about `x`-axis → `y² = 1/(2² + x²)`, `(1/2) arctan(x/2)`, `V = (π/2)(π/4) = π²/8`.
- `horn1` (sigma): Split visual: left `y`-axis rotation of `y = √x` (`x² = y⁴`, `y ∈ [0, 2]` → `32π/5`); right animated funnel for Gabriel's Horn (`y = 1/x`, `x ≥ 1`: infinite area, finite volume `V = π`!).

---

## 5. `odes`: 5B First-order ODEs [HL]
Layout: `ibmaaStageBg`, `ibmaaRoom`, and confessionals.
- `sf1` (norm): **SHOWPIECE** — Live animated slope field (`dy/dx = F(x, y)`) with grid of tangent dashes and two smooth particular solution curves drawing out from initial dots `y(0) = y₁` and `y(0) = y₂`.
- `sep1` (dr_wong): 3-step ODE decision tree (1. Separable → 2. Linear → 3. Homogeneous) + Separation of Variables pipeline (`(1/h(y)) dy = g(x) dx`, single `+C`, lost roots `h(y) = 0`, `ln A → A e^(kx)`).
- `hom1` (euler): Scale-invariant rays from the origin crossing curves at equal angles + glowing substitution box `y = vx ⇒ dy/dx = v + x(dv/dx)` highlighting the Product Rule `v` term that must never be dropped.
- `ex5` (isha): `ibmaaSteps` walkthrough of `dy/dx = (x² + y²)/(xy)` (`x, y > 0`, `y(1) = 2`) → `v + x(dv/dx) = 1/v + v`, `v dv = (1/x) dx`, `v²/2 = ln x + C`, `C = 2`, `y = x√(2 ln x + 4)`.
- `if1` (sigma): Animated 5-step `1-P-Mu-Product-C` strip for linear ODEs (`dy/dx + P(x)y = Q(x)`, `μ = e^(∫P dx)`, `e^(k ln x) = x^k`, `d/dx[μy] = μQ`, add `+C` BEFORE dividing by `μ`!) + IV drip dosing callout.
- `ex6` (dr_wong): `ibmaaSteps` walkthrough of `x(dy/dx) + 2y = 4x²` (`x > 0`, `y(1) = 3`) → divide by `x`, `P = 2/x`, `μ = x²`, `d/dx(x²y) = 4x³`, `x²y = x⁴ + C`, `C = 2`, `y = x² + 2/x²`.

---

## 6. `maclaurin`: 5B Maclaurin series & ODEs [HL]
Layout: `ibmaaStageBg` and `ibmaaRoom`.
- `mac1` (sigma): **SHOWPIECE** — Live animated plot of `y = sin x` centered at `(0, 0)` with Maclaurin polynomials progressively unfurling: tangent `P₁(x) = x` (red), cubic `P₃(x) = x − x³/6` (gold), quintic `P₅(x) = x − x³/6 + x⁵/120` (emerald) hugging the sine wave wider and wider, plus general formula `∑ f^(n)(0) xⁿ / n!` and calculator chip callout.
- `stdm1` (dr_wong): Standard IB Booklet 6-row Maclaurin table (`eˣ`, `sin x`, `cos x`, `ln(1+x)`, `arctan x`, `(1+x)^p`) with intervals of validity and red callout highlighting plain `n` denominators (NO `n!`) on `ln(1+x)` and `arctan x`.
- `comb1` (euler): Three shortcut tiles (Substitution `e^(-x²)`, Multiplication/Truncation, Term-by-term integration `1/(1+x²) → arctan x` + complex poles `z = ±i` explaining `|x| = 1`) + bottom factoring rule (`ln(2+x) = ln 2 + ln(1 + x/2)`, `(4+x)^(1/2) = 2(1 + x/4)^(1/2)`).
- `ex7` (isha): `ibmaaSteps` walkthrough of `eˣ cos x` up to `x³` → `(1 + x + x²/2 + x³/6)(1 − x²/2)` → `1 + x − x³/3`, plus one-line HL limit bonus `(sin x − x)/x³ → −1/6`.
- `ode1` (sigma): 4-step implicit differentiation pipeline for ODE Maclaurin solutions (`y(0) → y′(0) → diff implicitly for y″(0), y‴(0) → divide every term by n!`).
- `ex8` (isha): `ibmaaSteps` walkthrough of `dy/dx = y² + x`, `y(0) = 1` → `y′(0) = 1`, `y″ = 2yy′ + 1 ⇒ 3`, `y‴ = 2(y′)² + 2yy″ ⇒ 8`, `y(x) = 1 + x + (3/2)x² + (4/3)x³`.

---

## 7. `recap`: Save yourself some marks (`short: "★"`)
Layout: `ibmaaRoom` for intro + 4 cascading hook cards, then 6 rapid confessional examiner-trap cards covering all 8 `examMistakes` and all 7 `misconceptions` in `guide.ts`.
- `intro` (dr_wong): Banner card.
- `hooks` (isha): 4 mnemonic cards popping sequentially (`LIATE`, `ArcTAN takes a '1/a' TAN; ArcSIN stays SINgle`, `Square First, Subtract Second, Multiply by Pi`, `1-P-Mu-Product-C`).
- `t1`–`t6`: Confessional trap cards covering `+C` / inner derivative / RAD mode, root-splitting & `u`-limits, washer `R² − r²` / `π` / `y`-limits, `arcsin` no `1/a` & improper partial fractions, homogeneous `+v` / standard form / `+C` before dividing by `μ`, and `ln(1+x)` plain `n` / dividing by `n!` / factoring constants before expanding.

---

## 8. `quiz`: Quick-fire quiz (`short: "?"`)
Layout: `ibmaaQuizScene` with 5 rapid Q/A cards (4.0 s countdown ring each), outro card hidden cleanly before `sting1`, plus bespoke **Plus C Honor Roll** stinger panel (`sting1`, `sting2`) where Isha catches herself on `∫ 2x dx = x² + C`!
