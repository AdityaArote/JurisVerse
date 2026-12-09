"use client";

import { useState } from "react";
import { useHearingStore } from "@/app/store/useHearingStore";
import type {
  AuthorityPickRecord,
  CameraPreset,
  LandmarkCase,
  LearningMode,
  PredictionRecord,
  RoleType,
  RubricGradeResult,
} from "@/app/types/case";
import {
  AlertTriangle,
  CheckCircle2,
  CheckSquare,
  ExternalLink,
  Gavel,
  MessageSquareQuote,
  RefreshCw,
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
  reArgueRequired: boolean;
  persuasionScore: number;
  selectedRole: RoleType | null;
  roleAnswerIndex: number | null;
  authorityPicks: Record<string, AuthorityPickRecord>;
  writtenArgument: string;
  rubricGrade: RubricGradeResult | null;
  onSelectRole: (role: RoleType | null) => void;
  onAnswerRole: (optionIndex: number, isCorrect: boolean) => void;
  onPickAuthority: (challengeId: string, cardId: string, isCorrect: boolean) => void;
  onWriteArgument: (text: string) => void;
  onSaveRubricGrade: (result: RubricGradeResult) => void;
  onAttemptReveal: () => boolean;
  onFocusCamera: (preset: CameraPreset) => void;
  onBackToPredict: () => void;
  onContinue: () => void;
}

