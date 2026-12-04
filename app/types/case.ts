export type CaseSlug = "maneka" | "ratlam" | "kesavananda" | "vishaka";

export type LearningStage =
  | "facts"
  | "storyboard"
  | "arguments"
  | "roleplay"
  | "quiz";

export type CameraPreset =
  | "hall"
  | "bench"
  | "podium"
  | "petitioner"
  | "state"
  | "constitution";

export type RoleType = "petitioner" | "state" | "judge";

export interface PrimaryExhibit {
  id: string;
  title: string;
  classification: "Historical fact" | "Primary law" | "Teaching note";
  summary: string;
  extract: string;
  sourceLabel: string;
  sourceLocator: string;
  sourceUrl: string;
}

export interface StoryPanel {
  id: string;
  sceneNumber: 1 | 2 | 3;
  sceneLabel: string;
  location?: string;
  title?: string;
  titleTone?: "gold" | "navy" | "crimson" | "purple";
  imageSrc: string;
  imageAlt: string;
  speaker?: string;
  dialogue?: string;
  secondarySpeaker?: string;
  secondaryDialogue?: string;
  narration: string;
  calloutBadge?: string;
  panelType: "dialogue" | "argument" | "questions" | "judgment" | "holding" | "outcome" | "takeaway";
  bullets?: string[];
  cameraPreset: CameraPreset;
}

export interface DecisionPoint {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
}

export interface RoleChallenge {
  id: RoleType;
  label: string;
  shortTitle: string;
  description: string;
  objective: string;
  benchQuestion: string;
  writtenPrompt: string;
  options: string[];
  correctIndex: number;
  feedbackCorrect: string;
  feedbackRetry: string;
  cameraPreset: CameraPreset;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  rationale: string;
}

export interface LandmarkCase {
  slug: CaseSlug;
  name: string;
  shortTitle: string;
  year: number;
  citation: string;
  benchSize: string;
  articles: string;
  difficulty: string;
  estimatedMinutes: string;
  badgeTitle: string;
  badgeIcon: string;
  heroImage: string;
  constitutionalBackground: string;
  facts: string[];
  exhibits: PrimaryExhibit[];
  storyboard: StoryPanel[];
  arguments: {
    petitionerTitle: string;
    petitionerPoints: string[];
    stateTitle: string;
    statePoints: string[];
    keyQuestions: string[];
  };
  decisions: DecisionPoint[];
  judgment: {
    headline: string;
    reasoning: string;
    holdings: string[];
    outcome: string;
    takeaway: string;
    officialPdfUrl: string;
  };
  roles: RoleChallenge[];
  quiz: QuizQuestion[];
}

export interface CaseCompletionRecord {
  stars: number;
  bestScore: number;
  xpEarned: number;
  completedAt: string;
}

export interface CaseSessionProgress {
  discoveredFacts: number[];
  collectedExhibits: string[];
  visitedScenes: number[];
  theoryChoices: Record<string, string>;
  judgmentRevealed: boolean;
  selectedRole: RoleType | null;
  roleAnswerIndex: number | null;
  writtenArgument: string;
  quizAnswers: Record<string, number>;
  quizCompleted: boolean;
}

export interface StudentProfile {
  email: string;
  name: string;
  institution: string;
  password: string;
  isGuest?: boolean;
  xp: number;
  badges: string[];
  offlinePacks: CaseSlug[];
  offlineMode: boolean;
  completedCases: Partial<Record<CaseSlug, CaseCompletionRecord>>;
  caseProgress: Partial<Record<CaseSlug, CaseSessionProgress>>;
}

