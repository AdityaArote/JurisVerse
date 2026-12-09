# JurisVerse — Product Requirements Document (`prd.md`)

> **Product:** JurisVerse — Interactive Indian Constitutional Law Learning & Supreme Court Proceeding Simulation  
> **Target Audience:** Indian law students (LL.B., CLAT PG / judiciary aspirants) and legal educators  
> **Runtime:** Browser-first Next.js App Router PWA (`localStorage` + `CacheStorage`, no login/account gate)

---

## 1. Product Vision & Goals

JurisVerse teaches landmark Indian constitutional cases through active legal reasoning inside a 3D Supreme Court courtroom rather than passive reading or trivia recall. Students commit to a legal prediction before seeing any ruling, argue or adjudicate through an authentic **`A → G` Supreme Court proceeding**, compare their reasoning qualitatively against the Court's published holdings, test transfer to new fact patterns, and retain doctrine over time through spaced repetition.

### Core Pedagogical Principles
1. **Predict before reveal:** No holding, outcome, Scene 3 storyboard panel, or post-judgment statute is visible before Phase F (`F1_OPEN_COURT_PRONOUNCEMENT`).
2. **Authentic proceeding fidelity:** Follow the real Indian Supreme Court sequence (`A` Pre-Hearing → `B` Filings → `C` Court Assembles → `D` Oral Hearing → `E` Judgment Reserved → `F` Pronouncement → `G` Post-Judgment) without skipping steps. Performance never alters the historical Court outcome.
3. **Scaffold, then fade:** *Learn Mode* provides plain-English toggles, glossary, hints, and an auto-fading Clerk Coach overlay; *Moot Mode* removes hints and tightens compressed side clocks.
4. **Calibration & reasoning over clicks:** Passive viewing earns `0 XP`. Rewards tie to IRAC criteria, citation accuracy, courtroom decorum, calibrated predictions (`Sure` / `Unsure`), transfer accuracy, and daily review streaks.
5. **Source honesty:** Every factual/procedural claim carries a three-tier verification badge (`verified-primary`, `widely-reported-citation-pending`, `TODO-verify`). Unverified judge-by-judge authorship, splits, bench rosters, or intervener presence are never invented.

---

## 2. Landmark Case Curriculum

| Case | Year | Proceeding Template | Core Doctrines |
| --- | --- | --- | --- |
| **Maneka Gandhi v. Union of India** | 1978 | Constitution Bench Writ (`Art. 32`, `Art. 145(3)`) | Art. 21 fair, just & reasonable procedure; Arts. 14/19/21 Golden Triangle; Natural Justice (`audi alteram partem`) |
| **Kesavananda Bharati v. State of Kerala** | 1973 | Constitution Bench Writ (`Art. 32`, `Art. 145(3)`, `D5` Interveners) | Basic Structure limits on Art. 368; Judicial Review |
| **Municipal Council, Ratlam v. Vardhichand** | 1980 | Criminal Appeal / SLP (`Art. 136`, no `Art. 145(3)`) | Mandatory municipal public duty; Sec. 133 CrPC → **Sec. 152 BNSS, 2023** update note |
| **Vishaka v. State of Rajasthan** | 1997 | PIL Writ (`Art. 32`, no `Art. 145(3)`) | Workplace gender equality (Arts. 14/15/19(1)(g)/21); Art. 141 guidelines under legislative vacuum (`CEDAW`; `POSH Act 2013` sealed until Phase F) |

---

## 3. User Roles & End-to-End Workflow

