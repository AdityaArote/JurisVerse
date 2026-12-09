import type { AssessmentQuestion } from "@/app/types/case";

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Selects up to `count` assessment question IDs from a case's question bank,
 * guaranteeing at least `minCrosscase` cross-case synthesis items (default 2)
 * before filling the remaining slots from the shuffled bank, then shuffling
 * the combined draw so cross-case items are interleaved evenly.
 */
export function selectTransferQuestionIds(
  questionBank: AssessmentQuestion[],
  count = 10,
  minCrosscase = 2
): string[] {
  const crosscasePool = shuffleArray(
    questionBank.filter((q) => q.type === "crosscase")
  );
  const nonCrosscasePool = shuffleArray(
    questionBank.filter((q) => q.type !== "crosscase")
  );

  const requiredCross = Math.min(minCrosscase, crosscasePool.length, count);
  const guaranteedCross = crosscasePool.slice(0, requiredCross);
  const leftoverPool = shuffleArray([
    ...crosscasePool.slice(requiredCross),
    ...nonCrosscasePool,
  ]);

  const combined = [
    ...guaranteedCross,
    ...leftoverPool.slice(0, Math.max(0, count - guaranteedCross.length)),
  ].map((q) => q.id);

  return shuffleArray(combined);
}
