# Proof Or Consequences — Episode 1 Storyboard
**Topic:** `1a-number-algebra-core` — Topic 1A: Sequences, Series, Exponents, Logs & Binomial  
**Episode Title:** *Check Your Domain!*  
**Kit:** `["sitcom", "ibmaa"]` · **Cast:** Isha (`isha`), Dr Wong (`dr_wong`), Sigma (`sigma`), Euler (`euler`), Normal (`norm`), Narrator (`narr`)  
**Canvas:** 1200 × 750 · Top-left `x < 560, y < 100` kept clear for chapter tag; cast left (`x ≈ 205–245`), cards/diagrams right (`x ≈ 760–785`).

---

## 00 `cold`: Check Your Domain! (`card: False`)
Set: `ibmaaRoom` → Confessionals (`sigma`, `euler`, `norm`) → `ibmaaTitle`.
- **`open`:** Wide push-in on IB Maths Room A1 with location pill: Topic 1A pure algebra (FA2029 drops finance TVM).
- **`isha1`:** Smug Isha on left; card on right lists her 4 Topic 1A blunders (`log(x+y) = log x + log y`, `∑ k=3..10` has `7` terms, `(2−3x)⁵` drops the minus sign, `S∞` with `r = 2`). Lower-third for Isha.
- **`wong1`:** Deadpan Dr Wong + shocked Isha; camera shake + red stamp `0 / 4  DOMAIN & SIGN ALERT`. Lower-third for Dr Wong.
- **`sig1`:** Sigma confessional + **SHOWPIECE MINI-VISUAL**: animated convergence gate crossing out `r = 2` (diverges!) while locking `|r| < 1` and highlighting inclusive sigma count `n − m + 1`. Lower-third for Sigma.
- **`eul1`:** Euler confessional + card contrasting `log(xy) = log x + log y` against forbidden `log(x+y)` and flagging strict domain `x > 0`. Lower-third for Euler.
- **`nrm1`:** Normal confessional + card showing full `(-3x)³` sign trap, HL counting (`nPr`/`nCr`), rational binomial `|x| < 1`, and HL partial fractions. Lower-third for Normal.
- **`isha2`:** Shocked Isha in Room A1; emergency red-tab card before Paper 1 & 2 mock.
- **`title`:** `ibmaaTitle` ("PROOF OR CONSEQUENCES — Episode 1: Check Your Domain!") with all 5 cast lined up along the bottom strip.

---

## 01 `sequences`: 1A Sequences, sigma & S∞ [SL]
Set: `ibmaaRoom` / `ibmaaStageBg` / confessionals.
- **`std1`:** Standard form card (`a × 10ᵏ`, `1 ≤ a < 10`, `k ∈ ℤ`) with TI-Nspire `4.2E-5` crossed out vs `4.2 × 10⁻⁵` ticked green.
- **`ap1`:** `ibmaaCompare` comparing Arithmetic (`+d`, `uₙ = u₁ + (n−1)d`, `Sₙ = (n/2)(2u₁+(n−1)d)`, `2b = a+c`, Gauss pairing) with Geometric (`×r`, `uₙ = u₁rⁿ⁻¹`, `Sₙ = u₁(1−rⁿ)/(1−r)`, `b² = ac`, `r = ±√k`).
- **`ap2`:** Animated Worked Example card (`u₃ = 11, u₈ = 31 → d = 4, u₁ = 3, Sₙ = 2n² + n > 600`) stepping through equations to boundary check `S₁₇ = 595 ≤ 600` and `S₁₈ = 666 > 600 → n = 18`.
- **`gp1`:** Geometric dual-root warning card (`r² = 1/4 → r = +1/2 AND r = −1/2`) + animated telescoping cancellation of `Sₙ − rSₙ = u₁(1 − rⁿ)`.
- **`sig1`:** Sigma inclusive term-count strip (`k = 3, 4, 5, 6, 7, 8, 9, 10` lit up as **8** glowing blocks, `10 − 3 + 1 = 8`) + universal recovery box (`u₁ = S₁`, `uₙ = Sₙ − Sₙ₋₁` for `n ≥ 2`).
- **`inf1`:** **SHOWPIECE:** Animated dual sequence & convergence plot — linear AP dots (`+d`) on left; geometric bars shrinking by `r` with partial-sum staircase `Sₙ` climbing asymptotically toward pulsing dashed red line `S∞ = u₁/(1−r)` for `|r| < 1` (bouncing ball & Koch snowflake callout).
- **`inf2`:** Worked Example steps for alternating sigma `∑(k=1..∞) 12(−2/3)ᵏ⁻¹`: `u₁ = 12`, `r = −2/3`, `|r| = 2/3 < 1`, `S∞ = 12 / (5/3) = 36/5 = 7.2`.
- **`inf3`:** Worked Example steps for convergence interval & standard form (`u₁ = 2.4 × 10⁵`, `r = 2x − 1`): `−1 < 2x − 1 < 1 → 0 < x < 1`; at `x = 0.7`, `r = 0.4`, `S∞ = 4 × 10⁵`.

