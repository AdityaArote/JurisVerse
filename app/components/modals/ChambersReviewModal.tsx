"use client";

import { useEffect, useMemo, useState } from "react";
import { CASES } from "@/app/data/cases";
import { gradeArgumentWithRubric } from "@/app/lib/rubricGrader";
import type {
  AssessmentQuestion,
  CaseCompletionRecord,
  CaseSlug,
  ConfidenceLevel,
  ReviewCardItem,
} from "@/app/types/case";
import {
  AlertTriangle,
  CheckCircle2,
  Flame,
  Layers,
  X,
  XCircle,
} from "lucide-react";

interface ChambersReviewModalProps {
  open: boolean;
  onClose: () => void;
  reviewQueue: ReviewCardItem[];
  completedCases?: Partial<Record<CaseSlug, CaseCompletionRecord>>;
  reviewStreak: number;
  onRecordReview: (
    cardId: string,
    isCorrect: boolean,
    confidence: ConfidenceLevel,
    finishBatch: boolean
  ) => void;
}

const BOX_INTERVAL_LABEL: Record<1 | 2 | 3 | 4, string> = {
  1: "Box 1 · 1 day",
  2: "Box 2 · 3 days",
  3: "Box 3 · 7 days",
  4: "Box 4 · 21 days",
};

