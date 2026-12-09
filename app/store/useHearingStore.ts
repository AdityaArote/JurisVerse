"use client";

import { create } from "zustand";
import { getCaseBySlug } from "@/app/data/cases";
import { getHearingCaseData, type HearingCaseData } from "@/data/cases/schema";
import {
  buildProceedingPhases,
  type ProceedingPhaseId,
  type ProceedingPhaseSpec,
} from "@/data/courtroom/proceedingTemplates";
import {
  HEARING_STATE_SPECS,
  type ActiveSpeakerId,
  type HearingActionType,
  type HearingPhaseState,
  type HearingStateSpec,
} from "@/data/courtroom/hearingStates";
import {
  PRESET_TO_SHOT_ID,
  SHOT_LIBRARY,
  type ShotId,
} from "@/data/courtroom/shots";
import type {
  AuthorityPickRecord,
  CameraPreset,
  JudgeMood,
  LandmarkCase,
  LearningMode,
  RoleType,
} from "@/app/types/case";

export interface HearingEventPayload {
  type: HearingActionType;
  text?: string;
  cardId?: string;
}

export function deriveJudgeMood(
  score: number,
  threshold: number,
  evaluatedAtJudgment = false
): JudgeMood {
  if (evaluatedAtJudgment && score < threshold) return "unpersuaded";
  if (score >= 75) return "persuaded";
  if (score >= 58) return "inclined";
  if (score >= 42) return "attentive";
  return "sceptical";
}

function mapPhaseToLegacyHearingState(phaseId: ProceedingPhaseId): HearingPhaseState {
  switch (phaseId) {
    case "C1_COURT_ASSEMBLES":
      return "COURT_ASSEMBLES";
    case "C2_MATTER_CALLED_APPEARANCES":
      return "APPEARANCES";
    case "D1_PETITIONER_OPENS":
      return "OPENING_SUBMISSION";
    case "D2_BENCH_INTERRUPTIONS":
      return "BENCH_QUESTIONS";
    case "D3_RESPONDENT_REPLIES":
      return "OPPOSING_ARGUMENT";
    case "D4_PETITIONER_REJOINDER":
    case "D5_INTERVENERS_AMICUS":
      return "USER_REPLY";
    case "E1_JUDGMENT_RESERVED":
      return "DELIBERATION";
    case "F1_OPEN_COURT_PRONOUNCEMENT":
      return "JUDGMENT";
    case "G1_POST_JUDGMENT_FOLLOWUP":
      return "SCORECARD";
    default:
      return "LOBBY";
  }
}

function computeInitialClocks(mode: LearningMode) {
  return {
    petitionerClockSec: mode === "moot" ? 135 : 180,
    respondentClockSec: mode === "moot" ? 110 : 150,
  };
}

interface HearingStoreState {
  caseItem: LandmarkCase | null;
  caseData: HearingCaseData | null;
  proceedingPhases: ProceedingPhaseSpec[];
  currentPhaseId: ProceedingPhaseId;
  activeRole: RoleType;
  hearingState: HearingPhaseState;
  activeSpeaker: ActiveSpeakerId;
  speakerLabel: string;
  subtitleText: string;
  lastSfxCue: HearingStateSpec["sfxCue"];

  // Compressed side clocks
  petitionerClockSec: number;
  respondentClockSec: number;
  timerRemainingSec: number | null;
  timerActive: boolean;

  // Mid-argument Bench interruptions
  interruptionActive: boolean;
  interruptionYielded: boolean;
  interruptionPausedNotice: string | null;

  // Directed Camera state
  activeShotId: ShotId;
  autoMode: boolean;
  manualOverrideUntilMs: number | null;
  freeLook: boolean;
  reducedMotion: boolean;

  // Interactive Session & Stakes state
  learningMode: LearningMode;
  activeQuestionIndex: number;
  submissions: string[];
  citedPrecedents: string[];
  persuasionScore: number;
  judgeMood: JudgeMood;
  authorityPicks: Record<string, AuthorityPickRecord>;
  benchFeedback: string | null;

