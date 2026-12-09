"use client";

import { getSourcedRenderableOpinions } from "@/app/lib/opinionHelpers";
import { SourceStatusBadge } from "@/app/components/ui/UnverifiedBadge";
import type {
  AuthorityPickRecord,
  DecorumScoreResult,
  JudgeVoteChoice,
  LandmarkCase,
  RoleChallenge,
  RubricGradeResult,
} from "@/app/types/case";

export function IntervenersStatusPanel({
  caseItem,
}: {
  caseItem: LandmarkCase;
}) {
  return (
    <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-3.5 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-medium text-[#EFEAE0]">
          Interveners / Amicus Curiae Appearances
        </span>
        <SourceStatusBadge
          status={caseItem.proceeding.intervenersStatus || "TODO-verify"}
          customLabel={
            caseItem.proceeding.hasInterveners ? undefined : "Unverified"
          }
        />
      </div>
      <p className="mt-1 text-[#9A9286]">
        {caseItem.proceeding.hasInterveners
          ? caseItem.proceeding.intervenerSummary ||
            "Intervener / Amicus submissions present in proceeding (exact list TODO-verify)."
          : "Unverified: whether interveners or amicus curiae appeared in this proceeding has not been verified from the official report."}
      </p>
    </div>
  );
}

export function PhaseFOpinionsPanel({
  caseItem,
}: {
  caseItem: LandmarkCase;
}) {
  const sourcedOpinions = getSourcedRenderableOpinions(
    caseItem.proceeding.opinions
  );

  return (
    <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-citation text-[10px] text-[#C2A26D]">
          Bench Opinions &amp; Voting Record
        </span>
        <SourceStatusBadge
          status={
            sourcedOpinions.length > 0
              ? sourcedOpinions[0].verificationStatus
              : "TODO-verify"
          }
          customLabel={
            sourcedOpinions.length > 0
              ? "Sourced Opinions"
              : "Authorship / Split TODO-verify"
          }
        />
      </div>

      {sourcedOpinions.length > 0 ? (
        <div className="mt-3 space-y-2.5">
          {sourcedOpinions.map((op) => (
            <div
              key={op.id}
              className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3 text-xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-medium text-[#EFEAE0]">
                  {op.author} · {op.stance.toUpperCase()}
                </span>
                <div className="flex items-center gap-2">
                  {op.voteLabel && (
                    <span className="font-mono-citation text-[10px] text-[#C2A26D]">
                      {op.voteLabel}
                    </span>
                  )}
                  <SourceStatusBadge status={op.verificationStatus} />
                </div>
              </div>
              <p className="mt-1.5 text-[#9A9286]">{op.summary}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-2.5 space-y-2 text-xs">
          <div className="rounded-[3px] border border-[#C2A26D]/45 bg-[#12100E] p-3 text-[#C2A26D]">
            <strong>Individual opinions not yet verified:</strong> Judge-by-judge authorship, concurring/dissenting splits, and exact signatories for {caseItem.shortTitle} carry <span className="font-mono-citation">TODO-verify</span> and remain omitted rather than invented.
          </div>
          <div className="text-[#9A9286]">
            <strong className="text-[#EFEAE0]">Sourced Core Holding Summary:</strong>{" "}
            {caseItem.judgment.reasoning}
          </div>
        </div>
      )}
    </div>
  );
}

export function CounselRetrospectivePanel({
  caseItem,
  rubricGrade,
  authorityPicks,
  decorumResult,
  roleAnswerIndex,
  activeRole,
  postRevealReflection,
  onSavePostRevealReflection,
}: {
  caseItem: LandmarkCase;
  rubricGrade: RubricGradeResult | null;
  authorityPicks: Record<string, AuthorityPickRecord>;
  decorumResult: DecorumScoreResult | null;
  roleAnswerIndex: number | null;
  activeRole: RoleChallenge;
  postRevealReflection: string;
  onSavePostRevealReflection: (text: string) => void;
}) {
  const totalChallengesCount = caseItem.authorityChallenges.length;
  const correctAuthoritiesCount = Object.values(authorityPicks).filter(
    (p) => p.isCorrect
  ).length;
  const pickedOralCount = Object.keys(authorityPicks).length;

  return (
    <div className="space-y-4 rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#1B1815] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-citation text-[10px] text-[#C2A26D]">
            Counsel Retrospective (Qualitative Pedagogical Comparison)
          </span>
          <h4 className="font-serif-display text-lg text-[#EFEAE0]">
            How your argument would have fared
          </h4>
        </div>
        <span className="font-mono-citation text-[9.5px] text-[#9A9286]">
          Qualitative comparison only · Does not predict the Court&apos;s decision or award a Court score
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <div className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3 text-xs">
          <div className="font-mono-citation text-[10px] text-[#C2A26D]">
            1. Written IRAC Structure
          </div>
          <p className="mt-1.5 text-[#EFEAE0]">
            {rubricGrade
              ? `Your written brief engaged with ${
                  rubricGrade.items.filter((c) => c.hit).map((c) => c.label).join(", ") ||
                  "initial framing only"
                }, which maps directly to how a Supreme Court Bench structures threshold questions.`
              : "No B2 written submission recorded in this run."}
          </p>
          {rubricGrade &&
            rubricGrade.items.some((c) => !c.hit) && (
              <p className="mt-1 text-[11px] text-[#d98475]">
                Gaps against published reasoning:{" "}
                {rubricGrade.items
                  .filter((c) => !c.hit)
                  .map((c) => c.label)
                  .join(", ")}
                .
              </p>
            )}
        </div>

        <div className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3 text-xs">
          <div className="font-mono-citation text-[10px] text-[#C2A26D]">
            2. Authorities Relied On vs. Distinguished
          </div>
          <p className="mt-1.5 text-[#EFEAE0]">
            {pickedOralCount > 0
              ? correctAuthoritiesCount === totalChallengesCount &&
                pickedOralCount >= totalChallengesCount
                ? "Your cited authorities matched the core doctrinal anchors that the Court adopted."
                : correctAuthoritiesCount > 0
                ? "Part of your authority selection aligned with the Court's controlling framework, while weaker citations would have drawn distinguishing scrutiny from the Bench."
                : "The authorities cited differed from the constitutional provisions and precedents the Court ultimately adopted."
              : "No D2 authority card cited."}
          </p>
          <p className="mt-1 text-[11px] text-[#9A9286]">
            Controlling sources adopted in judgment:{" "}
            {(caseItem.judgment.holdingSources || [])
              .map((hs) => {
                const ex = caseItem.exhibits.find((e) => e.id === hs.exhibitId);
                return ex ? ex.title : hs.exhibitId;
              })
              .join(" · ") || "See primary record exhibits"}
            .
          </p>
        </div>

        <div className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3 text-xs">
          <div className="font-mono-citation text-[10px] text-[#C2A26D]">
            3. Oral Responsiveness &amp; Courtroom Decorum
          </div>
          <p className="mt-1.5 text-[#EFEAE0]">
            {decorumResult
              ? `During oral exchanges you ${
                  decorumResult.didNotInterruptBench
                    ? "yielded respectfully when the Bench intervened"
                    : "pressed ahead over an active Bench interruption (which invites judicial rebuke)"
                }, ${
                  decorumResult.addressedAskedQuestion
                    ? "responded to the specific question asked"
                    : "left the specific Bench concern only partially answered"
                }, and ${
                  decorumResult.withinTimeLimit
                    ? "argued within the compressed side clock."
                    : "exhausted your compressed side clock."
                }`
              : "No oral decorum record captured."}
          </p>
          {roleAnswerIndex !== null && (
            <p className="mt-1 text-[11px] text-[#9A9286]">
              Oral exchange alignment:{" "}
              {roleAnswerIndex === activeRole.correctIndex
                ? "Consistent with the analytical line adopted in the Court's judgment."
                : "Would have met sharp questioning or been distinguished by the Bench."}
            </p>
          )}
        </div>
      </div>

      <label className="block">
        <span className="font-mono-citation text-[10px] text-[#C2A26D]">
          What I Would Argue Differently (Saved Reflection)
        </span>
        <textarea
          rows={3}
          value={postRevealReflection}
          onChange={(e) => onSavePostRevealReflection(e.target.value)}
          placeholder="Now that the ruling and holdingSources have unsealed, note how you would refine your authority order, counter-argument, or oral reply..."
          className="mt-1.5 w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] p-3 text-xs text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
        />
      </label>
    </div>
  );
}

const OPINION_VOTE_LABELS: Record<JudgeVoteChoice, string> = {
  allow: "Allow Petition / Challenge",
  allow_in_part: "Allow in Part / Harmonize",
  dismiss: "Dismiss Petition / Challenge",
};

export function JudgeDraftComparisonPanel({
  caseItem,
  judgeVote,
  judgeOpinionDraft,
}: {
  caseItem: LandmarkCase;
  judgeVote: JudgeVoteChoice | null;
  judgeOpinionDraft: string;
}) {
  const sourcedOpinions = getSourcedRenderableOpinions(
    caseItem.proceeding.opinions
  );

  return (
    <div className="space-y-4 rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#1B1815] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="font-mono-citation text-[10px] text-[#C2A26D]">
            Judicial Chambers Comparison (Qualitative)
          </span>
          <h4 className="font-serif-display text-lg text-[#EFEAE0]">
            Your draft vs the Bench
          </h4>
        </div>
        <span className="font-mono-citation text-[9.5px] text-[#84b891]">
          Co-judge records unlock only at Phase F · Pedagogical comparison only (never scores as the Court)
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        <div className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3 text-xs">
          <div className="font-mono-citation text-[10px] text-[#C2A26D]">
            Your Pre-Reveal Vote &amp; Draft
          </div>
          <p className="mt-1.5 font-medium text-[#EFEAE0]">
            Disposition recorded: {judgeVote ? OPINION_VOTE_LABELS[judgeVote] : "Not recorded"}
          </p>
          <p className="mt-1.5 whitespace-pre-wrap text-[#9A9286]">
            {judgeOpinionDraft || "No draft opinion saved."}
          </p>
        </div>

        <div className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3 text-xs">
          <div className="font-mono-citation text-[10px] text-[#C2A26D]">
            Co-Judges&apos; Actual Votes &amp; Sourced Holdings
          </div>
          {sourcedOpinions.length > 0 ? (
            <ul className="mt-1.5 space-y-1 text-[#EFEAE0]">
              {sourcedOpinions.map((op) => (
                <li key={op.id}>
                  • <strong>{op.author}</strong> ({op.stance}):{" "}
                  {op.voteLabel || op.summary}
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-1.5 space-y-1.5 text-[#9A9286]">
              <p className="text-[#C2A26D]">
                Co-judge individual votes &amp; separate opinions remain{" "}
                <span className="font-mono-citation">TODO-verify</span>{" "}
                pending primary judgment verification.
              </p>
              <p className="text-[#EFEAE0]">
                <strong className="text-[#C2A26D]">Compare qualitatively against Court holdings:</strong>{" "}
                {caseItem.judgment.holdings.join(" · ")}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
