import type { ShotId } from "./shots";

export type HearingPhaseState =
  | "LOBBY"
  | "COURT_ASSEMBLES"
  | "CASE_CALLED"
  | "APPEARANCES"
  | "OPENING_SUBMISSION"
  | "BENCH_QUESTIONS"
  | "OPPOSING_ARGUMENT"
  | "USER_REPLY"
  | "DELIBERATION"
  | "JUDGMENT"
  | "SCORECARD";

export type ActiveSpeakerId =
  | "SYSTEM"
  | "CLERK"
  | "CHIEF_JUSTICE"
  | "JUDGE_BENCH"
  | "PETITIONER_ADVOCATE"
  | "UNION_COUNSEL";

export type HearingActionType =
  | "START_SESSION"
  | "ADVANCE"
  | "RECORD_APPEARANCE"
  | "SUBMIT_ARGUMENT"
  | "PICK_AUTHORITY_CARD"
  | "NEXT_BENCH_QUESTION"
  | "RESPOND_BENCH"
  | "PROCEED_DELIBERATION"
  | "DELIVER_JUDGMENT"
  | "REVISE_ARGUMENTS"
  | "VIEW_SCORECARD"
  | "RESET_HEARING";

export interface HearingStateSpec {
  id: HearingPhaseState;
  label: string;
  activeSpeaker: ActiveSpeakerId;
  speakerLabel: string;
  cameraShot: ShotId;
  allowedActions: HearingActionType[];
  sfxCue:
    | "chamber_idle"
    | "all_rise_footsteps"
    | "case_docket_chime"
    | "paper_rustle"
    | "gavel_soft"
    | "bench_interject"
    | "state_rise"
    | "deliberation_murmur"
    | "judgment_swell"
    | "session_close";
  subtitleTemplate: string;
  timerSec: number | null;
  longSpeech?: boolean;
  nextState: HearingPhaseState | null;
}

export const ORDERED_HEARING_STATES: HearingPhaseState[] = [
  "LOBBY",
  "COURT_ASSEMBLES",
  "CASE_CALLED",
  "APPEARANCES",
  "OPENING_SUBMISSION",
  "BENCH_QUESTIONS",
  "OPPOSING_ARGUMENT",
  "USER_REPLY",
  "DELIBERATION",
  "JUDGMENT",
  "SCORECARD",
];

