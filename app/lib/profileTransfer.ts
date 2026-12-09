import { CASES } from "@/app/data/cases";
import { DIAGNOSTIC_QUESTIONS } from "@/app/data/doctrine";
import type {
  AssessmentAnswerRecord,
  CaseCompletionRecord,
  CaseSessionProgress,
  CaseSlug,
  ConceptTag,
  DiagnosticResult,
  LearningStage,
  ReviewCardItem,
  RubricCriterionId,
  StudentProfile,
} from "@/app/types/case";

export const PROFILE_EXPORT_VERSION = 2;

const VALID_CASE_SLUGS = new Set<CaseSlug>([
  "maneka",
  "kesavananda",
  "ratlam",
  "vishaka",
]);

const VALID_CONCEPT_TAGS = new Set<ConceptTag>([
  "art14",
  "art19",
  "art21",
  "natural_justice",
  "basic_structure",
  "judicial_review",
  "public_duty",
  "gender_equality",
  "legislative_vacuum",
  "procedural_fairness",
]);

const VALID_STAGES = new Set<LearningStage>([
  "facts",
  "storyboard",
  "arguments",
  "roleplay",
  "quiz",
]);

const VALID_CRITERIA = new Set<RubricCriterionId>([
  "issue",
  "rule",
  "application",
  "counter",
]);

const UNSAFE_KEYS = new Set(["__proto__", "constructor", "prototype"]);

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function asNonNegInt(v: unknown, fallback = 0, max = 1_000_000): number {
  if (typeof v !== "number" || !Number.isFinite(v) || v < 0) return fallback;
  return Math.min(max, Math.floor(v));
}

function asCleanString(v: unknown, fallback = "", maxLen = 4000): string {
  if (typeof v !== "string") return fallback;
  return v.slice(0, maxLen);
}

function sanitizeDiagnostic(raw: unknown): DiagnosticResult | null {
  if (!isPlainObject(raw)) return null;
  if (typeof raw.score !== "number" || typeof raw.total !== "number") return null;
  const rawAnswers = isPlainObject(raw.answers) ? raw.answers : {};
  const validIds = new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.id));
  const answers: Record<string, number> = {};
  for (const [k, v] of Object.entries(rawAnswers)) {
    if (!UNSAFE_KEYS.has(k) && validIds.has(k) && typeof v === "number" && Number.isInteger(v) && v >= 0 && v <= 10) {
      answers[k] = v;
    }
  }
  return {
    score: asNonNegInt(raw.score, 0, DIAGNOSTIC_QUESTIONS.length),
    total: asNonNegInt(raw.total, DIAGNOSTIC_QUESTIONS.length, DIAGNOSTIC_QUESTIONS.length),
    answers,
    completedAt: asCleanString(raw.completedAt, new Date().toISOString(), 64),
  };
}

