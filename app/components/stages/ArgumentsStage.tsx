"use client";

import { useState } from "react";
import type {
  CameraPreset,
  ConfidenceLevel,
  LandmarkCase,
  LearningMode,
  PredictionRecord,
} from "@/app/types/case";
import { CheckCircle2, Compass, Lock, Scale } from "lucide-react";

interface ArgumentsStageProps {
  caseItem: LandmarkCase;
  mode: LearningMode;
  plainEnglish: boolean;
  theoryChoices: Record<string, string>;
  prediction: PredictionRecord | null;
  judgmentRevealed: boolean;
  onSetTheoryChoice: (decisionId: string, optionId: string) => void;
  onSubmitPrediction: (
    choiceId: string,
    confidence: ConfidenceLevel,
    isCorrect: boolean
  ) => void;
  onFocusCamera: (preset: CameraPreset) => void;
  onContinue: () => void;
}

export function ArgumentsStage({
  caseItem,
  mode,
  plainEnglish,
  theoryChoices,
  prediction,
  judgmentRevealed,
  onSetTheoryChoice,
  onSubmitPrediction,
  onFocusCamera,
  onContinue,
}: ArgumentsStageProps) {
  const [activeSide, setActiveSide] = useState<"petitioner" | "state">("petitioner");
  const [selectedChoiceId, setSelectedChoiceId] = useState<string>(
    prediction?.choiceId || ""
  );
  const [confidence, setConfidence] = useState<ConfidenceLevel>(
    prediction?.confidence || "sure"
  );

  const showPlain = mode === "learn" && plainEnglish;

  const switchSide = (side: "petitioner" | "state") => {
    setActiveSide(side);
    onFocusCamera(side);
  };

  const handleLockPrediction = () => {
    const opt = caseItem.predictionOptions.find((o) => o.id === selectedChoiceId);
    if (!opt) return;
    onSubmitPrediction(opt.id, confidence, opt.isCorrect);
  };

  const chosenPredictionOpt = caseItem.predictionOptions.find(
    (o) => o.id === prediction?.choiceId
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[rgba(239,234,224,0.14)] pb-5">
        <div>
          <span className="font-mono-citation text-[#C2A26D]">
            Stage 03 · Counsel Brief &amp; Pre-Ruling Prediction
          </span>
          <h2 className="font-serif-display mt-1 text-2xl font-normal tracking-[-0.02em] text-[#EFEAE0] sm:text-3xl">
            Weigh Both Sides &amp; Commit to Your Prediction
          </h2>
        </div>

        <div className="inline-flex rounded-[3px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-1">
          <button
            type="button"
            onClick={() => switchSide("petitioner")}
            className={`rounded-[2px] px-3.5 py-1.5 text-xs font-medium transition ${
              activeSide === "petitioner"
                ? "bg-[#EFEAE0] text-[#12100E]"
                : "text-[#9A9286] hover:text-[#EFEAE0]"
            }`}
          >
            Petitioner’s Bench
          </button>
          <button
            type="button"
            onClick={() => switchSide("state")}
            className={`rounded-[2px] px-3.5 py-1.5 text-xs font-medium transition ${
              activeSide === "state"
                ? "bg-[#C2A26D] text-[#12100E]"
                : "text-[#9A9286] hover:text-[#EFEAE0]"
            }`}
          >
            State’s Bench
          </button>
        </div>
      </div>

      {/* Petitioner & State Submissions + Key Questions */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
          <article
            onClick={() => switchSide("petitioner")}
            className={`cursor-pointer overflow-hidden rounded-[4px] border bg-[#12100E] transition ${
              activeSide === "petitioner"
                ? "border-[#EFEAE0]/60"
                : "border-[rgba(239,234,224,0.14)] opacity-80 hover:opacity-100"
            }`}
          >
            <div className="border-b border-[rgba(239,234,224,0.14)] bg-[#1B1815] px-4 py-3 font-serif-display text-lg font-normal text-[#EFEAE0]">
              {caseItem.arguments.petitionerTitle}
            </div>
            <ul className="space-y-3 p-4 text-sm leading-relaxed text-[#EFEAE0]/90">
              {(showPlain
                ? caseItem.arguments.petitionerPlainPoints
                : caseItem.arguments.petitionerPoints
              ).map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#EFEAE0]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>

          <article
            onClick={() => switchSide("state")}
            className={`cursor-pointer overflow-hidden rounded-[4px] border bg-[#12100E] transition ${
              activeSide === "state"
                ? "border-[#C2A26D]/70"
                : "border-[rgba(239,234,224,0.14)] opacity-80 hover:opacity-100"
            }`}
          >
            <div className="border-b border-[rgba(239,234,224,0.14)] bg-[#1B1815] px-4 py-3 font-serif-display text-lg font-normal text-[#C2A26D]">
              {caseItem.arguments.stateTitle}
            </div>
            <ul className="space-y-3 p-4 text-sm leading-relaxed text-[#EFEAE0]/90">
              {(showPlain
                ? caseItem.arguments.statePlainPoints
                : caseItem.arguments.statePoints
              ).map((pt, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C2A26D]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <aside className="rounded-[4px] border border-[rgba(239,234,224,0.14)] bg-[#12100E] p-4 sm:p-5 lg:col-span-4">
          <div className="inline-flex items-center gap-1.5 font-mono-citation text-[#C2A26D]">
            <Scale className="h-3.5 w-3.5" />
            Key Constitutional Questions
          </div>
          <ul className="mt-3.5 space-y-2.5 text-sm font-normal leading-relaxed text-[#EFEAE0]/90">
            {caseItem.arguments.keyQuestions.map((q, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1 text-[10px] text-[#C2A26D]">▸</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 border-t border-[rgba(239,234,224,0.14)] pt-4">
            <div className="font-mono-citation text-[#C2A26D]">
              Frame Your Legal Theory
            </div>
            <div className="mt-3 space-y-3">
              {caseItem.decisions.map((decision, idx) => (
                <label key={decision.id} className="block text-xs font-medium text-[#EFEAE0]">
                  <span>
                    {idx + 1}. {decision.prompt}
                  </span>
                  <select
                    value={theoryChoices[decision.id] || ""}
                    onChange={(e) => onSetTheoryChoice(decision.id, e.target.value)}
                    className="mt-1.5 w-full rounded-[3px] border border-[rgba(239,234,224,0.18)] bg-[#1B1815] px-2.5 py-2 text-xs text-[#EFEAE0] outline-none focus:border-[#C2A26D]"
                  >
                    <option value="">Choose a position...</option>
                    {decision.options.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Step 1: PREDICT BEFORE REVEAL */}
      <div className="rounded-[4px] border border-[rgba(194,162,109,0.5)] bg-[#12100E] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 font-mono-citation text-[#C2A26D]">
            <Compass className="h-4 w-4" />
            Step 1 of Loop · Predict the Ruling Before Hearing
          </div>
          {!judgmentRevealed && (
            <span className="inline-flex items-center gap-1 font-mono-citation text-[10px] text-[#9A9286]">
              <Lock className="h-3 w-3" /> Judgment stays sealed until Stage 4 Argue
            </span>
          )}
        </div>

        <h3 className="font-serif-display mt-2.5 text-xl font-normal text-[#EFEAE0] sm:text-2xl">
          {caseItem.predictionPrompt}
        </h3>

        <div className="mt-4 space-y-2.5">
          {caseItem.predictionOptions.map((opt, idx) => {
            const lockedChoice = prediction?.choiceId === opt.id;
            const picked = selectedChoiceId === opt.id;
            let cls =
              "border-[rgba(239,234,224,0.14)] bg-[#1B1815] text-[#EFEAE0] hover:border-[#C2A26D]/60";
            if (judgmentRevealed) {
              if (opt.isCorrect) cls = "border-[#5f8d6b]/65 bg-[#152019] text-[#cfe3d3]";
              else if (lockedChoice) cls = "border-[#b55a4a]/65 bg-[#221513] text-[#e6b8af]";
            } else if (picked || lockedChoice) {
              cls = "border-[#C2A26D] bg-[#1B1815] text-[#EFEAE0]";
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={Boolean(prediction)}
                onClick={() => setSelectedChoiceId(opt.id)}
                className={`flex w-full items-start gap-3 rounded-[3px] border p-3.5 text-left text-sm transition ${cls}`}
              >
                <span className="mt-0.5 font-mono-citation text-[10px] text-[#C2A26D]">
                  {String.fromCharCode(65 + idx)}.
                </span>
                <span className="leading-relaxed">{opt.label}</span>
              </button>
            );
          })}
        </div>

        {/* Confidence Selector */}
        {!prediction ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(239,234,224,0.12)] pt-4">
            <div className="flex items-center gap-3">
              <span className="font-mono-citation text-[10px] text-[#9A9286]">
                How confident are you?
              </span>
              <div className="inline-flex rounded-[3px] border border-[rgba(239,234,224,0.16)] bg-[#1B1815] p-0.5">
                {(["sure", "unsure"] as const).map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setConfidence(lvl)}
                    className={`rounded-[2px] px-3 py-1 font-mono-citation text-[10px] transition ${
                      confidence === lvl
                        ? "bg-[#C2A26D] text-[#12100E]"
                        : "text-[#9A9286] hover:text-[#EFEAE0]"
                    }`}
                  >
                    {lvl === "sure" ? "Sure" : "Unsure"}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              disabled={!selectedChoiceId}
              onClick={handleLockPrediction}
              className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Lock Prediction &amp; Prepare Argument →
            </button>
          </div>
        ) : (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-[rgba(239,234,224,0.12)] pt-4">
            <div className="flex items-start gap-2 text-xs text-[#C2A26D]">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                Prediction locked ({prediction.confidence.toUpperCase()}):{" "}
                <strong className="font-medium text-[#EFEAE0]">
                  {chosenPredictionOpt?.label}
                </strong>
                {judgmentRevealed && chosenPredictionOpt && (
                  <span className="mt-1 block text-[#9A9286]">
                    {chosenPredictionOpt.explanation}
                  </span>
                )}
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                onFocusCamera("podium");
                onContinue();
              }}
              className="rounded-[3px] bg-[#EFEAE0] px-5 py-2.5 text-xs font-medium tracking-wide text-[#12100E] transition hover:bg-[#C2A26D]"
            >
              Enter Live Hearing &amp; Argue →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
