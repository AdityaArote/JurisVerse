# JurisVerse Interactive Courtroom Experience Architecture

This document covers **Phase 1 (Directed Camera System)** and **Phase 2 (Hearing State Machine & Generic Case Schema)** implemented as modular extensions on top of JurisVerse's existing Three.js + Next.js App Router courtroom.

---

## Folder Structure

- `/data/courtroom/shots.ts` — Declarative `SHOT_LIBRARY` (15 camera shots), `PRESET_TO_SHOT_ID`, and `SHOTS_MENU_PRIMARY`.
- `/data/courtroom/hearingStates.ts` — 11-state finite state machine specification (`HEARING_STATE_SPECS` + `ORDERED_HEARING_STATES`).
- `/data/cases/maneka-gandhi.json` — Generic hearing payload for *Maneka Gandhi v. Union of India (1978)* (`facts`, `issues`, Articles `14/19/21`, `coreDoctrine`, `precedents`, `questionBank`, `opposingCounsel` with `rebuttalTriggers`, and `judgment` summaries).
- `/data/cases/schema.ts` — Typed schema definitions (`HearingCaseData`, `HearingQuestion`, `HearingRebuttalTrigger`) and `getHearingCaseData(slug)` loader.
- `/app/store/useHearingStore.ts` — Zustand store holding both active hearing FSM state and directed camera overrides.
- `/app/components/courtroom/CameraDirector.ts` — Imperative Three.js camera director controlling eased transitions (`easeInOutCubic`, `easeOutExpo`, `criticallyDamped`), 500ms speaker-follow hold, handheld drift, slow dolly-in, and strictly clamped Free Look `OrbitControls`.
- `/app/components/courtroom/Courtroom3DCanvas.tsx` — Mounts `CameraDirector` inside the Burmese teak WebGL scene.
- `/app/components/courtroom/CourtroomViewport.tsx` — Shots menu (`Full Hall · Bench · Podium · Counsel · State · Constitution` + `Shots` drawer), `Auto` / `Manual (8s)` status indicator, and `Free Look` toggle.
- `/app/components/hearing/HearingSessionBar.tsx` — Interactive lower-third subtitles, speaker identity plate, 11-phase progress rule, countdown timer, typed oral submission fallback, SFX cue badge, and `Reduced Motion` toggle.

---

## Phase 1: Directed Camera System (`CameraDirector`)

Free `OrbitControls` is **off by default**. Instead, `CameraDirector` drives the perspective camera across structured shots defined in `/data/courtroom/shots.ts`:

| Shot ID | Label | Category | Notes |
| --- | --- | --- | --- |
| `establishing_wide` | Full Hall | `primary` | Establishing wide view (`heroMode` landing default) |
| `bench_wide` | Constitution Bench | `primary` | Five-judge raised teak dais overview |
| `podium_pov` | Advocate Podium POV | `primary` | **Default in case hearings**; first-person from lectern with slow dolly-in |
| `counsel_petitioner` | Petitioner Counsel | `primary` | Stage-left petitioner counsel bench |
| `opposing_counsel` | Union / State Bench | `primary` | Stage-right Union of India counsel table with slow dolly-in |
| `constitution_insert` | Constitution Insert | `primary` | Spotlit leather-bound Constitution close-up |
| `gallery_reverse` | Gallery Reverse | `cinematic` | Reverse angle across foreground gallery toward spectators |
| `judgment_wide` | Judgment Wide | `cinematic` | Low slow-dolly framing of the Bench & Lion Capital |
| `judge_closeup_1` .. `judge_closeup_7` | Justice 1..7 | `bench_closeup` | Individual close-ups across the 7-Judge Constitution Bench |

### Director Rules
1. **Speaker-Follow Hold**: Automatic phase/speaker transitions buffer for `500ms` (`speakerHoldMs`) before gliding so cuts feel editorial rather than twitchy.
2. **Manual Override + 8s Auto Resume**: Selecting a shot manually in the Shots bar sets `autoMode = false` and starts an `8s` idle timer (`checkAutoResume()`). After 8 seconds without manual overrides, directed framing resumes at the current hearing state's shot.
3. **Clamped Free Look**: Toggling `Free Look` enables `OrbitControls` clamped strictly to **±35° azimuth**, **±15° polar angle**, and `[0.72×, 1.45×]` distance around the active shot target. Pressing `Escape` immediately exits Free Look.
4. **Accessible Motion**: Automatically honors `prefers-reduced-motion: reduce` and exposes a manual **Reduced Motion** toggle that zeroes handheld camera drift and slow dolly motion.

