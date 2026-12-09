"use client";

import { useState } from "react";
import { CASE_LIST, CASES } from "@/app/data/cases";
import { DIAGNOSTIC_QUESTIONS } from "@/app/data/doctrine";
import type { CaseCompletionRecord, CaseSlug, DiagnosticResult } from "@/app/types/case";
import { CheckCircle2, ClipboardCheck, Lock, X, XCircle } from "lucide-react";

interface DiagnosticTestModalProps {
  open: boolean;
  kind: "pre" | "post";
  onClose: () => void;
  existingPre: DiagnosticResult | null;
  completedCases?: Partial<Record<CaseSlug, CaseCompletionRecord>>;
  onSubmit: (
    kind: "pre" | "post",
    answers: Record<string, number>,
    score: number,
    total: number
  ) => void;
}

export function DiagnosticTestModal({
  open,
  kind,
  onClose,
  existingPre,
  completedCases = {},
  onSubmit,
}: DiagnosticTestModalProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  if (!open) return null;

  const coveredSlugs = Array.from(
    new Set(DIAGNOSTIC_QUESTIONS.map((q) => q.coveredCaseSlug))
  );
  const completedCovered = coveredSlugs.filter((s) => Boolean(completedCases[s]));
  const unlockedQuestions =
    kind === "post"
      ? DIAGNOSTIC_QUESTIONS.filter((q) => Boolean(completedCases[q.coveredCaseSlug]))
      : DIAGNOSTIC_QUESTIONS;
  const lockedQuestions =
    kind === "post"
      ? DIAGNOSTIC_QUESTIONS.filter((q) => !completedCases[q.coveredCaseSlug])
      : [];

  const total = unlockedQuestions.length;
  const answeredCount = unlockedQuestions.filter(
    (q) => typeof answers[q.id] === "number"
  ).length;
  const score = unlockedQuestions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );
  const preSubsetScore =
    existingPre && kind === "post" && total > 0
      ? unlockedQuestions.reduce(
          (acc, q) => (existingPre.answers[q.id] === q.correctIndex ? acc + 1 : acc),
          0
        )
      : null;

  const handleFinish = () => {
    setSubmitted(true);
    onSubmit(kind, answers, score, total);
  };

  const gain = preSubsetScore !== null ? score - preSubsetScore : null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#12100E]/85 p-4 backdrop-blur-md"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="diagnostic-title"
        onMouseDown={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[4px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-6 text-[#EFEAE0] shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-4">
          <div>
            <div className="flex items-center gap-1.5 font-mono-citation text-[#C2A26D]">
              <ClipboardCheck className="h-3.5 w-3.5" />
              {kind === "pre"
                ? `Baseline Pre-Test · ${DIAGNOSTIC_QUESTIONS.length} Scenarios`
                : `Outcome Post-Test · ${total}/${DIAGNOSTIC_QUESTIONS.length} Unlocked`}
            </div>
            <h2
              id="diagnostic-title"
              className="font-serif-display mt-1 text-2xl font-normal text-[#EFEAE0]"
            >
              {kind === "pre"
                ? "Measure Your Starting Intuition"
                : "Measure Your Constitutional Learning Gain"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close diagnostic"
            className="rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-1.5 text-[#9A9286] hover:text-[#EFEAE0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {kind === "post" && unlockedQuestions.length === 0 ? (
          <div className="mt-5 rounded-[3px] border border-[rgba(194,162,109,0.4)] bg-[#12100E] p-6 text-center">
            <Lock className="mx-auto h-6 w-6 text-[#C2A26D]" />
            <h3 className="font-serif-display mt-3 text-xl text-[#EFEAE0]">
              Complete at Least One Case to Unlock Matching Post-Test Items
            </h3>
            <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[#9A9286]">
              Post-Test items unlock per case as you finish each landmark judgment ({completedCovered.length}/{coveredSlugs.length} cases completed, 0/{DIAGNOSTIC_QUESTIONS.length} questions unlocked).
            </p>
            <div className="mt-4 grid grid-cols-2 gap-2 text-left text-xs">
              {CASE_LIST.map((item) => {
                const done = Boolean(completedCases[item.slug]);
                return (
                  <div
                    key={item.slug}
                    className={`flex items-center gap-2 rounded-[2px] border px-3 py-2 ${
                      done
                        ? "border-[#5f8d6b]/55 bg-[#152019] text-[#cfe3d3]"
                        : "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#9A9286]"
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#84b891]" />
                    ) : (
                      <Lock className="h-3.5 w-3.5 shrink-0 text-[#C2A26D]" />
                    )}
                    <span className="truncate">{item.shortTitle}</span>
                  </div>
                );
              })}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="mt-5 rounded-[3px] bg-[#EFEAE0] px-5 py-2 text-xs font-medium text-[#12100E]"
            >
              Return to Chambers
            </button>
          </div>
        ) : (
        <>
        <div className="mt-5 space-y-4">
          {unlockedQuestions.map((q, idx) => {
            const picked = answers[q.id];
            const revealItemOutcome =
              submitted && kind === "post" && Boolean(completedCases[q.coveredCaseSlug]);
            return (
              <div
                key={q.id}
                className="rounded-[3px] border border-[rgba(239,234,224,0.12)] bg-[#12100E] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono-citation text-[10px] text-[#C2A26D]">
                  <span>Scenario 0{idx + 1}</span>
                  {kind === "post" && (
                    <span className="text-[#9A9286]">
                      Unlocked via {CASES[q.coveredCaseSlug].shortTitle}
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm leading-relaxed text-[#EFEAE0]">
                  {q.prompt}
                </p>
                <div className="mt-3 space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = picked === oIdx;
                    const isCorrect = oIdx === q.correctIndex;
                    let cls =
                      "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#EFEAE0] hover:border-[#C2A26D]";
                    if (revealItemOutcome) {
                      if (isCorrect) cls = "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]";
                      else if (isSelected) cls = "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]";
                      else cls = "border-[rgba(239,234,224,0.08)] bg-[#12100E] text-[#9A9286] opacity-60";
                    } else if (isSelected) {
                      cls = "border-[#C2A26D] bg-[#1B1815] text-[#C2A26D]";
                    }
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        className={`flex w-full items-center gap-2 rounded-[3px] border px-3 py-2 text-left text-xs transition ${cls}`}
                      >
                        {revealItemOutcome && isCorrect && (
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#84b891]" />
                        )}
                        {revealItemOutcome && isSelected && !isCorrect && (
                          <XCircle className="h-3.5 w-3.5 shrink-0 text-[#d98475]" />
                        )}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
                {revealItemOutcome && (
                  <p className="mt-2.5 text-[11px] leading-relaxed text-[#9A9286]">
                    {q.rationale}
                  </p>
                )}
                {submitted && kind === "pre" && (
                  <p className="mt-2 text-[10px] text-[#9A9286] italic">
                    Baseline response recorded — doctrinal answer key unlocks in Post-Test after completing the cases.
                  </p>
                )}
              </div>
            );
          })}
          {lockedQuestions.map((lq) => (
            <div
              key={lq.id}
              className="flex items-center justify-between gap-3 rounded-[3px] border border-[rgba(239,234,224,0.1)] bg-[#12100E]/55 px-4 py-3 text-xs text-[#9A9286]"
            >
              <span className="inline-flex items-center gap-2">
                <Lock className="h-3.5 w-3.5 text-[#C2A26D]" />
                Locked Scenario · Complete{" "}
                <strong className="text-[#EFEAE0]">
                  {CASES[lq.coveredCaseSlug].shortTitle}
                </strong>{" "}
                to unlock
              </span>
              <span className="font-mono-citation text-[9px] text-[#C2A26D]">
                Holding Sealed
              </span>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(239,234,224,0.14)] pt-4">
          {submitted ? (
            <>
              <div className="text-xs text-[#EFEAE0]">
                Score:{" "}
                <strong className="text-[#C2A26D]">
                  {score}/{total}
                </strong>
                {kind === "post" && (
                  <span className="ml-1.5 text-[#9A9286]">
                    ({total}/{DIAGNOSTIC_QUESTIONS.length} unlocked)
                  </span>
                )}
                {gain !== null && preSubsetScore !== null && (
                  <span className="ml-2 text-[#84b891]">
                    ({gain >= 0 ? `+${gain}` : gain} vs. Pre-Test {preSubsetScore}/{total} on unlocked items)
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-[3px] bg-[#EFEAE0] px-5 py-2 text-xs font-medium text-[#12100E]"
              >
                Done
              </button>
            </>
          ) : (
            <>
              <span className="font-mono-citation text-[10px] text-[#9A9286]">
                Answered: {answeredCount}/{total}
              </span>
              <button
                type="button"
                disabled={answeredCount < total}
                onClick={handleFinish}
                className="rounded-[3px] bg-[#EFEAE0] px-5 py-2 text-xs font-medium text-[#12100E] disabled:opacity-40"
              >
                {answeredCount < total
                  ? `Complete all ${total} scenarios`
                  : `Submit ${kind === "pre" ? "Pre-Test" : "Post-Test"}`}
              </button>
            </>
          )}
        </div>
        </>
        )}
      </div>
    </div>
  );
}