function sanitizeCaseProgress(raw: unknown, slug: CaseSlug): CaseSessionProgress {
  const base: CaseSessionProgress = {
    discoveredFacts: [],
    collectedExhibits: [],
    visitedScenes: [],
    theoryChoices: {},
    prediction: null,
    judgmentRevealed: false,
    benchReactionScore: 55,
    selectedRole: null,
    roleAnswerIndex: null,
    authorityPicks: {},
    writtenArgument: "",
    rubricGrade: null,
    decorumResult: null,
    framedIssues: [],
    compiledAuthorityIds: [],
    interruptionYielded: true,
    oralSubmissions: {},
    judgeOpinionDraft: "",
    judgeVote: null,
    benchConferred: false,
    postRevealReflection: "",
    assessmentQuestionIds: [],
    assessmentAnswers: {},
    assessmentCompleted: false,
  };
  if (!isPlainObject(raw)) return base;

  const caseData = CASES[slug];
  const validQIds = new Set(caseData.questionBank.map((q) => q.id));

  const discoveredFacts = Array.isArray(raw.discoveredFacts)
    ? raw.discoveredFacts.filter((n): n is number => typeof n === "number" && Number.isInteger(n) && n >= 0 && n < 50)
    : [];
  const collectedExhibits = Array.isArray(raw.collectedExhibits)
    ? raw.collectedExhibits.filter((s): s is string => typeof s === "string").slice(0, 30)
    : [];
  const visitedScenes = Array.isArray(raw.visitedScenes)
    ? raw.visitedScenes.filter((n): n is number => typeof n === "number" && (n === 1 || n === 2 || n === 3))
    : [];

  let prediction: CaseSessionProgress["prediction"] = null;
  if (isPlainObject(raw.prediction)) {
    const rRole = raw.prediction.roleAtPredict;
    const roleAtPredict =
      rRole === "petitioner" || rRole === "state" || rRole === "judge"
        ? rRole
        : "petitioner";
    prediction = {
      roleAtPredict,
      frameKind:
        roleAtPredict === "judge" ? "judge_tentative_view" : "counsel_case_theory",
      choiceId: asCleanString(raw.prediction.choiceId, "", 64),
      confidence: raw.prediction.confidence === "unsure" ? "unsure" : "sure",
      reason: asCleanString(raw.prediction.reason, "", 600),
      isCorrect: Boolean(raw.prediction.isCorrect),
      submittedAt: asCleanString(raw.prediction.submittedAt, new Date().toISOString(), 64),
    };
  }

  let rubricGrade: CaseSessionProgress["rubricGrade"] = null;
  if (isPlainObject(raw.rubricGrade) && Array.isArray(raw.rubricGrade.items)) {
    const items = raw.rubricGrade.items
      .filter(isPlainObject)
      .filter((it) => typeof it.id === "string" && VALID_CRITERIA.has(it.id as RubricCriterionId))
      .map((it) => ({
        id: it.id as RubricCriterionId,
        label: asCleanString(it.label, "", 80),
        hit: Boolean(it.hit),
        feedback: asCleanString(it.feedback, "", 300),
      }));
    if (items.length > 0) {
      rubricGrade = {
        score: asNonNegInt(raw.rubricGrade.score, 0, 10),
        maxScore: asNonNegInt(raw.rubricGrade.maxScore, items.length, 10),
        source: raw.rubricGrade.source === "llm" ? "llm" : "keyword-fallback",
        summary: asCleanString(raw.rubricGrade.summary, "", 500),
        items,
        gradedAt: asCleanString(raw.rubricGrade.gradedAt, new Date().toISOString(), 64),
      };
    }
  }

  const assessmentQuestionIds = Array.isArray(raw.assessmentQuestionIds)
    ? raw.assessmentQuestionIds.filter((id): id is string => typeof id === "string" && validQIds.has(id)).slice(0, 12)
    : [];

  const assessmentAnswers: Record<string, AssessmentAnswerRecord> = {};
  if (isPlainObject(raw.assessmentAnswers)) {
    for (const [qId, ans] of Object.entries(raw.assessmentAnswers)) {
      if (UNSAFE_KEYS.has(qId) || !validQIds.has(qId) || !isPlainObject(ans)) continue;
      const qType = ans.questionType;
      if (
        qType !== "mcq" &&
        qType !== "authority" &&
        qType !== "transfer" &&
        qType !== "flaw" &&
        qType !== "crosscase"
      ) {
        continue;
      }
      assessmentAnswers[qId] = {
        questionId: qId,
        questionType: qType,
        isCorrect: Boolean(ans.isCorrect),
        confidence: ans.confidence === "unsure" ? "unsure" : "sure",
        selectedIndex: typeof ans.selectedIndex === "number" ? ans.selectedIndex : undefined,
        selectedId: typeof ans.selectedId === "string" ? ans.selectedId.slice(0, 80) : undefined,
        selectedSlug:
          typeof ans.selectedSlug === "string" && VALID_CASE_SLUGS.has(ans.selectedSlug as CaseSlug)
            ? (ans.selectedSlug as CaseSlug)
            : undefined,
        writtenText: typeof ans.writtenText === "string" ? ans.writtenText.slice(0, 4000) : undefined,
        timeSpentMs: asNonNegInt(ans.timeSpentMs, 2000, 3_600_000),
        answeredAt: asCleanString(ans.answeredAt, new Date().toISOString(), 64),
      };
    }
  }

  return {
    ...base,
    discoveredFacts,
    collectedExhibits,
    visitedScenes,
    prediction,
    judgmentRevealed: Boolean(raw.judgmentRevealed),
    benchReactionScore: asNonNegInt(raw.benchReactionScore, 55, 100),
    selectedRole:
      raw.selectedRole === "petitioner" || raw.selectedRole === "state" || raw.selectedRole === "judge"
        ? raw.selectedRole
        : null,
    writtenArgument: asCleanString(raw.writtenArgument, "", 6000),
    rubricGrade,
    framedIssues: Array.isArray(raw.framedIssues)
      ? raw.framedIssues.filter((s): s is string => typeof s === "string").map((s) => s.slice(0, 200)).slice(0, 15)
      : [],
    compiledAuthorityIds: Array.isArray(raw.compiledAuthorityIds)
      ? raw.compiledAuthorityIds.filter((s): s is string => typeof s === "string").slice(0, 20)
      : [],
    interruptionYielded: raw.interruptionYielded !== false,
    judgeOpinionDraft: asCleanString(raw.judgeOpinionDraft, "", 6000),
    judgeVote:
      raw.judgeVote === "allow" || raw.judgeVote === "allow_in_part" || raw.judgeVote === "dismiss"
        ? raw.judgeVote
        : null,
    benchConferred: Boolean(raw.benchConferred),
    postRevealReflection: asCleanString(raw.postRevealReflection, "", 4000),
    assessmentQuestionIds,
    assessmentAnswers,
    assessmentCompleted: Boolean(raw.assessmentCompleted),
  };
}

