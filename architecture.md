# JurisVerse — System Architecture (`architecture.md`)

> **Stack:** Next.js `16.5.0` (App Router, Turbopack), React `19.3.1`, TypeScript `^5`, Tailwind CSS `4.3.3`, Zustand `^5.1.0`, Three.js `^0.187.0` + `@react-three/fiber` `^9.8.2`, Motion `^15.0.1`.  
> **Persistence:** Browser-local (`localStorage` + `CacheStorage`); zero backend database.

---

## 1. High-Level System Overview

JurisVerse runs as a client-first Progressive Web App (PWA) with a single optional stateless Next.js API route (`/api/grade`) for structural IRAC grading (with automatic deterministic offline fallback).

```
┌───────────────────────────────────────────────────────────────────────────┐
│                         Next.js App Router (app/)                         │
│  / (app/page.tsx) · /cases/[slug] · /privacy · /manifest.webmanifest      │
└───────────────────┬───────────────────────────────────┬───────────────────┘
                    │                                   │
        ┌───────────▼───────────┐           ┌───────────▼───────────┐
        │   Learning & Profile  │           │   Courtroom Proceeding│
        │   useStudentStore.ts  │◄─────────►│   useHearingStore.ts  │
        │   (localStorage v4)   │           │   (Zustand FSM A → G) │
        └───────────┬───────────┘           └───────────┬───────────┘
                    │                                   │
        ┌───────────▼───────────┐           ┌───────────▼───────────┐
        │  Deterministic Libs   │           │   3D / 2D Viewport    │
        │  rubricGrader.ts      │           │   CourtroomViewport   │
        │  decorumScorer.ts     │           │   Courtroom3DCanvas   │
        │  transferDraw.ts      │           │   PhotorealisticStage │
        │  analyticsHelpers.ts  │           │   CameraDirector.ts   │
        │  profileTransfer.ts   │           └───────────────────────┘
        └───────────┬───────────┘
                    │ (optional HTTP POST)
        ┌───────────▼───────────┐
        │  POST /api/grade      │
        │  (Gemini/OpenAI +     │
        │   leak post-filter)   │
        └───────────────────────┘
```

---

## 2. Directory & Module Map

