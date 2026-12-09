"use client";

import { useState } from "react";
import { useHearingStore } from "@/app/store/useHearingStore";
import { gradeArgumentWithRubric } from "@/app/lib/rubricGrader";
import {
  DECORUM_CONVENTION_NOTE,
  scoreCourtroomDecorum,
} from "@/app/lib/decorumScorer";
import { SourceStatusBadge } from "@/app/components/ui/UnverifiedBadge";
import type {
  AuthorityPickRecord,
  CameraPreset,
  DecorumScoreResult,
  JudgeVoteChoice,
  LandmarkCase,
  LearningMode,
  PredictionRecord,
  RoleType,
  RubricGradeResult,
} from "@/app/types/case";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  CheckSquare,
  ExternalLink,
  FileText,
  Gavel,
  Lock,
  MessageSquareQuote,
  Scale,
  Sparkles,
  XCircle,
} from "lucide-react";

interface RolePlayStageProps {
  caseItem: LandmarkCase;
  mode: LearningMode;
  plainEnglish: boolean;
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
  onAnswerRole: (optionIndex: number, isCorrect: boolean) => void;
  onPickAuthority: (challengeId: string, cardId: string, isCorrect: boolean) => void;
  onWriteArgument: (text: string) => void;
  onSaveRubricGrade: (result: RubricGradeResult) => void;
  onSaveFramedIssues: (issues: string[]) => void;
  onSaveCompiledAuthorities: (exhibitIds: string[]) => void;
  onSaveOralTurnSubmission: (phaseId: string, text: string) => void;
  onSaveDecorumResult: (result: DecorumScoreResult) => void;
  onSaveJudgeVoteAndDraft: (vote: JudgeVoteChoice, draft: string) => void;
  onSavePostRevealReflection: (text: string) => void;
  onAttemptReveal: () => boolean | void;
  onFocusCamera: (preset: CameraPreset) => void;
  onBackToPredict: () => void;
  onOpenDoctrineMap: () => void;
  onContinue: () => void;
}