- **Zero-Friction Guest Entry:** Opens directly into `/` and `/cases/[slug]` as `Guest Scholar`. Optional password-free local nickname profiles (`ProfileAuthModal`) and v2 JSON progress export/import (`DossierModal`).
- **5 Case Stages + `A → G` Proceeding:**
  1. **Stage 01 · Facts & Exhibits:** `≥ 5` primary exhibits per case, `Common Misconceptions` (realities sealed until F), optional 6-question Baseline Pre-Test (`0 XP`), Glossary, and Ratlam's BNSS Section 152 updated-law note.
  2. **Stage 02 · Storyboard:** Scene 1–2 visual plates + optional Web Speech narration; Scene 3 sealed until Phase F.
  3. **Stage 03 · Predict & Brief:** Choose **Petitioner Counsel**, **Respondent Counsel**, or **Presiding Judge** (locked for Stage 4); commit to a prediction (`Counsel` = *Pre-Hearing Case Theory*; `Judge` = *Tentative Bench View*), `Sure`/`Unsure`, and a `≥ 25`-character legal reason.
  4. **Stage 04 · Supreme Court Proceeding (`A → G`):**
     - **A (`A1–A5`):** AoR filing, scrutiny, listing/notice, pleadings, Bench constitution (`Art. 145(3)` scoped strictly to Constitution Bench writs).
     - **B (`B1–B3`):** `B1` Synopsis (reuses Stage 1 facts); `B2` Counsel files Written IRAC via `/api/grade` (fixed holding-neutral rubric hints + leak post-filter + offline fallback) OR Judge frames `≥ 1` dispositive issue; `B3` Pre-judgment authority compilation.
     - **C (`C1–C2`):** Court Assembles & Appearances (`hasInterveners = false` explicitly marked `Unverified`).
     - **D (`D1–D5`):** Ordered oral hearing under compressed side clocks (`Pet` / `Resp`), mid-argument Bench interruptions (**Yield** vs. **Press Ahead**), Authority Card hand, and 5-criterion Procedure & Decorum scoring (`decorumScorer.ts`).
     - **E (`E1`):** Judgment Reserved; Judge commits vote and `≥ 30`-character draft opinion before co-judge records unseal.
     - **F (`F1`):** Unconditional pronouncement unsealing Scene 3, Stage 1 post-judgment items, and Stage 5. Renders sourced separate opinions when verified (otherwise holding summary + *"Individual opinions not yet verified"*), plus qualitative *"How your argument would have fared"* (Counsel + *"What I Would Argue Differently"*) or *"Your draft vs the Bench"* (Judge).
     - **G (`G1`):** Operative order, constitutional consequence, later developments, `holdingSources` linked to primary exhibits, and link to unsealed `DoctrineMap`.
  5. **Stage 05 · Transfer & Mastery:** Sealed until Phase F. Draws 10 randomized items from the 12-question bank with **`≥ 2` guaranteed `crosscase` items**, tracking confidence (`Sure`/`Unsure`) and response time. **≥ 80%** awards the case's Constitutional Seal; misses enqueue into the **Leitner Review Queue** (`1 / 3 / 7 / 21` days, confident-wrong flagged as misconceptions).

---

## 4. Analytics, Rewards & Accessibility Requirements

- **Scholar Dossier & Retention Loop:**
  - Per-`ConceptTag` accuracy bars, weak-area focus tags, calibration telemetry, and adaptive **Recommended Next Step** (due Chambers Review → next reinforcing case → unlocked Post-Test / Moot replay).
  - **Per-Case Post-Test Unlocking:** Each Post-Test question unlocks individually when its covered case completes; Dossier shows Pre → Post gain strictly over unlocked questions labelled with `X/6 unlocked`.
  - **JSON Export/Import:** Versioned (`exportVersion: 2`) backup with strict runtime validation and version-mismatch rejection.
- **Rewards:**
  - Reasoning XP from IRAC rubric hits, Decorum `≥ 4/5`, Authority Cards, Oral Replies, Judge Drafts, calibrated predictions, Transfer answers, Constitutional Seals (`+50 XP`), and Chambers Review streaks.
  - **Milestone Badges:** `7-Day Chambers Streak`, `Misconception Cleared`, and `Bench Decorum Exemplar` alongside the 4 case Seals.
- **Performance, Responsive UI & Legal Disclaimers:**
  - Auto-switches to lightweight 2D `PhotorealisticStage` (unmounting WebGL canvas) on `prefers-reduced-motion`, low-memory (`deviceMemory <= 2`), low-CPU, or WebGL-unavailable devices with a manual toggle.
  - Mobile (`< 768px`) bottom tab bar, swipeable hero case chips, non-overlapping flat archive cards, and vertical-timeline `DoctrineMap`.
  - Explicit footer notice on `/` and `/cases/[slug]`: **"Dramatised for learning; read the full judgment"**.

---

## 5. Known Open Verification Items
- Primary SCR/SCC judgment PDFs & pinpoint citations remain marked `widely-reported-citation-pending` / `TODO-verify` until verified directly against official Supreme Court Reports.
- Ratlam `Section 133 CrPC → Section 152 BNSS, 2023` bare-Act parity and individual judge opinion authorship/splits remain `TODO-verify`.
- Live Chrome remote-debugging walkthrough and live external LLM `/api/grade` adversarial test require local Chrome remote debugging (`chrome://inspect/#remote-debugging`) and an API key (`GEMINI_API_KEY` or `OPENAI_API_KEY`).