---

## 02 `logs`: 1A Exponents, logs & proofs [SL]
Set: `ibmaaRoom` / `ibmaaStageBg` / confessionals.
- **`exp1`:** Rational exponents card (`a⁰ = 1`, `a⁻ⁿ = 1/aⁿ`, `a^(p/q) = (q√a)ᵖ`, root-first example `27^(2/3) = 3² = 9`) + red cross on `(a+b)^(1/2) ≠ a^(1/2) + b^(1/2)`.
- **`def1`:** **SHOWPIECE:** Animated coordinate axes drawing `y = aˣ` (blue) passing through `(0, 1)`, dashed mirror `y = x`, reflecting into `y = logₐ(x)` (teal) through `(1, 0)` with flashing red vertical asymptote `x = 0`, `B-E-A` box (`aʸ = x ⇔ y = logₐ(x)`), and decibel/half-life real-world footer.
- **`laws1`:** 4-row `ibmaaSteps` log-laws table (Product, Quotient, Power, Identity/Cancel) with explicit red pitfall callouts against `log(x+y)` and `log x / log y`.
- **`cob1`:** Change-of-base panel (`logₐ(x) = ln(x)/ln(a)`, `log_(aᵏ)(x) = (1/k)logₐ(x)`) + live worked example `log₄(x) + log₂(x) = 9 → (3/2)log₂(x) = 9 → log₂(x) = 6 → x = 64`.
- **`eqexp`:** Exponential equation toolkit card: Same base (`8ˣ = 4ˣ⁺¹ → x = 2`), Different base (take `ln`), Hidden quadratic (`u = 2ˣ > 0`), and TI-Nspire Paper 2 Intersection to **3 s.f.**
- **`eqlog`:** Animated worked example `log₂(x+3) + log₂(x−1) = 5` with green domain guard `x > 1`, quadratic `(x+7)(x−5) = 0`, and animated red strike-through rejecting extraneous root `x = −7` to lock `x = 5`.
- **`prf1`:** Deductive proof rules compare card: WRONG (working both sides / testing `n = 1, 2, 3, 4`) vs RIGHT (one-sided `LHS → RHS`, define `n ∈ ℤ`, factor out target divisor).
- **`prf2`:** Animated 4-step proof card: consecutive odd integers `2n−1` and `2n+1` → `(4n²−4n+1) + (4n²+4n+1)` → `−4n/+4n` cancel → `8n² + 2`, always `2` more than a multiple of `8`.

---

## 03 `binomial`: 1A Binomial theorem [SL]
Set: `ibmaaRoom` / `ibmaaStageBg` / confessionals.
- **`comb1`:** 5-bracket visual `(a+b)(a+b)(a+b)(a+b)(a+b)` highlighting 2 chosen `b`-brackets and 3 `a`-brackets → `⁵C₂ = 10` ways to build `a³b²`.
- **`pasc1`:** **SHOWPIECE:** Animated Pascal's Triangle (`n = 0` to `4`) lighting up row-by-row with blue additive arrows `3 + 3 → 6`, plus formula `nCr = n!/(r!(n−r)!)`, `0! = 1`, symmetry `nCr = nC(n−r)`.
- **`thm1`:** Binomial Theorem formula panel `(a+b)ⁿ = ∑ nCr aⁿ⁻ʳ bʳ` (`n + 1` terms, never `aⁿ + bⁿ`) + **C-D-U** pill (**C**hoose, power **D**own, power **U**p).
- **`trap1`:** Sign & Coefficient-vs-Term card for `(2 − 3x)⁵` at `r = 3`: `⁵C₃ · 2² · (−3x)³ = 10 · 4 · (−27x³) = −1080x³`, highlighting coefficient `−1080` vs term `−1080x³`.
- **`ind1`:** Animated Worked Example card for term independent of `x` in `(2x² − 1/x)⁶`: general term `⁶Cᵣ 2⁶⁻ʳ (−1)ʳ x¹²⁻³ʳ`, solve `12 − 3r = 0 → r = 4`, compute `15 × 4 × 1 = 60`.
- **`strat1`:** Exam strategy card for `(1 − 2x)(2 + x)⁵`: draw pairing arcs showing you only expand the exact powers of `x` needed!

---