  // Actions
  initHearingCase: (slug: string, defaultShot?: ShotId) => void;
  setActiveRole: (role: RoleType) => void;
  setLearningMode: (mode: LearningMode) => void;
  advanceProceedingPhase: () => ProceedingPhaseId | null;
  jumpToProceedingPhase: (phaseId: ProceedingPhaseId) => void;
  resetProceeding: () => void;
  triggerBenchInterruption: (questionIdx?: number) => void;
  yieldToBenchInterruption: () => void;
  pushPastBenchInterruption: () => void;
  selectBenchQuestionIndex: (idx: number) => void;

  // Legacy & shared director compatibility
  dispatchEvent: (action: HearingEventPayload) => void;
  jumpToPhase: (phase: HearingPhaseState) => void;
  adjustPersuasion: (delta: number, feedback?: string) => void;
  syncAuthorityPicks: (
    picks: Record<string, AuthorityPickRecord>,
    persuasionScore: number
  ) => void;
  tickTimer: (deltaSec: number) => void;
  selectShot: (shotId: ShotId, manual?: boolean) => void;
  selectPresetAsShot: (preset: CameraPreset, manual?: boolean) => void;
  checkAutoResume: () => void;
  setFreeLook: (enabled: boolean) => void;
  setReducedMotion: (enabled: boolean) => void;
  citePrecedent: (name: string) => void;
}

const QUESTION_CLOSEUPS: ShotId[] = [
  "judge_closeup_4",
  "judge_closeup_2",
  "judge_closeup_5",
  "judge_closeup_1",
  "judge_closeup_6",
  "judge_closeup_3",
];

function computePhasePresentation(
  phaseSpec: ProceedingPhaseSpec,
  caseItem: LandmarkCase | null,
  caseData: HearingCaseData | null,
  questionIndex: number,
  persuasionScore: number,
  learningMode: LearningMode,
  role: RoleType
) {
  const legacyState = mapPhaseToLegacyHearingState(phaseSpec.id);
  const spec = HEARING_STATE_SPECS[legacyState];
  const threshold = learningMode === "moot" ? 60 : 48;

  let speakerLabel = phaseSpec.whoSpeaks;
  let subtitleText = phaseSpec.allowedActionsByRole[role].rolePrompt;
  let cameraShot = phaseSpec.cameraShot;
  let interruptionActive = false;

  if (phaseSpec.id === "C1_COURT_ASSEMBLES") {
    subtitleText = "All rise. The Hon’ble Bench takes the dais in Supreme Court Courtroom No. 1.";
  } else if (phaseSpec.id === "C2_MATTER_CALLED_APPEARANCES") {
    subtitleText = caseItem
      ? `Calling ${caseItem.shortTitle} (${caseItem.citation.split("•")[0].trim()}). Appearances noted on the record.`
      : subtitleText;
  } else if (
    phaseSpec.id === "D2_BENCH_INTERRUPTIONS" &&
    caseData?.authorityChallenges.length
  ) {
    const ch =
      caseData.authorityChallenges[questionIndex % caseData.authorityChallenges.length];
    speakerLabel = ch.judgeRole;
    subtitleText = `Bench Interrupts: “${ch.questionSummary}”`;
    cameraShot = QUESTION_CLOSEUPS[questionIndex % QUESTION_CLOSEUPS.length];
    interruptionActive = true;
  } else if (phaseSpec.id === "D3_RESPONDENT_REPLIES" && caseData?.opposingCounsel.summaryPoints.length) {
    speakerLabel = caseData.opposingCounsel.roleTitle;
    subtitleText = caseData.opposingCounsel.summaryPoints[0];
  } else if (phaseSpec.id === "E1_JUDGMENT_RESERVED") {
    speakerLabel = "Hon’ble Bench (Curia Advisari Vult)";
    subtitleText =
      role === "judge"
        ? "Judgment reserved: review co-judge seats (sealed), record your provisional vote, and author your reasoned opinion before pronouncement."
        : "Oral arguments concluded. Judgment is reserved in chambers pending open-court pronouncement.";
  } else if (phaseSpec.id === "F1_OPEN_COURT_PRONOUNCEMENT") {
    if (persuasionScore < threshold && role !== "judge") {
      speakerLabel = "Hon’ble Bench (Preliminary Reservation)";
      subtitleText =
        "Bench notes gaps in your authorities or rubric — Phase 3 removes the lock; for now press Pronounce to review or strengthen authorities.";
    } else if (caseData) {
      speakerLabel = "Hon’ble Bench (Open-Court Pronouncement)";
      subtitleText = caseData.judgment.headlineSummary;
    }
  }

  const isTimedTurn =
    phaseSpec.section === "D" &&
    (phaseSpec.id === "D1_PETITIONER_OPENS" ||
      phaseSpec.id === "D2_BENCH_INTERRUPTIONS" ||
      phaseSpec.id === "D3_RESPONDENT_REPLIES" ||
      phaseSpec.id === "D4_PETITIONER_REJOINDER");

  return {
    currentPhaseId: phaseSpec.id,
    hearingState: legacyState,
    activeSpeaker: spec.activeSpeaker,
    speakerLabel,
    subtitleText,
    lastSfxCue: spec.sfxCue,
    timerRemainingSec: phaseSpec.timingSec,
    timerActive: isTimedTurn,
    activeShotId: cameraShot,
    interruptionActive,
    judgeMood: deriveJudgeMood(
      persuasionScore,
      threshold,
      phaseSpec.id === "F1_OPEN_COURT_PRONOUNCEMENT"
    ),
  };
}