export function ChambersReviewModal({
  open,
  onClose,
  reviewQueue,
  completedCases,
  reviewStreak,
  onRecordReview,
}: ChambersReviewModalProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [confidence, setConfidence] = useState<ConfidenceLevel>("sure");
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [pickedId, setPickedId] = useState<string | null>(null);
  const [writtenText, setWrittenText] = useState("");
  const [answered, setAnswered] = useState(false);
  const [lastCorrect, setLastCorrect] = useState<boolean | null>(null);
  const [feedbackText, setFeedbackText] = useState<string | null>(null);
  const [nowMs, setNowMs] = useState<number>(0);

  useEffect(() => {
    if (!open) return;
    const frame = window.requestAnimationFrame(() => {
      setNowMs(Date.now());
    });
    return () => window.cancelAnimationFrame(frame);
  }, [open]);

  const dueCards = useMemo(() => {
    const unlockedQueue = completedCases
      ? reviewQueue.filter((c) => Boolean(completedCases[c.caseSlug]))
      : reviewQueue;
    const sorted = [...unlockedQueue].sort((a, b) => {
      // Prioritize flagged misconceptions and due dates
      if (a.misconceptionFlagged !== b.misconceptionFlagged) {
        return a.misconceptionFlagged ? -1 : 1;
      }
      return new Date(a.nextReviewAt).getTime() - new Date(b.nextReviewAt).getTime();
    });
    const due = nowMs > 0 ? sorted.filter((c) => new Date(c.nextReviewAt).getTime() <= nowMs) : sorted;
    // If fewer than 5 strictly due, still surface upcoming cards for practice if queue has items
    return (due.length > 0 ? due : sorted).slice(0, 5);
  }, [completedCases, nowMs, reviewQueue]);

  if (!open) return null;

  const activeCard = dueCards[currentIdx];
  const caseItem = activeCard ? CASES[activeCard.caseSlug] : undefined;
  const question: AssessmentQuestion | undefined = activeCard && caseItem
    ? caseItem.questionBank.find((q) => q.id === activeCard.questionId)
    : undefined;

  const resetQuestionUi = () => {
    setPickedIndex(null);
    setPickedId(null);
    setWrittenText("");
    setAnswered(false);
    setLastCorrect(null);
    setFeedbackText(null);
  };

  const submitAnswer = (isCorrect: boolean, fb: string) => {
    if (!activeCard || answered) return;
    const isLast = currentIdx >= dueCards.length - 1;
    setAnswered(true);
    setLastCorrect(isCorrect);
    setFeedbackText(fb);
    onRecordReview(activeCard.id, isCorrect, confidence, isLast);
  };

  const handleNext = () => {
    if (currentIdx < dueCards.length - 1) {
      setCurrentIdx((i) => i + 1);
      resetQuestionUi();
    } else {
      setCurrentIdx(0);
      resetQuestionUi();
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12100E]/85 p-4 backdrop-blur-md"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="chambers-review-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-6 text-[#EFEAE0] shadow-2xl sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-4">
          <div>
            <div className="flex items-center gap-2 font-mono-citation text-[#C2A26D]">
              <Layers className="h-3.5 w-3.5" />
              Chambers Review · Daily 5-Card Leitner Queue
            </div>
            <h2
              id="chambers-review-title"
              className="font-serif-display mt-1 text-2xl font-normal text-[#EFEAE0]"
            >
              Spaced Constitutional Recall
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1 rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#12100E] px-2.5 py-1 font-mono-citation text-[10px] text-[#C2A26D]">
              <Flame className="h-3 w-3" /> Streak: {reviewStreak}d
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Chambers Review"
              className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-1.5 text-[#9A9286] transition hover:text-[#EFEAE0]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {!activeCard || !caseItem || !question ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-[#C2A26D]" />
            <h3 className="font-serif-display mt-3 text-2xl text-[#EFEAE0]">
              Your Review Docket is Clear
            </h3>
            <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#9A9286]">
              Missed assessment items and confident misconceptions automatically enter your Leitner review queue (1 / 3 / 7 / 21-day intervals). Complete a case assessment to populate your queue.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-[3px] bg-[#EFEAE0] px-5 py-2 text-xs font-medium text-[#12100E]"
            >
              Return to Chambers
            </button>
          </div>
        ) : (
          <div className="mt-5 space-y-4">
            {/* Card Metadata */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] px-3.5 py-2">
              <div className="flex flex-wrap items-center gap-2 font-mono-citation text-[10px] text-[#9A9286]">
                <span className="text-[#EFEAE0]">
                  Card {currentIdx + 1} of {dueCards.length}
                </span>
                <span>·</span>
                <span className="text-[#C2A26D]">{caseItem.shortTitle}</span>
                <span>·</span>
                <span>{BOX_INTERVAL_LABEL[activeCard.box]}</span>
              </div>
              {activeCard.misconceptionFlagged && (
                <span className="inline-flex items-center gap-1 rounded-[2px] border border-[#b55a4a]/60 bg-[#221513] px-2 py-0.5 font-mono-citation text-[9px] text-[#e6b8af]">
                  <AlertTriangle className="h-3 w-3" /> Misconception Flagged
                </span>
              )}
            </div>

            {/* Confidence Toggle */}
            {!answered && (
              <div className="flex items-center justify-between rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] px-3.5 py-2">
                <span className="font-mono-citation text-[10px] text-[#9A9286]">
                  Calibration Confidence:
                </span>
                <div className="inline-flex gap-1.5">
                  {(["sure", "unsure"] as const).map((lvl) => (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setConfidence(lvl)}
                      className={`rounded-[2px] border px-2.5 py-1 font-mono-citation text-[10px] transition ${
                        confidence === lvl
                          ? "border-[#C2A26D] bg-[#1B1815] text-[#C2A26D]"
                          : "border-[rgba(239,234,224,0.14)] text-[#9A9286]"
                      }`}
                    >
                      {lvl === "sure" ? "Sure" : "Unsure"}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Question Body by Type */}
            {question.type === "mcq" && (
              <div className="space-y-3">
                <p className="font-serif-display text-lg text-[#EFEAE0]">{question.question}</p>
                <div className="space-y-2">
                  {question.options.map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setPickedIndex(idx);
                        submitAnswer(idx === question.correctIndex, question.rationale);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-[3px] border px-3.5 py-2.5 text-left text-xs transition ${
                        answered && idx === question.correctIndex
                          ? "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]"
                          : answered && pickedIndex === idx
                          ? "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]"
                          : "border-[rgba(239,234,224,0.14)] bg-[#12100E] text-[#EFEAE0] hover:border-[#C2A26D]"
                      }`}
                    >
                      <span>{opt}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {question.type === "flaw" && (
              <div className="space-y-3">
                <p className="font-serif-display text-lg text-[#EFEAE0]">{question.prompt}</p>
                <blockquote className="border-l-2 border-[#b55a4a] bg-[#12100E] p-3 text-xs italic text-[#EFEAE0]/90">
                  {question.argument}
                </blockquote>
                <div className="space-y-2">
                  {question.flaws.map((flaw, idx) => (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setPickedIndex(idx);
                        submitAnswer(idx === question.correctFlawIndex, question.rationale);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-[3px] border px-3.5 py-2.5 text-left text-xs transition ${
                        answered && idx === question.correctFlawIndex
                          ? "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]"
                          : answered && pickedIndex === idx
                          ? "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]"
                          : "border-[rgba(239,234,224,0.14)] bg-[#12100E] text-[#EFEAE0] hover:border-[#C2A26D]"
                      }`}
                    >
                      <span>{flaw}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {question.type === "authority" && (
              <div className="space-y-3">
                <p className="font-serif-display text-lg text-[#EFEAE0]">{question.prompt}</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {question.hand.map((card) => (
                    <button
                      key={card.id}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setPickedId(card.id);
                        submitAnswer(
                          card.id === question.bestId,
                          question.why[card.id] || question.rationale
                        );
                      }}
                      className={`rounded-[3px] border p-3 text-left text-xs transition ${
                        answered && card.id === question.bestId
                          ? "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]"
                          : answered && pickedId === card.id
                          ? "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]"
                          : "border-[rgba(239,234,224,0.14)] bg-[#12100E] text-[#EFEAE0] hover:border-[#C2A26D]"
                      }`}
                    >
                      <div className="font-medium">{card.title}</div>
                      <div className="mt-0.5 font-mono-citation text-[9px] text-[#C2A26D]">
                        {card.citation}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {question.type === "crosscase" && (
              <div className="space-y-3">
                <p className="font-serif-display text-lg text-[#EFEAE0]">{question.prompt}</p>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {question.options.map((opt) => (
                    <button
                      key={opt.slug}
                      type="button"
                      disabled={answered}
                      onClick={() => {
                        setPickedId(opt.slug);
                        submitAnswer(opt.slug === question.answerSlug, question.rationale);
                      }}
                      className={`rounded-[3px] border p-3 text-left text-xs transition ${
                        answered && opt.slug === question.answerSlug
                          ? "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]"
                          : answered && pickedId === opt.slug
                          ? "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]"
                          : "border-[rgba(239,234,224,0.14)] bg-[#12100E] text-[#EFEAE0] hover:border-[#C2A26D]"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {question.type === "transfer" && (
              <div className="space-y-3">
                <div className="rounded-[3px] border border-[rgba(194,162,109,0.3)] bg-[#12100E] p-3 text-xs leading-relaxed text-[#EFEAE0]/90">
                  {question.scenario}
                </div>
                <p className="font-serif-display text-base text-[#EFEAE0]">{question.prompt}</p>
                <textarea
                  rows={3}
                  disabled={answered}
                  value={writtenText}
                  onChange={(e) => setWrittenText(e.target.value)}
                  placeholder="Apply the rule, facts, and opposing argument..."
                  className="w-full rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#12100E] p-3 text-xs text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
                />
                {!answered && (
                  <button
                    type="button"
                    disabled={writtenText.trim().length < 15}
                    onClick={() => {
                      const res = gradeArgumentWithRubric(writtenText, question.rubric);
                      const ok = res.score >= Math.ceil(res.maxScore * 0.6);
                      submitAnswer(ok, `${res.summary} ${question.modelSummary}`);
                    }}
                    className="rounded-[3px] bg-[#EFEAE0] px-4 py-2 text-xs font-medium text-[#12100E] disabled:opacity-40"
                  >
                    Check Against Rubric
                  </button>
                )}
              </div>
            )}

            {answered && feedbackText && (
              <div
                className={`rounded-[3px] border p-3.5 text-xs leading-relaxed ${
                  lastCorrect
                    ? "border-[#5f8d6b]/55 bg-[#152019] text-[#cfe3d3]"
                    : "border-[#b55a4a]/55 bg-[#221513] text-[#e6b8af]"
                }`}
              >
                <div className="mb-1 flex items-center gap-1.5 font-medium">
                  {lastCorrect ? (
                    <>
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Promoted to Box {Math.min(4, activeCard.box + 1)} (
                      {BOX_INTERVAL_LABEL[Math.min(4, activeCard.box + 1) as 1 | 2 | 3 | 4]})
                    </>
                  ) : (
                    <>
                      <XCircle className="h-3.5 w-3.5" />
                      Reset to Box 1 (Review tomorrow)
                      {confidence === "sure" && " · Flagged as Misconception"}
                    </>
                  )}
                </div>
                <p>{feedbackText}</p>
              </div>
            )}

            {answered && (
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleNext}
                  className="rounded-[3px] bg-[#EFEAE0] px-5 py-2 text-xs font-medium text-[#12100E] transition hover:bg-[#C2A26D]"
                >
                  {currentIdx < dueCards.length - 1 ? "Next Review Card →" : "Complete Chambers Review"}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
