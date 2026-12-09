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

export type SourceVerificationLevel =
  | "verified-primary"
  | "widely-reported-citation-pending"
  | "TODO-verify";

export type ProceedingTemplateId =
  | "constitution_bench_art32"
  | "pil_writ_art32"
  | "criminal_appeal_art136";

export type PredictFrameKind = "counsel_case_theory" | "judge_tentative_view";

export type JudgeVoteChoice = "allow" | "allow_in_part" | "dismiss";

export type LearningMode = "learn" | "moot";
export type SupportedLanguage = "en" | "hi" | "mr";

export type ConfidenceLevel = "sure" | "unsure";

export type ConceptTag =
  | "art14"
  | "art19"
  | "art21"
  | "natural_justice"
  | "basic_structure"
  | "judicial_review"
  | "public_duty"
  | "gender_equality"
  | "legislative_vacuum"
  | "procedural_fairness";

export type JudgeMood =
  | "sceptical"
  | "probing"
  | "attentive"
  | "inclined"
  | "persuaded";

export interface PrimaryExhibit {
  id: string;
  title: string;
  classification: "Historical fact" | "Primary law" | "Teaching note";
  summary: string;
  plainEnglish: string;
  extract: string;
  sourceLabel: string;
  sourceLocator: string;
  sourceUrl: string;
  sourceStatus?: SourceVerificationLevel;
  postPronouncementOnly?: boolean;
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
  panelType:
    | "dialogue"
    | "argument"
    | "questions"
    | "judgment"
    | "holding"
    | "outcome"
    | "takeaway";
  bullets?: string[];
  cameraPreset: CameraPreset;
}

export interface DecisionPoint {
  id: string;
  prompt: string;
  options: { id: string; label: string }[];
}

export interface AuthorityCard {
  id: string;
  title: string;
  citation: string;
  summary: string;
  conceptTags: ConceptTag[];
}

export interface BenchAuthorityChallenge {
  id: string;
  judgeRole: string;
  topic: string;
  questionSummary: string;
  hint: string;
  hand: AuthorityCard[];
  bestId: string;
  why: Record<string, string>;
}

export type RubricCriterionId = "issue" | "rule" | "application" | "counter";

export interface RubricItem {
  id: RubricCriterionId;
  label: string;
  promptHint: string;
  keywords: string[];
  weight: number;
}

export interface RubricFeedbackItem {
  id: RubricCriterionId;
  label: string;
  hit: boolean;
  feedback: string;
}