### App Routes (`app/`)
- [app/page.tsx](file:///Users/adityaarote/Codes/mocoProj/app/page.tsx) — Landing page: 3D courtroom hero, `01–04` case switcher (desktop index + mobile swipeable chips), `Cases That Shaped the Republic` 2×2 archive cards, `DoctrineMap`, archival colophon footer (`"Dramatised for learning; read the full judgment"`), and mobile bottom tab bar (`md:hidden`).
- [app/cases/[slug]/page.tsx](file:///Users/adityaarote/Codes/mocoProj/app/cases/%5Bslug%5D/page.tsx) — Static-generated case route (`maneka`, `kesavananda`, `ratlam`, `vishaka`) rendering `CaseExperienceClient`.
- [app/api/grade/route.ts](file:///Users/adityaarote/Codes/mocoProj/app/api/grade/route.ts) — `POST` structural IRAC grader (`issue`, `rule`, `application`, `counter`). Uses `GEMINI_API_KEY` or `OPENAI_API_KEY` when configured, always post-filtered by `sanitizeGradeResult`, falling back to `gradeArgumentWithRubric` when offline or unconfigured.
- [app/privacy/page.tsx](file:///Users/adityaarote/Codes/mocoProj/app/privacy/page.tsx) — Local storage and educational simulation notice.
- [app/manifest.ts](file:///Users/adityaarote/Codes/mocoProj/app/manifest.ts) & [public/sw.js](file:///Users/adityaarote/Codes/mocoProj/public/sw.js) — PWA manifest and Service Worker (`jurisverse-pwa-v4`, unregistered automatically in non-production via [PwaManager.tsx](file:///Users/adityaarote/Codes/mocoProj/app/components/PwaManager.tsx)).

### State Management
1. **[useStudentStore.ts](file:///Users/adityaarote/Codes/mocoProj/app/hooks/useStudentStore.ts) (`localStorage` keys: `jurisverse_users_v4`, `jurisverse_session_v4`):**
   - Manages Guest / Demo (`arjun_sharma`) / password-free local nickname profiles, `preferredMode` (`"learn" | "moot"`), `clerkCoachEnabled`, `xp`, `badges`, `masteredConcepts`, `reviewQueue` (Leitner boxes `1–4`: `1 / 3 / 7 / 21` days), `completedCases`, per-case `CaseSessionProgress`, and `StudentAnalytics` (`conceptStats`, `confidentCorrect`, `confidentWrong`, `unsureCorrect`, `unsureWrong`, `stageVisits`, `preTest`, `postTest`).
   - Exposes validated backup actions (`importProfileProgress` via [profileTransfer.ts](file:///Users/adityaarote/Codes/mocoProj/app/lib/profileTransfer.ts)).
2. **[useHearingStore.ts](file:///Users/adityaarote/Codes/mocoProj/app/store/useHearingStore.ts) (Zustand store):**
   - Drives the sequential **`A → G` Supreme Court proceeding engine** built from [proceedingTemplates.ts](file:///Users/adityaarote/Codes/mocoProj/data/courtroom/proceedingTemplates.ts).
   - Tracks `currentPhaseId`, `activeRole` (locked at Stage 3 Predict), `petitionerClockSec` / `respondentClockSec`, `interruptionActive` / `interruptionYielded`, `benchReactionScore` (`Leaning In` / `Probing` / `Attentive` / `Sceptical` — never gates Phase F or alters historical outcomes), and `activeShotId` / `autoMode` / `freeLook`.

### Core Domain Libraries (`app/lib/`)
- [rubricGrader.ts](file:///Users/adityaarote/Codes/mocoProj/app/lib/rubricGrader.ts) — Deterministic IRAC keyword analyzer, `containsHoldingOrOutcomeLeak` 5-gram + pattern detector, `buildHoldingNeutralSummary`, and `sanitizeGradeResult` (guarantees fixed holding-neutral hints).
- [decorumScorer.ts](file:///Users/adityaarote/Codes/mocoProj/app/lib/decorumScorer.ts) — 5-point Supreme Court procedure & decorum scorer (`VALID_HONORIFIC_PATTERNS`, yielding vs. `"Press Ahead"`, citation check, side clock check, responsiveness to question asked; marks exact Bar conventions `TODO-verify`).
- [transferDraw.ts](file:///Users/adityaarote/Codes/mocoProj/app/lib/transferDraw.ts) — `selectTransferQuestionIds` guarantees `≥ 2` `crosscase` items in every 10-question assessment draw.
- [analyticsHelpers.ts](file:///Users/adityaarote/Codes/mocoProj/app/lib/analyticsHelpers.ts) — `computeConceptAccuracyRows`, `getWeakConceptAreas`, `computePostTestMetrics` (per-case unlocked subset calculation), and `getRecommendedNextStep`.
- [profileTransfer.ts](file:///Users/adityaarote/Codes/mocoProj/app/lib/profileTransfer.ts) — Versioned (`exportVersion: 2`) JSON progress exporter and strict runtime validator/sanitizer (rejects malformed JSON, missing/mismatched versions, unknown case slugs, and invalid queue items).
- [opinionHelpers.ts](file:///Users/adityaarote/Codes/mocoProj/app/lib/opinionHelpers.ts) — `getSourcedRenderableOpinions` ensures `proceeding.opinions` renders separate opinion cards only when judge authorship and splits are sourced (otherwise falling back to holding summary + `"Individual opinions not yet verified"`).
- [badges.ts](file:///Users/adityaarote/Codes/mocoProj/app/lib/badges.ts) — Milestone badge definitions (`7-Day Chambers Streak`, `Misconception Cleared`, `Bench Decorum Exemplar`).

### Courtroom Rendering (`app/components/courtroom/`)
- [CourtroomViewport.tsx](file:///Users/adityaarote/Codes/mocoProj/app/components/courtroom/CourtroomViewport.tsx) — Viewport wrapper with automatic low-end / reduced-motion fallback (`prefers-reduced-motion`, `deviceMemory <= 2`, `hardwareConcurrency <= 2`, or unavailable WebGL) that unmounts `Courtroom3DCanvas` and renders `PhotorealisticStage` with a `"2D Safe Mode"` badge and manual toggle.
- [Courtroom3DCanvas.tsx](file:///Users/adityaarote/Codes/mocoProj/app/components/courtroom/Courtroom3DCanvas.tsx), [CameraDirector.ts](file:///Users/adityaarote/Codes/mocoProj/app/components/courtroom/CameraDirector.ts), [threeHelpers.ts](file:///Users/adityaarote/Codes/mocoProj/app/components/courtroom/threeHelpers.ts), [threeCharacters.ts](file:///Users/adityaarote/Codes/mocoProj/app/components/courtroom/threeCharacters.ts), [courtroomPostProcessing.ts](file:///Users/adityaarote/Codes/mocoProj/app/components/courtroom/courtroomPostProcessing.ts) — Dark teak Supreme Court hall, procedural draped Indian national flag (`createDrapedFlag` vertex-shader folds + 2048px Chakra texture), 7-judge bench, counsel podiums, and directed camera shots (`shots.ts`).

### Data Layer (`app/data/` & `data/`)
- **Proceeding Templates ([proceedingTemplates.ts](file:///Users/adityaarote/Codes/mocoProj/data/courtroom/proceedingTemplates.ts)):**
  - `constitution_bench_art32` (Maneka, Kesavananda — `Art. 145(3)` applies; Kesavananda enables `D5_INTERVENERS_AMICUS` = 18 phases, Maneka = 17 phases).
  - `criminal_appeal_art136` (Ratlam — 17 phases, does not claim `Art. 145(3)`).
  - `pil_writ_art32` (Vishaka — 17 phases, does not claim `Art. 145(3)`).
- **Landmark Cases ([app/data/cases/](file:///Users/adityaarote/Codes/mocoProj/app/data/cases/index.ts)):** `maneka-gandhi.ts`, `kesavananda-bharati.ts`, `ratlam-municipality.ts`, `vishaka-guidelines.ts`. Each carries `≥ 5` exhibits, a `12`-question assessment bank, `MisconceptionCard`s, `holdingSources`, `proceeding`, and three-tier verification markers (`verified-primary`, `widely-reported-citation-pending`, `TODO-verify`).
- **Doctrine & Ranks:** [app/data/doctrine.ts](file:///Users/adityaarote/Codes/mocoProj/app/data/doctrine.ts), [app/data/ranks.ts](file:///Users/adityaarote/Codes/mocoProj/app/data/ranks.ts).

---

## 3. Data Flow & Spoiler-Sealing Invariants

1. **Pre-F Isolation:** Until `judgmentRevealed === true` (set unconditionally when advancing `E1_JUDGMENT_RESERVED → F1_OPEN_COURT_PRONOUNCEMENT`):
   - `FactsExhibitsStage` hides misconception realities and `postPronouncementOnly` exhibits (`timebound-scheme`, `posh-2013`).
   - `StoryboardStage` locks Scene 3 (*Judgment & Principle*).
   - `RolePlayStage` `B3_AUTHORITIES_COMPILATION` excludes post-judgment statutes; `E1` hides co-judge votes until `F1`.
   - `QuizResultsStage` (Stage 5) remains completely locked.
   - `DoctrineMap` seals unplayed cases, cross-case edges, and downstream progeny.
   - `DiagnosticTestModal` unlocks Post-Test scenarios strictly per completed `coveredCaseSlug` and suppresses answers/rationales on Pre-Test and uncompleted cases.
2. **Historical Outcome Integrity:** Counsel/Judge performance updates `benchReactionScore` and qualitative comparisons (`PhaseFPanels.tsx`) only; it never alters the historical Supreme Court judgment.

---

## 4. Verification Tooling (`scripts/`)
- `npm run verify:phase3` ([verify_phase3.ts](file:///Users/adityaarote/Codes/mocoProj/scripts/verify_phase3.ts)) — Per-case Post-Test gating counts, `/api/grade` adversarial fallback + mocked LLM leak post-filtering, `DoctrineMap` `0`/`1`/`4`-case isolation, `12/12` `A1 → G1` path walkthroughs, and Decorum `"Press Ahead"` penalty.
- `npm run verify:phase4` ([verify_phase4.ts](file:///Users/adityaarote/Codes/mocoProj/scripts/verify_phase4.ts)) — SSR render check of test-only [phaseFOpinionsFixture.ts](file:///Users/adityaarote/Codes/mocoProj/scripts/fixtures/phaseFOpinionsFixture.ts) vs. production cases, `hasInterveners = false` `"Unverified"` rendering, per-case Post-Test gain, `200/200` Transfer draws guaranteeing `≥ 2` `crosscase` items, `ConceptTag` analytics, and v2 JSON export/import validation.
- `npx tsc --noEmit` & `npm run build` — Full TypeScript and Next.js Turbopack production build checks.
