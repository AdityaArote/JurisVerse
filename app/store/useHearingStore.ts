"use client";

import { create } from "zustand";
import { getHearingCaseData, type HearingCaseData } from "@/data/cases/schema";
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
  LearningMode,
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

interface HearingStoreState {
  caseData: HearingCaseData | null;
  hearingState: HearingPhaseState;
  activeSpeaker: ActiveSpeakerId;
  speakerLabel: string;
  subtitleText: string;
  lastSfxCue: HearingStateSpec["sfxCue"];
  timerRemainingSec: number | null;
  timerActive: boolean;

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
  setLearningMode: (mode: LearningMode) => void;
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

function renderSubtitle(
  template: string,
  caseData: HearingCaseData | null
): string {
  if (!caseData) return template;
  return template
    .replace("{{CASE_TITLE}}", caseData.title)
    .replace("{{CITATION}}", caseData.citation.split("•")[0].trim())
    .replace("{{JUDGMENT_HEADLINE}}", caseData.judgment.headlineSummary);
}

function transitionToState(
  nextId: HearingPhaseState,
  caseData: HearingCaseData | null,
  questionIndex = 0,
  persuasionScore = 50,
  learningMode: LearningMode = "learn"
): Pick<
  HearingStoreState,
  | "hearingState"
  | "activeSpeaker"
  | "speakerLabel"
  | "subtitleText"
  | "lastSfxCue"
  | "timerRemainingSec"
  | "timerActive"
  | "activeShotId"
  | "judgeMood"
> {
  const spec = HEARING_STATE_SPECS[nextId];
  let subtitle = renderSubtitle(spec.subtitleTemplate, caseData);
  let cameraShot = spec.cameraShot;
  let speakerLabel = spec.speakerLabel;
  const threshold = learningMode === "moot" ? 60 : 48;

  if (nextId === "BENCH_QUESTIONS" && caseData?.authorityChallenges.length) {
    const ch =
      caseData.authorityChallenges[
        questionIndex % caseData.authorityChallenges.length
      ];
    subtitle = ch.questionSummary;
    speakerLabel = ch.judgeRole;
    cameraShot = QUESTION_CLOSEUPS[questionIndex % QUESTION_CLOSEUPS.length];
  } else if (nextId === "BENCH_QUESTIONS" && caseData?.questionBank.length) {
    const q = caseData.questionBank[questionIndex % caseData.questionBank.length];
    subtitle = q.questionSummary;
    speakerLabel = q.judgeRole;
    cameraShot = QUESTION_CLOSEUPS[questionIndex % QUESTION_CLOSEUPS.length];
  } else if (
    nextId === "OPPOSING_ARGUMENT" &&
    caseData?.opposingCounsel.summaryPoints.length
  ) {
    subtitle = caseData.opposingCounsel.summaryPoints[0];
    speakerLabel = caseData.opposingCounsel.roleTitle;
  } else if (nextId === "JUDGMENT" && persuasionScore < threshold) {
    subtitle =
      "Bench Observation: Counsel's authorities and submission have not yet persuaded the Bench. Revise your citations and re-argue.";
    speakerLabel = "Hon’ble Bench (Adverse Preliminary View)";
  }

  return {
    hearingState: nextId,
    activeSpeaker: spec.activeSpeaker,
    speakerLabel,
    subtitleText: subtitle,
    lastSfxCue: spec.sfxCue,
    timerRemainingSec:
      learningMode === "moot" && spec.timerSec !== null
        ? Math.max(5, Math.round(spec.timerSec * 0.75))
        : spec.timerSec,
    timerActive: spec.timerSec !== null,
    activeShotId: cameraShot,
    judgeMood: deriveJudgeMood(
      persuasionScore,
      threshold,
      nextId === "JUDGMENT"
    ),
  };
}

export const useHearingStore = create<HearingStoreState>((set, get) => ({
  caseData: null,
  hearingState: "LOBBY",
  activeSpeaker: "SYSTEM",
  speakerLabel: "Supreme Court Virtual Chamber",
  subtitleText: HEARING_STATE_SPECS.LOBBY.subtitleTemplate,
  lastSfxCue: "chamber_idle",
  timerRemainingSec: null,
  timerActive: false,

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
    const data = getHearingCaseData(slug);
    const mode = get().learningMode;
    const base = transitionToState("LOBBY", data, 0, 50, mode);
    set({
      caseData: data,
      ...base,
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
    });
  },

  setLearningMode: (mode) => {
    const state = get();
    const threshold = mode === "moot" ? 60 : 48;
    set({
      learningMode: mode,
      judgeMood: deriveJudgeMood(
        state.persuasionScore,
        threshold,
        state.hearingState === "JUDGMENT"
      ),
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
        state.hearingState === "JUDGMENT"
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
        state.hearingState === "JUDGMENT"
      ),
    });
  },

  jumpToPhase: (phase) => {
    const state = get();
    const patch = transitionToState(
      phase,
      state.caseData,
      state.activeQuestionIndex,
      state.persuasionScore,
      state.learningMode
    );
    set({
      ...patch,
      activeShotId: state.autoMode ? patch.activeShotId : state.activeShotId,
    });
  },

  dispatchEvent: ({ type, text, cardId }) => {
    const state = get();
    const spec = HEARING_STATE_SPECS[state.hearingState];
    const threshold = state.learningMode === "moot" ? 60 : 48;

    if (type === "RESET_HEARING") {
      const reset = transitionToState("LOBBY", state.caseData, 0, 50, state.learningMode);
      set({
        ...reset,
        autoMode: true,
        manualOverrideUntilMs: null,
        freeLook: false,
        activeQuestionIndex: 0,
        submissions: [],
        citedPrecedents: [],
        persuasionScore: 50,
        authorityPicks: {},
        benchFeedback: null,
      });
      return;
    }

    if (!spec.allowedActions.includes(type)) return;

    if (type === "REVISE_ARGUMENTS") {
      const patch = transitionToState(
        "BENCH_QUESTIONS",
        state.caseData,
        0,
        Math.max(40, state.persuasionScore),
        state.learningMode
      );
      set({
        ...patch,
        activeQuestionIndex: 0,
        benchFeedback:
          "Bench grants leave to re-argue: strengthen your authority cards and IRAC submission.",
        activeShotId: state.autoMode ? patch.activeShotId : state.activeShotId,
      });
      return;
    }

    if (type === "PICK_AUTHORITY_CARD" && cardId && state.caseData?.authorityChallenges.length) {
      const ch =
        state.caseData.authorityChallenges[
          state.activeQuestionIndex % state.caseData.authorityChallenges.length
        ];
      const isCorrect = cardId === ch.bestId;
      const pickedCard = ch.hand.find((c) => c.id === cardId);
      const delta = isCorrect ? 14 : state.learningMode === "moot" ? -14 : -8;
      const nextScore = Math.max(0, Math.min(100, state.persuasionScore + delta));
      const feedback = ch.why[cardId] || (isCorrect ? "Sound authority!" : "Reconsider your authority.");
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
        benchFeedback:
          isCorrect
            ? feedback
            : state.learningMode === "learn"
            ? `${feedback} Hint: ${ch.hint}`
            : feedback,
      });
      return;
    }

