"use client";

import { useState } from "react";
import type { CameraPreset, LandmarkCase } from "@/app/types/case";
import { CheckSquare, ExternalLink, Gavel, Scale } from "lucide-react";

interface ArgumentsStageProps {
  caseItem: LandmarkCase;
  theoryChoices: Record<string, string>;
  judgmentRevealed: boolean;
  onSetTheoryChoice: (decisionId: string, optionId: string) => void;
  onRevealJudgment: () => void;
  onFocusCamera: (preset: CameraPreset) => void;
  onContinue: () => void;
}

export function ArgumentsStage({
  caseItem,
  theoryChoices,
  judgmentRevealed,
  onSetTheoryChoice,
  onRevealJudgment,
  onFocusCamera,
  onContinue,
}: ArgumentsStageProps) {
  const [activeSide, setActiveSide] = useState<"petitioner" | "state">("petitioner");

  const switchSide = (side: "petitioner" | "state") => {
    setActiveSide(side);
    onFocusCamera(side);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#dcd2be] pb-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#a32822]">
            Stage 3 • Counsel Arguments & Constitutional Issues
          </span>
          <h2 className="font-serif-display mt-0.5 text-2xl font-bold text-[#0e2444]">
            Submissions & Key Constitutional Questions
          </h2>
        </div>

        <div className="inline-flex rounded-xl border border-[#dcd2be] bg-[#f3ecdc] p-1">
          <button
            type="button"
            onClick={() => switchSide("petitioner")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
              activeSide === "petitioner"
                ? "bg-[#173663] text-white shadow"
                : "text-[#0e2444]"
            }`}
          >
            Petitioner’s Bench
          </button>
          <button
            type="button"
            onClick={() => switchSide("state")}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition ${
              activeSide === "state"
                ? "bg-[#6b2019] text-white shadow"
                : "text-[#0e2444]"
            }`}
          >
            State’s Bench
          </button>
        </div>
      </div>

      {/* Arguments + Key Constitutional Questions Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Petitioner & State Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
          <article
            onClick={() => switchSide("petitioner")}
            className={`cursor-pointer overflow-hidden rounded-2xl border-2 bg-white transition ${
              activeSide === "petitioner"
                ? "border-[#173663] shadow-lg"
                : "border-[#dcd2be] opacity-85 hover:opacity-100"
            }`}
          >
            <div className="bg-gradient-to-r from-[#173663] to-[#264f8a] px-4 py-2.5 text-sm font-extrabold text-white">
              {caseItem.arguments.petitionerTitle}
            </div>
            <ul className="space-y-2.5 p-4 text-sm leading-relaxed text-[#172030]">
              {caseItem.arguments.petitionerPoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#173663]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>

          <article
            onClick={() => switchSide("state")}
            className={`cursor-pointer overflow-hidden rounded-2xl border-2 bg-white transition ${
              activeSide === "state"
                ? "border-[#6b2019] shadow-lg"
                : "border-[#dcd2be] opacity-85 hover:opacity-100"
            }`}
          >
            <div className="bg-gradient-to-r from-[#6b2019] to-[#8f2e24] px-4 py-2.5 text-sm font-extrabold text-white">
              {caseItem.arguments.stateTitle}
            </div>
            <ul className="space-y-2.5 p-4 text-sm leading-relaxed text-[#172030]">
              {caseItem.arguments.statePoints.map((pt, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#6b2019]" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </article>
        </div>

        {/* Key Constitutional Questions Parchment Card */}
        <aside className="parchment-card rounded-2xl p-4 lg:col-span-4">
          <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#dfb155] px-2.5 py-1 text-xs font-extrabold text-[#1c1309]">
            <Scale className="h-3.5 w-3.5" />
            Key Constitutional Questions
          </div>
          <ul className="mt-3.5 space-y-2.5 text-sm font-medium text-[#1e1913]">
            {caseItem.arguments.keyQuestions.map((q, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-0.5 text-xs text-[#261b14]">▲</span>
                <span>{q}</span>
              </li>
            ))}
          </ul>

          {/* Case Theory Builder */}
          <div className="mt-5 border-t border-[#c8b082] pt-3.5">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#6a5228]">
              Frame Your Legal Theory
            </div>
            <div className="mt-2.5 space-y-2.5">
              {caseItem.decisions.map((decision, idx) => (
                <label key={decision.id} className="block text-xs font-bold text-[#1e1913]">
                  <span>
                    {idx + 1}. {decision.prompt}
                  </span>
                  <select
                    value={theoryChoices[decision.id] || ""}
                    onChange={(e) => onSetTheoryChoice(decision.id, e.target.value)}
                    className="mt-1 w-full rounded-lg border border-[#b89b68] bg-white px-2.5 py-2 text-xs font-medium text-[#172030]"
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

      {/* Judgment Reveal Section */}
      {!judgmentRevealed ? (
        <div className="flex justify-center pt-1">
          <button
            type="button"
            onClick={() => {
              onFocusCamera("bench");
              onRevealJudgment();
            }}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#c99d48] to-[#ae812c] px-6 py-3 text-sm font-extrabold text-[#07152b] shadow-lg transition hover:brightness-105"
          >
            <Gavel className="h-4 w-4" />
            Reveal Hon’ble Supreme Court’s Judgment (+20 XP)
          </button>
        </div>
      ) : (
        <div className="space-y-4 rounded-2xl border-2 border-[#c99d48] bg-[#0e2444] p-5 text-white shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-[#c99d48] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#07152b]">
              Historical Ruling • {caseItem.citation}
            </span>
            <a
              href={caseItem.judgment.officialPdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#f9e3a8] hover:underline"
            >
              Official Judgment Record <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
          <h3 className="font-serif-display text-xl font-bold leading-snug text-amber-50 sm:text-2xl">
            {caseItem.judgment.headline}
          </h3>
          <p className="text-sm leading-relaxed text-slate-200">{caseItem.judgment.reasoning}</p>

          <div className="parchment-card rounded-xl p-4 text-[#172030]">
            <div className="text-xs font-extrabold uppercase tracking-wider text-[#1c6f46]">
              The Court Held:
            </div>
            <ul className="mt-2 space-y-1.5 text-sm font-medium">
              {caseItem.judgment.holdings.map((h, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#1c6f46]" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onContinue}
              className="rounded-xl bg-[#177f7f] px-5 py-2.5 text-sm font-bold text-white shadow hover:bg-[#126868]"
            >
              Enter Role-Play Hearing →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

