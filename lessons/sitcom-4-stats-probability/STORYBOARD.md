# Storyboard — Proof Or Consequences, Episode 6: Out of Bounds!
**Topic:** `4-stats-probability` — Topic 4: Descriptive Statistics, Probability & Distributions (SL & HL, FA2029 scope)
**Cast:** `isha`, `dr_wong`, `sigma`, `euler`, `norm`, `narr` · **Kit:** `["sitcom", "ibmaa"]` · **9 scenes**

## 0. `cold`: Out of Bounds! (`card: False`)
Set: IB Maths Room A1 (`ibmaaRoom`), confessionals for `norm`, `euler`, `sigma`, and `ibmaaTitle` ("Episode 6: Out of Bounds!").
- `open`: Room A1 establish + location pill noting **FA2029 scope** (bivariate correlation & linear regression removed).
- `isha1`: Smug Isha presents her 4-trap Topic 4 warm-up card (`N(50, 16) → σ = 16`, mutually exclusive = independent, `+5` raises SD by `5`, `f(x) = 2` impossible).
- `wong1`: Deadpan Dr Wong + camera shake + animated red stamp `0 / 4  STAT ALERT`.
- `nrm1`: Normal confessional + bespoke **Variance & Dependence Guard Panel** (`N(50, 16) → σ = √16 = 4`; disjoint `P(A∩B) = 0` contradicts `P(A)P(B) > 0`).
- `eul1`: Euler confessional + Linear Coding card (`+5` shifts mean only; scaling multiplies SD by `|a|` and variance by `a²`).
- `sig1`: Sigma confessional + HL Calculus & Bayes card (`f(x) = 2` on `[0, 0.5]` has total area `1`; plus 3-branch Bayes' theorem!).
- `isha2`: Mock-exam panic card — rebuild Topic 4 cleanly before Paper 1 & Paper 2!
- `title`: Full `ibmaaTitle` splash ("Episode 6: Out of Bounds!") with all five cast along the lower rail.

## 1. `descriptive`: 4 Descriptive stats & coding [SL]
Set: Room A1 + Spotlight Stage + Confessionals. **Showpiece:** Animated Box-and-Whisker Plot & `1.5 × IQR` Outlier Fences (`box1`).
- `samp1`: 5-Method Sampling Matrix card (Simple Random, Systematic, Stratified in green unbiased zone vs non-random Quota & Convenience with selection bias warning).
- `hist1`: Compare card: Grouped Mean/Variance (**mid-interval** estimates) vs Cumulative Frequency Ogives (**upper class boundaries** starting at `(first lower, 0)` to read `Q₁, Median, Q₃`).
- `box1` (**SHOWPIECE**): Animated Box-and-Whisker diagram (`Q₁ = 210`, `Median = 232`, `Q₃ = 258`, animated teal `IQR = 48 ms` bracket, dashed red fences `138` and `330 ms`, whisker ending at max non-outlier, pulsing outlier dot at `335 ms > 330 ms`).
- `var1`: Class A (`70..78`, `σ ≈ 2.83`) vs Class B (`30..118`, `σ ≈ 27.9`) dot-spread plot (same mean `74` & median `74`!) + TI-Nspire **`σx` ✓ vs `sx` ✗** badge.
- `var2`: Worked example steps (`n = 10`, `∑x = 1700`, `∑x² = 289360` → `μ = 170`, `σ² = 28936 − 28900 = 36`, `σ = 6 cm`).
- `code1`: Animated Linear Coding shift-vs-scale panel (`Y = aX + b` — hook **Shift Leaves Spread, Scale Squares Variance**).
- `code2`: Worked example steps (`X`: mean `14`, variance `9` (`σ = 3`), `Y = −2X + 15` → mean `−13`, SD `6`, variance `36`).
- `merge1`: Merging two groups (`(n₁μ₁ + n₂μ₂)/(n₁ + n₂)`, `∑x² = n(σ² + μ²)`) + financial leverage volatility real-world note.

## 2. `probability`: 4 Probability & conditioning [SL]
Set: Spotlight Stage + Room A1 + Confessionals. **Showpiece:** Animated Mutually Exclusive vs Independent Venn Clash (`clash1`).
- `add1`: Complement (`P(A') = 1 − P(A)`), Addition Law (`P(A ∪ B) = P(A) + P(B) − P(A ∩ B)`), and "at least one" complement shortcut (`1 − P(none)`).
- `clash1` (**SHOWPIECE**): Dual animated Venn diagrams — Left: disjoint circles `A, B` (`P(A∩B) = 0`, `P(B|A) = 0 ≠ P(B)` → maximally dependent!); Right: overlapping circles with glowing intersection `P(A∩B) = P(A)P(B)` (independent!).
- `cond1`: Conditional probability formula card (`P(A | B) = P(A ∩ B)/P(B)`, hook **Given Goes Under**) + English cue words.
- `ex1`: Worked example steps + Venn fill-in (`P(A) = 0.5, P(B) = 0.4, P(A ∪ B) = 0.7` → `P(A ∩ B) = 0.2`, independent, `P(A | B') = 0.3/0.6 = 0.5`).
- `tree1`: Animated sequential without-replacement tree (`4` red, `6` blue → denominators drop `10 → 9`; `P(R₁R₂) = 12/90`, `P(B₁B₂) = 30/90`, `P(same) = 42/90 = 7/15`).
- `rev1`: Reverse conditioning steps (`P(R₂) = 12/90 + 24/90 = 36/90 = 4/10` symmetry; `P(R₁ | R₂) = (12/90)/(36/90) = 1/3`).
- `tool1`: Compare panel: Venn Diagrams (simultaneous events — fill `P(A ∩ B)` first!) vs Tree Diagrams (sequential stages — multiply along branches, add disjoint paths).

## 3. `bayes`: 4 Bayes' theorem [HL]
Set: Spotlight Stage + Confessionals. **Showpiece:** Animated 3-Branch Bayes Probability Tree for Singapore Microchip Factories (`tree3`).
- `base1`: Base-rate fallacy discovery card (`1%` prevalence, `95%` sensitivity, `5%` false-positive rate — why `P(D | +) ≠ 95%`!).
- `grid1`: Animated 10,000-Person Natural-Frequency Funnel (`100` infected → `95` `+`; `9,900` healthy → `495` `+`; `95 / 590 = 19/118 ≈ 16.1%`!).
- `form1`: `[HL]` Law of Total Probability & 3-Event Bayes' Theorem formula card (partition `B₁, B₂, B₃` summing to `1`; single target branch over sum of ALL `A`-branches).
- `tree3` (**SHOWPIECE**): Animated 3-branch Bayes tree (`B₁: 0.50 × 0.02 = 0.010`, `B₂: 0.30 × 0.03 = 0.009`, `B₃: 0.20 × 0.05 = 0.010` → `P(D) = 0.029`, golden highlight on `B₃ → D`: `P(B₃ | D) = 0.010/0.029 = 10/29 ≈ 0.345`).
- `p1tip`: Paper 1 exact-fraction tip (clear decimals `0.010/0.029 → 10/29`) & swapping `P(A | B)` vs `P(B | A)` trap.
- `real1`: Real-world HL Bayes: confirmatory medical testing & Singapore wafer-fab lithography defect tracing.

## 4. `binomial`: 4 Discrete RVs & Binomial [SL]
Set: Spotlight Stage + Room A1. **Showpiece:** Animated Binomial Bar Chart `X ~ B(5, 0.4)` + Complement Highlight (`bars1`).
- `drv1`: Discrete RV axioms (`0 ≤ P ≤ 1`, `∑P = 1`), expected value `E(X) = ∑x P(X = x)`, and fair-game condition `E(payout) = entry fee`.
- `fair1`: Worked example steps (`£0, £4, £10` with `0.5, k, 2k` → `k = 1/6`, `E(X) = 24/6 = £4`).
- `bins1`: Binomial `X ~ B(n, p)` **B-I-N-S** 4-condition card + PMF `nCr pʳ(1−p)ⁿ⁻ʳ` + `E(X) = np`, `Var(X) = np(1−p)`.
- `bars1` (**SHOWPIECE**): Animated bar chart for `X ~ B(5, 0.4)` (`r = 0..5`), `E(X) = 2`, `Var(X) = 1.2`, highlighting `r = 0` (`0.6⁵ = 0.07776`) vs `r ≥ 1` (`1 − 0.07776 = 0.92224 ≈ 0.922`).
- `ineq1`: Animated discrete integer number-line (`0..6`) showing `P(X < k) = P(X ≤ k − 1)`, `P(X ≥ k) = 1 − P(X ≤ k − 1)`, and `P(X > 4) = 1 − P(X ≤ 4)`.
- `gdc1`: TI-Nspire CX `binomPdf(n, p, r)` & `binomCdf(n, p, lower, upper)` (both endpoints inclusive!) + Binomial-Conditional `P(X = 4 | X ≥ 2) = P(X = 4) / P(X ≥ 2)`.

## 5. `normal`: 4 Normal & inverse normal [SL]
Set: Spotlight Stage + Room A1 + Confessionals. **Showpiece:** Animated Normal Bell Curve with 68.3–95.4–99.7% Empirical Bands & Z-Score Ruler (`bell1`).
- `not1`: Normal notation alarm card (`X ~ N(μ, σ²)` — `N(50, 16)` means `σ = 4`, NOT `16`!), symmetry about `μ`, inflection points `μ ± σ`.
- `bell1` (**SHOWPIECE**): Animated bell curve with shaded `±1σ (68.3%)`, `±2σ (95.4%)`, `±3σ (99.7%)` bands + `Z ~ N(0, 1)` ruler placing Maya's Physics `z = +1.5` (top `6.7%`) ahead of Chemistry `z = +1.0` (top `15.9%`).
- `gdc2`: TI-Nspire `normCdf(lower, upper, μ, σ)` & `invNorm(left_area, μ, σ)` — shaded right tail showing `1 − q` conversion + central `90%` (`left area 0.95 → k ≈ 1.645σ`).
- `stdz`: Unknown `μ` or `σ` card — CANNOT plug unknowns into `invNorm`; MUST standardise to `Z ~ N(0, 1)` first!
- `sim1`: Worked example steps (`P(X < 40) = 0.15866` `z = −1`, `P(X > 76) = 0.02275` `z = +2` → `36 = 3σ` → `σ = 12`, `μ = 52`).
- `nest1`: Nested Normal → Binomial workflow card: store exact unrounded `p:=` on TI-Nspire before entering `Y ~ B(n, p)`.

## 6. `continuous`: 4 Continuous PDFs & CDFs [HL]
Set: Spotlight Stage + Room A1 + Confessionals. **Showpiece:** Animated Right-Skewed PDF Area-Split & Piecewise Triangle Mode/Median (`skew1`).
- `dens1`: Animated Uniform PDF `f(x) = 2` on `[0, 0.5]` rectangle (`area = 2 × 0.5 = 1`): density vs probability, `f(x) ≥ 0`, `∫ f(x) dx = 1`, `P(X = c) = 0`.
- `cdf1`: `[HL]` CDF calculus bridge (`F(x) = ∫_{-∞}^x f(t) dt ⇔ f(x) = F'(x)`) + worked example steps (`f(x) = kx` on `[0, 4]` → `k = 1/8`, full piecewise `F(x)` on `ℝ`, median `m = 2√2`).
- `skew1` (**SHOWPIECE**): Dual continuous PDF panel — Left: smooth right-skewed PDF with animated `Area = 0.5` sweep showing `Mode < Median < Mean` (centre of mass); Right: piecewise triangle `x/3` on `[0, 2]` & `(2/3)(3 − x)` on `(2, 3]` peaking at `Mode = 2`, first-piece area `2/3 > 1/2` → median `m = √3`!
- `mode1`: Mode & Quartiles warning card: check stationary points `f'(x) = 0` AND boundary endpoints/corners (`f(x) = 2x` on `[0, 1]` peaks at `x = 1`!); solve `F(Q₁) = 0.25`, `F(Q₃) = 0.75` inside support.
- `ev1`: `[HL]` Expectation, Variance & Linear Transformations card (`E(X) = ∫ x f(x) dx`, `Var(X) = E(X²) − [E(X)]² ≥ 0` — hook **Mean of the Squares minus Square of the Mean** — and `Var(aX + b) = a² Var(X)`).
- `exhl2`: Worked example steps (`f(x) = (3/8)x²` on `[0, 2]` → `E(X) = 3/2`, `E(X²) = 12/5`, `Var(X) = 3/20`, `Var(4X − 7) = 12/5`).
- `pareto`: Paper 2 GDC numerical integration tip (write exact integral limits for M1 marks) + heavy-tailed Pareto `f(x) = 1/x²` on `[1, ∞)` (area `1`, median `2`, infinite mean!) & reliability modelling.

## 7. `recap`: Save yourself some marks (`short: "★"`)
- Banner + 4 memory-hook cards stacking cleanly (`Shift Leaves Spread, Scale Squares Variance`; `Given Goes Under`; `B-I-N-S`; `[HL] Mean of the Squares minus Square of the Mean`) + 6 confessional IB examiner traps covering all 8 `examMistakes` in `guide.ts`.

## 8. `quiz`: Quick-fire quiz (`short: "?"`)
- Uses `ibmaaQuizScene` with 5 rapid-fire questions (`q1..q5` with `pause: 4.0`, `a1..a5`) + `outro` to **Practise** (hidden cleanly before `sting1`) + bespoke **WITHIN BOUNDS CLUB** callback stinger (`sting1`, `sting2`) where Isha catches herself before entering variance `16` into `normCdf`!
