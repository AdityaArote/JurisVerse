import { CASE_LIST, CASES } from "@/app/data/cases";
import { DIAGNOSTIC_QUESTIONS } from "@/app/data/doctrine";
import type { CaseSlug, ConceptTag, StudentProfile } from "@/app/types/case";

export const CONCEPT_TAG_LABELS: Record<ConceptTag, string> = {
  art14: "Art. 14 Equality & Non-Arbitrariness",
  art19: "Art. 19 Fundamental Freedoms",
  art21: "Art. 21 Life & Personal Liberty",
  natural_justice: "Natural Justice (Audi Alteram Partem)",
  basic_structure: "Basic Structure (Art. 368 Limits)",
  judicial_review: "Judicial Review",
  public_duty: "Mandatory Municipal Public Duty",
  gender_equality: "Workplace Gender Equality (Arts. 14/15)",
  legislative_vacuum: "Art. 141 Legislative Vacuum Guidelines",
  procedural_fairness: "Fair, Just & Reasonable Procedure",
};

export interface ConceptAccuracyRow {
  tag: ConceptTag;
  label: string;
  answered: number;
  correct: number;
  accuracyPct: number;
}

export interface PostTestProgressMetrics {
  unlockedCount: number;
  totalQuestions: number;
  unlockedQuestionIds: string[];
  preUnlockedCorrect: number | null;
  postUnlockedCorrect: number | null;
  matchedAnsweredCount: number;
  gainOnUnlocked: number | null;
}

export type NextStepRecommendation =
  | {
      kind: "review";
      title: string;
      description: string;
      dueCount: number;
    }
  | {
      kind: "case";
      title: string;
      description: string;
      slug: CaseSlug;
    }
  | {
      kind: "post_test";
      title: string;
      description: string;
    }
  | {
      kind: "moot";
      title: string;
      description: string;
    };

export function computeConceptAccuracyRows(
  profile: StudentProfile
): ConceptAccuracyRow[] {
  const counts: Partial<Record<ConceptTag, { answered: number; correct: number }>> =
    {};

  const explicit = profile.analytics.conceptStats;
  if (explicit && Object.keys(explicit).length > 0) {
    for (const [tag, val] of Object.entries(explicit)) {
      if (val && val.answered > 0 && tag in CONCEPT_TAG_LABELS) {
        counts[tag as ConceptTag] = {
          answered: val.answered,
          correct: val.correct,
        };
      }
    }
  } else {
    // Derive cleanly from recorded assessment answers if conceptStats has not yet accumulated
    for (const item of CASE_LIST) {
      const cp = profile.caseProgress[item.slug];
      if (!cp) continue;
      for (const ans of Object.values(cp.assessmentAnswers || {})) {
        const q = item.questionBank.find((qb) => qb.id === ans.questionId);
        if (!q) continue;
        for (const tag of q.conceptTags) {
          const prev = counts[tag] || { answered: 0, correct: 0 };
          counts[tag] = {
            answered: prev.answered + 1,
            correct: prev.correct + (ans.isCorrect ? 1 : 0),
          };
        }
      }
    }
  }

  return (Object.entries(counts) as [ConceptTag, { answered: number; correct: number }][])
    .filter(([, v]) => v.answered > 0)
    .map(([tag, v]) => ({
      tag,
      label: CONCEPT_TAG_LABELS[tag],
      answered: v.answered,
      correct: v.correct,
      accuracyPct: Math.round((v.correct / v.answered) * 100),
    }))
    .sort((a, b) => a.accuracyPct - b.accuracyPct || b.answered - a.answered);
}

export function getWeakConceptAreas(
  rows: ConceptAccuracyRow[],
  profile: StudentProfile
): ConceptAccuracyRow[] {
  const flaggedTags = new Set<ConceptTag>();
  for (const r of profile.reviewQueue) {
    if (r.misconceptionFlagged) {
      for (const t of r.conceptTags) flaggedTags.add(t);
    }
  }
  return rows.filter((r) => r.accuracyPct < 75 || flaggedTags.has(r.tag));
}