export interface RubricGradeResult {
  score: number;
  maxScore: number;
  source: "llm" | "keyword-fallback";
  summary: string;
  items: RubricFeedbackItem[];
  gradedAt: string;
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

export interface MisconceptionCard {
  id: string;
  myth: string;
  reality: string;
  conceptTag: ConceptTag;
}

export interface UpdatedLawNote {
  title: string;
  oldProvision: string;
  newProvision: string;
  effectiveDate: string;
  summary: string;
  todoVerify?: string;
}

export interface PredictionOption {
  id: string;
  label: string;
  isCorrect: boolean;
  explanation: string;
}

export interface BaseQuestion {
  id: string;
  conceptTags: ConceptTag[];
  rationale: string;
}

export interface McqQuestion extends BaseQuestion {
  type: "mcq";
  question: string;
  options: string[];
  correctIndex: number;
}

export interface AuthorityQuestion extends BaseQuestion {
  type: "authority";
  prompt: string;
  hand: AuthorityCard[];
  bestId: string;
  why: Record<string, string>;
}

export interface TransferQuestion extends BaseQuestion {
  type: "transfer";
  scenario: string;
  prompt: string;
  rubric: RubricItem[];
  modelSummary: string;
}

export interface FlawQuestion extends BaseQuestion {
  type: "flaw";
  prompt: string;
  argument: string;
  flaws: string[];
  correctFlawIndex: number;
}

export interface CrossCaseQuestion extends BaseQuestion {
  type: "crosscase";
  prompt: string;
  options: { slug: CaseSlug; label: string }[];
  answerSlug: CaseSlug;
}

export type AssessmentQuestion =
  | McqQuestion
  | AuthorityQuestion
  | TransferQuestion
  | FlawQuestion
  | CrossCaseQuestion;

export interface CaseOpinionEntry {
  id: string;
  author: string;
  stance: "majority" | "concurring" | "dissenting" | "unanimous";
  voteLabel?: string;
  summary: string;
  verificationStatus: SourceVerificationLevel;
  verifyNote?: string;
}

export interface CaseAppearanceRecord {
  side: "petitioner" | "respondent" | "intervener";
  partyLabel: string;
  counselSummary: string;
  verificationStatus: SourceVerificationLevel;
  verifyNote?: string;
}

export interface CaseProceedingData {
  templateId: ProceedingTemplateId;
  recordStatus?: "stub" | "widely-reported-citation-pending";
  docketReference: string;
  benchComposition: {
    label: string;
    constitutionalProvision?: string;
    justices: string[];
    verificationStatus: SourceVerificationLevel;
    verifyNote?: string;
  };
  preHearing: {
    filingMode: string;
    aorAndScrutinyNote: string;
    listingAndNoticeNote: string;
    pleadingsExchangeNote: string;
    benchConstitutionNote: string;
    todoVerifyItems: string[];
  };
  filings: {
    synopsisTitle: string;
    listOfDatesSummary: {
      dateLabel: string;
      event: string;
      verificationStatus: SourceVerificationLevel;
    }[];
    authoritiesCompilationIds: string[];
  };
  appearances: CaseAppearanceRecord[];
  hasInterveners: boolean;
  intervenersStatus?: SourceVerificationLevel;
  intervenerSummary?: string;
  opinions: CaseOpinionEntry[];
  postJudgment: {
    operativeOrder: string;
    consequence: string;
    laterDevelopments: string[];
    doctrineLinkNote: string;
  };
  todoVerify: string[];
}

export interface HoldingSourceRef {
  holdingIndex: number;
  exhibitId: string;
  citationNote: string;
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
  plainEnglishBackground: string;
  conceptTags: ConceptTag[];
  updatedLawNote?: UpdatedLawNote;
  commonMisconceptions: MisconceptionCard[];
  facts: string[];
  exhibits: PrimaryExhibit[];
  storyboard: StoryPanel[];
  arguments: {
    petitionerTitle: string;
    petitionerPoints: string[];
    petitionerPlainPoints: string[];
    stateTitle: string;
    statePoints: string[];
    statePlainPoints: string[];
    keyQuestions: string[];
  };
  decisions: DecisionPoint[];
  predictionPrompt: string;
  predictionOptions: PredictionOption[];
  authorityChallenges: BenchAuthorityChallenge[];
  argumentRubric: RubricItem[];
  judgment: {
    headline: string;
    plainEnglishHeadline: string;
    reasoning: string;
    holdings: string[];
    holdingSources?: HoldingSourceRef[];
    outcome: string;
    takeaway: string;
    officialPdfUrl: string;
  };
  proceeding: CaseProceedingData;
  roles: RoleChallenge[];
  questionBank: AssessmentQuestion[];
}

export interface PredictionRecord {
  roleAtPredict: RoleType;
  frameKind: PredictFrameKind;
  choiceId: string;
  confidence: ConfidenceLevel;
  reason: string;
  isCorrect: boolean;
  submittedAt: string;
}

export interface DecorumScoreResult {
  score: number;
  maxScore: number;
  addressedProperly: boolean;
  didNotInterruptBench: boolean;
  properCitationForm: boolean;
  withinTimeLimit: boolean;
  addressedAskedQuestion: boolean;
  notes: string[];
}

export interface AuthorityPickRecord {
  cardId: string;
  isCorrect: boolean;
}

export interface AssessmentAnswerRecord {
  questionId: string;
  questionType: AssessmentQuestion["type"];
  isCorrect: boolean;
  confidence: ConfidenceLevel;
  selectedIndex?: number;
  selectedId?: string;
  selectedSlug?: CaseSlug;
  writtenText?: string;
  rubricResult?: RubricGradeResult;
  timeSpentMs: number;
  answeredAt: string;
}

export interface CaseCompletionRecord {
  stars: number;
  bestScore: number;
  totalQuestions: number;
  accuracyPct: number;
  masteryAchieved: boolean;
  xpEarned: number;
  completedAt: string;
}

export interface CaseSessionProgress {
  discoveredFacts: number[];
  collectedExhibits: string[];
  visitedScenes: number[];
  theoryChoices: Record<string, string>;
  prediction: PredictionRecord | null;
  judgmentRevealed: boolean;
  benchReactionScore: number;
  selectedRole: RoleType | null;
  roleAnswerIndex: number | null;
  authorityPicks: Record<string, AuthorityPickRecord>;
  writtenArgument: string;
  rubricGrade: RubricGradeResult | null;
  decorumResult: DecorumScoreResult | null;
  framedIssues: string[];
  compiledAuthorityIds: string[];
  interruptionYielded: boolean;
  oralSubmissions: Partial<Record<string, string>>;
  judgeOpinionDraft: string;
  judgeVote: JudgeVoteChoice | null;
  benchConferred: boolean;
  postRevealReflection: string;
  assessmentQuestionIds: string[];
  assessmentAnswers: Record<string, AssessmentAnswerRecord>;
  assessmentCompleted: boolean;
}

export interface ReviewCardItem {
  id: string; // `${caseSlug}::${questionId}`
  caseSlug: CaseSlug;
  questionId: string;
  conceptTags: ConceptTag[];
  box: 1 | 2 | 3 | 4;
  nextReviewAt: string;
  lastReviewedAt?: string;
  timesWrong: number;
  misconceptionFlagged: boolean;
}

export interface DiagnosticResult {
  score: number;
  total: number;
  answers: Record<string, number>;
  completedAt: string;
}

export interface StudentAnalytics {
  totalQuestionsAnswered: number;
  totalCorrect: number;
  totalTimeMs: number;
  confidentCorrect: number;
  confidentWrong: number;
  unsureCorrect: number;
  unsureWrong: number;
  stageVisits: Partial<Record<CaseSlug, Partial<Record<LearningStage, number>>>>;
  conceptStats?: Partial<Record<ConceptTag, { answered: number; correct: number }>>;
  preTest: DiagnosticResult | null;
  postTest: DiagnosticResult | null;
}

export interface StudentProfile {
  id: string;
  nickname: string;
  institution: string;
  isGuest?: boolean;
  preferredMode: LearningMode;
  preferredLanguage?: SupportedLanguage;
  clerkCoachEnabled?: boolean;
  xp: number;
  badges: string[];
  masteredConcepts: ConceptTag[];
  offlinePacks: CaseSlug[];
  offlineMode: boolean;
  reviewQueue: ReviewCardItem[];
  reviewStreak: number;
  lastReviewDate: string | null;
  completedCases: Partial<Record<CaseSlug, CaseCompletionRecord>>;
  caseProgress: Partial<Record<CaseSlug, CaseSessionProgress>>;
  analytics: StudentAnalytics;
}