export function RolePlayStage({
  caseItem,
  mode,
  plainEnglish,
  prediction,
  judgmentRevealed,
  reArgueRequired,
  persuasionScore,
  selectedRole,
  roleAnswerIndex,
  authorityPicks,
  writtenArgument,
  rubricGrade,
  onSelectRole,
  onAnswerRole,
  onPickAuthority,
  onWriteArgument,
  onSaveRubricGrade,
  onAttemptReveal,
  onFocusCamera,
  onBackToPredict,
  onContinue,
}: RolePlayStageProps) {
  const [grading, setGrading] = useState(false);
  const [gradeError, setGradeError] = useState<string | null>(null);
  const [activeChallengeIdx, setActiveChallengeIdx] = useState(0);

  const jumpToPhase = useHearingStore((s) => s.jumpToPhase);
  const syncAuthorityPicks = useHearingStore((s) => s.syncAuthorityPicks);

  const activeRole = caseItem.roles.find((r) => r.id === selectedRole);
  const activeChallenge = caseItem.authorityChallenges[activeChallengeIdx] || caseItem.authorityChallenges[0];
  const currentPick = activeChallenge ? authorityPicks[activeChallenge.id] : undefined;
  const threshold = mode === "moot" ? 60 : 48;
  const showPlain = mode === "learn" && plainEnglish;

  const pickedPrediction = caseItem.predictionOptions.find(
    (o) => o.id === prediction?.choiceId
  );

  const handleChooseRole = (roleId: RoleType, preset: CameraPreset) => {
    onSelectRole(roleId);
    onFocusCamera(preset);
    jumpToPhase("BENCH_QUESTIONS");
  };

  const handleAuthorityClick = (cardId: string) => {
    if (!activeChallenge) return;
    const isCorrect = cardId === activeChallenge.bestId;
    onPickAuthority(activeChallenge.id, cardId, isCorrect);
    const delta = isCorrect ? 14 : mode === "moot" ? -14 : -8;
    const nextScore = Math.max(0, Math.min(100, persuasionScore + delta));
    syncAuthorityPicks(
      { ...authorityPicks, [activeChallenge.id]: { cardId, isCorrect } },
      nextScore
    );
  };

  const handleGradeArgument = async () => {
    if (!writtenArgument.trim()) return;
    setGrading(true);
    setGradeError(null);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: writtenArgument,
          caseSlug: caseItem.slug,
          role: activeRole?.label || "Counsel",
          prompt: activeRole?.writtenPrompt || "Constitutional submission",
          rubric: caseItem.argumentRubric,
        }),
      });
      if (!res.ok) throw new Error("Grading service unavailable");
      const result = (await res.json()) as RubricGradeResult;
      onSaveRubricGrade(result);
    } catch {
      setGradeError("Could not grade submission right now. Please try again.");
    } finally {
      setGrading(false);
    }
  };

  const handleSubmitForRuling = () => {
    const persuaded = onAttemptReveal();
    if (persuaded) {
      onFocusCamera("bench");
      jumpToPhase("JUDGMENT");
    } else {
      onFocusCamera("podium");
      jumpToPhase("DELIBERATION");
    }
  };

  const correctAuthoritiesCount = Object.values(authorityPicks).filter(
    (p) => p.isCorrect
  ).length;
  const readyForRuling =
    roleAnswerIndex !== null &&
    (correctAuthoritiesCount >= 1 || Object.keys(authorityPicks).length >= 1) &&
    rubricGrade !== null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-5">
        <div>
          <span className="font-mono-citation text-[#C2A26D]">
            Stage 04 · Live Hearing, Argue, Reveal &amp; Reflect
          </span>
          <h2 className="font-serif-display mt-1 text-2xl font-normal tracking-[-0.02em] text-[#EFEAE0] sm:text-3xl">
            Argue Before the Supreme Court Bench
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span
            className={`rounded-[3px] border px-3 py-1 font-mono-citation text-[10px] ${
              persuasionScore >= threshold
                ? "border-[#5f8d6b]/55 bg-[#152019] text-[#cfe3d3]"
                : "border-[#C2A26D]/50 bg-[#12100E] text-[#C2A26D]"
            }`}
          >
            Bench Demeanor:{" "}
            {persuasionScore >= 75
              ? "Persuaded"
              : persuasionScore >= threshold
              ? "Inclined"
              : "Sceptical"}
          </span>

          {activeRole && (
            <button
              type="button"
              onClick={() => {
                onSelectRole(null);
                onFocusCamera("hall");
              }}
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#12100E] px-3.5 py-1.5 text-xs font-medium text-[#EFEAE0] transition hover:border-[#C2A26D] hover:text-[#C2A26D]"
            >
              <RefreshCw className="h-3.5 w-3.5" /> Change Role
            </button>
          )}
        </div>
      </div>

      {/* Prompt to lock Prediction first if user skipped Stage 3 */}
      {!prediction && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[3px] border border-[#C2A26D]/55 bg-[#12100E] p-4">
          <div className="flex items-start gap-2.5 text-xs text-[#EFEAE0]">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#C2A26D]" />
            <span>
              You haven&apos;t locked a pre-ruling prediction yet. Commit to a prediction in Stage 3 first so you can compare your intuition against the Bench ruling!
            </span>
          </div>
          <button
            type="button"
            onClick={onBackToPredict}
            className="rounded-[3px] border border-[#C2A26D] bg-[#1B1815] px-3.5 py-1.5 text-xs font-medium text-[#C2A26D]"
          >
            Go to Predict (Stage 3)
          </button>
        </div>
      )}

      {!activeRole ? (
        <div className="grid grid-cols-1 gap-px border border-[rgba(239,234,224,0.14)] bg-[rgba(239,234,224,0.14)] md:grid-cols-3">
          {caseItem.roles.map((role, index) => (
            <button
              key={role.id}
              type="button"
              onClick={() => handleChooseRole(role.id, role.cameraPreset)}
              className="group flex flex-col justify-between bg-[#12100E] p-6 text-left transition hover:bg-[#1B1815]"
            >
              <div>
                <div className="font-mono-citation text-[#C2A26D]">
                  Role 0{index + 1}
                </div>
                <h3 className="font-serif-display mt-3 text-2xl font-normal text-[#EFEAE0]">
                  {role.label}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#9A9286]">
                  {role.description}
                </p>
              </div>
              <div className="mt-6 border-t border-[rgba(239,234,224,0.12)] pt-3.5">
                <div className="text-xs font-normal text-[#EFEAE0]/90">{role.objective}</div>
                <div className="mt-2.5 text-xs font-medium text-[#C2A26D] transition group-hover:translate-x-0.5">
                  {role.shortTitle} →
                </div>
              </div>
            </button>
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left: Oral Bench Question + Authority Cards Hand */}
            <div className="space-y-5 rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5 lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono-citation text-[#C2A26D]">
                <Gavel className="h-3.5 w-3.5" />
                1. Oral Bench Interrogation · {activeRole.label}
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
                    if (isCorrect) {
                      style = "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]";
                    } else if (isSelected) {
                      style = "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]";
                    } else {
                      style = "border-[rgba(239,234,224,0.1)] bg-[#12100E] text-[#9A9286] opacity-55";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => onAnswerRole(idx, isCorrect)}
                      className={`flex w-full items-start gap-3 rounded-[3px] border p-3 text-left text-xs transition ${style}`}
                    >
                      <span className="mt-0.5 shrink-0">
                        {answered && isCorrect ? (
                          <CheckCircle2 className="h-4 w-4 text-[#84b891]" />
                        ) : answered && isSelected ? (
                          <XCircle className="h-4 w-4 text-[#d98475]" />
                        ) : (
                          <span className="font-mono-citation text-[10px] text-[#C2A26D]">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                        )}
                      </span>
                      <span className="leading-relaxed">{opt}</span>
                    </button>
                  );
                })}
              </div>

              {roleAnswerIndex !== null && (
                <div
                  className={`rounded-[3px] border p-3 text-xs leading-relaxed ${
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

              {/* Step 2: Authority Cards Hand */}
              {activeChallenge && (
                <div className="border-t border-[rgba(239,234,224,0.14)] pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono-citation text-[#C2A26D]">
                      <Scale className="h-3.5 w-3.5" />
                      2. Play Authority Cards ({correctAuthoritiesCount}/{caseItem.authorityChallenges.length} Cited)
                    </span>
                    <div className="flex gap-1">
                      {caseItem.authorityChallenges.map((ch, idx) => {
                        const pick = authorityPicks[ch.id];
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => setActiveChallengeIdx(idx)}
                            className={`rounded-[2px] border px-2 py-0.5 font-mono-citation text-[9px] ${
                              idx === activeChallengeIdx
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
                    <strong className="font-medium text-[#C2A26D]">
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
            </div>

            {/* Right: Step 3 — Written IRAC Submission + /api/grade Rubric Feedback */}
            <div className="flex flex-col justify-between rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5 lg:col-span-5">
              <div className="space-y-3">
                <div className="flex items-center gap-2 font-mono-citation text-[#C2A26D]">
                  <MessageSquareQuote className="h-3.5 w-3.5" />
                  3. Written IRAC Submission &amp; Rubric
                </div>
                <p className="text-xs leading-relaxed text-[#9A9286]">
                  {activeRole.writtenPrompt}
                </p>

                {mode === "learn" && (
                  <div className="grid grid-cols-2 gap-1.5">
                    {caseItem.argumentRubric.map((r) => (
                      <div
                        key={r.id}
                        className="rounded-[2px] border border-[rgba(239,234,224,0.1)] bg-[#1B1815] px-2.5 py-1.5 text-[10px] text-[#9A9286]"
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
                  placeholder="Write your 4-part submission (Issue, Rule/Articles, Application to facts, Counter-argument)..."
                  className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-3 text-sm leading-relaxed text-[#EFEAE0] placeholder:text-[#9A9286]/60 outline-none focus:border-[#C2A26D]"
                />

                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-citation text-[10px] text-[#9A9286]">
                    Graded on Issue · Rule · Application · Counter
                  </span>
                  <button
                    type="button"
                    disabled={grading || writtenArgument.trim().length < 12}
                    onClick={handleGradeArgument}
                    className="inline-flex items-center gap-1.5 rounded-[3px] border border-[#C2A26D] bg-[#1B1815] px-3.5 py-1.5 text-xs font-medium text-[#C2A26D] transition hover:bg-[#C2A26D] hover:text-[#12100E] disabled:opacity-40"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    {grading ? "Grading..." : rubricGrade ? "Re-Grade Submission" : "Grade Submission"}
                  </button>
                </div>

                {gradeError && (
                  <p className="text-xs text-[#e6b8af]">{gradeError}</p>
                )}

                {rubricGrade && (
                  <div className="space-y-2 rounded-[3px] border border-[rgba(194,162,109,0.35)] bg-[#1B1815] p-3">
                    <div className="flex items-center justify-between font-mono-citation text-[10px]">
                      <span className="text-[#C2A26D]">
                        Rubric Score: {rubricGrade.score} / {rubricGrade.maxScore}
                      </span>
                      <span className="text-[#9A9286]">
                        {rubricGrade.source === "llm" ? "AI Assessor" : "Rubric Analyzer"}
                      </span>
                    </div>
                    <p className="text-xs text-[#EFEAE0]">{rubricGrade.summary}</p>
                    <div className="grid grid-cols-1 gap-1.5 pt-1">
                      {rubricGrade.items.map((item) => (
                        <div
                          key={item.id}
                          className={`flex items-start gap-2 rounded-[2px] px-2 py-1 text-[11px] ${
                            item.hit
                              ? "bg-[#152019] text-[#cfe3d3]"
                              : "bg-[#221513] text-[#e6b8af]"
                          }`}
                        >
                          {item.hit ? (
                            <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0" />
                          ) : (
                            <XCircle className="mt-0.5 h-3 w-3 shrink-0" />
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

              <div className="mt-5 space-y-2 border-t border-[rgba(239,234,224,0.12)] pt-4">
                {reArgueRequired && !judgmentRevealed && (
                  <div className="rounded-[3px] border border-[#b55a4a]/65 bg-[#221513] p-3 text-xs leading-relaxed text-[#e6b8af]">
                    <strong>Bench Ruling — Not Yet Persuaded:</strong> Your current persuasion ({persuasionScore}/100) is below the {threshold} threshold. Cite more accurate Authority Cards and refine your IRAC submission, then re-argue!
                  </div>
                )}

                {!judgmentRevealed ? (
                  <button
                    type="button"
                    disabled={!readyForRuling}
                    onClick={handleSubmitForRuling}
                    className="w-full rounded-[3px] bg-[#EFEAE0] py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {readyForRuling
                      ? "Rest Case & Hear Supreme Court Ruling →"
                      : "Answer Bench Q, Play ≥1 Authority Card & Grade Submission"}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onContinue}
                    className="w-full rounded-[3px] bg-[#EFEAE0] py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D]"
                  >
                    Proceed to Transfer &amp; Mastery Assessment →
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* REVEAL & REFLECT PANEL (Only unlocked after Argue persuades the Bench!) */}
          {judgmentRevealed && (
            <div className="space-y-5 rounded-[4px] border border-[rgba(194,162,109,0.55)] bg-[#12100E] p-5 text-[#EFEAE0] sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-citation text-[#C2A26D]">
                  REVEAL &amp; REFLECT · {caseItem.citation}
                </span>
                <a
                  href={caseItem.judgment.officialPdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C2A26D] underline-offset-4 hover:text-[#EFEAE0] hover:underline"
                >
                  Official Judgment Record <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <h3 className="font-serif-display text-2xl font-normal leading-snug text-[#EFEAE0] sm:text-3xl">
                {showPlain
                  ? caseItem.judgment.plainEnglishHeadline
                  : caseItem.judgment.headline}
              </h3>
              <p className="text-sm leading-relaxed text-[#9A9286]">
                {caseItem.judgment.reasoning}
              </p>

              {/* Reflect: Compare Prediction + Rubric against Actual Ruling */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4">
                  <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                    Prediction Reflection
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
                        : <span className="text-[#EFEAE0]">{pickedPrediction.label}</span>
                      </p>
                      {prediction.reason && (
                        <p className="text-[#EFEAE0]/85 italic">
                          Your 1-line reason: &ldquo;{prediction.reason}&rdquo;
                        </p>
                      )}
                      <p className="text-[#C2A26D]">{pickedPrediction.explanation}</p>
                    </div>
                  ) : (
                    <p className="mt-2 text-xs text-[#9A9286]">
                      No pre-ruling prediction was recorded before hearing.
                    </p>
                  )}
                </div>

                <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-4">
                  <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                    The Court Held
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#EFEAE0]">
                    {caseItem.judgment.holdings.map((h, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2A26D]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
