import type {
  RubricFeedbackItem,
  RubricGradeResult,
  RubricItem,
} from "@/app/types/case";

export function gradeArgumentWithRubric(
  text: string,
  rubric: RubricItem[],
  source: "llm" | "keyword-fallback" = "keyword-fallback"
): RubricGradeResult {
  const normalized = text.toLowerCase();
  const wordCount = normalized.trim().split(/\s+/).filter(Boolean).length;

  const items: RubricFeedbackItem[] = rubric.map((criterion) => {
    const matchedKeywords = criterion.keywords.filter((kw) =>
      normalized.includes(kw.toLowerCase())
    );
    // Require at least 1 strong domain keyword and some substantive framing (>= 8 words overall)
    const hit = wordCount >= 8 && matchedKeywords.length >= 1;

    const feedback = hit
      ? `Spotted (${matchedKeywords.slice(0, 3).join(", ")}).`
      : `Missing: ${criterion.promptHint}`;

    return {
      id: criterion.id,
      label: criterion.label,
      hit,
      feedback,
    };
  });

  const score = items.filter((item) => item.hit).length;
  const maxScore = rubric.length;

  const hitLabels = items.filter((i) => i.hit).map((i) => i.label);
  const missedLabels = items.filter((i) => !i.hit).map((i) => i.label);

  let summary = "";
  if (wordCount < 8) {
    summary =
      "Submission is too brief to assess legal reasoning. Aim for 2–4 sentences covering Issue, Rule, Application, and Counter-argument.";
  } else if (score === maxScore) {
    summary = `${score} of ${maxScore} hit — complete IRAC structure with counter-argument addressed.`;
  } else if (score > 0) {
    summary = `${score} of ${maxScore} hit (${hitLabels.join(", ")}). Missing: ${missedLabels.join(", ")}.`;
  } else {
    summary = `0 of ${maxScore} hit — anchor your argument in the specific constitutional articles, precedent, facts, and opposing view.`;
  }

  return {
    score,
    maxScore,
    source,
    summary,
    items,
    gradedAt: new Date().toISOString(),
  };
}

