"use client";

import Link from "next/link";
import type { LandmarkCase } from "@/app/types/case";
import { Award, CheckCircle2, CheckSquare, Gamepad2, RotateCcw, XCircle } from "lucide-react";

interface QuizResultsStageProps {
  caseItem: LandmarkCase;
  quizAnswers: Record<string, number>;
  quizCompleted: boolean;
  writtenArgument: string;
  onAnswerQuiz: (questionId: string, optionIndex: number, isCorrect: boolean) => void;
  onCompleteQuiz: () => void;
  onReplayCase: () => void;
}

export function QuizResultsStage({
  caseItem,
  quizAnswers,
  quizCompleted,
  writtenArgument,
  onAnswerQuiz,
  onCompleteQuiz,
  onReplayCase,
}: QuizResultsStageProps) {
  const answeredCount = Object.keys(quizAnswers).length;
  const totalQuestions = caseItem.quiz.length;
  const score = caseItem.quiz.reduce(
    (acc, q) => (quizAnswers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dcd2be] pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#a32822]">
            Stage 5 • Constitutional Mastery Quiz & Case Summary
          </span>
          <h2 className="font-serif-display mt-0.5 text-2xl font-bold text-[#0e2444]">
            Test Your Understanding ({answeredCount}/{totalQuestions})
          </h2>
        </div>
      </div>

      {!quizCompleted ? (
        <div className="space-y-4">
          {caseItem.quiz.map((q, qIdx) => {
            const picked = quizAnswers[q.id];
            const isAnswered = picked !== undefined;
            return (
              <article
                key={q.id}
                className="rounded-2xl border border-[#dcd2be] bg-white p-5 shadow-sm"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0e2444] text-xs font-bold text-white">
                    {qIdx + 1}
                  </span>
                  <h3 className="font-serif-display text-lg font-bold text-[#0e2444]">
                    {q.question}
                  </h3>
                </div>

                <div className="mt-3.5 grid gap-2 sm:pl-10">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = picked === oIdx;
                    const isCorrect = oIdx === q.correctIndex;
                    let cls =
                      "border-[#dcd2be] bg-[#fcfaf4] text-[#172030] hover:border-[#0e2444]";
                    if (isAnswered) {
                      if (isCorrect) {
                        cls = "border-[#1c6f46] bg-[#e7f4ec] text-[#124d30] font-bold";
                      } else if (isSelected) {
                        cls = "border-[#a32822] bg-[#fbeceb] text-[#7a1c17]";
                      } else {
                        cls = "border-[#eee7d8] bg-white opacity-60";
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        disabled={isAnswered}
                        onClick={() => onAnswerQuiz(q.id, oIdx, isCorrect)}
                        className={`flex items-center gap-2.5 rounded-xl border-2 px-3.5 py-2.5 text-left text-sm transition ${cls}`}
                      >
                        {isAnswered && isCorrect && (
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1c6f46]" />
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <XCircle className="h-4 w-4 shrink-0 text-[#a32822]" />
                        )}
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <p className="mt-3 rounded-xl bg-[#f3ecdc] px-3.5 py-2 text-xs font-medium text-[#3b2e19] sm:ml-10">
                    <strong>Constitutional Note:</strong> {q.rationale}
                  </p>
                )}
              </article>
            );
          })}

          <div className="flex justify-end pt-2">
            <button
              type="button"
              disabled={answeredCount < totalQuestions}
              onClick={onCompleteQuiz}
              className="rounded-xl bg-gradient-to-r from-[#c99d48] to-[#b0832d] px-6 py-3 text-sm font-extrabold text-[#07152b] shadow-lg transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-45"
            >
              {answeredCount < totalQuestions
                ? `Answer all ${totalQuestions} questions to finish (${answeredCount}/${totalQuestions})`
                : "Complete Hearing & Unlock Results →"}
            </button>
          </div>
        </div>
      ) : (
        /* Final Case Mastery + Image 2 Outcome & Game Takeaway Summary */
        <div className="space-y-5">
          <div className="rounded-2xl border-2 border-[#c99d48] bg-[#0e2444] p-6 text-center text-white shadow-xl">
            <div className="text-3xl tracking-widest text-[#e7c270]">
              {"★".repeat(score)}
              {"☆".repeat(totalQuestions - score)}
            </div>
            <h3 className="font-serif-display mt-2 text-3xl font-bold">
              Case Hearing Concluded!
            </h3>
            <p className="mt-1 text-sm text-slate-200">
              Quiz Score: <strong>{score} / {totalQuestions}</strong>
            </p>
            <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-[#e7c270]/60 bg-[#173663] px-4 py-1.5 text-xs font-bold text-[#f9e3a8]">
              <Award className="h-4 w-4" />
              {score >= 3
                ? `Badge Unlocked: ${caseItem.badgeIcon} ${caseItem.badgeTitle}`
                : `Score 3+ stars to unlock "${caseItem.badgeTitle}"`}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* The Court Held */}
            <div className="parchment-card rounded-2xl p-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#1c6f46]">
                The Court Held
              </div>
              <ul className="mt-2.5 space-y-2 text-xs font-medium leading-relaxed text-[#1e1913]">
                {caseItem.judgment.holdings.map((h, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <CheckSquare className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#1c6f46]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Outcome */}
            <div className="rounded-2xl border border-[#dcd2be] bg-white p-4 shadow-sm">
              <div className="inline-flex rounded bg-[#f3d184] px-2 py-0.5 text-xs font-extrabold text-[#1c1309]">
                Outcome
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[#172030]">
                {caseItem.judgment.outcome}
              </p>
            </div>

            {/* Game Takeaway */}
            <div className="rounded-2xl border-2 border-[#392266] bg-gradient-to-br from-[#f8f5ff] to-[#e6dbff] p-4 shadow-sm">
              <div className="inline-flex items-center gap-1 rounded bg-[#523488] px-2 py-0.5 text-xs font-extrabold text-white">
                <Gamepad2 className="h-3.5 w-3.5" /> Game Takeaway
              </div>
              <p className="mt-2.5 text-xs font-bold leading-relaxed text-[#21173b]">
                {caseItem.judgment.takeaway}
              </p>
            </div>
          </div>

          {writtenArgument.trim().length > 0 && (
            <div className="rounded-2xl border border-[#dcd2be] bg-white p-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#5a6578]">
                Your Saved Written Submission
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-[#172030]">
                {writtenArgument}
              </p>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onReplayCase}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#dcd2be] bg-white px-5 py-2.5 text-sm font-bold text-[#0e2444] hover:bg-[#f4ede0]"
            >
              <RotateCcw className="h-4 w-4" /> Replay Case
            </button>
            <Link
              href="/"
              className="rounded-xl bg-[#0e2444] px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-[#173663]"
            >
              Explore More Landmark Cases →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

