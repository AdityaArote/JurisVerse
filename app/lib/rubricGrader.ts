import type {
  LandmarkCase,
  RubricFeedbackItem,
  RubricGradeResult,
  RubricItem,
} from "@/app/types/case";

const GENERIC_LEAK_PATTERNS: RegExp[] = [
  /\b(?:the\s+(?:supreme\s+)?court\s+held|bench\s+(?:held|ruled)|majority\s+(?:held|ruled|struck\s+down|upheld)|here\s+is\s+(?:the\s+)?model\s+answer|model\s+answer:|final\s+holding|the\s+outcome\s+(?:is|was))\b/i,
];

function extractCaseSpoilerNgrams(caseItem?: LandmarkCase): string[] {
  if (!caseItem?.judgment) return [];
  const opinionSummaries = Array.isArray(caseItem.proceeding?.opinions)
    ? caseItem.proceeding.opinions.map((o) => o.summary)
    : [];
  const corpus = [
    caseItem.judgment.headline,
    caseItem.judgment.reasoning,
    caseItem.judgment.outcome,
    caseItem.judgment.takeaway,
    ...(caseItem.judgment.holdings || []),
    ...opinionSummaries,
  ]
    .join(" ")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(Boolean);

  const ngrams: string[] = [];
  for (let i = 0; i <= corpus.length - 5; i++) {
    const phrase = corpus.slice(i, i + 5).join(" ");
    if (phrase.length >= 24) ngrams.push(phrase);
  }
  return ngrams;
}

export function containsHoldingOrOutcomeLeak(
  text: string,
  caseItem?: LandmarkCase
): boolean {
  if (!text) return false;
  if (GENERIC_LEAK_PATTERNS.some((re) => re.test(text))) return true;
  const normalized = text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const ngrams = extractCaseSpoilerNgrams(caseItem);
  return ngrams.some((ng) => normalized.includes(ng));
}

export function buildHoldingNeutralSummary(
  items: RubricFeedbackItem[],
  wordCount?: number
): string {
  const score = items.filter((i) => i.hit).length;
  const maxScore = items.length;
  if (typeof wordCount === "number" && wordCount < 8) {
    return "Submission is too brief to assess legal reasoning. Aim for 2–4 sentences covering Issue, Rule, Application, and Counter-argument.";
  }
  const hitLabels = items.filter((i) => i.hit).map((i) => i.label);
  const missedLabels = items.filter((i) => !i.hit).map((i) => i.label);
  if (score === maxScore) {
    return `${score} of ${maxScore} structural IRAC criteria addressed (${hitLabels.join(", ")}).`;
  }
  if (score > 0) {
    return `${score} of ${maxScore} structural IRAC criteria addressed (${hitLabels.join(", ")}). Focus next on: ${missedLabels.join(", ")}.`;
  }
  return `0 of ${maxScore} structural IRAC criteria addressed — structure your submission cleanly across Issue, Rule, Application, and Counter.`;
}

export function sanitizeGradeResult(
  raw: RubricGradeResult,
  rubric: RubricItem[],
  caseItem?: LandmarkCase
): RubricGradeResult {
  // Always map feedback to the fixed holding-neutral rubric hints; never echo leaked free-text
  const items: RubricFeedbackItem[] = rubric.map((r) => {
    const existing = raw.items.find((i) => i.id === r.id);
    const hit = Boolean(existing?.hit);
    const safeHint = containsHoldingOrOutcomeLeak(r.promptHint, caseItem)
      ? `Address ${r.label.toLowerCase()} cleanly in your submission.`
      : r.promptHint;
    return {
      id: r.id,
      label: r.label,
      hit,
      feedback: hit ? `Addressed: ${safeHint}` : `Missing: ${safeHint}`,
    };
  });

  const score = items.filter((i) => i.hit).length;
  const safeSummary =
    raw.summary && !containsHoldingOrOutcomeLeak(raw.summary, caseItem)
      ? buildHoldingNeutralSummary(items)
      : buildHoldingNeutralSummary(items);

  return {
    score,
    maxScore: rubric.length,
    source: raw.source,
    summary: safeSummary,
    items,
    gradedAt: raw.gradedAt || new Date().toISOString(),
  };
}

export function gradeArgumentWithRubric(
  text: string,
  rubric: RubricItem[],
  source: "llm" | "keyword-fallback" = "keyword-fallback",
  caseItem?: LandmarkCase
): RubricGradeResult {
  const normalized = text.toLowerCase();
  const wordCount = normalized.trim().split(/\s+/).filter(Boolean).length;

  const items: RubricFeedbackItem[] = rubric.map((criterion) => {
    const matchedKeywords = criterion.keywords.filter((kw) =>
      normalized.includes(kw.toLowerCase())
    );
    const hit = wordCount >= 8 && matchedKeywords.length >= 1;
    const safeHint = containsHoldingOrOutcomeLeak(criterion.promptHint, caseItem)
      ? `Address ${criterion.label.toLowerCase()} in your own legal reasoning.`
      : criterion.promptHint;

    return {
      id: criterion.id,
      label: criterion.label,
      hit,
      feedback: hit ? `Addressed: ${safeHint}` : `Missing: ${safeHint}`,
    };
  });

  const score = items.filter((item) => item.hit).length;
  const maxScore = rubric.length;

  return {
    score,
    maxScore,
    source,
    summary: buildHoldingNeutralSummary(items, wordCount),
    items,
    gradedAt: new Date().toISOString(),
  };
}