export function computePostTestMetrics(
  profile: StudentProfile
): PostTestProgressMetrics {
  const unlocked = DIAGNOSTIC_QUESTIONS.filter((q) =>
    Boolean(profile.completedCases[q.coveredCaseSlug])
  );
  const unlockedIds = unlocked.map((q) => q.id);
  const pre = profile.analytics.preTest;
  const post = profile.analytics.postTest;

  const answeredInPost = post
    ? unlocked.filter((q) => typeof post.answers[q.id] === "number")
    : [];

  const evalSet = answeredInPost.length > 0 ? answeredInPost : unlocked;

  const preUnlockedCorrect =
    pre && evalSet.length > 0
      ? evalSet.filter((q) => pre.answers[q.id] === q.correctIndex).length
      : null;

  const postUnlockedCorrect =
    post && answeredInPost.length > 0
      ? answeredInPost.filter((q) => post.answers[q.id] === q.correctIndex).length
      : null;

  const gainOnUnlocked =
    preUnlockedCorrect !== null && postUnlockedCorrect !== null
      ? postUnlockedCorrect - preUnlockedCorrect
      : null;

  return {
    unlockedCount: unlocked.length,
    totalQuestions: DIAGNOSTIC_QUESTIONS.length,
    unlockedQuestionIds: unlockedIds,
    preUnlockedCorrect,
    postUnlockedCorrect,
    matchedAnsweredCount: answeredInPost.length,
    gainOnUnlocked,
  };
}

export function getRecommendedNextStep(
  profile: StudentProfile
): NextStepRecommendation {
  const nowIso = new Date().toISOString();
  const dueReviewCount = profile.reviewQueue.filter(
    (card) => card.nextReviewAt <= nowIso || card.misconceptionFlagged
  ).length;

  if (dueReviewCount > 0) {
    return {
      kind: "review",
      title: `Chambers Review (${dueReviewCount} card${dueReviewCount > 1 ? "s" : ""} due)`,
      description:
        "Clear due spaced-repetition cards and resolve flagged misconceptions before starting new readings.",
      dueCount: dueReviewCount,
    };
  }

  const conceptRows = computeConceptAccuracyRows(profile);
  const weakAreas = getWeakConceptAreas(conceptRows, profile);
  const weakTags = new Set(weakAreas.map((w) => w.tag));

  const recommendedOrder: CaseSlug[] = ["maneka", "ratlam", "vishaka", "kesavananda"];
  const pendingSlugs = recommendedOrder.filter((s) => !profile.completedCases[s]);

  if (pendingSlugs.length > 0) {
    // Prefer an uncompleted case reinforcing any weak ConceptTag, else follow doctrinal sequence
    const targeted =
      pendingSlugs.find((slug) =>
        CASES[slug].conceptTags.some((t) => weakTags.has(t))
      ) || pendingSlugs[0];
    const targetCase = CASES[targeted];
    return {
      kind: "case",
      slug: targeted,
      title: `Continue with ${targetCase.shortTitle}`,
      description:
        weakTags.size > 0 &&
        targetCase.conceptTags.some((t) => weakTags.has(t))
          ? `Strengthens weak doctrines (${targetCase.conceptTags.map((t) => CONCEPT_TAG_LABELS[t]).slice(0, 2).join(", ")}).`
          : `Next step in India's constitutional lineage (${targetCase.articles}).`,
    };
  }

  const postMetrics = computePostTestMetrics(profile);
  if (
    postMetrics.unlockedCount > 0 &&
    postMetrics.matchedAnsweredCount < postMetrics.unlockedCount
  ) {
    return {
      kind: "post_test",
      title: `Take Outcome Post-Test (${postMetrics.unlockedCount}/${postMetrics.totalQuestions} unlocked)`,
      description:
        "Measure your Pre → Post doctrinal gain across all completed landmark cases.",
    };
  }

  return {
    kind: "moot",
    title: "Replay Any Case in Timed Moot Mode",
    description:
      "All core cases completed — switch to Moot Mode (no hints, stricter clocks) or review weak doctrines.",
  };
}