export const HEARING_STATE_SPECS: Record<HearingPhaseState, HearingStateSpec> = {
  LOBBY: {
    id: "LOBBY",
    label: "Chambers Lobby",
    activeSpeaker: "SYSTEM",
    speakerLabel: "Supreme Court Virtual Chamber",
    cameraShot: "podium_pov",
    allowedActions: ["START_SESSION"],
    sfxCue: "chamber_idle",
    subtitleTemplate:
      "You stand at Counsel’s lectern awaiting the Hon’ble Bench. Predict the ruling before convening.",
    timerSec: null,
    nextState: "COURT_ASSEMBLES",
  },
  COURT_ASSEMBLES: {
    id: "COURT_ASSEMBLES",
    label: "Court Assembles",
    activeSpeaker: "CLERK",
    speakerLabel: "Court Master",
    cameraShot: "establishing_wide",
    allowedActions: ["ADVANCE"],
    sfxCue: "all_rise_footsteps",
    subtitleTemplate:
      "All rise. Their Lordships of the Hon’ble Bench take the dais.",
    timerSec: 6,
    nextState: "CASE_CALLED",
  },
  CASE_CALLED: {
    id: "CASE_CALLED",
    label: "Case Called",
    activeSpeaker: "CLERK",
    speakerLabel: "Court Master",
    cameraShot: "bench_wide",
    allowedActions: ["ADVANCE"],
    sfxCue: "case_docket_chime",
    subtitleTemplate:
      "Calling {{CASE_TITLE}} ({{CITATION}}) before the Hon’ble Supreme Court Bench.",
    timerSec: 6,
    nextState: "APPEARANCES",
  },
  APPEARANCES: {
    id: "APPEARANCES",
    label: "Appearances",
    activeSpeaker: "PETITIONER_ADVOCATE",
    speakerLabel: "Senior Counsel (You)",
    cameraShot: "counsel_petitioner",
    allowedActions: ["RECORD_APPEARANCE", "ADVANCE"],
    sfxCue: "paper_rustle",
    subtitleTemplate:
      "Appearances recorded for Counsel and the State. Approach the podium.",
    timerSec: 20,
    nextState: "OPENING_SUBMISSION",
  },
  OPENING_SUBMISSION: {
    id: "OPENING_SUBMISSION",
    label: "Opening Submission",
    activeSpeaker: "PETITIONER_ADVOCATE",
    speakerLabel: "Counsel (You)",
    cameraShot: "podium_pov",
    allowedActions: ["SUBMIT_ARGUMENT", "ADVANCE"],
    sfxCue: "gavel_soft",
    subtitleTemplate:
      "Present your opening constitutional submission grounding your case in Issue and Rule.",
    timerSec: 180,
    longSpeech: true,
    nextState: "BENCH_QUESTIONS",
  },
  BENCH_QUESTIONS: {
    id: "BENCH_QUESTIONS",
    label: "Bench Questions",
    activeSpeaker: "CHIEF_JUSTICE",
    speakerLabel: "Hon’ble Bench",
    cameraShot: "judge_closeup_4",
    allowedActions: [
      "PICK_AUTHORITY_CARD",
      "RESPOND_BENCH",
      "NEXT_BENCH_QUESTION",
      "ADVANCE",
    ],
    sfxCue: "bench_interject",
    subtitleTemplate:
      "The Bench tests your constitutional theory. Play the strongest Authority Card!",
    timerSec: 120,
    nextState: "OPPOSING_ARGUMENT",
  },
  OPPOSING_ARGUMENT: {
    id: "OPPOSING_ARGUMENT",
    label: "Opposing Argument",
    activeSpeaker: "UNION_COUNSEL",
    speakerLabel: "Opposing Counsel",
    cameraShot: "opposing_counsel",
    allowedActions: ["ADVANCE"],
    sfxCue: "state_rise",
    subtitleTemplate:
      "Opposing Counsel advances statutory authority and counter-considerations.",
    timerSec: 90,
    longSpeech: true,
    nextState: "USER_REPLY",
  },
  USER_REPLY: {
    id: "USER_REPLY",
    label: "Advocate Rebuttal",
    activeSpeaker: "PETITIONER_ADVOCATE",
    speakerLabel: "Counsel (You)",
    cameraShot: "podium_pov",
    allowedActions: ["SUBMIT_ARGUMENT", "ADVANCE"],
    sfxCue: "paper_rustle",
    subtitleTemplate:
      "Deliver your focused written or oral rebuttal anticipating the State's strongest claim.",
    timerSec: 90,
    longSpeech: true,
    nextState: "DELIBERATION",
  },
  DELIBERATION: {
    id: "DELIBERATION",
    label: "Bench Deliberation",
    activeSpeaker: "JUDGE_BENCH",
    speakerLabel: "Constitution Bench",
    cameraShot: "gallery_reverse",
    allowedActions: ["DELIVER_JUDGMENT", "REVISE_ARGUMENTS", "ADVANCE"],
    sfxCue: "deliberation_murmur",
    subtitleTemplate:
      "Hearings concluded. The Bench weighs whether your authorities and submission persuaded the Court.",
    timerSec: 10,
    nextState: "JUDGMENT",
  },
  JUDGMENT: {
    id: "JUDGMENT",
    label: "Judgment Pronounced",
    activeSpeaker: "CHIEF_JUSTICE",
    speakerLabel: "Chief Justice of India",
    cameraShot: "judgment_wide",
    allowedActions: ["VIEW_SCORECARD", "REVISE_ARGUMENTS", "ADVANCE"],
    sfxCue: "judgment_swell",
    subtitleTemplate: "{{JUDGMENT_HEADLINE}}",
    timerSec: 20,
    nextState: "SCORECARD",
  },
  SCORECARD: {
    id: "SCORECARD",
    label: "Hearing Scorecard",
    activeSpeaker: "SYSTEM",
    speakerLabel: "Court Record",
    cameraShot: "constitution_insert",
    allowedActions: ["RESET_HEARING"],
    sfxCue: "session_close",
    subtitleTemplate:
      "Session recorded. Review your authority citations, persuasion, and rubric reflection.",
    timerSec: null,
    nextState: null,
  },
};