---

## Phase 2: 11-State Hearing State Machine

Managed cleanly by Zustand in `/app/store/useHearingStore.ts` from declarative specs in `/data/courtroom/hearingStates.ts`:

`LOBBY` → `COURT_ASSEMBLES` ("All rise", 8s) → `CASE_CALLED` (8s) → `APPEARANCES` (20s) → `OPENING_SUBMISSION` (user, 180s) → `BENCH_QUESTIONS` (cycling `questionBank` + `judge_closeup_*`, 120s) → `OPPOSING_ARGUMENT` (Union of India, 90s) → `USER_REPLY` (90s) → `DELIBERATION` (15s) → `JUDGMENT` (20s) → `SCORECARD`

Each state specifies:
- `activeSpeaker` & `speakerLabel`
- `cameraShot` (and `longSpeech` dolly flag)
- `allowedActions` (`START_SESSION`, `ADVANCE`, `RECORD_APPEARANCE`, `SUBMIT_ARGUMENT`, `NEXT_BENCH_QUESTION`, `RESPOND_BENCH`, `DELIVER_JUDGMENT`, `VIEW_SCORECARD`, `RESET_HEARING`)
- `sfxCue` tag (plumbed to HUD now; wired to audio engine in Phase 6)
- `subtitleTemplate` (captions always visible in the lower-third bar)
- `timerSec`

---

## How to Add a New Case

1. Author `/data/cases/<slug>.json` following the structure of `/data/cases/maneka-gandhi.json` (ensure legal paraphrases are labeled `"summary"` and never invent verbatim judgment quotes).
2. Add the matching `LandmarkCase` entry in `/app/data/cases/` and map `<slug>` in `/data/cases/schema.ts` inside `getHearingCaseData(slug)` (otherwise `adaptLandmarkCaseToHearing` projects any registered `LandmarkCase` automatically).

---

## Manual Test Checklist (Phases 1 & 2)

### Phase 1 — Directed Camera System
- [ ] Open `/cases/maneka`: confirm the initial 3D viewport starts in `podium_pov` (facing the Bench from the lectern) and dragging the canvas does **not** spin freely.
- [ ] Click **Free Look** in the Shots bar: verify dragging orbits smoothly within tight bounds (`±35°` horizontal, `±15°` vertical) and stops cleanly at the clamp edge; press `Escape` or click **Free Look** again to smoothly settle back into the shot.
- [ ] Click `Bench` or open `Shots` and pick `Justice 4 (Center)` or `Gallery Reverse`: verify the badge changes to `Manual (8s)` and transitions smoothly (`easeInOutCubic` / `criticallyDamped`), then automatically returns to the hearing state's directed shot after 8 seconds idle.
- [ ] Toggle `Reduced Motion: On` in the Hearing bar and confirm subtle handheld camera drift stops immediately.
- [ ] On `/`, confirm swiping down over the 3D hero canvas scrolls cleanly on narrow/mobile widths until `Free Look` is explicitly enabled.

### Phase 2 — Hearing State Machine
- [ ] Click **Convene Court Hearing** (`LOBBY` → `COURT_ASSEMBLES`): verify `"All rise..."` lower-third subtitle displays, shot cuts to `establishing_wide` after the 500ms hold, and auto-advances at timer `0:00` through `CASE_CALLED` (`bench_wide`).
- [ ] Advance through `APPEARANCES` → `OPENING_SUBMISSION`: verify countdown reads `3:00`, camera slowly dollies forward (`podium_pov`), and typing an argument logs cleanly (`Logged Submissions: 1`).
- [ ] Advance into `BENCH_QUESTIONS`: submit answers to step through `questionBank` items while the camera cuts across `judge_closeup_*` perspectives (`500ms` editorial hold before cut).
- [ ] Continue through `OPPOSING_ARGUMENT` (`opposing_counsel`), `USER_REPLY` (`podium_pov`), `DELIBERATION` (`gallery_reverse`), `JUDGMENT` (`judgment_wide`), and `SCORECARD` (`constitution_insert`), then click **Restart Directed Hearing** to confirm a clean reset to `LOBBY`.

