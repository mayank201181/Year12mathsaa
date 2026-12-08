# Proof Or Consequences — IB DP Maths AA Sitcom Bible

## Show Premise
**Proof Or Consequences** is a mockumentary comedy set in **IB Maths Room A1** (IB Diploma Mathematics Analysis & Approaches Studio (SL/HL), Singapore). Five recurring characters — two humans and three animated subject props — turn every topic of **IB DP Maths AA** into a crisp, memorable, exam-accurate episode.

## Cast & Voices (Kokoro TTS)
| Key | Display Name | Voice | Role |
|---|---|---|---|
| `isha` | ISHA KAPOOR, 17 | `af_bella` | IB Maths AA HL student · Forgets +C and drops the chain-rule inner derivative. |
| `dr_wong` | DR WONG | `bm_george` | IB Maths AA Lead · Demands airtight induction, domain checks & GDC discipline. |
| `sigma` | SIGMA | `am_puck` | Calculus & series orb · Protects Maclaurin, integration by parts & limits. |
| `euler` | EULER | `bf_emma` | Complex-plane card · Rotates r e^(iθ), De Moivre & 3D vector planes. |
| `norm` | NORMAL | `af_sky` | Probability shield · Checks binomial, normal & continuous PDF integrals. |
| `narr` | Narrator | `af_heart` | Crisp documentary narrator framing scenes and transitions. |

## Editorial & Technical Rules
1. **Source of truth:** Every definition, equation, case study, quotation, or exam trap MUST come strictly from this topic's own `guide.ts` (or `lib/topics/<topic>.ts` for `Y11Science`).
2. **Arithmetic & quotations:** Every number and sign spoken aloud MUST match the displayed working; every quotation inside quotes MUST be verbatim from `guide.ts` (use `…` for omissions).
3. **Explain technical terms on first use** clearly for the target year group.
4. **No single `*` italics or backticks** in `cap` or SVG card strings (`**bold**` only). End `META["dek"]` with `— {chapters} scenes.`.
5. **Kit registration:** Set `META["kit"] = ["sitcom", "ibmaa"]`.

## Visual Kit (`lessons/engine/ibmaa.js`)
- `ibmaaDirector(S)` — Mockumentary director (`d.add`, `d.who`, `d.shot`, `d.mood`, `d.look`, `d.lower`, `d.pop`, `d.shake`, `d.upd`).
- `ibmaaTitle(parent, epLine)` — Cold-open / title card for **PROOF OR CONSEQUENCES**.
- `ibmaaRoom(parent)` & `ibmaaStageBg(parent)` — Primary classroom/studio set and spotlight stage.
- `ibmaaCast(parent, kind, o)` — Animated cast puppets (`isha, dr_wong, sigma, euler, norm`).
- `ibmaaCard`, `ibmaaSteps`, `ibmaaCompare`, `ibmaaStamp`, `ibmaaQuizScene(S, o)`.