    const trimmed = text?.trim();
    const nextSubmissions = trimmed
      ? [...state.submissions, trimmed]
      : state.submissions;

    if (type === "NEXT_BENCH_QUESTION" && state.hearingState === "BENCH_QUESTIONS") {
      const nextIdx = state.activeQuestionIndex + 1;
      const bankLen =
        state.caseData?.authorityChallenges.length ||
        state.caseData?.questionBank.length ||
        1;
      if (nextIdx < Math.min(3, bankLen)) {
        const patch = transitionToState(
          "BENCH_QUESTIONS",
          state.caseData,
          nextIdx,
          state.persuasionScore,
          state.learningMode
        );
        set({
          ...patch,
          activeQuestionIndex: nextIdx,
          submissions: nextSubmissions,
          benchFeedback: null,
          activeShotId: state.autoMode ? patch.activeShotId : state.activeShotId,
        });
        return;
      }
    }

    if (!spec.nextState) return;
    const nextPatch = transitionToState(
      spec.nextState,
      state.caseData,
      state.activeQuestionIndex,
      state.persuasionScore,
      state.learningMode
    );

    set({
      ...nextPatch,
      submissions: nextSubmissions,
      benchFeedback: null,
      activeShotId: state.autoMode ? nextPatch.activeShotId : state.activeShotId,
    });
  },

  tickTimer: (deltaSec) => {
    const state = get();
    if (!state.timerActive || state.timerRemainingSec === null) return;
    const nextTime = Math.max(0, state.timerRemainingSec - deltaSec);
    if (nextTime === 0) {
      if (
        state.hearingState === "COURT_ASSEMBLES" ||
        state.hearingState === "CASE_CALLED" ||
        state.hearingState === "DELIBERATION"
      ) {
        const nextSpec = HEARING_STATE_SPECS[state.hearingState];
        if (nextSpec.nextState) {
          const nextPatch = transitionToState(
            nextSpec.nextState,
            state.caseData,
            state.activeQuestionIndex,
            state.persuasionScore,
            state.learningMode
          );
          set({
            ...nextPatch,
            activeShotId: state.autoMode ? nextPatch.activeShotId : state.activeShotId,
          });
          return;
        }
      }
      set({ timerRemainingSec: 0, timerActive: false });
      return;
    }
    set({ timerRemainingSec: nextTime });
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
      const stateShot = HEARING_STATE_SPECS[state.hearingState].cameraShot;
      const directedShot =
        state.hearingState === "BENCH_QUESTIONS"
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