export interface ProfileExportEnvelope {
  exportVersion: number;
  app: "JurisVerse";
  exportedAt: string;
  profile: StudentProfile;
}

export function serializeProfileForExport(profile: StudentProfile): string {
  const envelope: ProfileExportEnvelope = {
    exportVersion: PROFILE_EXPORT_VERSION,
    app: "JurisVerse",
    exportedAt: new Date().toISOString(),
    profile,
  };
  return JSON.stringify(envelope, null, 2);
}

export function parseAndValidateProfileImport(
  rawJson: string
):
  | { ok: true; profile: StudentProfile; summary: string }
  | { ok: false; error: string } {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawJson);
  } catch {
    return { ok: false, error: "Invalid JSON syntax. Please check the exported progress file." };
  }

  if (!isPlainObject(parsed)) {
    return { ok: false, error: "Invalid progress archive: root payload must be a JSON object." };
  }

  if (typeof parsed.exportVersion !== "number") {
    return {
      ok: false,
      error: "Version mismatch: missing numeric exportVersion field in imported file.",
    };
  }

  if (parsed.exportVersion !== PROFILE_EXPORT_VERSION) {
    return {
      ok: false,
      error: `Version mismatch: unsupported exportVersion v${parsed.exportVersion} (expected v${PROFILE_EXPORT_VERSION}).`,
    };
  }

  if (parsed.app !== "JurisVerse" || !isPlainObject(parsed.profile)) {
    return { ok: false, error: "Invalid JurisVerse export format: missing app header or profile object." };
  }

  const p = parsed.profile;
  const nickname = asCleanString(p.nickname, "", 48).trim();
  if (nickname.length < 2) {
    return { ok: false, error: "Validation error: profile nickname must be at least 2 characters." };
  }

  const rawId = asCleanString(p.id, "", 64)
    .toLowerCase()
    .replace(/[^a-z0-9_]/g, "_");
  const id = rawId && !UNSAFE_KEYS.has(rawId) ? rawId : `imported_${Date.now()}`;

  const completedCases: Partial<Record<CaseSlug, CaseCompletionRecord>> = {};
  if (isPlainObject(p.completedCases)) {
    for (const [slugKey, rec] of Object.entries(p.completedCases)) {
      if (UNSAFE_KEYS.has(slugKey) || !VALID_CASE_SLUGS.has(slugKey as CaseSlug) || !isPlainObject(rec)) {
        continue;
      }
      const slug = slugKey as CaseSlug;
      completedCases[slug] = {
        stars: asNonNegInt(rec.stars, 1, 4),
        bestScore: asNonNegInt(rec.bestScore, 0, 12),
        totalQuestions: Math.max(1, asNonNegInt(rec.totalQuestions, 10, 12)),
        accuracyPct: asNonNegInt(rec.accuracyPct, 0, 100),
        masteryAchieved: Boolean(rec.masteryAchieved),
        xpEarned: asNonNegInt(rec.xpEarned, 0, 100_000),
        completedAt: asCleanString(rec.completedAt, new Date().toISOString(), 64),
      };
    }
  }

  const caseProgress: Partial<Record<CaseSlug, CaseSessionProgress>> = {};
  if (isPlainObject(p.caseProgress)) {
    for (const [slugKey, cpRaw] of Object.entries(p.caseProgress)) {
      if (UNSAFE_KEYS.has(slugKey) || !VALID_CASE_SLUGS.has(slugKey as CaseSlug)) continue;
      const slug = slugKey as CaseSlug;
      caseProgress[slug] = sanitizeCaseProgress(cpRaw, slug);
    }
  }

  const reviewQueue: ReviewCardItem[] = [];
  if (Array.isArray(p.reviewQueue)) {
    for (const item of p.reviewQueue.slice(0, 100)) {
      if (!isPlainObject(item)) continue;
      const slug = item.caseSlug;
      const qId = item.questionId;
      if (
        typeof slug !== "string" ||
        !VALID_CASE_SLUGS.has(slug as CaseSlug) ||
        typeof qId !== "string"
      ) {
        continue;
      }
      const caseSlug = slug as CaseSlug;
      const validQ = CASES[caseSlug].questionBank.find((q) => q.id === qId);
      if (!validQ) continue;
      const box = item.box === 2 || item.box === 3 || item.box === 4 ? item.box : 1;
      reviewQueue.push({
        id: `${caseSlug}::${qId}`,
        caseSlug,
        questionId: qId,
        conceptTags: validQ.conceptTags,
        box,
        nextReviewAt: asCleanString(item.nextReviewAt, new Date().toISOString(), 64),
        lastReviewedAt:
          typeof item.lastReviewedAt === "string"
            ? item.lastReviewedAt.slice(0, 64)
            : undefined,
        timesWrong: asNonNegInt(item.timesWrong, 0, 1000),
        misconceptionFlagged: Boolean(item.misconceptionFlagged),
      });
    }
  }

  const masteredConcepts = Array.isArray(p.masteredConcepts)
    ? Array.from(
        new Set(
          p.masteredConcepts.filter(
            (t): t is ConceptTag =>
              typeof t === "string" && VALID_CONCEPT_TAGS.has(t as ConceptTag)
          )
        )
      )
    : [];

  const offlinePacks = Array.isArray(p.offlinePacks)
    ? Array.from(
        new Set(
          p.offlinePacks.filter(
            (s): s is CaseSlug =>
              typeof s === "string" && VALID_CASE_SLUGS.has(s as CaseSlug)
          )
        )
      )
    : ["maneka", "ratlam"];

  const rawAnalytics = isPlainObject(p.analytics) ? p.analytics : {};
  const conceptStats: Partial<Record<ConceptTag, { answered: number; correct: number }>> = {};
  if (isPlainObject(rawAnalytics.conceptStats)) {
    for (const [tag, stats] of Object.entries(rawAnalytics.conceptStats)) {
      if (
        !UNSAFE_KEYS.has(tag) &&
        VALID_CONCEPT_TAGS.has(tag as ConceptTag) &&
        isPlainObject(stats)
      ) {
        const answered = asNonNegInt(stats.answered, 0, 10000);
        const correct = Math.min(answered, asNonNegInt(stats.correct, 0, 10000));
        if (answered > 0) {
          conceptStats[tag as ConceptTag] = { answered, correct };
        }
      }
    }
  }

  const stageVisits: Partial<Record<CaseSlug, Partial<Record<LearningStage, number>>>> = {};
  if (isPlainObject(rawAnalytics.stageVisits)) {
    for (const [slugKey, svRaw] of Object.entries(rawAnalytics.stageVisits)) {
      if (UNSAFE_KEYS.has(slugKey) || !VALID_CASE_SLUGS.has(slugKey as CaseSlug) || !isPlainObject(svRaw)) {
        continue;
      }
      const cleanStageMap: Partial<Record<LearningStage, number>> = {};
      for (const [stKey, cnt] of Object.entries(svRaw)) {
        if (!UNSAFE_KEYS.has(stKey) && VALID_STAGES.has(stKey as LearningStage)) {
          cleanStageMap[stKey as LearningStage] = asNonNegInt(cnt, 0, 10000);
        }
      }
      stageVisits[slugKey as CaseSlug] = cleanStageMap;
    }
  }

  const cleanProfile: StudentProfile = {
    id,
    nickname,
    institution: asCleanString(p.institution, "Constitutional Scholar", 80),
    isGuest: Boolean(p.isGuest),
    preferredMode: p.preferredMode === "moot" ? "moot" : "learn",
    preferredLanguage:
      p.preferredLanguage === "hi" || p.preferredLanguage === "mr"
        ? p.preferredLanguage
        : "en",
    clerkCoachEnabled:
      typeof p.clerkCoachEnabled === "boolean" ? p.clerkCoachEnabled : undefined,
    xp: asNonNegInt(p.xp, 0, 500_000),
    badges: Array.isArray(p.badges)
      ? Array.from(
          new Set(
            p.badges
              .filter((b): b is string => typeof b === "string" && b.trim().length > 0)
              .map((b) => b.slice(0, 80))
          )
        ).slice(0, 20)
      : [],
    masteredConcepts,
    offlinePacks: offlinePacks as CaseSlug[],
    offlineMode: Boolean(p.offlineMode),
    reviewQueue,
    reviewStreak: asNonNegInt(p.reviewStreak, 0, 3650),
    lastReviewDate:
      typeof p.lastReviewDate === "string" ? p.lastReviewDate.slice(0, 32) : null,
    completedCases,
    caseProgress,
    analytics: {
      totalQuestionsAnswered: asNonNegInt(rawAnalytics.totalQuestionsAnswered, 0, 50_000),
      totalCorrect: asNonNegInt(rawAnalytics.totalCorrect, 0, 50_000),
      totalTimeMs: asNonNegInt(rawAnalytics.totalTimeMs, 0, 1_000_000_000),
      confidentCorrect: asNonNegInt(rawAnalytics.confidentCorrect, 0, 50_000),
      confidentWrong: asNonNegInt(rawAnalytics.confidentWrong, 0, 50_000),
      unsureCorrect: asNonNegInt(rawAnalytics.unsureCorrect, 0, 50_000),
      unsureWrong: asNonNegInt(rawAnalytics.unsureWrong, 0, 50_000),
      stageVisits,
      conceptStats,
      preTest: sanitizeDiagnostic(rawAnalytics.preTest),
      postTest: sanitizeDiagnostic(rawAnalytics.postTest),
    },
  };

  const completedCount = Object.keys(cleanProfile.completedCases).length;
  return {
    ok: true,
    profile: cleanProfile,
    summary: `Imported ${cleanProfile.nickname} (${completedCount}/4 cases, ${cleanProfile.xp} XP, ${cleanProfile.reviewQueue.length} queued cards).`,
  };
}
