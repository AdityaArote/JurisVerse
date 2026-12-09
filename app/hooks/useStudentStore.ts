"use client";

import { useCallback, useEffect, useState } from "react";
import { CASES } from "@/app/data/cases";
import { DIAGNOSTIC_QUESTIONS } from "@/app/data/doctrine";
import { selectTransferQuestionIds } from "@/app/lib/transferDraw";
import { MILESTONE_BADGE_TITLES } from "@/app/lib/badges";
import { parseAndValidateProfileImport } from "@/app/lib/profileTransfer";
import type {
  AssessmentAnswerRecord,
  CaseSessionProgress,
  CaseSlug,
  ConceptTag,
  ConfidenceLevel,
  DecorumScoreResult,
  JudgeVoteChoice,
  LearningMode,
  LearningStage,
  ReviewCardItem,
  RoleType,
  RubricGradeResult,
  StudentAnalytics,
  StudentProfile,
  SupportedLanguage,
} from "@/app/types/case";

const USERS_KEY = "jurisverse_users_v4";
const LEGACY_USERS_KEY = "jurisverse_users_v3";
const SESSION_KEY = "jurisverse_session_v4";

export const DEMO_ID = "arjun_sharma";
export const GUEST_ID = "guest_scholar";

const LEITNER_INTERVAL_DAYS: Record<1 | 2 | 3 | 4, number> = {
  1: 1,
  2: 3,
  3: 7,
  4: 21,
};

function addDaysIso(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString();
}

function emptyAnalytics(): StudentAnalytics {
  return {
    totalQuestionsAnswered: 0,
    totalCorrect: 0,
    totalTimeMs: 0,
    confidentCorrect: 0,
    confidentWrong: 0,
    unsureCorrect: 0,
    unsureWrong: 0,
    stageVisits: {},
    conceptStats: {},
    preTest: null,
    postTest: null,
  };
}

export function emptyCaseProgress(): CaseSessionProgress {
  return {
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
}

function createGuestProfile(): StudentProfile {
  return {
    id: GUEST_ID,
    nickname: "Guest Scholar",
    institution: "Open Constitutional Simulation",
    isGuest: true,
    preferredMode: "learn",
    preferredLanguage: "en",
    xp: 0,
    badges: [],
    masteredConcepts: [],
    offlinePacks: ["maneka", "ratlam"],
    offlineMode: false,
    reviewQueue: [],
    reviewStreak: 0,
    lastReviewDate: null,
    completedCases: {},
    caseProgress: {},
    analytics: emptyAnalytics(),
  };
}

function createDemoProfile(): StudentProfile {
  return {
    id: DEMO_ID,
    nickname: "Arjun Sharma",
    institution: "National Law University, Delhi",
    isGuest: false,
    preferredMode: "learn",
    preferredLanguage: "en",
    xp: 195,
    badges: ["Fair Procedure Scholar"],
    masteredConcepts: ["art14", "art19", "art21", "natural_justice", "procedural_fairness"],
    offlinePacks: ["maneka", "ratlam"],
    offlineMode: false,
    reviewQueue: [
      {
        id: "maneka::mg-q7",
        caseSlug: "maneka",
        questionId: "mg-q7",
        conceptTags: ["art14", "art19", "art21", "natural_justice"],
        box: 1,
        nextReviewAt: new Date(Date.now() - 3600_000).toISOString(),
        timesWrong: 1,
        misconceptionFlagged: true,
      },
      {
        id: "maneka::mg-q11",
        caseSlug: "maneka",
        questionId: "mg-q11",
        conceptTags: ["art21", "procedural_fairness"],
        box: 1,
        nextReviewAt: new Date(Date.now() - 3600_000).toISOString(),
        timesWrong: 1,
        misconceptionFlagged: false,
      },
    ],
    reviewStreak: 2,
    lastReviewDate: null,
    completedCases: {
      maneka: {
        stars: 4,
        bestScore: 9,
        totalQuestions: 10,
        accuracyPct: 90,
        masteryAchieved: true,
        xpEarned: 195,
        completedAt: "2026-12-01T10:00:00.000Z",
      },
    },
    caseProgress: {},
    analytics: {
      ...emptyAnalytics(),
      totalQuestionsAnswered: 10,
      totalCorrect: 9,
      totalTimeMs: 145000,
      confidentCorrect: 8,
      confidentWrong: 1,
      unsureCorrect: 1,
      unsureWrong: 0,
    },
  };
}

function normalizeProfile(raw: Partial<StudentProfile> & { name?: string; email?: string }): StudentProfile {
  const base = raw.isGuest ? createGuestProfile() : createDemoProfile();
  const id = raw.id || (raw.email ? raw.email.toLowerCase().replace(/[^a-z0-9_]/g, "_") : base.id);
  const nickname = raw.nickname || raw.name || base.nickname;
  return {
    id,
    nickname,
    institution: raw.institution || base.institution,
    isGuest: Boolean(raw.isGuest),
    preferredMode: raw.preferredMode === "moot" ? "moot" : "learn",
    preferredLanguage:
      raw.preferredLanguage === "hi" || raw.preferredLanguage === "mr"
        ? raw.preferredLanguage
        : "en",
    clerkCoachEnabled:
      typeof raw.clerkCoachEnabled === "boolean" ? raw.clerkCoachEnabled : undefined,
    xp: typeof raw.xp === "number" ? raw.xp : 0,
    badges: Array.isArray(raw.badges) ? raw.badges : [],
    masteredConcepts: Array.isArray(raw.masteredConcepts) ? raw.masteredConcepts : [],
    offlinePacks: Array.isArray(raw.offlinePacks) ? raw.offlinePacks : ["maneka", "ratlam"],
    offlineMode: Boolean(raw.offlineMode),
    reviewQueue: Array.isArray(raw.reviewQueue) ? raw.reviewQueue : [],
    reviewStreak: typeof raw.reviewStreak === "number" ? raw.reviewStreak : 0,
    lastReviewDate: raw.lastReviewDate || null,
    completedCases: raw.completedCases || {},
    caseProgress: Object.fromEntries(
      Object.entries(raw.caseProgress || {}).map(([k, v]) => {
        const merged = { ...emptyCaseProgress(), ...(v || {}) };
        if (merged.prediction) {
          merged.prediction = {
            ...merged.prediction,
            roleAtPredict: merged.prediction.roleAtPredict || merged.selectedRole || "petitioner",
            frameKind:
              merged.prediction.frameKind ||
              (merged.prediction.roleAtPredict === "judge"
                ? "judge_tentative_view"
                : "counsel_case_theory"),
            reason: merged.prediction.reason || "",
          };
        }
        return [k, merged];
      })
    ),
    analytics: { ...emptyAnalytics(), ...(raw.analytics || {}) },
  };
}

function loadUsersDatabase(): Record<string, StudentProfile> {
  if (typeof window === "undefined") {
    return { [GUEST_ID]: createGuestProfile(), [DEMO_ID]: createDemoProfile() };
  }
  let db: Record<string, StudentProfile> = {};
  try {
    const rawV4 = window.localStorage.getItem(USERS_KEY);
    if (rawV4) {
      const parsed = JSON.parse(rawV4) as Record<string, Partial<StudentProfile>>;
      db = Object.fromEntries(
        Object.entries(parsed).map(([k, v]) => [k, normalizeProfile({ ...v, id: k })])
      );
    } else {
      const rawV3 = window.localStorage.getItem(LEGACY_USERS_KEY);
      if (rawV3) {
        const parsedV3 = JSON.parse(rawV3) as Record<
          string,
          Partial<StudentProfile> & { name?: string; email?: string }
        >;
        for (const [, v] of Object.entries(parsedV3)) {
          if (v.isGuest) {
            db[GUEST_ID] = normalizeProfile({ ...v, id: GUEST_ID });
          } else {
            const norm = normalizeProfile(v);
            db[norm.id] = norm;
          }
        }
      }
    }
  } catch {
    db = {};
  }
  if (!db[GUEST_ID]) db[GUEST_ID] = createGuestProfile();
  if (!db[DEMO_ID]) db[DEMO_ID] = createDemoProfile();
  return db;
}

function persistUsersDatabase(db: Record<string, StudentProfile>) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(USERS_KEY, JSON.stringify(db));
  } catch {
    // Ignore quota errors
  }
}