export const useHearingStore = create<HearingStoreState>((set, get) => ({
  caseItem: null,
  caseData: null,
  proceedingPhases: [],
  currentPhaseId: "A1_PETITION_FILED",
  activeRole: "petitioner",
  hearingState: "LOBBY",
  activeSpeaker: "SYSTEM",
  speakerLabel: "Supreme Court Virtual Chamber",
  subtitleText: HEARING_STATE_SPECS.LOBBY.subtitleTemplate,
  lastSfxCue: "chamber_idle",

  petitionerClockSec: 180,
  respondentClockSec: 150,
  timerRemainingSec: null,
  timerActive: false,

  interruptionActive: false,
  interruptionYielded: true,
  interruptionPausedNotice: null,

  activeShotId: "podium_pov",
  autoMode: true,
  manualOverrideUntilMs: null,
  freeLook: false,
  reducedMotion: false,

  learningMode: "learn",
  activeQuestionIndex: 0,
  submissions: [],
  citedPrecedents: [],
  persuasionScore: 50,
  judgeMood: "attentive",
  authorityPicks: {},
  benchFeedback: null,

  initHearingCase: (slug, defaultShot = "podium_pov") => {
    const item = getCaseBySlug(slug) || null;
    const data = getHearingCaseData(slug);
    const mode = get().learningMode;
    const phases = item
      ? buildProceedingPhases(item.proceeding.templateId, item.proceeding.hasInterveners)
      : buildProceedingPhases("constitution_bench_art32", false);
    const firstPhase = phases[0];
    const clocks = computeInitialClocks(mode);
    const base = firstPhase
      ? computePhasePresentation(firstPhase, item, data, 0, 50, mode, get().activeRole)
      : null;

    set({
      caseItem: item,
      caseData: data,
      proceedingPhases: phases,
      ...(base || {}),
      ...clocks,
      activeShotId: defaultShot,
      autoMode: true,
      manualOverrideUntilMs: null,
      freeLook: false,
      activeQuestionIndex: 0,
      submissions: [],
      citedPrecedents: [],
      persuasionScore: 50,
      authorityPicks: {},
      benchFeedback: null,
      interruptionActive: false,
      interruptionYielded: true,
      interruptionPausedNotice: null,
    });
  },

  setActiveRole: (role) => {
    const state = get();
    const spec = state.proceedingPhases.find((p) => p.id === state.currentPhaseId);
    if (!spec) {
      set({ activeRole: role });
      return;
    }
    const patch = computePhasePresentation(
      spec,
      state.caseItem,
      state.caseData,
      state.activeQuestionIndex,
      state.persuasionScore,
      state.learningMode,
      role
    );
    set({ activeRole: role, ...patch });
  },

  setLearningMode: (mode) => {
    const state = get();
    const threshold = mode === "moot" ? 60 : 48;
    const clocks = computeInitialClocks(mode);
    set({
      learningMode: mode,
      petitionerClockSec: Math.min(state.petitionerClockSec, clocks.petitionerClockSec),
      respondentClockSec: Math.min(state.respondentClockSec, clocks.respondentClockSec),
      judgeMood: deriveJudgeMood(
        state.persuasionScore,
        threshold,
        state.currentPhaseId === "F1_OPEN_COURT_PRONOUNCEMENT"
      ),
    });
  },

  advanceProceedingPhase: () => {
    const state = get();
    const idx = state.proceedingPhases.findIndex((p) => p.id === state.currentPhaseId);
    if (idx < 0 || idx >= state.proceedingPhases.length - 1) return null;
    const nextSpec = state.proceedingPhases[idx + 1];
    const patch = computePhasePresentation(
      nextSpec,
      state.caseItem,
      state.caseData,
      state.activeQuestionIndex,
      state.persuasionScore,
      state.learningMode,
      state.activeRole
    );
    set({
      ...patch,
      activeShotId: state.autoMode ? patch.activeShotId : state.activeShotId,
      benchFeedback: null,
      interruptionPausedNotice: null,
    });
    return nextSpec.id;
  },

  jumpToProceedingPhase: (phaseId) => {
    const state = get();
    const spec = state.proceedingPhases.find((p) => p.id === phaseId);
    if (!spec) return;
    const patch = computePhasePresentation(
      spec,
      state.caseItem,
      state.caseData,
      state.activeQuestionIndex,
      state.persuasionScore,
      state.learningMode,
      state.activeRole
    );
    set({
      ...patch,
      activeShotId: state.autoMode ? patch.activeShotId : state.activeShotId,
    });
  },

  resetProceeding: () => {
    const state = get();
    const first = state.proceedingPhases[0];
    if (!first) return;
    const clocks = computeInitialClocks(state.learningMode);
    const patch = computePhasePresentation(
      first,
      state.caseItem,
      state.caseData,
      0,
      50,
      state.learningMode,
      state.activeRole
    );
    set({
      ...patch,
      ...clocks,
      autoMode: true,
      manualOverrideUntilMs: null,
      freeLook: false,
      activeQuestionIndex: 0,
      submissions: [],
      citedPrecedents: [],
      persuasionScore: 50,
      authorityPicks: {},
      benchFeedback: null,
      interruptionActive: false,
      interruptionYielded: true,
      interruptionPausedNotice: null,
    });
  },

  triggerBenchInterruption: (questionIdx) => {
    const state = get();
    const nextIdx =
      typeof questionIdx === "number" ? questionIdx : state.activeQuestionIndex;
    const ch = state.caseData?.authorityChallenges.length
      ? state.caseData.authorityChallenges[
          nextIdx % state.caseData.authorityChallenges.length
        ]
      : null;
    set({
      activeQuestionIndex: nextIdx,
      interruptionActive: true,
      speakerLabel: ch ? ch.judgeRole : "Hon’ble Bench",
      subtitleText: ch
        ? `Bench Interrupts: “${ch.questionSummary}”`
        : "Bench Interjection: Counsel, state the precise constitutional authority for that claim.",
      activeShotId: state.autoMode
        ? QUESTION_CLOSEUPS[nextIdx % QUESTION_CLOSEUPS.length]
        : state.activeShotId,
      interruptionPausedNotice: null,
    });
  },

  yieldToBenchInterruption: () => {
    set({
      interruptionActive: false,
      interruptionPausedNotice:
        "Yielded respectfully to the Bench. Cite an Authority Card and answer the question put before resuming.",
    });
  },

  pushPastBenchInterruption: () => {
    set({
      interruptionActive: false,
      interruptionYielded: false,
      interruptionPausedNotice:
        "Decorum penalty noted: Counsel spoke over an active Bench interjection instead of yielding immediately.",
    });
  },

  selectBenchQuestionIndex: (idx) => {
    const state = get();
    const ch = state.caseData?.authorityChallenges.length
      ? state.caseData.authorityChallenges[
          idx % state.caseData.authorityChallenges.length
        ]
      : null;
    set({
      activeQuestionIndex: idx,
      benchFeedback: null,
      speakerLabel: ch ? ch.judgeRole : state.speakerLabel,
      subtitleText: ch ? `Bench Question: “${ch.questionSummary}”` : state.subtitleText,
      activeShotId: state.autoMode
        ? QUESTION_CLOSEUPS[idx % QUESTION_CLOSEUPS.length]
        : state.activeShotId,
    });
  },

  adjustPersuasion: (delta, feedback) => {
    const state = get();
    const nextScore = Math.max(0, Math.min(100, state.persuasionScore + delta));
    const threshold = state.learningMode === "moot" ? 60 : 48;
    set({
      persuasionScore: nextScore,
      judgeMood: deriveJudgeMood(
        nextScore,
        threshold,
        state.currentPhaseId === "F1_OPEN_COURT_PRONOUNCEMENT"
      ),
      benchFeedback: feedback ?? state.benchFeedback,
    });
  },

  syncAuthorityPicks: (picks, persuasionScore) => {
    const state = get();
    const threshold = state.learningMode === "moot" ? 60 : 48;
    set({
      authorityPicks: picks,
      persuasionScore,
      judgeMood: deriveJudgeMood(
        persuasionScore,
        threshold,
        state.currentPhaseId === "F1_OPEN_COURT_PRONOUNCEMENT"
      ),
    });
  },

  // Keeps legacy jumpToPhase compatible with existing calls while driving Template IDs
  jumpToPhase: (legacyPhase) => {
    const targetId: ProceedingPhaseId =
      legacyPhase === "COURT_ASSEMBLES"
        ? "C1_COURT_ASSEMBLES"
        : legacyPhase === "APPEARANCES"
        ? "C2_MATTER_CALLED_APPEARANCES"
        : legacyPhase === "OPENING_SUBMISSION"
        ? "D1_PETITIONER_OPENS"
        : legacyPhase === "BENCH_QUESTIONS"
        ? "D2_BENCH_INTERRUPTIONS"
        : legacyPhase === "OPPOSING_ARGUMENT"
        ? "D3_RESPONDENT_REPLIES"
        : legacyPhase === "USER_REPLY"
        ? "D4_PETITIONER_REJOINDER"
        : legacyPhase === "DELIBERATION"
        ? "E1_JUDGMENT_RESERVED"
        : legacyPhase === "JUDGMENT"
        ? "F1_OPEN_COURT_PRONOUNCEMENT"
        : legacyPhase === "SCORECARD"
        ? "G1_POST_JUDGMENT_FOLLOWUP"
        : "A1_PETITION_FILED";
    get().jumpToProceedingPhase(targetId);
  },

  dispatchEvent: ({ type, text, cardId }) => {
    const state = get();
    const threshold = state.learningMode === "moot" ? 60 : 48;

    if (type === "RESET_HEARING") {
      get().resetProceeding();
      return;
    }

    if (type === "REVISE_ARGUMENTS") {
      get().jumpToProceedingPhase("D2_BENCH_INTERRUPTIONS");
      set({
        activeQuestionIndex: 0,
        benchFeedback:
          "Bench grants leave to re-argue: strengthen your authority cards and written submission.",
      });
      return;
    }

    if (
      type === "PICK_AUTHORITY_CARD" &&
      cardId &&
      state.caseData?.authorityChallenges.length
    ) {
      const ch =
        state.caseData.authorityChallenges[
          state.activeQuestionIndex % state.caseData.authorityChallenges.length
        ];
      const isCorrect = cardId === ch.bestId;
      const pickedCard = ch.hand.find((c) => c.id === cardId);
      const delta = isCorrect ? 14 : state.learningMode === "moot" ? -14 : -8;
      const nextScore = Math.max(0, Math.min(100, state.persuasionScore + delta));
      const feedback =
        ch.why[cardId] ||
        (isCorrect ? "Sound authority!" : "Reconsider why this authority falls short.");
      const cited =
        isCorrect && pickedCard && !state.citedPrecedents.includes(pickedCard.title)
          ? [...state.citedPrecedents, pickedCard.title]
          : state.citedPrecedents;

      set({
        persuasionScore: nextScore,
        judgeMood: deriveJudgeMood(nextScore, threshold),
        authorityPicks: {
          ...state.authorityPicks,
          [ch.id]: { cardId, isCorrect },
        },
        citedPrecedents: cited,
        interruptionActive: false,
        benchFeedback: isCorrect
          ? feedback
          : state.learningMode === "learn"
          ? `${feedback} Hint: ${ch.hint}`
          : feedback,
      });
      return;
    }

    const trimmed = text?.trim();
    if (trimmed) {
      set({ submissions: [...state.submissions, trimmed] });
    }

    if (
      type === "NEXT_BENCH_QUESTION" &&
      state.currentPhaseId === "D2_BENCH_INTERRUPTIONS"
    ) {
      const nextIdx = state.activeQuestionIndex + 1;
      const bankLen = state.caseData?.authorityChallenges.length || 1;
      if (nextIdx < Math.min(3, bankLen)) {
        get().selectBenchQuestionIndex(nextIdx);
        return;
      }
    }

    get().advanceProceedingPhase();
  },

  tickTimer: (deltaSec) => {
    const state = get();
    if (!state.timerActive) return;

    const isPetitionerTurn =
      state.currentPhaseId === "D1_PETITIONER_OPENS" ||
      state.currentPhaseId === "D4_PETITIONER_REJOINDER" ||
      (state.currentPhaseId === "D2_BENCH_INTERRUPTIONS" &&
        state.activeRole !== "state");
    const isRespondentTurn = state.currentPhaseId === "D3_RESPONDENT_REPLIES";

    const nextPet = isPetitionerTurn
      ? Math.max(0, state.petitionerClockSec - deltaSec)
      : state.petitionerClockSec;
    const nextResp = isRespondentTurn
      ? Math.max(0, state.respondentClockSec - deltaSec)
      : state.respondentClockSec;

    const nextRemaining =
      state.timerRemainingSec !== null
        ? Math.max(0, state.timerRemainingSec - deltaSec)
        : null;

    set({
      petitionerClockSec: nextPet,
      respondentClockSec: nextResp,
      timerRemainingSec: nextRemaining,
    });
  },

  selectShot: (shotId, manual = true) => {
    if (!SHOT_LIBRARY[shotId]) return;
    set({
      activeShotId: shotId,
      autoMode: !manual,
      manualOverrideUntilMs: manual ? Date.now() + 8000 : null,
      freeLook: false,
    });
  },

  selectPresetAsShot: (preset, manual = true) => {
    const shotId = PRESET_TO_SHOT_ID[preset];
    get().selectShot(shotId, manual);
  },

  checkAutoResume: () => {
    const state = get();
    if (
      !state.autoMode &&
      state.manualOverrideUntilMs !== null &&
      Date.now() >= state.manualOverrideUntilMs
    ) {
      const spec = state.proceedingPhases.find((p) => p.id === state.currentPhaseId);
      const stateShot = spec?.cameraShot || "podium_pov";
      const directedShot =
        state.currentPhaseId === "D2_BENCH_INTERRUPTIONS"
          ? QUESTION_CLOSEUPS[state.activeQuestionIndex % QUESTION_CLOSEUPS.length]
          : stateShot;
      set({
        autoMode: true,
        manualOverrideUntilMs: null,
        activeShotId: directedShot,
      });
    }
  },

  setFreeLook: (enabled) => set({ freeLook: enabled }),
  setReducedMotion: (enabled) => set({ reducedMotion: enabled }),
  citePrecedent: (name) =>
    set((s) =>
      s.citedPrecedents.includes(name)
        ? s
        : { citedPrecedents: [...s.citedPrecedents, name] }
    ),
}));