## 04 `counting`: 1A Counting & rational binomial [HL]
Set: `ibmaaStageBg` / confessionals (clear `[HL]` badges on every card!).
- **`pc1`:** `[HL]` `ibmaaCompare`: Permutations `nPr = n!/(n−r)!` (**P = Position matters**) vs Combinations `nCr = nPr / r!` (**C = Committee, order doesn't**), plus indistinguishable repeats `n!/(p!q!…)`.
- **`blk1`:** `[HL]` Animated Block & Complement diagram for 7 students (Maya & Liam NOT adjacent): `{M, L}` glued block → `7! − 6!×2! = 5040 − 1440 = 3600`.
- **`gap1`:** **SHOWPIECE:** `[HL]` Animated Gap-Method stage! Shows 4 seated students (`S₁ S₂ S₃ S₄`) with **5 pulsing golden gap slots** (`↑ ↑ ↑ ↑ ↑`), crossing out wrong `7! − 5!·3!` and computing `4! × ⁵P₃ = 24 × 60 = 1440`; footer box shows "at least 1 Y13" complement `⁸C₄ − ⁵C₄ = 70 − 5 = 65`.
- **`gbin1`:** `[HL]` Generalised Binomial card for rational `q ∈ ℚ \ ℕ`: `(1+x)^q = 1 + qx + q(q−1)x²/2! + q(q−1)(q−2)x³/3! + …`, pulsing red lock `|x| < 1`.
- **`fac1`:** `[HL]` Factor-out rule panel: `(a + bx)^q = a^q(1 + (b/a)x)^q`, highlighting mandatory leading `1` and scaled validity `|x| < |a/b|`.
- **`exhl1`:** `[HL]` Animated 4-step worked example expanding `1/√(4 − x) = (4 − x)^(−1/2)`: factor `4^(−1/2) = 1/2` → expand `(1 − x/4)^(−1/2) = 1 + x/8 + 3x²/128` → scale to `1/2 + x/16 + 3x²/256` (all positive!), valid for `|x| < 4`.
- **`link1`:** `[HL]` Real-world & Topic 5B preview card: cryptography keyspaces + Maclaurin derivative bridge `f⁽ʳ⁾(0)/r!`.

---

## 05 `partials`: 1A Partial fractions [HL]
Set: `ibmaaStageBg` / confessionals (clear `[HL]` badges on every card!).
- **`why1`:** `[HL]` Reversing fraction addition animation: `(5x+1)/((x−1)(x+2))` splits apart into `2/(x−1) + 3/(x+2)`, linking to HL binomial expansions, calculus `ln`/`arctan`, and aerospace Laplace transforms.
- **`pfts1`:** **SHOWPIECE:** `[HL]` Animated **P-F-T-S** Flowchart (`Proper → Factor → Template → Sub & Compare`): top Step-0 improper warning (`deg(P) ≥ deg(Q)` → divide first, e.g. `2 + A/(x−1) + B/(x+2)`) branching down into the 3 factor-type cards.
- **`dist1`:** `[HL]` Distinct Linear worked example: `5x+1 ≡ A(x+2) + B(x−1)` → `x = 1` kills `B` (`A = 2`), `x = −2` kills `A` (`B = 3`).
- **`rep1`:** `[HL]` Repeated Linear worked example (#1 HL trap!): `(3x²−x+4)/((x+1)(x−1)²)` requires `A/(x+1) + B/(x−1) + C/(x−1)²`; `x = −1 → A = 2`, `x = 1 → C = 3`, compare `x² → 3 = 2 + B → B = 1`.
- **`quad1`:** `[HL]` Irreducible Quadratic worked example: `(4x²−3x+8)/((x−1)(x²+2))` (`Δ = −8 < 0`) requires linear numerator `Bx + C`; `x = 1 → A = 3`, compare `x² → B = 1`, `x = 0 → C = −2`, verified on `x`-term (`−1−2 = −3`).
- **`val1`:** `[HL]` Intersection validity & sanity-check panel: when combining two binomial pieces, take the **narrower** validity range; 5-second check at `x = 0` or `x = 2`; telescoping link `∑ 1/(k(k+1)) = 1 − 1/(n+1)`.

---

## 06 `recap`: Save yourself some marks (`short: "★"`)
Set: `ibmaaRoom` → 6 rapid confessionals.
- **`intro`:** Banner card: 4 Topic 1A memory hooks + 6 Paper 1 & 2 IB examiner traps.
- **`hooks`:** 4 stacked ticked cards appearing in sequence (`B-E-A`, `C-D-U`, `[HL] P = Position / C = Committee`, `[HL] P-F-T-S`).
- **`t1`–`t6`:** 6 rapid confessional trap cards (`✗` vs `✓`) covering calculator `E` notation / 3 s.f. rounding, `|r|<1` & `n−m+1`, `log(x+y)` & domain `x>0`, one-sided proofs, coefficient-vs-term & minus signs, and HL factor-out / improper / repeated partial fractions.

---

## 07 `quiz`: Quick-fire quiz (`short: "?"`)
Uses `ibmaaQuizScene(S, { accent: IBMAA.gold, extra })` (hides `outro` before `sting1`), plus celebratory **DOMAIN & PROOF CLUB** stinger panel on `sting1`–`sting2`.
- **`intro`:** Quiz welcome.
- **`q1`–`a5`:** 5 rapid SL + HL questions (`pause: 4.0` on every `q`), timer ring, green ticked answer reveal.
- **`outro`:** Dr Wong sends learners to **Practise** for Quick check, flashcards, drills, and AI-marked IB exam questions.
- **`sting1`–`sting2`:** Callback stinger panel (`5 / 5 · DOMAIN & PROOF CLUB`) where Isha catches herself mid-celebration before miswriting `log(a + b)`.