export function RolePlayStage({
  caseItem,
  mode,
  plainEnglish,
  prediction,
  judgmentRevealed,
  benchReactionScore,
  selectedRole,
  roleAnswerIndex,
  authorityPicks,
  writtenArgument,
  rubricGrade,
  decorumResult,
  framedIssues,
  compiledAuthorityIds,
  interruptionYielded,
  oralSubmissions,
  judgeOpinionDraft,
  judgeVote,
  benchConferred,
  postRevealReflection,
  onAnswerRole,
  onPickAuthority,
  onWriteArgument,
  onSaveRubricGrade,
  onSaveFramedIssues,
  onSaveCompiledAuthorities,
  onSaveOralTurnSubmission,
  onSaveDecorumResult,
  onSaveJudgeVoteAndDraft,
  onSavePostRevealReflection,
  onAttemptReveal,
  onFocusCamera,
  onBackToPredict,
  onOpenDoctrineMap,
  onContinue,
}: RolePlayStageProps) {
  const [grading, setGrading] = useState(false);
  const [gradeSourceBanner, setGradeSourceBanner] = useState<string | null>(null);
  const [customIssueText, setCustomIssueText] = useState("");
  const [voteDraft, setVoteDraft] = useState<JudgeVoteChoice>(
    judgeVote || "allow_in_part"
  );
  const [opinionText, setOpinionText] = useState(judgeOpinionDraft);

  const proceedingPhases = useHearingStore((s) => s.proceedingPhases);
  const currentPhaseId = useHearingStore((s) => s.currentPhaseId);
  const activeQuestionIndex = useHearingStore((s) => s.activeQuestionIndex);
  const interruptionActive = useHearingStore((s) => s.interruptionActive);
  const petitionerClockSec = useHearingStore((s) => s.petitionerClockSec);
  const respondentClockSec = useHearingStore((s) => s.respondentClockSec);
  const advanceProceedingPhase = useHearingStore((s) => s.advanceProceedingPhase);
  const jumpToProceedingPhase = useHearingStore((s) => s.jumpToProceedingPhase);
  const selectBenchQuestionIndex = useHearingStore(
    (s) => s.selectBenchQuestionIndex
  );
  const syncAuthorityPicks = useHearingStore((s) => s.syncAuthorityPicks);

  const lockedRole: RoleType | null =
    prediction?.roleAtPredict || selectedRole || null;
  const activeRole = caseItem.roles.find((r) => r.id === lockedRole) || null;

  const phaseIdx = proceedingPhases.findIndex((p) => p.id === currentPhaseId);
  const currentPhase = proceedingPhases[phaseIdx >= 0 ? phaseIdx : 0];

  const activeChallenge =
    caseItem.authorityChallenges[activeQuestionIndex] ||
    caseItem.authorityChallenges[0];
  const currentPick = activeChallenge
    ? authorityPicks[activeChallenge.id]
    : undefined;
  const showPlain = mode === "learn" && plainEnglish;

  // Enforce Phase B3 pre-judgment authority rule: never expose post-judgment statutes (e.g., POSH Act 2013 or BNSS)
  const preJudgmentExhibits = caseItem.exhibits.filter(
    (ex) =>
      !ex.postPronouncementOnly &&
      caseItem.proceeding.filings.authoritiesCompilationIds.includes(ex.id)
  );

  const pickedPrediction = caseItem.predictionOptions.find(
    (o) => o.id === prediction?.choiceId
  );

  if (!prediction || !lockedRole || !activeRole || !currentPhase) {
    return (
      <div className="rounded-[4px] border border-[rgba(194,162,109,0.5)] bg-[#12100E] p-8 text-center">
        <Lock className="mx-auto h-7 w-7 text-[#C2A26D]" />
        <span className="mt-3 block font-mono-citation text-[10px] text-[#C2A26D]">
          Pre-Hearing Commitment Required
        </span>
        <h2 className="font-serif-display mt-2 text-2xl font-normal text-[#EFEAE0]">
          Select Your Role &amp; Lock Predict Before Convening Court
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#9A9286]">
          Choose whether you appear as Petitioner Counsel, Respondent Counsel, or Presiding Judge in Stage 3 Predict—alongside your pre-hearing view, confidence, and ≥25-character rationale—before entering the full A→G Supreme Court proceeding.
        </p>
        <button
          type="button"
          onClick={onBackToPredict}
          className="mt-5 rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium text-[#12100E] transition hover:bg-[#C2A26D]"
        >
          Go to Stage 3 Predict →
        </button>
      </div>
    );
  }

  const isJudge = lockedRole === "judge";
  const isCounsel = !isJudge;

  // B2 Written IRAC Grading via /api/grade with automatic offline fallback to rubricGrader.ts
  const handleGradeArgument = async () => {
    if (!writtenArgument.trim()) return;
    setGrading(true);
    setGradeSourceBanner(null);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: writtenArgument,
          caseSlug: caseItem.slug,
          role: activeRole.label,
          prompt: activeRole.writtenPrompt,
          rubric: caseItem.argumentRubric,
        }),
      });
      if (!res.ok) throw new Error("API unavailable");
      const result = (await res.json()) as RubricGradeResult;
      onSaveRubricGrade(result);
      setGradeSourceBanner(
        result.source === "llm"
          ? "Assessed via /api/grade (LLM Rubric)."
          : "Assessed via /api/grade (deterministic keyword fallback)."
      );
    } catch {
      const fallback = gradeArgumentWithRubric(
        writtenArgument,
        caseItem.argumentRubric,
        "keyword-fallback"
      );
      onSaveRubricGrade(fallback);
      setGradeSourceBanner(
        "Offline mode: automatically graded locally via rubricGrader.ts."
      );
    } finally {
      setGrading(false);
    }
  };

  const handleAuthorityClick = (cardId: string) => {
    if (!activeChallenge) return;
    const isCorrect = cardId === activeChallenge.bestId;
    onPickAuthority(activeChallenge.id, cardId, isCorrect);
    const delta = isCorrect ? 14 : mode === "moot" ? -14 : -8;
    const nextScore = Math.max(0, Math.min(100, benchReactionScore + delta));
    syncAuthorityPicks(
      { ...authorityPicks, [activeChallenge.id]: { cardId, isCorrect } },
      nextScore
    );
  };

  const handleEvaluateDecorum = () => {
    const combined = [
      oralSubmissions["D1_PETITIONER_OPENS"] || "",
      oralSubmissions["D2_BENCH_INTERRUPTIONS"] || "",
      oralSubmissions["D3_RESPONDENT_REPLIES"] || "",
      oralSubmissions["D4_PETITIONER_REJOINDER"] || "",
      writtenArgument,
    ]
      .filter(Boolean)
      .join("\n");

    const clockOk =
      lockedRole === "state"
        ? respondentClockSec > 0
        : lockedRole === "petitioner"
        ? petitionerClockSec > 0
        : true;

    const effectiveYielded =
      useHearingStore.getState().interruptionYielded && interruptionYielded;

    const evaluated = scoreCourtroomDecorum({
      role: lockedRole,
      combinedSubmissions: combined,
      askedQuestionText: `${activeRole.benchQuestion} ${activeChallenge?.questionSummary || ""}`,
      interruptionYielded: effectiveYielded,
      withinTimeLimit: clockOk,
    });
    onSaveDecorumResult(evaluated);
    return evaluated;
  };

  const handleAdvanceStep = () => {
    if (currentPhaseId === "D2_BENCH_INTERRUPTIONS") {
      handleEvaluateDecorum();
    }
    if (currentPhaseId === "E1_JUDGMENT_RESERVED") {
      if (isCounsel) {
        handleEvaluateDecorum();
      }
      if (isJudge) {
        const cleaned = opinionText.trim();
        if (
          cleaned.length < 30 &&
          (!benchConferred || judgeOpinionDraft.trim().length < 30)
        ) {
          return;
        }
        if (
          cleaned.length >= 30 &&
          (!benchConferred || cleaned !== judgeOpinionDraft || voteDraft !== judgeVote)
        ) {
          onSaveJudgeVoteAndDraft(voteDraft, cleaned);
        }
      }
      onAttemptReveal();
      onFocusCamera("bench");
      jumpToProceedingPhase("F1_OPEN_COURT_PRONOUNCEMENT");
      return;
    }
    advanceProceedingPhase();
  };

  const toggleFramedIssue = (q: string) => {
    const next = framedIssues.includes(q)
      ? framedIssues.filter((x) => x !== q)
      : [...framedIssues, q];
    onSaveFramedIssues(next);
  };

  const addCustomFramedIssue = () => {
    const clean = customIssueText.trim();
    if (!clean) return;
    if (!framedIssues.includes(clean)) {
      onSaveFramedIssues([...framedIssues, clean]);
    }
    setCustomIssueText("");
  };

  const toggleCompiledAuthority = (exId: string) => {
    const next = compiledAuthorityIds.includes(exId)
      ? compiledAuthorityIds.filter((id) => id !== exId)
      : [...compiledAuthorityIds, exId];
    onSaveCompiledAuthorities(next);
  };

  const handleSaveJudgeOpinion = () => {
    if (opinionText.trim().length < 30) return;
    onSaveJudgeVoteAndDraft(voteDraft, opinionText.trim());
  };

  const isArt145Applies =
    caseItem.proceeding.templateId === "constitution_bench_art32";

  const canAdvanceCurrentPhase = (() => {
    if (currentPhaseId === "B2_WRITTEN_SUBMISSIONS") {
      if (isCounsel) return rubricGrade !== null;
      return framedIssues.length >= 1;
    }
    if (currentPhaseId === "D2_BENCH_INTERRUPTIONS") {
      if (interruptionActive && isCounsel) return false;
      return (
        roleAnswerIndex !== null &&
        Object.keys(authorityPicks).length >= 1
      );
    }
    if (currentPhaseId === "E1_JUDGMENT_RESERVED") {
      if (isJudge) {
        return (
          opinionText.trim().length >= 30 ||
          (benchConferred && judgeOpinionDraft.trim().length >= 30)
        );
      }
      return true;
    }
    return true;
  })();

  const sourcedOpinions = caseItem.proceeding.opinions.filter(
    (op) =>
      op.verificationStatus !== "TODO-verify" &&
      !op.author.includes("TODO-verify") &&
      !(op.voteLabel || "").includes("TODO-verify")
  );
  const opinionVoteLabels = {
    allow: "Allow Petition / Challenge",
    allow_in_part: "Allow in Part / Harmonize",
    dismiss: "Dismiss Petition / Challenge",
  } as const;
  const totalChallengesCount = caseItem.authorityChallenges.length;
  const correctAuthoritiesCount = Object.values(authorityPicks).filter(
    (p) => p.isCorrect
  ).length;
  const pickedOralCount = Object.keys(authorityPicks).length;
  const benchReactionBadge =
    benchReactionScore >= 72
      ? {
          label: "Bench Reaction: Leaning In",
          cls: "border-[#5f8d6b]/55 bg-[#152019] text-[#cfe3d3]",
        }
      : benchReactionScore >= 45
      ? {
          label: "Bench Reaction: Probing",
          cls: "border-[#C2A26D]/50 bg-[#12100E] text-[#C2A26D]",
        }
      : {
          label: "Bench Reaction: Sceptical",
          cls: "border-[#b55a4a]/55 bg-[#221513] text-[#e6b8af]",
        };

  const roleActionSpec = currentPhase.allowedActionsByRole[lockedRole];

  return (
    <div className="space-y-6">
      {/* Header Strip: Role locked at Predict (never re-asked!) + Active Phase */}
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-5">
        <div>
          <span className="font-mono-citation text-[#C2A26D]">
            Stage 04 · {currentPhase.sectionTitle} · Step {phaseIdx + 1}/{proceedingPhases.length}
          </span>
          <h2 className="font-serif-display mt-1 text-2xl font-normal tracking-[-0.02em] text-[#EFEAE0] sm:text-3xl">
            {currentPhase.title}
          </h2>
          <p className="mt-1 text-xs text-[#9A9286]">
            {roleActionSpec.rolePrompt}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-[3px] border border-[rgba(194,162,109,0.5)] bg-[#12100E] px-3 py-1 font-mono-citation text-[10px] text-[#C2A26D]">
            Locked Role: {activeRole.label}
          </span>
          {judgmentRevealed &&
            currentPhaseId !== "F1_OPEN_COURT_PRONOUNCEMENT" &&
            currentPhaseId !== "G1_POST_JUDGMENT_FOLLOWUP" && (
              <button
                type="button"
                onClick={() => jumpToProceedingPhase("F1_OPEN_COURT_PRONOUNCEMENT")}
                className="rounded-[3px] border border-[#5f8d6b]/60 bg-[#152019] px-2.5 py-1 font-mono-citation text-[10px] text-[#cfe3d3] transition hover:bg-[#5f8d6b] hover:text-[#12100E]"
              >
                View Pronounced Ruling (F1)
              </button>
            )}
          <span
            className={`rounded-[3px] border px-3 py-1 font-mono-citation text-[10px] ${benchReactionBadge.cls}`}
            title="Live Bench reaction to citations & responsiveness — never alters historical Court outcome."
          >
            {benchReactionBadge.label}
          </span>
        </div>
      </div>

      {/* SECTION A: PRE-HEARING (A1-A5) */}
      {currentPhase.section === "A" && (
        <div className="space-y-4 rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5">
          {isJudge && (
            <div className="rounded-[3px] border border-[#C2A26D]/40 bg-[#1B1815] px-3.5 py-2 text-xs text-[#C2A26D]">
              Judge Role · Bench Observation Mode: You observe pre-hearing AoR filings, Registry scrutiny, listing, and notice before reading party briefs in Section B.
            </div>
          )}

          {currentPhaseId === "A1_PETITION_FILED" && (
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-[#EFEAE0]">Docket / Petition:</strong>
                <span className="text-[#9A9286]">{caseItem.proceeding.docketReference}</span>
                <SourceStatusBadge status="TODO-verify" />
              </div>
              <p className="text-[#9A9286]">
                <strong className="text-[#EFEAE0]">Filing Mode:</strong>{" "}
                {caseItem.proceeding.preHearing.filingMode}
              </p>
            </div>
          )}

          {currentPhaseId === "A2_REGISTRY_SCRUTINY" && (
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-[#EFEAE0]">Registry Scrutiny:</strong>
                <SourceStatusBadge status="TODO-verify" customLabel="Defect Dates TODO-verify" />
              </div>
              <p className="text-[#9A9286]">
                {caseItem.proceeding.preHearing.aorAndScrutinyNote}
              </p>
            </div>
          )}

          {currentPhaseId === "A3_LISTING_NOTICE" && (
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-[#EFEAE0]">Preliminary Listing &amp; Notice:</strong>
                <SourceStatusBadge status="TODO-verify" customLabel="Notice Dates TODO-verify" />
              </div>
              <p className="text-[#9A9286]">
                {caseItem.proceeding.preHearing.listingAndNoticeNote}
              </p>
            </div>
          )}

          {currentPhaseId === "A4_PLEADINGS_EXCHANGE" && (
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-[#EFEAE0]">Counter-Affidavit &amp; Rejoinder:</strong>
                <SourceStatusBadge
                  status={
                    caseItem.proceeding.recordStatus === "stub"
                      ? "TODO-verify"
                      : "widely-reported-citation-pending"
                  }
                />
              </div>
              <p className="text-[#9A9286]">
                {caseItem.proceeding.preHearing.pleadingsExchangeNote}
              </p>
            </div>
          )}

          {currentPhaseId === "A5_BENCH_CONSTITUTION" && (
            <div className="space-y-3 text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-[#EFEAE0]">Bench Composition:</strong>
                <span className="text-[#EFEAE0]">
                  {caseItem.proceeding.benchComposition.label}
                </span>
                <SourceStatusBadge
                  status={caseItem.proceeding.benchComposition.verificationStatus}
                />
              </div>
              {isArt145Applies ? (
                <div className="rounded-[3px] border border-[rgba(194,162,109,0.35)] bg-[#1B1815] p-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono-citation text-[10px] text-[#C2A26D]">
                    <span>Article 145(3) Constitution Bench Reference</span>
                    <SourceStatusBadge
                      status="widely-reported-citation-pending"
                      customLabel="Art. 145(3) Constitution Bench Threshold (Citation Pending)"
                    />
                  </div>
                  <p className="mt-1 text-[#9A9286]">
                    {caseItem.proceeding.preHearing.benchConstitutionNote}
                  </p>
                </div>
              ) : (
                <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-3">
                  <div className="flex flex-wrap items-center gap-2 font-mono-citation text-[10px] text-[#9A9286]">
                    <span>Assigned Forum Bench</span>
                    <SourceStatusBadge status="TODO-verify" customLabel="Bench Roster TODO-verify" />
                  </div>
                  <p className="mt-1 text-[#9A9286]">
                    {caseItem.proceeding.preHearing.benchConstitutionNote}
                  </p>
                </div>
              )}
              <ul className="space-y-1 text-[11px] text-[#9A9286]">
                {caseItem.proceeding.benchComposition.justices.map((j, i) => (
                  <li key={i} className="flex flex-wrap items-center gap-2">
                    <span>• {j}</span>
                    {j.includes("TODO-verify") && <SourceStatusBadge status="TODO-verify" />}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* SECTION B: FILINGS (B1 Synopsis from Stage 1, B2 Written IRAC / Judge Frame Issues, B3 Pre-Judgment Authorities) */}
      {currentPhaseId === "B1_SYNOPSIS_DATES" && (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <div className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5 lg:col-span-7">
            <div className="flex items-center gap-2 font-mono-citation text-[10px] text-[#C2A26D]">
              <FileText className="h-3.5 w-3.5" />
              Synopsis Drawn From Stage 1 Facts ({caseItem.facts.length} Items)
            </div>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#EFEAE0]/90">
              {caseItem.facts.map((fact, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-citation text-[10px] text-[#C2A26D]">
                    0{idx + 1}
                  </span>
                  <span>{fact}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5 lg:col-span-5">
            <div className="font-mono-citation text-[10px] text-[#C2A26D]">
              List of Dates &amp; Record Milestones
            </div>
            <div className="mt-3 space-y-2.5">
              {caseItem.proceeding.filings.listOfDatesSummary.map((row, idx) => (
                <div
                  key={idx}
                  className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#1B1815] p-3 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <span className="font-mono-citation text-[10px] text-[#EFEAE0]">
                      {row.dateLabel}
                    </span>
                    <SourceStatusBadge status={row.verificationStatus} />
                  </div>
                  <p className="mt-1 text-[#9A9286]">{row.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {currentPhaseId === "B2_WRITTEN_SUBMISSIONS" && (
        isCounsel ? (
          /* COUNSEL B2: Written IRAC Submission lives here + /api/grade + offline rubricGrader fallback */
          <div className="space-y-4 rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono-citation text-[#C2A26D]">
                <MessageSquareQuote className="h-3.5 w-3.5" />
                Written Submissions (IRAC Brief) · {activeRole.label}
              </div>
              <span className="font-mono-citation text-[10px] text-[#9A9286]">
                Filed before oral hearing · Offline fallback active
              </span>
            </div>

            <p className="text-xs leading-relaxed text-[#9A9286]">
              {activeRole.writtenPrompt}
            </p>

            {mode === "learn" && (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {caseItem.argumentRubric.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-[2px] border border-[rgba(239,234,224,0.1)] bg-[#1B1815] px-3 py-2 text-[11px] text-[#9A9286]"
                  >
                    <span className="font-medium text-[#EFEAE0]">{r.label}:</span>{" "}
                    {r.promptHint}
                  </div>
                ))}
              </div>
            )}

            <textarea
              value={writtenArgument}
              onChange={(e) => onWriteArgument(e.target.value)}
              rows={6}
              placeholder="Write your formal Written Submission covering (1) Issue, (2) Governing Article/Rule, (3) Application to Case Facts, and (4) Anticipated Counter-Argument..."
              className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-3.5 text-sm leading-relaxed text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
            />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-mono-citation text-[10px] text-[#9A9286]">
                Evaluated on Issue · Rule · Application · Counter (minimum 12 chars)
              </span>
              <button
                type="button"
                disabled={grading || writtenArgument.trim().length < 12}
                onClick={handleGradeArgument}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#C2A26D] bg-[#1B1815] px-4 py-2 text-xs font-medium text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E] disabled:opacity-40"
              >
                <Sparkles className="h-3.5 w-3.5" />
                {grading
                  ? "Grading Written Submission..."
                  : rubricGrade
                  ? "Re-File & Grade IRAC Brief"
                  : "File & Grade Written IRAC Brief"}
              </button>
            </div>

            {gradeSourceBanner && (
              <p className="text-[11px] text-[#C2A26D]">{gradeSourceBanner}</p>
            )}

            {rubricGrade && (
              <div className="space-y-2 rounded-[3px] border border-[rgba(194,162,109,0.35)] bg-[#1B1815] p-4">
                <div className="flex items-center justify-between font-mono-citation text-[10px]">
                  <span className="text-[#C2A26D]">
                    IRAC Rubric Score: {rubricGrade.score} / {rubricGrade.maxScore}
                  </span>
                  <span className="text-[#9A9286]">
                    {rubricGrade.source === "llm"
                      ? "AI Assessor (/api/grade)"
                      : "Offline Keyword Rubric (rubricGrader.ts)"}
                  </span>
                </div>
                <p className="text-xs text-[#EFEAE0]">{rubricGrade.summary}</p>
                <div className="grid grid-cols-1 gap-1.5 pt-1 sm:grid-cols-2">
                  {rubricGrade.items.map((item) => (
                    <div
                      key={item.id}
                      className={`flex items-start gap-2 rounded-[2px] px-2.5 py-1.5 text-[11px] ${
                        item.hit
                          ? "bg-[#152019] text-[#cfe3d3]"
                          : "bg-[#221513] text-[#e6b8af]"
                      }`}
                    >
                      {item.hit ? (
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <XCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      )}
                      <span>
                        <strong>{item.label}:</strong> {item.feedback}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          /* JUDGE B2: Read BOTH sides' submissions + Frame Issues (NO filing and NO written IRAC) */
          <div className="space-y-5 rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-mono-citation text-[#C2A26D]">
                <Gavel className="h-3.5 w-3.5" />
                Judge Desk · Read Written Briefs &amp; Frame Issues (No Filing)
              </div>
              <span className="font-mono-citation text-[10px] text-[#9A9286]">
                Issues Framed: {framedIssues.length}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4">
                <div className="font-mono-citation text-[10px] text-[#EFEAE0]">
                  {caseItem.arguments.petitionerTitle}
                </div>
                <ul className="mt-2.5 space-y-2 text-xs text-[#9A9286]">
                  {(showPlain
                    ? caseItem.arguments.petitionerPlainPoints
                    : caseItem.arguments.petitionerPoints
                  ).map((pt, i) => (
                    <li key={i}>• {pt}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-[3px] border border-[rgba(194,162,109,0.3)] bg-[#1B1815] p-4">
                <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                  {caseItem.arguments.stateTitle}
                </div>
                <ul className="mt-2.5 space-y-2 text-xs text-[#9A9286]">
                  {(showPlain
                    ? caseItem.arguments.statePlainPoints
                    : caseItem.arguments.statePoints
                  ).map((pt, i) => (
                    <li key={i}>• {pt}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="border-t border-[rgba(239,234,224,0.12)] pt-4">
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                Select Dispositive Issues to Put During Oral Hearing (Pick ≥ 1)
              </div>
              <div className="mt-2.5 space-y-2">
                {caseItem.arguments.keyQuestions.map((q) => {
                  const active = framedIssues.includes(q);
                  return (
                    <button
                      key={q}
                      type="button"
                      onClick={() => toggleFramedIssue(q)}
                      className={`flex w-full items-center gap-2.5 rounded-[3px] border px-3.5 py-2.5 text-left text-xs transition ${
                        active
                          ? "border-[#C2A26D] bg-[#1B1815] text-[#EFEAE0]"
                          : "border-[rgba(239,234,224,0.12)] bg-[#1B1815]/60 text-[#9A9286] hover:border-[#C2A26D]/50"
                      }`}
                    >
                      <CheckSquare
                        className={`h-4 w-4 shrink-0 ${
                          active ? "text-[#C2A26D]" : "text-[#9A9286]/50"
                        }`}
                      />
                      <span>{q}</span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-3 flex gap-2">
                <input
                  type="text"
                  value={customIssueText}
                  onChange={(e) => setCustomIssueText(e.target.value)}
                  placeholder="Optional: Add an extra constitutional issue for Counsel..."
                  className="flex-1 rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] px-3 py-2 text-xs text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
                />
                <button
                  type="button"
                  onClick={addCustomFramedIssue}
                  className="rounded-[3px] border border-[#C2A26D]/50 bg-[#1B1815] px-3 py-2 text-xs font-medium text-[#C2A26D]"
                >
                  Add Issue
                </button>
              </div>
            </div>
          </div>
        )
      )}

      {currentPhaseId === "B3_AUTHORITIES_COMPILATION" && (
        <div className="space-y-4 rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-mono-citation text-[#C2A26D]">
              <BookOpen className="h-3.5 w-3.5" />
              Compilation of Pre-Judgment Authorities (Reused From Stage 1 Exhibits)
            </div>
            <span className="font-mono-citation text-[10px] text-[#9A9286]">
              Only pre-judgment authorities shown ({preJudgmentExhibits.length} available)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {preJudgmentExhibits.map((ex) => {
              const pinned = compiledAuthorityIds.includes(ex.id);
              return (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => toggleCompiledAuthority(ex.id)}
                  className={`rounded-[3px] border p-3.5 text-left transition ${
                    pinned
                      ? "border-[#C2A26D] bg-[#1B1815]"
                      : "border-[rgba(239,234,224,0.14)] bg-[#1B1815]/60 hover:border-[rgba(194,162,109,0.5)]"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[#EFEAE0]">
                      {pinned ? "✓ " : ""}
                      {ex.title}
                    </span>
                    <SourceStatusBadge
                      status={ex.sourceStatus || "widely-reported-citation-pending"}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[#9A9286]">
                    {showPlain ? ex.plainEnglish : ex.summary}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* SECTION C: COURT ASSEMBLES & APPEARANCES */}
      {(currentPhaseId === "C1_COURT_ASSEMBLES" ||
        currentPhaseId === "C2_MATTER_CALLED_APPEARANCES") && (
        <div className="space-y-4 rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-citation text-[#C2A26D]">
              {currentPhase.sectionTitle} · {currentPhase.title}
            </span>
            <SourceStatusBadge status={caseItem.proceeding.benchComposition.verificationStatus} />
          </div>
          <p className="font-serif-display text-lg text-[#EFEAE0]">
            {caseItem.name} — {caseItem.proceeding.benchComposition.label}
          </p>

          {currentPhaseId === "C2_MATTER_CALLED_APPEARANCES" && (
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {caseItem.proceeding.appearances.map((app, i) => (
                <div
                  key={i}
                  className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-3.5 text-xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-medium text-[#EFEAE0]">{app.partyLabel}</span>
                    <SourceStatusBadge status={app.verificationStatus} />
                  </div>
                  <p className="mt-1 text-[#9A9286]">{app.counselSummary}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SECTION D: ORDERED ORAL HEARING (D1 -> D2 -> D3 -> D4 -> D5?) */}
      {currentPhase.section === "D" && (
        <div className="space-y-5 rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5">
          {currentPhaseId === "D1_PETITIONER_OPENS" && (
            <div className="space-y-3">
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                D1 · Petitioner Opens Oral Submissions
              </div>
              {isJudge && framedIssues.length > 0 && (
                <div className="rounded-[3px] border border-[#C2A26D]/35 bg-[#1B1815] p-3 text-xs">
                  <div className="font-mono-citation text-[9.5px] text-[#C2A26D]">
                    Issues Framed on Bench Paperbook:
                  </div>
                  <ul className="mt-1 space-y-1 text-[#EFEAE0]/90">
                    {framedIssues.map((iss, i) => (
                      <li key={i}>• {iss}</li>
                    ))}
                  </ul>
                </div>
              )}
              <textarea
                rows={3}
                value={oralSubmissions["D1_PETITIONER_OPENS"] || ""}
                onChange={(e) =>
                  onSaveOralTurnSubmission("D1_PETITIONER_OPENS", e.target.value)
                }
                placeholder={
                  lockedRole === "petitioner"
                    ? "Open respectfully (e.g., 'May it please Your Lordships, Article 21 requires...') within compressed Petitioner time..."
                    : lockedRole === "state"
                    ? "Note Petitioner's opening propositions to counter when it is Respondent's turn in D3..."
                    : "Note your opening Bench observation or threshold question for Petitioner..."
                }
                className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-3 text-xs text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
              />
            </div>
          )}

          {currentPhaseId === "D2_BENCH_INTERRUPTIONS" && (
            <div className="space-y-5">
              {/* Role Oral Dilemma Check */}
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 font-mono-citation text-[#C2A26D]">
                  <Gavel className="h-3.5 w-3.5" />
                  1. Bench Question ({activeRole.label})
                </div>
                <div className="border-l-2 border-[#C2A26D] bg-[#1B1815] p-4">
                  <p className="font-serif-display text-lg font-normal leading-snug text-[#EFEAE0]">
                    {activeRole.benchQuestion}
                  </p>
                </div>
                <div className="space-y-2">
                  {activeRole.options.map((opt, idx) => {
                    const answered = roleAnswerIndex !== null;
                    const isSelected = roleAnswerIndex === idx;
                    const isCorrect = idx === activeRole.correctIndex;
                    let style =
                      "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#EFEAE0] hover:border-[#C2A26D]/60";
                    if (answered) {
                      if (isCorrect) style = "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]";
                      else if (isSelected) style = "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]";
                      else style = "border-[rgba(239,234,224,0.1)] bg-[#12100E] text-[#9A9286] opacity-55";
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => onAnswerRole(idx, isCorrect)}
                        className={`flex w-full items-start gap-3 rounded-[3px] border p-3 text-left text-xs transition ${style}`}
                      >
                        <span className="font-mono-citation text-[10px] text-[#C2A26D]">
                          {String.fromCharCode(65 + idx)}.
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {roleAnswerIndex !== null && (
                  <div
                    className={`rounded-[3px] border p-3 text-xs ${
                      roleAnswerIndex === activeRole.correctIndex
                        ? "border-[#5f8d6b]/45 bg-[#152019] text-[#cfe3d3]"
                        : "border-[#b55a4a]/45 bg-[#221513] text-[#e6b8af]"
                    }`}
                  >
                    {roleAnswerIndex === activeRole.correctIndex
                      ? activeRole.feedbackCorrect
                      : activeRole.feedbackRetry}
                  </div>
                )}
              </div>

              {/* Authority Cards Hand */}
              {activeChallenge && (
                <div className="border-t border-[rgba(239,234,224,0.14)] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-citation text-[#C2A26D]">
                      <Scale className="h-3.5 w-3.5" />
                      {isJudge
                        ? "2. Select Interruption Prompt & Test Authority Card"
                        : "2. Answer Interruption With Authority Card"}
                    </span>
                    <div className="flex gap-1">
                      {caseItem.authorityChallenges.map((ch, idx) => {
                        const pick = authorityPicks[ch.id];
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => selectBenchQuestionIndex(idx)}
                            className={`rounded-[2px] border px-2 py-0.5 font-mono-citation text-[9px] ${
                              idx === activeQuestionIndex
                                ? "border-[#EFEAE0] bg-[#EFEAE0] text-[#12100E]"
                                : pick?.isCorrect
                                ? "border-[#5f8d6b] bg-[#152019] text-[#84b891]"
                                : "border-[rgba(239,234,224,0.16)] text-[#9A9286]"
                            }`}
                          >
                            Q{idx + 1}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <p className="mt-2.5 text-xs leading-relaxed text-[#EFEAE0]">
                    <strong className="text-[#C2A26D]">
                      {activeChallenge.judgeRole}:
                    </strong>{" "}
                    {activeChallenge.questionSummary}
                  </p>
                  {mode === "learn" && (
                    <p className="mt-1 text-[11px] text-[#9A9286]">
                      Hint: {activeChallenge.hint}
                    </p>
                  )}

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {activeChallenge.hand.map((card) => {
                      const isPicked = currentPick?.cardId === card.id;
                      const isBest = card.id === activeChallenge.bestId;
                      let cls =
                        "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#EFEAE0] hover:border-[#C2A26D]";
                      if (currentPick) {
                        if (isPicked && isBest) cls = "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]";
                        else if (isPicked && !isBest) cls = "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]";
                      }
                      return (
                        <button
                          key={card.id}
                          type="button"
                          onClick={() => handleAuthorityClick(card.id)}
                          className={`rounded-[3px] border p-3 text-left transition ${cls}`}
                        >
                          <div className="text-xs font-medium">{card.title}</div>
                          <div className="mt-0.5 font-mono-citation text-[9px] text-[#C2A26D]">
                            {card.citation}
                          </div>
                          <p className="mt-1 text-[11px] leading-snug text-[#9A9286]">
                            {card.summary}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  {currentPick && (
                    <div
                      className={`mt-2.5 rounded-[3px] border p-2.5 text-xs ${
                        currentPick.isCorrect
                          ? "border-[#5f8d6b]/45 bg-[#152019] text-[#cfe3d3]"
                          : "border-[#b55a4a]/45 bg-[#221513] text-[#e6b8af]"
                      }`}
                    >
                      {activeChallenge.why[currentPick.cardId]}
                    </div>
                  )}
                </div>
              )}

              {/* Oral Answer to Question Put + Live Decorum Evaluation */}
              <div className="space-y-3 border-t border-[rgba(239,234,224,0.14)] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono-citation text-[10px] text-[#C2A26D]">
                    3. Oral Response &amp; Decorum Evaluation
                  </span>
                  <button
                    type="button"
                    onClick={handleEvaluateDecorum}
                    className="rounded-[2px] border border-[#C2A26D] bg-[#1B1815] px-3 py-1 font-mono-citation text-[10px] text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E]"
                  >
                    Score Procedure &amp; Decorum
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={oralSubmissions["D2_BENCH_INTERRUPTIONS"] || ""}
                  onChange={(e) =>
                    onSaveOralTurnSubmission(
                      "D2_BENCH_INTERRUPTIONS",
                      e.target.value
                    )
                  }
                  placeholder={
                    isJudge
                      ? "Record follow-up Bench question or note how Counsel's citation answers your threshold concern..."
                      : "Answer the exact question posed by the Justice (begin with 'My Lords' / 'Your Lordships' / 'Hon'ble Court' / 'Sir' and cite your provision/precedent)..."
                  }
                  className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-3 text-xs text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
                />
                {decorumResult && (
                  <div className="space-y-2 rounded-[3px] border border-[rgba(194,162,109,0.35)] bg-[#1B1815] p-3 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 font-mono-citation text-[10px]">
                      <span className="text-[#C2A26D]">
                        Decorum &amp; Procedure: {decorumResult.score}/{decorumResult.maxScore}
                      </span>
                      <SourceStatusBadge
                        status="TODO-verify"
                        customLabel="Address Conventions TODO-verify"
                        title={DECORUM_CONVENTION_NOTE}
                      />
                    </div>
                    <ul className="space-y-1 text-[11px] text-[#9A9286]">
                      {decorumResult.notes.map((n, i) => (
                        <li key={i}>• {n}</li>
                      ))}
                    </ul>
                    <p className="text-[10px] text-[#9A9286]/80">
                      {DECORUM_CONVENTION_NOTE}
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {currentPhaseId === "D3_RESPONDENT_REPLIES" && (
            <div className="space-y-3">
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                D3 · Respondent&apos;s Reply
              </div>
              <div className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#1B1815] p-3.5 text-xs text-[#9A9286]">
                <strong className="text-[#EFEAE0]">
                  {caseItem.arguments.stateTitle}:
                </strong>{" "}
                {(showPlain
                  ? caseItem.arguments.statePlainPoints
                  : caseItem.arguments.statePoints
                ).join(" · ")}
              </div>
              <textarea
                rows={3}
                value={oralSubmissions["D3_RESPONDENT_REPLIES"] || ""}
                onChange={(e) =>
                  onSaveOralTurnSubmission("D3_RESPONDENT_REPLIES", e.target.value)
                }
                placeholder={
                  lockedRole === "state"
                    ? "Present Respondent's reply within compressed Respondent time, addressing statutory power and Petitioner's arguments..."
                    : "Note new points raised by Respondent here to address cleanly in Rejoinder (D4)..."
                }
                className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-3 text-xs text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
              />
            </div>
          )}

          {currentPhaseId === "D4_PETITIONER_REJOINDER" && (
            <div className="space-y-3">
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                D4 · Petitioner&apos;s Rejoinder (New Points Only)
              </div>
              <textarea
                rows={3}
                value={oralSubmissions["D4_PETITIONER_REJOINDER"] || ""}
                onChange={(e) =>
                  onSaveOralTurnSubmission(
                    "D4_PETITIONER_REJOINDER",
                    e.target.value
                  )
                }
                placeholder={
                  lockedRole === "petitioner"
                    ? "Deliver a concise rejoinder confined strictly to new statutory or precedent points argued by Respondent..."
                    : "Observe Petitioner's rejoinder (Counsel maintains silence unless invited by the Bench)..."
                }
                className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-3 text-xs text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
              />
            </div>
          )}

          {currentPhaseId === "D5_INTERVENERS_AMICUS" && (
            <div className="space-y-2 text-xs">
              <div className="flex flex-wrap items-center gap-2 font-mono-citation text-[10px] text-[#C2A26D]">
                <span>D5 · Interveners / Amicus Curiae Submissions</span>
                <SourceStatusBadge status="TODO-verify" />
              </div>
              <p className="text-[#9A9286]">
                {caseItem.proceeding.intervenerSummary ||
                  "TODO-verify: Intervener submissions from official report."}
              </p>
            </div>
          )}
        </div>
      )}

      {/* SECTION E: JUDGMENT RESERVED (Judge votes + writes own opinion BEFORE reveal; co-judges sealed) */}
      {currentPhaseId === "E1_JUDGMENT_RESERVED" && (
        <div className="space-y-4 rounded-[4px] border border-[rgba(194,162,109,0.5)] bg-[#12100E] p-5">
          {isJudge ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="font-mono-citation text-[#C2A26D]">
                  E1 · Judgment Reserved (Chambers Conference &amp; Draft Opinion Before Unsealing)
                </div>
                <span className="inline-flex items-center gap-1 font-mono-citation text-[10px] text-[#9A9286]">
                  <Lock className="h-3 w-3" /> Co-Judges&apos; Votes Sealed Until Phase F
                </span>
              </div>

              <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-3 text-xs text-[#9A9286]">
                <strong className="text-[#EFEAE0]">Companion Justices on the Bench:</strong>{" "}
                Individual co-judge votes and circulating majority/dissent opinions remain strictly sealed until Open-Court Pronouncement (Phase F). Commit your own reasoned vote and draft opinion first.
              </div>

              <div>
                <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                  Your Bench Vote
                </div>
                <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {(
                    [
                      { id: "allow", label: "Allow Petition / Challenge" },
                      { id: "allow_in_part", label: "Allow in Part / Harmonize" },
                      { id: "dismiss", label: "Dismiss Petition / Challenge" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setVoteDraft(opt.id)}
                      className={`rounded-[3px] border px-3 py-2 text-left text-xs transition ${
                        voteDraft === opt.id
                          ? "border-[#C2A26D] bg-[#1B1815] text-[#EFEAE0]"
                          : "border-[rgba(239,234,224,0.14)] bg-[#12100E] text-[#9A9286]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="flex items-center justify-between font-mono-citation text-[10px] text-[#C2A26D]">
                  <span>Your Draft Judicial Opinion (Min. 30 chars before Pronouncement)</span>
                  <span className="text-[#9A9286]">
                    {opinionText.trim().length}/30+ chars
                  </span>
                </span>
                <textarea
                  rows={5}
                  value={opinionText}
                  onChange={(e) => setOpinionText(e.target.value)}
                  placeholder="Write your reasoned judgment (issues framed, controlling constitutional Articles/precedents, and operative holding) BEFORE real Bench opinions unseal..."
                  className="mt-2 w-full rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#1B1815] p-3 text-xs text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-2">
                {benchConferred && (
                  <span className="inline-flex items-center gap-1 text-xs text-[#84b891]">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Draft opinion &amp; vote saved in Chambers
                  </span>
                )}
                <button
                  type="button"
                  disabled={opinionText.trim().length < 30}
                  onClick={handleSaveJudgeOpinion}
                  className="rounded-[3px] border border-[#C2A26D] bg-[#1B1815] px-4 py-2 text-xs font-medium text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E] disabled:opacity-40"
                >
                  {benchConferred ? "Update Opinion Draft" : "Save Vote & Opinion Draft"}
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-xs">
              <div className="font-mono-citation text-[#C2A26D]">
                E1 · Oral Hearing Concluded — Judgment Reserved (Curia Advisari Vult)
              </div>
              <p className="text-[#9A9286]">
                All counsel submissions, Bench interruptions, rejoinders, and written IRAC filings are now closed. Historical outcomes cannot be changed by counsel performance; proceed to Open-Court Pronouncement to compare your reasoning with what the Supreme Court held.
              </p>
              <p className="text-[#9A9286]">
                Current Decorum Record:{" "}
                <strong className="text-[#EFEAE0]">
                  {decorumResult ? `${decorumResult.score}/${decorumResult.maxScore}` : "Scored on Pronouncement"}
                </strong>{" "}
                · Written IRAC Rubric:{" "}
                <strong className="text-[#EFEAE0]">
                  {rubricGrade ? `${rubricGrade.score}/${rubricGrade.maxScore}` : "Pending"}
                </strong>
              </p>
            </div>
          )}
        </div>
      )}

      {/* PHASE F: OPEN-COURT PRONOUNCEMENT (Unsealed at judgmentRevealed; Stage 3 Scene 3 & Stage 5 unseal here) */}
      {currentPhaseId === "F1_OPEN_COURT_PRONOUNCEMENT" && judgmentRevealed && (
        <div className="space-y-5 rounded-[4px] border border-[rgba(194,162,109,0.55)] bg-[#12100E] p-5 text-[#EFEAE0] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-citation text-[#C2A26D]">
                F1 · PRONOUNCEMENT IN OPEN COURT · {caseItem.citation}
              </span>
              <SourceStatusBadge
                status={
                  caseItem.proceeding.recordStatus === "stub"
                    ? "TODO-verify"
                    : "widely-reported-citation-pending"
                }
              />
            </div>
            <a
              href={caseItem.judgment.officialPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C2A26D] hover:underline"
            >
              Judgment Source Link <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <h3 className="font-serif-display text-2xl font-normal text-[#EFEAE0]">
            {showPlain
              ? caseItem.judgment.plainEnglishHeadline
              : caseItem.judgment.headline}
          </h3>
          <p className="text-sm leading-relaxed text-[#9A9286]">
            {caseItem.judgment.reasoning}
          </p>
          <p className="text-xs text-[#C2A26D]">
            {caseItem.judgment.outcome}
          </p>

          {/* Bench Opinions (strictly sourced only; zero invented authorship or splits) */}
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

          {/* Prediction Calibration + Court Holdings */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4">
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                Prediction Calibration Reflect
              </div>
              {prediction && pickedPrediction ? (
                <div className="mt-2 space-y-1.5 text-xs">
                  <div className="flex items-center gap-2 font-medium">
                    {prediction.isCorrect ? (
                      <CheckCircle2 className="h-4 w-4 text-[#84b891]" />
                    ) : (
                      <XCircle className="h-4 w-4 text-[#d98475]" />
                    )}
                    <span>
                      {prediction.isCorrect
                        ? `Calibrated (${prediction.confidence.toUpperCase()})`
                        : prediction.confidence === "sure"
                        ? "Confident Misconception — Review Carefully"
                        : "Missed Prediction (Unsure — Good Calibration)"}
                    </span>
                  </div>
                  <p className="text-[#9A9286]">
                    {prediction.frameKind === "judge_tentative_view"
                      ? "Tentative Bench View"
                      : "Pre-Hearing Case Theory"}
                    :{" "}
                    <span className="text-[#EFEAE0]">{pickedPrediction.label}</span>
                  </p>
                  {prediction.reason && (
                    <p className="text-[#EFEAE0]/85 italic">
                      Your rationale: &ldquo;{prediction.reason}&rdquo;
                    </p>
                  )}
                  <p className="text-[#C2A26D]">{pickedPrediction.explanation}</p>
                </div>
              ) : (
                <p className="mt-2 text-xs text-[#9A9286]">
                  No pre-ruling prediction recorded.
                </p>
              )}
            </div>

            <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4">
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                What the Supreme Court Held
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-[#EFEAE0]">
                {caseItem.judgment.holdings.map((h, i) => {
                  const hs = (caseItem.judgment.holdingSources || []).find(
                    (s) => s.holdingIndex === i
                  );
                  const linkedExhibit = hs
                    ? caseItem.exhibits.find((ex) => ex.id === hs.exhibitId)
                    : undefined;
                  return (
                    <li key={i} className="space-y-0.5">
                      <div className="flex items-start gap-2">
                        <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2A26D]" />
                        <span>{h}</span>
                      </div>
                      {linkedExhibit && hs && (
                        <div className="pl-5 text-[10px] text-[#9A9286]">
                          Anchor: <span className="text-[#C2A26D]">{linkedExhibit.title}</span> — {hs.citationNote}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          {/* Role-Specific Qualitative Comparison */}
          {isCounsel ? (
            <div className="space-y-4 rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#1B1815] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono-citation text-[10px] text-[#C2A26D]">
                    Counsel Retrospective (Qualitative Only)
                  </span>
                  <h4 className="font-serif-display text-lg text-[#EFEAE0]">
                    How Your Argument Would Have Fared Before the Bench
                  </h4>
                </div>
                <span className="font-mono-citation text-[9.5px] text-[#9A9286]">
                  No outcome prediction · Compares against Court holdings
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
                <div className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3 text-xs">
                  <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                    1. Written IRAC Coverage
                  </div>
                  <p className="mt-1.5 text-[#EFEAE0]">
                    {rubricGrade
                      ? `${rubricGrade.score}/${rubricGrade.maxScore} criteria addressed (${rubricGrade.items.filter((c) => c.hit).map((c) => c.label).join(", ") || "none yet"}).`
                      : "No B2 rubric grade recorded."}
                  </p>
                  {rubricGrade &&
                    rubricGrade.items.some((c) => !c.hit) && (
                      <p className="mt-1 text-[11px] text-[#d98475]">
                        Gaps to shore up:{" "}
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
                    2. Authorities vs. Holding Sources
                  </div>
                  <p className="mt-1.5 text-[#EFEAE0]">
                    {pickedOralCount > 0
                      ? `${correctAuthoritiesCount} of ${pickedOralCount} cited authorities aligned cleanly with the controlling Constitutional provisions (${totalChallengesCount} total prompts).`
                      : "No D2 authority card cited."}
                  </p>
                  <p className="mt-1 text-[11px] text-[#9A9286]">
                    Controlling anchors cited in judgment:{" "}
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
                    3. Oral Answers &amp; Decorum
                  </div>
                  <p className="mt-1.5 text-[#EFEAE0]">
                    {decorumResult
                      ? `Decorum ${decorumResult.score}/${decorumResult.maxScore}: ${
                          decorumResult.didNotInterruptBench
                            ? "yielded cleanly to Bench interruption"
                            : "pressed ahead over Bench interruption (-1)"
                        }, ${
                          decorumResult.withinTimeLimit
                            ? "stayed within compressed side clock"
                            : "exceeded compressed side clock"
                        }.`
                      : "No oral decorum score captured yet."}
                  </p>
                  {roleAnswerIndex !== null && (
                    <p className="mt-1 text-[11px] text-[#9A9286]">
                      Oral exchange:{" "}
                      {roleAnswerIndex === activeRole.correctIndex
                        ? "Adopted by the Bench's analytical line."
                        : "Distinguished or questioned sharply by the Bench."}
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
          ) : (
            <div className="space-y-4 rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#1B1815] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono-citation text-[10px] text-[#C2A26D]">
                    Judicial Chambers Comparison
                  </span>
                  <h4 className="font-serif-display text-lg text-[#EFEAE0]">
                    Your Draft Opinion vs. the Bench
                  </h4>
                </div>
                <span className="font-mono-citation text-[9.5px] text-[#84b891]">
                  Co-judge records unlocked strictly at Phase F
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                <div className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3 text-xs">
                  <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                    Your Pre-Reveal Vote &amp; Draft
                  </div>
                  <p className="mt-1.5 font-medium text-[#EFEAE0]">
                    Vote: {judgeVote ? opinionVoteLabels[judgeVote] : "Not recorded"}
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
                        <strong className="text-[#C2A26D]">Compare against Court holdings:</strong>{" "}
                        {caseItem.judgment.holdings.join(" · ")}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#1B1815] px-3.5 py-2.5 text-[11px] text-[#9A9286]">
            Unsealed upon Pronouncement: Stage 01 misconception realities &amp; post-judgment exhibits, Stage 02 Scene 3 storyboard panel, and Stage 05 Transfer &amp; Mastery Check.
          </div>
        </div>
      )}

      {/* PHASE G: POST-JUDGMENT FOLLOW-UP (Operative order, consequences, holdingSources -> exhibits, Doctrine Map link) */}
      {currentPhaseId === "G1_POST_JUDGMENT_FOLLOWUP" && judgmentRevealed && (
        <div className="space-y-5 rounded-[4px] border border-[rgba(194,162,109,0.55)] bg-[#12100E] p-5 text-[#EFEAE0] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono-citation text-[#C2A26D]">
              G1 · POST-JUDGMENT ORDER &amp; DOCTRINAL PROGENY · {caseItem.citation}
            </span>
            <SourceStatusBadge
              status={
                caseItem.proceeding.recordStatus === "stub"
                  ? "TODO-verify"
                  : "widely-reported-citation-pending"
              }
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-3 rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4 text-xs">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-citation text-[10px] text-[#C2A26D]">
                  Operative Order
                </span>
                <SourceStatusBadge
                  status={
                    caseItem.proceeding.postJudgment.operativeOrder.includes("TODO-verify")
                      ? "TODO-verify"
                      : "widely-reported-citation-pending"
                  }
                />
              </div>
              <p className="text-[#EFEAE0] leading-relaxed">
                {caseItem.proceeding.postJudgment.operativeOrder}
              </p>
              <div className="border-t border-[rgba(239,234,224,0.1)] pt-2">
                <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                  Constitutional Consequence
                </div>
                <p className="mt-1 text-[#9A9286]">
                  {caseItem.proceeding.postJudgment.consequence}
                </p>
              </div>
            </div>

            <div className="space-y-3 rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4 text-xs">
              <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                Later Developments
              </div>
              <ul className="space-y-2 text-[#EFEAE0]">
                {caseItem.proceeding.postJudgment.laterDevelopments.map((dev, i) => (
                  <li key={i} className="flex flex-wrap items-start gap-2">
                    <span className="mt-0.5 text-[#C2A26D]">•</span>
                    <span className="flex-1 text-[#9A9286]">{dev}</span>
                    {dev.includes("TODO-verify") && (
                      <SourceStatusBadge status="TODO-verify" />
                    )}
                  </li>
                ))}
              </ul>
              <div className="border-t border-[rgba(239,234,224,0.1)] pt-2">
                <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                  Doctrine Thread
                </div>
                <p className="mt-1 text-[#EFEAE0]">
                  {caseItem.proceeding.postJudgment.doctrineLinkNote}
                </p>
              </div>
            </div>
          </div>

          {/* Holding Sources linked directly to Case Exhibits */}
          <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4">
            <div className="font-mono-citation text-[10px] text-[#C2A26D]">
              Holdings Linked to Primary Record Exhibits (holdingSources)
            </div>
            <div className="mt-3 space-y-2.5">
              {(caseItem.judgment.holdingSources || []).map((hs, idx) => {
                const ex = caseItem.exhibits.find((e) => e.id === hs.exhibitId);
                const holdingText = caseItem.judgment.holdings[hs.holdingIndex];
                return (
                  <div
                    key={`${hs.exhibitId}-${idx}`}
                    className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-3 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-[#EFEAE0]">
                        Holding #{hs.holdingIndex + 1}: {holdingText}
                      </span>
                      {ex && (
                        <SourceStatusBadge
                          status={ex.sourceStatus || "widely-reported-citation-pending"}
                        />
                      )}
                    </div>
                    <p className="mt-1 text-[#9A9286]">
                      Linked Exhibit:{" "}
                      <strong className="text-[#C2A26D]">
                        {ex ? `${ex.title} (${ex.sourceLocator})` : hs.exhibitId}
                      </strong>{" "}
                      — {hs.citationNote}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[3px] border border-[rgba(194,162,109,0.35)] bg-[#1B1815] p-4">
            <div className="text-xs text-[#9A9286]">
              <strong className="text-[#EFEAE0]">Case Doctrine Map Unsealed:</strong>{" "}
              Explore how {caseItem.shortTitle}&apos;s turning point connects cleanly into India&apos;s constitutional lineage.
            </div>
            <button
              type="button"
              onClick={onOpenDoctrineMap}
              className="rounded-[3px] border border-[#C2A26D] bg-[#12100E] px-4 py-2 font-mono-citation text-[10.5px] text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E]"
            >
              Open Unsealed Case Doctrine Map →
            </button>
          </div>
        </div>
      )}

      {/* Footer Sequential Proceeding Navigation (strict order, never skipping) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(239,234,224,0.12)] pt-4">
        <span className="text-xs text-[#9A9286]">
          Phase {phaseIdx + 1} of {proceedingPhases.length} · Strict Supreme Court sequence (no skipped steps)
        </span>

        {currentPhaseId === "G1_POST_JUDGMENT_FOLLOWUP" && judgmentRevealed ? (
          <button
            type="button"
            onClick={onContinue}
            className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D]"
          >
            Proceed to Transfer &amp; Mastery Check →
          </button>
        ) : (
          <button
            type="button"
            disabled={!canAdvanceCurrentPhase}
            onClick={handleAdvanceStep}
            className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {roleActionSpec.primaryActionLabel} →
          </button>
        )}
      </div>
    </div>
  );
}