export function shuffleAndPickIds(allIds: string[], count: number): string[] {
  const copy = [...allIds];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, Math.min(count, copy.length));
}

function accumulateConceptStats(
  existing: StudentAnalytics["conceptStats"] | undefined,
  tags: ConceptTag[],
  isCorrect: boolean
): NonNullable<StudentAnalytics["conceptStats"]> {
  const next = { ...(existing || {}) };
  for (const tag of tags) {
    const prev = next[tag] || { answered: 0, correct: 0 };
    next[tag] = {
      answered: prev.answered + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
    };
  }
  return next;
}

export function useStudentStore() {
  const [profile, setProfile] = useState<StudentProfile>(createGuestProfile);
  const [allProfiles, setAllProfiles] = useState<StudentProfile[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const notify = useCallback((message: string) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  useEffect(() => {
    const db = loadUsersDatabase();
    const activeId = window.localStorage.getItem(SESSION_KEY) || GUEST_ID;
    const active = db[activeId] || db[GUEST_ID];
    persistUsersDatabase(db);
    const frame = window.requestAnimationFrame(() => {
      setProfile(active);
      setAllProfiles(Object.values(db));
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const commitProfile = useCallback((updater: (prev: StudentProfile) => StudentProfile) => {
    setProfile((prev) => {
      const next = updater(prev);
      const db = loadUsersDatabase();
      db[next.id] = next;
      persistUsersDatabase(db);
      setAllProfiles(Object.values(db));
      return next;
    });
  }, []);

  const getCaseProgress = useCallback(
    (slug: CaseSlug): CaseSessionProgress => {
      return { ...emptyCaseProgress(), ...(profile.caseProgress[slug] || {}) };
    },
    [profile.caseProgress]
  );

  const updateCaseProgress = useCallback(
    (
      slug: CaseSlug,
      updater: (curr: CaseSessionProgress) => CaseSessionProgress,
      xpDelta = 0,
      xpReason?: string
    ) => {
      commitProfile((prev) => {
        const curr = { ...emptyCaseProgress(), ...(prev.caseProgress[slug] || {}) };
        const nextCase = updater(curr);
        return {
          ...prev,
          xp: Math.max(0, prev.xp + xpDelta),
          caseProgress: {
            ...prev.caseProgress,
            [slug]: nextCase,
          },
        };
      });
      if (xpDelta > 0 && xpReason) {
        notify(`+${xpDelta} XP • ${xpReason}`);
      }
    },
    [commitProfile, notify]
  );

  // Passive browsing actions award 0 XP (Step 8)
  const discoverFact = useCallback(
    (slug: CaseSlug, index: number) => {
      const current = getCaseProgress(slug);
      if (current.discoveredFacts.includes(index)) return;
      updateCaseProgress(slug, (c) => ({
        ...c,
        discoveredFacts: [...c.discoveredFacts, index],
      }));
    },
    [getCaseProgress, updateCaseProgress]
  );

  const toggleExhibit = useCallback(
    (slug: CaseSlug, exhibitId: string) => {
      updateCaseProgress(slug, (c) => {
        const exists = c.collectedExhibits.includes(exhibitId);
        return {
          ...c,
          collectedExhibits: exists
            ? c.collectedExhibits.filter((id) => id !== exhibitId)
            : [...c.collectedExhibits, exhibitId],
        };
      });
    },
    [updateCaseProgress]
  );

  const markSceneVisited = useCallback(
    (slug: CaseSlug, sceneNumber: number) => {
      const current = getCaseProgress(slug);
      if (current.visitedScenes.includes(sceneNumber)) return;
      updateCaseProgress(slug, (c) => ({
        ...c,
        visitedScenes: [...c.visitedScenes, sceneNumber],
      }));
    },
    [getCaseProgress, updateCaseProgress]
  );

  const setTheoryChoice = useCallback(
    (slug: CaseSlug, decisionId: string, optionId: string) => {
      updateCaseProgress(slug, (c) => ({
        ...c,
        theoryChoices: { ...c.theoryChoices, [decisionId]: optionId },
      }));
    },
    [updateCaseProgress]
  );

  const submitPrediction = useCallback(
    (
      slug: CaseSlug,
      choiceId: string,
      confidence: ConfidenceLevel,
      isCorrect: boolean,
      reason: string,
      roleAtPredict: RoleType
    ) => {
      const frameKind =
        roleAtPredict === "judge" ? "judge_tentative_view" : "counsel_case_theory";
      updateCaseProgress(slug, (c) => ({
        ...c,
        selectedRole: c.selectedRole ?? roleAtPredict,
        prediction: {
          roleAtPredict,
          frameKind,
          choiceId,
          confidence,
          reason: reason.trim(),
          isCorrect,
          submittedAt: new Date().toISOString(),
        },
      }));
      notify(
        roleAtPredict === "judge"
          ? "Tentative Bench view recorded! Enter proceeding to hear Counsel."
          : "Case theory locked! Enter proceeding to argue before the Bench."
      );
    },
    [updateCaseProgress, notify]
  );

  const selectRole = useCallback(
    (slug: CaseSlug, role: RoleType | null) => {
      updateCaseProgress(slug, (c) => ({
        ...c,
        selectedRole: role,
        roleAnswerIndex: null,
      }));
    },
    [updateCaseProgress]
  );

  const answerRoleQuestion = useCallback(
    (slug: CaseSlug, optionIndex: number, isCorrect: boolean) => {
      const current = getCaseProgress(slug);
      if (current.roleAnswerIndex !== null) return;
      const delta = isCorrect ? 14 : profile.preferredMode === "moot" ? -12 : -6;
      const xpGain = isCorrect ? 25 : 0;
      updateCaseProgress(
        slug,
        (c) => ({
          ...c,
          roleAnswerIndex: optionIndex,
          benchReactionScore: Math.max(0, Math.min(100, c.benchReactionScore + delta)),
        }),
        xpGain,
        xpGain ? "Persuasive Oral Response" : undefined
      );
    },
    [getCaseProgress, profile.preferredMode, updateCaseProgress]
  );

  const recordAuthorityPick = useCallback(
    (slug: CaseSlug, challengeId: string, cardId: string, isCorrect: boolean) => {
      const current = getCaseProgress(slug);
      const alreadyCorrect = current.authorityPicks[challengeId]?.isCorrect;
      const delta = isCorrect ? 14 : profile.preferredMode === "moot" ? -14 : -8;
      const xpGain =
        isCorrect && !alreadyCorrect
          ? profile.preferredMode === "moot"
            ? 20
            : 15
          : 0;
      updateCaseProgress(
        slug,
        (c) => ({
          ...c,
          benchReactionScore: Math.max(0, Math.min(100, c.benchReactionScore + delta)),
          authorityPicks: {
            ...c.authorityPicks,
            [challengeId]: { cardId, isCorrect },
          },
        }),
        xpGain,
        xpGain ? "Authority Cited" : undefined
      );
    },
    [getCaseProgress, profile.preferredMode, updateCaseProgress]
  );

  const setWrittenArgument = useCallback(
    (slug: CaseSlug, text: string) => {
      updateCaseProgress(slug, (c) => ({ ...c, writtenArgument: text }));
    },
    [updateCaseProgress]
  );

  const saveRubricGrade = useCallback(
    (slug: CaseSlug, result: RubricGradeResult) => {
      const current = getCaseProgress(slug);
      const prevScore = current.rubricGrade?.score ?? 0;
      const improvedPoints = Math.max(0, result.score - prevScore);
      const xpGain = improvedPoints * 10;
      const reactionDelta = result.score >= 3 ? 16 : result.score === 2 ? 8 : -6;

      updateCaseProgress(
        slug,
        (c) => ({
          ...c,
          rubricGrade: result,
          benchReactionScore: Math.max(0, Math.min(100, c.benchReactionScore + reactionDelta)),
        }),
        xpGain,
        xpGain > 0 ? `Rubric ${result.score}/${result.maxScore}` : undefined
      );
    },
    [getCaseProgress, updateCaseProgress]
  );

  const saveFramedIssues = useCallback(
    (slug: CaseSlug, issues: string[]) => {
      updateCaseProgress(slug, (c) => ({ ...c, framedIssues: issues }));
    },
    [updateCaseProgress]
  );

  const saveCompiledAuthorities = useCallback(
    (slug: CaseSlug, exhibitIds: string[]) => {
      updateCaseProgress(slug, (c) => ({ ...c, compiledAuthorityIds: exhibitIds }));
    },
    [updateCaseProgress]
  );

  const recordInterruptionChoice = useCallback(
    (slug: CaseSlug, yielded: boolean) => {
      updateCaseProgress(slug, (c) => {
        const penaltyNote =
          "Pressed ahead over an active Bench interruption — pausing for the Court is mandatory (-1 decorum).";
        let nextDecorum = c.decorumResult;
        if (!yielded && c.decorumResult && c.decorumResult.didNotInterruptBench) {
          nextDecorum = {
            ...c.decorumResult,
            didNotInterruptBench: false,
            score: Math.max(0, c.decorumResult.score - 1),
            notes: [penaltyNote, ...c.decorumResult.notes.filter((n) => n !== penaltyNote)],
          };
        }
        return {
          ...c,
          interruptionYielded: yielded,
          decorumResult: nextDecorum,
        };
      });
    },
    [updateCaseProgress]
  );

  const saveOralTurnSubmission = useCallback(
    (slug: CaseSlug, phaseId: string, text: string) => {
      updateCaseProgress(slug, (c) => ({
        ...c,
        oralSubmissions: { ...c.oralSubmissions, [phaseId]: text },
      }));
    },
    [updateCaseProgress]
  );

  const saveDecorumResult = useCallback(
    (slug: CaseSlug, decorumResult: DecorumScoreResult) => {
      const current = getCaseProgress(slug);
      const prevScore = current.decorumResult?.score ?? 0;
      const gained = decorumResult.score >= 4 && prevScore < 4 ? 10 : 0;
      let badgeUnlocked = false;

      commitProfile((prev) => {
        const curr = { ...emptyCaseProgress(), ...(prev.caseProgress[slug] || {}) };
        const grantsExemplar =
          decorumResult.score >= 5 &&
          !prev.badges.includes(MILESTONE_BADGE_TITLES.BENCH_DECORUM_EXEMPLAR);
        if (grantsExemplar) badgeUnlocked = true;
        return {
          ...prev,
          xp: Math.max(0, prev.xp + gained),
          badges: grantsExemplar
            ? [...prev.badges, MILESTONE_BADGE_TITLES.BENCH_DECORUM_EXEMPLAR]
            : prev.badges,
          caseProgress: {
            ...prev.caseProgress,
            [slug]: { ...curr, decorumResult },
          },
        };
      });
      if (badgeUnlocked) {
        notify(`Milestone Badge Earned: ${MILESTONE_BADGE_TITLES.BENCH_DECORUM_EXEMPLAR}`);
      } else if (gained > 0) {
        notify(`+${gained} XP • Courtroom Decorum ${decorumResult.score}/5`);
      }
    },
    [commitProfile, getCaseProgress, notify]
  );

  const saveJudgeVoteAndDraft = useCallback(
    (slug: CaseSlug, vote: JudgeVoteChoice, draft: string) => {
      const current = getCaseProgress(slug);
      const xpGain = !current.benchConferred && draft.trim().length >= 30 ? 25 : 0;
      updateCaseProgress(
        slug,
        (c) => ({
          ...c,
          judgeVote: vote,
          judgeOpinionDraft: draft,
          benchConferred: true,
          benchReactionScore: Math.max(c.benchReactionScore, 70),
        }),
        xpGain,
        xpGain > 0 ? "Judicial Opinion & Vote Recorded" : undefined
      );
    },
    [getCaseProgress, updateCaseProgress]
  );

  const savePostRevealReflection = useCallback(
    (slug: CaseSlug, text: string) => {
      updateCaseProgress(slug, (c) => ({ ...c, postRevealReflection: text }));
    },
    [updateCaseProgress]
  );

  const toggleClerkCoach = useCallback(
    (explicitNext?: boolean) => {
      commitProfile((prev) => {
        const hasSeal =
          prev.badges.length > 0 ||
          Object.values(prev.completedCases).some((c) => Boolean(c?.masteryAchieved));
        const currentEffective =
          typeof prev.clerkCoachEnabled === "boolean"
            ? prev.clerkCoachEnabled
            : !hasSeal;
        return {
          ...prev,
          clerkCoachEnabled:
            typeof explicitNext === "boolean" ? explicitNext : !currentEffective,
        };
      });
    },
    [commitProfile]
  );

  const attemptJudgmentReveal = useCallback(
    (slug: CaseSlug) => {
      const current = getCaseProgress(slug);
      if (current.judgmentRevealed) return true;

      const pred = current.prediction;
      let calibrationXp = 0;
      let reason: string | undefined;
      if (pred?.isCorrect) {
        calibrationXp = pred.confidence === "sure" ? 20 : 10;
        reason = pred.confidence === "sure" ? "Calibrated Prediction" : "Correct Prediction";
      }

      updateCaseProgress(
        slug,
        (c) => ({
          ...c,
          judgmentRevealed: true,
        }),
        calibrationXp,
        reason
      );
      if (pred && !pred.isCorrect && pred.confidence === "sure") {
        notify("Confident prediction missed — review the Reflect comparison below.");
      }
      return true;
    },
    [getCaseProgress, notify, updateCaseProgress]
  );

  const initCaseAssessment = useCallback(
    (slug: CaseSlug, _allQuestionIds?: string[]) => {
      const current = getCaseProgress(slug);
      const bank = CASES[slug]?.questionBank || [];
      if (current.assessmentQuestionIds.length >= 10) {
        const crossCount = current.assessmentQuestionIds.filter(
          (id) => bank.find((q) => q.id === id)?.type === "crosscase"
        ).length;
        if (crossCount >= 2 || Object.keys(current.assessmentAnswers).length > 0) {
          return;
        }
      }
      const selected = selectTransferQuestionIds(bank, 10, 2);
      updateCaseProgress(slug, (c) => ({
        ...c,
        assessmentQuestionIds: selected,
      }));
    },
    [getCaseProgress, updateCaseProgress]
  );

  const answerAssessmentQuestion = useCallback(
    (
      slug: CaseSlug,
      questionId: string,
      record: AssessmentAnswerRecord
    ) => {
      const current = getCaseProgress(slug);
      if (current.assessmentAnswers[questionId]) return;

      const question = CASES[slug]?.questionBank.find((q) => q.id === questionId);
      const baseXp = record.isCorrect
        ? profile.preferredMode === "moot"
          ? 20
          : 15
        : 0;
      const calibrationBonus =
        record.isCorrect && record.confidence === "sure" ? 5 : 0;
      const xpGain = baseXp + calibrationBonus;

      commitProfile((prev) => {
        const currCase = { ...emptyCaseProgress(), ...(prev.caseProgress[slug] || {}) };
        const a = prev.analytics || emptyAnalytics();
        const isSure = record.confidence === "sure";
        return {
          ...prev,
          xp: prev.xp + xpGain,
          caseProgress: {
            ...prev.caseProgress,
            [slug]: {
              ...currCase,
              assessmentAnswers: {
                ...currCase.assessmentAnswers,
                [questionId]: record,
              },
            },
          },
          analytics: {
            ...a,
            totalQuestionsAnswered: a.totalQuestionsAnswered + 1,
            totalCorrect: a.totalCorrect + (record.isCorrect ? 1 : 0),
            totalTimeMs: a.totalTimeMs + Math.max(0, record.timeSpentMs),
            confidentCorrect: a.confidentCorrect + (isSure && record.isCorrect ? 1 : 0),
            confidentWrong: a.confidentWrong + (isSure && !record.isCorrect ? 1 : 0),
            unsureCorrect: a.unsureCorrect + (!isSure && record.isCorrect ? 1 : 0),
            unsureWrong: a.unsureWrong + (!isSure && !record.isCorrect ? 1 : 0),
            conceptStats: accumulateConceptStats(
              a.conceptStats,
              question?.conceptTags || [],
              record.isCorrect
            ),
          },
        };
      });

      if (xpGain > 0) {
        notify(
          calibrationBonus > 0
            ? `+${xpGain} XP • Accurate & Calibrated`
            : `+${xpGain} XP • Accurate Reasoning`
        );
      }
    },
    [commitProfile, getCaseProgress, notify, profile.preferredMode]
  );

  const completeAssessment = useCallback(
    (slug: CaseSlug) => {
      const item = CASES[slug];
      commitProfile((prev) => {
        const cp = { ...emptyCaseProgress(), ...(prev.caseProgress[slug] || {}) };
        const activeIds =
          cp.assessmentQuestionIds.length > 0
            ? cp.assessmentQuestionIds
            : item.questionBank.slice(0, 10).map((q) => q.id);

        const activeQuestions = item.questionBank.filter((q) => activeIds.includes(q.id));
        const totalQuestions = activeQuestions.length || 10;
        const score = activeQuestions.reduce(
          (acc, q) => (cp.assessmentAnswers[q.id]?.isCorrect ? acc + 1 : acc),
          0
        );
        const accuracyPct = Math.round((score / totalQuestions) * 100);
        const masteryAchieved = accuracyPct >= 80;
        const stars = accuracyPct >= 90 ? 4 : accuracyPct >= 80 ? 3 : accuracyPct >= 60 ? 2 : 1;

        const sealBonus =
          masteryAchieved && !prev.badges.includes(item.badgeTitle) ? 50 : 0;
        const unlockedBadges =
          masteryAchieved && !prev.badges.includes(item.badgeTitle)
            ? [...prev.badges, item.badgeTitle]
            : prev.badges;

        const masteredConcepts: ConceptTag[] = masteryAchieved
          ? Array.from(new Set([...prev.masteredConcepts, ...item.conceptTags]))
          : prev.masteredConcepts;

        // Enqueue missed questions into Leitner queue (and flag confident-wrong as misconceptions)
        const nextQueue = [...prev.reviewQueue];
        for (const q of activeQuestions) {
          const ans = cp.assessmentAnswers[q.id];
          if (ans && !ans.isCorrect) {
            const cardId = `${slug}::${q.id}`;
            const misconception = ans.confidence === "sure";
            const existingIdx = nextQueue.findIndex((r) => r.id === cardId);
            const card: ReviewCardItem = {
              id: cardId,
              caseSlug: slug,
              questionId: q.id,
              conceptTags: q.conceptTags,
              box: 1,
              nextReviewAt: addDaysIso(1),
              lastReviewedAt: new Date().toISOString(),
              timesWrong: (existingIdx >= 0 ? nextQueue[existingIdx].timesWrong : 0) + 1,
              misconceptionFlagged:
                misconception ||
                (existingIdx >= 0 ? nextQueue[existingIdx].misconceptionFlagged : false),
            };
            if (existingIdx >= 0) nextQueue[existingIdx] = card;
            else nextQueue.push(card);
          }
        }

        const prevRec = prev.completedCases[slug];
        return {
          ...prev,
          xp: prev.xp + sealBonus,
          badges: unlockedBadges,
          masteredConcepts,
          reviewQueue: nextQueue,
          completedCases: {
            ...prev.completedCases,
            [slug]: {
              stars: Math.max(prevRec?.stars || 0, stars),
              bestScore: Math.max(prevRec?.bestScore || 0, score),
              totalQuestions,
              accuracyPct: Math.max(prevRec?.accuracyPct || 0, accuracyPct),
              masteryAchieved: Boolean(prevRec?.masteryAchieved || masteryAchieved),
              xpEarned: prev.xp + sealBonus,
              completedAt: new Date().toISOString(),
            },
          },
          caseProgress: {
            ...prev.caseProgress,
            [slug]: { ...cp, assessmentCompleted: true },
          },
        };
      });
      notify(`Assessment recorded for ${item.shortTitle}!`);
    },
    [commitProfile, notify]
  );

  const recordReviewAnswer = useCallback(
    (cardId: string, isCorrect: boolean, confidence: ConfidenceLevel, finishBatch = false) => {
      const todayStr = new Date().toISOString().slice(0, 10);
      let gainedXp = isCorrect ? 10 : 0;
      const newMilestones: string[] = [];

      commitProfile((prev) => {
        const reviewedCard = prev.reviewQueue.find((c) => c.id === cardId);
        const clearedMisconception = Boolean(
          reviewedCard?.misconceptionFlagged && isCorrect
        );

        const nextQueue = prev.reviewQueue.map((card) => {
          if (card.id !== cardId) return card;
          const nextBox: 1 | 2 | 3 | 4 = isCorrect
            ? (Math.min(4, card.box + 1) as 1 | 2 | 3 | 4)
            : 1;
          const intervalDays = LEITNER_INTERVAL_DAYS[nextBox];
          return {
            ...card,
            box: nextBox,
            nextReviewAt: addDaysIso(intervalDays),
            lastReviewedAt: new Date().toISOString(),
            timesWrong: isCorrect ? card.timesWrong : card.timesWrong + 1,
            misconceptionFlagged:
              !isCorrect && confidence === "sure" ? true : isCorrect ? false : card.misconceptionFlagged,
          };
        });

        let streak = prev.reviewStreak;
        let lastReviewDate = prev.lastReviewDate;
        if (finishBatch && prev.lastReviewDate !== todayStr) {
          streak = prev.reviewStreak + 1;
          lastReviewDate = todayStr;
          gainedXp += 25;
        }

        const nextBadges = [...prev.badges];
        if (
          streak >= 7 &&
          !nextBadges.includes(MILESTONE_BADGE_TITLES.SEVEN_DAY_STREAK)
        ) {
          nextBadges.push(MILESTONE_BADGE_TITLES.SEVEN_DAY_STREAK);
          newMilestones.push(MILESTONE_BADGE_TITLES.SEVEN_DAY_STREAK);
        }
        if (
          clearedMisconception &&
          !nextBadges.includes(MILESTONE_BADGE_TITLES.MISCONCEPTION_CLEARED)
        ) {
          nextBadges.push(MILESTONE_BADGE_TITLES.MISCONCEPTION_CLEARED);
          newMilestones.push(MILESTONE_BADGE_TITLES.MISCONCEPTION_CLEARED);
        }

        const a = prev.analytics || emptyAnalytics();
        const isSure = confidence === "sure";

        return {
          ...prev,
          xp: prev.xp + gainedXp,
          badges: nextBadges,
          reviewQueue: nextQueue,
          reviewStreak: streak,
          lastReviewDate,
          analytics: {
            ...a,
            totalQuestionsAnswered: a.totalQuestionsAnswered + 1,
            totalCorrect: a.totalCorrect + (isCorrect ? 1 : 0),
            confidentCorrect: a.confidentCorrect + (isSure && isCorrect ? 1 : 0),
            confidentWrong: a.confidentWrong + (isSure && !isCorrect ? 1 : 0),
            unsureCorrect: a.unsureCorrect + (!isSure && isCorrect ? 1 : 0),
            unsureWrong: a.unsureWrong + (!isSure && !isCorrect ? 1 : 0),
            conceptStats: accumulateConceptStats(
              a.conceptStats,
              reviewedCard?.conceptTags || [],
              isCorrect
            ),
          },
        };
      });

      if (newMilestones.length > 0) {
        notify(`Milestone Badge Earned: ${newMilestones.join(", ")}`);
      } else if (gainedXp > 0) {
        notify(`+${gainedXp} XP • Chambers Review`);
      }
    },
    [commitProfile, notify]
  );

  // Diagnostic tests award 0 XP (no flat reward without mastery verification)
  const submitDiagnosticTest = useCallback(
    (kind: "pre" | "post", answers: Record<string, number>, score: number, total: number) => {
      commitProfile((prev) => {
        const a = prev.analytics || emptyAnalytics();
        const mergedAnswers =
          kind === "post" ? { ...(a.postTest?.answers || {}), ...answers } : answers;
        const computedScore =
          kind === "post"
            ? DIAGNOSTIC_QUESTIONS.filter(
                (q) =>
                  typeof mergedAnswers[q.id] === "number" &&
                  mergedAnswers[q.id] === q.correctIndex
              ).length
            : score;
        const computedTotal =
          kind === "post"
            ? Math.max(
                total,
                DIAGNOSTIC_QUESTIONS.filter(
                  (q) => typeof mergedAnswers[q.id] === "number"
                ).length
              )
            : total;
        return {
          ...prev,
          analytics: {
            ...a,
            [kind === "pre" ? "preTest" : "postTest"]: {
              score: computedScore,
              total: computedTotal,
              answers: mergedAnswers,
              completedAt: new Date().toISOString(),
            },
          },
        };
      });
      notify(
        kind === "pre"
          ? `Pre-Test baseline saved (${score}/${total})`
          : `Post-Test recorded (${score}/${total} unlocked)`
      );
    },
    [commitProfile, notify]
  );

  const trackStageVisit = useCallback(
    (slug: CaseSlug, stage: LearningStage) => {
      commitProfile((prev) => {
        const a = prev.analytics || emptyAnalytics();
        const prevCaseStages = a.stageVisits[slug] || {};
        return {
          ...prev,
          analytics: {
            ...a,
            stageVisits: {
              ...a.stageVisits,
              [slug]: {
                ...prevCaseStages,
                [stage]: (prevCaseStages[stage] || 0) + 1,
              },
            },
          },
        };
      });
    },
    [commitProfile]
  );

  const setPreferredMode = useCallback(
    (mode: LearningMode) => {
      commitProfile((prev) => ({ ...prev, preferredMode: mode }));
      notify(mode === "moot" ? "Moot Mode active: timed, no hints, stricter Bench." : "Learn Mode active: hints, glossary & plain-English enabled.");
    },
    [commitProfile, notify]
  );

  const setPreferredLanguage = useCallback(
    (language: SupportedLanguage) => {
      commitProfile((prev) => ({ ...prev, preferredLanguage: language }));
      const label =
        language === "hi" ? "हिन्दी (Hindi)" : language === "mr" ? "मराठी (Marathi)" : "English";
      notify(`Language switched to ${label}`);
    },
    [commitProfile, notify]
  );

  const resetCaseProgress = useCallback(
    (slug: CaseSlug) => {
      updateCaseProgress(slug, () => emptyCaseProgress());
      notify("Case progress cleared for replay.");
    },
    [updateCaseProgress, notify]
  );

  const toggleOfflineMode = useCallback(() => {
    commitProfile((prev) => {
      const nextMode = !prev.offlineMode;
      notify(
        nextMode
          ? "Offline Study Mode enabled: cached case packs prioritized."
          : "Online Mode active."
      );
      return { ...prev, offlineMode: nextMode };
    });
  }, [commitProfile, notify]);

  const toggleOfflinePack = useCallback(
    (slug: CaseSlug) => {
      const caseData = CASES[slug];
      const willSave = !profile.offlinePacks.includes(slug);
      if (willSave && typeof window !== "undefined" && "caches" in window) {
        const urls = Array.from(
          new Set([
            `/cases/${slug}`,
            caseData.heroImage,
            ...caseData.storyboard.map((p) => p.imageSrc),
          ])
        );
        window.caches
          .open("jurisverse-pwa-v2")
          .then((cache) =>
            Promise.allSettled(urls.map((u) => cache.add(u).catch(() => undefined)))
          )
          .catch(() => undefined);
      }
      commitProfile((prev) => {
        const exists = prev.offlinePacks.includes(slug);
        const nextPacks = exists
          ? prev.offlinePacks.filter((s) => s !== slug)
          : [...prev.offlinePacks, slug];
        notify(
          exists
            ? `Removed offline pack for ${caseData.shortTitle}.`
            : `Saved ${caseData.shortTitle} & storyboard assets for offline study.`
        );
        return { ...prev, offlinePacks: nextPacks };
      });
    },
    [commitProfile, notify, profile.offlinePacks]
  );

  // Step 11: Local nickname profiles (no passwords in localStorage)
  const switchProfileById = useCallback(
    (id: string) => {
      const db = loadUsersDatabase();
      const found = db[id];
      if (!found) return;
      window.localStorage.setItem(SESSION_KEY, id);
      setProfile(found);
      notify(`Active Scholar: ${found.nickname}`);
    },
    [notify]
  );

  const createLocalProfile = useCallback(
    (nickname: string, institution: string): { ok: boolean; error?: string } => {
      const cleanName = nickname.trim();
      if (cleanName.length < 2) {
        return { ok: false, error: "Please enter a nickname (at least 2 characters)." };
      }
      const slugId =
        cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_|_$/g, "") ||
        `scholar_${Date.now()}`;
      const db = loadUsersDatabase();
      const uniqueId = db[slugId] ? `${slugId}_${Date.now().toString().slice(-4)}` : slugId;
      const created: StudentProfile = {
        ...createGuestProfile(),
        id: uniqueId,
        nickname: cleanName,
        institution: institution.trim() || "Independent Constitutional Scholar",
        isGuest: false,
      };
      db[uniqueId] = created;
      persistUsersDatabase(db);
      window.localStorage.setItem(SESSION_KEY, uniqueId);
      setProfile(created);
      setAllProfiles(Object.values(db));
      notify(`Welcome, ${created.nickname}! Local profile ready.`);
      return { ok: true };
    },
    [notify]
  );

  const signInDemo = useCallback(() => {
    const db = loadUsersDatabase();
    const demo = db[DEMO_ID] || createDemoProfile();
    db[DEMO_ID] = demo;
    persistUsersDatabase(db);
    window.localStorage.setItem(SESSION_KEY, DEMO_ID);
    setProfile(demo);
    setAllProfiles(Object.values(db));
    notify(`Signed in as ${demo.nickname} (Demo Scholar)`);
  }, [notify]);

  const switchToGuest = useCallback(() => {
    const db = loadUsersDatabase();
    window.localStorage.setItem(SESSION_KEY, GUEST_ID);
    setProfile(db[GUEST_ID] || createGuestProfile());
    notify("Switched to Guest Scholar mode.");
  }, [notify]);

  const clearGuestProgress = useCallback(() => {
    const fresh = createGuestProfile();
    const db = loadUsersDatabase();
    db[GUEST_ID] = fresh;
    persistUsersDatabase(db);
    window.localStorage.setItem(SESSION_KEY, GUEST_ID);
    setProfile(fresh);
    setAllProfiles(Object.values(db));
    notify("Browser progress cleared.");
  }, [notify]);

  const importProfileProgress = useCallback(
    (rawJson: string): { ok: boolean; message: string } => {
      const parsed = parseAndValidateProfileImport(rawJson);
      if (!parsed.ok) {
        return { ok: false, message: parsed.error };
      }
      const imported = parsed.profile;
      const db = loadUsersDatabase();
      db[imported.id] = imported;
      persistUsersDatabase(db);
      window.localStorage.setItem(SESSION_KEY, imported.id);
      setProfile(imported);
      setAllProfiles(Object.values(db));
      notify(parsed.summary);
      return { ok: true, message: parsed.summary };
    },
    [notify]
  );

  return {
    profile,
    allProfiles,
    hydrated,
    toast,
    notify,
    getCaseProgress,
    discoverFact,
    toggleExhibit,
    markSceneVisited,
    setTheoryChoice,
    submitPrediction,
    selectRole,
    answerRoleQuestion,
    recordAuthorityPick,
    setWrittenArgument,
    saveRubricGrade,
    saveFramedIssues,
    saveCompiledAuthorities,
    recordInterruptionChoice,
    saveOralTurnSubmission,
    saveDecorumResult,
    saveJudgeVoteAndDraft,
    savePostRevealReflection,
    toggleClerkCoach,
    attemptJudgmentReveal,
    initCaseAssessment,
    answerAssessmentQuestion,
    completeAssessment,
    recordReviewAnswer,
    submitDiagnosticTest,
    trackStageVisit,
    setPreferredMode,
    setPreferredLanguage,
    resetCaseProgress,
    toggleOfflineMode,
    toggleOfflinePack,
    switchProfileById,
    createLocalProfile,
    signInDemo,
    switchToGuest,
    clearGuestProgress,
    importProfileProgress,
  };
}
