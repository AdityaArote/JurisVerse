import type { CaseOpinionEntry } from "@/app/types/case";

/**
 * Filters proceeding opinions so only entries with verified/sourced authorship
 * and non-TODO vote records render as separate Bench opinions in Phase F.
 * Cases whose authorship or split carries `TODO-verify` fall back to the
 * sourced core holding summary plus an explicit "not yet verified" notice.
 */
export function getSourcedRenderableOpinions(
  opinions: CaseOpinionEntry[]
): CaseOpinionEntry[] {
  return opinions.filter(
    (op) =>
      op.verificationStatus !== "TODO-verify" &&
      !op.author.includes("TODO-verify") &&
      !(op.voteLabel || "").includes("TODO-verify")
  );
}
