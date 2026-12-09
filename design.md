# JurisVerse — Living Design & Architecture Document

> **Maintenance Rule:** Keep this file synchronized with the codebase. **Every time any UI component, visual token, animation, learning mechanic, route, or data schema is added or modified**, update the relevant section below and append an entry to the [Changelog](#changelog).

---

## 1. Visual Identity — *Museum Nocturne*

JurisVerse pairs a dark archival museum palette with warm brass accents, editorial serif typography, and restrained 3D courtroom staging.

### Color Tokens (`app/globals.css`)
| Role | Token / Hex | Usage |
| --- | --- | --- |
| Primary Background (Obsidian) | `--bg-obsidian` / `#12100E` | Page canvas, modal inner panels, card bases |
| Elevated Surface | `--surface-elevated` / `#1B1815` | Stage sheets, modal containers, active pills |
| Primary Ink (Parchment) | `--parchment-ink` / `#EFEAE0`, `#F3ECDD` | Headlines, primary buttons, body copy |
| Muted Stone | `--stone-muted` / `#9A9286`, `#B5AE9F` | Secondary metadata, descriptions, inactive tabs |
| Burnished Brass / Gold | `--brass` / `#C8A96A`, `--gold` / `#C2A26D`, `#D9BE8D` | Citations, section eyebrows, seals, spotlight & borders |
| Hairline Borders | `rgba(239, 234, 224, 0.14)` / `0.24` | Card frames, dividers, stage tabs |
| Judicial Success | `#5f8d6b` border · `#152019` fill · `#cfe3d3` text | Correct rulings, persuasion, rubric hits |
| Judicial Rebuke / Alert | `#b55a4a` border · `#221513` fill · `#e6b8af` text | Misconceptions, wrong picks, unpersuaded bench |

### Typography (`app/layout.tsx`, `app/globals.css`)
- **Hero Display Slab:** `Besley` (`--font-slab-hero`, `.font-hero-slab`, weights 800/900) — landing hero case titles.
- **Editorial Serif:** `Cormorant Garamond` (`--font-serif`, `.font-serif-display`, `-0.02em` tracking) — headings, judicial quotes, storyboard panels.
- **UI Sans:** `Plus Jakarta Sans` (`--font-sans`) — controls, paragraphs, form inputs.
- **Citation Mono:** `JetBrains Mono` (`--font-mono`, `.font-mono-citation`, `11px`, `0.14em` tracking, uppercase) — citations, stage tags, timers, badges.

---

## 2. Motion, WebGL & UI Primitives (`app/components/ui/`)

All animated components respect `prefers-reduced-motion: reduce` (via `useReducedMotion` or `matchMedia`).

| Component | File | Behavior & Styling |
| --- | --- | --- |
| **LayoutTextFlip** | `app/components/ui/layout-text-flip.tsx` | Landing header `"Welcome to [JurisVerse]"` word cycler (`JurisVerse`, `Supreme Court`, `Case Archive`). Header uses `md:grid md:grid-cols-[1fr_auto_1fr]` and `min-w-[156px]` on the pill so center nav stays stationary. |
| **PillNav** | `app/components/ui/PillNav.tsx` | Top-level section navigation (`Courtroom`, `Cases`, `Doctrine Map`, `Archive`). |
| **LuminousType** | `app/components/ui/LuminousType.tsx` | 60fps radial spotlight sweep across hero case titles, tracking pointer hover. |
| **KineticText** | `app/components/ui/kinetic-text.tsx` | Spring-driven per-character 3D kinetic reveal (`useInView`) + interactive hover spring for `"Cases That Shaped the Republic"` while preserving `font-serif-display` (`Cormorant Garamond`, `font-normal`, `#F3ECDD`). |
| **CometCard + CardSpotlight + CanvasRevealEffect** | `app/components/ui/comet-card.tsx`, `app/components/ui/card-spotlight.tsx`, `app/components/ui/canvas-reveal-effect.tsx` | Combined on the 4 case archive cards in `#cases`. `CometCard` provides spring-based 3D perspective tilt (`rotateDepth={8}`, `translateDepth={12}` on wide cards), hover scale (`1.05`, `z: 50`), and radial glare overlay; `CardSpotlight` renders the golden brass WebGL dot-matrix spotlight (`radius={340}`, `color="#221910"`, `opacity-80`) inside. |
| **GradientButton** | `app/components/ui/gradient-button.tsx` | CSS `@property`-animated mahogany-to-brass radial & border gradient used on all **Chambers Review** buttons (`app/page.tsx`, `TopHud.tsx`, `QuizResultsStage.tsx`, `DossierModal.tsx`). |
| **ShinyButton** | `app/components/ui/shiny-button.tsx` | Motion-driven `--x` sheen button with Museum Nocturne brass border highlight (`--primary: #C8A96A`) used for the landing page header **Sign In / Profile Switch** button (`app/page.tsx`). |
| **3D Courtroom & CameraDirector** | `app/components/courtroom/` | Three.js courtroom with `CameraDirector` (500ms speaker hold, 8s manual override auto-resume, clamped Free Look ±35°/±15°). |

---

## 3. Learning Loop & Pedagogy

JurisVerse connects the **5 Case Workspace Stages** with an authentic **Indian Supreme Court Proceeding Pipeline (`A → G`)** defined in `data/courtroom/proceedingTemplates.ts` (`Constitution Bench Writ (Art. 32)`, `3-Judge PIL Writ (Art. 32)`, `Division Bench Criminal Appeal / SLP`), layered on top of **Predict → Argue → Reserve → Pronounce → Compare → Transfer → Review**:

1. **Stage 01 — Facts & Exhibits (`FactsExhibitsStage.tsx`):**
   - ≥ 5 primary exhibits per case with `plainEnglish` toggles (in Learn mode), searchable [GlossaryModal](file:///Users/adityaarote/Codes/mocoProj/app/components/modals/GlossaryModal.tsx) (neutral abstract definitions without outcome spoilers), **Common Misconceptions** cards (Constitutional Reality sealed until `judgmentRevealed`), optional **Baseline Pre-Test** (`DiagnosticTestModal` suppresses answers & rationales during Pre-Test), `postPronouncementOnly` sealing (`timebound-scheme`, `posh-2013`), three-tier `SourceStatusBadge` (`verified-primary`, `widely-reported-citation-pending`, `TODO-verify`), and Ratlam's **Updated Law Note** (**Section 133 CrPC → Section 152 BNSS, 2023**, effective 1 July 2024).
   - Passive clicks award `0 XP`.
2. **Stage 02 — Storyboard (`StoryboardStage.tsx`):**
   - Neutral Scene 1–2 visual plates + Web Speech narration. **Scene 3 (*Judgment & Principle*) remains sealed** until **Phase F**.
3. **Stage 03 — Role-Aware Predict & Counsel Brief (`ArgumentsStage.tsx`):**
   - Petitioner vs. State submissions, legal theory builder, visible proceeding docket/quorum/appearances record with `SourceStatusBadge`, and **Role-Aware Predict** (`Judge` = *Tentative Bench View before hearing*; `Petitioner / Respondent Counsel` = *Pre-Hearing Case Theory*), requiring `Sure` / `Unsure`, a **≥ 25-character one-line legal reason**, and a non-blocking soft nudge toward citing an Article, doctrine, or exhibit. Role is locked here and never re-asked in Phase 2.
4. **Stage 04 — Full `A → G` Supreme Court Proceeding (`RolePlayStage.tsx` + `HearingSessionBar.tsx` + `ClerkCoachOverlay.tsx` + `useHearingStore`):**
   - **Section A (`A1`–`A5`):** Pre-hearing AoR filing, Registry scrutiny, listing/notice, counter/rejoinder, and Bench Constitution (**Article 145(3)** shown ONLY for Constitution Bench writs *Maneka* & *Kesavananda*; *Ratlam* & *Vishaka* mark actual Bench as `TODO-verify`). Judge observes pre-hearing records without filing.
   - **Section B (`B1`–`B3`):** `B1` Synopsis reuses Stage 1 Facts; **Counsel in `B2`** files Written IRAC via `/api/grade` (structural prompt, zero holding spoilers) with **automatic offline fallback to `rubricGrader.ts`**; **Judge in `B2`** reads both sides' submissions and frames dispositive issues (no filing / no written IRAC); `B3` Compilation reuses **pre-judgment** Stage 1 exhibits only.
   - **Section C (`C1`–`C2`):** Court Assembles (*All Rise*), Matter Called, Appearances noted (`SourceStatusBadge`).
   - **Section D (`D1`–`D5`):** Ordered oral hearing (`D1` Petitioner opens → `D2` mid-argument **Bench interruptions** + Authority Cards → `D3` Respondent replies → `D4` Petitioner rejoinder → `D5` Interveners/Amicus where configured) under compressed per-side clocks (`Pet` / `Resp`) + **Procedure & Decorum Scorer** (`app/lib/decorumScorer.ts`: respectful address forms accepted without penalty with `TODO-verify` citation note, yielding vs. immediate `"Press Ahead"` deduction, citation form, compressed clock adherence, answering the specific question asked).
   - **Section E (`E1`):** Judgment Reserved (`Curia Advisari Vult`). Performance updates live Bench reactions (`Leaning In` / `Probing` / `Sceptical`) only and never alters historical outcomes. **Judge** records own Bench vote and ≥30-character reasoned opinion draft before any real opinion or co-judge vote unseals.
   - **Sections F & G (`F1`, `G1`):** Unconditional `E1 → F1` open-court pronouncement unsealing Scene 3 storyboard, misconception realities, Stage 1 post-judgment exhibits, and Stage 5. `F1` displays `proceeding.opinions` only when judge authorship and splits are sourced (otherwise showing the sourced holding summary plus an `"Individual opinions not yet verified"` notice), alongside Counsel's qualitative *"How Your Argument Would Have Fared"* + *"What I Would Argue Differently"* reflection or Judge's *"Your Draft vs. the Bench"*. `G1` displays `postJudgment` (`operativeOrder`, `consequence`, `laterDevelopments`), `holdingSources` linked to primary exhibits with `SourceStatusBadge`, and a direct link into the newly unsealed `DoctrineMap`.
   - **Clerk Coach Overlay:** Procedural phase guide referencing `ProceedingTemplate`, auto-fading after the 1st Constitutional Seal with manual toggle.
5. **Stage 05 — Transfer & Mastery (`QuizResultsStage.tsx`):**
   - Sealed behind `judgmentRevealed` until **Phase F (Pronouncement)** completes so holdings, outcomes, takeaways, and transfer rationales never leak early.
   - Randomized 10-question assessment drawn from each case's **12-question bank** across 5 types: `mcq`, `authority`, `transfer` (written scenario graded via rubric), `flaw`, and `crosscase`, each with `Sure`/`Unsure` confidence and response-time tracking.
   - **Mastery Seal** requires **≥ 80%** accuracy, unlocking `ConceptTag`s on the Doctrine Map.
6. **Chambers Review & Doctrine Map:**
   - **Leitner Queue (`ChambersReviewModal.tsx`):** Missed questions enter Box 1 (`1 / 3 / 7 / 21` days); confident-wrong answers flag `misconceptionFlagged: true`. Daily 5-card review awards streak XP.
   - **Doctrine Map (`DoctrineMap.tsx`, `app/data/doctrine.ts`):** Interactive SVG lineage for **All Cases Overview** (`Gopalan → Maneka → Ratlam → Vishaka` + `Golaknath → Kesavananda`) plus per-case **Antecedents → Turning Point → Downstream Progeny** diagrams on `/` and inside every case (`Case Doctrine Map` modal), strictly isolating unplayed cases and cross-case edges/progeny until completed.
7. **Modes, XP, Analytics & Profiles:**
   - **Modes:** `Learn` (hints, glossary, plain-English) vs. `Moot` (shorter timers, no hints, stricter reflection threshold, bonus XP).
   - **Profiles (`ProfileAuthModal.tsx`, `useStudentStore.ts`):** Password-free local nickname profiles stored in `localStorage` (`jurisverse_users_v4`), with one-click switching between custom nicknames, **Arjun Sharma** (demo), and **Guest Scholar** from the header and `DossierModal`.
   - **Analytics (`DossierModal.tsx`, `DiagnosticTestModal.tsx`):** Local accuracy, avg response time, confidence calibration, stage visits, and Pre → Post diagnostic learning gain (Post-Test gated until all 4 covered cases complete, with explanations per item shown only for completed cases).

---

## 4. Key Routes & Directories

- `app/page.tsx` — Landing hero (3D chamber + `LayoutTextFlip` header + `GradientButton` Chambers Review + `ShinyButton` Sign In + `KineticText` heading + 4 `CometCard` + `CardSpotlight` case cards + `DoctrineMap`).
- `data/courtroom/proceedingTemplates.ts` — Data-driven Sections `A`–`G` proceeding templates (`constitution_bench_art32`, `pil_writ_art32`, `criminal_appeal_art136`) with per-role actions, Clerk coaching, and scoring criteria.
- `app/lib/rubricGrader.ts` & `app/lib/decorumScorer.ts` — Deterministic offline IRAC rubric analyzer and 5-criterion Supreme Court Procedure & Decorum scorer.
- `app/components/hearing/ClerkCoachOverlay.tsx` & `HearingSessionBar.tsx` — Mastery-fading Clerk guide, compressed side clocks, mid-argument Bench interruption controls, and Section `A`–`G` progress bar.
- `app/components/ui/UnverifiedBadge.tsx` — Three-tier `SourceStatusBadge` (`verified-primary`, `widely-reported-citation-pending`, `TODO-verify`).
- `app/cases/[slug]/page.tsx` → `app/components/CaseExperienceClient.tsx` — 5-stage workspace + directed `A → G` proceeding engine.
- `app/api/grade/route.ts` — `POST` rubric grading endpoint.
- `app/privacy/page.tsx` — Local storage & educational notice.
- `app/data/cases/` — 4 landmark cases (`maneka-gandhi.ts`, `kesavananda-bharati.ts`, `ratlam-municipality.ts`, `vishaka-guidelines.ts`) with `proceeding` records, `holdingSources`, and explicit `TODO-verify` annotations.

---

## Changelog

- **2026-12-06 — Learning Loop Overhaul (Steps 1–11):** Upgraded pedagogy to *Predict → Argue → Reveal → Reflect → Transfer → Review*; added Authority Cards + Judge Mood, `/api/grade` IRAC rubric grading, 5 question types with 12-question banks and ≥80% mastery seals, Leitner Chambers Review, Learn/Moot modes + Glossary, rebalanced XP, Pre/Post analytics, Ratlam **Section 133 CrPC → Section 152 BNSS** update note, and password-free local nickname profiles.
- **2026-12-06 — Per-Case Doctrine Map:** Expanded `DoctrineMap` and `doctrine.ts` from a single overview into full **Antecedents → Turning Point → Progeny** graphs and 3-column analyses for all 4 cases (`/` tabs + `Case Doctrine Map` modal in case workspaces).
- **2026-12-06 — Chambers Review GradientButton:** Added `lib/utils.ts` and `app/components/ui/gradient-button.tsx` with Museum Nocturne mahogany/brass `@property` gradients in `app/globals.css`; applied to all Chambers Review triggers.
- **2026-12-06 — SmokeType Section Title:** Created `app/components/ui/SmokeType.tsx` for `"Cases That Shaped the Republic"` in `#cases`.
- **2026-12-06 — Golden CardSpotlight Case Cards:** Added `app/components/ui/canvas-reveal-effect.tsx` and `app/components/ui/card-spotlight.tsx` (golden brass dot-matrix, `opacity-80`, `radius={340}`, `color="#221910"`, `prefers-reduced-motion` aware) on the 4 case cards in `app/page.tsx`.
- **2026-12-06 — Profile Switcher Fix & Header LayoutTextFlip Stabilization:** Added `Switch Scholar` inside `DossierModal.tsx`, wired the header profile button to always open `ProfileAuthModal`, added `app/components/ui/layout-text-flip.tsx` for `"Welcome to [JurisVerse]"`, and locked navbar alignment with `md:grid md:grid-cols-[1fr_auto_1fr]` and `min-w-[156px]`.
- **2026-12-06 — CometCard 3D Tilt on Case Archive Cards:** Added `app/components/ui/comet-card.tsx` (with `useReducedMotion` guard) wrapping the 4 `CardSpotlight` archive cards in `app/page.tsx` (`rotateDepth={8}`, `translateDepth={12}`) while keeping the golden spotlight active.
- **2026-12-06 — ShinyButton on Page 1 Sign In:** Added `app/components/ui/shiny-button.tsx` (brass-themed `--x` sheen with `useReducedMotion` support) and replaced the landing header profile/sign-in button in `app/page.tsx`.
- **2026-12-06 — KineticText on Page 2 Heading:** Added `app/components/ui/kinetic-text.tsx` and replaced `SmokeType` on `"Cases That Shaped the Republic"` in `app/page.tsx` while keeping the exact `font-serif-display` (`Cormorant Garamond`, `font-normal`, `#F3ECDD`) font style.
- **2026-12-06 — Ceremonial Indian National Flag & Hydration Fix:** Upgraded `createIndianFlagTexture` (`2048×1368`, 24-spoke Chakra, muted palette) and `createDrapedFlag` (`3:2` `48×32` plane, hoist sleeve + brass rings, vertex-shader folds/sag/ambient sway, `MeshPhysicalMaterial` + cloth-weave normal map, shadow depth shader) in `threeHelpers.ts` + `Courtroom3DCanvas.tsx`; made `KineticText` mount-guarded for SSR hydration parity and disabled `PwaManager` Service Worker chunk caching in non-production (`sw.js` bumped to `jurisverse-pwa-v3`).
- **2026-12-09 — Proceeding Refactor Phase 1 (Template Schema, Case Proceeding Data & Role-Aware Predict):** Created `data/courtroom/proceedingTemplates.ts` (`Constitution Bench Writ (Art. 32)`, `3-Judge PIL Writ (Art. 32)`, `Division Bench Criminal Appeal / SLP` covering Sections `A` Pre-Hearing → `G` Post-Judgment); extended `app/types/case.ts` (`CaseProceedingData`, `ProceedingTemplateId`, `PredictFrameKind`, `PredictionRecord.reason`, `DecorumScoreResult`, `judgeOpinionDraft`, `judgeVote`, `postRevealReflection`) and `useStudentStore.ts`; populated `proceeding` + `holdingSources` with explicit `TODO-verify` tags across all 4 case files; upgraded `ArgumentsStage.tsx` (with `RolePlayStage.tsx` reflection readout) to select proceeding role and capture a required one-line reason framed as *Tentative Bench View* (`Judge`) or *Pre-Hearing Case Theory* (`Counsel`).
- **2026-12-09 — Pre-Phase-2 Fixes (Spoiler Seals, UI `Unverified` Markers, Stub Hygiene & Predict ≥25-Char Validation):** Added `app/components/ui/UnverifiedBadge.tsx`; sealed `QuizResultsStage.tsx` until `judgmentRevealed`, sealed `FactsExhibitsStage.tsx` misconception realities and `postPronouncementOnly` exhibits (`timebound-scheme`, `posh-2013`), and removed pre-F holding spoilers from Stage 1 exhibits (`maneka-gandhi.ts`, `kesavananda-bharati.ts`, `vishaka-guidelines.ts`); kept `ratlam` & `vishaka` `proceeding` records as explicit `TODO-verify` stubs; surfaced `UnverifiedBadge` visibly in `CaseExperienceClient.tsx`, `FactsExhibitsStage.tsx`, and `ArgumentsStage.tsx`; raised Predict one-line reason minimum to 25 characters with a non-blocking doctrine/Article/exhibit soft nudge.
- **2026-12-09 — Proceeding Refactor Phase 2 (Full-App Spoiler Cleanup, 3-Tier Verification, Ordered A→G Engine, Clerk Overlay & Decorum Scorer):** Sealed unplayed cases in `DoctrineMap.tsx` (both landing `/` and in-case), masked `DiagnosticTestModal` Pre-Test answers/rationales, neutralized `GLOSSARY_TERMS`, `CASE_EDITORIAL` (`app/page.tsx`), Stage 2 storyboard badges, and `argumentRubric` + `/api/grade` prompts, and gated `ChambersReviewModal` behind completed cases; implemented 3-tier `SourceStatusBadge` (`verified-primary`, `widely-reported-citation-pending`, `TODO-verify`) and scoped Article 145(3) strictly to Constitution Bench writs; refactored `useHearingStore.ts`, `HearingSessionBar.tsx`, and `RolePlayStage.tsx` around `ProceedingTemplate` (`A1 → G1` ordered without skipped phases, branching on Predict role without re-asking); placed B2 Written IRAC (`/api/grade` + automatic offline `rubricGrader.ts` fallback), Judge read/frame-issues path, B1 Stage 1 Facts reuse, B3 pre-judgment-only Authorities compilation, D2 mid-argument Bench interruptions with compressed side clocks, Judge E1 opinion draft & sealed co-judge votes, `ClerkCoachOverlay.tsx` (auto-fading after 1st Seal + manual toggle), and `app/lib/decorumScorer.ts`.
- **2026-12-09 — Pre-Phase-3 Fixes (1–6) & Phase 3 (Unconditional Pronouncement, Qualitative Comparison & Post-Judgment Record):** Gated Outcome Post-Test in `DiagnosticTestModal.tsx`, `DossierModal.tsx`, `QuizResultsStage.tsx`, and `CaseExperienceClient.tsx` until all 4 covered cases complete (`coveredCaseSlug` per question); hardened `/api/grade` + `rubricGrader.ts` (`containsHoldingOrOutcomeLeak`, `sanitizeGradeResult`) to emit only fixed holding-neutral hints even under adversarial inputs or leaky LLM payloads; downgraded all `verified-primary` badges across all 4 case files, `FactsExhibitsStage.tsx`, and `RolePlayStage.tsx` to `widely-reported-citation-pending` (SCI Maneka PDF fetch failed SSL certificate verification); tightened `DoctrineMap.tsx` + `app/data/doctrine.ts` (`linkedCaseSlug`, `crossCaseDeps`) for strict `0` / `1` / `4`-case isolation; verified all 12 `A1 → G1` role paths and enforced unconditional `"Press Ahead"` decorum score reduction; completed Phase 3 across `app/types/case.ts`, `data/courtroom/hearingStates.ts`, `useHearingStore.ts`, `useStudentStore.ts`, `HearingSessionBar.tsx`, `CaseExperienceClient.tsx`, and `RolePlayStage.tsx` (removed `persuasionScore` gate, `reArgueRequired`, `REVISE_ARGUMENTS`, and `unpersuaded` mood in favor of live reactive `benchReactionScore`; unconditional `E1 → F1` unsealing; strictly sourced `proceeding.opinions` vs. `"Individual opinions not yet verified"` fallback; Counsel *"How Your Argument Would Have Fared"* + persisted *"What I Would Argue Differently"*; Judge *"Your Draft vs. the Bench"*; Phase G `postJudgment`, exhibit-linked `holdingSources`, and unsealed DoctrineMap trigger; Stage 5 remains sealed until F).

