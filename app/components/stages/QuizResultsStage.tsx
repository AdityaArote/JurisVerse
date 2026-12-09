"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { CASES } from "@/app/data/cases";
import { gradeArgumentWithRubric } from "@/app/lib/rubricGrader";
import { GradientButton } from "@/app/components/ui/gradient-button";
import type {
  AssessmentAnswerRecord,
  AssessmentQuestion,
  CaseSlug,
  ConfidenceLevel,
  LandmarkCase,
  LearningMode,
  RubricGradeResult,
} from "@/app/types/case";
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  CheckSquare,
  ClipboardCheck,
  Layers,
  Lock,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";

interface QuizResultsStageProps {
  caseItem: LandmarkCase;
  mode: LearningMode;
  judgmentRevealed: boolean;
  onReturnToProceeding?: () => void;
  assessmentQuestionIds: string[];
  assessmentAnswers: Record<string, AssessmentAnswerRecord>;
  assessmentCompleted: boolean;
  writtenArgument: string;
  rubricGrade: RubricGradeResult | null;
  postTestDone: boolean;
  unlockedPostCount?: number;
  totalPostCount?: number;
  onInitAssessment: (allQuestionIds: string[]) => void;
  onAnswerQuestion: (questionId: string, record: AssessmentAnswerRecord) => void;
  onCompleteAssessment: () => void;
  onOpenChambersReview: () => void;
  onOpenPostTest: () => void;
  onReplayCase: () => void;
}

const QUESTION_TYPE_LABELS: Record<AssessmentQuestion["type"], string> = {
  mcq: "Doctrinal Check",
  authority: "Authority Selection",
  transfer: "Transfer Scenario",
  flaw: "Spot the Flaw",
  crosscase: "Cross-Case Synthesis",
};

export function QuizResultsStage({
  caseItem,
  mode,
  judgmentRevealed,
  onReturnToProceeding,
  assessmentQuestionIds,
  assessmentAnswers,
  assessmentCompleted,
  writtenArgument,
  rubricGrade,
  postTestDone,
  unlockedPostCount = 0,
  totalPostCount = 6,
  onInitAssessment,
  onAnswerQuestion,
  onCompleteAssessment,
  onOpenChambersReview,
  onOpenPostTest,
  onReplayCase,
}: QuizResultsStageProps) {
  const [confidenceByQ, setConfidenceByQ] = useState<Record<string, ConfidenceLevel>>({});
  const [draftsByQ, setDraftsByQ] = useState<Record<string, string>>({});
  const lastAnswerTimeRef = useRef<number>(0);

  useEffect(() => {
    if (assessmentQuestionIds.length < 10) {
      onInitAssessment(caseItem.questionBank.map((q) => q.id));
    }
  }, [assessmentQuestionIds.length, caseItem.questionBank, onInitAssessment]);

  useEffect(() => {
    lastAnswerTimeRef.current = Date.now();
  }, [caseItem.slug]);

  const activeQuestions = useMemo(() => {
    if (assessmentQuestionIds.length > 0) {
      return assessmentQuestionIds
        .map((id) => caseItem.questionBank.find((q) => q.id === id))
        .filter((q): q is AssessmentQuestion => Boolean(q));
    }
    return caseItem.questionBank.slice(0, 10);
  }, [assessmentQuestionIds, caseItem.questionBank]);

  const totalQuestions = activeQuestions.length || 10;
  const answeredCount = activeQuestions.filter(
    (q) => Boolean(assessmentAnswers[q.id])
  ).length;
  const score = activeQuestions.reduce(
    (acc, q) => (assessmentAnswers[q.id]?.isCorrect ? acc + 1 : acc),
    0
  );
  const accuracyPct = Math.round((score / totalQuestions) * 100);
  const masteryAchieved = accuracyPct >= 80;
  const stars = accuracyPct >= 90 ? 4 : accuracyPct >= 80 ? 3 : accuracyPct >= 60 ? 2 : 1;

  const getConfidence = useCallback(
    (qId: string): ConfidenceLevel => confidenceByQ[qId] || "sure",
    [confidenceByQ]
  );

  const submitQuestion = useCallback(
    (
      q: AssessmentQuestion,
      partial: Omit<AssessmentAnswerRecord, "questionId" | "questionType" | "confidence" | "timeSpentMs" | "answeredAt">
    ) => {
      const now = Date.now();
      const prev = lastAnswerTimeRef.current || now;
      const elapsed = Math.max(500, now - prev);
      lastAnswerTimeRef.current = now;
      onAnswerQuestion(q.id, {
        questionId: q.id,
        questionType: q.type,
        confidence: getConfidence(q.id),
        timeSpentMs: elapsed,
        answeredAt: new Date(now).toISOString(),
        ...partial,
      });
    },
    [getConfidence, onAnswerQuestion]
  );

  if (!judgmentRevealed) {
    return (
      <div className="rounded-[4px] border border-[rgba(194,162,109,0.4)] bg-[#12100E] p-8 text-center">
        <Lock className="mx-auto h-7 w-7 text-[#C2A26D]" />
        <span className="mt-3 block font-mono-citation text-[10px] text-[#C2A26D]">
          Stage 05 · Transfer &amp; Mastery Check Sealed Until Phase F
        </span>
        <h2 className="font-serif-display mt-2 text-2xl font-normal text-[#EFEAE0]">
          Pronounce the Judgment First
        </h2>
        <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#9A9286]">
          Holdings, outcomes, and transfer questions remain sealed until you commit to a prediction and complete open-court pronouncement so nothing spoils the ruling beforehand.
        </p>
        {onReturnToProceeding && (
          <button
            type="button"
            onClick={onReturnToProceeding}
            className="mt-5 rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium text-[#12100E] transition hover:bg-[#C2A26D]"
          >
            Return to Predict / Proceeding →
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-5">
        <div>
          <span className="font-mono-citation text-[#C2A26D]">
            Stage 05 · Transfer &amp; Constitutional Mastery ({mode === "moot" ? "Moot Scoring" : "Learn Mode"})
          </span>
          <h2 className="font-serif-display mt-1 text-2xl font-normal tracking-[-0.02em] text-[#EFEAE0] sm:text-3xl">
            Randomized 10-Item Assessment ({answeredCount}/{totalQuestions})
          </h2>
        </div>
        <div className="font-mono-citation text-[11px] text-[#9A9286]">
          Mastery Seal Threshold: <span className="text-[#C2A26D]">≥ 80%</span>
        </div>
      </div>

      {!assessmentCompleted ? (
        <div className="space-y-4">
          {activeQuestions.map((q, qIdx) => {
            const rec = assessmentAnswers[q.id];
            const isAnswered = Boolean(rec);
            const conf = rec?.confidence || getConfidence(q.id);

            return (
              <article
                key={q.id}
                className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 font-mono-citation text-[10px]">
                    <span className="text-[#C2A26D]">
                      {String(qIdx + 1).padStart(2, "0")}
                    </span>
                    <span className="rounded-[2px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] px-2 py-0.5 text-[#9A9286]">
                      {QUESTION_TYPE_LABELS[q.type]}
                    </span>
                  </div>

                  {!isAnswered ? (
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-citation text-[9px] text-[#9A9286]">
                        Confidence:
                      </span>
                      {(["sure", "unsure"] as const).map((lvl) => (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() =>
                            setConfidenceByQ((prev) => ({ ...prev, [q.id]: lvl }))
                          }
                          className={`rounded-[2px] border px-2 py-0.5 font-mono-citation text-[9px] transition ${
                            conf === lvl
                              ? "border-[#C2A26D] bg-[#1B1815] text-[#C2A26D]"
                              : "border-[rgba(239,234,224,0.14)] text-[#9A9286]"
                          }`}
                        >
                          {lvl === "sure" ? "Sure" : "Unsure"}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <span className="font-mono-citation text-[10px] text-[#9A9286]">
                      Confidence: {rec.confidence.toUpperCase()}
                    </span>
                  )}
                </div>

                {/* MCQ */}
                {q.type === "mcq" && (
                  <>
                    <h3 className="font-serif-display mt-3 text-xl font-normal text-[#EFEAE0]">
                      {q.question}
                    </h3>
                    <div className="mt-4 grid gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isSelected = rec?.selectedIndex === oIdx;
                        const isCorrect = oIdx === q.correctIndex;
                        let cls =
                          "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#EFEAE0] hover:border-[#C2A26D]/60";
                        if (isAnswered) {
                          if (isCorrect) cls = "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]";
                          else if (isSelected) cls = "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]";
                          else cls = "border-[rgba(239,234,224,0.1)] bg-[#12100E] text-[#9A9286] opacity-55";
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() =>
                              submitQuestion(q, {
                                isCorrect,
                                selectedIndex: oIdx,
                              })
                            }
                            className={`flex items-center gap-2.5 rounded-[3px] border px-3.5 py-2.5 text-left text-sm transition ${cls}`}
                          >
                            {isAnswered && isCorrect && (
                              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#84b891]" />
                            )}
                            {isAnswered && isSelected && !isCorrect && (
                              <XCircle className="h-4 w-4 shrink-0 text-[#d98475]" />
                            )}
                            <span>{opt}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* AUTHORITY */}
                {q.type === "authority" && (
                  <>
                    <h3 className="font-serif-display mt-3 text-xl font-normal text-[#EFEAE0]">
                      {q.prompt}
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {q.hand.map((card) => {
                        const isSelected = rec?.selectedId === card.id;
                        const isCorrect = card.id === q.bestId;
                        let cls =
                          "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#EFEAE0] hover:border-[#C2A26D]/60";
                        if (isAnswered) {
                          if (isCorrect) cls = "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]";
                          else if (isSelected) cls = "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]";
                          else cls = "border-[rgba(239,234,224,0.1)] bg-[#12100E] text-[#9A9286] opacity-55";
                        }
                        return (
                          <button
                            key={card.id}
                            type="button"
                            disabled={isAnswered}
                            onClick={() =>
                              submitQuestion(q, {
                                isCorrect,
                                selectedId: card.id,
                              })
                            }
                            className={`rounded-[3px] border p-3 text-left transition ${cls}`}
                          >
                            <div className="text-xs font-medium">{card.title}</div>
                            <div className="mt-0.5 font-mono-citation text-[9px] text-[#C2A26D]">
                              {card.citation}
                            </div>
                            <p className="mt-1 text-[11px] text-[#9A9286]">{card.summary}</p>
                          </button>
                        );
                      })}
                    </div>
                    {isAnswered && rec?.selectedId && q.why[rec.selectedId] && (
                      <p className="mt-2.5 text-xs text-[#C2A26D]">
                        {q.why[rec.selectedId]}
                      </p>
                    )}
                  </>
                )}

                {/* FLAW */}
                {q.type === "flaw" && (
                  <>
                    <h3 className="font-serif-display mt-3 text-xl font-normal text-[#EFEAE0]">
                      {q.prompt}
                    </h3>
                    <blockquote className="mt-3 border-l-2 border-[#b55a4a] bg-[#1B1815] p-3.5 text-xs italic leading-relaxed text-[#EFEAE0]/90">
                      {q.argument}
                    </blockquote>
                    <div className="mt-3.5 grid gap-2">
                      {q.flaws.map((flaw, oIdx) => {
                        const isSelected = rec?.selectedIndex === oIdx;
                        const isCorrect = oIdx === q.correctFlawIndex;
                        let cls =
                          "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#EFEAE0] hover:border-[#C2A26D]/60";
                        if (isAnswered) {
                          if (isCorrect) cls = "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]";
                          else if (isSelected) cls = "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]";
                          else cls = "border-[rgba(239,234,224,0.1)] bg-[#12100E] text-[#9A9286] opacity-55";
                        }
                        return (
                          <button
                            key={oIdx}
                            type="button"
                            disabled={isAnswered}
                            onClick={() =>
                              submitQuestion(q, {
                                isCorrect,
                                selectedIndex: oIdx,
                              })
                            }
                            className={`flex items-center gap-2.5 rounded-[3px] border px-3.5 py-2.5 text-left text-xs transition ${cls}`}
                          >
                            <span>{flaw}</span>
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* CROSSCASE */}
                {q.type === "crosscase" && (
                  <>
                    <h3 className="font-serif-display mt-3 text-xl font-normal text-[#EFEAE0]">
                      {q.prompt}
                    </h3>
                    <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {q.options.map((opt) => {
                        const isSelected = rec?.selectedSlug === opt.slug;
                        const isCorrect = opt.slug === q.answerSlug;
                        let cls =
                          "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#EFEAE0] hover:border-[#C2A26D]/60";
                        if (isAnswered) {
                          if (isCorrect) cls = "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]";
                          else if (isSelected) cls = "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]";
                          else cls = "border-[rgba(239,234,224,0.1)] bg-[#12100E] text-[#9A9286] opacity-55";
                        }
                        return (
                          <button
                            key={opt.slug}
                            type="button"
                            disabled={isAnswered}
                            onClick={() =>
                              submitQuestion(q, {
                                isCorrect,
                                selectedSlug: opt.slug,
                              })
                            }
                            className={`rounded-[3px] border px-3.5 py-2.5 text-left text-xs transition ${cls}`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </>
                )}

                {/* TRANSFER SCENARIO */}
                {q.type === "transfer" && (
                  <>
                    <div className="mt-3 rounded-[3px] border border-[rgba(194,162,109,0.35)] bg-[#1B1815] p-3.5 text-xs leading-relaxed text-[#EFEAE0]">
                      <span className="font-mono-citation block text-[9px] text-[#C2A26D]">
                        New Fact Scenario
                      </span>
                      <p className="mt-1">{q.scenario}</p>
                    </div>
                    <h3 className="font-serif-display mt-3 text-lg font-normal text-[#EFEAE0]">
                      {q.prompt}
                    </h3>
                    {!isAnswered ? (
                      <div className="mt-3 space-y-2.5">
                        {mode === "learn" && (
                          <div className="flex flex-wrap gap-1.5">
                            {q.rubric.map((r) => (
                              <span
                                key={r.id}
                                className="rounded-[2px] border border-[rgba(239,234,224,0.12)] bg-[#1B1815] px-2 py-0.5 text-[10px] text-[#9A9286]"
                              >
                                {r.label}: {r.promptHint}
                              </span>
                            ))}
                          </div>
                        )}
                        <textarea
                          rows={3}
                          value={draftsByQ[q.id] || ""}
                          onChange={(e) =>
                            setDraftsByQ((prev) => ({
                              ...prev,
                              [q.id]: e.target.value,
                            }))
                          }
                          placeholder="Apply the case rule to these new facts and address the counter-argument..."
                          className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-3 text-xs leading-relaxed text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
                        />
                        <button
                          type="button"
                          disabled={(draftsByQ[q.id] || "").trim().length < 15}
                          onClick={() => {
                            const text = draftsByQ[q.id] || "";
                            const result = gradeArgumentWithRubric(text, q.rubric);
                            const ok = result.score >= Math.ceil(result.maxScore * 0.6);
                            submitQuestion(q, {
                              isCorrect: ok,
                              writtenText: text,
                              rubricResult: result,
                            });
                          }}
                          className="inline-flex items-center gap-1.5 rounded-[3px] bg-[#EFEAE0] px-4 py-2 text-xs font-medium text-[#12100E] transition hover:bg-[#C2A26D] disabled:opacity-40"
                        >
                          <Sparkles className="h-3.5 w-3.5" />
                          Submit &amp; Check Against Rubric
                        </button>
                      </div>
                    ) : (
                      <div className="mt-3 space-y-2">
                        {rec?.rubricResult && (
                          <div className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#1B1815] p-3 text-xs">
                            <div className="font-mono-citation text-[10px] text-[#C2A26D]">
                              Transfer Rubric: {rec.rubricResult.score}/{rec.rubricResult.maxScore} (
                              {rec.isCorrect ? "Passed" : "Needs Review"})
                            </div>
                            <p className="mt-1 text-[#EFEAE0]">{rec.rubricResult.summary}</p>
                          </div>
                        )}
                        <div className="rounded-[3px] border border-[rgba(194,162,109,0.3)] bg-[#1B1815] p-3 text-xs text-[#9A9286]">
                          <strong className="text-[#C2A26D]">Model Analysis:</strong>{" "}
                          {q.modelSummary}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {isAnswered && (
                  <div
                    className={`mt-3.5 rounded-[3px] border px-3.5 py-2.5 text-xs leading-relaxed ${
                      rec.isCorrect
                        ? "border-[#5f8d6b]/45 bg-[#152019] text-[#cfe3d3]"
                        : "border-[#b55a4a]/45 bg-[#221513] text-[#e6b8af]"
                    }`}
                  >
                    <strong className="font-medium">
                      {rec.isCorrect
                        ? "Constitutional Note:"
                        : rec.confidence === "sure"
                        ? "Flagged as Misconception (Added to Chambers Review):"
                        : "Added to Chambers Review Queue:"}
                    </strong>{" "}
                    {q.rationale}
                  </div>
                )}
              </article>
            );
          })}

          <div className="flex justify-end border-t border-[rgba(239,234,224,0.1)] pt-4">
            <button
              type="button"
              disabled={answeredCount < totalQuestions}
              onClick={onCompleteAssessment}
              className="rounded-[3px] bg-[#EFEAE0] px-6 py-3 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              {answeredCount < totalQuestions
                ? `Complete all ${totalQuestions} items (${answeredCount}/${totalQuestions})`
                : "Record Mastery & Open Final Dossier →"}
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="rounded-[4px] border border-[rgba(194,162,109,0.5)] bg-[#12100E] p-6 text-center sm:p-8">
            <div className="text-2xl tracking-[0.22em] text-[#C2A26D]">
              {"★".repeat(stars)}
              {"☆".repeat(4 - stars)}
            </div>
            <h3 className="font-serif-display mt-3 text-3xl font-normal text-[#EFEAE0] sm:text-4xl">
              {masteryAchieved ? "Constitutional Mastery Conferred" : "Case Hearing Concluded"}
            </h3>
            <p className="mt-1.5 text-xs text-[#9A9286]">
              Assessment Score:{" "}
              <strong className="font-medium text-[#EFEAE0]">
                {score} / {totalQuestions} ({accuracyPct}%)
              </strong>
            </p>
            <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#1B1815] px-4 py-1.5 font-mono-citation text-[11px] text-[#C2A26D]">
              <Award className="h-3.5 w-3.5" />
              {masteryAchieved
                ? `Seal Conferred · ${caseItem.badgeTitle} (+50 XP)`
                : `Reach 80%+ (${Math.ceil(totalQuestions * 0.8)}/${totalQuestions}) to unlock "${caseItem.badgeTitle}"`}
            </div>

            {score < totalQuestions && (
              <div className="mx-auto mt-4 flex max-w-md items-center justify-center gap-2 text-xs text-[#9A9286]">
                <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-[#C2A26D]" />
                <span>
                  {totalQuestions - score} missed item(s) added to your daily Chambers Review queue.
                </span>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 gap-px border border-[rgba(239,234,224,0.14)] bg-[rgba(239,234,224,0.14)] md:grid-cols-3">
            <div className="bg-[#12100E] p-5">
              <div className="font-mono-citation text-[#C2A26D]">The Court Held</div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-[#EFEAE0]/90">
                {caseItem.judgment.holdings.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#C2A26D]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#12100E] p-5">
              <div className="font-mono-citation text-[#C2A26D]">Outcome</div>
              <p className="mt-3 text-xs leading-relaxed text-[#9A9286]">
                {caseItem.judgment.outcome}
              </p>
            </div>

            <div className="bg-[#12100E] p-5">
              <div className="font-mono-citation text-[#C2A26D]">
                Constitutional Takeaway
              </div>
              <p className="font-serif-display mt-3 text-base font-normal leading-relaxed text-[#EFEAE0]">
                {caseItem.judgment.takeaway}
              </p>
            </div>
          </div>

          {writtenArgument.trim().length > 0 && (
            <div className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-citation text-[#9A9286]">
                  Your Graded Written Submission
                </span>
                {rubricGrade && (
                  <span className="font-mono-citation text-[#C2A26D]">
                    Rubric: {rubricGrade.score}/{rubricGrade.maxScore}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[#EFEAE0]">
                {writtenArgument}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <GradientButton
              type="button"
              size="sm"
              onClick={onOpenChambersReview}
            >
              <Layers className="h-3.5 w-3.5 text-[#C8A96A]" /> Open Chambers Review
            </GradientButton>

            {!postTestDone && unlockedPostCount > 0 && (
              <button
                type="button"
                onClick={onOpenPostTest}
                className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.25)] bg-[#12100E] px-5 py-2.5 text-xs font-medium text-[#EFEAE0] transition hover:border-[#C2A26D]"
              >
                <ClipboardCheck className="h-3.5 w-3.5 text-[#C2A26D]" /> Take Outcome Post-Test ({unlockedPostCount}/{totalPostCount} unlocked)
              </button>
            )}

            <button
              type="button"
              onClick={onReplayCase}
              className="inline-flex items-center gap-1.5 rounded-[3px] border border-[rgba(239,234,224,0.2)] bg-[#12100E] px-5 py-2.5 text-xs font-medium text-[#EFEAE0] transition hover:border-[#C2A26D] hover:text-[#C2A26D]"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Replay {CASES[caseItem.slug as CaseSlug].shortTitle}
            </button>

            <Link
              href="/"
              className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D]"
            >
              Doctrine Map &amp; Cases →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
